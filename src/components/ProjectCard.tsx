import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Activity,
  BookOpen,
  Calendar,
  CheckCircle2,
  Cpu,
  Database,
  Droplets,
  ExternalLink,
  FileCheck2,
  Flame,
  Layers,
  LayoutDashboard,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  Stethoscope,
  Terminal,
  Users,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { LiveProjectButton } from './LiveProjectButton';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  onSelectProject: (project: ProjectItem) => void;
}

const renderTopLeftMockup = (project: ProjectItem) => {
  switch (project.mockupType) {
    case 'bigdata':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#BBCCD7] font-semibold">
              DuckDB-Wasm Engine
            </span>
            <Database size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="flex flex-wrap gap-2 my-3">
            {['6 Datasets', 'Web Workers', '26 SQL Labs', '14 Vitest Tests'].map(
              (badge) => (
                <span
                  key={badge}
                  className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 px-3 py-1.5 text-xs text-[#D7E2EA]"
                >
                  {badge}
                </span>
              )
            )}
          </div>
          <p className="text-xs text-[#D7E2EA]/60">
            Zero-backend analytical query execution &amp; CSV/JSON schema inference
          </p>
        </>
      );
    case 'resume':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#B600A8] font-semibold">
              ATS Scoring Engine
            </span>
            <FileCheck2 size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-3">
            <div className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 p-3">
              <span className="block text-[10px] uppercase text-[#D7E2EA]/50">
                Match Score
              </span>
              <span className="text-sm font-semibold text-[#D7E2EA]">
                ATS + JD Audit
              </span>
            </div>
            <div className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 p-3">
              <span className="block text-[10px] uppercase text-[#D7E2EA]/50">
                Export
              </span>
              <span className="text-sm font-semibold text-[#D7E2EA]">
                A4 OpenPDF
              </span>
            </div>
          </div>
          <p className="text-xs text-[#D7E2EA]/60">
            Real-time job description matching &amp; multi-version tracking
          </p>
        </>
      );
    case 'health':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#BE4C00] font-semibold">
              Local LLM Pipeline
            </span>
            <Stethoscope size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="flex flex-wrap gap-2 my-3">
            {['Ollama LLM', 'LangChain', 'Flask REST API', 'SQLite History'].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 px-3 py-1.5 text-xs text-[#D7E2EA]"
                >
                  {item}
                </span>
              )
            )}
          </div>
          <p className="text-xs text-[#D7E2EA]/60">
            Grounded symptom &amp; disease reasoning with persistent chat
          </p>
        </>
      );
    case 'campus':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#B600A8] font-semibold">
              Genetic Algorithm Engine
            </span>
            <Calendar size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="grid grid-cols-3 gap-2 my-3">
            {['Mon · CS301', 'Tue · AI204', 'Wed · ML402'].map((slot) => (
              <div
                key={slot}
                className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 px-2.5 py-2 text-[11px] text-[#D7E2EA]"
              >
                {slot}
              </div>
            ))}
          </div>
          <p className="text-xs text-[#D7E2EA]/60">
            Constraint-validated faculty, lab &amp; room allocation (56 tests)
          </p>
        </>
      );
    case 'campusWeb':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#B600A8] font-semibold">
              Shared Firebase Cloud
            </span>
            <Flame size={18} className="text-[#BE4C00]" />
          </div>
          <div className="flex flex-wrap gap-2 my-3">
            {['Owner', 'College Admin', 'Teacher', 'Student'].map((role) => (
              <span
                key={role}
                className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 px-3 py-1.5 text-xs text-[#D7E2EA]"
              >
                {role}
              </span>
            ))}
          </div>
          <p className="text-xs text-[#D7E2EA]/60">
            Synced with CampusSchedulerAI Android (`campusschedulerai-pro`)
          </p>
        </>
      );
    case 'career':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#BBCCD7] font-semibold">
              Relational MySQL Core
            </span>
            <BookOpen size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-3">
            <div className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 p-3">
              <span className="block text-[10px] uppercase text-[#D7E2EA]/50">
                Directory
              </span>
              <span className="text-sm font-semibold text-[#D7E2EA]">
                Colleges &amp; Reviews
              </span>
            </div>
            <div className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 p-3">
              <span className="block text-[10px] uppercase text-[#D7E2EA]/50">
                Tracker
              </span>
              <span className="text-sm font-semibold text-[#D7E2EA]">
                Exam Schedules
              </span>
            </div>
          </div>
          <p className="text-xs text-[#D7E2EA]/60">
            Modular Python system powered by mysql.connector
          </p>
        </>
      );
    case 'portfolio':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#B600A8] font-semibold">
              Motion Architecture
            </span>
            <Sparkles size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="flex flex-wrap gap-2 my-3">
            {['Magnetic Cursor', 'Stacking Cards', '3D Orbs', 'Marquee'].map(
              (feat) => (
                <span
                  key={feat}
                  className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 px-3 py-1.5 text-xs text-[#D7E2EA]"
                >
                  {feat}
                </span>
              )
            )}
          </div>
          <p className="text-xs text-[#D7E2EA]/60">
            Framer Motion useScroll &amp; useTransform physics transitions
          </p>
        </>
      );
    case 'agriculture':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#BE4C00] font-semibold">
              IoT Sensor Telemetry
            </span>
            <Droplets size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-3">
            <div className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 p-3">
              <span className="block text-[10px] uppercase text-[#D7E2EA]/50">
                Soil Node
              </span>
              <span className="text-sm font-semibold text-[#D7E2EA]">
                Moisture Active
              </span>
            </div>
            <div className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/15 p-3">
              <span className="block text-[10px] uppercase text-[#D7E2EA]/50">
                Climate Node
              </span>
              <span className="text-sm font-semibold text-[#D7E2EA]">
                Env Monitored
              </span>
            </div>
          </div>
          <p className="text-xs text-[#D7E2EA]/60">
            Continuous field parameter tracking for farming support
          </p>
        </>
      );
  }
};

const renderBottomLeftMockup = (project: ProjectItem) => {
  switch (project.mockupType) {
    case 'bigdata':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#B600A8] font-semibold">
              Monaco ANSI SQL Editor
            </span>
            <Terminal size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="rounded-2xl bg-[#08080A] border border-[#D7E2EA]/15 p-3.5 font-mono text-[11px] sm:text-xs text-[#BBCCD7] space-y-1 my-3">
            <p className="text-[#B600A8]">WITH ranked AS (</p>
            <p className="pl-2">SELECT dept, DENSE_RANK() OVER (...) r</p>
            <p className="text-[#B600A8]">) SELECT * FROM ranked;</p>
          </div>
          <span className="text-xs text-[#D7E2EA]/60">
            CTEs, window functions &amp; 6-stage MapReduce simulator
          </span>
        </>
      );
    case 'resume':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#7621B0] font-semibold">
              Spring Security 6 Auth
            </span>
            <Lock size={18} className="text-[#BE4C00]" />
          </div>
          <div className="space-y-2 my-3">
            {[
              { label: 'Stateless JWT', detail: 'User-level data isolation' },
              { label: 'BCrypt Hashing', detail: 'Role-protected Admin API' },
              { label: 'Chart.js Roadmap', detail: 'Skill gap analytics' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-xl bg-[#0C0C0C]/90 border border-[#D7E2EA]/10 px-3.5 py-2.5"
              >
                <span className="text-xs font-semibold text-[#D7E2EA]">
                  {item.label}
                </span>
                <span className="text-[11px] text-[#D7E2EA]/60">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
          <span className="text-xs text-[#D7E2EA]/60">
            Java 21 · Spring Boot 3 · Spring Data JPA · MySQL
          </span>
        </>
      );
    case 'health':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#B600A8] font-semibold">
              REST API Architecture
            </span>
            <Activity size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="space-y-2.5 my-3">
            {[
              'Session-Based User Authentication',
              'React (Vite) Reusable Components',
              'Persistent SQLite Chat Memory',
            ].map((step, i) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-xl bg-[#0C0C0C]/90 border border-[#D7E2EA]/10 px-3.5 py-2.5"
              >
                <span className="text-[11px] font-mono text-[#BE4C00]">
                  0{i + 1}
                </span>
                <span className="text-xs text-[#D7E2EA]">{step}</span>
              </div>
            ))}
          </div>
          <span className="text-xs text-[#D7E2EA]/60">
            End-to-end Python Flask + React AI assistant
          </span>
        </>
      );
    case 'campus':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#7621B0] font-semibold">
              Multi-Role Firebase Sync
            </span>
            <Flame size={18} className="text-[#BE4C00]" />
          </div>
          <div className="space-y-2 my-3">
            {[
              { role: 'Admin Dashboard', detail: 'Departments, Rooms & Labs' },
              { role: 'Teacher Dashboard', detail: 'Class Assignments & Attendance' },
              { role: 'Student Dashboard', detail: 'Real-Time Firestore Schedule' },
            ].map((item) => (
              <div
                key={item.role}
                className="flex items-center justify-between rounded-xl bg-[#0C0C0C]/90 border border-[#D7E2EA]/10 px-3.5 py-2.5"
              >
                <span className="text-xs font-semibold text-[#D7E2EA]">
                  {item.role}
                </span>
                <span className="text-[11px] text-[#D7E2EA]/60">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-[#BBCCD7]">
            <ShieldCheck size={14} />
            <span>Firebase Auth &amp; Cloud Firestore</span>
          </div>
        </>
      );
    case 'campusWeb':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#7621B0] font-semibold">
              Imports &amp; Exports
            </span>
            <FileCheck2 size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="space-y-2 my-3">
            {[
              { label: 'SheetJS (xlsx)', detail: '.xlsx / .csv bulk import & export' },
              { label: 'jsPDF Reports', detail: 'A4 Landscape timetables & audits' },
              { label: 'Firebase SDK v10', detail: 'Real-time Firestore academic sync' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-xl bg-[#0C0C0C]/90 border border-[#D7E2EA]/10 px-3.5 py-2.5"
              >
                <span className="text-xs font-semibold text-[#D7E2EA]">
                  {item.label}
                </span>
                <span className="text-[11px] text-[#D7E2EA]/60">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
          <span className="text-xs text-[#D7E2EA]/60">
            React 18 · TypeScript · React Router v6 · Tailwind CSS
          </span>
        </>
      );
    case 'career':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#B600A8] font-semibold">
              SQL Schema &amp; Auth
            </span>
            <Database size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="rounded-2xl bg-[#08080A] border border-[#D7E2EA]/15 p-3.5 font-mono text-[11px] sm:text-xs text-[#BBCCD7] space-y-1 my-3">
            <p className="text-[#B600A8]">SELECT college, courses, exam_date</p>
            <p>FROM career_camps_db</p>
            <p>WHERE status = &apos;OPEN&apos;;</p>
          </div>
          <span className="text-xs text-[#D7E2EA]/60">
            Admin &amp; Student portals with secure password validation
          </span>
        </>
      );
    case 'portfolio':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#7621B0] font-semibold">
              Component System
            </span>
            <Layers size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="space-y-2.5 my-3">
            {[
              '10+ Modular React 18 Sections',
              'Strict TypeScript Data Layer',
              'Mobile-First Tailwind Layout',
            ].map((item, i) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl bg-[#0C0C0C]/90 border border-[#D7E2EA]/10 px-3.5 py-2.5"
              >
                <span className="text-[11px] font-mono text-[#B600A8]">
                  0{i + 1}
                </span>
                <span className="text-xs text-[#D7E2EA]">{item}</span>
              </div>
            ))}
          </div>
          <span className="text-xs text-[#D7E2EA]/60">
            Built with Vite, Framer Motion &amp; Lucide React
          </span>
        </>
      );
    case 'agriculture':
      return (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-widest text-[#B600A8] font-semibold">
              Smart Farming Pipeline
            </span>
            <Cpu size={18} className="text-[#D7E2EA]/70" />
          </div>
          <div className="space-y-2.5 my-3">
            {[
              'Field Sensor Acquisition Layer',
              'Threshold & Condition Processing',
              'Agricultural Monitoring Insights',
            ].map((step, i) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-xl bg-[#0C0C0C]/90 border border-[#D7E2EA]/10 px-3.5 py-2.5"
              >
                <span className="text-[11px] font-mono text-[#BE4C00]">
                  0{i + 1}
                </span>
                <span className="text-xs text-[#D7E2EA]">{step}</span>
              </div>
            ))}
          </div>
          <span className="text-xs text-[#D7E2EA]/60">
            Practical IoT integration for resource-aware farming
          </span>
        </>
      );
  }
};

const renderRightMockup = (project: ProjectItem) => {
  switch (project.mockupType) {
    case 'bigdata':
      return (
        <div className="h-full flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/80">
              In-Browser Analytics Studio
            </span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA]/80">
              DuckDB-Wasm + Recharts
            </span>
          </div>

          <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#0C0C0C] overflow-hidden shadow-2xl my-auto">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#17171C] border-b border-[#D7E2EA]/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#BE4C00]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#B600A8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#7621B0]" />
              <span className="ml-3 text-[11px] text-[#D7E2EA]/50 font-mono truncate">
                bigdata-studio / duckdb-wasm-lab
              </span>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B600A8] font-semibold">
                  Zero-Backend SQL Workbench
                </p>
                <h4 className="text-lg font-bold text-[#D7E2EA] mt-1">
                  BigData Studio &amp; MapReduce Simulator
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    6-Stage MapReduce
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    Split, map, shuffle, sort &amp; reduce pipeline visualizer
                  </p>
                </div>
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    26 SQL Challenges
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    Row-by-row validation + Recharts visualization builder
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#D7E2EA]/60 pt-3 border-t border-[#D7E2EA]/10">
            <span>CSV/JSON Schema Inference</span>
            <span>React · TypeScript · Vitest</span>
          </div>
        </div>
      );
    case 'resume':
      return (
        <div className="h-full flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/80">
              Full-Stack SaaS Architecture
            </span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA]/80">
              Spring Boot 3 + React
            </span>
          </div>

          <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#0C0C0C] overflow-hidden shadow-2xl my-auto">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#17171C] border-b border-[#D7E2EA]/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#BE4C00]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#B600A8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#7621B0]" />
              <span className="ml-3 text-[11px] text-[#D7E2EA]/50 font-mono truncate">
                smart-resume-analyzer / ats-audit
              </span>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#B600A8] font-semibold">
                    ATS Audit &amp; JD Match
                  </p>
                  <h4 className="text-lg font-bold text-[#D7E2EA] mt-1">
                    Resume Score &amp; Skill Gap Roadmap
                  </h4>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#B600A8]/20 border border-[#B600A8]/50 text-[#D7E2EA]">
                  JWT Secured
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    Multi-Version Diff
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    Track ATS score improvements across resume iterations
                  </p>
                </div>
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    OpenPDF Reports
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    Automated A4 PDF audit with actionable recommendations
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#D7E2EA]/60 pt-3 border-t border-[#D7E2EA]/10">
            <span>Spring Data JPA + MySQL</span>
            <span>Role-Protected Dashboards</span>
          </div>
        </div>
      );
    case 'health':
      return (
        <div className="h-full flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/80">
              Conversational AI Assistant
            </span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA]/80">
              Ollama + LangChain
            </span>
          </div>

          <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#0C0C0C] overflow-hidden shadow-2xl my-auto">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#17171C] border-b border-[#D7E2EA]/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#BE4C00]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#B600A8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#7621B0]" />
              <span className="ml-3 text-[11px] text-[#D7E2EA]/50 font-mono truncate">
                ai-health-check / symptom-assistant
              </span>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#BE4C00] font-semibold">
                  Grounded Medical Triage
                </p>
                <h4 className="text-lg font-bold text-[#D7E2EA] mt-1">
                  Local LLM Symptom &amp; Disease Guidance
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    Flask REST Backend
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    Migrated from server-rendered templates to REST endpoints
                  </p>
                </div>
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    Per-User Memory
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    Session auth with persistent SQLite conversation history
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#D7E2EA]/60 pt-3 border-t border-[#D7E2EA]/10">
            <span>React (Vite) + Python Flask</span>
            <span>Curated Dataset Grounding</span>
          </div>
        </div>
      );
    case 'campus':
      return (
        <div className="h-full flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Smartphone size={18} className="text-[#B600A8]" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/80">
                Android App Architecture Mockup
              </span>
            </div>
            <span className="text-[11px] px-3 py-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA]/80">
              Java + XML + GA
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center my-auto">
            <div className="sm:col-span-6 mx-auto w-full max-w-[240px] rounded-[32px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-4 shadow-2xl">
              <div className="w-14 h-1.5 rounded-full bg-[#D7E2EA]/20 mx-auto mb-4" />
              <div className="rounded-2xl bg-gradient-to-r from-[#B600A8]/30 via-[#7621B0]/30 to-[#BE4C00]/30 p-3 mb-3 border border-[#D7E2EA]/15">
                <p className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/70">
                  CampusSchedulerAI
                </p>
                <p className="text-sm font-bold text-[#D7E2EA] mt-0.5">
                  Academic Control Hub
                </p>
              </div>
              <div className="space-y-2">
                {[
                  'GA Timetable Generator',
                  'Faculty & Subject Mapping',
                  'Classroom & Lab Allocation',
                  'Attendance & Notifications',
                ].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-xl bg-[#16161B] px-3 py-2 text-[11px] text-[#D7E2EA]"
                  >
                    <span>{row}</span>
                    <span className="w-2 h-2 rounded-full bg-[#B600A8]" />
                  </div>
                ))}
              </div>
            </div>

            <div className="sm:col-span-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#BBCCD7] font-semibold">
                <LayoutDashboard size={15} />
                <span>56 Verified Test Cases</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {project.features.slice(0, 5).map((feat) => (
                  <div
                    key={feat}
                    className="rounded-xl bg-[#0C0C0C]/80 border border-[#D7E2EA]/12 px-3 py-2 text-[11px] text-[#D7E2EA]/85 leading-tight"
                  >
                    {feat}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#D7E2EA]/60 pt-3 border-t border-[#D7E2EA]/10">
            <span className="inline-flex items-center gap-1.5">
              <Users size={14} />
              Admin · Teacher · Student Portals
            </span>
            <span>Android Studio</span>
          </div>
        </div>
      );
    case 'campusWeb':
      return (
        <div className="h-full flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/80">
              Unified Institutional Web Portal
            </span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA]/80">
              Firebase Hosting
            </span>
          </div>

          <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#0C0C0C] overflow-hidden shadow-2xl my-auto">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#17171C] border-b border-[#D7E2EA]/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#BE4C00]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#B600A8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#7621B0]" />
              <span className="ml-3 text-[11px] text-[#D7E2EA]/50 font-mono truncate">
                campusschedulerai-pro.web.app
              </span>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B600A8] font-semibold">
                  Cross-Platform Academic Sync
                </p>
                <h4 className="text-lg font-bold text-[#D7E2EA] mt-1">
                  Timetable Web Dashboard &amp; Export Suite
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    Excel &amp; CSV Sync
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    2-sheet Excel exports &amp; bulk data import via SheetJS
                  </p>
                </div>
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    A4 PDF Timetables
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    Landscape timetable &amp; audit PDF generation via jsPDF
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#D7E2EA]/60 pt-3 border-t border-[#D7E2EA]/10">
            <span>Shared Cloud Firestore</span>
            <span>campusschedulerai-pro.web.app</span>
          </div>
        </div>
      );
    case 'career':
      return (
        <div className="h-full flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/80">
              College &amp; Exam Platform
            </span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA]/80">
              Python + MySQL
            </span>
          </div>

          <div className="rounded-[28px] border border-[#D7E2EA]/15 bg-[#0C0C0C]/90 p-6 my-auto space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-wider text-[#D7E2EA]">
                Modular Academic Directory
              </span>
              <span className="text-xs text-[#B600A8] uppercase tracking-widest">
                Real-Time DB
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { title: 'College Module', sub: 'Courses, Reviews & Links' },
                { title: 'Exam Tracker', sub: 'Registrations & Dates' },
                { title: 'Auth Layer', sub: 'Admin & User Access' },
              ].map((box) => (
                <div
                  key={box.title}
                  className="rounded-2xl bg-[#16161B] border border-[#D7E2EA]/10 p-4"
                >
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    {box.title}
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    {box.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#D7E2EA]/60 pt-3 border-t border-[#D7E2EA]/10">
            <span>mysql.connector Integration</span>
            <span>Python &amp; MySQL</span>
          </div>
        </div>
      );
    case 'portfolio':
      return (
        <div className="h-full flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/80">
              Interactive Portfolio System
            </span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA]/80">
              React 18 + Framer Motion
            </span>
          </div>

          <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#0C0C0C] overflow-hidden shadow-2xl my-auto">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#17171C] border-b border-[#D7E2EA]/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#BE4C00]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#B600A8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#7621B0]" />
              <span className="ml-3 text-[11px] text-[#D7E2EA]/50 font-mono truncate">
                kaif168.github.io/mohammad-kaif-portfolio
              </span>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B600A8] font-semibold">
                  Physics-Driven UI
                </p>
                <h4 className="text-lg font-bold text-[#D7E2EA] mt-1">
                  Stacking Cards, Magnetic Hover &amp; 3D Depth
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    Scroll Choreography
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    Real-time card scaling &amp; depth layering without shift
                  </p>
                </div>
                <div className="rounded-2xl bg-[#141419] border border-[#D7E2EA]/10 p-3.5">
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    Live GitHub Pages
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    Type-safe Vite build deployed for instant web access
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#D7E2EA]/60 pt-3 border-t border-[#D7E2EA]/10">
            <span>TypeScript + Tailwind CSS</span>
            <span>Production Deployment</span>
          </div>
        </div>
      );
    case 'agriculture':
      return (
        <div className="h-full flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sprout size={18} className="text-[#BE4C00]" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/80">
                Smart Agriculture IoT Architecture
              </span>
            </div>
            <span className="text-[11px] px-3 py-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA]/80">
              IoT System
            </span>
          </div>

          <div className="rounded-[28px] border border-[#D7E2EA]/15 bg-[#0C0C0C]/90 p-6 my-auto space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-wider text-[#D7E2EA]">
                Field Monitoring Overview
              </span>
              <span className="text-xs text-[#BE4C00] uppercase tracking-widest">
                Connected Node
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { title: 'Soil Conditions', sub: 'Continuous Sensing' },
                { title: 'Environmental Data', sub: 'Field Telemetry' },
                { title: 'Farming Support', sub: 'Actionable Monitoring' },
              ].map((box) => (
                <div
                  key={box.title}
                  className="rounded-2xl bg-[#16161B] border border-[#D7E2EA]/10 p-4"
                >
                  <p className="text-xs font-semibold text-[#D7E2EA]">
                    {box.title}
                  </p>
                  <p className="text-[11px] text-[#D7E2EA]/60 mt-1">
                    {box.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#D7E2EA]/60 pt-3 border-t border-[#D7E2EA]/10">
            <span>Hardware + Monitoring Integration</span>
            <span>Status: Completed</span>
          </div>
        </div>
      );
  }
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
  onSelectProject,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="min-h-[82vh] flex items-start justify-center py-4 sm:py-6"
    >
      <motion.article
        style={{
          scale,
          top: `${Math.min(index * 20, 120)}px`,
        }}
        className="sticky top-16 md:top-20 w-full max-w-6xl rounded-[36px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-7 md:p-9 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#D7E2EA]/15">
          <div className="flex items-start sm:items-center gap-4 sm:gap-6">
            <span
              className="hero-heading font-black leading-none shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.2rem)' }}
            >
              {project.number}
            </span>

            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-1">
                <span className="text-xs uppercase tracking-[0.2em] text-[#BBCCD7] font-medium">
                  {project.category}
                </span>
                {project.status && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wider bg-[#7621B0]/25 text-[#D7E2EA] border border-[#B600A8]/50">
                    <CheckCircle2 size={11} />
                    {project.status}
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#D7E2EA]">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#B600A8]/60 bg-[#B600A8]/15 text-[#D7E2EA] px-5 py-2.5 text-xs sm:text-sm uppercase tracking-widest hover:bg-[#B600A8]/30 transition-colors"
              >
                Live Site
                <ExternalLink size={14} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/35 text-[#D7E2EA] px-5 py-2.5 text-xs sm:text-sm uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors"
              >
                GitHub
                <ExternalLink size={14} />
              </a>
            )}
            <LiveProjectButton
              label="View Details"
              onClick={() => onSelectProject(project)}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-[#D7E2EA]/80 font-light max-w-2xl leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium bg-[#17171C] text-[#BBCCD7] border border-[#D7E2EA]/15"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          <div className="md:col-span-5 flex flex-col gap-4 sm:gap-5">
            <div
              className="rounded-[28px] sm:rounded-[38px] md:rounded-[44px] border border-[#D7E2EA]/20 bg-gradient-to-br from-[#171422] to-[#0C0C0C] p-5 flex flex-col justify-between overflow-hidden"
              style={{ minHeight: 'clamp(140px, 15vw, 220px)' }}
            >
              {renderTopLeftMockup(project)}
            </div>

            <div
              className="rounded-[28px] sm:rounded-[38px] md:rounded-[44px] border border-[#D7E2EA]/20 bg-gradient-to-br from-[#141418] to-[#0C0C0C] p-5 flex flex-col justify-between overflow-hidden"
              style={{ minHeight: 'clamp(160px, 20vw, 290px)' }}
            >
              {renderBottomLeftMockup(project)}
            </div>
          </div>

          <div className="md:col-span-7 rounded-[28px] sm:rounded-[40px] md:rounded-[48px] border border-[#D7E2EA]/20 bg-gradient-to-br from-[#1B1226] via-[#121216] to-[#0C0C0C] p-6 sm:p-8 flex flex-col justify-between overflow-hidden min-h-[320px] sm:min-h-[380px]">
            {renderRightMockup(project)}
          </div>
        </div>
      </motion.article>
    </div>
  );
};
