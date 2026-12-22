from pathlib import Path
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/"dataset"/"learnlens_sample_dataset.csv"
app=FastAPI(title="LEARNLENS API",version="1.0.0")
app.add_middleware(CORSMiddleware,allow_origins=["http://localhost:5173"],allow_methods=["*"],allow_headers=["*"])
def get_data():
    if not DATA.exists(): raise HTTPException(404,"Sample CSV not found in dataset folder")
    return pd.read_csv(DATA)
def classify(r):
    p=0; why=[]
    if pd.notna(r.score) and r.score<50:p+=2;why.append("Latest score below 50")
    if pd.notna(r.competency_mastery_pct) and r.competency_mastery_pct<55:p+=2;why.append("Low competency mastery")
    if r.score_trend=="Declining":p+=1;why.append("Declining score trend")
    if pd.notna(r.assignment_completion_pct) and r.assignment_completion_pct<60:p+=1;why.append("Low assignment completion")
    if int(r.missing_assessment or 0)==1:p+=1;why.append("Assessment missing")
    return ("HIGH" if p>=4 else "MEDIUM" if p>=2 else "LOW"),why
@app.get("/api/health")
def health(): return {"status":"ok","service":"LEARNLENS API","data_mode":"synthetic"}
@app.get("/api/learners")
def learners(risk:str|None=None):
    d=get_data();latest=d.sort_values("assessment_date").groupby(["student_id","class_id","subject","competency"],as_index=False).tail(1)
    out=[]
    for _,r in latest.iterrows():
        level,why=classify(r)
        if risk and risk.upper()!=level:continue
        out.append({"student_id":r.student_id,"class_id":r.class_id,"subject":r.subject,"competency":r.competency,"score":None if pd.isna(r.score) else r.score,"mastery":None if pd.isna(r.competency_mastery_pct) else r.competency_mastery_pct,"trend":r.score_trend,"risk":level,"reasons":why})
    return out
@app.get("/api/learner/{student_id}")
def learner(student_id:str):
    d=get_data();r=d[d.student_id==student_id]
    if r.empty:raise HTTPException(404,"Learner not found")
    return r.fillna("").to_dict(orient="records")
