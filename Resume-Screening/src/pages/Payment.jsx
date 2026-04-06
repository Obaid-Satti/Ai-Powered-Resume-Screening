import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CreditCard, Smartphone } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import Button from '../components/ui/Button';
import Cookies from 'js-cookie';

const stripePromise = loadStripe(
  "pk_test_51RxoVoEz61OAC5nOGrJXnlaN91BvaIktQGssunF9XhPcLZ98fAOnx7JpmhHf9itgTQ1xNt0ni5vOjfFBnkmEnOe500pPdd6CGZ"
);

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedPlan = location.state?.plan || "No Plan Selected";

  const handleStripePayment = async () => {
    const stripe = await stripePromise;

    try {
      const response = await fetch(
        "http://localhost:5000/api/stripe/create-checkout-session",
        {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${Cookies.get("token")}`
          },
          body: JSON.stringify({ plan: selectedPlan }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create session");
      }

      const session = await response.json();

      const result = await stripe.redirectToCheckout({ sessionId: session.id });

      if (result.error) {
        alert(result.error.message);
      }
    } catch (err) {
      console.error("Stripe payment error:", err);
      alert(err.message);
    }
  };

  const handlePayment = (method) => {
    if (method === "stripe") {
      handleStripePayment();
    } else if (method === "easypaisa") {
      alert(`Proceeding to Easypaisa checkout for ${selectedPlan}`);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
      className="d-flex justify-content-center align-items-center"
    >
      <div className="container text-center text-white">
        <h1 className="fw-bold mb-4">Choose Payment Method</h1>
        <p className="opacity-75 mb-5">
          You selected <strong>{selectedPlan}</strong>
        </p>

        <div className="row justify-content-center g-4">
          <div className="col-md-4">
            <div
              className="card shadow-lg h-100 border-0"
              onClick={() => handlePayment("stripe")}
              style={{ cursor: "pointer" }}
            >
              <div className="card-body text-center">
                <CreditCard size={48} className="text-primary mb-3" />
                <h4 className="fw-bold">Pay with Card (Stripe)</h4>
                <p className="text-muted">Secure credit/debit card payments</p>
              </div>
            </div>
          </div>
        </div>

        <Button variant="light" className="mt-5" onClick={() => navigate(-1)}>
          ← Back to Plans
        </Button>
      </div>
    </div>
  );
}
