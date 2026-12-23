export function FigmaIcon({ className = "w-6 h-6" }) {
  return (
    <img
      src="/tool-logos/figma-color.svg"
      alt=""
      aria-hidden="true"
      width="24"
      height="24"
      decoding="async"
      title="Figma logo"
      className={`${className} object-contain`}
    />
  );
}

export function FigJamIcon({ className = "w-6 h-6" }) {
  return (
    <img
      src="/tool-logos/figma-color.svg"
      alt=""
      aria-hidden="true"
      width="24"
      height="24"
      decoding="async"
      title="FigJam logo"
      className={`${className} object-contain`}
    />
  );
}

export function CanvaIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M14.2 16.5c-2.4 0-3.9-1.5-3.9-3.9 0-2.8 1.9-4.8 4.5-4.8 1.4 0 2.5.6 3 1.5l-1.3.8c-.4-.6-.9-.9-1.7-.9-1.6 0-2.7 1.4-2.7 3.4 0 1.6 1 2.6 2.4 2.6.9 0 1.5-.4 2-1l1.1.9c-.8 1.1-1.8 1.4-3.4 1.4z" fill="var(--color-bg)" />
    </svg>
  );
}

export function ClaudeIcon({ className = "w-6 h-6" }) {
  return (
    <img
      src="/tool-logos/claude-ai.svg"
      alt=""
      aria-hidden="true"
      width="24"
      height="24"
      decoding="async"
      title="Claude logo"
      className={`${className} object-contain`}
    />
  );
}

export function ChatGPTIcon({ className = "w-6 h-6" }) {
  return (
    <img
      src="/tool-logos/chatgpt-logo.webp"
      alt=""
      aria-hidden="true"
      width="24"
      height="24"
      decoding="async"
      title="ChatGPT logo"
      className={`${className} object-contain`}
    />
  );
}

export function CodexIcon({ className = "w-6 h-6" }) {
  return (
    <img
      src="/tool-logos/codex-logo.svg"
      alt=""
      aria-hidden="true"
      width="24"
      height="24"
      decoding="async"
      title="Codex logo"
      className={`${className} object-contain`}
    />
  );
}

export function GeminiIcon({ className = "w-6 h-6" }) {
  return (
    <img
      src="/tool-logos/google-gemini.webp"
      alt=""
      aria-hidden="true"
      width="24"
      height="24"
      decoding="async"
      title="Google Gemini logo"
      className={`${className} object-contain`}
    />
  );
}

export function NotionIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l11.378-.794c.56-.047.887-.234.607-.793L17.26 1.41c-.42-.607-1.073-.84-2.1-.747L3.106 1.691c-.747.047-.933.42-.56.887l1.913 1.63zm.933 3.687v12.787c0 .887.42 1.167 1.353 1.12l12.45-.747c.933-.046 1.12-.513 1.12-1.353V6.962c0-.793-.326-1.073-1.12-1.026l-12.684.793c-.793.047-1.12.373-1.12 1.166zm11.937 1.493v9.053c0 .513-.327.7-.747.746-.42.047-.7-.14-.98-.513l-4.667-6.906v6.58c0 .513-.28.746-.747.746h-.653c-.467 0-.7-.28-.7-.746V9.434c0-.513.28-.747.747-.747h.84c.467 0 .84.187 1.12.607l4.48 6.72V9.387c0-.513.28-.747.747-.747h.807c.466 0 .753.28.753.747v.001z" />
    </svg>
  );
}

export function VSCodeIcon({ className = "w-6 h-6" }) {
  return (
    <img
      src="/tool-logos/vscode-logo.webp"
      alt=""
      aria-hidden="true"
      width="24"
      height="24"
      decoding="async"
      title="Visual Studio Code logo"
      className={`${className} object-contain`}
    />
  );
}

export function getToolIcon(name, className = "w-6 h-6") {
  switch (name.toLowerCase()) {
    case "figma":
      return <FigmaIcon className={className} />;
    case "figjam":
      return <FigJamIcon className={className} />;
    case "figma & figjam":
      return (
        <div className="flex items-center gap-1.5">
          <FigmaIcon className={className} />
          <FigJamIcon className={className} />
        </div>
      );
    case "canva":
      return <CanvaIcon className={className} />;
    case "claude":
      return <ClaudeIcon className={className} />;
    case "chatgpt":
      return <ChatGPTIcon className={className} />;
    case "google gemini":
    case "gemini":
      return <GeminiIcon className={className} />;
    case "notion":
      return <NotionIcon className={className} />;
    case "vs code":
    case "vscode":
      return <VSCodeIcon className={className} />;
    default:
      return null;
  }
}
