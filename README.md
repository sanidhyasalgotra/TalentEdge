# TalentEdge — AI Resume Analyzer

**Analyze your resume. Identify gaps. Improve your next opportunity.**

TalentEdge is an AI-powered resume analysis platform that helps job seekers understand how their resumes align with their target roles. Upload a PDF or DOCX resume to receive structured feedback on resume quality, ATS readiness, strengths, weaknesses, missing keywords, and actionable improvements.


The platform combines a React frontend, Python FastAPI backend, Google Gemini API, and Supabase authentication and data storage.
## 🌐 Live Demo
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://talentedge-resume-analyzer.netlify.app/)
**[🚀 Open TalentEdge — AI Resume Analyzer](https://talentedge-resume-analyzer.netlify.app/)**

Try the application and explore its resume analysis capabilities.

## ✨ Features

### Resume Analysis
- Upload PDF and DOCX resumes.
- Receive an overall resume score and ATS-oriented feedback.
- Identify strengths, weaknesses, and improvement areas.
- Get actionable suggestions based on resume content.
- Rewrite weak resume bullet points while preserving the original facts.

### Job Description Matching
- Enter a target job role or company.
- Provide a job description for more targeted analysis.
- Identify matching and missing keywords.
- Understand where your resume could better align with the target position.

### User Experience
- Email and Google authentication.
- Password reset functionality.
- Personal analysis history.
- Reopen or delete previous reports.
- Visual analysis dashboard with score indicators and charts.
- Account, Privacy Policy, and Terms of Service pages.

### Reliability and Validation
- Backend validation of AI-generated responses.
- Per-user analysis rate limiting.
- Configurable file size and content limits.
- Environment-based configuration.
- Server-side handling of sensitive API credentials.

## 🖥️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React 18, Vite |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Authentication | Supabase Auth |
| Database | Supabase |
| PDF Processing | pdfplumber |
| DOCX Processing | python-docx |
| HTTP Client | httpx |
| Testing | pytest |
| Frontend Hosting | Netlify |
| Backend Hosting | Render |

## 🏗️ Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Supabase Authentication]
    B --> D[FastAPI Backend]
    D --> E[JWT Verification]
    E --> F[File Validation]
    F --> G[PDF / DOCX Text Extraction]
    G --> H[Google Gemini API]
    H --> I[Structured Output Validation]
    I --> J[Supabase Database]
    J --> K[Analysis Report]
    K --> B
```

### How It Works

1. The user signs in through Supabase Authentication.
2. The frontend sends the uploaded resume and authentication token to the FastAPI backend.
3. The backend verifies the token and validates the uploaded file.
4. Text is extracted from the PDF or DOCX document.
5. The extracted content is processed through a structured prompt sent to Google Gemini.
6. The generated response is validated before being used.
7. The analysis is saved and returned to the frontend.
8. The user can view the report and access it later through analysis history.

## 📂 Project Structure

```text
TalentEdge/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   └── config.py
│   ├── requirements.txt
│   └── test_gemini.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── LICENSE
└── README.md
```

*Note: The structure above highlights the main project areas; additional files and modules are omitted for readability.*

## 🚀 Getting Started

Follow these instructions to run TalentEdge locally.

### Prerequisites

Install the following:

- Python 3.10 or later
- Node.js 18 or later
- npm
- Google Gemini API key
- Supabase project

### 1. Clone the Repository

```bash
git clone https://github.com/sanidhyasalgotra/TalentEdge.git

cd TalentEdge
```

### 2. Configure the Backend

```bash
cd backend
```

Create a virtual environment:

**Windows:**

```bash
python -m venv .venv
.venv\Scripts\activate
```

**macOS / Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory.

Add your configuration:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
GEMINI_TIMEOUT_SECONDS=60

SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key

MAX_UPLOAD_MB=5
MAX_PDF_PAGES=15
MAX_RESUME_CHARS=30000

ANALYZE_LIMIT_PER_HOUR=10

ALLOWED_ORIGINS=http://localhost:5173
```

Start the backend:

```bash
uvicorn app.main:app --reload --port 8000
```

The backend will be available at:

`http://localhost:8000`

Health check:

`http://localhost:8000/api/health`

### 3. Configure the Frontend

Open a second terminal:

```bash
cd TalentEdge/frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Start the frontend:

```bash
npm run dev
```

Open:

`http://localhost:5173`

The Vite development server proxies `/api` requests to the local FastAPI backend.

## 🔑 Environment Variables

### Backend

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API credential |
| `GEMINI_MODEL` | Gemini model identifier |
| `GEMINI_TIMEOUT_SECONDS` | AI request timeout |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase public anon key |
| `MAX_UPLOAD_MB` | Maximum upload size in MB |
| `MAX_PDF_PAGES` | Maximum PDF page count |
| `MAX_RESUME_CHARS` | Maximum extracted resume characters |
| `ANALYZE_LIMIT_PER_HOUR` | Per-user hourly analysis limit |
| `ALLOWED_ORIGINS` | Allowed frontend origins |

### Frontend

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anon key |

**Security:** Never commit real API keys, passwords, or private credentials. Keep the Gemini API key exclusively on the backend. The Supabase anon key is intended for frontend use with correctly configured database security policies.

## 🔌 API Reference

All API endpoints are served under `/api`.

Protected endpoints require:

```http
Authorization: Bearer <access_token>
```

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/health` | Backend health check | No |
| POST | `/api/analyze` | Analyze an uploaded resume | Yes |
| GET | `/api/analyses` | Retrieve analysis history | Yes |
| GET | `/api/analyses/{id}` | Retrieve a specific analysis | Yes |
| DELETE | `/api/analyses/{id}` | Delete an analysis | Yes |

## 🧪 Testing

The backend uses pytest.

Run the tests from the backend directory:

```bash
cd backend
pytest
```

To check Gemini connectivity and inspect available model options:

```bash
python test_gemini.py
```

## ☁️ Deployment

TalentEdge uses separate frontend and backend deployments.

### Frontend — Netlify

| Setting | Value |
|---|---|
| Base directory | `frontend` |
| Build command | `npm run build` |
| Publish directory | `dist` |

Configure the frontend environment variables in Netlify.

### Backend — Render

| Setting | Value |
|---|---|
| Root directory | `backend` |
| Build command | `pip install -r requirements.txt` |
| Start command | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |

Configure the backend environment variables in Render.

Make sure:
- `ALLOWED_ORIGINS` includes the deployed frontend origin.
- Supabase authentication redirect URLs include the deployed frontend URL.
- All credentials are configured in the hosting provider's environment settings.

**Deployment note:** The backend currently uses a free hosting instance that may sleep when inactive. The first request after inactivity can take longer while the service starts.

## 🛣️ Future Improvements

Planned improvements include:

- More consistent and explainable resume scoring.
- OCR support for scanned PDF documents.
- PDF export for analysis reports.
- Expanded automated backend testing.
- Continuous Integration using GitHub Actions.
- Improved AI evaluation using manually reviewed test datasets.
- Better handling of unusual or malformed resume documents.

## ⚠️ Limitations

- AI-generated feedback may occasionally be inaccurate and should be reviewed by the user.
- ATS scores are estimates, not guarantees of how a particular employer's ATS will evaluate a resume.
- Scanned PDFs may require OCR before their text can be analysed.
- Resume recommendations should be treated as guidance rather than guarantees of employment outcomes.

## 👨‍💻 Author

**Sanidhya Salgotra**

BTech Artificial Intelligence & Machine Learning student.

TalentEdge is my first full-stack AI application, built to explore Python backend development, AI API integration, document processing, authentication, and deployment.

- GitHub: https://github.com/sanidhyasalgotra
- Project Repository: https://github.com/sanidhyasalgotra/TalentEdge

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

---

**Built with curiosity, Python, and AI.**
