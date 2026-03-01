FROM python:3.10-slim

WORKDIR /app

# Copy requirements and install dependencies
COPY requirements.txt .
# Install gcc and other build deps if needed, but wheel builds usually exist for these. 
RUN pip install --no-cache-dir -r requirements.txt

# Copy application files
COPY . .

# Generate ONNX optimized model for AMD inference
RUN python models/export_onnx.py

# Expose the API port
EXPOSE 8000

# Command to run the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
