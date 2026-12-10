import { useState } from "react";
import Chatbot from "chatbot-package-prathit";

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();
    const text = inputText.trim();
    if (!text || loading) return;

    setChatMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), message: text, sender: "user" },
    ]);
    setInputText("");
    setLoading(true);

    let reply;
    try {
      const r = await fetch("http://localhost:5001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      if (!r.ok) throw new Error("API error");
      reply = (await r.json()).reply;
    } catch {
      reply = Chatbot.getResponse(text); // fallback
    }

    setChatMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), message: reply, sender: "robot" },
    ]);
    setLoading(false);
  }

  return (
    <form onSubmit={sendMessage} className="flex chat-input-container">
      <input
        placeholder="Send a message to chatbot"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        className="py-3 px-5 border text-[15px] rounded-md grow bg-[#F0F0F0] text-gray-800 placeholder-gray-400"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-[rgb(25,135,84)] text-white px-[5px] cursor-pointer ml-[10px] text-[15px] rounded-[10px] w-[80px] h-[50px] disabled:opacity-50"
      >
        {loading ? "..." : "Send"}
      </button>
    </form>
  );
}

