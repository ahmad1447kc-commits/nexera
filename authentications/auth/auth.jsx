"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useLogin, useSignup } from "@/lib/hooks/useAuth";

// --- Icons ---
const EyeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-400"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-400"
  >
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.9 3.23" />
    <path d="M17.73 17.73A10.5 10.5 0 0 1 12 19c-7 0-10-7-10-7a16 16 0 0 1 2.7-3.69" />
    <line x1="2" y1="2" x2="22" y2="22" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-white"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// --- Sub-Components ---

const InputField = ({
  label,
  type = "text",
  placeholder,
  fullWidth = true,
  name,
  value,
  onChange,
  onBlur,
  error,
  touched,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;
  const hasError = touched && error;

  return (
    <div className={`space-y-1.5 ${fullWidth ? "col-span-2" : "col-span-1"}`}>
      {label && (
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        <input
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`w-full bg-gray-50 border rounded-lg px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white transition-all duration-300 ${hasError
            ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
            : "border-gray-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
            }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-md transition-colors"
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>
      {hasError && <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>}
    </div>
  );
};

const Auth = () => {
  // ============================================
  // STATE & HOOKS
  // ============================================
  const [isLogin, setIsLogin] = useState(true);
  const login = useLogin();
  const signup = useSignup();

  // Login form state
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  // Signup form state
  const [signupForm, setSignupForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    country: "Pakistan",
    street: "",
    city: "",
    state: "",
    password: "",
  });

  // Validation errors
  const [errors, setErrors] = useState({});

  // Touched fields (to show errors only after user interaction)
  const [touched, setTouched] = useState({});

  // Terms agreement for signup
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // ============================================
  // VALIDATION FUNCTIONS
  // ============================================
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidPassword = (password) => {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[!@#$%^&*(),.?":{}|<>]/.test(password)
    );
  };

  const isValidPhone = (phone) => {
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone.replace(/[\s()-]/g, ""));
  };

  // ============================================
  // HANDLERS
  // ============================================
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name);
  };

  const validateField = (name) => {
    let error = "";
    const form = isLogin ? loginForm : signupForm;
    const value = form[name];

    if (!value?.trim()) {
      error = "This field is required";
    } else {
      switch (name) {
        case "email":
          if (!isValidEmail(value)) {
            error = "Please enter a valid email address";
          }
          break;
        case "password":
          if (!isValidPassword(value)) {
            error =
              "Password must be 8+ characters with uppercase, lowercase, number, and special character";
          }
          break;
        case "phone":
          if (!isValidPhone(value)) {
            error = "Please enter a valid phone number";
          }
          break;
      }
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
    return !error;
  };

  const validateLoginForm = () => {
    const newErrors = {};
    let isValid = true;

    if (!loginForm.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!isValidEmail(loginForm.email)) {
      newErrors.email = "Please enter a valid email";
      isValid = false;
    }

    if (!loginForm.password) {
      newErrors.password = "Password is required";
      isValid = false;
    }

    setErrors(newErrors);
    setTouched({ email: true, password: true });
    return isValid;
  };

  const validateSignupForm = () => {
    const newErrors = {};
    let isValid = true;

    const required = [
      "first_name",
      "last_name",
      "email",
      "phone",
      "street",
      "city",
      "state",
      "password",
    ];

    required.forEach((field) => {
      if (!signupForm[field]?.trim()) {
        newErrors[field] = "This field is required";
        isValid = false;
      }
    });

    if (signupForm.email && !isValidEmail(signupForm.email)) {
      newErrors.email = "Please enter a valid email";
      isValid = false;
    }

    if (signupForm.password && !isValidPassword(signupForm.password)) {
      newErrors.password =
        "Password must be 8+ characters with uppercase, lowercase, number, and special character";
      isValid = false;
    }

    if (signupForm.phone && !isValidPhone(signupForm.phone)) {
      newErrors.phone = "Please enter a valid phone number";
      isValid = false;
    }

    if (!agreeToTerms) {
      newErrors.terms = "You must agree to the terms";
      isValid = false;
    }

    setErrors(newErrors);
    const allTouched = {};
    required.forEach((field) => {
      allTouched[field] = true;
    });
    setTouched(allTouched);

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // Login flow
      if (validateLoginForm()) {
        login.mutate(loginForm);
      }
    } else {
      // Signup flow
      if (validateSignupForm()) {
        signup.mutate(signupForm);
      }
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setTouched({});
    setLoginForm({ email: "", password: "" });
    setSignupForm({
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      country: "Pakistan",
      street: "",
      city: "",
      state: "",
      password: "",
    });
    setAgreeToTerms(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isLoading = login.isPending || signup.isPending;

  return (
    <section className="w-full min-h-screen bg-white flex">
      {/* Left Side - Visual (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#0b1120] relative flex-col justify-between overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1579165466741-7f35a4755657?q=80&w=2079&auto=format&fit=crop"
            alt="Lab"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b1120]/80 via-[#0b1120]/20 to-[#0b1120]/90"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 p-16 h-full flex flex-col justify-between">
          {/* Logo Area */}
          <div className="flex items-center gap-2">
            <Image
              src="/assets/web-logo.png"
              alt="Logo"
              width={200}
              height={200}
            />
          </div>

          {/* Quote/Value Prop */}
          <div className="max-w-md">
            <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
              Purity, Potency, and Precision in every vial.
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Join the community of researchers and bio-hackers pushing the
              boundaries of longevity science.
            </p>
          </div>

          {/* Footer Links */}
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/privacy-policy" className="hover:text-cyan-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 lg:p-24 overflow-y-auto">
        <div className="w-full max-w-lg pt-20 lg:pt-0">
          {/* Header */}
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-gray-500">
              {isLogin
                ? "Enter your details to access your account."
                : "Please fill in the details to get started."}
            </p>
          </div>

          {/* Form Container */}
          <form onSubmit={handleSubmit} className="animate-fadeIn">
            {isLogin ? (
              /* --- LOGIN FORM --- */
              <div className="space-y-6">
                <InputField
                  label="Email Address"
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={loginForm.email}
                  onChange={handleLoginChange}
                  onBlur={handleBlur}
                  error={errors.email}
                  touched={touched.email}
                />
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
                      Password
                    </label>
                    <a
                      href="#"
                      className="text-xs text-cyan-600 font-medium hover:text-cyan-700"
                    >
                      Forgot Password?
                    </a>
                  </div>
                  <div className="col-span-2">
                    <InputField
                      label=""
                      type="password"
                      name="password"
                      placeholder="Enter your password"
                      fullWidth={true}
                      value={loginForm.password}
                      onChange={handleLoginChange}
                      onBlur={handleBlur}
                      error={errors.password}
                      touched={touched.password}
                    />
                  </div>
                </div>
              </div>
            ) : (
              /* --- SIGNUP FORM --- */
              <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                {/* Name */}
                <InputField
                  label="First Name"
                  name="first_name"
                  placeholder="Jhon"
                  fullWidth={false}
                  value={signupForm.first_name}
                  onChange={handleSignupChange}
                  onBlur={handleBlur}
                  error={errors.first_name}
                  touched={touched.first_name}
                />
                <InputField
                  label="Last Name"
                  name="last_name"
                  placeholder="Doe"
                  fullWidth={false}
                  value={signupForm.last_name}
                  onChange={handleSignupChange}
                  onBlur={handleBlur}
                  error={errors.last_name}
                  touched={touched.last_name}
                />

                {/* Contact */}
                <InputField
                  label="Email"
                  type="email"
                  name="email"
                  placeholder="jhon@example.com"
                  value={signupForm.email}
                  onChange={handleSignupChange}
                  onBlur={handleBlur}
                  error={errors.email}
                  touched={touched.email}
                />
                <InputField
                  label="Phone"
                  type="tel"
                  name="phone"
                  placeholder="+1 800‑555‑0199"
                  value={signupForm.phone}
                  onChange={handleSignupChange}
                  onBlur={handleBlur}
                  error={errors.phone}
                  touched={touched.phone}
                />

                {/* Address */}
                <div className="col-span-2 space-y-1.5">
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide ml-1">
                    Country
                  </label>
                  <div className="relative">
                    <select
                      name="country"
                      value={signupForm.country}
                      onChange={handleSignupChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3.5 text-sm text-gray-900 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 appearance-none cursor-pointer transition-all"
                    >
                      <option value="United States">United States</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </div>
                  </div>
                </div>

                <InputField
                  label="Street Address"
                  name="street"
                  placeholder="Street 12"
                  value={signupForm.street}
                  onChange={handleSignupChange}
                  onBlur={handleBlur}
                  error={errors.street}
                  touched={touched.street}
                />

                <InputField
                  label="City"
                  name="city"
                  placeholder="Lahore"
                  fullWidth={false}
                  value={signupForm.city}
                  onChange={handleSignupChange}
                  onBlur={handleBlur}
                  error={errors.city}
                  touched={touched.city}
                />
                <InputField
                  label="State / Province"
                  name="state"
                  placeholder="Punjab"
                  fullWidth={false}
                  value={signupForm.state}
                  onChange={handleSignupChange}
                  onBlur={handleBlur}
                  error={errors.state}
                  touched={touched.state}
                />

                {/* Security */}
                <InputField
                  label="Password"
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={signupForm.password}
                  onChange={handleSignupChange}
                  onBlur={handleBlur}
                  error={errors.password}
                  touched={touched.password}
                />

                <div className="col-span-2 pt-2">
                  <label className="flex items-start gap-3 group">
                    <div className="relative flex items-center justify-center w-5 h-5 border border-gray-300 rounded bg-white group-hover:border-cyan-500 transition-colors mt-0.5">
                      <input
                        type="checkbox"
                        checked={agreeToTerms}
                        onChange={(e) => {
                          setAgreeToTerms(e.target.checked);
                          if (errors.terms) {
                            setErrors((prev) => ({ ...prev, terms: "" }));
                          }
                        }}
                        className="peer appearance-none w-full h-full absolute inset-0"
                      />
                      <div className="hidden peer-checked:block text-cyan-600 hover:cursor-pointer">
                        <CheckIcon />
                      </div>
                    </div>
                    <span className="text-sm text-gray-500 leading-snug">
                      I agree to the{" "}
                      <Link
                        href="/terms"
                        className="text-gray-900  hover:text-cyan-600 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-gray-900  hover:text-cyan-600 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="text-xs text-red-500 ml-8 mt-1">
                      {errors.terms}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-10 space-y-6">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#0b1120] text-white rounded-lg py-4 font-bold text-sm tracking-widest uppercase hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-[0.99] flex items-center justify-center gap-3 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    {isLogin ? "Signing In..." : "Creating Account..."}
                  </>
                ) : (
                  <>
                    {isLogin ? "Sign In" : "Create Account"}
                    <ArrowRightIcon />
                  </>
                )}
              </button>

              {/* Toggle Auth Mode */}
              <div className="text-center">
                <span className="text-gray-500 text-sm">
                  {isLogin
                    ? "Don't have an account? "
                    : "Already have an account? "}
                </span>
                <button
                  type="button"
                  onClick={toggleAuthMode}
                  disabled={isLoading}
                  className="text-cyan-600 font-bold text-sm hover:text-cyan-700 hover:underline transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLogin ? "Sign up" : "Log in"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Auth;
