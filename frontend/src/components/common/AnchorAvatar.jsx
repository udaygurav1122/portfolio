import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import TiltCard from "../three/TiltCard";
import { currentExperience } from "../../data/portfolioData";

const base = import.meta.env.BASE_URL;

const INTRO_SEGMENTS = [
  {
    audio: `${base}audio/intro-1.mp3`,
    text: `Hello and welcome! I am Uday Gurav, a Full Stack Developer at NewTechSpot Technology and Electro Services, with around 2 + years of hands-on experience.`,
  },
  {
    audio: `${base}audio/intro-2.mp3`,
    text: "I designed and built a comprehensive School Management System with more than 15 modules, along with an enterprise HRMS platform from the ground up.",
  },
  {
    audio: `${base}audio/intro-3.mp3`,
    text: "I specialize in React.js, Python, Django REST APIs, JWT authentication, and MySQL to turn complex workflows into fast, scalable web applications.",
  },
  {
    audio: `${base}audio/intro-4.mp3`,
    text: "Feel free to explore my live projects, check out my technical skills, or reach out to me on the Contact page.",
  },
];

export default function AnchorAvatar() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [mouthOpen, setMouthOpen] = useState(0);

  const audioRef = useRef(null);
  const activeRef = useRef(true);
  const mutedRef = useRef(false);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setIsSpeaking(false);
    setMouthOpen(0);
  }, []);

  useEffect(() => {
    if (!isSpeaking) {
      setMouthOpen(0);
      return;
    }
    const interval = setInterval(() => {
      setMouthOpen((prev) => (prev + 1) % 4);
    }, 125);
    return () => clearInterval(interval);
  }, [isSpeaking]);

  const playSegment = useCallback(
    (idx = 0) => {
      stopAudio();

      if (!activeRef.current || idx >= INTRO_SEGMENTS.length) {
        setLineIndex(0);
        setIsSpeaking(false);
        return;
      }

      if (mutedRef.current) {
        setLineIndex(idx);
        setIsSpeaking(false);
        return;
      }

      setLineIndex(idx);
      const audio = new Audio(INTRO_SEGMENTS[idx].audio);
      audio.volume = 1.0;
      audioRef.current = audio;

      audio.onplay = () => {
        if (activeRef.current) {
          setIsSpeaking(true);
          setNeedsInteraction(false);
        }
      };

      audio.onended = () => {
        if (activeRef.current) {
          playSegment(idx + 1);
        }
      };

      audio.onerror = () => {
        if (activeRef.current) {
          setIsSpeaking(false);
        }
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          if (activeRef.current) {
            setNeedsInteraction(true);
            setIsSpeaking(false);
          }
        });
      }
    },
    [stopAudio]
  );

  useEffect(() => {
    activeRef.current = true;
    const timer = setTimeout(() => {
      playSegment(0);
    }, 500);

    return () => {
      activeRef.current = false;
      clearTimeout(timer);
      stopAudio();
    };
  }, [playSegment, stopAudio]);

  const handleTogglePlay = () => {
    if (isSpeaking) {
      stopAudio();
    } else {
      mutedRef.current = false;
      setIsMuted(false);
      setNeedsInteraction(false);
      playSegment(lineIndex);
    }
  };

  const handleReplay = () => {
    mutedRef.current = false;
    setIsMuted(false);
    setNeedsInteraction(false);
    playSegment(0);
  };

  const handleToggleMute = () => {
    if (!isMuted) {
      mutedRef.current = true;
      setIsMuted(true);
      stopAudio();
    } else {
      mutedRef.current = false;
      setIsMuted(false);
      playSegment(lineIndex);
    }
  };

  const mouthHeight = !isSpeaking
    ? 3
    : mouthOpen === 0
    ? 4
    : mouthOpen === 1
    ? 11
    : mouthOpen === 2
    ? 7
    : 13;

  return (
    <div className="hero-orbit-stage">
      <div className="hero-orbit-ring" aria-hidden="true" />
      <div className="hero-orbit-ring-2" aria-hidden="true" />

      <TiltCard className="hero-photo-frame" maxTilt={12}>
        <div className="hero-photo-inner avatar-stage-bg">
          <motion.svg
            viewBox="0 0 260 280"
            className="avatar-svg"
            animate={
              isSpeaking
                ? { y: [0, -4, 0, -2, 0], rotate: [0, 1.2, 0, -1.2, 0] }
                : { y: [0, -3, 0] }
            }
            transition={{
              duration: isSpeaking ? 2.2 : 4.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <defs>
              <linearGradient id="suitGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id="glowGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00e5ff" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>

            <circle cx="130" cy="118" r="88" fill="url(#glowGrad)" opacity="0.14" />

            <path
              d="M42 260 C46 205 84 185 130 185 C176 185 214 205 218 260 Z"
              fill="url(#suitGrad)"
              stroke="url(#glowGrad)"
              strokeWidth="2"
            />
            <path d="M108 186 L130 222 L152 186 Z" fill="#e2e8f0" />
            <path d="M124 204 L130 250 L136 204 Z" fill="#00e5ff" opacity="0.85" />

            <rect x="114" y="156" width="32" height="34" rx="12" fill="#d49b76" />
            <ellipse cx="76" cy="118" rx="8" ry="13" fill="#c98d68" />
            <ellipse cx="184" cy="118" rx="8" ry="13" fill="#c98d68" />
            <rect x="78" y="60" width="104" height="114" rx="46" fill="#dfb08c" />

            <path
              d="M76 100 C74 56 104 38 134 40 C166 42 186 62 184 102 C178 76 158 66 130 68 C102 68 84 78 76 100 Z"
              fill="#111827"
            />
            <path
              d="M80 128 C82 162 104 176 130 176 C156 176 178 162 180 128 C170 144 152 154 130 154 C108 154 90 144 80 128 Z"
              fill="#1f2937"
              opacity="0.9"
            />

            <motion.path
              d="M94 96 Q106 91 118 95"
              stroke="#111827"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              animate={isSpeaking ? { y: [0, -2, 0] } : { y: 0 }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <motion.path
              d="M142 95 Q154 91 166 96"
              stroke="#111827"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              animate={isSpeaking ? { y: [0, -2, 0] } : { y: 0 }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />

            <motion.g
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.45, 0.48, 0.51, 1] }}
              style={{ transformOrigin: "130px 108px" }}
            >
              <circle cx="106" cy="108" r="5.5" fill="#0f172a" />
              <circle cx="104.5" cy="106.5" r="1.8" fill="#ffffff" />
              <circle cx="154" cy="108" r="5.5" fill="#0f172a" />
              <circle cx="152.5" cy="106.5" r="1.8" fill="#ffffff" />
            </motion.g>

            <rect
              x="90"
              y="97"
              width="32"
              height="22"
              rx="6"
              fill="rgba(0, 229, 255, 0.08)"
              stroke="#00e5ff"
              strokeWidth="2.2"
            />
            <rect
              x="138"
              y="97"
              width="32"
              height="22"
              rx="6"
              fill="rgba(0, 229, 255, 0.08)"
              stroke="#00e5ff"
              strokeWidth="2.2"
            />
            <line x1="122" y1="107" x2="138" y2="107" stroke="#00e5ff" strokeWidth="2.2" />

            <path
              d="M130 110 L127 125 L133 127"
              stroke="#b77e5a"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />

            <rect
              x="117"
              y={140 - mouthHeight / 2}
              width="26"
              height={mouthHeight}
              rx={mouthHeight / 2}
              fill="#7f1d1d"
              stroke="#fca5a5"
              strokeWidth="1.2"
              style={{ transition: "all 0.09s ease" }}
            />
          </motion.svg>

          <div className="anchor-overlay">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.5rem",
              }}
            >
              <div className="anchor-wave-row" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
                  <motion.span
                    key={bar}
                    className="anchor-wave-bar"
                    animate={
                      isSpeaking
                        ? { scaleY: [0.3, 1.4, 0.5, 1.2, 0.35] }
                        : { scaleY: 0.3 }
                    }
                    transition={
                      isSpeaking
                        ? {
                            duration: 0.65 + (bar % 3) * 0.15,
                            repeat: Infinity,
                            delay: bar * 0.08,
                            ease: "easeInOut",
                          }
                        : { duration: 0.2 }
                    }
                  />
                ))}
              </div>

              <div className="anchor-dots" role="tablist" aria-label="Intro segments">
                {INTRO_SEGMENTS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      mutedRef.current = false;
                      setIsMuted(false);
                      playSegment(i);
                    }}
                    className={`anchor-dot ${lineIndex === i ? "active" : ""}`}
                    aria-label={`Jump to part ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <p className="anchor-caption">
              {needsInteraction
                ? "Click Play Intro to hear Uday's introduction."
                : INTRO_SEGMENTS[lineIndex].text}
            </p>

            <div className="anchor-controls">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="anchor-btn anchor-btn-primary"
                title={isSpeaking ? "Pause introduction" : "Play introduction"}
              >
                {isSpeaking ? <Pause size={13} /> : <Play size={13} />}
                <span>{isSpeaking ? "Pause" : "Play Intro"}</span>
              </button>

              <button
                type="button"
                onClick={handleReplay}
                className="anchor-btn"
                title="Replay from start"
              >
                <RotateCcw size={13} />
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                className="anchor-btn"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
              </button>
            </div>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}
