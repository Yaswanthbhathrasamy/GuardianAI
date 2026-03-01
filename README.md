# GuardianAI – Explainable AI Security Copilot for Students

GuardianAI is a privacy-first, AI-powered cybersecurity assistant designed to protect students and campus environments from phishing attacks, malicious URLs, suspicious attachments, and risky digital behaviors. 

## 🎯 Problem Statement
Students are frequently targeted by sophisticated phishing campaigns and malicious links masquerading as official campus communications, financial aid updates, or urgent account notices. Traditional security tools simply block access without explanation, leaving users confused and vulnerable to future attacks. **GuardianAI** solves this by not only detecting threats with high accuracy but also providing clear, Explainable AI (XAI) reasoning in human-readable language—creating a "teach-back" learning loop that improves the user's digital literacy over time.

## 🏗️ System Architecture

GuardianAI is designed with a clean, layered architectural separation:

1. **Input Layer**: Handles email content, URL scanning, file metadata, and captures real-time data securely via the integrated browser extension.
2. **Privacy & Security Layer**: Sanitizes incoming data using content hashing and token masking before it reaches the detection engine. No raw Personally Identifiable Information (PII) is stored or processed.
3. **Threat Detection Layer**: A hybrid engine combining rapid rule-based logic (domain mismatch, urgency keywords) with a lightweight PyTorch machine learning classifier to catch structural anomalies and zero-day phishing templates.
4. **Explainable AI Layer**: Uses a lightweight local reasoning engine for the MVP to translate technical threat flags into simple, educational explanations. The architecture is modular and LLM-ready, allowing seamless integration with local models such as Llama 3 via Ollama if deployment constraints permit.
5. **Analytics & Dashboard Layer**: A premium, React-based dashboard featuring a Digital Hygiene Score, anonymized campus threat metrics, and a real-time threat alert feed.

## ✨ Key Features
* **Real-time Threat Alerts**: Instant notifications for risky emails and URLs.
* **Risk Level Indicator**: Color-coded severity (Low/Medium/High).
* **"Why is this risky?" XAI Panel**: Transparent AI reasoning explaining exactly why an item was flagged.
* **Digital Hygiene Tracker**: Tracks personal and campus-wide security health scores.
* **Privacy-First Design**: Local inference and PII masking ensure student data never leaves the campus boundary unencrypted.

## 🚀 AMD Hardware Utilization & Optimization
The ML pipeline is deeply optimized for modern hardware. **The ONNX model is quantized (INT8) for efficient execution on AMD Ryzen CPUs, ensuring low latency and minimal power consumption during continuous monitoring.** This allows the core threat detection to run seamlessly in the background of a student's laptop without draining the battery or causing system lag. For environments with AMD GPUs, ONNX Runtime easily scales to utilize hardware acceleration.

## 🔒 Deployment & Security Isolation
The entire system is designed to run locally by default to maintain privacy and reduce cloud dependency. **The backend runs in an isolated Docker container to prevent cross-process data leakage and improve system security.**

### Local Setup Instructions (Docker)
1. Ensure you have Docker and Docker Compose installed.
2. Clone this repository.
3. Start the system:
   ```bash
   docker-compose up --build -d
   ```
4. Access the Dashboard at [http://localhost:5173](http://localhost:5173).
5. Load the Browser Extension by navigating to `chrome://extensions`, enabling "Developer mode", and clicking "Load unpacked" to select the `extension/` folder.

## 📈 Performance Benchmarking Strategy
* **Latency**: Measure end-to-end classification time (target: < 50ms per URL/email on AMD Ryzen CPUs).
* **Throughput**: Load testing the FastAPI endpoints using continuous traffic from the browser extension.
* **Resource Cost**: Monitor RAM and CPU delta before and after the Docker containers are instantiated.

## 🌍 Scalability Roadmap
The system is designed for **horizontal scalability, allowing deployment across multiple campus endpoints with centralized anonymized analytics aggregation.** Nodes can be spun up independently while feeding hygiene metrics to a central campus database without exposing individual PII.

## 🔮 Future Enhancement Plan
* **Behavioral Anomaly Detection**: Expanding beyond static analysis to identify unusual login times or impossible travel dynamics.
* **Multimodal Threat Detection**: Integrating vision models to catch QR-code phishing (Quishing) and malicious image attachments.
* **Federated Learning**: Allowing different university campuses to share threat models without sharing the underlying raw email data.
