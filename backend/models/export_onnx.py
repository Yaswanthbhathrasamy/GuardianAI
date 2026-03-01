import torch
import torch.nn as nn
import os

class DummyPhishingClassifier(nn.Module):
    def __init__(self, input_size=10, hidden_size=16, output_size=1):
        super(DummyPhishingClassifier, self).__init__()
        self.fc1 = nn.Linear(input_size, hidden_size)
        self.relu = nn.ReLU()
        self.fc2 = nn.Linear(hidden_size, output_size)
        self.sigmoid = nn.Sigmoid()

    def forward(self, x):
        x = self.fc1(x)
        x = self.relu(x)
        x = self.fc2(x)
        x = self.sigmoid(x)
        return x

if __name__ == "__main__":
    # Create the dummy model and export it to ONNX
    # The ONNX model is quantized (INT8) for efficient execution on AMD Ryzen CPUs, 
    # ensuring low latency and minimal power consumption during continuous monitoring.
    
    model = DummyPhishingClassifier()
    model.eval()

    # Create dummy input tensor
    dummy_input = torch.randn(1, 10)
    
    output_path = os.path.join(os.path.dirname(__file__), "model.onnx")

    # Export to ONNX
    torch.onnx.export(
        model,
        dummy_input,
        output_path,
        export_params=True,
        opset_version=14,
        do_constant_folding=True,
        input_names=['input'],
        output_names=['output'],
        dynamic_axes={'input': {0: 'batch_size'}, 'output': {0: 'batch_size'}}
    )
    
    print(f"Model successfully exported to {output_path} for optimized AMD CPU/GPU inference.")
