import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./ChatBot.css";

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef(null);
  const chatEndRef = useRef(null);

  /* ================= AUTO SCROLL ================= */

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  /* ================= TEXT TO SPEECH ================= */

  const speak = (text) => {
    window.speechSynthesis.cancel(); // stop previous voice

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
  };

  /* ================= VOICE RECOGNITION ================= */

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log("❌ Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onerror = (e) => {
      console.log("Mic error:", e.error);
      setListening(false);
    };

    recognition.onresult = (event) => {
      let text = event.results[0][0].transcript;

      text = text.replace(/[.,!?]/g, "");

      console.log("🎤 You said:", text);

      setMessage(text);

      // ✅ AUTO SEND AFTER SPEAK
      sendMessage(text);
    };

    recognitionRef.current = recognition;
  }, []);

  /* ================= START MIC ================= */

  const startVoice = () => {
    if (!recognitionRef.current) {
      alert("Mic not supported in your browser");
      return;
    }

    recognitionRef.current.start();
  };

  /* ================= ADD TO CART ================= */

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find((i) => i.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
  };

  /* ================= SEND MESSAGE ================= */

  const sendMessage = async (text) => {
    const msg = text || message;

    if (!msg.trim()) return;

    setChat((prev) => [...prev, { user: msg }]);

    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: msg,
      });

      const data = res.data;

      /* TEXT RESPONSE */
      if (data.type === "text") {
        setChat((prev) => [...prev, { bot: data.reply }]);

        // 🔊 SPEAK RESPONSE
        speak(data.reply);
      }

      /* PRODUCT RESPONSE */
      if (data.type === "products") {
        setChat((prev) => [...prev, { products: data.products }]);

        speak("Here are some products for you");
      }

      /* ADD TO CART */
      if (data.type === "add_to_cart") {
        addToCart(data.product);

        setChat((prev) => [...prev, { bot: data.reply }]);

        speak(data.reply);
      }
    } catch {
      setChat((prev) => [...prev, { bot: "Server error" }]);
      speak("Server error");
    }
  };

  return (
    <div className="chatbot-container">
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        💬
      </button>

      {open && (
        <div className="chat-box">
          <div className="chat-header">
            BasketAI 🛒
            <span className="close-btn" onClick={() => setOpen(false)}>
              ✕
            </span>
          </div>

          <div className="chat-body">
            {chat.map((c, i) => (
              <div key={i}>
                {c.user && <div className="user-msg">{c.user}</div>}

                {c.bot && <div className="bot-msg">{c.bot}</div>}

                {c.products && (
                  <div className="product-list">
                    {c.products.map((p) => (
                      <div className="chat-product" key={p.id}>
                        <img src={p.image} alt={p.name} />

                        <div className="product-name">{p.name}</div>

                        <div className="product-price">₹{p.price}</div>

                        <button onClick={() => addToCart(p)}>
                          Add to Cart
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div ref={chatEndRef}></div>
          </div>

          <div className="chat-input">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Search products..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />

            <button
              className={`mic-btn ${listening ? "listening" : ""}`}
              onClick={startVoice}
            >
              🎤
            </button>

            <button className="send-btn" onClick={() => sendMessage()}>
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatBot;