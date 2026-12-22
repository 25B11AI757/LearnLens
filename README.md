# LEARNLENS — Dark React MVP

## What is included
- Dark responsive React/Vite teacher dashboard.
- Overview: KPIs, assessment trend, competency mastery, priority alerts.
- Learner directory with search and risk filtering.
- Risk-alert queue with explainable factors and suggested actions.
- Competency analytics.
- Intervention planner: add plans and update their status.
- CSV import: load the complete sample assessment dataset directly in the browser.
- Optional FastAPI backend with health, learner-list and learner-detail endpoints.
- Synthetic dataset copied into `dataset/`.

## Run frontend
Requires Node.js 18+.
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. Click **Import sample CSV** in the data-source strip and choose `dataset/learnlens_sample_dataset.csv` (or the CSV downloaded separately).

## Run optional API
Requires Python 3.10+.
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
API docs: http://127.0.0.1:8000/docs

The frontend currently uses CSV import in-browser; API endpoints are supplied as the next integration point and are not yet connected to the UI.

## Important prototype notes
The risk flags are transparent rule-based demo indicators, not trained or validated ML predictions. The sample `future_difficulty` label indicates whether the next assessment score is below 50; the final assessment has no future label. Use teacher review for every alert. Do not use synthetic scores or flags for real student decisions.
