import { Link, useLocation } from "react-router-dom";

export default function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isHomePage) {
    return (
      <footer className="mt-auto border-t border-white/5 bg-[#0e0f17] py-8 text-slate-400 text-xs">
        <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-1 group shrink-0">
              <span className="px-2.5 py-1 rounded-2xl bg-[#d4f831] text-[#0e0f17] font-black text-xl tracking-wider group-hover:scale-105 transition">
                EVENT
              </span>
              <span className="text-[#7c5cfc] font-medium text-xl tracking-tight">
                LWS
              </span>
            </Link>
            <span className="text-slate-500 text-[11px] ml-2">
              © 2026 EVENT LWS • Reactive Accelerator Platform
            </span>
          </div>
          <div className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
            <a href="/#events" className="hover:text-white transition">
              Browse Events
            </a>
            <Link
              to="/register-organizer"
              className="text-[#d4f831] hover:underline"
            >
              Host An Event
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-auto pt-2 pb-8 border-t border-white/5 bg-[#0e0f17]">
      <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 pb-8 border-b border-white/5">
          {/* Left: Logo, Tagline & Socials */}
          <div className="space-y-4 lg:w-1/3">
            <Link to="/" className="flex items-center gap-1 group shrink-0">
              <span className="px-2.5 py-1 rounded-2xl bg-[#d4f831] text-[#0e0f17] font-black text-xl tracking-wider group-hover:scale-105 transition">
                EVENT
              </span>
              <span className="text-[#7c5cfc] font-black text-xl tracking-tight">
                LWS
              </span>
            </Link>
            <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
              Discover, book, and experience world-class developer conferences,
              workshops, and tech meetups.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-full bg-[#171825] hover:bg-white hover:text-[#0e0f17] text-slate-400 flex items-center justify-center transition border border-white/5 hover:border-white"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-8 h-8 rounded-full bg-[#171825] hover:bg-[#7c5cfc] text-slate-400 hover:text-white flex items-center justify-center transition border border-white/5 hover:border-[#7c5cfc]/40"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-[#171825] hover:bg-[#7c5cfc] text-slate-400 hover:text-white flex items-center justify-center transition border border-white/5 hover:border-[#7c5cfc]/40"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord"
                className="w-8 h-8 rounded-full bg-[#171825] hover:bg-[#5865F2] text-slate-400 hover:text-white flex items-center justify-center transition border border-white/5 hover:border-[#5865F2]/40"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Center: Clean Minimal Newsletter */}
          <div className="max-w-md w-full space-y-2.5 mx-auto text-center flex flex-col items-center lg:w-1/3">
            <span className="block text-xs font-black uppercase tracking-wider text-slate-300">
              SUBSCRIBE TO OUR NEWSLETTER
            </span>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing!");
              }}
              className="relative flex items-center w-full max-w-sm"
            >
              <input
                id="footerNewsletterEmail"
                type="email"
                placeholder="Enter Your Email"
                required
                className="w-full bg-[#171825] border border-white/10 text-white placeholder-slate-500 font-medium text-xs rounded-full py-3.5 pl-5 pr-14 focus:outline-none focus:border-[#d4f831]/60 focus:ring-1 focus:ring-[#d4f831]/30 transition shadow-inner"
              />
              <button
                type="submit"
                id="footerNewsletterBtn"
                aria-label="Subscribe"
                className="absolute right-1.5 w-9 h-9 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] flex items-center justify-center transition hover:scale-105 active:scale-95 shadow font-black cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M7 17L17 7M17 7H7M17 7V17"
                  />
                </svg>
              </button>
            </form>
            <p id="footerNewsletterMsg" className="text-[11px] text-slate-500">
              Weekly event drops. No spam.
            </p>
          </div>

          {/* Right: Vertical Links */}
          <div className="flex flex-col space-y-2.5 text-xs font-black uppercase tracking-widest text-slate-400 lg:w-1/3 lg:text-right">
            <Link to="/" className="hover:text-[#d4f831] transition-colors">
              HOME
            </Link>
            <a href="/#events" className="hover:text-[#d4f831] transition-colors">
              EVENTS
            </a>
            <a href="/#sponsors" className="hover:text-[#d4f831] transition-colors">
              SPONSORS
            </a>
            <Link
              to="/organizers"
              className="hover:text-[#d4f831] transition-colors"
            >
              ORGANIZERS
            </Link>
            <Link
              to="/dashboard"
              className="hover:text-[#d4f831] transition-colors"
            >
              MY BOOKINGS
            </Link>
            <Link
              to="/organizer/dashboard"
              className="hover:text-[#d4f831] transition-colors"
            >
              ORGANIZER PORTAL
            </Link>
          </div>
        </div>

        {/* Bottom Subfooter */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-medium">
          <p>© 2026 Event LWS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Terms & Agreements
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-[#d4f831] transition-colors flex items-center gap-1 group cursor-pointer"
            >
              <span>Top</span>
              <svg
                className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
