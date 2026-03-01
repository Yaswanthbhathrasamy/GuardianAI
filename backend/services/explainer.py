class ExplanationEngine:
    """
    Explainable AI Layer. Uses a lightweight local reasoning engine for the MVP.
    The architecture is modular and LLM-ready, allowing seamless integration with 
    local models such as Llama 3 via Ollama if deployment constraints permit.
    """
    def __init__(self):
        # In a full scenario, this could initialize an Ollama client
        self.is_llm_ready = True

    def generate_explanation(self, flags: list, context: str) -> str:
        """
        Converts technical flags into a human-readable, educational explanation.
        """
        if not flags:
            return "This item looks safe. No suspicious indicators were found."

        explanation = "We flagged this for a few reasons that you should be aware of:\n\n"
        
        for flag in flags:
            if "keyword" in flag.lower():
                explanation += "- **Urgency Tactic:** Attackers often use words like 'urgent' or 'password' to panic you into acting quickly without thinking.\n"
            elif "suspicious link" in flag.lower() or "obfuscation" in flag.lower():
                explanation += "- **Hidden Links:** The URL uses a shortener or unusual domain. This is often done to hide the fact that it doesn't lead to the official website.\n"
            elif "anomalies" in flag.lower():
                explanation += "- **AI Pattern Match:** Our machine learning model detected that the structure of this message matches known phishing templates.\n"
            else:
                explanation += f"- **Observation:** {flag}\n"
                
        explanation += "\n**GuardianAI Tip:** Never click links in unexpected emails. Always navigate directly to the official website by typing the address yourself."

        return explanation
