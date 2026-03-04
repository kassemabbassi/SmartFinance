"""
Finance Transaction Classifier API
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List
import torch
from transformers import DistilBertTokenizer, DistilBertForSequenceClassification
import pickle
import re
from datetime import datetime
import os
from typing import Literal

from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

from pydantic import BaseModel
from typing import Optional
# ============================================================
# Configuration
# ============================================================

app = FastAPI(
    title="Finance Transaction Classifier API",
    description="Classifier les transactions financières avec IA",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================
# Charger le modèle
# ============================================================

# Chemins vers les fichiers du modèle
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "finance_model_package", "model")
TOKENIZER_PATH = os.path.join(BASE_DIR, "finance_model_package", "tokenizer")
LABEL_ENCODER_PATH = os.path.join(BASE_DIR, "finance_model_package", "label_encoder.pkl")

print("🔄 Chargement du modèle...")
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
print(f"   Device: {device}")

model = DistilBertForSequenceClassification.from_pretrained(MODEL_PATH)
model.to(device)
model.eval()
print("✅ Modèle chargé")

print("🔄 Chargement du tokenizer...")
tokenizer = DistilBertTokenizer.from_pretrained(TOKENIZER_PATH)
print("✅ Tokenizer chargé")

print("🔄 Chargement du label encoder...")
with open(LABEL_ENCODER_PATH, 'rb') as f:
    label_encoder = pickle.load(f)
print("✅ Label encoder chargé")

print(f"\n✅ API prête! Catégories: {list(label_encoder.classes_)}\n")

# ============================================================
# Modèles Pydantic
# ============================================================



class TransactionRequest(BaseModel):
    """Requête de classification"""
    description: str = Field(..., description="Description de la transaction")
    amount: Optional[float] = Field(None, description="Montant (optionnel)")
    type: Literal["income", "expense"] = Field(
        ...,
        description="Type de transaction: income ou expense"
    )

    class Config:
        json_schema_extra = {
            "example": {
                "description": "loyer bureau mensuel",
                "amount": 1500.00,
                "type": "expense"
            }
        }


class TransactionResponse(BaseModel):
    """Réponse de classification"""
    success: bool
    category: str
    category_id: int
    confidence: float
    description_processed: str
    timestamp: str
    alternatives: Optional[List[dict]] = None


# ============================================================
# Fonctions utilitaires
# ============================================================

def clean_text(text: str) -> str:
    """Nettoyer le texte"""
    if not text:
        return ""
    text = text.lower()
    text = ' '.join(text.split())
    text = re.sub(r'[^a-z0-9\s]', '', text)
    return text.strip()


def predict_category(description: str):
    """Prédire la catégorie"""
    cleaned = clean_text(description)
    
    if not cleaned:
        raise ValueError("Description vide après nettoyage")
    
    # Tokeniser
    inputs = tokenizer(
        cleaned,
        padding=True,
        truncation=True,
        max_length=64,
        return_tensors='pt'
    )
    
    inputs = {k: v.to(device) for k, v in inputs.items()}
    
    # Prédire
    with torch.no_grad():
        outputs = model(**inputs)
        logits = outputs.logits
        probabilities = torch.softmax(logits, dim=1)[0]
        predicted_idx = torch.argmax(probabilities).item()
        confidence = probabilities[predicted_idx].item()
    
    category_name = label_encoder.inverse_transform([predicted_idx])[0]
    
    # Top 3 alternatives
    top_3_indices = torch.topk(probabilities, k=min(3, len(probabilities))).indices
    alternatives = [
        {
            "category": label_encoder.inverse_transform([int(idx)])[0],
            "confidence": float(probabilities[idx])
        }
        for idx in top_3_indices[1:]
    ]
    
    return category_name, confidence, predicted_idx, alternatives


# ============================================================
# Routes API
# ============================================================

@app.get("/")
async def root():
    """Page d'accueil"""
    return {
        "message": "Finance Transaction Classifier API",
        "version": "1.0.0",
        "documentation": "/docs"
    }





@app.post("/classify", response_model=TransactionResponse)
async def classify(request: TransactionRequest):
    """
    Classifier une transaction
    
    **Exemple de requête:**
```json
    {
      "description": "loyer bureau mensuel",
      "amount": 1500
    }
```
    
    **Exemple de réponse:**
```json
    {
      "success": true,
      "category": "Rent",
      "category_id": 6,
      "confidence": 0.987,
      "description_processed": "loyer bureau mensuel",
      "timestamp": "2024-03-15T10:30:00",
      "alternatives": [
        {"category": "Utilities", "confidence": 0.008}
      ]
    }
```
    """
    try:
        category, confidence, category_id, alternatives = predict_category(request.description)
        
        return {
            "success": True,
            "category": category,
            "category_id": int(category_id),
            "confidence": round(confidence, 4),
            "description_processed": clean_text(request.description),
            "timestamp": datetime.now().isoformat(),
            "alternatives": alternatives
        }
        
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur: {str(e)}")


@app.get("/categories")
async def get_categories():
    """Obtenir toutes les catégories"""
    return {
        "total": len(label_encoder.classes_),
        "categories": [
            {"id": i, "name": cat}
            for i, cat in enumerate(label_encoder.classes_)
        ]
    }


# Pour lancer: uvicorn app.main:app --reload