import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="space-y-12">
      {/* Headline */}
      <div className="text-center max-w-4xl mx-auto pt-2">
        <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-black uppercase tracking-tight text-white leading-none">
          BOOK
          <span className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-[#7c5cfc] text-white mx-2 align-middle shadow-lg shadow-[#7c5cfc]/30">
            {/* Stylized Event/Pavilion Icon */}
            <svg
              className="w-7 h-7 sm:w-9 sm:h-9"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <line x1="3" y1="10" x2="21" y2="10" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <circle cx="12" cy="15" r="2" fill="currentColor" />
            </svg>
          </span>
          AND EXPLORE
          <br />
          UPCOMING{" "}
          <span className="text-[#d4f831] inline-block font-sans font-black text-4xl sm:text-6xl lg:text-7xl align-baseline mx-1">
            ➔
          </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
            EVENTS
          </span>
        </h1>
      </div>

      {/* Hero Interactive Dashboard Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Card 1 (Left): Sponsors & Scalloped Interactive BOOK A SEAT Badge */}
        <div className="lg:col-span-5 relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#181928] via-[#141523] to-[#0f101a] border border-white/10 hover:border-white/20 p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-300 group/leftcard gap-6">
          {/* Ambient Mesh Glow */}
          <div className="absolute -top-16 -left-16 w-48 h-48 bg-[#7c5cfc]/15 rounded-full blur-3xl pointer-events-none group-hover/leftcard:bg-[#7c5cfc]/25 transition duration-500" />
          <div className="absolute -bottom-16 -right-16 w-44 h-44 bg-[#d4f831]/10 rounded-full blur-3xl pointer-events-none group-hover/leftcard:bg-[#d4f831]/20 transition duration-500" />

          {/* Top Row: Sponsor Header & Global Batch Tag */}
          <div className="flex items-center justify-between w-full relative z-10 border-b border-white/5 pb-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#d4f831]/10 border border-[#d4f831]/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4f831] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4f831]" />
              </span>
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#d4f831]">
                OFFICIAL SPONSORS
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7c5cfc]" />
              <span>4 Tier-1 Partners</span>
            </div>
          </div>

          {/* Middle Row: Sponsor Badges & Rotating Scalloped Badge */}
          <div className="flex items-center justify-between gap-4 relative z-10 my-auto">
            {/* Sponsors List */}
            <div className="space-y-2 flex-1 max-w-[210px] sm:max-w-[230px]">
              {/* indeed */}
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/15 transition-all duration-200 cursor-pointer group/sp">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2557a7] group-hover/sp:scale-125 transition shrink-0" />
                  <span className="font-sans font-extrabold tracking-wide text-xs sm:text-sm text-slate-200 group-hover/sp:text-white">
                    indeed
                  </span>
                </div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5">
                  Hiring
                </span>
              </div>
              {/* dev.one */}
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/15 transition-all duration-200 cursor-pointer group/sp">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#10b981] group-hover/sp:scale-125 transition shrink-0" />
                  <span className="font-mono font-bold tracking-tight text-xs sm:text-sm text-slate-200 group-hover/sp:text-[#d4f831]">
                    dev.one
                  </span>
                </div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5">
                  Cloud
                </span>
              </div>
              {/* OPTIMUS ✦ */}
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/15 transition-all duration-200 cursor-pointer group/sp">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#7c5cfc] group-hover/sp:scale-125 transition shrink-0" />
                  <span className="font-sans font-black tracking-wide text-xs sm:text-sm text-slate-200 group-hover/sp:text-white">
                    OPTIMUS <span className="text-[#7c5cfc] text-xs">✦</span>
                  </span>
                </div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5">
                  AI Core
                </span>
              </div>
              {/* LASER LITE */}
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/15 transition-all duration-200 cursor-pointer group/sp">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#d4f831] group-hover/sp:scale-125 transition shrink-0" />
                  <span className="font-sans font-extrabold tracking-widest text-[11px] sm:text-xs uppercase text-slate-200 group-hover/sp:text-white">
                    LASER LITE
                  </span>
                </div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5">
                  Media
                </span>
              </div>
            </div>

            {/* Rotating Scalloped "BOOK A SEAT" Badge */}
            <a
              href="#events"
              title="Click to Explore Events & Book a Seat"
              className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center cursor-pointer group/badge shrink-0 select-none"
            >
              <div className="absolute -inset-2.5 rounded-full border border-dashed border-[#d4f831]/25 animate-[spin_40s_linear_infinite] pointer-events-none" />
              <div className="absolute -inset-5 rounded-full border border-white/5 pointer-events-none" />

              <div className="absolute inset-2 bg-[#d4f831]/25 rounded-full blur-xl group-hover/badge:bg-[#d4f831]/45 group-hover/badge:scale-110 transition duration-500" />

              <svg
                viewBox="0 0 200 200"
                className="w-full h-full scalloped-spin drop-shadow-[0_10px_25px_rgba(212,248,49,0.3)] group-hover/badge:scale-105 transition-transform duration-500"
              >
                <defs>
                  <path
                    id="heroScallop"
                    d="M 180 100 Q 197.8 119.5 173.9 130.6 Q 182.9 155.4 156.6 156.6 Q 155.4 182.9 130.6 173.9 Q 119.5 197.8 100 180 Q 80.5 197.8 69.4 173.9 Q 44.6 182.9 43.4 156.6 Q 17.1 155.4 26.1 130.6 Q 2.2 119.5 20 100 Q 2.2 80.5 26.1 69.4 Q 17.1 44.6 43.4 43.4 Q 44.6 17.1 69.4 26.1 Q 80.5 2.2 100 20 Q 119.5 2.2 130.6 26.1 Q 155.4 17.1 156.6 43.4 Q 182.9 44.6 173.9 69.4 Q 197.8 80.5 180 100 Z"
                  />
                  <path
                    id="heroTextRing"
                    d="M 100, 100 m -56, 0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
                  />
                </defs>
                <use href="#heroScallop" fill="#d4f831" />
                <text
                  fontSize="8.5"
                  fontWeight="900"
                  letterSpacing="2.5"
                  fill="#0e0f17"
                >
                  <textPath href="#heroTextRing" startOffset="0%">
                    • BOOK A SEAT • BOOK A SEAT • BOOK A SEAT
                  </textPath>
                </text>
              </svg>

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0e0f17] text-white group-hover/badge:text-[#d4f831] border-2 border-black/40 group-hover/badge:border-[#d4f831] flex items-center justify-center group-hover/badge:scale-115 shadow-2xl transition duration-300">
                  <svg
                    className="w-4 h-4 ml-0.5 fill-current transition"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              <span className="absolute -bottom-2 px-2 py-0.5 rounded-full bg-[#0e0f17]/95 border border-white/10 text-[8px] font-black uppercase text-[#d4f831] tracking-wider opacity-0 group-hover/badge:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg">
                Explore Events
              </span>
            </a>
          </div>

          {/* Bottom Row: Social Proof */}
          <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-3 relative z-10 w-full">
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2 shrink-0">
                <img
                  src="/assets/images/sumit-saha.jpg"
                  className="w-7 h-7 rounded-full border-2 border-[#181928] object-cover"
                  alt="Sumit"
                  title="Sumit Saha"
                />
                <img
                  src="/assets/images/tapash-adhikary.jpg"
                  className="w-7 h-7 rounded-full border-2 border-[#181928] object-cover"
                  alt="Tapash"
                  title="Tapash Adhikary"
                />
                <img
                  src="/assets/images/saad-hasan.jpg"
                  className="w-7 h-7 rounded-full border-2 border-[#181928] object-cover"
                  alt="Saad"
                  title="Saad Hasan"
                />
              </div>
              <div className="leading-tight">
                <span className="text-xs font-black text-white block">
                  <span className="text-[#d4f831]">3,500+</span> Devs Joined
                </span>
                <span className="text-[9px] text-slate-400 block">
                  Summit Keynotes
                </span>
              </div>
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-extrabold text-[11px] transition group/tbtn shrink-0 cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4f831] animate-ping" />
              <span>Watch Teaser</span>
              <span className="text-[#d4f831] group-hover/tbtn:translate-x-0.5 transition">
                ➔
              </span>
            </button>
          </div>
        </div>

        {/* Card 2 (Right): Description, Countdown, QR Pass & CTA */}
        <div className="lg:col-span-7 relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#181928] via-[#141523] to-[#0f101a] border border-white/10 hover:border-white/20 p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-300 group/rightcard gap-6">
          <div className="absolute -top-16 -right-16 w-52 h-52 bg-[#7c5cfc]/15 rounded-full blur-3xl pointer-events-none group-hover/rightcard:bg-[#7c5cfc]/25 transition duration-500" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#d4f831]/10 rounded-full blur-3xl pointer-events-none group-hover/rightcard:bg-[#d4f831]/20 transition duration-500" />

          {/* Top Sub-row: Text & Live Countdown + VIP QR Code on right */}
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6 relative z-10">
            <div className="space-y-4 max-w-sm">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Registration Open • 2026 Batch</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Welcome to{" "}
                <strong className="text-white font-extrabold">Event LWS</strong>
                , the ultimate destination for discovering and booking
                world-class developer conferences.
              </p>

              {/* Live Countdown Display */}
              <div className="pt-1">
                <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4f831]" />
                  <span>CONFERENCE STARTS IN</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex flex-col items-center justify-center px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-[#0b0c13]/80 border border-white/10 shadow-inner min-w-[62px] sm:min-w-[70px]">
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">
                      23
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mt-0.5">
                      HOURS
                    </span>
                  </div>
                  <span className="text-slate-600 font-mono font-bold text-xl sm:text-2xl mb-2 sm:mb-3">
                    :
                  </span>

                  <div className="flex flex-col items-center justify-center px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-[#0b0c13]/80 border border-white/10 shadow-inner min-w-[62px] sm:min-w-[70px]">
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">
                      04
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mt-0.5">
                      MINUTE
                    </span>
                  </div>
                  <span className="text-slate-600 font-mono font-bold text-xl sm:text-2xl mb-2 sm:mb-3">
                    :
                  </span>

                  <div className="flex flex-col items-center justify-center px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-[#0b0c13]/80 border border-[#d4f831]/40 shadow-inner shadow-[#d4f831]/10 min-w-[62px] sm:min-w-[70px] relative overflow-hidden group/sec">
                    <span className="text-2xl sm:text-3xl font-black text-[#d4f831] font-mono tracking-tight">
                      47
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-extrabold text-[#d4f831] uppercase tracking-widest mt-0.5">
                      SECOND
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code Box */}
            <div
              title="Click to View Mobile VIP Wallet Pass"
              className="flex flex-col items-center justify-center p-3 sm:p-3.5 bg-[#0e0f17]/90 hover:bg-[#12131e] rounded-2xl border border-white/10 hover:border-[#d4f831]/50 shadow-xl transition-all duration-300 shrink-0 self-center sm:self-auto cursor-pointer group/qr hover:-translate-y-1"
            >
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-white p-2 rounded-xl mb-2 flex items-center justify-center shadow-lg overflow-hidden">
                <div className="laser-scanner" />
                <svg
                  className="w-full h-full text-[#0e0f17]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14-2h4v4h-4v-4zm-4 4h4v4h-4v-4zm4 0h2v2h-2v-2zm-6-4h2v2h-2v-2zm2 2h2v2h-2v-2z" />
                </svg>
                <div className="absolute inset-0 m-auto w-4 h-4 rounded bg-[#0e0f17] text-[#d4f831] flex items-center justify-center text-[8px] font-black border border-white shadow">
                  X
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[9px] font-black uppercase tracking-wider text-[#d4f831] group-hover/qr:underline">
                  GET YOURS!
                </span>
                <svg
                  className="w-2.5 h-2.5 text-[#d4f831] group-hover/qr:translate-x-0.5 transition"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
              <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                VIP Pass
              </span>
            </div>
          </div>

          {/* Bottom Sub-row: Full-width Lime Pill Button with Shimmer */}
          <Link
            to="/events/1"
            className="shimmer-btn relative overflow-hidden group inline-flex items-center justify-between w-full px-6 sm:px-8 py-3.5 sm:py-4.5 rounded-full bg-[#d4f831] hover:bg-[#c5ea24] text-[#0e0f17] font-black text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#d4f831]/20 hover:shadow-[#d4f831]/40 hover:-translate-y-0.5 active:translate-y-0 z-10"
          >
            <div className="sheen-effect absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-40" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-black" />
              </span>
              <span className="tracking-wide">
                Book Your Seat for Event LWS
              </span>
              <span className="hidden md:inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-black/10 text-black/80 normal-case tracking-normal">
                Instant Confirmation
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#0e0f17]/70 hidden sm:inline">
                Reserve
              </span>
              <span className="w-8 h-8 rounded-full bg-[#7c5cfc] group-hover:bg-[#6c4ce8] text-white flex items-center justify-center text-xs shadow-md group-hover:scale-110 transition duration-300">
                <svg
                  className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition duration-300"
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
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

