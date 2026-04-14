import type { AiInsightPayload, AnalyzeResponse, AreaRequest, FetchSentinelResponse } from "@/types/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `Request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function fetchSentinel(payload: AreaRequest) {
  const response = await fetch(`${API_URL}/fetch-sentinel`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<FetchSentinelResponse>(response);
}

export async function analyzeArea(payload: AreaRequest) {
  const response = await fetch(`${API_URL}/analyze-area`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<AnalyzeResponse>(response);
}

export async function fetchAiInsights(payload: AiInsightPayload) {
  const response = await fetch(`${API_URL}/ai-insights`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<{ answer: string }>(response);
}
