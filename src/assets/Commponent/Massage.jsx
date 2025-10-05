import React from 'react'
import { useState, useEffect } from "react";
const Massage = () => {
    const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem("squadChat");
    return saved ? JSON.parse(saved) : [];
  });
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const newMsg = {
      id: Date.now(),
      user: "You",
      message: newMessage,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updatedMessages = [...chatMessages, newMsg];
    setChatMessages(updatedMessages);
    localStorage.setItem("squadChat", JSON.stringify(updatedMessages));
    setNewMessage("");
  };

  const handleDeleteMessage = (id) => {
    const updated = chatMessages.filter((m) => m.id !== id);
    setChatMessages(updated);
    localStorage.setItem("squadChat", JSON.stringify(updated));
  };
  return (
     <section className="container mx-auto mt-10 px-6 mb-10">
      <h2 className="text-purple-400 text-2xl font-bold mb-4">💬 SQUAD CHAT</h2>
      <div className="bg-[#10131c]/80 backdrop-blur-md rounded-2xl border border-purple-500/40 shadow-[0_0_40px_rgba(255,0,255,0.1)] p-6">
        <div className="h-64 overflow-y-auto border border-gray-700 rounded-lg p-4 mb-4 bg-black/30">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`mb-3 p-3 rounded-lg relative ${
                msg.user === "You"
                  ? "bg-cyan-900/40 border-l-4 border-cyan-400 ml-4"
                  : "bg-gray-800/50 border-l-4 border-purple-400"
              } transition`}
            >
              <div className="flex justify-between">
                <span
                  className={`font-semibold ${
                    msg.user === "You" ? "text-cyan-400" : "text-purple-300"
                  }`}
                >
                  {msg.user}
                </span>
                <span className="text-gray-400 text-sm">{msg.time}</span>
              </div>
              <p className="text-gray-200">{msg.message}</p>
              <button
                onClick={() => handleDeleteMessage(msg.id)}
                className="absolute top-2 right-2 text-gray-500 hover:text-red-400 text-xs"
              >
                ✖
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-cyan-600 to-purple-600 px-6 py-3 rounded-lg font-bold hover:scale-105 transition-transform"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  )
}

export default Massage