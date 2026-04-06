import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_12345");

export const createCheckoutSession = async (req, res) => {
  const { plan } = req.body;

  const prices = {
    "Premium Monthly": "price_1RxonqEz61OAC5nO8Po8k4Tf",
    "Premium Yearly": "price_1RxoouEz61OAC5nO6v240lD4",
  };

  const priceId = prices[plan];

  if (!priceId) {
    return res.status(400).json({ error: "Invalid plan selected" });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription", // subscription mode for recurring prices
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: "http://localhost:5173/",
      cancel_url: "http://localhost:5173/",
    });

    res.json({ id: session.id });
  } catch (err) {
    console.error("Stripe session creation fail:", err);
    res.status(500).json({ error: "Stripe session creation failed" });
  }
};
