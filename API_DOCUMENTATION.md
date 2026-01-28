# Growfy API Documentation

## Base URL
```
Production: https://api.growfy.com
Development: http://localhost:3000
```

## Authentication

All API requests require JWT authentication via Bearer token.

```bash
Authorization: Bearer <your_jwt_token>
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "your_password"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

---

## Diagnosis

### Create Diagnosis
```http
POST /diagnosis
Authorization: Bearer <token>

{
  "funnelStage": "ACQUISITION",
  "bottleneck": "Low organic traffic",
  "limitingMetric": "Organic Sessions",
  "currentValue": 1000,
  "targetValue": 5000,
  "dataSource": "Google Analytics"
}
```

### Get All Diagnoses
```http
GET /diagnosis
Authorization: Bearer <token>
```

---

## Hypotheses

### Create Hypothesis
```http
POST /lab/hypotheses
Authorization: Bearer <token>

{
  "diagnosisId": "uuid",
  "problem": "Low conversion rate on landing page",
  "assumption": "Clearer CTA will increase conversions",
  "proposedAction": "Test new CTA button design",
  "expectedResult": "Increase conversion rate by 20%",
  "primaryMetric": "Conversion Rate",
  "channel": "PAID",
  "expectedImpact": 20
}
```

### Get Ranked Hypotheses
```http
GET /prioritization/ranked
Authorization: Bearer <token>
```

**Response:** Hypotheses sorted by customPriority then ICE score

---

## Experiments

### Create Experiment
```http
POST /lab/experiments
Authorization: Bearer <token>

{
  "hypothesisId": "uuid",
  "name": "CTA Button Test",
  "type": "A/B",
  "testedVariable": "Button Color",
  "completionCriteria": "1000 conversions or 14 days"
}
```

### Create Variant
```http
POST /lab/variants
Authorization: Bearer <token>

{
  "experimentId": "uuid",
  "name": "Variant A - Blue Button",
  "description": "Blue CTA button",
  "copy": "Get Started Now",
  "targetAudience": "New visitors",
  "creativeType": "IMAGE",
  "imageUrl": "https://..."
}
```

### Get Statistical Analysis
```http
GET /lab/experiments/:id/significance
Authorization: Bearer <token>
Body: {
  "controlId": "uuid",
  "variantId": "uuid"
}
```

### Get Bayesian Analysis
```http
GET /lab/experiments/:id/bayesian
Authorization: Bearer <token>
Body: {
  "controlId": "uuid",
  "variantId": "uuid"
}
```

---

## Learning

### Create Learning
```http
POST /learning
Authorization: Bearer <token>

{
  "experimentId": "uuid",
  "hypothesisId": "uuid",
  "result": "VALIDATED",
  "keyLearning": "Blue CTA button increased conversions by 25%",
  "whatToRepeat": "Use blue for primary CTAs",
  "whatToAvoid": "Avoid red buttons on landing pages",
  "nextStep": "Scale blue CTA to all landing pages",
  "channel": "PAID",
  "impactedMetric": "Conversion Rate"
}
```

### Search Learnings
```http
GET /learning/search?q=conversion&channel=PAID
Authorization: Bearer <token>
```

---

## Decisions

### Get Recommendations
```http
GET /decision/recommendations
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "hypothesisId": "uuid",
    "action": "SCALE",
    "reasoning": "Melhoria de 25% com 98% de confiança",
    "improvement": 25.5,
    "confidence": 98.2
  }
]
```

---

## Tools

### Create Tracked Link
```http
POST /tools/links
Authorization: Bearer <token>

{
  "originalUrl": "https://yoursite.com/offer",
  "campaignName": "Black Friday 2024",
  "channel": "INSTAGRAM",
  "utmSource": "instagram",
  "utmMedium": "social",
  "utmCampaign": "blackfriday"
}
```

**Response:**
```json
{
  "id": "uuid",
  "shortCode": "abc12345",
  "shortUrl": "https://growfy.com/l/abc12345",
  "clicks": 0
}
```

### Create Landing Page
```http
POST /tools/pages
Authorization: Bearer <token>

{
  "slug": "black-friday-offer",
  "title": "Black Friday Special",
  "content": "<h1>50% Off!</h1>...",
  "metaTitle": "Black Friday - 50% Off",
  "metaDescription": "Limited time offer"
}
```

---

## Quality Control

### Get Quality Gates
```http
GET /quality/gates
Authorization: Bearer <token>
```

### Get Automated Alerts
```http
GET /quality/alerts
Authorization: Bearer <token>
```

---

## Integrations

### Connect Instagram
```http
GET /integrations/instagram/auth
Authorization: Bearer <token>
```

### Sync Data Sources
```http
POST /integrations/sync/trigger
Authorization: Bearer <token>
```

---

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid token |
| 403 | Forbidden - Workflow violation |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## Rate Limits

- **Standard:** 100 requests/minute
- **Sync Jobs:** 10 requests/minute

---

## Webhooks (Coming Soon)

Subscribe to events:
- `experiment.completed`
- `learning.created`
- `decision.recommended`
