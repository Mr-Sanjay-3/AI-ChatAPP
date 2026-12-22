import { ChatService } from "../services/chat.service.js";

function extractStreamText(event) {
  if (!event) return "";
  if (event.delta?.type === "text" && typeof event.delta.text === "string") {
    return event.delta.text;
  }
  if (typeof event.delta?.text === "string") {
    return event.delta.text;
  }
  if (typeof event.data === "string") {
    return event.data;
  }
  if (typeof event.text === "string") {
    return event.text;
  }
  return "";
}

export const Chat = async (req, res) => {
  const prompt = req.body.input?.trim();

  if (!prompt) {
    return res.status(400).json({
      success: false,
      message: "Prompt is required",
    });
  }

  let closed = false;
  res.on("close", () => {
    if (!res.writableEnded) {
      closed = true;
    }
  });

  try {
    const stream = await ChatService(prompt);

    if (closed) {
      return;
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders();

    for await (const event of stream) {
      if (closed || res.writableEnded) break;

      if (event.event_type === "error") {
        const message =
          event.error?.message || event.message || "Streaming error";
        res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
        break;
      }

      const text = extractStreamText(event);
      if (text) {
        res.write(`data: ${JSON.stringify({ text })}\n\n`);
      }
    }

    if (!closed && !res.writableEnded) {
      res.write("data: [DONE]\n\n");
    }
  } catch (error) {
    console.error("CHAT ERROR:", error);

    if (!res.headersSent) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal Server Error",
      });
    }

    if (!closed && !res.writableEnded) {
      res.write(
        `data: ${JSON.stringify({ error: error.message || "Stream failed" })}\n\n`
      );
    }
  } finally {
    if (res.headersSent && !res.writableEnded) {
      res.end();
    }
  }
};

export default Chat;
