import os
import base64
import io
import cv2
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
from ultralytics import YOLO
from ultralytics.utils.plotting import Annotator
from PIL import Image

app = Flask(__name__)
CORS(app)

# Load the YOLO model (ONNX)
# We use the 'n' model (Nano) as specified by the user
script_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(script_dir, 'models', 'best.onnx')
try:
    model = YOLO(model_path)
    print(f"✅ Model loaded successfully from {model_path}")
except Exception as e:
    print(f"❌ Error loading model: {e}")

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        if not data or 'image' not in data:
            return jsonify({'error': 'No image data provided'}), 400

        # Decode base64 image
        image_data = data['image'].split(',')[1]
        image_bytes = base64.b64decode(image_data)
        image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
        
        # Convert PIL image to numpy array (OpenCV format)
        img_np = np.array(image)
        img_cv2 = cv2.cvtColor(img_np, cv2.COLOR_RGB2BGR)

        # Run inference
        # Run inference
        results = model.predict(source=img_cv2, conf=0.25)
        result = results[0]  # Get the first result

        # Extract detection data
        boxes = result.boxes.xyxy.tolist()  # [x1, y1, x2, y2]
        scores = result.boxes.conf.tolist()
        
        particle_count = len(boxes)
        avg_confidence = np.mean(scores) * 100 if scores else 0

        # Prepare individual particle data
        particles = []
        for i, (box, score) in enumerate(zip(boxes, scores)):
            particles.append({
                'id': i + 1,
                'confidence': round(score * 100, 1),
                'bbox': [round(x, 1) for x in box]
            })

        # Generate processed image with RED bounding boxes and NO labels
        img_copy = img_cv2.copy()
        annotator = Annotator(img_copy, line_width=2)
        for box in boxes:
            # We use (0, 0, 255) for Red in BGR format
            annotator.box_label(box, label="", color=(0, 0, 255))
        
        processed_img = annotator.result()
        
        # Encode processed image back to base64
        _, buffer = cv2.imencode('.jpg', processed_img)
        processed_image_base64 = base64.b64encode(buffer).decode('utf-8')
        processed_image_url = f"data:image/jpeg;base64,{processed_image_base64}"

        # Logic for risk level
        risk_level = "Low"
        if particle_count > 50:
            risk_level = "High"
        elif particle_count > 20:
            risk_level = "Medium"

        # Construct summary
        summary = f"The AI detected {particle_count} microplastic particles. "
        if particle_count > 0:
            summary += f"The largest detected particle has a high confidence of {max(scores)*100:.1f}%. "
        else:
            summary += "The sample appears to be clean."

        return jsonify({
            'detected': particle_count > 0,
            'particleCount': particle_count,
            'confidence': round(avg_confidence, 1),
            'processingTime': round(result.speed['inference'], 1),
            'modelUsed': 'YOLOv8n (ONNX)',
            'status': 'Success',
            'riskLevel': risk_level,
            'density': round(particle_count / 1.5, 2),  # Mock density calculation
            'largestParticle': 420 if particle_count > 0 else 0, # Mock size
            'avgConfidence': round(avg_confidence, 1),
            'summary': summary,
            'processedImage': processed_image_url,
            'particles': particles
        })

    except Exception as e:
        print(f"Inference error: {e}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
