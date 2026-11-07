import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import HeroSection from "../components/home/HeroSection";
import DigitalPassPreview from "../components/home/DigitalPassPreview";
import FilterToolbar from "../components/home/FilterToolbar";
import EventGrid from "../components/home/EventGrid";
import Pagination from "../components/home/Pagination";
import OrganizerModal from "../components/common/OrganizerModal";
import { STATIC_MOCK_EVENTS } from "../utils/constants";

export default function HomePage() {
  const [eventsList, setEventsList] = useState(STATIC_MOCK_EVENTS);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVenue, setSelectedVenue] = useState("all");
  const [sortBy, setSortBy] = useState("upcoming");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrganizer, setSelectedOrganizer] = useState(null);

  const PAGE_SIZE = 6;

  // Filter & sort events
  const filteredAndSortedEvents = useMemo(() => {
    let result = [...eventsList];

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter((e) => e.category === selectedCategory);
    }

    // Venue filter
    if (selectedVenue !== "all") {
      result = result.filter((e) =>
        e.venue?.toLowerCase().includes(selectedVenue.toLowerCase())
      );
    }

    // Sorting
    if (sortBy === "upcoming") {
      result.sort((a, b) => new Date(a.date_time) - new Date(b.date_time));
    } else if (sortBy === "latest") {
      result.sort((a, b) => new Date(b.date_time) - new Date(a.date_time));
    } else if (sortBy === "popular") {
      result.sort(
        (a, b) =>
          (b.booked_seats || b.seats_booked || 0) -
          (a.booked_seats || a.seats_booked || 0)
      );
    }

    return result;
  }, [eventsList, selectedCategory, selectedVenue, sortBy]);

  // Pagination slice
  const totalEvents = filteredAndSortedEvents.length;
  const totalPages = Math.max(1, Math.ceil(totalEvents / PAGE_SIZE));
  const paginatedEvents = filteredAndSortedEvents.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleToggleBookmark = (id) => {
    setEventsList((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, is_bookmarked: !e.is_bookmarked } : e
      )
    );
  };

  const handleOpenOrganizer = (organizer) => {
    setSelectedOrganizer(organizer);
  };

  const handleCloseOrganizer = () => {
    setSelectedOrganizer(null);
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleVenueChange = (venue) => {
    setSelectedVenue(venue);
    setCurrentPage(1);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setCurrentPage(1);
  };

  return (
    <div className="max-w-[1440px] xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-16 lg:space-y-24">
      {/* SECTION 1: HERO */}
      <HeroSection />

      {/* SECTION 2: DECIDE TO JOIN THE EVENT + 3D PASS */}
      <DigitalPassPreview />

      {/* SECTION 3: FEATURED & UPCOMING EVENTS */}
      <section id="events" className="py-6 space-y-8 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-[#d4f831] text-[#0e0f17] font-black text-[11px] uppercase tracking-wider">
                UPCOMING
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                EXPAND YOUR HORIZONS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight mt-2">
              EXPLORE{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
                EVENTS
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-lg font-normal leading-relaxed">
              Handpicked developer summits, AI masterclasses, and design
              conferences. Switch layouts to browse your way.
            </p>
          </div>
        </div>

        {/* Filter Toolbar */}
        <FilterToolbar
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
          selectedVenue={selectedVenue}
          onSelectVenue={handleVenueChange}
          sortBy={sortBy}
          onSelectSort={handleSortChange}
          viewMode={viewMode}
          onToggleViewMode={setViewMode}
        />

        {/* Event Cards Grid / List */}
        <EventGrid
          events={paginatedEvents}
          viewMode={viewMode}
          onOpenOrganizer={handleOpenOrganizer}
          onToggleBookmark={handleToggleBookmark}
        />

        {/* Pagination */}
        {totalEvents > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalEvents={totalEvents}
            pageSize={PAGE_SIZE}
            onPageChange={setCurrentPage}
          />
        )}
      </section>

      {/* SECTION 4: OUR SPEAKERS */}
      <section className="py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* Left Block (Cols 1 & 2): Heading top + Esther & Cody Cards bottom */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div className="mb-6 lg:mb-8">
              <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
                OUR{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
                  SPEAKERS
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-lg font-normal leading-relaxed">
                Our platform is designed to make it easy for you to find and
                book
                <br className="hidden sm:inline" /> events that match your
                interests and preferences.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mt-auto">
              {/* Speaker 1: SUMIT SAHA */}
              <div>
                <div className="aspect-square rounded-[2rem] overflow-hidden bg-[#171825] border border-white/5 flex items-center justify-center group shadow-xl">
                  <img
                    src="/assets/images/sumit-saha.jpg"
                    alt="Sumit Saha"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="mt-3.5">
                  <h4 className="text-base font-black uppercase text-[#d4f831] tracking-wide">
                    SUMIT SAHA
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Founder of Learn with Sumit
                  </p>
                </div>
              </div>

              {/* Speaker 2: TAPASH ADHIKARY */}
              <div>
                <div className="aspect-square rounded-[2rem] overflow-hidden bg-[#171825] border border-white/5 flex items-center justify-center group shadow-xl">
                  <img
                    src="/assets/images/tapash-adhikary.jpg"
                    alt="Tapash Adhikary"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="mt-3.5">
                  <h4 className="text-base font-black uppercase text-[#d4f831] tracking-wide">
                    TAPASH ADHIKARY
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Founder of tapaScript
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block (Col 3): Saad Hasan top + Navigation Buttons bottom */}
          <div className="lg:col-span-1 flex flex-col justify-between">
            <div>
              <div className="aspect-square rounded-[2rem] overflow-hidden bg-[#171825] border border-white/5 flex items-center justify-center group shadow-xl">
                <img
                  src="/assets/images/saad-hasan.jpg"
                  alt="Saad Hasan"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="mt-3.5">
                <h4 className="text-base font-black uppercase text-[#d4f831] tracking-wide">
                  SAAD HASAN
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Full Stack Developer
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 mt-6 lg:mt-auto pb-1">
              <button
                type="button"
                aria-label="Previous Speaker"
                title="Previous Speaker"
                className="w-10 h-10 rounded-full bg-[#171825] hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition border border-white/5 cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M17 7L7 17M7 17H17M7 17V7"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next Speaker"
                title="Next Speaker"
                className="w-12 h-12 rounded-full bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white flex items-center justify-center transition shadow-lg shadow-[#7c5cfc]/30 cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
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
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: THE EVENT LWS EXPERIENCE & WHY ATTEND */}
      <section id="experience" className="py-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4f831]/10 border border-[#d4f831]/20 text-[10px] font-black uppercase tracking-widest text-[#d4f831] mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#d4f831] animate-ping" />
              <span>Why Attend Event LWS 2026</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-[1.08]">
              THE ULTIMATE TECH EXPERIENCE
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
                BUILT FOR BUILDERS
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md font-normal leading-relaxed">
            From hands-on system architecture labs to high-impact founder
            keynotes, discover what makes Event LWS the most anticipated tech
            gathering in Bangladesh.
          </p>
        </div>

        {/* Top Row: Purple Architecture Labs Card + Auditorium Venue Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-gradient-to-br from-[#7c5cfc] via-[#6e4cee] to-[#5934e0] text-white rounded-[2.25rem] p-8 sm:p-10 flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-44 h-44 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition duration-500" />

            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/20 backdrop-blur-md border border-white/15 text-[10px] font-black uppercase tracking-widest text-[#d4f831]">
                <span>TRACK 01 • DEEP DIVE</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-wide leading-tight">
                HANDS-ON SYSTEM DESIGN & LIVE CODE LABS
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                Step beyond passive listening. Build production-ready React 19
                compiler patterns, orchestrate autonomous AI agents with
                LangGraph, and deploy resilient Kubernetes pipelines with live
                mentor feedback.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-2.5 py-1 rounded-lg bg-black/20 text-[11px] font-mono font-bold text-white border border-white/10">
                  React 19 & SSR
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/20 text-[11px] font-mono font-bold text-white border border-white/10">
                  Agentic AI
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/20 text-[11px] font-mono font-bold text-white border border-white/10">
                  Zero-Trust Security
                </span>
              </div>
            </div>

            <div className="relative z-10 pt-2">
              <Link
                to="/events/1"
                className="inline-flex items-center justify-between w-full px-6 py-4 rounded-full bg-[#d4f831] text-[#0e0f17] font-black text-xs uppercase tracking-wider hover:bg-[#c5ea24] transition shadow-lg shadow-[#d4f831]/20 group/btn"
              >
                <span>EXPLORE LAB CURRICULUM</span>
                <span className="w-7 h-7 rounded-full bg-[#0e0f17] text-[#d4f831] flex items-center justify-center font-black text-sm group-hover/btn:rotate-45 transition-transform duration-300">
                  ➔
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[320px] rounded-[2.25rem] overflow-hidden relative border border-white/10 shadow-2xl bg-[#171825] group">
            <img
              src="/assets/images/chairs.png"
              alt="Auditorium Seating"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f17] via-[#0e0f17]/40 to-transparent" />

            <div className="absolute top-6 right-6">
              <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-black uppercase tracking-wider text-[#d4f831]">
                📍 Dhanmondi Tech Arena • 1,200 Capacity
              </span>
            </div>

            <div className="absolute bottom-6 inset-x-6 p-5 sm:p-6 rounded-2xl bg-[#171825]/85 backdrop-blur-md border border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#d4f831] block mb-1">
                    WORLD-CLASS VENUE
                  </span>
                  <h4 className="text-sm sm:text-base font-black uppercase text-white">
                    Dolby Atmos Surround & 4K Ultrawide Projection
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    High-speed gigabit Wi-Fi, dedicated power stations at every
                    seat, and ergonomic executive seating.
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold text-white shrink-0 text-center">
                  Tier-1 Comfort
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Stage Keynotes Showcase + Hiring Sprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 min-h-[320px] rounded-[2.25rem] overflow-hidden relative border border-white/10 shadow-2xl bg-[#171825] order-2 lg:order-1 group">
            <img
              src="/assets/images/panel.png"
              alt="Conference Stage Panel"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f17] via-[#0e0f17]/40 to-transparent" />

            <div className="absolute top-6 left-6">
              <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-black uppercase tracking-wider text-[#7c5cfc]">
                🎙 Keynote Fireside & Debate
              </span>
            </div>

            <div className="absolute bottom-6 inset-x-6 p-5 sm:p-6 rounded-2xl bg-[#171825]/85 backdrop-blur-md border border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#7c5cfc] block mb-1">
                    FOUNDER DIALOGUES
                  </span>
                  <h4 className="text-sm sm:text-base font-black uppercase text-white">
                    Unfiltered Technical Debates & Strategy
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Live audience microphones, architectural post-mortems, and
                    technology roadmap forecasts.
                  </p>
                </div>
                <div className="flex items-center -space-x-2 shrink-0">
                  <img
                    src="/assets/images/sumit-saha.jpg"
                    alt="Sumit"
                    className="w-8 h-8 rounded-full border-2 border-white/20 object-cover"
                    title="Sumit Saha"
                  />
                  <img
                    src="/assets/images/tapash-adhikary.jpg"
                    alt="Tapash"
                    className="w-8 h-8 rounded-full border-2 border-white/20 object-cover"
                    title="Tapash Adhikary"
                  />
                  <img
                    src="/assets/images/saad-hasan.jpg"
                    alt="Saad"
                    className="w-8 h-8 rounded-full border-2 border-white/20 object-cover"
                    title="Saad Hasan"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-[#d4f831] via-[#cbf026] to-[#b3da12] text-[#0e0f17] rounded-[2.25rem] p-8 sm:p-10 flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden order-1 lg:order-2 group">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/10 text-[10px] font-black uppercase tracking-widest text-[#0e0f17]">
                <span>PERK 02 • CAREER LAUNCHPAD</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-wide leading-tight">
                ON-SITE TECH HIRING SPRINT & 1-ON-1 LOUNGE
              </h3>
              <p className="text-xs sm:text-sm font-bold text-[#0e0f17]/85 leading-relaxed">
                Skip the generic resume pile. Interview directly with tech talent
                leads and CTOs from Indeed, dev.one, Optimus, and high-growth
                engineering teams looking for senior developers.
              </p>
              <div className="space-y-2 pt-1 text-xs font-black">
                <div className="flex items-center gap-2">
                  <span>✦</span>{" "}
                  <span>Verified LinkedIn Certificate of Completion</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✦</span>{" "}
                  <span>Exclusive 1-on-1 Speaker Mentorship Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✦</span>{" "}
                  <span>Lifetime Alumni Developer Community Membership</span>
                </div>
              </div>
            </div>

            <div>
              <Link
                to="/events/1"
                className="inline-flex items-center justify-between w-full px-6 py-4 rounded-full bg-[#7c5cfc] hover:bg-[#6c4ce8] text-white font-black text-xs uppercase tracking-wider transition shadow-xl shadow-[#7c5cfc]/30 group/lbtn"
              >
                <span>CLAIM ALL-ACCESS PASS</span>
                <span className="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center group-hover/lbtn:translate-x-1 group-hover/lbtn:-translate-y-1 transition-transform">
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
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: GET YOUR FIRST TICKET BANNER */}
      <section className="py-10">
        <div className="relative bg-gradient-to-br from-[#18192a] via-[#121320] to-[#0c0d15] border border-white/10 rounded-[2.75rem] p-8 sm:p-12 lg:p-14 overflow-hidden shadow-[0_25px_70px_-15px_rgba(124,92,252,0.25)] group">
          <div className="absolute -top-28 -right-28 w-96 h-96 bg-[#d4f831]/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-28 -left-28 w-96 h-96 bg-[#7c5cfc]/20 rounded-full blur-[110px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#d4f831]/10 border border-[#d4f831]/30 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#d4f831] animate-ping" />
                <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-[#d4f831]">
                  EARLY BIRD REGISTRATION OPEN • 2026 SEASON
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase text-white tracking-tight leading-[1.05]">
                  GET YOUR <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
                    FIRST TICKET
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-normal pt-2">
                  Our platform is designed to make it effortless for you to
                  discover, book, and attend world-class tech conferences,
                  interactive coding workshops, and exclusive developer
                  afterparties.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/events/1"
                  className="shimmer-btn relative overflow-hidden inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#7c5cfc] via-[#6e46fc] to-[#5b32e8] hover:from-[#8c6ffc] hover:to-[#6c4ce8] text-white text-xs font-black uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#7c5cfc]/35 hover:shadow-[#7c5cfc]/50 hover:scale-[1.03] active:scale-95 group/btn"
                >
                  <span className="sheen-effect absolute inset-0 w-1/2 h-full bg-white/20 blur-[2px] -skew-x-12 pointer-events-none" />
                  <span>GET TICKET NOW</span>
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5 transition-transform">
                    <svg
                      className="w-3.5 h-3.5 text-white"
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
                </Link>
                <a
                  href="#events"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 hover:border-white/20 text-xs font-black uppercase tracking-wider transition backdrop-blur-md"
                >
                  <svg
                    className="w-4 h-4 text-[#d4f831]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                  <span>EXPLORE ALL EVENTS</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-400 font-semibold">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#d4f831]/20 text-[#d4f831] flex items-center justify-center text-[10px] font-black">
                    ✓
                  </span>
                  <span>Instant Digital QR Pass</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#7c5cfc]/20 text-[#7c5cfc] flex items-center justify-center text-[10px] font-black">
                    ✓
                  </span>
                  <span>Zero Booking Fees</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-black">
                    ✓
                  </span>
                  <span>100% Refund Guarantee</span>
                </div>
              </div>
            </div>

            {/* Right: VIP Hologram Digital Pass Showcase */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm rounded-[2rem] bg-[#0f101a]/90 border border-white/15 backdrop-blur-xl p-6 sm:p-7 shadow-2xl overflow-hidden group/pass hover:border-[#d4f831]/50 transition-all duration-500">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4f831] to-transparent" />

                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-lg bg-[#d4f831] text-[#0e0f17] font-black text-[10px] tracking-wider">
                      EVENT
                    </span>
                    <span className="text-[#7c5cfc] font-medium text-xs tracking-tight">
                      LWS
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 pl-2">
                      ALL-ACCESS
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-black tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    VERIFIED
                  </span>
                </div>

                <div className="py-5 space-y-3">
                  <h4 className="text-base font-black uppercase text-white leading-tight">
                    Event LWS Developer Summit 2026
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>📅 Nov 15-22, 2026</span>
                    <span>•</span>
                    <span>📍 Dhaka Arena</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-dashed border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
                      Ticket Holder
                    </span>
                    <span className="text-xs font-bold text-white">
                      General Developer Pass
                    </span>
                  </div>
                  <div className="w-12 h-12 bg-white rounded-xl p-1.5 flex items-center justify-center">
                    <svg
                      className="w-full h-full text-black"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14-2h4v4h-4v-4zm-4 4h4v4h-4v-4zm4 0h2v2h-2v-2zm-6-4h2v2h-2v-2zm2 2h2v2h-2v-2z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organizer Profile Modal */}
      <OrganizerModal
        organizer={selectedOrganizer}
        isOpen={Boolean(selectedOrganizer)}
        onClose={handleCloseOrganizer}
      />
    </div>
  );
}
