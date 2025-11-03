import "./Login.css";
import { useState } from "react";
import google_logo from "./assets/google_icon.svg";
import phone_logo from "./assets/phone.svg";
import SelectCity from "./components/SelectCity";
import { useGoogleLogin } from "@react-oauth/google";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    number: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    phone: "",
    password: "",
  });

  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => console.log(tokenResponse),
    flow: 'auth-code',
  });

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let errorMsg = "";

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) errorMsg = "Invalid email format";
    }

    if (name === "phone") {
      if (value.length !== 10) errorMsg = "Phone must be 10 digits";
    }

    if (name === "password") {
      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[^\s]{6,}$/;
      if (!passwordRegex.test(value))
        errorMsg =
          "Password must have uppercase, lowercase, number, special char, no spaces, min 6 chars";
    }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "number") {
      const numericValue = value.replace(/\D/g, ""); // remove non-digits
      setFormData((prev) => ({ ...prev, [name]: numericValue }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    setisSelectCity(true);

    // Call your Web API here
  };
  const [isActive, setIsActive] = useState(false);
  const [isSelectCity, setisSelectCity] = useState(false);

  return (
    <>
      {!isSelectCity && (
        <div className={`container ${isActive ? "active" : ""}`} id="container">
          {/* Sign Up */}
          <div className="form-container sign-up">
            <form onSubmit={handleSubmit}>
              <h1>Create Account</h1>
              <a href="#" className="login-with-google" onClick={() => login()}>
                <img src={google_logo} /> Sign up with Google
              </a>
              <span>or use your email for registration</span>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.email && (
                <p style={{ color: "red" }} className="error">
                  {errors.email}
                </p>
              )}
              <div className="phone-input">
                <img src={phone_logo} alt="phone" className="phone-icon" />
                <span className="country-code">+91</span>
                <input
                  type="tel"
                  name="number"
                  placeholder="1234567890"
                  maxLength={10}
                  value={formData.number}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </div>
              {errors.phone && (
                <span style={{ color: "red" }} className="error">
                  {errors.phone}
                </span>
              )}

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.password && (
                <span style={{ color: "red" }} className="error">
                  {errors.password}
                </span>
              )}
              <button type="submit">Sign Up</button>
            </form>
          </div>

          {/* Sign In */}
          <div className="form-container sign-in">
            <form>
              <h1>Sign In</h1>
              <a href="#" className="login-with-google" onClick={() => login()}>
                <img src={google_logo} /> Sign in with Google
              </a>
              <span>or use your email password</span>
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <a href="#" id="forgot_href">
                Forget Your Password?
              </a>
              <button type="button">Sign In</button>
            </form>
          </div>

          {/* Toggle Panel */}
          <div className="toggle-container">
            <div className="toggle">
              <div className="toggle-panel toggle-left">
                <h1>Welcome Back!</h1>
                <p>Enter your personal details to use all of site features</p>
                <button className="hidden" onClick={() => setIsActive(false)}>
                  Sign In
                </button>
              </div>
              <div className="toggle-panel toggle-right">
                <h1>Hello, Friend!</h1>
                <p>
                  Register with your personal details to use all of site
                  features
                </p>
                <button className="hidden" onClick={() => setIsActive(true)}>
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {isSelectCity && <SelectCity />}
    </>
  );
}

export default Login;
