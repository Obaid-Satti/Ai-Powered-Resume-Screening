const User = require('../models/User'); // your user model
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || "sk_test_12345");

const handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = "whsec_XXXXXXXXXXXXXXXXXXXX"; // get from Stripe dashboard
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.log('Webhook signature verification failed.', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;

    const userId = session.client_reference_id; // pass this when creating session

    const plan = session.metadata.plan; // "Premium Monthly" or "Premium Yearly"

    let planType = plan.includes("Yearly") ? "yearly" : "monthly";
    let planEnd = new Date();

    if (planType === "monthly") planEnd.setMonth(planEnd.getMonth() + 1);
    else planEnd.setFullYear(planEnd.getFullYear() + 1);

    try {
      await User.findByIdAndUpdate(userId, {
        plan: "premium",
        planType,
        planStart: new Date(),
        planEnd
      });

      console.log(`User ${userId} plan updated to ${plan}`);
    } catch (err) {
      console.error(err);
    }
  }

  res.json({ received: true });
};

module.exports = {
  handleWebhook
};
