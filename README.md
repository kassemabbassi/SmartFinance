# Smart Finance 💰
### Intelligent Budget Management Platform

> A comprehensive solution combining **Artificial Intelligence**, **Business Intelligence**, and modern **Web Technologies** for smart financial decision-making.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Core Features](#core-features)
- [AI Implementation](#ai-implementation)
- [Business Intelligence](#business-intelligence)
- [Results & Performance](#results--performance)
- [Target Audiences](#target-audiences)
- [Future Enhancements](#future-enhancements)
- [Team](#team)

---

## Overview

**Smart Finance** is an intelligent financial management platform that transforms raw financial data into actionable intelligence through automated analysis, predictive modeling, and interactive visualizations. It is designed to serve both enterprises managing departmental budgets and individuals optimizing personal finances.

---

## Problem Statement

Modern financial management suffers from four key gaps:

| Challenge | Description |
|-----------|-------------|
| **Manual Processing** | Time-consuming categorization and analysis of transactions |
| **Limited Intelligence** | No AI-powered insights or predictions |
| **Poor Visualization** | Lack of comprehensive BI dashboards |
| **Reactive Approach** | Issues discovered after occurrence, not prevented |

---

## Core Features

### 🤖 AI-Powered Automatic Classification
- Intelligent transaction categorization using supervised learning (DistilBERT)
- Automatic learning from user corrections to improve accuracy
- Multi-category classification for complex transactions
- Support for custom categories based on user needs

### 🚨 Anomaly Detection System
- Real-time detection of unusual spending patterns using machine learning (Random Forest)
- Identification of sudden expense spikes and irregular transactions
- Automated alerts for suspicious activities
- Historical anomaly analysis for trend identification

### 📊 Business Intelligence Dashboards
- Real-time financial KPIs (savings rate, expense ratio, budget variance)
- Interactive charts for spending trends and patterns
- Comparative analysis across time periods and categories
- Automated financial report generation

### 🔮 Personalized Recommendations & Predictive Insights
- Personalized budget optimization suggestions
- Predictive forecasting for future expenses and savings
- Early warning system for potential budget overruns
- Smart recommendations to reduce unnecessary spending

---

## AI Implementation

### Model 1 — Transaction Categorization (DistilBERT)

A fine-tuned DistilBERT transformer model for automatic classification of financial transactions.

**Dataset**
- Source: Personal Finance Data (Kaggle)
- Original size: 1,500 records → Augmented to **108,843 transactions**
- Coverage: January 2020 – December 2024
- Categories: Food & Drink, Rent, Utilities, Entertainment, Salary, Investment

**Preprocessing Pipeline**
1. Data quality checks (missing values, duplicates)
2. Feature engineering (Min-Max normalization, text cleaning, tokenization)
3. Label encoding for multi-class classification

**Training Configuration**

| Parameter | Value |
|-----------|-------|
| Model | DistilBERT (fine-tuned) |
| Optimizer | AdamW |
| Learning Rate | 2e-5 |
| Max Epochs | 10 |
| Warmup Steps | 300 |
| Early Stopping | Enabled |

**Results**

| Metric | Score |
|--------|-------|
| Best Validation Accuracy | **92.93%** |
| Final Training Accuracy | 92.84% |
| Final Validation Accuracy | 92.93% |

**Deployment:** Serialized model served via FastAPI RESTful endpoints with batch processing optimization.

---

### Model 2 — Financial Anomaly Detection (Random Forest)

A Random Forest Classifier for real-time fraud detection and anomaly screening.

**Dataset**
- Source: Financial Transactions Dataset for Fraud Detection (Kaggle)
- Size: 5 million synthetically generated transactions
- Features: Transaction metadata, behavioral scores, geo-anomaly scores, fraud labels

**Preprocessing Pipeline**
1. Data cleaning (missing values, timestamp validation)
2. Feature engineering (temporal extraction, cyclic sine/cosine encoding)
3. Standard scaling for numerical normalization

**Model Choice Rationale**
- Handles imbalanced datasets effectively (fraud is inherently rare)
- Provides feature importance for explainability
- Ensemble approach resistant to overfitting
- Fast training and inference

**Deployment:** Integrated with FastAPI backend for real-time transaction screening and alert triggering.

---

### AI System Integration

```
Transaction Input
      │
      ├──► Model 1 (DistilBERT) ──► Category Classification
      │
      └──► Model 2 (Random Forest) ──► Anomaly / Fraud Detection
                    │
                    ▼
         FastAPI Backend Orchestration
                    │
                    ▼
           BI Dashboards & User Insights
```

---

## Business Intelligence

### Data Pipeline Architecture

```
Raw Transaction Data
        │
        ▼
   AI Processing (Categorization + Anomaly Detection)
        │
        ▼
   Data Aggregation (OLAP Warehouse)
        │
        ▼
   BI Layer (KPIs + Dashboards)
        │
        ▼
   Interactive Visualizations & Reports
```

### OLTP / OLAP Architecture

- **OLTP Layer** — PostgreSQL for real-time transactional operations
- **OLAP Layer** — Star schema data warehouse optimized for analytical queries
- **ETL Pipeline** — Batch nightly processing + real-time streaming for critical metrics

### Big Data Technologies

| Technology | Role |
|------------|------|
| Apache Spark | Distributed processing and ML training |
| Apache Kafka | Real-time event streaming |
| Apache Hadoop / AWS S3 | Data lake storage |
| Apache Parquet | Columnar storage for analytical workloads |

### Key Performance Indicators (KPIs)

**Financial Health Metrics**
- **Savings Rate** = (Income − Expenses) / Income × 100%
- **Expense Ratio** = Total Expenses / Total Income
- **Budget Variance** = Actual Spending − Planned Budget
- **Monthly Cash Flow** = Net income after all expenses

**AI-Driven Metrics**
- Classification confidence score (Model 1)
- Anomaly detection rate (Model 2)
- Category efficiency and spending optimization potential

### Interactive Dashboards

| Dashboard | Description |
|-----------|-------------|
| **Executive Summary** | High-level KPIs, trends, top spending categories, anomaly alerts |
| **Detailed Analytics** | Granular transaction history, filterable views, drill-down capability |
| **Predictive Insights** | Expense forecasting, goal progress, budget recommendations |

### Visualization Technologies
Line charts, bar charts, pie charts, heatmaps, and scatter plots — all with dynamic filtering, drill-down, hover tooltips, and export capabilities (PDF, Excel, CSV).

---

## Results & Performance

| Achievement | Detail |
|-------------|--------|
| Transaction Categorization Accuracy | **92.93%** (DistilBERT) |
| Dataset Expansion | 1,500 → 108,843 records via data augmentation |
| Anomaly Detection | Functional real-time baseline with Random Forest |
| Integration | End-to-end AI + BI + Web via FastAPI |
| Development Timeline | **12 hours** (Coding Moon Challenge 4) |

---

## Target Audiences

### 🏢 Enterprises
- Centralized expense management across departments
- Budget control and variance analysis
- Financial forecasting for strategic planning
- Compliance monitoring and audit trails

### 👤 Individuals
- Personal budget optimization
- Savings goal tracking and achievement
- Spending habit analysis and improvement
- Financial health monitoring

---

## Future Enhancements

- LSTM / Autoencoder models for sequential anomaly detection
- NLP-powered chatbot for financial guidance
- Mobile applications (iOS & Android)
- Banking API integration for automatic transaction import
- Multi-currency support for international users
- Advanced long-term predictive analytics

---

## Team

**No Name Team** — Coding Moon Challenge 4 | February 14, 2026

| Name | Role |
|------|------|
| Islem Chammakhi | Team Member |
| Firas Ben Ali | Team Member |
| Mohamed Kassem Abbassi | Team Member |

---

> *Smart Finance — Transforming raw financial data into strategic decision-making tools.*