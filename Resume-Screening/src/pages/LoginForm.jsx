import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';   // 👈 for storing cookies
import './SignupForm.css'; 
import Logo from '../assets/Logo.jpg';
import { useEffect } from "react";
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';const LoginForm = () => {
  
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });
  const navigate = useNavigate();
  useEffect(() => {
    Cookies.remove("userId");
Cookies.remove("email");

  }, []);

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', loginData);

      alert('Login successful!');

      Cookies.set('userId', res.data.userId, { expires: 7 });
      Cookies.set('token', res.data.token, { expires: 7 });

      navigate('/dashboard');
    } catch (err) {
      alert('Login failed!');
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-container">
        <div className="signup-left">
          <h1>Welcome Back!</h1>
          <p>
            AI Resume Screening helps you discover top talent faster.
            Sign in to manage job applications, view analytics, and more.
          </p>
        </div>

        <div className="signup-right">
          <div className="signup-card">
            <div className="card-header text-center">
              <img src={Logo} alt="Logo" className="signup-logo" />
              <h3 className="form-title">Log In</h3>
              <p className="form-subtitle">Enter your credentials below</p>
            </div>

            <form onSubmit={handleSubmit} className="form-body">
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleChange}
                required={true}
              />

              <Input
                label="Password"
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleChange}
                required={true}
              />

              <Button type="submit" variant="primary" className="w-100">
                Log In
              </Button>
            </form>

            <p className="mt-3 text-center text-muted">
              Don't have an account? <a href="/signup">Sign up</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
