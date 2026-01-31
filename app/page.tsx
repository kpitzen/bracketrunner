import { auth0 } from "@/lib/auth0";
import { ensureUser } from "@/lib/auth/ensure-user";

export default async function Home() {
  const session = await auth0.getSession();
  const user = session?.user;
  
  // Ensure user exists in database (fallback if callback didn't work)
  if (user?.sub) {
    try {
      await ensureUser();
    } catch (error) {
      console.error('Failed to ensure user in database:', error);
    }
  }

  return (
    <main className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="brand-name">BracketRunner</span>
            <span className="hero-subtitle">Competitive Bracket Management</span>
          </h1>
          <p className="hero-description">
            Organize, manage, and run professional fighting game tournaments with ease. 
            From local meetups to major championships, BracketRunner has everything you need 
            to create seamless competitive experiences.
          </p>
          <div className="hero-features">
            <div className="feature-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Real-time bracket updates</span>
            </div>
            <div className="feature-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Player management</span>
            </div>
            <div className="feature-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Tournament analytics</span>
            </div>
          </div>
          {!user && (
            <div className="hero-cta">
              <a href="/api/auth/login" className="cta-button primary">
                Get Started
              </a>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
