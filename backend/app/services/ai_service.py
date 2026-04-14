from __future__ import annotations

import asyncio

from openai import OpenAI
from openai import AuthenticationError
from openai import OpenAIError

from app.core.config import settings
from app.models.schemas import AiInsightInput


class GroqInsightService:
    def __init__(self) -> None:
        self.client = OpenAI(
            api_key=settings.groq_api_key,
            base_url="https://api.groq.com/openai/v1",
        )

    async def generate_insight(self, payload: AiInsightInput) -> str:
        if not settings.groq_api_key:
            return "Groq API key is not configured. Add GROQ_API_KEY to backend/.env to enable AI insights."

        prompt = f"""
You are an environmental and land-use advisory assistant.
Analyze the following change metrics:
- NDVI mean: {payload.NDVI_mean}
- Vegetation change: {payload.vegetation_change}%
- Urban change: {payload.urban_change}%
- Water change: {payload.water_change}%
- Change intensity: {payload.change_intensity}

Answer clearly with sections for:
1. Housing suitability
2. Air quality risk
3. Agricultural profitability
4. Environmental impact

User question: {payload.question or "Provide a balanced site assessment."}
Keep the answer practical, concise, and avoid unsupported certainty.
""".strip()

        instructions = "You are a careful geospatial land-use analyst."

        try:
            response = await asyncio.to_thread(
                self.client.responses.create,
                model=settings.groq_model,
                instructions=instructions,
                input=prompt,
            )
        except AuthenticationError:
            return (
                "Groq authentication failed. Check that GROQ_API_KEY in backend/.env is a valid Groq API key, "
                "then restart the backend."
            )
        except OpenAIError as exc:
            return f"Groq request failed: {exc}"

        return response.output_text.strip()
