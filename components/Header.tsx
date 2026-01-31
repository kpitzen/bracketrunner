"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import LoginButton from "./LoginButton";
import UserDropdown from "./UserDropdown";

export default function Header() {
  const { user, isLoading } = useUser();

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-logo">
          <a href="/" className="logo-link">
            BracketRunner
          </a>
        </div>
        <div className="header-auth">
          {isLoading ? (
            <div className="header-loading">Loading...</div>
          ) : user ? (
            <UserDropdown />
          ) : (
            <LoginButton />
          )}
        </div>
      </div>
    </header>
  );
}
