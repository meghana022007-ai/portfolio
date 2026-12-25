import type { SkillItem } from "@/data/portfolio";
import {
  Accessibility,
  AlignLeft,
  Eye,
  LayoutTemplate,
  Link2,
  Lock,
  MonitorSmartphone,
  Shield,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

interface TechLogoProps {
  iconKey: SkillItem["iconKey"];
  className?: string;
}

/**
 * Authentic brand SVG marks (Simple Icons paths with selective original brand
 * colours for instant recognition on dark surfaces) + Lucide icons for
 * non-brand capabilities.
 */
export function TechLogo({ iconKey, className = "w-6 h-6" }: TechLogoProps) {
  switch (iconKey) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.6" ry="3.85" stroke="#61DAFB" strokeWidth="1.45" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.6"
            ry="3.85"
            stroke="#61DAFB"
            strokeWidth="1.45"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.6"
            ry="3.85"
            stroke="#61DAFB"
            strokeWidth="1.45"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#000000" stroke="#F3F0F7" strokeOpacity="0.45" strokeWidth="1.2" />
          <path d="M8.8 15.8V8.4l8.3 9.9" stroke="#F3F0F7" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.4 8.4v4.6" stroke="#F3F0F7" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            d="M12.9 17.5c.35.58.8 1 1.62 1 .68 0 1.12-.34 1.12-.81 0-.56-.45-.76-1.2-1.09l-.41-.18c-1.19-.51-1.98-1.14-1.98-2.49 0-1.24.94-2.18 2.42-2.18 1.05 0 1.8.36 2.35 1.32l-1.29.83c-.28-.5-.59-.7-1.06-.7-.48 0-.79.3-.79.7 0 .49.31.69 1.02 1l.41.18c1.4.6 2.19 1.21 2.19 2.58 0 1.48-1.16 2.29-2.72 2.29-1.52 0-2.51-.73-2.99-1.69l1.31-.76Zm-5.73.17c.25.44.48.82 1.03.82.52 0 .85-.2.85-1v-5.43h1.6v5.45c0 1.65-.97 2.41-2.38 2.41-1.28 0-2.02-.66-2.4-1.46l1.3-.79Z"
            fill="#101014"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            d="M12.6 13.35v1.45H10.5v6H8.8v-6H6.7v-1.45h5.9Zm1.14 5.69c.38.23.9.41 1.48.41.61 0 .95-.29.95-.69 0-.38-.29-.6-1.02-.88-1.02-.36-1.69-.92-1.69-1.83 0-1.04.87-1.83 2.24-1.83.67 0 1.18.15 1.5.32l-.39 1.25c-.24-.13-.66-.3-1.15-.3-.57 0-.86.27-.86.6 0 .38.33.56 1.11.86 1.08.41 1.6.96 1.6 1.89 0 1.04-.78 1.94-2.4 1.94-.68 0-1.4-.18-1.76-.4l.39-1.37Z"
            fill="#FFFFFF"
            transform="translate(0 -1.6)"
          />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 2.5h16l-1.45 16.3L12 20.8l-6.55-2L4 2.5Z" fill="#E34F26" />
          <path d="M12 4.1v15.1l5.2-1.6L18.35 4.1H12Z" fill="#EF652A" />
          <path
            d="M7.2 6.8h9.6l-.2 2.2H9.4l.2 2.2h6.8l-.6 6.1-3.8 1.1-3.8-1.1-.26-2.9h2.15l.13 1.4 1.78.48 1.78-.48.22-2.2H7.8L7.2 6.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2.8c-2.75 0-4.45 1.15-4.45 3.15v2h4.55v1H5.65C3.8 8.95 2.8 10.2 2.8 12.25s1.02 3.3 2.85 3.3H7.3v-2.05c0-1.65 1.3-2.95 2.95-2.95h4.45c1.3 0 2.35-1.05 2.35-2.35V5.95c0-2-1.95-3.15-5.15-3.15Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.2c2.75 0 4.45-1.15 4.45-3.15v-2h-4.55v-1h6.35c1.85 0 2.85-1.25 2.85-3.3s-1.02-3.3-2.85-3.3H16.7v2.05c0 1.65-1.3 2.95-2.95 2.95H9.3c-1.3 0-2.35 1.05-2.35 2.35v2.25c0 2 1.95 3.15 5.15 3.15Z"
            fill="#FFD43B"
          />
          <circle cx="9.55" cy="5.6" r="0.95" fill="#FFFFFF" />
          <circle cx="14.45" cy="18.4" r="0.95" fill="#101014" />
        </svg>
      );

    case "flask":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9.4 3.5h5.2M10.4 3.5v5.2L5.1 18.2a1.9 1.9 0 0 0 1.66 2.8h10.48a1.9 1.9 0 0 0 1.66-2.8L13.6 8.7V3.5"
            stroke="#F3F0F7"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.7 14.9h8.6l1.55 2.8a.65.65 0 0 1-.57 1H6.72a.65.65 0 0 1-.57-1L7.7 14.9Z" fill="#B4A4D5" fillOpacity="0.45" />
        </svg>
      );

    case "supabase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.5 21.4c-.5.65-1.55.25-1.55-.55v-7.35h7.35c.9 0 1.4 1.08.8 1.78L13.5 21.4Z"
            fill="#3ECF8E"
          />
          <path
            d="M10.5 2.6c.5-.65 1.55-.25 1.55.55v7.35H4.7c-.9 0-1.4-1.08-.8-1.78L10.5 2.6Z"
            fill="#3ECF8E"
            fillOpacity="0.72"
          />
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7.5 2.5H12v6.1H7.5a3.05 3.05 0 0 1 0-6.1Z" fill="#F24E1E" />
          <path d="M12 2.5h4.5a3.05 3.05 0 0 1 0 6.1H12V2.5Z" fill="#FF7262" />
          <path d="M7.5 8.6H12v6.1H7.5a3.05 3.05 0 0 1 0-6.1Z" fill="#A259FF" />
          <circle cx="15.05" cy="11.65" r="3.05" fill="#1ABCFE" />
          <path d="M7.5 14.7H12v3.1a3.05 3.05 0 1 1-4.5-3.1Z" fill="#0ACF83" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.2 11.1 12.9 2.8a1.28 1.28 0 0 0-1.8 0L9.38 4.52l2.18 2.18a1.52 1.52 0 0 1 1.92 1.94l2.1 2.1a1.52 1.52 0 1 1-.91.86l-1.96-1.96v5.16a1.52 1.52 0 1 1-1.25-.04V9.55a1.52 1.52 0 0 1-.82-2L8.48 5.4 2.8 11.1a1.28 1.28 0 0 0 0 1.8l8.3 8.3a1.28 1.28 0 0 0 1.8 0l8.3-8.3a1.28 1.28 0 0 0 0-1.8Z"
            fill="#F05032"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.48.09.65-.2.65-.45v-1.66c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.05-1.39-1.05-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.1-.24-4.32-1.05-4.32-4.69 0-1.04.37-1.88.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.61.97a9.06 9.06 0 0 1 4.76 0c1.81-1.23 2.61-.97 2.61-.97.51 1.31.19 2.28.09 2.52.61.67.98 1.51.98 2.55 0 3.65-2.22 4.45-4.34 4.68.34.3.64.88.64 1.77v2.62c0 .25.17.55.66.45A9.5 9.5 0 0 0 12 2.5Z"
            fill="#F3F0F7"
          />
        </svg>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4 21 19.8H3L12 4Z" fill="#F3F0F7" />
        </svg>
      );

    case "responsive":
      return <MonitorSmartphone className={className + " text-accent"} aria-hidden="true" />;
    case "ui":
      return <LayoutTemplate className={className + " text-accent"} aria-hidden="true" />;
    case "accessibility":
      return <Accessibility className={className + " text-accent"} aria-hidden="true" />;
    case "hierarchy":
      return <AlignLeft className={className + " text-accent"} aria-hidden="true" />;
    case "appsec":
      return <ShieldCheck className={className + " text-accent"} aria-hidden="true" />;
    case "cybersec":
      return <Shield className={className + " text-accent"} aria-hidden="true" />;
    case "phishing":
      return <Link2 className={className + " text-accent"} aria-hidden="true" />;
    case "awareness":
      return <ShieldAlert className={className + " text-accent"} aria-hidden="true" />;
    case "securedev":
      return <Lock className={className + " text-accent"} aria-hidden="true" />;
    default:
      return <Eye className={className + " text-accent"} aria-hidden="true" />;
  }
}
