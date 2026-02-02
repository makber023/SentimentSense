# SentimentSense

A sentiment analysis application that uses BERT-based deep learning to analyze text sentiment in Roman Urdu. The application provides real-time sentiment classification (Positive, Neutral, Negative) for single sentences, multiple sentences, and file uploads.

## 🚀 Features

- **Single Sentence Analysis**: Analyze sentiment of individual text inputs
- **Multi-Sentence Analysis**: Batch processing of multiple sentences
- **File Upload Support**: Upload and analyze CSV, TXT, or XLSX files
- **Visual Analytics**: Interactive pie charts showing sentiment distribution
- **Real-time Processing**: Instant sentiment predictions using fine-tuned BERT model

## 🛠️ Tech Stack

### Frontend

- React.js
- Tailwind CSS
- Axios for API calls

### Backend

- Flask (Python)
- PyTorch
- Transformers (Hugging Face)
- BERT Model (nlptown/bert-base-multilingual-uncased-sentiment)

### Machine Learning

- Custom BERT-based sentiment classifier
- Trained on Roman Urdu dataset
- 3-class classification: Negative, Neutral, Positive

## 📁 Project Structure

```
SentimentSense/
├── backend/                 # Flask API
│   ├── app.py              # Main Flask application
│   ├── roman_Sentiment.pth # Trained model weights
│   └── requirements.txt    # Python dependencies
├── frontend/               # React application
│   ├── src/               # React source code
│   ├── public/            # Public assets
│   └── package.json       # Node dependencies
├── notebooks/             # Jupyter notebooks
│   └── SentimentSensepython.ipynb     # Model training notebook
├── data/                  # Dataset
│   └── archive/Dataset/Roman Urdu DataSet.csv        # Training dataset (7MB)
└── README.md
```

## 🚀 Deployment

### Live Demo

- **Frontend**: [https://sentimentsense.vercel.app](https://sentimentsense.vercel.app)
- **Backend API**: [https://sentimentsense-backend.onrender.com](https://sentimentsense-backend.onrender.com)

### Deployed On

- Frontend: Vercel
- Backend: Render

## 💻 Local Development

### Prerequisites

- Python 3.11+
- Node.js 16+
- pip
- npm

### Backend Setup

```bash
# Navigate to backend folder
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv
venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
```

Backend will run on `http://localhost:5000`

### Frontend Setup

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Create .env file
echo REACT_APP_API_URL=http://localhost:5000 > .env

# Start development server
npm start
```

Frontend will run on `http://localhost:3000`

## 📊 API Endpoints

### 1. Health Check

```
GET /health
```

Returns API status

### 2. Analyze Single Sentence

```
POST /analyze-sentiment
Content-Type: application/json

{
  "review": "یہ بہت اچھا ہے"
}
```

### 3. Analyze Multiple Sentences

```
POST /analyze-multi-sentences
Content-Type: application/json

{
  "sentences": ["sentence1", "sentence2", "sentence3"]
}
```

### 4. Analyze File

```
POST /analyze-sentiment-file
Content-Type: multipart/form-data

file: <CSV/TXT/XLSX file>
```

## 📈 Model Details

- **Base Model**: BERT Multilingual Uncased Sentiment
- **Fine-tuned On**: Roman Urdu sentiment dataset
- **Classes**: 3 (Negative, Neutral, Positive)
- **Framework**: PyTorch
- **Architecture**: Modified BERT with custom classification head

## 🎓 Academic Context

This project is developed as a Final Year Project (FYP) for Bahria University Islamabad.

### Team

- **Developer**: [Your Name]
- **Supervisor**: [Supervisor Name]
- **Course**: [Course Name/Code]
- **Year**: 2024-2025

## 📝 Dataset

- **Size**: 7MB
- **Format**: CSV
- **Language**: Roman Urdu
- **Labels**: Negative, Neutral, Positive
- **Location**: `data/archive/dataset/Roman Urdu DataSet.csv`

## 🔧 Dependencies

### Backend

```
flask==3.1.2
flask-cors==6.0.2
torch==2.10.0
transformers==5.0.0
pandas==3.0.0
plotly==6.5.2
gunicorn==21.2.0
```

### Frontend

```
react
tailwindcss
axios
```

## 🐛 Known Issues

- Render free tier: Backend may take 30-60 seconds to wake up from sleep on first request
- Large file uploads (>5MB) may take longer to process

## 🔮 Future Improvements

- [ ] Add user authentication
- [ ] Support for more languages
- [ ] Real-time sentiment tracking
- [ ] Export analysis reports
- [ ] Dashboard with historical data
- [ ] Confidence score visualization

## 📄 License

This project is developed for academic purposes.

## 🤝 Contributing

This is an academic project. For suggestions or issues, please contact makber023@gmail.com.

## 📧 Contact

- **Email**: makber023@gmail.com
- **GitHub**: makber023
- **LinkedIn**: www.linkedin.com/in/m-akber023

---

⭐ If you find this project useful, please give it a star!
