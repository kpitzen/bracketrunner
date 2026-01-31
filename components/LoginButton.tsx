"use client";

export default function LoginButton() {
  return (
    <a
      href="/api/auth/login"
      className="header-login-button"
    >
      Sign In
    </a>
  );
}
