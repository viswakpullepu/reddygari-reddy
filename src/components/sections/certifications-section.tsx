"use client";

import React, { useEffect, useRef, useState } from "react";
import SectionWrapper from "../ui/section-wrapper";
import { Award, ShieldCheck, Cloud, Cpu, Code2, Globe, Search, X, ZoomIn, Play, Pause } from "lucide-react";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  category: "Security" | "Cloud" | "AI & ML" | "Software" | "Business";
  image: string;
  date?: string;
  serial?: string;
}

const ALL_CERTIFICATES: Certificate[] = [
  // Cybersecurity (6)
  {
    id: 1,
    title: "CyberSecurity Asset Management (CSAM)",
    issuer: "Qualys Certified Specialist",
    category: "Security",
    image: "/assets/certificates/cert_p2_X50.jpg",
    date: "Oct 2026",
    serial: "CERTIFIED SPECIALIST // QUALYS CLOUD PLATFORM",
  },
  {
    id: 2,
    title: "Vulnerability Management Detection and Response (VMDR)",
    issuer: "Qualys Certified Specialist",
    category: "Security",
    image: "/assets/certificates/cert_p3_X69.jpg",
    date: "Oct 2026",
    serial: "VMDR EXAM VERIFIED // QUALYS SPECIALIST",
  },
  {
    id: 3,
    title: "Vulnerability Management Foundations",
    issuer: "Qualys",
    category: "Security",
    image: "/assets/certificates/cert_p4_X86.jpg",
    date: "Oct 2026",
    serial: "FOUNDATIONS // ADVANCED AUDITING",
  },
  {
    id: 4,
    title: "API Security Fundamentals 2025",
    issuer: "APIsec University",
    category: "Security",
    image: "/assets/certificates/cert_p4_X85.jpg",
    date: "Oct 2026",
    serial: "CREDLY BADGE: 9824da78-e924-42c6-b0c4-1cce97021ae3",
  },
  {
    id: 5,
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    category: "Security",
    image: "/assets/certificates/cert_p7_X146.jpg",
    date: "2025",
    serial: "CISCO NETACAD VERIFIED",
  },
  {
    id: 6,
    title: "Palo Alto Networks Cybersecurity Foundation",
    issuer: "Palo Alto Networks (Coursera)",
    category: "Security",
    image: "/assets/certificates/paloalto_cybersec.png",
    date: "2025",
    serial: "COURSERA VERIFIED // PALO ALTO",
  },

  // Cloud & Infrastructure (7)
  {
    id: 7,
    title: "AWS Technical Essentials",
    issuer: "AWS Training & Certification",
    category: "Cloud",
    image: "/assets/certificates/cert_p24_X433.jpg",
    date: "Oct 2024",
    serial: "AWS TECHNICAL ESSENTIALS // CERTIFIED",
  },
  {
    id: 8,
    title: "Cloud Security Essentials for Executives",
    issuer: "AWS Training & Certification",
    category: "Cloud",
    image: "/assets/certificates/cert_p24_X432.jpg",
    date: "Oct 2024",
    serial: "AWS EXECUTIVE CLOUD SECURITY",
  },
  {
    id: 9,
    title: "AWS Flash: Chalk Talks — Amazon Bedrock",
    issuer: "AWS Training & Certification",
    category: "Cloud",
    image: "/assets/certificates/cert_p22_X403.jpg",
    date: "Oct 2024",
    serial: "AWS FLASH // AMAZON BEDROCK GENAI",
  },
  {
    id: 10,
    title: "Sustainability Strategies with Generative AI",
    issuer: "AWS Training & Certification",
    category: "Cloud",
    image: "/assets/certificates/cert_p23_X418.jpg",
    date: "Oct 2024",
    serial: "AWS SUSTAINABILITY + GENAI",
  },
  {
    id: 11,
    title: "Exploring Artificial Intelligence Use Cases and Technologies",
    issuer: "AWS Training & Certification",
    category: "Cloud",
    image: "/assets/certificates/cert_p21_X386.jpg",
    date: "Oct 2024",
    serial: "AWS AI ARCHITECTURE & USE CASES",
  },
  {
    id: 12,
    title: "AWS Skill Builder Learner Guide",
    issuer: "AWS Training & Certification",
    category: "Cloud",
    image: "/assets/certificates/cert_p23_X419.jpg",
    date: "Oct 2024",
    serial: "AWS SKILL BUILDER VERIFIED",
  },
  {
    id: 13,
    title: "Introduction to Generative AI",
    issuer: "Google Cloud Skills Boost",
    category: "Cloud",
    image: "/assets/certificates/cert_p25_X449.jpg",
    date: "2024",
    serial: "GOOGLE CLOUD COMPLETION BADGE",
  },

  // AI & ML (8)
  {
    id: 14,
    title: "Getting Started with AI on Jetson Nano",
    issuer: "NVIDIA Deep Learning Institute",
    category: "AI & ML",
    image: "/assets/certificates/award1.png",
    date: "2024",
    serial: "NVIDIA DLI VERIFIED CREDENTIAL",
  },
  {
    id: 15,
    title: "Introduction to AI Concepts",
    issuer: "Microsoft Learn",
    category: "AI & ML",
    image: "/assets/certificates/award2.png",
    date: "2024",
    serial: "MICROSOFT LEARN BADGE",
  },
  {
    id: 16,
    title: "Introduction to Prompt Engineering for Generative AI",
    issuer: "LinkedIn Learning",
    category: "AI & ML",
    image: "/assets/certificates/cert_p18_X331.jpg",
    date: "Oct 2024",
    serial: "LINKEDIN LEARNING // RONNIE SHEER",
  },
  {
    id: 17,
    title: "What Is Generative AI?",
    issuer: "LinkedIn Learning",
    category: "AI & ML",
    image: "/assets/certificates/cert_p19_X347.jpg",
    date: "Oct 2024",
    serial: "CERT HASH: 08e5991c06963146d07d41fdb901151b8c",
  },
  {
    id: 18,
    title: "Basics of Machine Learning Algorithms",
    issuer: "UniAthena & Cambridge Intl Qualifications (UK)",
    category: "AI & ML",
    image: "/assets/certificates/cert_p20_X366.jpg",
    date: "Oct 2024",
    serial: "CAMBRIDGE INTL QUALIFICATIONS (UK)",
  },
  {
    id: 19,
    title: "Basics of Data Science",
    issuer: "UniAthena",
    category: "AI & ML",
    image: "/assets/certificates/cert_p21_X385.jpg",
    date: "Oct 2024",
    serial: "UNIATHENA DATA SCIENCE CERTIFICATE",
  },
  {
    id: 20,
    title: "Master ChatGPT",
    issuer: "UniAthena",
    category: "AI & ML",
    image: "/assets/certificates/cert_p20_X367.jpg",
    date: "Oct 2024",
    serial: "UNIATHENA ACADEMIC DIRECTOR CERTIFIED",
  },
  {
    id: 21,
    title: "Critical Thinking in the AI Era",
    issuer: "HP LIFE Foundation",
    category: "AI & ML",
    image: "/assets/certificates/cert_p1_X16.jpg",
    date: "Oct 2026",
    serial: "HP FOUNDATION // MICHELE MALEIKI",
  },

  // Software & Bootcamps (6)
  {
    id: 22,
    title: "Data Structures & Algorithms (DSA) with Java Bootcamp",
    issuer: "LetsUpgrade",
    category: "Software",
    image: "/assets/certificates/cert_p12_X238.jpg",
    date: "Jun 2025",
    serial: "CERT NO: LUEDSAMAY1251725",
  },
  {
    id: 23,
    title: "C++ Programming Bootcamp",
    issuer: "LetsUpgrade",
    category: "Software",
    image: "/assets/certificates/cert_p16_X302.jpg",
    date: "Apr 2025",
    serial: "CERT NO: LUECPPMAR125728",
  },
  {
    id: 24,
    title: "HTML & CSS Bootcamp",
    issuer: "LetsUpgrade",
    category: "Software",
    image: "/assets/certificates/cert_p15_X287.jpg",
    date: "Apr 2025",
    serial: "CERT NO: LUEHTMLMAR1252086",
  },
  {
    id: 25,
    title: "MongoDB Database Bootcamp",
    issuer: "LetsUpgrade",
    category: "Software",
    image: "/assets/certificates/cert_p13_X258.jpg",
    date: "Jun 2025",
    serial: "CERT NO: LUEMDBMAY1251045",
  },
  {
    id: 26,
    title: "Microsoft Excel Bootcamp",
    issuer: "LetsUpgrade",
    category: "Software",
    image: "/assets/certificates/cert_p14_X272.jpg",
    date: "Apr 2025",
    serial: "CERT NO: LUEEXLFEB1252631",
  },
  {
    id: 27,
    title: "Social Media Marketing Bootcamp",
    issuer: "LetsUpgrade",
    category: "Software",
    image: "/assets/certificates/cert_p14_X273.jpg",
    date: "Jun 2025",
    serial: "CERT NO: LUESMMAPR125747",
  },

  // Business & Congress (7)
  {
    id: 28,
    title: "Get Started with Google AdMob",
    issuer: "Google & United Latino Students Association",
    category: "Business",
    image: "/assets/certificates/cert_p16_X303.png",
    date: "Mar 2025",
    serial: "CERT ID: 57183137767557",
  },
  {
    id: 29,
    title: "Drive Advertising Revenue with Google Ad Manager",
    issuer: "Google & United Latino Students Association",
    category: "Business",
    image: "/assets/certificates/cert_p17_X314.png",
    date: "Mar 2025",
    serial: "CERT ID: 57183137611821",
  },
  {
    id: 30,
    title: "Google Ads for Beginners",
    issuer: "Coursera",
    category: "Business",
    image: "/assets/certificates/google_ads_beginner.png",
    date: "2025",
    serial: "COURSERA VERIFIED // GOOGLE ADS",
  },
  {
    id: 31,
    title: "Getting Started with Microsoft Excel",
    issuer: "Coursera",
    category: "Business",
    image: "/assets/certificates/excel_started.png",
    date: "2025",
    serial: "COURSERA VERIFIED // MICROSOFT EXCEL",
  },
  {
    id: 32,
    title: "Introduction to Cybersecurity Awareness",
    issuer: "HP LIFE Foundation",
    category: "Business",
    image: "/assets/certificates/cert_p2_X49.jpg",
    date: "Oct 2026",
    serial: "SERIAL: d4335644-1b7f-41f8-afdd-ddcb5fa62112",
  },
  {
    id: 33,
    title: "IEEE Student Section Congress (SSC 2025)",
    issuer: "IEEE Hyderabad Section",
    category: "Business",
    image: "/assets/certificates/cert_p10_X203.jpg",
    date: "Dec 2025",
    serial: "IEEE CVR STUDENT BRANCH CONGRESS",
  },
  {
    id: 34,
    title: "Common Internship Test (CIT)",
    issuer: "Internship Studio",
    category: "Business",
    image: "/assets/certificates/cert_p18_X330.jpg",
    date: "Nov 2024",
    serial: "CERT NUMBER: CIT-P-1183378",
  },
];

export default function CertificationsSection() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "150px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  const categories = ["All", "Security", "Cloud", "AI & ML", "Software", "Business"];

  const filtered = ALL_CERTIFICATES.filter((cert) => {
    const matchesTab = activeTab === "All" || cert.category === activeTab;
    const matchesSearch =
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Split into two distinct rows for side-by-side scrolling
  const mid = Math.ceil(filtered.length / 2);
  const row1 = filtered.slice(0, mid);
  const row2 = filtered.slice(mid);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "Security":
        return <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />;
      case "Cloud":
        return <Cloud className="w-3.5 h-3.5 text-zinc-700" />;
      case "AI & ML":
        return <Cpu className="w-3.5 h-3.5 text-zinc-800" />;
      case "Software":
        return <Code2 className="w-3.5 h-3.5 text-amber-800" />;
      default:
        return <Globe className="w-3.5 h-3.5 text-zinc-600" />;
    }
  };

  const renderCard = (cert: Certificate) => (
    <div
      key={cert.id}
      onClick={() => setSelectedCert(cert)}
      className="group relative w-[310px] sm:w-[350px] shrink-0 bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-400 hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer select-none"
    >
      {/* Authentic Certificate Image Thumbnail */}
      <div className="relative w-full aspect-[16/10] bg-zinc-100 overflow-hidden border-b border-zinc-100">
        <img
          src={cert.image}
          alt={cert.title}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-2.5">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-white/95 rounded-md text-[10px] font-mono font-medium text-zinc-800 shadow-sm">
            <ZoomIn className="w-3 h-3 text-amber-700" />
            Inspect
          </span>
        </div>

        {/* Badge Overlay */}
        <div className="absolute top-2.5 left-2.5">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/95 text-zinc-800 border border-zinc-200 shadow-sm">
            {getCategoryIcon(cert.category)}
            {cert.category}
          </span>
        </div>

        <div className="absolute top-2.5 right-2.5">
          <span className="text-[10px] font-mono text-zinc-500 bg-white/95 px-1.5 py-0.5 rounded border border-zinc-200 shadow-sm">
            #{cert.id.toString().padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Certificate Meta Details */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h4 className="text-sm font-bold text-zinc-900 font-sans line-clamp-2 mb-1 group-hover:text-amber-800 transition-colors">
            {cert.title}
          </h4>
          <p className="text-xs text-zinc-500 font-sans line-clamp-1 mb-3">
            {cert.issuer}
          </p>
        </div>

        <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between text-[11px] font-mono">
          <span className="text-zinc-400">
            {cert.date ?? "Verified"}
          </span>
          <span className="text-amber-800 font-medium flex items-center gap-1">
            Authentic Doc
            <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <SectionWrapper id="certifications" className="relative py-20 z-[2] overflow-hidden">
      <div className="w-full">
        {/* Header */}
        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide uppercase bg-amber-50 text-amber-900 border border-amber-200/80 mb-3">
            <Award className="w-3.5 h-3.5 text-amber-700" />
            Verified Credentials
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 font-sans">
            The Certifications Vault
          </h2>
          <p className="mt-3 text-zinc-600 max-w-xl text-sm md:text-base font-sans">
            All <span className="font-semibold text-zinc-900">34 verified professional certifications</span> streaming in two continuous side-by-side rows. Hover any card to pause and inspect.
          </p>
        </div>

        {/* Filter Controls, Search & Play/Pause Button */}
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeTab === cat
                    ? "bg-zinc-900 text-white font-medium"
                    : "bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50"
                }`}
              >
                {cat} {cat === "All" ? `(${ALL_CERTIFICATES.length})` : ""}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-56">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search certs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-xs font-mono bg-white border border-zinc-200 rounded-lg focus:outline-none focus:border-amber-600 text-zinc-900 placeholder-zinc-400 shadow-sm"
              />
            </div>

            <button
              onClick={() => setIsPaused(!isPaused)}
              className="px-3 py-1.5 text-xs font-mono bg-white border border-zinc-200 hover:bg-zinc-50 text-zinc-700 rounded-lg shadow-sm flex items-center gap-1.5 shrink-0"
              title={isPaused ? "Resume Autoplay" : "Pause Autoplay"}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 text-amber-700" /> : <Pause className="w-3.5 h-3.5 text-zinc-500" />}
              <span>{isPaused ? "PLAY" : "PAUSE"}</span>
            </button>
          </div>
        </div>

        {/* Dual-Row Continuous Side-by-Side Horizontal Scroll Container */}
        <div
          ref={marqueeRef}
          className={`marquee-container relative w-full overflow-hidden flex flex-col gap-5 ${isPaused || !isInView || selectedCert ? "is-paused" : ""}`}
        >
          {/* Subtle Left & Right Edge Vignette Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#FBFBFA] via-[#FBFBFA]/80 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#FBFBFA] via-[#FBFBFA]/80 to-transparent z-10" />

          {/* Row 1: Leftward Infinite Stream */}
          <div className="overflow-hidden w-full flex">
            <div className="marquee-track-1">
              {row1.concat(row1).map((cert, idx) => (
                <div key={`row1-${cert.id}-${idx}`}>
                  {renderCard(cert)}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Rightward / Alternating Stream */}
          <div className="overflow-hidden w-full flex">
            <div className="marquee-track-2">
              {row2.concat(row2).map((cert, idx) => (
                <div key={`row2-${cert.id}-${idx}`}>
                  {renderCard(cert)}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Interaction Hint */}
        <div className="text-center mt-6 text-xs font-mono text-zinc-400">
          HOVER OVER ANY CARD TO PAUSE // CLICK TO INSPECT ORIGINAL DOCUMENT
        </div>
      </div>

      {/* Lightbox Modal for High-Resolution Document Inspection */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-zinc-200 shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-zinc-100 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 font-semibold">
                    CERTIFICATE #{selectedCert.id.toString().padStart(2, "0")}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    {selectedCert.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 font-sans">
                  {selectedCert.title}
                </h3>
                <p className="text-xs font-mono text-zinc-500 mt-0.5">
                  Issued by: {selectedCert.issuer}
                </p>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="p-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-100 text-zinc-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* High-Resolution Document Display */}
            <div className="relative rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50 flex items-center justify-center p-2 mb-4">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[55vh] w-auto object-contain rounded-lg shadow-sm"
              />
            </div>

            {/* Credential Telemetry Banner */}
            {selectedCert.serial && (
              <div className="p-3 bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <span className="text-zinc-500">CREDENTIAL ID:</span>
                <span className="font-semibold text-zinc-800 break-all">
                  {selectedCert.serial}
                </span>
                <span className="inline-flex items-center gap-1 text-amber-800 font-semibold shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  VERIFIED
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
