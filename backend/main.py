from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uuid

from services.threat_detector import HybridThreatDetector
from services.explainer import ExplanationEngine
from services.privacy import PrivacyLayer

app = FastAPI(title="GuardianAI Backend")

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Services
privacy_layer = PrivacyLayer()
threat_detector = HybridThreatDetector()
explainer = ExplanationEngine()

# In-memory score tracking (for hackathon purposes)
SCORE_DB = {
    "hygiene_score": 85,
    "metrics": {
        "emails_scanned": 0,
        "phishing_prevented": 0,
        "urls_scanned": 0,
        "malicious_urls_blocked": 0
    }
}

class ScanRequest(BaseModel):
    content: str
    metadata: dict = None

class ScanResponse(BaseModel):
    id: str
    threat_found: bool
    risk_level: str
    flags: list
    message: str

@app.get("/")
def read_root():
    return {"status": "GuardianAI Core Active"}

@app.post("/scan-email", response_model=ScanResponse)
async def scan_email(req: ScanRequest):
    SCORE_DB["metrics"]["emails_scanned"] += 1
    
    # 1. Privacy Layer: Sanitize text
    sanitized_content, tokens_mapped = privacy_layer.sanitize(req.content)
    
    # 2. Threat Detection Layer: Hybrid analysis
    threat_found, risk_level, flags = threat_detector.analyze_text(sanitized_content)
    
    if threat_found:
        SCORE_DB["metrics"]["phishing_prevented"] += 1

    return ScanResponse(
        id=str(uuid.uuid4()),
        threat_found=threat_found,
        risk_level=risk_level,
        flags=flags,
        message="Email processed successfully"
    )

@app.post("/scan-url", response_model=ScanResponse)
async def scan_url(req: ScanRequest):
    SCORE_DB["metrics"]["urls_scanned"] += 1
    
    threat_found, risk_level, flags = threat_detector.analyze_url(req.content)
    
    if threat_found:
        SCORE_DB["metrics"]["malicious_urls_blocked"] += 1
        
    return ScanResponse(
        id=str(uuid.uuid4()),
        threat_found=threat_found,
        risk_level=risk_level,
        flags=flags,
        message="URL processed successfully"
    )

class ExplainRequest(BaseModel):
    flags: list
    context: str

@app.post("/explain-threat")
async def explain_threat(req: ExplainRequest):
    """
    Explainable AI Layer. Converts raw flags into simple human-readable reasonings.
    """
    explanation = explainer.generate_explanation(req.flags, req.context)
    return {"explanation": explanation}

@app.get("/hygiene-score")
async def get_hygiene_score():
    return SCORE_DB

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
