import { API_BASE } from "./config";

async function readErrorMessage(response) {
  try {
    const data = await response.json();
    return data.message || data.error || "Failed to get response";
  } catch {
    return `Request failed (${response.status})`;
  }
}

export async function streamChat({ prompt, token, signal, onChunk }) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers,
    signal,
    body: JSON.stringify({ input: prompt }),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }

  if (!response.body) {
    throw new Error("Streaming is not supported by this browser.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  function processEvent(rawEvent) {
    const lines = rawEvent.split(/\r?\n/);

    for (const line of lines) {
      if (!line.startsWith("data:")) continue;

      const payload = line.slice(5).trim();
      if (!payload) continue;
      if (payload === "[DONE]") return true;

      let parsed;
      try {
        parsed = JSON.parse(payload);
      } catch {
        onChunk(payload);
        continue;
      }

      if (parsed?.error) {
        throw new Error(parsed.error);
      }

      const chunk =
        typeof parsed === "string"
          ? parsed
          : parsed?.text ?? parsed?.content ?? "";

      if (chunk) {
        onChunk(chunk);
      }
    }

    return false;
  }

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split(/\r?\n\r?\n/);
      buffer = events.pop() || "";

      for (const rawEvent of events) {
        const finished = processEvent(rawEvent);
        if (finished) return;
      }
    }

    if (buffer.trim()) {
      processEvent(buffer);
    }
  } finally {
    reader.releaseLock();
  }
}

