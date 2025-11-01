from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from pathlib import Path
from dotenv import load_dotenv, find_dotenv
from openai import OpenAI

app = FastAPI()

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load environment variables
dotenv_path = find_dotenv(usecwd=True)
if not dotenv_path:
    dotenv_path = str(Path(__file__).resolve().parent.parent / ".env")
load_dotenv(dotenv_path, override=False)

# Initialize OpenAI client
api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    raise RuntimeError("OPENAI_API_KEY is missing in .env file")

os.environ["OPENAI_API_KEY"] = api_key
client = OpenAI()


class QuoteRequest(BaseModel):
    theme: str


class QuoteResponse(BaseModel):
    theme: str
    quote: str


@app.get("/")
def read_root():
    return {"message": "Quote Generator API is running"}


@app.post("/api/generate-quote", response_model=QuoteResponse)
async def generate_quote(request: QuoteRequest):
    if not request.theme or not request.theme.strip():
        raise HTTPException(status_code=400, detail="Theme cannot be empty")
    
    theme = request.theme.strip()
    
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You generate concise, original motivational quotes."},
                {
                    "role": "user",
                    "content": f"Generate 1 short, original motivational quote about the theme: '{theme}'.",
                },
            ],
            temperature=0.7,
        )
        
        quote = response.choices[0].message.content.strip()
        
        return QuoteResponse(theme=theme, quote=quote)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating quote: {str(e)}")

