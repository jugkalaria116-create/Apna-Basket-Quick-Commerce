const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

console.log("🛒 AI Shopping Assistant with Ollama Started");

/* ============================
   PRODUCT CACHE
============================ */

let cachedProducts = [];

async function loadProducts() {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/products/");
    cachedProducts = res.data;
    console.log("✅ Products loaded:", cachedProducts.length);
  } catch (err) {
    console.log("❌ Failed to load products");
  }
}

loadProducts();
setInterval(loadProducts, 120000);

/* ============================
   UTILS
============================ */

function normalize(text) {
  return text.toLowerCase().trim();
}

/* ============================
   SEARCH PRODUCTS
============================ */

function searchProducts(query) {
  const q = normalize(query);

  return cachedProducts.filter(
    (p) =>
      normalize(p.name).includes(q) ||
      normalize(p.category_name).includes(q)
  );
}

/* ============================
   PRICE FILTER
============================ */

function extractPrice(query) {
  const match =
    query.match(/under (\d+)/i) ||
    query.match(/below (\d+)/i) ||
    query.match(/less than (\d+)/i);

  return match ? Number(match[1]) : null;
}

function searchByPrice(query) {
  const price = extractPrice(query);
  if (!price) return [];

  const keyword = normalize(
    query
      .replace(/under \d+/i, "")
      .replace(/below \d+/i, "")
      .replace(/less than \d+/i, "")
  );

  return cachedProducts.filter(
    (p) =>
      (normalize(p.name).includes(keyword) ||
        normalize(p.category_name).includes(keyword)) &&
      p.price <= price
  );
}

/* ============================
   ADD TO CART
============================ */

function detectAddToCart(query) {
  if (!query.startsWith("add ")) return null;

  const name = query.replace("add ", "");

  return cachedProducts.find((p) =>
    normalize(p.name).includes(normalize(name))
  );
}

/* ============================
   🤖 OLLAMA FUNCTION
============================ */

async function askOllama(prompt) {
  try {
    const res = await axios.post("http://localhost:11434/api/generate", {
      model: "llama3",
      prompt: prompt,
      stream: false,
    });

    return res.data.response;
  } catch (err) {
    console.log("Ollama error:", err.message);
    return "⚠️ AI not responding";
  }
}

/* ============================
   CHAT API
============================ */

app.post("/chat", async (req, res) => {
  try {
    let message = normalize(req.body.message);

    /* ============================
       GREETING
    ============================ */

    if (/hi|hello|hey/.test(message)) {
      return res.json({
        type: "text",
        reply: `👋 Hi! I’m BasketAI 🛒\n\nAsk me anything or shop smart!

I can help you with:
• Product search 🛒
• Price filtering 💰
• General questions 🤖

Try:
- milk
- fruits under 100
- who is pm of india`,
      });
    }

    /* ============================
       GENERAL QUESTIONS → AI DIRECT
    ============================ */

    if (
      message.includes("who") ||
      message.includes("what") ||
      message.includes("when") ||
      message.includes("why") ||
      message.includes("how")
    ) {
      const aiReply = await askOllama(`
You are a helpful AI assistant.

User: ${message}

Give a short and clear answer.
`);

      return res.json({
        type: "text",
        reply: aiReply,
      });
    }

    /* ============================
       ADD TO CART
    ============================ */

    if (message.startsWith("add ")) {
      const product = detectAddToCart(message);

      if (product) {
        return res.json({
          type: "add_to_cart",
          product,
          reply: `🛒 ${product.name} added to cart`,
        });
      }

      return res.json({
        type: "text",
        reply: "❌ Product not found",
      });
    }

    /* ============================
       PRICE SEARCH
    ============================ */

    if (/under|below|less than/.test(message)) {
      const results = searchByPrice(message);

      if (results.length > 0) {
        return res.json({
          type: "products",
          products: results.slice(0, 5),
        });
      }

      return res.json({
        type: "text",
        reply: "😕 No products found in this price range",
      });
    }

    /* ============================
       NORMAL SEARCH
    ============================ */

    const results = searchProducts(message);

    if (results.length > 0) {
      return res.json({
        type: "products",
        products: results.slice(0, 5),
      });
    }

    /* ============================
       🤖 AI FALLBACK (SMART)
    ============================ */

    const aiReply = await askOllama(`
You are a smart AI assistant for an ecommerce app.

You can:
- Answer general questions
- Help with shopping

Available products:
${cachedProducts
  .slice(0, 20)
  .map((p) => `${p.name} - ₹${p.price}`)
  .join("\n")}

User: ${message}

Rules:
- If it's a general question → answer normally
- If shopping → suggest products
- Keep it short
`);

    return res.json({
      type: "text",
      reply: aiReply,
    });
  } catch (err) {
    console.log(err);

    res.json({
      type: "text",
      reply: "⚠️ Server error",
    });
  }
});

/* ============================
   START SERVER
============================ */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on ${PORT}`);
});