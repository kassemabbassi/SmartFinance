"""
Script de test de l'API
"""

import requests
import json

BASE_URL = "http://localhost:8000"

def test_health():
    """Tester /health"""
    print("🧪 Test: /health")
    response = requests.get(f"{BASE_URL}/health")
    print(f"   Status: {response.status_code}")
    print(f"   Response: {json.dumps(response.json(), indent=2)}")
    print()


def test_classify():
    """Tester /classify"""
    print("🧪 Test: /classify")
    
    examples = [
        {"description": "loyer bureau mensuel", "amount": 1500},
        {"description": "facture électricité", "amount": 200},
        {"description": "déjeuner équipe restaurant", "amount": 150},
        {"description": "salaire employé mars", "amount": 3500},
        {"description": "billet avion paris", "amount": 500},
    ]
    
    for example in examples:
        response = requests.post(f"{BASE_URL}/classify", json=example)
        if response.status_code == 200:
            result = response.json()
            print(f"   ✅ '{example['description']}'")
            print(f"      → {result['category']} ({result['confidence']*100:.1f}%)")
        else:
            print(f"   ❌ Erreur: {response.text}")
    print()


def test_categories():
    """Tester /categories"""
    print("🧪 Test: /categories")
    response = requests.get(f"{BASE_URL}/categories")
    print(f"   {json.dumps(response.json(), indent=2)}")
    print()


if __name__ == "__main__":
    print("=" * 60)
    print("TESTS DE L'API")
    print("=" * 60)
    print()
    
    try:
        test_health()
        test_classify()
        test_categories()
        
        print("=" * 60)
        print("✅ TOUS LES TESTS TERMINÉS")
        print("=" * 60)
        
    except requests.exceptions.ConnectionError:
        print("❌ ERREUR: L'API n'est pas accessible")
        print("   Assurez-vous qu'elle tourne sur http://localhost:8000")
    except Exception as e:
        print(f"❌ ERREUR: {str(e)}")