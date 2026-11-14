import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import ecommerce_login from "../assets/ecommerce_login.png";

import {
  registerUser,
  verifyRegistrationOtp,
} from "../api/authApi";

interface FormState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!form.name.trim()) {
    errors.name = "Full name is required.";
  }

  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.password) {
    errors.password = "Password is required.";
  } else if (form.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // OTP states
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
      general: undefined,
    }));
  };

  // STEP 1: Register and send OTP
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = validate(form);

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setLoading(true);
    setErrors({});
    setSuccessMessage("");

    try {
      const response = await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      setOtpStep(true);
      setOtp("");

      setSuccessMessage(
        response.message || "OTP sent successfully. Check your email."
      );

    } catch (error: any) {
      setErrors({
        general:
          error.response?.data?.message || "Failed to send OTP.",
      });
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP and create account
  const handleVerifyOtp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      setErrors({
        general: "Please enter a valid 6-digit OTP.",
      });
      return;
    }

    setLoading(true);
    setErrors({});
    setSuccessMessage("");

    try {
      const response = await verifyRegistrationOtp({
        email: form.email.trim(),
        otp,
      });

      setSuccessMessage(
        response.message || "Account created successfully!"
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error: any) {
      setErrors({
        general:
          error.response?.data?.message || "OTP verification failed.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Password strength
  const strength = (() => {
    if (!form.password) return 0;

    let score = 0;

    if (form.password.length >= 8) score++;
    if (form.password.length >= 10) score++;
    if (/[A-Z]/.test(form.password)) score++;
    if (/[0-9]/.test(form.password)) score++;
    if (/[^A-Za-z0-9]/.test(form.password)) score++;

    return score;
  })();

  const strengthLabel = [
    "",
    "Weak",
    "Fair",
    "Good",
    "Strong",
    "Very Strong",
  ][strength];

  const strengthColor = [
    "",
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-lime-500",
    "bg-emerald-500",
  ][strength];

  // Password visibility icon
  const EyeIcon = ({ visible }: { visible: boolean }) =>
    visible ? (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
        />
      </svg>
    ) : (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    );

  return (
    <div className="min-h-screen bg-[#090909] flex">

      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">

        <img
          src={ecommerce_login}
          alt="Register"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-r from-[#090909]/60 via-transparent to-[#090909]/10" />

        <div className="absolute inset-0 bg-linear-to-t from-[#090909] via-transparent to-transparent" />

        <div className="absolute bottom-12 left-10 right-10">

          <p className="text-amber-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3">
            Join the circle
          </p>

          <h1 className="text-white text-5xl font-black leading-tight tracking-tight mb-4">
            Wear the
            <br />
            <span className="text-amber-400">Darkness.</span>
          </h1>

          <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
            Create your account and gain access to exclusive drops,
            priority shipping, and the full collection.
          </p>

          <ul className="mt-6 space-y-2">
            {[
              "Early access to new collections",
              "Members-only exclusive pricing",
              "Free shipping on every order",
            ].map((perk) => (
              <li
                key={perk}
                className="flex items-center gap-2 text-zinc-400 text-xs"
              >
                <svg
                  className="w-3.5 h-3.5 text-amber-400 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>

                {perk}
              </li>
            ))}
          </ul>

        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 overflow-y-auto">

        <div className="w-full max-w-md mx-auto">

          {/* MOBILE LOGO */}
          <Link to="/" className="lg:hidden inline-block mb-10">
            <span className="text-amber-400 text-2xl font-black tracking-widest uppercase">
              DARK<span className="text-white">STORE</span>
            </span>
          </Link>

          {/* HEADING */}
          <div className="mb-8">

            <p className="text-amber-400 text-xs uppercase tracking-[0.3em] font-semibold mb-2">
              {otpStep ? "Email verification" : "New account"}
            </p>

            <h2 className="text-white text-4xl font-bold tracking-tight">
              {otpStep ? "Verify Email" : "Create Account"}
            </h2>

            <p className="text-zinc-500 text-sm mt-2">
              {otpStep
                ? "Verify your email to complete registration."
                : "Join the darkness. It only takes a moment."}
            </p>

          </div>

          {/* SUCCESS MESSAGE */}
          {successMessage && (
            <div className="mb-5 px-4 py-3 rounded-lg bg-green-400/5 border border-green-400/20">
              <p className="text-green-400 text-sm">
                {successMessage}
              </p>
            </div>
          )}

          {/* GENERAL ERROR */}
          {errors.general && (
            <div className="mb-5 flex items-center gap-2 px-4 py-3 rounded-lg bg-red-400/5 border border-red-400/20">

              <svg
                className="w-4 h-4 text-red-400 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>

              <p className="text-red-400 text-xs">
                {errors.general}
              </p>

            </div>
          )}

          {/* REGISTRATION FORM */}
          {!otpStep ? (

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME */}
              <div>
                <label className="text-zinc-400 text-xs uppercase tracking-widest">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full mt-2 bg-zinc-900 border border-zinc-800 focus:border-amber-400 text-white px-4 py-3 rounded-lg outline-none transition-colors"
                />

                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <label className="text-zinc-400 text-xs uppercase tracking-widest">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full mt-2 bg-zinc-900 border border-zinc-800 focus:border-amber-400 text-white px-4 py-3 rounded-lg outline-none transition-colors"
                />

                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* PASSWORD */}
              <div>
                <label className="text-zinc-400 text-xs uppercase tracking-widest">
                  Password
                </label>

                <div className="relative mt-2">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 text-white px-4 py-3 pr-12 rounded-lg outline-none transition-colors"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-amber-400"
                  >
                    <EyeIcon visible={showPassword} />
                  </button>

                </div>

                {errors.password && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.password}
                  </p>
                )}

                {/* PASSWORD STRENGTH */}
                {form.password && (
                  <div className="mt-3">

                    <div className="flex justify-between mb-2">
                      <span className="text-zinc-500 text-xs">
                        Password strength
                      </span>

                      <span className="text-amber-400 text-xs">
                        {strengthLabel}
                      </span>
                    </div>

                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded-full ${
                            level <= strength
                              ? strengthColor
                              : "bg-zinc-800"
                          }`}
                        />
                      ))}
                    </div>

                  </div>
                )}

              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="text-zinc-400 text-xs uppercase tracking-widest">
                  Confirm Password
                </label>

                <div className="relative mt-2">

                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 text-white px-4 py-3 pr-12 rounded-lg outline-none transition-colors"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-amber-400"
                  >
                    <EyeIcon visible={showConfirm} />
                  </button>

                </div>

                {errors.confirmPassword && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* REGISTER BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-black font-bold uppercase tracking-widest text-sm py-3.5 rounded-lg transition-colors"
              >
                {loading ? "Sending OTP..." : "Create Account"}
              </button>

            </form>

          ) : (

            /* OTP VERIFICATION FORM */
            <form onSubmit={handleVerifyOtp} className="space-y-5">

              <div className="text-center mb-6">

                <div className="text-amber-400 text-4xl mb-4">
                  ✉
                </div>

                <h3 className="text-white text-2xl font-bold">
                  Verify Your Email
                </h3>

                <p className="text-zinc-400 text-sm mt-2">
                  We've sent a 6-digit OTP to
                </p>

                <p className="text-amber-400 text-sm font-semibold">
                  {form.email}
                </p>

              </div>

              {/* OTP INPUT */}
              <div>

                <label className="text-zinc-400 text-xs uppercase tracking-widest">
                  Enter OTP
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value.replace(/\D/g, ""));
                    setErrors({});
                    setSuccessMessage("");
                  }}
                  placeholder="000000"
                  className="w-full mt-2 bg-zinc-900 border border-zinc-700 focus:border-amber-400 text-white text-center text-2xl tracking-[0.5em] px-4 py-4 rounded-lg outline-none"
                />

              </div>

              {/* VERIFY BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-black font-bold uppercase tracking-widest text-sm py-3.5 rounded-lg transition-colors"
              >
                {loading ? "Verifying..." : "Verify & Create Account"}
              </button>

              {/* BACK BUTTON */}
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setOtp("");
                  setOtpStep(false);
                  setErrors({});
                  setSuccessMessage("");
                }}
                className="w-full text-zinc-400 hover:text-amber-400 text-sm transition-colors"
              >
                Change registration details
              </button>

            </form>

          )}

          {/* DIVIDER */}
          <div className="flex items-center gap-3 my-6">

            <div className="flex-1 h-px bg-zinc-800" />

            <span className="text-zinc-600 text-xs uppercase tracking-widest">
              or
            </span>

            <div className="flex-1 h-px bg-zinc-800" />

          </div>

          {/* LOGIN LINK */}
          <p className="text-center text-zinc-500 text-sm">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-amber-400 hover:text-amber-300 font-semibold transition-colors"
            >
              Sign in
            </Link>

          </p>

        </div>
      </div>

    </div>
  );
}