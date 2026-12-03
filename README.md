# Lumiq — AI Startup Validator

**Illuminate every startup decision.**

Lumiq is an AI-powered startup validation platform designed to help entrepreneurs evaluate their business ideas before investing significant time, effort, and resources.

By combining Generative AI, market intelligence, and structured business analysis, Lumiq transforms raw startup ideas into actionable venture intelligence reports.

---

## About the Project

Starting a business involves uncertainty. Entrepreneurs often struggle to understand market demand, identify competitors, evaluate business feasibility, and recognize potential risks.

Lumiq aims to simplify this early decision-making process.

Users submit their startup ideas, and Lumiq generates a structured analysis covering important business dimensions, helping them make more informed decisions.

## Key Features

- **AI-Powered Startup Analysis:** Evaluates startup ideas using Generative AI.
- **Market Intelligence:** Provides insights into market opportunities and demand.
- **Competitor Analysis:** Identifies and evaluates the competitive landscape.
- **SWOT Analysis:** Highlights strengths, weaknesses, opportunities, and threats.
- **Validation Score:** Provides a structured score to help evaluate an idea.
- **Risk Assessment:** Identifies potential challenges and business risks.
- **Strategic Recommendations:** Suggests improvements and actionable next steps.
- **MVP Planning:** Helps turn startup concepts into practical early-stage plans.
- **PDF Report Generation:** Generates downloadable venture intelligence reports.
- **Venture History:** Stores previous analyses for future reference.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| Generative AI | Google Gemini API |
| PDF Generation | ReportLab |
| API Documentation | Swagger UI |
| Development Environment | Visual Studio Code |

## How Lumiq Works

1. **Submit an Idea:** The user enters a startup name and description.
2. **AI Processing:** The backend sends the idea for AI-powered analysis.
3. **Business Evaluation:** Lumiq evaluates market potential, competition, SWOT, risks, and viability.
4. **Report Generation:** The platform presents the results in a structured venture intelligence report.
5. **Save and Download:** The analysis is stored in the database and can be downloaded as a PDF.

## Project Structure

```text
AI_STARTUP_VALIDATOR/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── services/
│   │   └── main.py
│   ├── .env
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── dashboard.html
│   ├── venture.html
│   └── css/
│
├── database/
├── docs/
├── .gitignore
└── README.md
```

*The project structure may evolve as development continues.*

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Python
- PostgreSQL
- Git
- Visual Studio Code
- A Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Hanshikatayal/Lumiq-AI-Startup-Validator.git
```

### 2. Navigate to the Project

```bash
cd Lumiq-AI-Startup-Validator
```

### 3. Set Up the Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add your Gemini API key and PostgreSQL database connection URL using the environment variable names expected by the backend configuration.

**Important:** Never upload your actual `.env` file, API keys, or database credentials to GitHub.

### 5. Start the Backend

From the backend directory, run:

```bash
uvicorn app.main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

Explore the API documentation at:

```text
http://127.0.0.1:8000/docs
```

### 6. Run the Frontend

Open the `frontend` folder in Visual Studio Code.

Run `index.html` using the Live Server extension.

## Project Vision

Lumiq aims to make startup validation more accessible by combining AI-driven analysis with structured business intelligence.

The goal is not simply to generate business ideas, but to help people understand, evaluate, and improve the ideas they already have.

## Future Enhancements

- More advanced market research and evidence-backed insights.
- Improved competitor discovery.
- Enhanced venture comparison and analysis history.
- More detailed financial and business feasibility analysis.
- Further improvements to the user experience.

## Project Status

**Active Development**

Lumiq is being developed as a software engineering project with a focus on Generative AI, backend development, database management, and practical startup validation.

---

**Built with curiosity, intelligence, and innovation.**

*Lumiq — Illuminate every startup decision.*