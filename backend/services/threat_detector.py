import re
import os
import onnxruntime as ort
import numpy as np

class HybridThreatDetector:
    """
    Combines rule-based classification with a lightweight ONNX-exported PyTorch model
    to detect phishing or malicious patterns.
    """
    def __init__(self):
        self.suspicious_keywords = ["urgent", "password", "verify", "account suspended", "login", "update payment", "invoice"]
        self.suspicious_domains = ["bit.ly", "tinyurl.com", "ngrok.io", "login-", "secure-"]
        
        # Load ONNX model if exists, else it will just rely on rules
        self.model_path = os.path.join(os.path.dirname(__file__), "..", "models", "model.onnx")
        self.ort_session = None
        
        if os.path.exists(self.model_path):
            # ONNX Runtime for CPU execution
            self.ort_session = ort.InferenceSession(self.model_path)
            
    def _extract_features(self, text: str) -> list:
        # Dummy feature extraction for the lightweight ML model
        # Real version would use TF-IDF or simple embeddings
        features = [0.0] * 10
        text_lower = text.lower()
        if "urgent" in text_lower: features[0] = 1.0
        if "password" in text_lower: features[1] = 1.0
        if "http" in text_lower: features[2] = 1.0
        return features

    def analyze_text(self, text: str) -> tuple[bool, str, list]:
        """
        Returns (threat_found, risk_level, list_of_flags)
        """
        flags = []
        text_lower = text.lower()
        
        # Rule-based tier
        for kw in self.suspicious_keywords:
            if kw in text_lower:
                flags.append(f"Urgency/Phishing keyword detected: '{kw}'")
                
        # Link detection rule
        urls = re.findall(r'(https?://[^\s]+)', text)
        if urls:
            flags.append(f"Contains {len(urls)} external links.")
            for url in urls:
                if any(domain in url for domain in self.suspicious_domains):
                    flags.append(f"Suspicious link domain detected: {url}")
                    
        # ML Inference tier (AMD optimized via ONNX)
        ml_threat_score = 0.0
        if self.ort_session:
            # Prepare tensor [1, 10]
            input_features = np.array([self._extract_features(text)], dtype=np.float32)
            outputs = self.ort_session.run(None, {"input": input_features})
            ml_threat_score = float(outputs[0][0][0])
            if ml_threat_score > 0.6:
                flags.append(f"AI Model flagged structural anomalies (Score: {ml_threat_score:.2f})")
                
        # Aggregate Risk
        risk_level = "Low"
        if len(flags) > 2 or ml_threat_score > 0.8:
            risk_level = "High"
        elif len(flags) > 0:
            risk_level = "Medium"
            
        return risk_level != "Low", risk_level, flags

    def analyze_url(self, url: str) -> tuple[bool, str, list]:
        flags = []
        if any(domain in url for domain in self.suspicious_domains):
            flags.append(f"Domain '{url}' is known for URL shortening or obfuscation.")
        
        # Simple entropy or length rule
        if len(url) > 100:
            flags.append("URL is suspiciously long, often used to hide real destinations.")
            
        risk_level = "Low"
        if flags:
            risk_level = "High" if len(flags) > 1 else "Medium"
            
        return risk_level != "Low", risk_level, flags
