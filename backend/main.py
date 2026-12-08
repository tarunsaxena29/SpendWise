import os
import json
import requests

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="SpendWise API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"status": "SpendWise Backend Running"}


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/api/ai-insights")
def generate_insights(data: dict):

    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise HTTPException(500, "API key missing")

    prompt = """
You are SpendWise, a personal finance assistant.

Analyze the user's expenses and generate exactly 4 insights.

Rules:
1. Use very simple English.
2. Keep sentences short and clear.
3. Give useful money-saving suggestions.
4. Use ₹ for currency.
5. Do not invent numbers.
6. Avoid difficult words.
7. No jokes or fun comparisons.

Return JSON in this format:

{
  "insights": [
    {
      "title": "Simple title",
      "detail": "Simple explanation and suggestion.",
      "type": "positive"
    }
  ]
}

Use positive, warning, or tip as the type.
"""

    try:
        response = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json"
            },
            json={
                "model": "openai/gpt-oss-120b",
                "messages": [
                    {"role": "system", "content": prompt},
                    {
                        "role": "user",
                        "content": json.dumps(data, ensure_ascii=False)
                    }
                ],
                "temperature": 0.3,
                "max_tokens": 1200,
                "response_format": {"type": "json_object"}
            },
            timeout=90
        )

        if not response.ok:
            print(response.text)
            raise HTTPException(502, "Groq API request failed")

        result = response.json()
        ai_text = result["choices"][0]["message"]["content"]
        parsed = json.loads(ai_text)

        insights = parsed.get("insights", [])

        valid_insights = []

        for item in insights:
            if not isinstance(item, dict):
                continue

            title = item.get("title")
            detail = item.get("detail")
            kind = str(item.get("type", "tip")).lower()

            if not isinstance(title, str) or not isinstance(detail, str):
                continue

            if not title.strip() or not detail.strip():
                continue

            if kind not in ["positive", "warning", "tip"]:
                kind = "tip"

            valid_insights.append({
                "title": title.strip(),
                "detail": detail.strip(),
                "type": kind
            })

        if len(valid_insights) < 4:
            raise ValueError("Less than 4 valid insights received")

        return {
            "success": True,
            "insights": valid_insights[:4]
        }

    except HTTPException:
        raise

    except Exception as error:
        print("AI Error:", str(error))
        raise HTTPException(502, "Could not process AI response")