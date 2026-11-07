import SpeakerCard from "./SpeakerCard";

const DEFAULT_SPEAKERS = [
  {
    name: "SUMIT SAHA",
    role: "Founder of Learn with Sumit",
    photo_url: "/assets/images/sumit-saha.jpg",
  },
  {
    name: "TAPASH ADHIKARY",
    role: "Founder of tapaScript",
    photo_url: "/assets/images/tapash-adhikary.jpg",
  },
  {
    name: "SAAD HASAN",
    role: "Full Stack Developer",
    photo_url: "/assets/images/saad-hasan.jpg",
  },
];

export default function SpeakerRoster({ speakers }) {
  const displaySpeakers =
    speakers && speakers.length > 0 ? speakers : DEFAULT_SPEAKERS;

  const speaker1 = displaySpeakers[0] || DEFAULT_SPEAKERS[0];
  const speaker2 = displaySpeakers[1] || DEFAULT_SPEAKERS[1];
  const speaker3 = displaySpeakers[2] || DEFAULT_SPEAKERS[2];

  return (
    <section className="py-10 border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {/* Left Block (Cols 1 & 2): Heading top + Speaker 1 & 2 Cards bottom */}
        <div className="lg:col-span-2 flex flex-col justify-between">
          <div className="mb-6 lg:mb-8">
            <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              OUR{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#d4f831]">
                SPEAKERS
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-lg font-normal leading-relaxed">
              Our platform is designed to make it easy for you to find and book
              <br className="hidden sm:inline" /> events that match your
              interests and preferences.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mt-auto">
            <SpeakerCard speaker={speaker1} />
            <SpeakerCard speaker={speaker2} />
          </div>
        </div>

        {/* Right Block (Col 3): Speaker 3 top + Navigation Buttons bottom */}
        <div className="lg:col-span-1 flex flex-col justify-between">
          <SpeakerCard speaker={speaker3} />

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
  );
}

