# GLOSSA AI

**Every Language Has a Story. Understand Them All.**

GLOSSA AI is a web-based text translation application powered by the **DeepL API**. It combines a React interface with a Python/FastAPI backend. The backend securely communicates with DeepL, so the API key is never exposed in the browser.

## Features

- Translate text between languages supported by DeepL.
- Automatic source-language detection when **Detect language** is selected.
- Source and target language lists loaded from DeepL.
- Swap languages, clear text, and a character counter.
- Browser text-to-speech for original and translated text.
- Copy translations to the clipboard.
- Translation history stored locally in the browser.
- Responsive React interface.
- Clear error messages for missing credentials, provider errors, rate limits, and usage limits.

> Language availability is determined by the DeepL API account and the languages returned by DeepL. Automatic detection is returned with a successful translation; this application does not make a separate detection request.

## Technology stack

- **Frontend:** React 18, Vite, Tailwind CSS, Lucide React
- **Backend:** Python, FastAPI, Pydantic Settings, HTTPX
- **Translation provider:** DeepL API
- **Deployment:** Vercel (frontend) and Render (backend)

## Project structure

```text
glossa-ai/
├── backend/
│   ├── app/
│   │   ├── core/config.py
│   │   ├── routes/api.py
│   │   ├── schemas/translate.py
│   │   ├── services/translator.py
│   │   └── main.py
│   ├── .env.example
│   ├── render.yaml
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/Workspace.jsx
│   │   ├── hooks/useHistory.js
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
├── .gitignore
└── README.md
```

## DeepL API setup

1. Create a DeepL API account and obtain an API authentication key from the DeepL developer console.
2. For a **DeepL API Free** key, use `https://api-free.deepl.com`.
3. For a **DeepL API Pro** key, use `https://api.deepl.com`.
4. Keep the key in the backend environment only. Do not add it to frontend environment variables or commit it to GitHub.

DeepL developer documentation: https://developers.deepl.com/docs

## Run locally

### 1. Backend

From the project root:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

```powershell
# Windows PowerShell
.venv\Scripts\Activate.ps1
```

```bash
# macOS / Linux
source .venv/bin/activate
```

Install dependencies and configure the environment:

```bash
pip install -r requirements.txt
```

Copy `backend/.env.example` to `backend/.env` and add your real DeepL key:

```env
DEEPL_API_URL=https://api-free.deepl.com
DEEPL_API_KEY=your_real_deepl_api_key
CORS_ORIGINS=http://localhost:5173
MAX_TEXT_LENGTH=5000
```

Start the backend from the `backend` directory:

```bash
uvicorn app.main:app --reload --port 8000
```

Backend health endpoint: http://localhost:8000/api/health

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL shown in the terminal (normally http://localhost:5173). Vite proxies `/api` requests to the local backend at `http://localhost:8000`.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Backend health and DeepL configuration status |
| `GET` | `/api/languages` | Returns `source_languages` and `target_languages` from DeepL |
| `POST` | `/api/translate` | Translates text and returns the translated text plus detected/source and target language codes |

Translation request example:

```json
{
  "text": "Hello, how are you?",
  "source": "auto",
  "target": "DE"
}
```

The source can be `auto` or a supported DeepL source-language code. The target must be a supported DeepL target-language code.

Successful response example:

```json
{
  "translated_text": "Hallo, wie geht es dir?",
  "source": "EN",
  "target": "DE"
}
```

## Deploy backend on Render

1. Push the complete project to GitHub.
2. In Render, choose **New → Web Service** and connect the repository. You can also use the included `backend/render.yaml` as a Blueprint configuration.
3. Set **Root Directory** to `backend` if creating the service manually.
4. Use these commands if prompted:
   - Build: `pip install -r requirements.txt`
   - Start: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add these environment variables in the Render service:

| Variable | Value |
|---|---|
| `DEEPL_API_URL` | `https://api-free.deepl.com` for API Free, or `https://api.deepl.com` for API Pro |
| `DEEPL_API_KEY` | Your private DeepL API key |
| `CORS_ORIGINS` | Your deployed Vercel frontend URL, without a trailing slash |
| `MAX_TEXT_LENGTH` | `5000` |

6. Deploy the service and open `https://YOUR-RENDER-SERVICE.onrender.com/api/health`. The response should show `provider: "deepl"` and `provider_configured: true` when the key is set.

## Deploy frontend on Vercel

1. In Vercel, import the same GitHub repository.
2. Set **Root Directory** to `frontend`.
3. Select **Vite** as the framework preset.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add this frontend environment variable:

| Variable | Value |
|---|---|
| `VITE_API_BASE_URL` | `https://YOUR-RENDER-SERVICE.onrender.com` |

7. Deploy the frontend.
8. Copy the Vercel production URL, add it to the backend's `CORS_ORIGINS` environment variable on Render, and redeploy/restart the backend if Render does not do so automatically.

## Important security and usage notes

- Never commit `.env` files or expose `DEEPL_API_KEY` in the React frontend.
- The frontend stores translation history in the user's browser; it is not a cloud-synced account history.
- DeepL API usage is subject to the plan's character quota, supported language pairs, and provider terms. A usage-limit response is shown as an error in the app.
- Render free services may sleep after inactivity, so the first request after a period of inactivity can take longer.

## Author

**Sreshtha Das**  
GitHub: https://github.com/sreshtha1804-code

---

<p align="center"><strong>GLOSSA AI</strong><br><em>Words connect us. Understand them all.</em></p>
