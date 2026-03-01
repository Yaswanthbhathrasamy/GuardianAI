import re
import hashlib

class PrivacyLayer:
    """
    Ensures no raw PII or sensitive data is processed by the external AI/Analytics systems.
    """
    def __init__(self):
        # Extremely simplified PII regexes for hackathon MVP
        self.email_regex = re.compile(r'[\w\.-]+@[\w\.-]+')
        self.phone_regex = re.compile(r'\+?\d{10,14}')
        
    def sanitize(self, text: str):
        """
        Replaces sensitive information with hashes or placeholders.
        """
        tokens_mapped = {}
        
        def email_replacer(match):
            email = match.group(0)
            token = f"[EMAIL_MASK_{hashlib.md5(email.encode()).hexdigest()[:8]}]"
            tokens_mapped[token] = email
            return token
            
        def phone_replacer(match):
            phone = match.group(0)
            token = "[PHONE_MASK]"
            tokens_mapped[token] = phone
            return token

        sanitized_text = self.email_regex.sub(email_replacer, text)
        sanitized_text = self.phone_regex.sub(phone_replacer, sanitized_text)
        
        return sanitized_text, tokens_mapped
