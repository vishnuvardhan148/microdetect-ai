# MicroDetect AI: Microplastic Detection Platform 🔬

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

MicroDetect AI is a state-of-the-art web application designed for the real-time detection and analysis of microplastics in microscopic images. Utilizing custom-trained **YOLOv8n** (You Only Look Once) models and high-performance web technologies, it provides researchers and environmentalists with a powerful tool to quantify plastic pollution at the micro-scale.

## 🚀 Features

- **Real-Time Detection**: Lightning-fast inference using YOLOv8n (ONNX format).
- **High-Fidelity Visualization**: Red bounding boxes for clear identification of particles.
- **Detailed Particle Analysis**: Individual confidence scores and coordinates for every detected particle.
- **Interactive Analytics**: Dashboard for viewing risk levels, particle counts, and sample density.
- **Microscopy Integration**: Optimized for dark-field microscopic imagery.
- **Responsive UI**: Premium, futuristic interface built with React and Vite.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Lucide React (Icons), CSS3 (Modern Glassmorphism).
- **Backend**: Flask (Python), Ultralytics YOLOv8, OpenCV, Pillow.
- **Model Architecture**: YOLOv8n (Nano) exported to ONNX for cross-platform efficiency.

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18+)
- Python (3.9+)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/vishnuvardhan148/microdetect-ai.git
cd microdetect-ai
```

### 2. Backend Setup
```bash
cd backend
# Create a virtual environment
python -m venv venv
source venv/Scripts/activate  # On Windows: venv\Scripts\activate
# Install dependencies
pip install flask flask-cors ultralytics opencv-python pillow numpy
# Start the backend server
python app.py
```

### 3. Frontend Setup
```bash
# From the root directory
npm install
# Start the development server
npm run dev -- --port 3001
```

## 🖥️ Usage

1. Open the platform at `http://localhost:3001`.
2. Navigate to the **Detection** section.
3. Upload a microscopic image (PNG/JPG).
4. View the **Visual Output** with red bounding boxes.
5. Review the **Detailed Particle Analysis** section for precise confidence scores.

## 🧠 Model Information
The system currently uses a custom-trained **YOLOv8n** model optimized for micro-scale particle detection.
- **Input Size**: 640x640
- **Threshold**: 0.25 confidence
- **Output**: Bounding boxes + Confidence Scores

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

---
Built with ❤️ for Environmental Science 🌍
