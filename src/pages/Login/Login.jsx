import React from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { FaPhone, FaLock } from "react-icons/fa"; // تم إضافة استيراد الأيقونات

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // هنا يمكنك إضافة منطق التحقق من تسجيل الدخول الفعلي
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-logo">
          <h1 className="logo-text">MyVego</h1>
          <p className="subtitle">Smart Mobility Management System</p>
        </div>
        {/* إضافة الدوائر البيضاء في الأسفل */}
        <div className="left-decoration">
          <div className="circle-1"></div>
          <div className="circle-2"></div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-box">
          <h2>Hello</h2>
          <p>Welcome</p>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <FaPhone className="input-icon" />
              <input type="text" placeholder="Phone" required />
            </div>
            <div className="input-group">
              <FaLock className="input-icon" />
              <input type="password" placeholder="Password" required />
            </div>
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
