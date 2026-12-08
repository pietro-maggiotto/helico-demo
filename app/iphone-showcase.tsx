"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  BarChart3,
  BookOpen,
  Camera,
  Check,
  LockKeyhole,
  MessageCircle,
  Mic,
  Play,
  type LucideIcon,
} from "lucide-react";
import type { Lang } from "./i18n";

const copy = {
  it: {
    features: [
      {
        label: "Lezioni",
        title: "Lezioni che vanno al punto.",
        description:
          "Video brevi e pratici, una lezione alla volta. Sai sempre dove sei e cosa viene dopo.",
      },
      {
        label: "Fotocamera",
        title: "Inquadra. Fatto.",
        description:
          "Fotografa il tuo lavoro o un contatore: il coach riconosce subito cosa stai guardando.",
      },
      {
        label: "Coach AI",
        title: "Un coach sempre acceso.",
        description:
          "Ti dice cosa va bene, cosa correggere e come lavorare in sicurezza. In qualsiasi momento.",
      },
      {
        label: "Progressi",
        title: "Vedi quanto manca.",
        description:
          "Lezioni completate, esercizi corretti e il traguardo, a colpo d'occhio.",
      },
    ],
    featureNav: "Funzioni dell'app",
    tabs: ["Corso", "Fotocamera", "Coach", "Progressi"],
    course: {
      aria: "Schermata Corso: lezioni di elettricista, lezione 12 in corso",
      title: "Il tuo corso",
      module: "Elettricista · Modulo 3 di 8",
      currentLabel: "In corso",
      lesson: "Lezione 12",
      lessonTitle: "Interruttore e punto luce",
      resume: "Riprendi",
      lessons: [
        "10 · Sicurezza e messa a terra",
        "11 · Cavi e sezioni",
        "12 · Interruttore e punto luce",
        "13 · Il deviatore",
        "14 · Prese e linee dedicate",
      ],
      rowCurrent: "in corso",
    },
    camera: {
      aria: "Schermata Fotocamera: inquadratura del contatore pronta per l'esercizio",
      pill: "Esercizio 12 · Lettura contatore",
      detected: "Contatore rilevato",
      hint: "Inquadra il display del contatore",
      mode: "FOTO",
    },
    coach: {
      aria: "Schermata Coach AI: conversazione sul lavoro elettrico con il coach online",
      title: "Coach AI",
      messages: [
        "Ho fatto la lettura, è giusta?",
        "Sì, la lettura è corretta. Ricorda: prima di aprire il quadro verifica sempre l'assenza di tensione con il tester.",
        "Perfetto, e adesso?",
        "Passa alla lezione 13, il deviatore. Ci vogliono circa 20 minuti.",
      ],
      input: "Scrivi al coach…",
    },
    progress: {
      aria: "Schermata Progressi: 12 di 28 lezioni completate e attività settimanale",
      title: "Progressi",
      ring: "12 di 28",
      ringLabel: "lezioni",
      remaining: "Mancano 16 lezioni · circa 7 settimane",
      exercises: "esercizi corretti",
      practice: "di pratica",
      week: "Questa settimana",
      days: ["L", "M", "M", "G", "V", "S", "D"],
      milestoneLabel: "Prossimo traguardo",
      milestone: "Attestato di metà corso · tra 2 lezioni",
    },
  },
  en: {
    features: [
      {
        label: "Lessons",
        title: "Lessons that get to the point.",
        description:
          "Short, practical videos, one lesson at a time. You always know where you are and what comes next.",
      },
      {
        label: "Camera",
        title: "Point. Done.",
        description:
          "Take a photo of your work or a meter: the coach knows right away what you're looking at.",
      },
      {
        label: "AI Coach",
        title: "A coach that's always on.",
        description:
          "It tells you what's right, what to fix and how to work safely. Any time.",
      },
      {
        label: "Progress",
        title: "See how far to go.",
        description:
          "Completed lessons, reviewed exercises and the finish line, at a glance.",
      },
    ],
    featureNav: "App features",
    tabs: ["Course", "Camera", "Coach", "Progress"],
    course: {
      aria: "Course screen: electrician lessons, lesson 12 in progress",
      title: "Your course",
      module: "Electrician · Module 3 of 8",
      currentLabel: "In progress",
      lesson: "Lesson 12",
      lessonTitle: "Switch and light point",
      resume: "Resume",
      lessons: [
        "10 · Safety and earthing",
        "11 · Cables and sizing",
        "12 · Switch and light point",
        "13 · The two-way switch",
        "14 · Sockets and dedicated lines",
      ],
      rowCurrent: "now",
    },
    camera: {
      aria: "Camera screen: the meter framed and ready for the exercise",
      pill: "Exercise 12 · Meter reading",
      detected: "Meter detected",
      hint: "Frame the meter display",
      mode: "PHOTO",
    },
    coach: {
      aria: "AI Coach screen: a conversation about electrical work with the coach online",
      title: "AI Coach",
      messages: [
        "I took the reading, is it right?",
        "Yes, the reading is correct. Remember: before opening the panel, always check there's no voltage with the tester.",
        "Great, what's next?",
        "Move on to lesson 13, the two-way switch. It takes about 20 minutes.",
      ],
      input: "Message the coach…",
    },
    progress: {
      aria: "Progress screen: 12 of 28 lessons completed and weekly activity",
      title: "Progress",
      ring: "12 of 28",
      ringLabel: "lessons",
      remaining: "16 lessons to go · about 7 weeks",
      exercises: "exercises reviewed",
      practice: "of practice",
      week: "This week",
      days: ["M", "T", "W", "T", "F", "S", "S"],
      milestoneLabel: "Next milestone",
      milestone: "Mid-course certificate · in 2 lessons",
    },
  },
};

type FeatureIndex = 0 | 1 | 2 | 3;

const tabIcons: LucideIcon[] = [BookOpen, Camera, MessageCircle, BarChart3];

const LangContext = createContext<Lang>("it");
const useCopy = () => copy[useContext(LangContext)];

function StatusBar() {
  return (
    <>
      <div className="iphone-status-bar" aria-hidden="true">
        <span>9:41</span>
        <svg
          className="iphone-status-icons"
          viewBox="0 0 54 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1 13V10.5C1 9.7 1.7 9 2.5 9S4 9.7 4 10.5V13M6 13V8C6 7.2 6.7 6.5 7.5 6.5S9 7.2 9 8V13M11 13V5.5C11 4.7 11.7 4 12.5 4S14 4.7 14 5.5V13"
            fill="currentColor"
          />
          <path
            d="M21 6.2C24.3 3.2 29.7 3.2 33 6.2L27 13L21 6.2Z"
            fill="currentColor"
          />
          <rect
            x="38"
            y="3.5"
            width="13"
            height="9"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect x="40" y="5.5" width="8.5" height="5" rx="1" fill="currentColor" />
          <path d="M52 6.5V9.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="iphone-dynamic-island" aria-hidden="true" />
    </>
  );
}

function AppTabBar({ activeIndex }: { activeIndex: FeatureIndex }) {
  const { tabs } = useCopy();

  return (
    <div className="iphone-tab-bar" aria-hidden="true">
      {tabs.map((label, index) => {
        const Icon = tabIcons[index];
        return (
          <div
            className={`iphone-tab${index === activeIndex ? " is-active" : ""}`}
            key={label}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

function CourseScreen() {
  const t = useCopy().course;
  const statuses = ["done", "done", "current", "locked", "locked"];
  const lessons = t.lessons.map((title, index) => ({
    title,
    status: statuses[index],
  }));

  return (
    <div
      className="iphone-app-screen iphone-app-screen--course"
      role="img"
      aria-label={t.aria}
    >
      <StatusBar />
      <div className="iphone-screen-content course-content">
        <h3>{t.title}</h3>
        <p className="course-module">{t.module}</p>
        <article className="current-lesson">
          <div className="lesson-thumbnail" aria-hidden="true">
            <Play size={22} fill="white" strokeWidth={1.5} />
          </div>
          <div className="current-lesson-copy">
            <span className="current-lesson-label">{t.currentLabel}</span>
            <strong>{t.lesson}</strong>
            <span>{t.lessonTitle}</span>
            <small>18 min</small>
          </div>
          <span className="resume-pill">{t.resume}</span>
        </article>
        <div className="course-lesson-list">
          {lessons.map((lesson) => (
            <div className="course-lesson-row" key={lesson.title}>
              {lesson.status === "done" ? (
                <Check className="lesson-status lesson-status--done" size={16} />
              ) : lesson.status === "current" ? (
                <span className="lesson-status-dot" />
              ) : (
                <LockKeyhole
                  className="lesson-status lesson-status--locked"
                  size={14}
                />
              )}
              <span className="course-lesson-title">{lesson.title}</span>
              {lesson.status === "current" && (
                <small className="lesson-current-label">{t.rowCurrent}</small>
              )}
            </div>
          ))}
        </div>
      </div>
      <AppTabBar activeIndex={0} />
    </div>
  );
}

function CameraScreen() {
  const t = useCopy().camera;

  return (
    <div
      className="iphone-app-screen iphone-app-screen--camera"
      role="img"
      aria-label={t.aria}
    >
      <StatusBar />
      <Image
        src="/images/contatore.jpg"
        alt=""
        fill
        sizes="340px"
        className="camera-photo"
      />
      <div className="camera-photo-shade" aria-hidden="true" />
      <div className="camera-top-pill">{t.pill}</div>
      <div className="camera-focus">
        <span className="camera-detected">{t.detected}</span>
        <div className="camera-frame" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="camera-controls">
        <p>{t.hint}</p>
        <div className="camera-shutter" aria-hidden="true">
          <span />
        </div>
        <span className="camera-mode">{t.mode}</span>
      </div>
      <AppTabBar activeIndex={1} />
    </div>
  );
}

function CoachScreen() {
  const t = useCopy().coach;

  return (
    <div
      className="iphone-app-screen iphone-app-screen--coach"
      role="img"
      aria-label={t.aria}
    >
      <StatusBar />
      <div className="iphone-screen-content coach-content">
        <header className="coach-header">
          <h3>{t.title}</h3>
          <span className="coach-online-dot" />
          <span>Online</span>
        </header>
        <div className="coach-messages">
          <div className="coach-message coach-message--user coach-message--with-photo">
            <Image
              src="/images/contatore.jpg"
              alt=""
              width={39}
              height={39}
              className="coach-photo-thumb"
            />
            <span>{t.messages[0]}</span>
          </div>
          <div className="coach-message coach-message--coach">
            {t.messages[1]}
          </div>
          <div className="coach-message coach-message--user">
            {t.messages[2]}
          </div>
          <div className="coach-message coach-message--coach">
            {t.messages[3]}
          </div>
        </div>
        <div className="coach-input">
          <span>{t.input}</span>
          <Mic size={17} aria-hidden="true" />
        </div>
      </div>
      <AppTabBar activeIndex={2} />
    </div>
  );
}

function ProgressScreen() {
  const t = useCopy().progress;
  const heights = ["38%", "55%", "44%", "78%", "62%", "35%", "48%"];
  const bars = t.days.map((day, index) => ({
    day,
    height: heights[index],
    today: index === 3,
  }));

  return (
    <div
      className="iphone-app-screen iphone-app-screen--progress"
      role="img"
      aria-label={t.aria}
    >
      <StatusBar />
      <div className="iphone-screen-content progress-content">
        <h3>{t.title}</h3>
        <div className="progress-ring">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="progress-ring-track" cx="60" cy="60" r="52" />
            <circle
              className="progress-ring-value"
              cx="60"
              cy="60"
              r="52"
              strokeDasharray="326.7"
              strokeDashoffset="186.2"
            />
          </svg>
          <div className="progress-ring-label">
            <strong>{t.ring}</strong>
            <span>{t.ringLabel}</span>
          </div>
        </div>
        <p className="progress-remaining">{t.remaining}</p>
        <div className="progress-stats">
          <div>
            <strong>34</strong>
            <span>{t.exercises}</span>
          </div>
          <div>
            <strong>26 h</strong>
            <span>{t.practice}</span>
          </div>
        </div>
        <section className="weekly-progress">
          <h4>{t.week}</h4>
          <div className="weekly-chart">
            {bars.map(({ day, height, today }, index) => (
              <div className="weekly-bar-column" key={`${day}-${index}`}>
                <span
                  className={`weekly-bar${today ? " is-today" : ""}`}
                  style={{ height }}
                />
                <small>{day}</small>
              </div>
            ))}
          </div>
        </section>
        <div className="next-milestone">
          <span>{t.milestoneLabel}</span>
          <strong>{t.milestone}</strong>
        </div>
      </div>
      <AppTabBar activeIndex={3} />
    </div>
  );
}

const screens = [CourseScreen, CameraScreen, CoachScreen, ProgressScreen] as const;

function IPhoneFrame({ activeIndex }: { activeIndex: FeatureIndex }) {
  const Screen = screens[activeIndex];

  return (
    <div className="iphone-frame">
      <span className="iphone-side-button iphone-side-button--action" />
      <span className="iphone-side-button iphone-side-button--volume-up" />
      <span className="iphone-side-button iphone-side-button--volume-down" />
      <span className="iphone-side-button iphone-side-button--power" />
      <div className="iphone-bezel">
        <div className="iphone-screen" key={activeIndex}>
          <Screen />
        </div>
      </div>
    </div>
  );
}

export default function IPhoneShowcase({ lang }: { lang: Lang }) {
  const { features, featureNav } = copy[lang];
  const [activeIndex, setActiveIndex] = useState<FeatureIndex>(0);
  const triggers = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLDivElement).dataset.featureIndex,
            );
            if (index >= 0 && index < screens.length) {
              setActiveIndex(index as FeatureIndex);
            }
          }
        });
      },
      { threshold: 0.5 },
    );

    triggers.current.forEach((trigger) => {
      if (trigger) observer.observe(trigger);
    });

    return () => observer.disconnect();
  }, []);

  function scrollToFeature(index: FeatureIndex) {
    const trigger = triggers.current[index];
    if (!trigger) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const top = window.scrollY + trigger.getBoundingClientRect().top;
    window.scrollTo({
      top,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <LangContext value={lang}>
    <div className="iphone-showcase">
      <div className="iphone-showcase-desktop">
        <div className="iphone-showcase-scroll">
          <div className="iphone-showcase-sticky">
            <div className="iphone-showcase-grid">
              <div className="iphone-feature-copy" key={activeIndex}>
                <h3>{features[activeIndex].title}</h3>
                <p>{features[activeIndex].description}</p>
              </div>
              <div className="iphone-feature-device">
                <IPhoneFrame activeIndex={activeIndex} />
              </div>
              <nav className="iphone-feature-nav" aria-label={featureNav}>
                {features.map((feature, index) => (
                  <button
                    className={
                      index === activeIndex
                        ? "iphone-feature-step is-active"
                        : "iphone-feature-step"
                    }
                    key={feature.label}
                    type="button"
                    aria-current={index === activeIndex ? "step" : undefined}
                    onClick={() => scrollToFeature(index as FeatureIndex)}
                  >
                    {feature.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
          <div className="iphone-showcase-triggers" aria-hidden="true">
            {features.map((feature, index) => (
              <div
                className="iphone-showcase-trigger"
                data-feature-index={index}
                key={feature.label}
                ref={(element) => {
                  triggers.current[index] = element;
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="iphone-showcase-mobile">
        {features.map((feature, index) => {
          const featureIndex = index as FeatureIndex;
          return (
            <article className="iphone-mobile-feature" key={feature.label}>
              <div className="iphone-mobile-copy">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
              <IPhoneFrame activeIndex={featureIndex} />
            </article>
          );
        })}
      </div>
    </div>
    </LangContext>
  );
}
