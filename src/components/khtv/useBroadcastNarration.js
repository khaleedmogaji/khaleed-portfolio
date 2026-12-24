import { useCallback, useEffect, useRef, useState } from "react";

function supportsSpeech() {
  return typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function";
}

function cleanText(element) {
  return (element?.innerText || element?.textContent || "").replace(/\s+/gu, " ").trim();
}

function getRenderedNarration(root) {
  if (!root) return "";
  const welcome = root.querySelector(".kh-welcome-copy");
  if (welcome) {
    return [...welcome.querySelectorAll("h1, h2, p")].map(cleanText).filter(Boolean).join(" ");
  }

  const program = root.querySelector(".kh-program");
  if (!program) return "";
  const workChannel = program.querySelector(".kh-features");
  if (workChannel) {
    const selectedProject = workChannel.querySelector(".kh-feature.is-selected");
    const projects = selectedProject ? [selectedProject] : [...workChannel.querySelectorAll(".kh-feature")];
    const workCopy = selectedProject ? [] : [
      cleanText(program.querySelector("h2")),
      ...[...(program.querySelector(".kh-script-copy")?.querySelectorAll("p") || [])].map(cleanText),
    ];
    const remoteHint = cleanText(program.querySelector(".kh-work-remote-hint"));
    return [...workCopy, remoteHint, ...projects.flatMap(item => [
      cleanText(item.querySelector("h3")),
      ...[...item.querySelectorAll("p")].map(cleanText),
    ])].filter(Boolean).join(" ");
  }

  const parts = [cleanText(program.querySelector("h2"))];
  parts.push(...[...(program.querySelector(".kh-script-copy")?.querySelectorAll("p") || [])].map(cleanText));

  const experienceEntries = [...program.querySelectorAll(".kh-experience-item")];
  experienceEntries.forEach(entry => {
    parts.push(cleanText(entry.querySelector("h3")));
    parts.push(cleanText(entry.querySelector("p")));
  });

  const aboutTools = program.querySelector(".kh-about-tools");
  if (aboutTools) {
    parts.push(cleanText(aboutTools.querySelector("h3")));
    parts.push(...[...aboutTools.querySelectorAll(".kh-about-tool-logos li")]
      .map(item => item.getAttribute("aria-label") || item.dataset.tooltip || "")
      .filter(Boolean));
  }

  const contactEmail = program.querySelector(".kh-contact-email");
  if (contactEmail) parts.push(cleanText(contactEmail));
  return parts.filter(Boolean).join(" ");
}

function splitIntoChunks(text) {
  const sentences = text.match(/[^.!?]+(?:[.!?]+|$)/gu) || [];
  return sentences.flatMap(sentence => {
    const clean = sentence.trim();
    if (clean.length <= 180) return clean ? [clean] : [];
    const words = clean.split(/\s+/u);
    const chunks = [];
    let current = "";
    words.forEach(word => {
      const next = current ? `${current} ${word}` : word;
      if (next.length > 180 && current) {
        chunks.push(current);
        current = word;
      } else current = next;
    });
    if (current) chunks.push(current);
    return chunks;
  });
}

function preferredVoice(synthesis) {
  const maleName = /\b(male|david|daniel|james|guy|mark|george|ryan|oliver|thomas|arthur|alexander|andrew|william|christopher|matthew|michael|richard|john|aaron|ethan|liam|noah|benjamin|samuel|stephen|steve|tom|lee|fred|ralph|robert)\b/i;
  const voices = synthesis.getVoices().filter(voice => /^en(?:-|$)/i.test(voice.lang) && maleName.test(voice.name));
  return voices.find(voice => /^en-ng(?:-|$)/i.test(voice.lang)) ||
    voices.find(voice => /^en-gb(?:-|$)/i.test(voice.lang)) ||
    voices[0] || null;
}

export function useBroadcastNarration(clip, enabled, contentRef, autoPlay = false) {
  const supported = supportsSpeech();
  const synthesisRef = useRef(null);
  const chunksRef = useRef([]);
  const indexRef = useRef(0);
  const generationRef = useRef(0);
  const activeUtteranceRef = useRef(null);
  const primerRef = useRef(null);
  const speechUnlockedRef = useRef(false);
  const statusRef = useRef("idle");
  const hasAutoPlayedRef = useRef(false);
  const autoPlayedClipRef = useRef(clip);
  const volumeRef = useRef(0.7);
  const mutedRef = useRef(false);
  const [status, setStatus] = useState("idle");
  const [volume, updateVolume] = useState(0.7);
  const [muted, updateMuted] = useState(false);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    if (autoPlayedClipRef.current === clip) return;
    autoPlayedClipRef.current = clip;
    hasAutoPlayedRef.current = false;
  }, [clip]);

  useEffect(() => {
    if (!supported) return undefined;
    const synthesis = window.speechSynthesis;
    synthesisRef.current = synthesis;
    setStatus("idle");
    return () => {
      generationRef.current += 1;
      if (activeUtteranceRef.current) synthesis.cancel();
      activeUtteranceRef.current = null;
      synthesisRef.current = null;
    };
  }, [clip, enabled, supported]);

  // Mobile browsers may require the first speech request to happen inside
  // a tap handler, before the TV finishes its tuning animation.
  const unlock = useCallback(() => {
    if (!supported || speechUnlockedRef.current || primerRef.current) return;
    const synthesis = window.speechSynthesis;
    const primer = new window.SpeechSynthesisUtterance(" ");
    primer.volume = 0;
    primer.lang = "en-GB";
    primerRef.current = primer;
    primer.onstart = () => { speechUnlockedRef.current = true; };
    primer.onend = () => {
      speechUnlockedRef.current = true;
      primerRef.current = null;
    };
    primer.onerror = () => { primerRef.current = null; };
    try {
      synthesis.speak(primer);
      window.setTimeout(() => {
        if (primerRef.current === primer && !speechUnlockedRef.current) {
          primerRef.current = null;
          if (!activeUtteranceRef.current) synthesis.cancel();
        }
      }, 1500);
    } catch { primerRef.current = null; }
  }, [supported]);

  const speakNext = useCallback(generation => {
    const synthesis = synthesisRef.current;
    if (!synthesis || generation !== generationRef.current) return;
    const text = chunksRef.current[indexRef.current];
    if (!text) {
      setStatus("ended");
      return;
    }

    const utterance = new window.SpeechSynthesisUtterance(text);
    activeUtteranceRef.current = utterance;
    const voice = preferredVoice(synthesis);
    if (!voice) {
      activeUtteranceRef.current = null;
      setStatus("unavailable");
      return;
    }
    utterance.voice = voice;
    utterance.rate = 0.95;
    utterance.volume = mutedRef.current ? 0 : volumeRef.current;
    utterance.onstart = () => {
      if (generation === generationRef.current) setStatus("playing");
    };
    utterance.onend = () => {
      if (generation !== generationRef.current) return;
      if (activeUtteranceRef.current === utterance) activeUtteranceRef.current = null;
      indexRef.current += 1;
      speakNext(generation);
    };
    utterance.onerror = event => {
      if (generation !== generationRef.current || event.error === "canceled" || event.error === "interrupted") return;
      if (activeUtteranceRef.current === utterance) activeUtteranceRef.current = null;
      setStatus("ended");
    };
    synthesis.speak(utterance);
  }, []);

  const play = useCallback(() => {
    if (!supported || !enabled) return;
    const synthesis = synthesisRef.current;
    if (!synthesis) return;
    if (statusRef.current === "paused" && synthesis.paused) {
      synthesis.resume();
      setStatus("playing");
      return;
    }
    synthesis.cancel();
    generationRef.current += 1;
    chunksRef.current = splitIntoChunks(getRenderedNarration(contentRef.current));
    indexRef.current = 0;
    setStatus("loading");
    speakNext(generationRef.current);
  }, [contentRef, enabled, speakNext, supported]);

  useEffect(() => {
    if (!autoPlay || !enabled || !supported || hasAutoPlayedRef.current) return;
    const timer = window.setTimeout(() => {
      if (hasAutoPlayedRef.current) return;
      hasAutoPlayedRef.current = true;
      play();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [autoPlay, clip, enabled, play, supported]);

  const pause = useCallback(() => {
    if (!supported || !synthesisRef.current) return;
    synthesisRef.current.pause();
    setStatus("paused");
  }, [supported]);

  const replay = useCallback(() => {
    if (!supported || !enabled) return;
    synthesisRef.current?.cancel();
    generationRef.current += 1;
    chunksRef.current = splitIntoChunks(getRenderedNarration(contentRef.current));
    indexRef.current = 0;
    setStatus("loading");
    speakNext(generationRef.current);
  }, [contentRef, enabled, speakNext, supported]);

  const setVolume = useCallback(value => {
    const nextVolume = Math.max(0, Math.min(1, Number(value) || 0));
    volumeRef.current = nextVolume;
    updateVolume(nextVolume);
    if (nextVolume > 0) {
      mutedRef.current = false;
      updateMuted(false);
    }
  }, []);

  const setMuted = useCallback(value => {
    const nextMuted = Boolean(value);
    mutedRef.current = nextMuted;
    updateMuted(nextMuted);

    const synthesis = synthesisRef.current;
    const activeUtterance = activeUtteranceRef.current;
    if (!enabled || !synthesis || !activeUtterance || !["playing", "loading"].includes(statusRef.current)) return;

    // Web Speech applies volume when an utterance starts. Restart only the
    // current sentence so mute/unmute takes effect immediately without losing
    // the rest of the screen narration.
    generationRef.current += 1;
    const restartGeneration = generationRef.current;
    synthesis.cancel();
    setStatus("loading");
    // Chrome may still be dispatching the cancelled utterance when cancel()
    // returns. Queue the replacement sentence just after that cancellation.
    window.setTimeout(() => speakNext(restartGeneration), 40);
  }, [enabled, speakNext]);

  return { supported, status, play, pause, replay, unlock, volume, setVolume, muted, setMuted };
}
