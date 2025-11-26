import React, { useState, useEffect, useRef } from "react";
import {
  Moon,
  Sun,
  Type,
  Palette,
  Layers,
  Box,
  Layout,
  Activity,
  Check,
  Search,
  Bell,
  AlertCircle,
  Info,
  XCircle,
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  MousePointer2,
  Smartphone,
  Monitor,
  ChevronDown,
  Command,
  Hash,
  Maximize2,
} from "lucide-react";

/**
 * Design System Configuration Constants
 */

const COLORS = {
  primary: {
    25: "#f5f8ff",
    50: "#eff4ff",
    100: "#d1e0ff",
    200: "#b2ccff",
    300: "#84adff",
    400: "#528bff",
    500: "#2970ff",
    600: "#155eef", // Key Brand Color
    700: "#004eeb",
    800: "#0040c1",
    900: "#00359e",
  },
  gray: {
    25: "#fcfcfd",
    50: "#f9fafb",
    100: "#f2f4f7",
    200: "#eaecf0",
    300: "#d0d5dd",
    400: "#98a2b3",
    500: "#667085",
    600: "#344054",
    700: "#475467",
    800: "#1d2939",
    900: "#101828",
  },
  semantic: {
    success: { light: "#079455", bgLight: "#ecfdf3", dark: "#17b26a" },
    warning: { light: "#dc6803", bgLight: "#fffaeb", dark: "#f79009" },
    error: { light: "#d92d20", bgLight: "#fef3f2", dark: "#f97066" },
    info: { light: "#155aef", bgLight: "#eff4ff", dark: "#5289ff" },
  },
};

const SHADOWS = [
  { name: "xs", value: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)" },
  {
    name: "sm",
    value:
      "0px 1px 2px 0px rgba(16, 24, 40, 0.06), 0px 1px 3px 0px rgba(16, 24, 40, 0.10)",
  },
  {
    name: "md",
    value:
      "0px 2px 4px -2px rgba(16, 24, 40, 0.06), 0px 4px 8px -2px rgba(16, 24, 40, 0.10)",
  },
  {
    name: "lg",
    value:
      "0px 4px 6px -2px rgba(16, 24, 40, 0.03), 0px 12px 16px -4px rgba(16, 24, 40, 0.08)",
  },
  {
    name: "xl",
    value:
      "0px 8px 8px -4px rgba(16, 24, 40, 0.03), 0px 20px 24px -4px rgba(16, 24, 40, 0.08)",
  },
  { name: "2xl", value: "0px 24px 48px -12px rgba(16, 24, 40, 0.18)" },
  { name: "3xl", value: "0px 32px 64px -12px rgba(16, 24, 40, 0.14)" },
];

// --- Shared Components ---

const ButtonDemo = ({ variant, children, disabled, className = "" }) => {
  const baseStyle =
    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary:
      "bg-[#155eef] hover:bg-[#004aeb] text-white border border-[#155eef] shadow-sm disabled:bg-[#155eef]/25 disabled:border-transparent disabled:text-white/60",
    secondary:
      "bg-white dark:bg-[#1d1d20] hover:bg-[#f9fafb] dark:hover:bg-white/5 text-[#344054] dark:text-gray-200 border border-[#d0d5dd] dark:border-gray-700 shadow-sm",
    tertiary:
      "bg-[#f2f4f7] dark:bg-gray-800 hover:bg-[#e9ebf0] dark:hover:bg-gray-700 text-[#344054] dark:text-gray-200",
    ghost:
      "bg-transparent hover:bg-[#f2f4f7] dark:hover:bg-gray-800 text-[#344054] dark:text-gray-200",
    destructive:
      "bg-[#d92d20] hover:bg-[#b42318] text-white border border-[#d92d20] shadow-sm",
  };
  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

const Badge = ({ type, text }) => {
  const styles = {
    success:
      "bg-[#ecfdf3] text-[#079455] border-[#ecfdf3] dark:bg-[#079455]/10 dark:text-[#17b26a]",
    warning:
      "bg-[#fffaeb] text-[#dc6803] border-[#fffaeb] dark:bg-[#f79009]/10 dark:text-[#f79009]",
    error:
      "bg-[#fef3f2] text-[#d92d20] border-[#fef3f2] dark:bg-[#f97066]/10 dark:text-[#f97066]",
    info: "bg-[#eff4ff] text-[#155aef] border-[#eff4ff] dark:bg-[#155aef]/10 dark:text-[#5289ff]",
    neutral:
      "bg-[#f2f4f7] text-[#344054] border-[#f2f4f7] dark:bg-gray-800 dark:text-gray-300",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[type]}`}
    >
      {text}
    </span>
  );
};

const SectionTitle = ({ icon: Icon, title, description }) => (
  <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
        <Icon size={24} />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        {title}
      </h2>
    </div>
    <p className="text-gray-500 dark:text-gray-400 ml-11">{description}</p>
  </div>
);

const ColorSwatch = ({ name, color, textColor = "text-gray-500" }) => (
  <div className="flex flex-col gap-2 group cursor-pointer transition-transform hover:-translate-y-1">
    <div
      className="h-20 w-full rounded-lg shadow-sm border border-black/5 dark:border-white/10 relative overflow-hidden"
      style={{ backgroundColor: color }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <div className="flex justify-between items-center px-1">
      <span className={`text-sm font-medium dark:text-gray-200`}>{name}</span>
      <span
        className={`text-xs ${textColor} font-mono dark:text-gray-400 uppercase`}
      >
        {color}
      </span>
    </div>
  </div>
);

// --- Home View Slide Components ---

const Slide = ({ children, id, className = "" }) => (
  <section
    id={id}
    className={`h-[100vh] w-full snap-start flex items-center justify-center relative overflow-hidden px-4 md:px-12 ${className}`}
  >
    {children}
  </section>
);

const SlideIndicator = ({ activeSlide, totalSlides, onClick }) => (
  <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 hidden lg:flex">
    {Array.from({ length: totalSlides }).map((_, idx) => (
      <button
        key={idx}
        onClick={() => onClick(idx)}
        className={`w-3 h-3 rounded-full transition-all duration-300 ${
          activeSlide === idx
            ? "bg-[#155eef] scale-125"
            : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
        }`}
      />
    ))}
  </div>
);

// Intersection Observer Hook to detect active slide
const useActiveSlide = (slideIds) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const observers = slideIds.map((id, index) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSlide(index);
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => obs?.observer.unobserve(obs.element));
    };
  }, [slideIds]);

  return activeSlide;
};

const HomeView = ({ onNavigate }) => {
  const slideIds = ["hero", "colors", "typography", "components", "elevation"];
  const activeSlide = useActiveSlide(slideIds);
  const containerRef = useRef(null);

  const scrollToSlide = (index) => {
    const element = document.getElementById(slideIds[index]);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      ref={containerRef}
      className="h-[100vh] w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      <SlideIndicator
        activeSlide={activeSlide}
        totalSlides={slideIds.length}
        onClick={scrollToSlide}
      />

      {/* Background Decor (Fixed) */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none bg-[#f2f4f7] dark:bg-[#0d1117] transition-colors duration-500">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 dark:opacity-10 mix-blend-overlay" />
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[#155eef]/10 dark:bg-[#155eef]/15 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-500/15 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      {/* Slide 1: Hero */}
      <Slide id="hero">
        <div className="text-center relative z-10 max-w-4xl mx-auto">
          <div
            className={`transition-all duration-1000 transform ${
              activeSlide === 0
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 dark:bg-blue-900/30 text-[#155eef] dark:text-blue-300 text-xs font-bold uppercase tracking-widest mb-8 border border-blue-200 dark:border-blue-800/50 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#155eef] animate-pulse"></span>
              System v1.0
            </span>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-gray-900 dark:text-white mb-6 leading-[0.9]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#155eef] via-purple-500 to-[#155eef] animate-gradient bg-[length:200%_auto]">
                DESIGN
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">SYSTEM</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 font-light">
              A unified interface language for intelligent AI applications.
              Precision engineered tokens, fluid typography, and adaptive
              components.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => onNavigate("detail")}
                className="group relative px-8 py-4 bg-[#155eef] text-white rounded-full font-bold text-lg shadow-[0_10px_30px_rgba(21,94,239,0.3)] hover:shadow-[0_20px_40px_rgba(21,94,239,0.5)] transition-all overflow-hidden hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Exploring{" "}
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#004aeb] to-[#528bff] opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-400">
          <ChevronDown size={32} />
        </div>
      </Slide>

      {/* Slide 2: Colors */}
      <Slide id="colors">
        <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div
            className={`flex-1 transition-all duration-700 delay-100 ${
              activeSlide === 1
                ? "translate-x-0 opacity-100"
                : "-translate-x-20 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Spectrum <span className="text-[#155eef]">Blue</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Our primary palette is scientifically calibrated for digital
              screens. From the subtle{" "}
              <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-[#155eef]">
                primary-25
              </code>{" "}
              background tints to the deep{" "}
              <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-[#00359e]">
                primary-900
              </code>{" "}
              text contrast.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-[#155eef] text-white rounded-lg shadow-lg font-mono text-sm">
                #155EEF
              </div>
              <div className="px-4 py-2 bg-white dark:bg-white/10 text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 rounded-lg font-mono text-sm">
                Primary-600
              </div>
            </div>
          </div>

          <div className="flex-1 w-full h-[50vh] relative">
            <div className="flex h-full w-full items-end gap-1 md:gap-2">
              {Object.entries(COLORS.primary).map(([key, value], idx) => (
                <div
                  key={key}
                  className={`flex-1 rounded-t-2xl relative group transition-all duration-700 ease-out hover:grow-[2]`}
                  style={{
                    backgroundColor: value,
                    height: activeSlide === 1 ? `${20 + idx * 7}%` : "0%",
                    transitionDelay: `${idx * 50}ms`,
                  }}
                >
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 -rotate-90 text-[10px] md:text-xs font-mono text-gray-500/50 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {value}
                  </div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    {key}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 3: Typography */}
      <Slide id="typography">
        <div className="w-full max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              activeSlide === 2
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Fluid Typography
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-xl">
              San Francisco / Inter / Roboto Stack
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Big Letter Visual */}
            <div className="relative h-64 md:h-96 flex items-center justify-center bg-gray-100 dark:bg-white/5 rounded-3xl overflow-hidden border border-gray-200 dark:border-white/5 group">
              <span
                className={`text-[12rem] md:text-[18rem] font-bold text-gray-900 dark:text-white leading-none transition-transform duration-500 group-hover:scale-110 ${
                  activeSlide === 2 ? "scale-100" : "scale-50 opacity-0"
                }`}
              >
                Aa
              </span>
              <div className="absolute top-4 left-4 text-xs font-mono text-gray-400">
                FONT-FAMILY: SANS-SERIF
              </div>
              <div className="absolute bottom-4 right-4 text-xs font-mono text-gray-400">
                WEIGHT: 400 - 700
              </div>
              {/* Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            </div>

            {/* Scale List */}
            <div className="space-y-6">
              {[
                {
                  label: "Display 2xl",
                  size: "30px",
                  weight: "Bold",
                  class: "text-3xl font-bold",
                },
                {
                  label: "Heading xl",
                  size: "24px",
                  weight: "Semibold",
                  class: "text-2xl font-semibold",
                },
                {
                  label: "Title lg",
                  size: "20px",
                  weight: "Medium",
                  class: "text-xl font-medium",
                },
                {
                  label: "Body base",
                  size: "16px",
                  weight: "Regular",
                  class: "text-base",
                },
                {
                  label: "Caption sm",
                  size: "14px",
                  weight: "Regular",
                  class: "text-sm text-gray-500",
                },
                {
                  label: "Tiny xs",
                  size: "12px",
                  weight: "Medium",
                  class: "text-xs text-gray-500 font-medium",
                },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-baseline justify-between border-b border-gray-200 dark:border-gray-800 pb-2 transition-all duration-500`}
                  style={{
                    transitionDelay: `${i * 100}ms`,
                    opacity: activeSlide === 2 ? 1 : 0,
                    transform:
                      activeSlide === 2 ? "translateX(0)" : "translateX(20px)",
                  }}
                >
                  <span
                    className={`${item.class} text-gray-900 dark:text-gray-100`}
                  >
                    {item.label}
                  </span>
                  <div className="text-right">
                    <div className="text-xs text-gray-400 font-mono">
                      {item.size}
                    </div>
                    <div className="text-[10px] text-gray-300 dark:text-gray-600 uppercase">
                      {item.weight}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 4: Components Interface */}
      <Slide id="components">
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              activeSlide === 3
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Interactive Core
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Atomic components designed for complex workflows.
            </p>
          </div>

          {/* Mock Interface Container */}
          <div
            className={`w-full bg-white dark:bg-[#151518] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden transition-all duration-1000 ${
              activeSlide === 3
                ? "translate-y-0 opacity-100 scale-100"
                : "translate-y-20 opacity-0 scale-95"
            }`}
          >
            {/* Toolbar */}
            <div className="h-12 border-b border-gray-200 dark:border-gray-800 flex items-center px-4 justify-between bg-gray-50 dark:bg-[#1d1d20]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
              </div>
              <div className="text-xs text-gray-400 font-mono">
                Console Preview
              </div>
              <div className="w-16"></div>
            </div>

            <div className="flex flex-col md:flex-row h-[500px]">
              {/* Sidebar Mock */}
              <div className="w-16 md:w-64 border-r border-gray-200 dark:border-gray-800 p-4 space-y-4 hidden md:block">
                <div className="h-8 bg-gray-100 dark:bg-gray-800 rounded-lg w-3/4 mb-6 animate-pulse"></div>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    <div className="w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-1/2"></div>
                  </div>
                ))}
              </div>

              {/* Main Area */}
              <div className="flex-1 p-8 bg-gray-50/50 dark:bg-black/20">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Dashboard
                    </h3>
                    <p className="text-gray-500 text-sm">System Overview</p>
                  </div>
                  <div className="flex gap-3">
                    <ButtonDemo variant="secondary">Export</ButtonDemo>
                    <ButtonDemo variant="primary">New Project</ButtonDemo>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Card 1 */}
                  <div className="bg-white dark:bg-[#1d1d20] p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow">
                    <div className="flex justify-between mb-4">
                      <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-[#155eef]">
                        <Activity size={20} />
                      </div>
                      <Badge type="success" text="+12%" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      2,543
                    </div>
                    <div className="text-xs text-gray-500">
                      Total Invocations
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white dark:bg-[#1d1d20] p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow">
                    <div className="flex justify-between mb-4">
                      <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600">
                        <Box size={20} />
                      </div>
                      <Badge type="neutral" text="Stable" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      45ms
                    </div>
                    <div className="text-xs text-gray-500">Latency Avg</div>
                  </div>

                  {/* Card 3 - Interactive Form */}
                  <div className="bg-white dark:bg-[#1d1d20] p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 md:col-span-1 row-span-2">
                    <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
                      Quick Settings
                    </h4>
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-500">
                          Model Name
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm border border-transparent focus:border-[#155eef] outline-none transition-colors dark:text-white"
                          placeholder="GPT-4o"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          Enabled
                        </span>
                        <div className="w-9 h-5 bg-[#155eef] rounded-full relative cursor-pointer">
                          <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm"></div>
                        </div>
                      </div>
                      <div className="pt-4">
                        <ButtonDemo variant="primary" className="w-full">
                          Save Changes
                        </ButtonDemo>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 5: Depth & Elevation */}
      <Slide id="elevation">
        <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div
            className={`max-w-md transition-all duration-700 ${
              activeSlide === 4
                ? "translate-x-0 opacity-100"
                : "-translate-x-20 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Depth & <br />
              Elevation
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              A sophisticated shadow system creates hierarchy and focus.
              Elements lift on interaction, providing tactile feedback.
            </p>
            <button
              onClick={() => onNavigate("detail")}
              className="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-bold hover:opacity-90 transition-opacity"
            >
              View Documentation
            </button>
          </div>

          <div className="relative w-full max-w-md h-96 perspective-1000 mt-12 md:mt-0">
            <div
              className={`relative w-full h-full transition-transform duration-1000 ${
                activeSlide === 4
                  ? "rotate-y-0 opacity-100"
                  : "rotate-y-12 opacity-0"
              }`}
              style={{
                transformStyle: "preserve-3d",
                transform: "rotateX(10deg) rotateY(-20deg)",
              }}
            >
              {/* Layer 1 */}
              <div
                className="absolute top-0 left-0 w-64 h-64 bg-white/90 dark:bg-[#1d1d20]/90 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm flex items-center justify-center z-10"
                style={{ transform: "translateZ(0px)" }}
              >
                <span className="text-gray-400 font-mono">shadow-sm</span>
              </div>
              {/* Layer 2 */}
              <div
                className="absolute top-12 left-12 w-64 h-64 bg-white/90 dark:bg-[#1d1d20]/90 rounded-2xl border border-gray-200 dark:border-white/10 shadow-lg flex items-center justify-center z-20 backdrop-blur-sm"
                style={{ transform: "translateZ(40px)" }}
              >
                <span className="text-gray-500 font-mono font-bold">
                  shadow-lg
                </span>
              </div>
              {/* Layer 3 */}
              <div
                className="absolute top-24 left-24 w-64 h-64 bg-[#155eef] rounded-2xl shadow-2xl flex items-center justify-center z-30 text-white"
                style={{ transform: "translateZ(80px)" }}
              >
                <div className="text-center">
                  <Layers size={48} className="mx-auto mb-2" />
                  <span className="font-bold">Active Layer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    </div>
  );
};

// --- Detail View (Restored) ---

const DetailView = () => {
  const [activeSection, setActiveSection] = useState("colors");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id: "colors", label: "Color System", icon: Palette },
    { id: "typography", label: "Typography", icon: Type },
    { id: "shadows", label: "Shadows & Radius", icon: Layers },
    { id: "components", label: "Components", icon: Box },
    { id: "animations", label: "Animations", icon: Activity },
  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    setSidebarOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Mobile Sidebar Toggle - Only visible in detail view mobile */}
      <div className="lg:hidden fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-4 bg-[#155eef] text-white rounded-full shadow-xl hover:bg-[#004aeb] transition-colors"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
        fixed lg:sticky top-16 left-0 h-[calc(100vh-64px)] w-64 
        bg-white dark:bg-[#1d1d20] border-r border-gray-200 dark:border-gray-800
        transition-transform duration-300 z-40 overflow-y-auto
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        <div className="p-6">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Contents
          </h3>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${
                    activeSection === item.id
                      ? "bg-[#eff4ff] text-[#155eef] dark:bg-[#155eef]/10 dark:text-[#5289ff]"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }
                `}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 lg:p-12 space-y-24">
        {/* COLORS SECTION */}
        <section id="colors" className="scroll-mt-24">
          <SectionTitle
            icon={Palette}
            title="Color System"
            description="Primary brand colors, grays, and semantic state colors defined in the Tailwind config."
          />

          <div className="space-y-12">
            {/* Primary Palette */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Primary Brand
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11 gap-4">
                {Object.entries(COLORS.primary).map(([key, value]) => (
                  <ColorSwatch key={`p-${key}`} name={key} color={value} />
                ))}
              </div>
            </div>

            {/* Gray Palette */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Gray Neutrals
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11 gap-4">
                {Object.entries(COLORS.gray).map(([key, value]) => (
                  <ColorSwatch key={`g-${key}`} name={key} color={value} />
                ))}
              </div>
            </div>

            {/* Semantic Palette */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Semantic Colors
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {["success", "warning", "error"].map((sem) => (
                  <div
                    key={sem}
                    className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1d1d20]"
                  >
                    <h4 className="capitalize font-medium text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      {sem === "success" && (
                        <CheckCircle2 size={16} className="text-[#079455]" />
                      )}
                      {sem === "warning" && (
                        <AlertCircle size={16} className="text-[#dc6803]" />
                      )}
                      {sem === "error" && (
                        <XCircle size={16} className="text-[#d92d20]" />
                      )}
                      {sem} State
                    </h4>
                    <div className="space-y-3">
                      <div
                        className="h-16 rounded-lg w-full flex items-end p-2"
                        style={{ backgroundColor: COLORS.semantic[sem].light }}
                      >
                        <span className="text-white text-xs opacity-90 font-mono">
                          Solid: {COLORS.semantic[sem].light}
                        </span>
                      </div>
                      <div
                        className="h-16 rounded-lg w-full flex items-end p-2 border border-black/5"
                        style={{
                          backgroundColor: COLORS.semantic[sem].bgLight,
                        }}
                      >
                        <span className="text-gray-500 text-xs font-mono">
                          Light/Bg: {COLORS.semantic[sem].bgLight}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TYPOGRAPHY SECTION */}
        <section id="typography" className="scroll-mt-24">
          <SectionTitle
            icon={Type}
            title="Typography"
            description="Font sizes ranging from 2xs (10px) to 3xl (30px), optimized for readability."
          />

          <div className="bg-white dark:bg-[#1d1d20] rounded-xl border border-gray-200 dark:border-gray-800 p-8 overflow-hidden">
            <div className="space-y-8 max-w-4xl">
              <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-6 items-baseline pb-6 border-b border-gray-100 dark:border-gray-800">
                <span className="text-sm text-gray-400 font-mono">
                  text-3xl
                </span>
                <div>
                  <h1 className="text-[30px] leading-tight font-bold text-gray-900 dark:text-white">
                    Design System Configuration
                  </h1>
                  <p className="text-sm text-gray-400 mt-1">30px / 1.875rem</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-6 items-baseline pb-6 border-b border-gray-100 dark:border-gray-800">
                <span className="text-sm text-gray-400 font-mono">
                  text-2xl
                </span>
                <div>
                  <h2 className="text-[24px] leading-snug font-semibold text-gray-900 dark:text-white">
                    Theme Configuration Structure
                  </h2>
                  <p className="text-sm text-gray-400 mt-1">24px / 1.5rem</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-6 items-baseline pb-6 border-b border-gray-100 dark:border-gray-800">
                <span className="text-sm text-gray-400 font-mono">text-xl</span>
                <div>
                  <h3 className="text-[20px] font-semibold text-gray-900 dark:text-white">
                    Component Architecture
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">20px / 1.25rem</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-6 items-baseline pb-6 border-b border-gray-100 dark:border-gray-800">
                <span className="text-sm text-gray-400 font-mono">
                  text-base
                </span>
                <div>
                  <p className="text-[16px] leading-relaxed text-gray-600 dark:text-gray-300">
                    The design system adopts a layered configuration
                    architecture, divided into three main levels: Tailwind
                    static configuration, Theme CSS variables, and Mapping
                    layer.
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    16px / 1rem (Default)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-6 items-baseline">
                <span className="text-sm text-gray-400 font-mono">
                  text-sm & xs
                </span>
                <div className="space-y-4">
                  <p className="text-[14px] text-gray-500 dark:text-gray-400">
                    Secondary text content usually appears in descriptions or
                    sidebars. (14px)
                  </p>
                  <p className="text-[12px] text-gray-400 dark:text-gray-500">
                    Tertiary text, captions, or timestamps. (12px)
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                    MICRO LABEL (10px)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SHADOWS & RADIUS SECTION */}
        <section id="shadows" className="scroll-mt-24">
          <SectionTitle
            icon={Layers}
            title="Shadows & Radius"
            description="Depth system with 7 shadow levels and rounded corners."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Shadows */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Shadow Hierarchy
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {SHADOWS.map((shadow) => (
                  <div
                    key={shadow.name}
                    className="bg-white dark:bg-[#1d1d20] rounded-lg h-24 flex flex-col items-center justify-center border border-gray-50 dark:border-gray-700/50"
                    style={{ boxShadow: shadow.value }}
                  >
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {shadow.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Radius & Containers */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Radius & Cards
              </h3>
              <div className="space-y-4">
                <div className="bg-white dark:bg-[#1d1d20] p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      Standard Card
                    </span>
                    <span className="text-xs font-mono text-gray-400">
                      rounded-lg
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded w-3/4 mb-2"></div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded w-1/2"></div>
                </div>

                <div className="bg-white dark:bg-[#1d1d20] p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      Modal / Dialog
                    </span>
                    <span className="text-xs font-mono text-gray-400">
                      rounded-xl
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Includes backdrop blur and larger shadow.
                  </p>
                </div>

                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-[#155eef] rounded-md flex items-center justify-center text-white text-xs">
                    md
                  </div>
                  <div className="w-16 h-16 bg-[#155eef] rounded-lg flex items-center justify-center text-white text-xs">
                    lg
                  </div>
                  <div className="w-16 h-16 bg-[#155eef] rounded-xl flex items-center justify-center text-white text-xs">
                    xl
                  </div>
                  <div className="w-16 h-16 bg-[#155eef] rounded-2xl flex items-center justify-center text-white text-xs">
                    2xl
                  </div>
                  <div className="w-16 h-16 bg-[#155eef] rounded-full flex items-center justify-center text-white text-xs">
                    full
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMPONENTS SECTION */}
        <section id="components" className="scroll-mt-24">
          <SectionTitle
            icon={Box}
            title="Components"
            description="Core interactive elements using component-specific CSS variables."
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Buttons */}
            <div className="bg-white dark:bg-[#1d1d20] p-8 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
                Buttons
              </h3>
              <div className="flex flex-wrap gap-4 mb-8">
                <ButtonDemo variant="primary">Primary</ButtonDemo>
                <ButtonDemo variant="secondary">Secondary</ButtonDemo>
                <ButtonDemo variant="tertiary">Tertiary</ButtonDemo>
                <ButtonDemo variant="ghost">Ghost</ButtonDemo>
                <ButtonDemo variant="destructive">Destructive</ButtonDemo>
              </div>
              <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-100 dark:border-gray-800">
                <span className="text-xs text-gray-400 w-full mb-2">
                  States (Hover / Disabled)
                </span>
                <ButtonDemo variant="primary" disabled>
                  Disabled
                </ButtonDemo>
                <ButtonDemo variant="secondary" disabled>
                  Disabled
                </ButtonDemo>
                <button className="px-4 py-2 rounded-lg text-sm font-medium bg-[#004aeb] text-white border border-[#004aeb]">
                  Hover State
                </button>
              </div>
            </div>

            {/* Inputs & Controls */}
            <div className="bg-white dark:bg-[#1d1d20] p-8 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
                Inputs & Controls
              </h3>

              <div className="space-y-6">
                {/* Text Input */}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email Address
                  </label>
                  <div className="relative">
                    <Search
                      className="absolute left-3 top-2.5 text-gray-400"
                      size={18}
                    />
                    <input
                      type="text"
                      placeholder="name@example.com"
                      className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800/50 border border-transparent focus:bg-white dark:focus:bg-[#1d1d20] focus:border-[#d0d5dc] dark:focus:border-gray-600 focus:ring-4 focus:ring-[#f2f4f7] dark:focus:ring-gray-800 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex gap-8">
                  {/* Checkbox */}
                  <div className="space-y-3">
                    <label className="text-xs text-gray-400 uppercase font-bold block">
                      Checkbox
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-gray-300 text-[#155eef] focus:ring-[#155eef]"
                          defaultChecked
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          Remember
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-gray-300 text-[#155eef] focus:ring-[#155eef]"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          Off
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Radio */}
                  <div className="space-y-3">
                    <label className="text-xs text-gray-400 uppercase font-bold block">
                      Radio
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <div className="w-4 h-4 rounded-full border-[5px] border-[#155eef] bg-white"></div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          Light
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <div className="w-4 h-4 rounded-full border border-gray-300 bg-transparent"></div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          Dark
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Toggle */}
                <div className="space-y-3">
                  <label className="text-xs text-gray-400 uppercase font-bold block">
                    Toggle Switch
                  </label>
                  <div className="flex gap-6">
                    <div className="w-9 h-5 bg-[#155eef] rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm"></div>
                    </div>
                    <div className="w-9 h-5 bg-[#e9ebf0] dark:bg-gray-700 rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Badges & Status */}
            <div className="bg-white dark:bg-[#1d1d20] p-8 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm col-span-1 xl:col-span-2">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
                Badges & Indicators
              </h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Badge type="success" text="Success" />
                <Badge type="warning" text="Warning" />
                <Badge type="error" text="Failed" />
                <Badge type="info" text="Processing" />
                <Badge type="neutral" text="Draft" />
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Alert Components */}
                <div className="p-4 rounded-lg bg-[#eff4ff] border border-[#b2ccff] dark:bg-[#155aef]/10 dark:border-[#155aef]/20 flex items-start gap-3">
                  <Info size={20} className="text-[#155eef] mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#0040c1] dark:text-[#84adff]">
                      Information
                    </h4>
                    <p className="text-sm text-[#155eef] dark:text-[#b2ccff] mt-1">
                      System update scheduled.
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-[#fef3f2] border border-[#fecdca] dark:bg-[#f97066]/10 dark:border-[#f97066]/20 flex items-start gap-3">
                  <AlertCircle
                    size={20}
                    className="text-[#d92d20] mt-0.5 shrink-0"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-[#912018] dark:text-[#f97066]">
                      Error
                    </h4>
                    <p className="text-sm text-[#b42318] dark:text-[#fda29b] mt-1">
                      Connection lost.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ANIMATIONS SECTION */}
        <section id="animations" className="scroll-mt-24 pb-24">
          <SectionTitle
            icon={Activity}
            title="Animations"
            description="Custom Tailwind animations including spin-slow and standard presets."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-[#1d1d20] p-8 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col items-center gap-4">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <div className="absolute inset-0 border-4 border-[#155eef]/20 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-[#155eef] border-t-transparent rounded-full animate-spin"></div>
              </div>
              <span className="text-sm text-gray-500 font-mono">
                animate-spin
              </span>
            </div>

            <div className="bg-white dark:bg-[#1d1d20] p-8 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col items-center gap-4">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <div className="absolute inset-0 border-4 border-dashed border-[#079455] rounded-full animate-[spin_3s_linear_infinite]"></div>
              </div>
              <span className="text-sm text-gray-500 font-mono">spin-slow</span>
            </div>

            <div className="bg-white dark:bg-[#1d1d20] p-8 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col items-center gap-4">
              <div className="w-12 h-12 bg-[#dc6803] rounded-full animate-pulse opacity-75"></div>
              <span className="text-sm text-gray-500 font-mono">
                animate-pulse
              </span>
            </div>

            <div className="bg-white dark:bg-[#1d1d20] p-8 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col items-center gap-4">
              <div className="w-12 h-12 bg-[#d92d20] rounded-full animate-bounce"></div>
              <span className="text-sm text-gray-500 font-mono">
                animate-bounce
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

// --- App Container ---

const App = () => {
  const [theme, setTheme] = useState("light");
  const [currentView, setCurrentView] = useState("home"); // 'home' | 'detail'

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <div
      className={`min-h-screen bg-[#f2f4f7] dark:bg-[#0d1117] transition-colors duration-300 font-sans`}
    >
      {/* Global Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-[#0d1117]/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 z-50 px-4 lg:px-8 flex items-center justify-between">
        <div
          className="flex items-center gap-2 font-bold text-xl text-gray-900 dark:text-white cursor-pointer"
          onClick={() => setCurrentView("home")}
        >
          <div className="w-8 h-8 bg-[#155eef] rounded-lg flex items-center justify-center text-white">
            <Layout size={18} />
          </div>
          <span>Design System</span>
        </div>

        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800/50 p-1 rounded-full border border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setCurrentView("home")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              currentView === "home"
                ? "bg-white dark:bg-gray-700 text-[#155eef] shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setCurrentView("detail")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              currentView === "detail"
                ? "bg-white dark:bg-gray-700 text-[#155eef] shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
            }`}
          >
            Detail
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </header>

      {/* Content Area */}
      <div className="pt-16">
        {currentView === "home" ? (
          <HomeView onNavigate={setCurrentView} />
        ) : (
          <DetailView />
        )}
      </div>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
};

export default App;
