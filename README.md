# Image Battle

Side-by-side AI image generation comparison: Google Nano Banana 2 (Gemini) vs OpenAI ChatGPT Image 2 (gpt-image-2), judged by Claude.

Two modes:
- **Generate Battle** — both models generate from the same prompt across 16 categories
- **Edit Battle** — both models edit the same uploaded image across 6 edit types

## Setup

```bash
npm install
cp .env.example .env
# fill in your API keys in .env
npm start
```

Open http://localhost:5001.

## Required API keys

- `ANTHROPIC_API_KEY` — https://console.anthropic.com/settings/keys
- `OPENAI_API_KEY` — https://platform.openai.com/api-keys
- `GOOGLE_API_KEY` — https://aistudio.google.com/apikey

## Slide generator (optional)

`generate_slides.py` produces the title slides used in the demo video.

```bash
python -m venv venv && source venv/bin/activate
pip install openai
export OPENAI_API_KEY=...
python generate_slides.py
```
