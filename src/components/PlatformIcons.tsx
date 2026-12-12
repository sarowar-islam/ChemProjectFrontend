import { Globe } from 'lucide-react';

interface IconProps {
  className?: string;
}

export function GoogleScholarIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M5.242 13.769L0 9.5 12 0v9.5c-2.977 0-5.548 1.748-6.758 4.269z"
      />
      <path
        fill="#356AC3"
        d="M18.758 13.769L24 9.5 12 0v9.5c2.977 0 5.548 1.748 6.758 4.269z"
      />
      <circle cx="12" cy="17" r="7" fill="#A0C3FF" />
      <path
        fill="#76A7FA"
        d="M12 10a7 7 0 0 1 7 7 7 7 0 0 1-1.69 4.568A7 7 0 0 1 12 17V10z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.38a1.56 1.56 0 0 1 0 3.12zM5.6 10.02h2.68V18.5H5.6v-8.48zm4.36 0h2.57v1.16h.04c.36-.68 1.23-1.4 2.54-1.4 2.71 0 3.21 1.79 3.21 4.11v4.61h-2.68v-4.09c0-.98-.02-2.23-1.36-2.23-1.36 0-1.57 1.06-1.57 2.16v4.16H9.96v-8.48z"
      />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M16.671 15.469l.532-3.469h-3.328V9.749c0-.949.465-1.874 1.956-1.874h1.513V4.922s-1.373-.234-2.686-.234c-2.741 0-4.533 1.662-4.533 4.669V12H7.078v3.469h3.047v8.385a12.11 12.11 0 0 0 3.75 0v-8.385h2.796z"
      />
    </svg>
  );
}

export function OrcidIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#A6CE39" />
      <path
        fill="#FFFFFF"
        d="M7.369 4.375c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.72 3.47h1.44v11.78H6.649V7.845zm5.31 0h3.585c2.616 0 4.239 1.638 4.239 4.097 0 2.476-1.623 4.11-4.239 4.11h-2.146v3.573H11.96V7.845zm1.44 6.78h2.001c1.785 0 2.766-.937 2.766-2.683 0-1.734-.981-2.67-2.766-2.67h-2.001v5.353z"
      />
    </svg>
  );
}

export function ResearchGateIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="3.5" fill="#00CCBB" />
      <path
        fill="#FFFFFF"
        d="M14.72 17.75c-.82 0-1.49-.46-2.2-1.46-.59-.83-1.15-1.73-1.72-2.7-.24.02-.48.03-.73.03-.3 0-.58-.01-.84-.03v2.56c0 .84.12 1.07.98 1.18l.24.03v.38H6.5v-.38l.23-.03c.84-.11.96-.34.96-1.18V9.97c0-.84-.12-1.06-.96-1.18L6.5 8.76v-.38h3.76c1.82 0 3.09.76 3.09 2.38 0 1.24-.75 2.09-1.83 2.52.52.89 1.13 1.83 1.68 2.61.55.77.93 1.13 1.48 1.26l.28.07v.38c-.08.09-.16.15-.24.15zm-4.61-4.79c1.05 0 1.67-.66 1.67-1.91 0-1.35-.73-1.97-1.73-1.97-.36 0-.6.05-.71.15-.08.08-.11.24-.11.53v3.13c.26.05.56.07.88.07zM16.95 9.6c-1.14 0-1.83-.72-1.83-1.9 0-1.26.78-2.06 1.98-2.06.56 0 1.03.14 1.32.35l.15.96-.3.06c-.2-.58-.63-.95-1.2-.95-.7 0-1.14.54-1.14 1.49 0 1.02.45 1.63 1.19 1.63.38 0 .64-.12.74-.28v-.95c0-.38-.07-.45-.63-.52v-.26h1.85v.26c-.4.06-.46.13-.46.51v1.18c-.44.28-1.08.48-1.67.48z"
      />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
      <rect
        x="4.75"
        y="4.75"
        width="14.5"
        height="14.5"
        rx="4.25"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
      />
      <circle
        cx="12"
        cy="12"
        r="3.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
      />
      <circle cx="16.4" cy="7.6" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}

export function TwitterXIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#000000" />
      <path
        fill="#FFFFFF"
        d="M13.53 10.97L18.14 5.6h-1.09l-4 4.65-3.2-4.65H6.17l4.84 7.04-4.84 5.62h1.09l4.23-4.92 3.38 4.92h3.68l-5.02-7.29zm-1.5 1.74l-.49-.7-3.9-5.57h1.68l3.15 4.5.49.7 4.09 5.85h-1.68l-3.34-4.78z"
      />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#181717" />
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 4.5a7.5 7.5 0 0 0-2.37 14.61c.38.07.51-.16.51-.36v-1.26c-2.09.45-2.53-1.01-2.53-1.01-.34-.87-.84-1.1-.84-1.1-.68-.47.05-.46.05-.46.76.05 1.15.78 1.15.78.67 1.15 1.76.82 2.19.63.07-.49.26-.82.48-1.01-1.67-.19-3.42-.83-3.42-3.71 0-.82.29-1.49.78-2.02-.08-.19-.34-.96.07-2 0 0 .63-.2 2.06.77a7.16 7.16 0 0 1 3.76 0c1.43-.97 2.06-.77 2.06-.77.41 1.04.15 1.81.07 2 .48.53.77 1.2.77 2.02 0 2.89-1.76 3.52-3.43 3.71.27.23.51.69.51 1.39v2.06c0 .2.13.43.52.36A7.5 7.5 0 0 0 12 4.5z"
      />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#FF0000"
        d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
      />
      <path fill="#FFFFFF" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M12.02 5.33a6.65 6.65 0 0 0-5.73 10.02l-.76 2.78 2.85-.75a6.64 6.64 0 0 0 3.64 1.08h.01a6.65 6.65 0 0 0 6.65-6.65 6.65 6.65 0 0 0-6.66-6.48zm3.88 9.43c-.17.47-.96.9-1.33.95-.35.05-.79.07-1.28-.08-.3-.09-.68-.22-1.17-.43-2.06-.89-3.41-2.98-3.51-3.12-.1-.13-.84-1.12-.84-2.14s.53-1.52.72-1.73c.19-.21.41-.26.55-.26h.4c.13 0 .3-.05.47.36.17.41.58 1.41.63 1.51.05.1.08.22.02.36-.07.14-.1.22-.2.34-.1.11-.21.25-.3.34-.1.1-.2.21-.09.42.12.2.52.85 1.11 1.38.76.68 1.4.89 1.61.99.2.1.33.08.45-.05.12-.14.52-.61.66-.82.14-.21.28-.17.47-.1.19.07 1.2.57 1.41.67.21.1.35.15.4.24.05.09.05.5-.12.97z"
      />
    </svg>
  );
}

export function TelegramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#26A5E4" />
      <path
        fill="#FFFFFF"
        d="M17.36 7.36l-2.02 9.52c-.15.67-.55.84-1.12.52l-3.09-2.28-1.49 1.43c-.16.16-.3.3-.62.3l.22-3.14 5.71-5.16c.25-.22-.05-.34-.38-.12L7.51 12.9l-3.05-.95c-.66-.21-.67-.66.14-.98l11.91-4.59c.55-.21 1.03.13.85.98z"
      />
    </svg>
  );
}

export function PlatformIcon({
  platform,
  className = 'w-4 h-4',
}: {
  platform: string;
  className?: string;
}) {
  const plat = platform.toLowerCase();
  if (plat.includes('linkedin')) return <LinkedInIcon className={className} />;
  if (plat.includes('facebook')) return <FacebookIcon className={className} />;
  if (plat.includes('instagram')) return <InstagramIcon className={className} />;
  if (plat.includes('twitter') || plat === 'x' || plat.includes('/x'))
    return <TwitterXIcon className={className} />;
  if (plat.includes('github')) return <GitHubIcon className={className} />;
  if (plat.includes('youtube')) return <YouTubeIcon className={className} />;
  if (plat.includes('researchgate'))
    return <ResearchGateIcon className={className} />;
  if (plat.includes('orcid')) return <OrcidIcon className={className} />;
  if (plat.includes('scholar'))
    return <GoogleScholarIcon className={className} />;
  if (plat.includes('whatsapp')) return <WhatsAppIcon className={className} />;
  if (plat.includes('telegram')) return <TelegramIcon className={className} />;
  return <Globe className={className} />;
}
