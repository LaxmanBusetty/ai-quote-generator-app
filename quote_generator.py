import os
from pathlib import Path
from dotenv import load_dotenv, find_dotenv
from openai import OpenAI


def main() -> None:
    # Try to find the .env file automatically
    dotenv_path = find_dotenv(usecwd=True)

    # If not found, fall back to your specific path
    if not dotenv_path:
        dotenv_path = str(Path(__file__).resolve().parent / ".env")

    # Load environment variables from the .env file
    load_dotenv(dotenv_path, override=False)
    print(f"Loaded .env from: {dotenv_path}")  # Debugging line (optional)

    # Check if API key is set
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise RuntimeError(
            "OPENAI_API_KEY is missing. Ensure a .env file with OPENAI_API_KEY is in the project root."
        )

    # Initialize OpenAI client
    os.environ["OPENAI_API_KEY"] = api_key
    client = OpenAI()

    # Get user input
    theme = input("Enter a theme for motivational quotes: ").strip()
    if not theme:
        print("Theme cannot be empty.")
        return

    # Request quotes from OpenAI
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

    # Print generated quote
    print("\n" + response.choices[0].message.content.strip())


if __name__ == "__main__":
    main()
