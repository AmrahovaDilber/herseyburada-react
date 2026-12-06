import { useState } from "react";

import { IoChatbubble } from "react-icons/io5";

export default function ChatBot() {
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const systemPrompt = `You are a customer service chatbot. Available categories: 
  )}. Please assist customers with their inquiries.`;

  const isImageUrl = (text) => {
    return /\.(jpg|jpeg|png|gif|webp)$/i.test(text);
  };

  const formatText = (text) => {
    return text.split("\n").map((line, index) => (
      <p key={index} className="whitespace-pre-line">
        {line}
      </p>
    ));
  };

  const getChatbotResponse = async () => {
    if (!value.trim()) return;
    setLoading(true);
    try {
      const truncatedValue = value.length > 500 ? value.slice(0, 500) : value; 

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyCYtj7wKiddFVnBSQ0j4F5xFNddwWZGRtI`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: systemPrompt + truncatedValue }] }],
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("API Response:", data);

      const botResponse =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Üzr istəyirəm, amma başa düşməkdə çətinlik çəkirəm. Zəhmət olmasa sualınızı təkrarlaya bilərsiniz?";

      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: "User", text: value },
        {
          sender: "Bot",
          text: botResponse,
          isImage: isImageUrl(botResponse),
        },
      ]);

      setValue("");
    } catch (error) {
      console.error("Error fetching data:", error);
      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: "User", text: value },
        {
          sender: "Bot",
          text: "Üzr istəyirəm, amma texniki çətinliklərlə üzləşirəm. Lütfən, bir az sonra yenidən cəhd edin.",
        },
      ]);
      setValue("");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      getChatbotResponse();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-[70px] sm:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 rounded-full bg-[#FF7518] px-5 py-3 font-semibold text-stone-950 transition-colors duration-200 hover:bg-[#e8670f] focus:outline-none"
      >
        <span>Chat</span>
        <IoChatbubble />
      </button>

      {isOpen && (
        <div className="fixed right-0 bottom-[130px] sm:bottom-24 mx-4 sm:mr-6 w-full max-w-[94%] sm:max-w-[400px] z-50 overflow-hidden rounded-xl border border-stone-200 bg-white text-stone-900 shadow-sm dark:border-stone-700 dark:bg-[#202020] dark:text-white">
          <div className="flex items-center justify-between bg-[#FF7518] px-5 py-4 text-stone-950">
            <h2 className="flex items-center gap-2 text-lg font-semibold"><span className="size-2.5 rounded-full bg-green-300 shadow-[0_0_0_3px_rgba(255,255,255,0.3)]" />ChatBot</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full px-2 text-[24px] leading-none text-white/80 transition-colors hover:bg-white/20 hover:text-white focus:outline-none"
            >
              &times;
            </button>
          </div>

          <div className="flex flex-col h-[400px] sm:h-96 p-4 space-y-4">
            <div className="flex flex-col space-y-4 mb-4 h-full overflow-y-auto">
              {messages.length === 0 && (
                <div className="text-stone-500 dark:text-stone-400 text-center text-sm">
                  Xoş gəldiniz! Bu gün alış-verişinizdə sizə necə kömək edə
                  bilərəm?
                </div>
              )}
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`max-w-[85%] px-4 py-2.5 text-sm shadow-sm ${
                    message.sender === "User"
                      ? "rounded-xl rounded-br-md bg-[#FF7518] text-stone-950 self-end"
                      : "rounded-xl rounded-bl-md bg-stone-100 text-stone-800 self-start dark:bg-[#333] dark:text-stone-100"
                  }`}
                >
                  {message.isImage ? (
                    <img
                      src={message.text}
                      alt="Response"
                      className="max-w-full h-auto rounded-md"
                    />
                  ) : (
                    formatText(message.text)
                  )}
                </div>
              ))}

              {loading && (
                <div className="text-stone-500 dark:text-stone-400 text-center text-sm">Yüklənir...</div>
              )}
            </div>

            <div className="flex space-x-2">
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Mesajınızı yazın..."
                className="flex-1 rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm text-stone-900 outline-none transition-all focus:border-[#ff9130] focus:ring-4 focus:ring-[#ff9130]/20 dark:border-stone-700 dark:bg-[#2a2a2a] dark:text-white"
                disabled={loading}
              />

              <button
                onClick={getChatbotResponse}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  loading
                    ? "bg-stone-400 cursor-not-allowed"
                    : "bg-[#FF7518] hover:bg-[#e8670f]"
                } text-white`}
                disabled={loading}
              >
                {loading ? "Göndərilir..." : "Göndər"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
