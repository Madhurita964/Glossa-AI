# 🌍 GLOSSA AI — Language Translation Platform

### Every Language Has a Story. Understand Them All.

GLOSSA AI is a modern, interactive language translation web application designed to make multilingual communication easier and more accessible. It allows users to translate text between different languages through an intuitive interface, with automatic language detection and built-in speech functionality.

The application combines a React-based frontend with a Python FastAPI backend, integrating the LibreTranslate API to provide translation capabilities.

---

## 🚀 Live Demo

🌐 **Website:** [https://glossa-ai-web.vercel.app/](https://glossa-ai-web.vercel.app/)

💻 **GitHub Repository:** [https://github.com/Madhurita964/Glossa-AI](https://github.com/Madhurita964/Glossa-AI)

---

## ✨ Features

- **Multi-Language Translation:** Translate text between supported languages.
- **Automatic Language Detection:** Automatically identify the source language.
- **Dynamic Language Selection:** Retrieve available languages from the translation service.
- **Language Swapping:** Instantly switch source and target languages.
- **Text-to-Speech:** Listen to original and translated text using browser speech synthesis.
- **Translation History:** Keep track of previous translations using browser LocalStorage.
- **Copy to Clipboard:** Easily copy translated content.
- **Character Counter:** Monitor text length while typing.
- **Responsive Interface:** Designed to work across desktop and mobile devices.
- **Error Handling:** Display meaningful messages when translation services are unavailable.

---

## 🛠️ Technology Stack

### Frontend
- React.js
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- Lucide React

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic
- HTTPX

### Translation Service
- LibreTranslate API

### Deployment
- Vercel — Frontend
- Render — Backend

---

## 🏗️ Project Architecture

GLOSSA AI follows a frontend-backend architecture.

1. The user enters text and selects the desired languages.
2. The React frontend sends a request to the FastAPI backend.
3. The backend communicates with the LibreTranslate API.
4. The translation service processes the request.
5. The backend returns the translated result to the frontend.
6. The translated text is displayed in the application.

---

## 📂 Project Structure

```text
Glossa-AI/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Workspace.jsx
│   │   ├── hooks/
│   │   │   └── useHistory.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── vercel.json
│   └── .env.example
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   └── config.py
│   │   ├── routes/
│   │   │   └── api.py
│   │   ├── schemas/
│   │   │   └── translate.py
│   │   ├── services/
│   │   │   └── translator.py
│   │   └── main.py
│   ├── requirements.txt
│   ├── render.yaml
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run GLOSSA AI locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Madhurita964/Glossa-AI.git
```

```bash
cd Glossa-AI
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` and configure the environment variables.

Start the backend server:

```bash
uvicorn app.main:app --reload --port 8000
```

Backend API:

```text
http://localhost:8000
```

FastAPI documentation:

```text
http://localhost:8000/docs
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

### Backend Configuration

Create `backend/.env`:

```env
LIBRETRANSLATE_URL=https://libretranslate.com
LIBRETRANSLATE_API_KEY=
CORS_ORIGINS=http://localhost:5173
MAX_TEXT_LENGTH=5000
```

### Frontend Configuration

Create `frontend/.env`:

```env
VITE_API_BASE_URL=
```

For production, set `VITE_API_BASE_URL` to your deployed backend URL.

**Note:** Keep API keys and sensitive credentials on the backend. Never expose private API keys in frontend environment variables.

---

## 🔌 API Endpoints

The FastAPI backend provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| GET | `/api/languages` | Retrieve supported languages |
| POST | `/api/detect` | Detect the input language |
| POST | `/api/translate` | Translate text |

### Translation Request Example

**POST** `/api/translate`

```json
{
  "text": "Hello, how are you?",
  "source": "auto",
  "target": "hi"
}
```

### Response Example

```json
{
  "translated_text": "नमस्ते, आप कैसे हैं?",
  "source": "en",
  "target": "hi"
}
```

---

## ☁️ Deployment

### Frontend — Vercel

1. Import the GitHub repository into Vercel.
2. Set the Root Directory to `frontend`.
3. Select Vite as the framework.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Configure `VITE_API_BASE_URL` with your Render backend URL.
7. Deploy the application.

### Backend — Render

1. Create a new Web Service on Render.
2. Connect the GitHub repository.
3. Set the Root Directory to `backend`.
4. Set the build command:

```bash
pip install -r requirements.txt
```

5. Set the start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

6. Configure the environment variables.
7. Add your Vercel website URL to `CORS_ORIGINS`.
8. Deploy the backend.

---

## 🧠 Learning Outcomes

Through this project, I explored:

- Full-stack application development.
- REST API integration.
- Frontend and backend communication.
- Working with external translation services.
- Asynchronous HTTP requests.
- FastAPI backend development.
- Browser-based speech synthesis.
- LocalStorage for persistent user history.
- Deployment and environment configuration.

---

## 🔮 Future Enhancements

- Voice input and speech recognition.
- Document translation support.
- More translation provider integrations.
- Translation suggestions and contextual meanings.
- Advanced language insights.
- Improved translation history management.

---

## 👩‍💻 Author

**Madhurita Ghosh**

GitHub: [@Madhurita964](https://github.com/Madhurita964)

Project: [GLOSSA AI](https://github.com/Madhurita964/Glossa-AI)

Live Demo: [glossa-ai-web.vercel.app](https://glossa-ai-web.vercel.app/)

---

## 📜 License

This project is developed for educational and personal learning purposes.

---

⭐ If you find this project interesting, consider giving the repository a star!

**GLOSSA AI — Connecting People Through Languages.** 🌍
