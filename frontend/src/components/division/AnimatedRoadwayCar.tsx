import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FaPlay,
  FaPause,
  FaCheckCircle,
  FaArrowRight,
  FaCar,
  FaGraduationCap,
  FaEye,
  FaLaptopCode,
  FaAward,
} from 'react-icons/fa';

interface StageInfo {
  id: number;
  badge: string;
  title: string;
  shortDesc: string;
  duration: string;
  highlight: string;
  icon: React.ReactNode;
  positionPercent: number; // 0 to 100 on the road track
}

const STAGES: StageInfo[] = [
  {
    id: 1,
    badge: 'Stage 1',
    title: 'Registration & Eye Test',
    shortDesc: 'Digital enrollment, campus selection, and certified DVLA visual screening.',
    duration: 'Day 1',
    highlight: 'Accra • Kumasi • Takoradi / Cape Coast • Nkawkaw',
    icon: <FaEye className="text-blue-500" />,
    positionPercent: 12,
  },
  {
    id: 2,
    badge: 'Stage 2',
    title: 'Theory ( Zoom / In person )',
    shortDesc: 'Ghana Highway Code regulations, traffic signs, hazard perception, and defensive rules.',
    duration: 'Week 1 – 2',
    highlight: 'Flexible live interactive theory lectures',
    icon: <FaLaptopCode className="text-indigo-500" />,
    positionPercent: 32,
  },
  {
    id: 3,
    badge: 'Stage 3',
    title: 'Practical In-Car Training',
    shortDesc: 'One-on-one road maneuvering, hill starts, roundabout navigation, and highway corridor merging.',
    duration: 'Week 2 – 4',
    highlight: 'Certified modern fleet (Both Manual & Automatic)',
    icon: <FaCar className="text-emerald-500" />,
    positionPercent: 54,
  },
  {
    id: 4,
    badge: 'Stage 4',
    title: 'Mock DVLA Road Exam',
    shortDesc: 'Computerized theory mock testing and internal evaluation to guarantee first-time success.',
    duration: 'Week 4 – 5',
    highlight: '98% first-attempt competency standard',
    icon: <FaGraduationCap className="text-amber-500" />,
    positionPercent: 74,
  },
  {
    id: 5,
    badge: 'Stage 5',
    title: 'DVLA License Issued',
    shortDesc: 'Official DVLA testing escort in Rehotech vehicle and biometric driver license issuance.',
    duration: 'Graduation',
    highlight: 'Full Class B Driver Certification',
    icon: <FaAward className="text-yellow-400" />,
    positionPercent: 92,
  },
];

export const AnimatedRoadwayCar: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<number>(3);
  const [isAutoCruising, setIsAutoCruising] = useState<boolean>(true);
  const [cruiseX, setCruiseX] = useState<number>(54); // percent
  const animationFrameRef = useRef<number | null>(null);

  // Auto-cruising progression when enabled
  useEffect(() => {
    if (!isAutoCruising) return;

    let forward = true;
    const interval = setInterval(() => {
      setCruiseX((prev) => {
        let next = forward ? prev + 0.35 : prev - 0.35;
        if (next >= 92) {
          forward = false;
        } else if (next <= 12) {
          forward = true;
        }

        // Snap active stage to closest milestone
        const closest = STAGES.reduce((prevStage, currStage) =>
          Math.abs(currStage.positionPercent - next) < Math.abs(prevStage.positionPercent - next)
            ? currStage
            : prevStage
        );
        setActiveStageId(closest.id);

        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isAutoCruising]);

  const handleSelectStage = (stage: StageInfo) => {
    setIsAutoCruising(false);
    setActiveStageId(stage.id);
    setCruiseX(stage.positionPercent);
  };

  const activeStage = STAGES.find((s) => s.id === activeStageId) || STAGES[2];

  return (
    <section className="py-12 bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white relative overflow-hidden border-t border-b border-gray-800 shadow-inner">
      {/* Background glow accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-900/60 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
              Interactive Learner Roadmap
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              From Your First Drive to Official DVLA Driver’s License
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm max-w-xl mt-1 leading-relaxed">
              Track the full journey of a Rehotech student. Click any milestone to direct the training car or let it cruise along the Ghanaian highway curriculum.
            </p>
          </div>

          {/* Interactive Controls */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsAutoCruising(!isAutoCruising)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                isAutoCruising
                  ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-900/30'
                  : 'bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700'
              }`}
            >
              {isAutoCruising ? (
                <>
                  <FaPause className="text-[10px]" /> Pause Road Cruise
                </>
              ) : (
                <>
                  <FaPlay className="text-[10px]" /> Resume Road Cruise
                </>
              )}
            </button>
            <Link
              to="/driving-school/register"
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-1.5 rounded-full transition shadow flex items-center gap-1.5"
            >
              <span>Enroll Now</span>
              <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
        </div>

        {/* ── THE ANIMATED ROADWAY TRACK ───────────────────────────────── */}
        <div className="relative rounded-2xl bg-gray-950 p-4 sm:p-6 border border-gray-800 shadow-2xl overflow-hidden">
          {/* Milestone Markers Header Strip */}
          <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-4 text-center relative z-20">
            {STAGES.map((stage) => {
              const isSelected = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  onClick={() => handleSelectStage(stage)}
                  className={`p-2 rounded-xl transition-all duration-300 flex flex-col items-center group pro-subtle-lift ${
                    isSelected
                      ? 'bg-blue-950/80 border border-blue-500/60 shadow-lg shadow-blue-950/50 scale-105'
                      : 'bg-gray-900/60 border border-gray-800/80 hover:bg-gray-800/80 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div
                    className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm mb-1.5 transition-transform duration-300 ${
                      isSelected
                        ? 'bg-blue-600 text-white ring-2 ring-blue-400 ring-offset-2 ring-offset-gray-950 scale-110'
                        : 'bg-gray-800 text-gray-400 group-hover:scale-105'
                    }`}
                  >
                    {stage.icon}
                  </div>
                  <span
                    className={`text-[10px] sm:text-xs font-bold block leading-tight ${
                      isSelected ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'
                    }`}
                  >
                    {stage.title}
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-gray-500 hidden sm:block mt-0.5">
                    {stage.duration}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Road Surface Container */}
          <div className="relative h-28 sm:h-36 rounded-xl bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 border-y-4 border-yellow-500/80 overflow-hidden shadow-inner flex items-center">
            {/* Road Asphalt Texture and Animated Moving Dashed Lines */}
            <div
              className="absolute inset-x-0 h-1 sm:h-1.5 top-1/2 -translate-y-1/2 z-0 animate-road-scroll"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to right, #f8fafc 0, #f8fafc 35px, transparent 35px, transparent 70px)',
                backgroundSize: '80px 100%',
              }}
            />

            {/* Roadside distance / kilometer posts */}
            <div className="absolute inset-x-0 top-1.5 flex justify-between px-6 text-[9px] font-mono text-gray-600 z-0 select-none">
              <span>KM 0.0 • ACCRA / KUMASI CAMPUS</span>
              <span className="hidden sm:inline">KM 25.0 • HIGHWAY REGULATION</span>
              <span>KM 50.0 • PRACTICAL WHEEL</span>
              <span className="hidden sm:inline">KM 75.0 • MOCK TESTING</span>
              <span>KM 100.0 • DVLA CERTIFIED</span>
            </div>

            {/* Stage Milestone Pins along the road track */}
            <div className="absolute inset-x-0 bottom-2 flex justify-between px-4 z-0 pointer-events-none">
              {STAGES.map((s) => (
                <div
                  key={s.id}
                  className="flex flex-col items-center"
                  style={{ position: 'absolute', left: `${s.positionPercent}%`, transform: 'translateX(-50%)' }}
                >
                  <div
                    className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                      s.id === activeStageId
                        ? 'bg-blue-500 border-white ring-4 ring-blue-500/30 scale-125'
                        : 'bg-gray-700 border-gray-500'
                    }`}
                  />
                  <div className="w-0.5 h-3 bg-gray-700" />
                </div>
              ))}
            </div>

            {/* ── THE ANIMATED CAR ITSELF ─────────────────────────────── */}
            <div
              className="absolute top-1/2 -translate-y-1/2 z-20 transition-all duration-300 ease-out animate-car-suspension"
              style={{
                left: `${cruiseX}%`,
                transform: 'translate(-50%, -50%)',
                willChange: 'left',
              }}
            >
              {/* Headlight beam casting light forward */}
              <div
                className="absolute top-1/2 -translate-y-1/2 left-[120px] sm:left-[150px] w-40 sm:w-56 h-16 sm:h-24 pointer-events-none animate-headlight-glow"
                style={{
                  background:
                    'radial-gradient(ellipse at left, rgba(254, 240, 138, 0.45) 0%, rgba(254, 240, 138, 0.15) 45%, transparent 75%)',
                  clipPath: 'polygon(0% 40%, 100% 0%, 100% 100%, 0% 60%)',
                }}
              />

              {/* Exhaust Puffs trailing behind */}
              <div className="absolute -left-3 top-8 flex items-center gap-1 opacity-70 pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-gray-400/30 animate-ping" />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500/20 animate-pulse" />
              </div>

              {/* Vehicle SVG Rendering */}
              <div className="relative w-36 sm:w-44 select-none filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]">
                <svg viewBox="0 0 200 80" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Roof Driving School Sign */}
                  <rect x="80" y="4" width="46" height="14" rx="3" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1.5" />
                  <text x="84" y="14" fill="#dc2626" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
                    L
                  </text>
                  <text x="94" y="14" fill="#1e3a8a" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">
                    REHOTECH
                  </text>

                  {/* Car Body Shell */}
                  <path
                    d="M 15 50 
                       L 30 50 
                       C 35 38, 48 38, 53 50 
                       L 137 50 
                       C 142 38, 155 38, 160 50 
                       L 188 50 
                       C 194 50, 198 46, 196 40 
                       L 190 32 
                       C 186 28, 172 26, 155 24 
                       L 128 17 
                       C 122 15, 78 15, 68 18 
                       L 40 28 
                       C 24 33, 14 38, 10 44 
                       C 8 47, 10 50, 15 50 Z"
                    fill="#1d4ed8"
                  />

                  {/* Roof & Window Cabin */}
                  <path
                    d="M 45 28 
                       L 70 19 
                       L 125 18 
                       L 148 25 
                       L 142 32 
                       L 45 32 Z"
                    fill="#0f172a"
                    opacity="0.85"
                  />

                  {/* Windshields & Glass */}
                  <path d="M 47 28 L 68 20 L 68 31 L 47 31 Z" fill="#93c5fd" opacity="0.75" />
                  <path d="M 72 20 L 100 20 L 100 31 L 72 31 Z" fill="#bfdbfe" opacity="0.85" />
                  <path d="M 104 20 L 123 20 L 123 31 L 104 31 Z" fill="#bfdbfe" opacity="0.85" />
                  <path d="M 126 21 L 144 26 L 138 31 L 126 31 Z" fill="#93c5fd" opacity="0.75" />

                  {/* Driver Silhouette inside */}
                  <circle cx="85" cy="25" r="3.5" fill="#e2e8f0" />
                  <path d="M 81 31 C 81 29, 89 29, 89 31 Z" fill="#94a3b8" />
                  {/* Steering wheel */}
                  <line x1="88" y1="28" x2="92" y2="25" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

                  {/* Chrome Trim & Body Accent */}
                  <path d="M 20 42 L 185 40" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
                  <text x="68" y="44" fill="#ffffff" fontSize="5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.5">
                    REHOTECH DRIVING SCHOOL
                  </text>

                  {/* Headlights (Warm Yellow / White) */}
                  <path d="M 188 38 L 195 40 L 191 46 L 186 44 Z" fill="#fef08a" />
                  <circle cx="191" cy="41" r="2" fill="#ffffff" />

                  {/* Taillights (Vibrant Red) */}
                  <rect x="8" y="38" width="4" height="7" rx="1.5" fill="#ef4444" />

                  {/* Front Wheel Well & Spinning Wheel */}
                  <g className="animate-wheel-spin" style={{ transformOrigin: '148px 51px' }}>
                    <circle cx="148" cy="51" r="13" fill="#111827" />
                    <circle cx="148" cy="51" r="9" fill="#94a3b8" />
                    <circle cx="148" cy="51" r="4" fill="#475569" />
                    {/* Spokes */}
                    <line x1="148" y1="38" x2="148" y2="64" stroke="#e2e8f0" strokeWidth="1.5" />
                    <line x1="135" y1="51" x2="161" y2="51" stroke="#e2e8f0" strokeWidth="1.5" />
                    <line x1="139" y1="42" x2="157" y2="60" stroke="#e2e8f0" strokeWidth="1.5" />
                    <line x1="139" y1="60" x2="157" y2="42" stroke="#e2e8f0" strokeWidth="1.5" />
                  </g>

                  {/* Rear Wheel Well & Spinning Wheel */}
                  <g className="animate-wheel-spin" style={{ transformOrigin: '44px 51px' }}>
                    <circle cx="44" cy="51" r="13" fill="#111827" />
                    <circle cx="44" cy="51" r="9" fill="#94a3b8" />
                    <circle cx="44" cy="51" r="4" fill="#475569" />
                    {/* Spokes */}
                    <line x1="44" y1="38" x2="44" y2="64" stroke="#e2e8f0" strokeWidth="1.5" />
                    <line x1="31" y1="51" x2="57" y2="51" stroke="#e2e8f0" strokeWidth="1.5" />
                    <line x1="35" y1="42" x2="53" y2="60" stroke="#e2e8f0" strokeWidth="1.5" />
                    <line x1="35" y1="60" x2="53" y2="42" stroke="#e2e8f0" strokeWidth="1.5" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* ── ACTIVE MILESTONE DETAILS CARD ──────────────────────────── */}
          <div className="mt-4 bg-gray-900/90 border border-gray-800 rounded-xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pro-card-hover">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-700/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-lg shrink-0 mt-0.5">
                {activeStage.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider bg-blue-950/80 px-2 py-0.5 rounded border border-blue-800">
                    {activeStage.badge}
                  </span>
                  <span className="text-xs text-gray-400">• Estimated Timeline: {activeStage.duration}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {activeStage.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-2xl leading-relaxed">
                  {activeStage.shortDesc}
                </p>
                <div className="mt-2 text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <FaCheckCircle className="text-[11px]" />
                  <span>{activeStage.highlight}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
              <Link
                to="/driving-school/enrollment-guide"
                className="text-xs text-gray-400 hover:text-white underline underline-offset-4 transition"
              >
                Read Enrollment Steps
              </Link>
              <Link
                to="/driving-school/register"
                className="bg-blue-700 hover:bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-lg transition shadow flex items-center gap-1.5"
              >
                <span>Register for {activeStage.badge}</span>
                <FaArrowRight className="text-[10px]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
