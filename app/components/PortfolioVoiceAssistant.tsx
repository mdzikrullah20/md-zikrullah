'use client';

import React, { useEffect, useRef, useState } from 'react';
import { selectAssistantVoice } from './assistantVoice';
import PortfolioLink from "./PortfolioLink";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  X,
  Maximize2,
  Minimize2,
  Bot,
  RotateCcw,
  ArrowUpRight,
  AudioLines,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
} from 'lucide-react';

import {
  INITIAL_GREETING, formatForSpeech, generateAssistantReply,
  getContextualSuggestions, typingFrames, type MemoryState,
} from '../data/portfolioAssistant';

const UK_LOCALE = 'en-GB';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtorLike = new () => SpeechRecognitionLike;

function renderFormattedText(text: string, streaming: boolean) {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? 'pva-msg mt-3' : ''}>
        {parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong
                key={partIdx}
                className="font-semibold text-gray-950 dark:text-white"
              >
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <React.Fragment key={partIdx}>{part}</React.Fragment>;
        })}
        {streaming && lineIdx === lines.length - 1 && (
          <span aria-hidden="true" className="ml-1 inline-block h-4 w-1 animate-pulse bg-[#FFAF00] align-middle" />
        )}
      </p>
    );
  });
}

export default function PortfolioVoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [liveVoiceMode, setLiveVoiceMode] = useState(false);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Record<number, 'up' | 'down'>>({});
  const [memory, setMemory] = useState<MemoryState>({
    activeTopic: null,
    greetingIdx: 0,
    unknownIdx: 0,
  });
  const [messages, setMessages] = useState<
    Array<{
      role: 'user' | 'assistant';
      text: string;
      link: { label: string; href: string } | null;
    }>
  >([
    {
      role: 'assistant',
      text: INITIAL_GREETING,
      link: null,
    },
  ]);

  const memoryRef = useRef(memory);
  const pendingVoice = useRef<AbortController | null>(null);
  const stopSpeech = () => {
    pendingVoice.current?.abort();
    pendingVoice.current = null;
    window.speechSynthesis?.cancel();
  };

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);
  const liveVoiceRef = useRef(false);
  const streamTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finalTranscriptRef = useRef('');
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    liveVoiceRef.current = liveVoiceMode;
  }, [liveVoiceMode]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isFullScreen, isTyping]);

  useEffect(() => {
    // Start loading the browser's voice list before the first reply.
    window.speechSynthesis?.getVoices();
    return () => {
      if (streamTimerRef.current) clearTimeout(streamTimerRef.current);
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (typeof window !== 'undefined') {
        stopSpeech();
      }
      recognitionRef.current?.stop?.();
    };
  }, []);

  const submitSpokenSentence = (spokenText: string) => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    const cleaned = spokenText.trim();
    finalTranscriptRef.current = '';
    try {
      recognitionRef.current?.stop?.();
    } catch {
      // ignore
    }
    setIsListening(false);
    if (cleaned) {
      handleSend(cleaned);
    }
  };

  const startListeningFullUtterance = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: SpeechRecognitionCtorLike })
        .SpeechRecognition ||
      (
        window as unknown as {
          webkitSpeechRecognition?: SpeechRecognitionCtorLike;
        }
      ).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setLiveVoiceMode(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Voice recognition is not supported in this browser. Please type your question below.',
          link: null,
        },
      ]);
      return;
    }

    try {
      recognitionRef.current?.stop?.();
    } catch {
      // ignore
    }

    finalTranscriptRef.current = '';
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = UK_LOCALE;
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

      let interim = '';
      let finalChunk = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0]?.transcript || '';
        if (event.results[i].isFinal) {
          finalChunk += transcript + ' ';
        } else {
          interim += transcript;
        }
      }

      if (finalChunk.trim()) {
        finalTranscriptRef.current = `${finalTranscriptRef.current} ${finalChunk}`.trim();
      }

      const livePreview = `${finalTranscriptRef.current} ${interim}`.trim();
      setInput(livePreview);

      silenceTimerRef.current = setTimeout(() => {
        const completeText = livePreview || finalTranscriptRef.current;
        if (completeText.trim()) {
          submitSpokenSentence(completeText);
        }
      }, 1400);
    };

    recognition.onerror = () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      setIsListening(false);
    };

    recognition.onend = () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      const pending = finalTranscriptRef.current.trim();
      if (pending) {
        finalTranscriptRef.current = '';
        setIsListening(false);
        handleSend(pending);
      } else {
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const speakText = (
    text: string,
    options: { autoContinueCall?: boolean; force?: boolean } = {}
  ) => {
    const { autoContinueCall = false, force = false } = options;

    if (
      (!force && !voiceEnabled) ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      if (autoContinueCall && liveVoiceRef.current) {
        setTimeout(() => startListeningFullUtterance(), 350);
      }
      return;
    }

    stopSpeech();
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(formatForSpeech(text));
    utterance.rate = 0.98;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      if (autoContinueCall && liveVoiceRef.current) {
        setTimeout(() => startListeningFullUtterance(), 350);
      }
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    const play = () => {
      pendingVoice.current?.abort();
      pendingVoice.current = null;
      const voice = selectAssistantVoice(synth.getVoices(), text);
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || UK_LOCALE;
      synth.speak(utterance);
    };

    if (synth.getVoices().length) {
      play();
    } else {
      // Some browsers populate voices asynchronously on first use.
      const controller = new AbortController();
      pendingVoice.current = controller;
      synth.addEventListener('voiceschanged', play, { signal: controller.signal });
      const fallback = window.setTimeout(play, 900);
      controller.signal.addEventListener('abort', () => window.clearTimeout(fallback));
    }
  };

  const streamAssistantMessage = (
    fullText: string,
    link: { label: string; href: string } | null,
    autoSpeakInCall: boolean
  ) => {
    if (streamTimerRef.current) clearTimeout(streamTimerRef.current);

    setIsTyping(true);
    setMessages((prev) => [...prev, { role: 'assistant', text: '', link: null }]);

    if (autoSpeakInCall) speakText(fullText, { autoContinueCall: true });

    const frames = typingFrames(fullText);
    let index = 0;
    let visible = '';
    const reveal = () => {
      visible += frames[index++];
      const done = index === frames.length;
      const text = visible;
      setMessages(prev => [
        ...prev.slice(0, -1),
        { role: 'assistant', text, link: done ? link : null },
      ]);
      if (done) {
        streamTimerRef.current = null;
        setIsTyping(false);
        return;
      }
      const pause = frames[index].startsWith('\n') ? 380 : 105;
      streamTimerRef.current = setTimeout(reveal, pause);
    };
    streamTimerRef.current = setTimeout(reveal, 170);
  };

  const handleOpenAssistant = () => {
    setIsOpen(true);
  };

  const handleSend = (overrideText?: string) => {
    const query = (overrideText ?? input).trim();
    if (!query || streamTimerRef.current) return;

    const { reply, link, memory: nextMemory } = generateAssistantReply(
      query,
      memoryRef.current
    );
    memoryRef.current = nextMemory;
    setMemory(nextMemory);
    setMessages((prev) => [...prev, { role: 'user', text: query, link: null }]);
    setInput('');
    streamAssistantMessage(reply, link, liveVoiceRef.current);
  };

  const toggleSingleMic = () => {
    if (isListening) {
      const currentSpoken = input || finalTranscriptRef.current;
      if (currentSpoken.trim()) {
        submitSpokenSentence(currentSpoken);
      } else {
        recognitionRef.current?.stop?.();
        setIsListening(false);
      }
      return;
    }
    startListeningFullUtterance();
  };

  const toggleLiveVoiceChat = () => {
    const next = !liveVoiceMode;
    setLiveVoiceMode(next);
    if (next) {
      setVoiceEnabled(true);
      const intro =
        "I'm listening. Speak your question and I'll answer once you finish.";
      setMessages((prev) => [...prev, { role: 'assistant', text: intro, link: null }]);
      speakText(intro, { autoContinueCall: true });
    } else {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      recognitionRef.current?.stop?.();
      setIsListening(false);
      if (typeof window !== 'undefined') {
        stopSpeech();
      }
      setIsSpeaking(false);
    }
  };

  const handleResetChat = () => {
    if (streamTimerRef.current) clearTimeout(streamTimerRef.current);
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    if (typeof window !== 'undefined') stopSpeech();
    setIsTyping(false);
    setIsSpeaking(false);
    streamTimerRef.current = null;
    memoryRef.current = { activeTopic: null, greetingIdx: 0, unknownIdx: 0 };
    setMemory(memoryRef.current);
    setMessages([{ role: 'assistant', text: INITIAL_GREETING, link: null }]);
    setFeedback({});
    setCopiedIdx(null);
  };

  const handleCopyMessage = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\*\*/g, ''));
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1600);
    } catch {
      // clipboard not available
    }
  };

  const handleFeedback = (idx: number, value: 'up' | 'down') => {
    setFeedback((prev) => {
      const next = { ...prev };
      if (next[idx] === value) delete next[idx];
      else next[idx] = value;
      return next;
    });
  };

  // Chat message ke niche diya gaya voice button click karne par hi bolega
  const handleSpeakMessage = (text: string) => {
    if (isSpeaking && typeof window !== 'undefined') {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    speakText(text, { autoContinueCall: false, force: true });
  };

  const suggestions = getContextualSuggestions(memory.activeTopic);
  const isFreshChat = messages.length <= 1;
  const voiceActive = isSpeaking || isListening;
  const fsPad = isFullScreen ? 'sm:px-[max(1rem,calc((100%-48rem)/2))]' : '';

  const statusText = isListening
    ? 'Listening...'
    : isTyping
      ? 'Typing...'
      : isSpeaking
        ? 'Speaking...'
        : 'Online';

  const circleBtn =
    'flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] dark:bg-white/10 dark:text-gray-200 dark:hover:bg-white/20 cursor-pointer';

  const actionBtn =
    'flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer';

  const closeAssistant = () => {
    setIsOpen(false);
    setIsFullScreen(false);
    setLiveVoiceMode(false);
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    recognitionRef.current?.stop?.();
    if (typeof window !== 'undefined') stopSpeech();
  };

  const toggleMute = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (!next && typeof window !== 'undefined') {
      stopSpeech();
      setIsSpeaking(false);
    }
  };

  return (
    <div
      className={
        isOpen && isFullScreen
          ? 'fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm sm:p-6'
          : 'fixed bottom-3 right-3 z-[9999] sm:bottom-6 sm:right-6'
      }
    >
      <style>{`
        @keyframes pva-pop { from { opacity: 0; transform: translateY(16px) scale(.96); } to { opacity: 1; transform: none; } }
        @keyframes pva-msg { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes pva-ring { 0% { transform: scale(1); opacity: .5; } 100% { transform: scale(1.65); opacity: 0; } }
        .pva-pop { animation: pva-pop .28s cubic-bezier(.2,.8,.2,1); transform-origin: bottom right; }
        .pva-msg { animation: pva-msg .22s ease-out; }
        .pva-ring { animation: pva-ring 2.4s ease-out infinite; }
        .pva-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .pva-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,120,.35); border-radius: 999px; }
        .pva-hide-scroll { scrollbar-width: none; }
        .pva-hide-scroll::-webkit-scrollbar { display: none; }
        @media (prefers-reduced-motion: reduce) {
          .pva-pop, .pva-msg, .pva-ring { animation: none !important; }
        }
      `}</style>

      {!isOpen ? (
        <button
          type="button"
          onClick={handleOpenAssistant}
          aria-label="Open Zikrullah's AI Chat & Voice Assistant"
          className="group relative inline-flex h-14 items-center rounded-full bg-[#FFAF00] p-3 text-sm font-bold text-black shadow-xl shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/70 cursor-pointer"
        >
          <span
            className="pva-ring pointer-events-none absolute inset-0 rounded-full bg-[#FFAF00]"
            aria-hidden="true"
          />
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-black text-[#FFAF00]">
            <Bot size={18} />
          </span>
        </button>
      ) : (
        <div
          className={`pva-pop flex flex-col overflow-hidden border shadow-2xl shadow-black/30 ${
            liveVoiceMode
              ? 'border-white/10 bg-black text-white'
              : 'border-gray-200 bg-white text-gray-900 dark:border-white/10 dark:bg-black dark:text-white'
          } ${
            isFullScreen
              ? 'h-full w-full max-w-5xl rounded-2xl sm:rounded-3xl'
              : 'h-[min(640px,calc(100dvh-5rem))] w-[calc(100vw-1.5rem)] rounded-[28px] sm:w-[420px]'
          }`}
        >
          {liveVoiceMode ? (
            /* ---------------- Live voice screen ---------------- */
            <>
              <div className="flex items-center justify-between p-4">
                <button
                  type="button"
                  onClick={toggleLiveVoiceChat}
                  aria-label="Back to chat"
                  title="Back to chat"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer"
                >
                  <MessageSquare size={17} />
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={voiceEnabled ? 'Mute voice' : 'Unmute voice'}
                  title={voiceEnabled ? 'Mute voice' : 'Unmute voice'}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer"
                >
                  {voiceEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
                </button>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6">
                <div
                  className={`pva-orb-wrap relative h-44 w-44 sm:h-52 sm:w-52 ${
                    voiceActive ? 'is-active' : ''
                  } ${isSpeaking ? 'is-speaking' : ''}`}
                  role="img"
                  aria-label={voiceActive ? 'Voice assistant is active' : 'Voice assistant is idle'}
                >
                  <style>{`
                    .pva-orb-wrap { position: relative; display: flex; align-items: center; justify-content: center; }

                    /* soft outer glow */
                    .pva-orb-glow {
                      position: absolute; inset: -22%;
                      border-radius: 50%;
                      background: radial-gradient(circle, rgba(40,90,255,.55) 0%, rgba(40,90,255,.18) 45%, transparent 70%);
                      filter: blur(14px);
                      animation: pva-orb-breathe 5s ease-in-out infinite;
                    }

                    /* the liquid body */
                    .pva-orb-body {
                      position: relative; width: 82%; height: 82%;
                      overflow: hidden;
                      background: radial-gradient(circle at 50% 52%, #01030f 0%, #020718 52%, rgba(22,60,255,.38) 82%, #2b5dff 100%);
                      box-shadow:
                        0 0 26px 4px rgba(40,90,255,.6),
                        inset 0 0 22px 5px rgba(46,98,255,.85),
                        inset 0 0 60px 6px rgba(20,50,230,.35);
                      border-radius: 58% 42% 52% 48% / 46% 56% 44% 54%;
                      animation:
                        pva-orb-morph 9s ease-in-out infinite,
                        pva-orb-breathe 5s ease-in-out infinite;
                    }

                    /* bright blue blob (top right) and violet blob (bottom left) orbit inside */
                    .pva-orb-spin { position: absolute; inset: 0; }
                    .pva-orb-spin.a { animation: pva-orb-rot 14s linear infinite; }
                    .pva-orb-spin.b { animation: pva-orb-rot 18s linear infinite reverse; }
                    .pva-orb-blob {
                      position: absolute; border-radius: 50%; filter: blur(14px);
                    }
                    .pva-orb-blob.blue {
                      width: 46%; height: 46%; top: 6%; right: 6%;
                      background: radial-gradient(circle, #2f7bff 0%, rgba(30,100,255,.55) 45%, transparent 72%);
                    }
                    .pva-orb-blob.violet {
                      width: 40%; height: 40%; bottom: 6%; left: 8%;
                      background: radial-gradient(circle, #9a55ff 0%, rgba(110,70,255,.55) 45%, transparent 72%);
                    }

                    /* ACTIVE: faster, bigger, beating */
                    .pva-orb-wrap.is-active .pva-orb-body {
                      animation:
                        pva-orb-morph 2.6s ease-in-out infinite,
                        pva-orb-beat .85s ease-in-out infinite;
                    }
                    .pva-orb-wrap.is-speaking .pva-orb-body { animation-duration: 2.2s, .7s; }
                    .pva-orb-wrap.is-active .pva-orb-glow { animation: pva-orb-beat .85s ease-in-out infinite; }
                    .pva-orb-wrap.is-active .pva-orb-spin.a { animation-duration: 4.5s; }
                    .pva-orb-wrap.is-active .pva-orb-spin.b { animation-duration: 6s; }

                    @keyframes pva-orb-morph {
                      0%, 100% { border-radius: 58% 42% 52% 48% / 46% 56% 44% 54%; }
                      25%      { border-radius: 46% 54% 44% 56% / 58% 44% 56% 42%; }
                      50%      { border-radius: 54% 46% 58% 42% / 44% 52% 48% 56%; }
                      75%      { border-radius: 44% 56% 48% 52% / 54% 46% 54% 46%; }
                    }
                    @keyframes pva-orb-rot { to { transform: rotate(360deg); } }
                    @keyframes pva-orb-breathe {
                      0%, 100% { transform: scale(1); }
                      50%      { transform: scale(1.04); }
                    }
                    @keyframes pva-orb-beat {
                      0%, 100% { transform: scale(1); }
                      30%      { transform: scale(1.1); }
                      60%      { transform: scale(.97); }
                    }

                    @media (prefers-reduced-motion: reduce) {
                      .pva-orb-glow, .pva-orb-body, .pva-orb-spin { animation: none !important; }
                    }
                  `}</style>

                  <span className="pva-orb-glow" aria-hidden="true" />
                  <div className="pva-orb-body" aria-hidden="true">
                    <span className="pva-orb-spin a">
                      <span className="pva-orb-blob blue" />
                    </span>
                    <span className="pva-orb-spin b">
                      <span className="pva-orb-blob violet" />
                    </span>
                  </div>
                </div>

                <div className="min-h-[3.5rem] max-w-xs text-center" aria-live="polite">
                  <p className="text-sm font-semibold text-white">
                    {isSpeaking
                      ? 'Speaking...'
                      : isListening
                        ? 'Listening...'
                        : isTyping
                          ? 'Thinking...'
                          : 'Tap the mic to talk'}
                  </p>
                  {isListening && input && (
                    <p className="mt-1 line-clamp-2 text-xs text-gray-400">{input}</p>
                  )}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2 p-3 pb-4"
              >
                <div className="flex h-12 min-w-0 flex-1 items-center rounded-full bg-white/10 px-4">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    aria-label="Type your question"
                    placeholder="Ask Zikrullah's AI"
                    className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={toggleSingleMic}
                  aria-label={isListening ? 'Stop and send' : 'Start talking'}
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer ${
                    isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {isListening ? <Mic size={19} /> : <MicOff size={19} />}
                </button>
                <button
                  type="button"
                  onClick={toggleLiveVoiceChat}
                  aria-label="End voice chat"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </form>
            </>
          ) : (
            /* ---------------- Chat screen ---------------- */
            <>
              <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">AI Assistant</p>
                  <p className="truncate text-[11px] text-gray-500 dark:text-gray-400" aria-live="polite">
                    {statusText}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleMute}
                    title={voiceEnabled ? 'Mute voice' : 'Unmute voice'}
                    aria-label={voiceEnabled ? 'Mute voice' : 'Unmute voice'}
                    className={circleBtn}
                  >
                    {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetChat}
                    title="Reset conversation"
                    aria-label="Reset conversation"
                    className={circleBtn}
                  >
                    <RotateCcw size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFullScreen((prev) => !prev)}
                    title={isFullScreen ? 'Exit full screen' : 'Expand full screen'}
                    aria-label={isFullScreen ? 'Exit full screen' : 'Expand full screen'}
                    className={`${circleBtn} hidden sm:flex`}
                  >
                    {isFullScreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                  </button>
                  <button
                    type="button"
                    onClick={closeAssistant}
                    aria-label="Close assistant"
                    className={circleBtn}
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>

              {/* Conversation */}
              <div
                className={`pva-scroll flex-1 space-y-6 overflow-y-auto px-4 py-4 ${fsPad} ${
                  isFullScreen ? 'text-base' : 'text-[15px]'
                }`}
              >
                {messages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  const isStreamingThis = isTyping && idx === messages.length - 1 && !isUser;

                  if (isUser) {
                    return (
                      <div key={idx} className="pva-msg flex justify-end">
                        <div className="max-w-[85%] rounded-3xl bg-[#FFAF00] px-4 py-2.5 font-medium leading-snug text-black">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={idx} className="pva-msg">
                      <div className="break-words leading-6 text-gray-900 dark:text-gray-100">
                        {renderFormattedText(msg.text, isStreamingThis)}
                      </div>

                      {msg.link && (
                        <div className="mt-3">
                          <PortfolioLink
                            href={msg.link.href}
                            onClick={() => {
                              setIsOpen(false);
                              setIsFullScreen(false);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-[#FFAF00]/60 bg-[#FFAF00]/10 px-3.5 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-[#FFAF00] hover:text-black dark:text-[#FFAF00] dark:hover:text-black"
                          >
                            {msg.link.label}
                            <ArrowUpRight size={13} />
                          </PortfolioLink>
                        </div>
                      )}

                      {!isStreamingThis && msg.text && (
                        <div className="-ml-2 mt-2 flex items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => handleCopyMessage(msg.text, idx)}
                            title="Copy"
                            aria-label="Copy reply"
                            className={actionBtn}
                          >
                            {copiedIdx === idx ? (
                              <Check size={16} className="text-emerald-500" />
                            ) : (
                              <Copy size={16} />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFeedback(idx, 'up')}
                            title="Good reply"
                            aria-label="Good reply"
                            aria-pressed={feedback[idx] === 'up'}
                            className={`${actionBtn} ${
                              feedback[idx] === 'up' ? '!text-amber-600 dark:!text-[#FFAF00]' : ''
                            }`}
                          >
                            <ThumbsUp
                              size={16}
                              className={feedback[idx] === 'up' ? 'fill-current' : ''}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFeedback(idx, 'down')}
                            title="Bad reply"
                            aria-label="Bad reply"
                            aria-pressed={feedback[idx] === 'down'}
                            className={`${actionBtn} ${
                              feedback[idx] === 'down' ? '!text-red-500' : ''
                            }`}
                          >
                            <ThumbsDown
                              size={16}
                              className={feedback[idx] === 'down' ? 'fill-current' : ''}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSpeakMessage(msg.text)}
                            title={isSpeaking ? 'Stop' : 'Read aloud'}
                            aria-label={isSpeaking ? 'Stop reading' : 'Read aloud'}
                            className={actionBtn}
                          >
                            <Volume2 size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Fresh chat: suggestion cards */}
                {isFreshChat && (
                  <div className="pva-msg pt-2">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {suggestions.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => handleSend(question)}
                          className="rounded-2xl border border-gray-200 px-3.5 py-3 text-left text-[13px] font-medium text-gray-700 transition hover:border-[#FFAF00] hover:bg-[#FFAF00]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] dark:border-white/10 dark:text-gray-200 dark:hover:border-[#FFAF00] cursor-pointer"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div ref={listEndRef} />
              </div>

              {/* Follow-up chips */}
              {!isFreshChat && !isTyping && (
                <div className={`pva-hide-scroll flex gap-2 overflow-x-auto px-3 pb-2 ${fsPad}`}>
                  {suggestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => handleSend(question)}
                      className="shrink-0 whitespace-nowrap rounded-full border border-gray-300 px-3 py-1.5 text-[11px] font-medium text-gray-700 transition hover:border-[#FFAF00] hover:text-amber-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] dark:border-white/15 dark:text-gray-200 dark:hover:text-[#FFAF00] cursor-pointer"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className={`px-3 pb-3 pt-1 ${fsPad}`}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-1 rounded-full bg-gray-100 p-1.5 pl-4 transition focus-within:ring-2 focus-within:ring-[#FFAF00]/50 dark:bg-[#1c1c1c]"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    aria-label="Type your question"
                    placeholder={isListening ? 'Listening to your voice...' : 'Ask anything about Zikrullah'}
                    className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-500 dark:placeholder:text-gray-500"
                  />

                  <button
                    type="button"
                    onClick={toggleSingleMic}
                    disabled={isTyping}
                    title={isListening ? 'Done speaking — send now' : 'Speak your question'}
                    aria-label={isListening ? 'Stop and send' : 'Speak your question'}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer ${
                      isListening
                        ? 'animate-pulse bg-red-500 text-white'
                        : 'text-gray-700 hover:bg-black/5 dark:text-gray-200 dark:hover:bg-white/10'
                    }`}
                  >
                    {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                  </button>

                  {input.trim() ? (
                    <button
                      key="send"
                      type="submit"
                      disabled={isTyping}
                      aria-label="Send message"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFAF00] text-black transition hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/60 disabled:opacity-40 cursor-pointer"
                    >
                      <Send size={17} />
                    </button>
                  ) : (
                    <button
                      disabled={isTyping}
                      key="voice"
                      type="button"
                      onClick={toggleLiveVoiceChat}
                      title="Start voice chat"
                      aria-label="Start voice chat"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFAF00] text-black transition hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/60 cursor-pointer"
                    >
                      <AudioLines size={18} />
                    </button>
                  )}
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}