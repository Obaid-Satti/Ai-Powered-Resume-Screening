import React from "react";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from '../components/ui/Button';

export default function Plan() {
  const navigate=useNavigate();
  const handleUpgrade = (plan) => {
    navigate("/payment", { state: { plan } });
  };

  const freeFeatures = ["Basic access to platform", "Limited uploads (20)"];
  const monthlyFeatures = ["Unlimited uploads", "Priority support"];
  const yearlyFeatures = ["Unlimited uploads", "Priority support", "Save money annually!"];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "50px 0",
        minWidth:"100vw"
      }}
    >
      <div className="container">
        <div className="text-center mb-5 text-white">
          <h1 className="fw-bold">Choose Your Plan</h1>
          <p className="opacity-75">Select the perfect plan for your needs</p>
        </div>

        <div className="row justify-content-center g-4">
          <div className="col-md-4">
            <div className="card shadow-sm h-100 text-center border-0">
              <div className="card-body">
                <h3 className="card-title">Free Plan</h3>
                <p className="text-muted">Perfect for getting started</p>
                <h2 className="fw-bold text-primary">$0</h2>
                <p className="text-muted">/ month</p>

                <ul className="list-unstyled text-start mt-3">
                  {freeFeatures.map((feature, index) => (
                    <li key={index} className="mb-2 d-flex align-items-center">
                      <Check size={18} className="text-success me-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow h-100 text-center border-primary">
              <div className="position-absolute top-0 start-50 translate-middle badge rounded-pill bg-primary">
                Most Popular
              </div>
              <div className="card-body">
                <h3 className="card-title">Premium (Monthly)</h3>
                <p className="text-muted">Everything you need to scale</p>
                <h2 className="fw-bold text-primary">$10</h2>
                <p className="text-muted">/ month</p>

                <ul className="list-unstyled text-start mt-3">
                  {monthlyFeatures.map((feature, index) => (
                    <li key={index} className="mb-2 d-flex align-items-center">
                      <Check size={18} className="text-success me-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-footer bg-white border-0">
               <Button variant="success" className="w-100" onClick={() => handleUpgrade("Premium Monthly")}>
                 Upgrade Now
               </Button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100 text-center border-0">
              <div className="card-body">
                <h3 className="card-title">Premium (Yearly)</h3>
                <p className="text-muted">Best value for long-term users</p>
                <h2 className="fw-bold text-primary">$100</h2>
                <p className="text-muted">/ year</p>
                <span className="badge bg-success mb-2">Save $20 annually!</span>

                <ul className="list-unstyled text-start mt-3">
                  {yearlyFeatures.map((feature, index) => (
                    <li key={index} className="mb-2 d-flex align-items-center">
                      <Check size={18} className="text-success me-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-footer bg-white border-0">
                 <Button variant="warning" className="w-100" onClick={() => handleUpgrade("Premium Yearly")}>
                   Upgrade Yearly
                 </Button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
