# AI Quote Generator Web App

A full-stack web application that generates motivational quotes using OpenAI's ChatGPT API. Built with **Next.js 14** (frontend) and **FastAPI** (backend).

## ✨ Features

- 🎨 Modern, responsive web interface
- 🚀 Fast API responses with OpenAI GPT-4o-mini
- 📝 Display both request (theme) and response (quote) on screen
- 💻 Original CLI version included for terminal usage
- 🔄 Real-time quote generation with loading states
- ⚠️ Error handling and validation

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Backend**: FastAPI, Python
- **AI**: OpenAI GPT-4o-mini
- **Styling**: CSS-in-JS with Next.js styled-jsx

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** 18+ installed
- **Python** 3.8+ installed
- **OpenAI API Key** ([Get one here](https://platform.openai.com/api-keys))

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-quote-generator-app.git
cd ai-quote-generator-app
```

### 2. Backend Setup

1. **Install Python dependencies**:
```bash
pip install -r requirements.txt
```
Or with a virtual environment (recommended):
```bash
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

2. **Create `.env` file** in the project root:
```bash
OPENAI_API_KEY=your_openai_api_key_here
```

3. **Start the FastAPI server**:
```bash
cd api
uvicorn server:app --reload --port 8000
```

The API will be running on `http://localhost:8000`

### 3. Frontend Setup

1. **Install Node.js dependencies**:
```bash
npm install
```

2. **Start the Next.js development server**:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 📖 Usage

1. Open `http://localhost:3000` in your browser
2. Enter a theme in the input field (e.g., "resilience", "success", "courage", "perseverance")
3. Click **"Generate Quote"**
4. View the generated motivational quote!
   - **Request Section**: Shows the theme you entered
   - **Response Section**: Displays the AI-generated quote

## 📁 Project Structure

```
ai-quote-generator-app/
├── api/
│   └── server.py              # FastAPI backend server (REST API)
├── app/
│   ├── layout.tsx             # Next.js root layout component
│   ├── page.tsx               # Main page component (UI)
│   └── globals.css             # Global CSS styles
├── quote_generator.py          # Original CLI script (standalone)
├── .env                        # Environment variables (API key) - NOT committed
├── package.json                # Node.js dependencies
├── requirements.txt            # Python dependencies
├── next.config.js              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

## 🔧 Development

### Running Both Servers

You need **two terminal windows**:

**Terminal 1 - Backend:**
```bash
cd api
source ../.venv/bin/activate  # Activate virtual environment
uvicorn server:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### API Endpoints

- `GET /` - Health check endpoint
- `POST /api/generate-quote` - Generate quote from theme
  - Request body: `{"theme": "your_theme_here"}`
  - Response: `{"theme": "your_theme", "quote": "generated quote"}`

### Ports

- Backend: `http://localhost:8000`
- Frontend: `http://localhost:3000`
- CORS configured to allow requests from `localhost:3000`

## 🐛 Troubleshooting

- **Backend won't start**: Check that your `.env` file exists and contains a valid `OPENAI_API_KEY`
- **Frontend can't connect**: Ensure the backend is running on port 8000
- **Quote generation fails**: Verify your OpenAI API key is valid and has credits
- **Port already in use**: Change the port in the uvicorn command or Next.js config

## 📝 Environment Variables

Create a `.env` file in the project root:

```env
OPENAI_API_KEY=sk-proj-your-key-here
```

**⚠️ Important**: Never commit your `.env` file to version control. It's already in `.gitignore`.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- OpenAI for the GPT-4o-mini API
- Next.js and FastAPI communities

