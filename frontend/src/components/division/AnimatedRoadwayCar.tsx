import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaCar,
  FaGraduationCap,
  FaIdCard,
  FaLaptopCode,
  FaAward,
  FaChevronLeft,
  FaChevronRight,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaCheckCircle,
} from 'react-icons/fa';

interface StageInfo {
  id: number;
  stepNumber: string;
  badge: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  duration: string;
  competencies: string[];
  keyHighlight: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STAGES: StageInfo[] = [
  {
    id: 1,
    stepNumber: '01',
    badge: 'Stage 1',
    title: 'Registration & Permit',
    shortDesc: 'Digital enrollment, campus selection, and DVLA learner permit processing.',
    detailedDesc:
      'Begin your journey through our seamless digital admissions portal. Complete your profile, select your preferred campus (Accra, Kumasi, Takoradi / Cape Coast, or Nkawkaw), and initiate your DVLA learner permit processing and documentation.',
    duration: 'Day 1',
    competencies: [
      'Official student profile registration & DVLA documentation',
      'Learner permit documentation and biometric clearance prep',
      'Flexible timetable and practical slot allocation',
    ],
    keyHighlight: 'Accra • Kumasi • Takoradi / Cape Coast • Nkawkaw',
    icon: FaIdCard,
  },
  {
    id: 2,
    stepNumber: '02',
    badge: 'Stage 2',
    title: 'Theory & Highway Code',
    shortDesc: 'Ghana Highway Code regulations, traffic priority, signs, and defensive roadcraft.',
    detailedDesc:
      'Build an unshakable foundation in Ghana road traffic regulations. Attend interactive theory lectures covering road sign taxonomy, hazard anticipation, roundabout right-of-way rules, and defensive driving techniques under seasoned DVLA-certified instructors.',
    duration: 'Weeks 1 – 2',
    competencies: [
      'Full Ghana Highway Code & traffic law grounding',
      'Interactive lectures with real-world road scenario drills',
      'Defensive driving principles for adverse weather and night roadcraft',
    ],
    keyHighlight: 'Flexible morning, evening, or weekend theory options',
    icon: FaLaptopCode,
  },
  {
    id: 3,
    stepNumber: '03',
    badge: 'Stage 3',
    title: 'Practical Wheel Training',
    shortDesc: 'One-on-one road maneuvering, hill starts, roundabout navigation, and highway merging.',
    detailedDesc:
      'Step behind the steering wheel in our modern certified training fleet. Under patient, one-on-one professional guidance, you will master pedal control, precise steering, parallel parking, three-point turns, hill starts, and busy highway traffic merging.',
    duration: 'Weeks 2 – 4',
    competencies: [
      'One-on-one instruction tailored to your learning pace',
      'Modern certified training vehicles (Both Manual & Automatic available)',
      'Complex intersection navigation, reversing & parking precision',
    ],
    keyHighlight: 'Certified modern fleet (Manual & Automatic)',
    icon: FaCar,
  },
  {
    id: 4,
    stepNumber: '04',
    badge: 'Stage 4',
    title: 'Internal Mock Road Exam',
    shortDesc: 'Computerized theory mock tests and pre-licensing practical assessment.',
    detailedDesc:
      'Eliminate exam anxiety with rigorous mock assessments. You will take simulated computerized theory exams replicating the official DVLA test format and complete an internal evaluation to ensure 100% readiness and road confidence.',
    duration: 'Weeks 4 – 5',
    competencies: [
      'Computerized question bank simulations with instant score audits',
      'Strict pre-test vehicle inspection and road maneuver assessment',
      'Constructive instructor feedback to polish any remaining weaknesses',
    ],
    keyHighlight: 'Proven first-attempt pass readiness standard',
    icon: FaGraduationCap,
  },
  {
    id: 5,
    stepNumber: '05',
    badge: 'Stage 5',
    title: 'Official DVLA Road Test',
    shortDesc: 'Official DVLA CBT theory exam & practical road test with testing officer escort.',
    detailedDesc:
      'Take your official DVLA computerized theory exam and in-traffic driving evaluation in the very Rehotech vehicle you trained with, accompanied by our coordinator for maximum confidence and guidance.',
    duration: 'Week 5',
    competencies: [
      'Official DVLA CBT computerized theory examination facilitation',
      'In-traffic practical driving test with testing officer',
      'Dedicated Rehotech training vehicle escort to the DVLA center',
    ],
    keyHighlight: 'Vehicle escort to DVLA Testing Center',
    icon: FaCheckCircle,
  },
  {
    id: 6,
    stepNumber: '06',
    badge: 'Stage 6',
    title: 'Official DVLA License Issued',
    shortDesc: 'Biometric driver license issuance and Rehotech Certificate of Competence.',
    detailedDesc:
      'Upon successfully passing your DVLA road test, your official biometric Class B Driver’s License and Rehotech Certificate of Competence are issued and delivered.',
    duration: 'Graduation',
    competencies: [
      'Biometric clearance and legitimate Class B driver licensing',
      'Rehotech Driving School official Certificate of Competence',
      'Safe driver graduation credentials and lifelong refresher support',
    ],
    keyHighlight: 'Full DVLA (Ghana) Class B Certification',
    icon: FaAward,
  },
];

export const AnimatedRoadwayCar: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<number>(3);

  const activeStage = STAGES.find((s) => s.id === activeStageId) || STAGES[2];
  const activeIndex = STAGES.findIndex((s) => s.id === activeStageId);

  const handlePrev = () => {
    const prevIndex = activeIndex > 0 ? activeIndex - 1 : STAGES.length - 1;
    setActiveStageId(STAGES[prevIndex].id);
  };

  const handleNext = () => {
    const nextIndex = activeIndex < STAGES.length - 1 ? activeIndex + 1 : 0;
    setActiveStageId(STAGES[nextIndex].id);
  };

  const IconComponent = activeStage.icon;

  return (
    <section className="py-16 bg-slate-50 border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded">
            Structured Training Pathway
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 mt-3 mb-3 tracking-tight">
            From Your First Drive to Official DVLA Driver’s License
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            A clear, 6-stage progression designed for road safety, confident vehicle handling, and seamless DVLA certification.
          </p>
        </div>

        {/* ── INTERACTIVE 6-STAGE STEPPER TRACK ──────────────────────── */}
        <div className="relative mb-8">
          {/* Background Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gray-200 z-0">
            <div
              className="h-full bg-blue-700 transition-all duration-300"
              style={{
                width: `${(activeIndex / (STAGES.length - 1)) * 100}%`,
              }}
            />
          </div>

          {/* Stepper Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 relative z-10">
            {STAGES.map((stage) => {
              const isSelected = stage.id === activeStageId;
              const isCompleted = stage.id < activeStageId;
              const StageIcon = stage.icon;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`p-4 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between cursor-pointer group ${
                    isSelected
                      ? 'bg-white border-blue-700 ring-2 ring-blue-700/15 shadow-md -translate-y-0.5'
                      : isCompleted
                      ? 'bg-white/80 border-gray-200 hover:border-gray-300 hover:bg-white'
                      : 'bg-white/60 border-gray-200 hover:border-gray-300 hover:bg-white'
                  }`}
                >
                  <div>
                    {/* Top Row: Icon & Step Number */}
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm transition-colors ${
                          isSelected
                            ? 'bg-blue-700 text-white shadow-sm'
                            : isCompleted
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-gray-100 text-gray-500 group-hover:text-gray-700'
                        }`}
                      >
                        <StageIcon />
                      </div>
                      <span
                        className={`text-xs font-mono font-bold ${
                          isSelected ? 'text-blue-700' : 'text-gray-400'
                        }`}
                      >
                        {stage.stepNumber}
                      </span>
                    </div>

                    {/* Stage Title */}
                    <h3
                      className={`text-sm font-bold leading-tight mb-1 ${
                        isSelected
                          ? 'text-gray-900'
                          : 'text-gray-700 group-hover:text-gray-900'
                      }`}
                    >
                      {stage.title}
                    </h3>
                  </div>

                  {/* Duration Tag */}
                  <div className="pt-2 mt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
                    <span className="text-gray-500 font-medium">{stage.duration}</span>
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-700" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── ACTIVE STAGE DETAILED OVERVIEW PANEL ────────────────────── */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Stage Details & Curriculum Competencies */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-2.5 py-1 rounded">
                  {activeStage.badge} of 05
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  Timeline: <strong>{activeStage.duration}</strong>
                </span>
                <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                  {activeStage.keyHighlight}
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  {activeStage.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {activeStage.detailedDesc}
                </p>
              </div>

              {/* Core Competencies Checklist */}
              <div className="space-y-2.5 pt-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Key Stage Outcomes:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {activeStage.competencies.map((comp, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-gray-700 font-medium bg-slate-50 border border-gray-100 rounded-lg p-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Actions & Accreditations */}
            <div className="lg:col-span-4 lg:border-l lg:border-gray-100 lg:pl-8 space-y-5">
              <div className="bg-slate-50 border border-gray-200 rounded-xl p-4 space-y-3 text-xs">
                <div className="flex items-center gap-2 text-gray-800 font-bold">
                  <FaShieldAlt className="text-blue-700 text-sm" />
                  <span>Accreditation & Standards</span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Conducted in accordance with official DVLA (Ghana) testing directives and National Road Safety Authority guidelines.
                </p>
                <div className="flex items-center gap-1.5 text-gray-500 text-[11px] font-medium pt-1 border-t border-gray-200">
                  <FaMapMarkerAlt className="text-red-500" />
                  <span>Accra • Kumasi • Cape Coast / Takoradi • Nkawkaw</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-2.5">
                <Link
                  to="/driving-school/register"
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm py-3 px-5 rounded-lg transition shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Register Online Now</span>
                  <FaArrowRight className="text-xs" />
                </Link>

                <Link
                  to="/driving-school/packages"
                  className="w-full bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 font-semibold text-xs py-2.5 px-4 rounded-lg transition flex items-center justify-center"
                >
                  Compare Tuition Packages
                </Link>
              </div>

              {/* Stepper Navigation Controls */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex items-center gap-1.5 text-gray-500 hover:text-blue-700 font-medium py-1 px-2 rounded transition cursor-pointer"
                >
                  <FaChevronLeft className="text-[10px]" />
                  <span>Previous</span>
                </button>
                <span className="text-gray-400 font-mono text-[11px]">
                  {activeIndex + 1} / {STAGES.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-1.5 text-gray-500 hover:text-blue-700 font-medium py-1 px-2 rounded transition cursor-pointer"
                >
                  <span>Next</span>
                  <FaChevronRight className="text-[10px]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
