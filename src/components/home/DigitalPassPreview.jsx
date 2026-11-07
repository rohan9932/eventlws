import { Link } from "react-router-dom";

export default function DigitalPassPreview() {
  return (
    <section className="py-8 lg:py-12">
      <div className="relative bg-gradient-to-br from-[#171825]/95 via-[#12131e]/90 to-[#0e0f17] border border-white/10 rounded-[2.5rem] p-6 sm:p-10 lg:p-14 overflow-hidden shadow-2xl">
        {/* Background Ambient Neon Glows & Mesh Grid */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#7c5cfc]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#d4f831]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Step badge, Headline, Copy, 3 Feature Pillars & Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold text-slate-300">
              <span className="w-2 h-2 rounded-full bg-[#d4f831] animate-pulse" />
              <span className="text-[#d4f831] font-black uppercase tracking-wider">
                STEP 02
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">SEAMLESS REGISTRATION</span>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black uppercase text-white tracking-tight leading-[1.05]">
              DECIDE TO JOIN
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
                THE EVENT
              </span>
            </h2>

            {/* Subtitle Copy */}
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-normal">
              Once you've found an event you're interested in, you can view all
              the dates and information you need including the event date, time,
              location, line up, speakers, and agenda.
            </p>

            {/* 3 Rich Feature Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              <div className="p-4 rounded-2xl bg-[#0e0f17]/60 border border-white/5 hover:border-[#d4f831]/30 transition group">
                <div className="w-8 h-8 rounded-xl bg-[#d4f831]/10 text-[#d4f831] flex items-center justify-center font-black text-sm mb-2.5 group-hover:scale-110 transition">
                  ⚡
                </div>
                <h4 className="text-xs font-black uppercase text-white tracking-wide">
                  Instant Seat
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Direct seat booking with immediate confirmation.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0e0f17]/60 border border-white/5 hover:border-[#7c5cfc]/30 transition group">
                <div className="w-8 h-8 rounded-xl bg-[#7c5cfc]/10 text-[#7c5cfc] flex items-center justify-center font-black text-sm mb-2.5 group-hover:scale-110 transition">
                  🎤
                </div>
                <h4 className="text-xs font-black uppercase text-white tracking-wide">
                  Meet Speakers
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Engage in live Q&A sessions and workshops.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0e0f17]/60 border border-white/5 hover:border-emerald-400/30 transition group">
                <div className="w-8 h-8 rounded-xl bg-emerald-400/10 text-emerald-400 flex items-center justify-center font-black text-sm mb-2.5 group-hover:scale-110 transition">
                  🎟️
                </div>
                <h4 className="text-xs font-black uppercase text-white tracking-wide">
                  Digital Pass
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Instant QR ticket stored right in your portal.
                </p>
              </div>
            </div>

            {/* CTA Row & Social Proof */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                to="/events/1"
                className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white text-xs font-black uppercase tracking-wider transition shadow-lg shadow-[#7c5cfc]/30 hover:scale-[1.02]"
              >
                <span>GET TICKET</span>
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
                  ↗
                </span>
              </Link>

              <a
                href="#events"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white text-xs font-bold uppercase tracking-wider transition border border-white/10"
              >
                <span>Browse 12+ Workshops</span>
                <span className="text-xs text-slate-400">↓</span>
              </a>
            </div>

            {/* Social Trust Footer */}
            <div className="flex items-center gap-3 pt-2 text-[11px] text-slate-400 border-t border-white/5">
              <div className="flex -space-x-2">
                <img
                  src="/assets/images/sumit-saha.jpg"
                  alt="Attendee"
                  className="w-6 h-6 rounded-full object-cover border-2 border-[#171825]"
                />
                <img
                  src="/assets/images/tapash-adhikary.jpg"
                  alt="Attendee"
                  className="w-6 h-6 rounded-full object-cover border-2 border-[#171825]"
                />
                <img
                  src="/assets/images/saad-hasan.jpg"
                  alt="Attendee"
                  className="w-6 h-6 rounded-full object-cover border-2 border-[#171825]"
                />
              </div>
              <span>
                Join{" "}
                <strong className="text-white font-bold">
                  4,850+ developers
                </strong>{" "}
                attending this season
              </span>
            </div>
          </div>

          {/* Right: Crossed Tickets with Floating Badges */}
          <div className="lg:col-span-5 flex justify-center items-center relative py-6">
            {/* Floating Glassmorphic Badge 1: Top Right */}
            <div className="absolute -top-1 sm:top-2 right-2 sm:right-6 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#171825]/90 border border-white/15 backdrop-blur-md shadow-xl text-[11px] text-white font-bold animate-bounce [animation-duration:4s]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Verified Host</span>
              <span className="text-slate-400 text-[10px]">● 100% Genuine</span>
            </div>

            {/* Floating Glassmorphic Badge 2: Bottom Left */}
            <div className="absolute -bottom-2 sm:bottom-4 left-2 sm:left-6 z-20 flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#0e0f17]/90 border border-white/15 backdrop-blur-md shadow-2xl text-[11px] text-white font-bold">
              <div className="w-5 h-5 rounded-lg bg-[#d4f831]/20 text-[#d4f831] flex items-center justify-center text-[10px] font-black">
                🎟️
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Live Availability
                </div>
                <div className="text-xs font-black text-[#d4f831]">
                  42 Seats Remaining
                </div>
              </div>
            </div>

            {/* Floating Glassmorphic Badge 3: Top Left */}
            <div className="absolute top-1/2 -right-2 sm:right-2 z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#12131e]/90 border border-white/15 backdrop-blur-md shadow-xl text-[11px] text-white font-bold">
              <span className="text-amber-400 font-black">★★★★★</span>
              <span className="text-[10px] text-slate-300 font-bold">
                4.9/5 Rating
              </span>
            </div>

            {/* Vector Graphic Container */}
            <div className="relative w-72 sm:w-88 lg:w-[380px] h-72 sm:h-88 lg:h-[380px] flex items-center justify-center">
              <div className="absolute inset-0 bg-[#d4f831]/10 rounded-full blur-2xl pointer-events-none" />

              <svg
                viewBox="0 0 400 400"
                className="w-full h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative z-10 transition-transform duration-500 hover:rotate-2"
              >
                <defs>
                  <mask id="ticketCutoutMask">
                    <rect
                      x="50"
                      y="125"
                      width="300"
                      height="150"
                      rx="22"
                      fill="white"
                    />
                    <circle cx="50" cy="200" r="16" fill="black" />
                    <circle cx="350" cy="200" r="16" fill="black" />
                    <circle cx="265" cy="125" r="16" fill="black" />
                    <circle cx="265" cy="275" r="16" fill="black" />
                  </mask>
                </defs>

                {/* Back Ticket */}
                <g transform="rotate(45 200 200)">
                  <rect
                    x="50"
                    y="125"
                    width="300"
                    height="150"
                    rx="22"
                    fill="#171825"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="2"
                    mask="url(#ticketCutoutMask)"
                  />
                  <line
                    x1="265"
                    y1="141"
                    x2="265"
                    y2="259"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="6"
                    strokeDasharray="12 10"
                    strokeLinecap="butt"
                  />
                </g>

                {/* Front Ticket */}
                <g transform="rotate(-45 200 200)">
                  <rect
                    x="50"
                    y="125"
                    width="300"
                    height="150"
                    rx="22"
                    fill="#d4f831"
                    mask="url(#ticketCutoutMask)"
                  />
                  <line
                    x1="265"
                    y1="141"
                    x2="265"
                    y2="259"
                    stroke="#0e0f17"
                    strokeWidth="8"
                    strokeDasharray="14 12"
                    strokeLinecap="butt"
                  />
                  <text
                    x="158"
                    y="214"
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                    fontWeight="900"
                    fontSize="44"
                    letterSpacing="8"
                    fill="#0e0f17"
                    textAnchor="middle"
                  >
                    TICKET
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

