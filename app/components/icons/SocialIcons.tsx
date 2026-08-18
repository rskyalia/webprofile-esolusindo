/* Brand-colored social media SVG icons */

export function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="130%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="5.5" fill="url(#ig-grad)" />
      <circle cx="12" cy="12" r="4.2" stroke="white" strokeWidth="1.8" fill="none" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="white" />
    </svg>
  );
}

export function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="5.5" fill="#1877F2" />
      <path
        d="M15.5 8H13.5C13.2 8 13 8.2 13 8.5V10H15.5L15.1 12.5H13V19H10.5V12.5H9V10H10.5V8.5C10.5 6.6 11.6 5.5 13.5 5.5H15.5V8Z"
        fill="white"
      />
    </svg>
  );
}

export function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="5.5" fill="#0A66C2" />
      <path d="M7 9.5H9.5V17H7V9.5Z" fill="white" />
      <circle cx="8.25" cy="7.25" r="1.25" fill="white" />
      <path
        d="M11 9.5H13.4V10.6H13.44C13.8 9.9 14.7 9.2 16 9.2C18.5 9.2 19 10.8 19 13V17H16.5V13.5C16.5 12.6 16.5 11.5 15.3 11.5C14.1 11.5 13.9 12.4 13.9 13.4V17H11.4V9.5H11Z"
        fill="white"
      />
    </svg>
  );
}

export function YouTubeIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="5.5" fill="#FF0000" />
      <path
        d="M19.6 8.4C19.4 7.6 18.8 7 18 6.8C16.6 6.5 12 6.5 12 6.5C12 6.5 7.4 6.5 6 6.8C5.2 7 4.6 7.6 4.4 8.4C4.1 9.8 4.1 12 4.1 12C4.1 12 4.1 14.2 4.4 15.6C4.6 16.4 5.2 17 6 17.2C7.4 17.5 12 17.5 12 17.5C12 17.5 16.6 17.5 18 17.2C18.8 17 19.4 16.4 19.6 15.6C19.9 14.2 19.9 12 19.9 12C19.9 12 19.9 9.8 19.6 8.4Z"
        fill="#FF0000"
      />
      <path d="M10.2 14.5V9.5L14.7 12L10.2 14.5Z" fill="white" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#25D366" />
      <path
        d="M17.5 6.5C16.1 5.1 14.2 4.3 12.1 4.3C7.8 4.3 4.3 7.8 4.3 12.1C4.3 13.5 4.7 14.8 5.3 16L4.2 19.8L8.1 18.7C9.3 19.3 10.7 19.7 12.1 19.7C16.4 19.7 19.9 16.2 19.9 11.9C19.8 9.8 19 7.9 17.5 6.5ZM12.1 18.4C10.8 18.4 9.6 18 8.6 17.4L8.3 17.2L5.9 17.9L6.6 15.6L6.4 15.2C5.7 14.1 5.4 12.9 5.4 11.7C5.4 8.3 8.1 5.6 11.5 5.6C13.2 5.6 14.7 6.3 15.9 7.4C17.1 8.6 17.7 10.1 17.7 11.8C17.9 15.3 15.2 18.4 12.1 18.4ZM15.3 13.3C15.1 13.2 14.1 12.7 13.9 12.6C13.7 12.5 13.6 12.5 13.4 12.7C13.3 12.9 12.9 13.3 12.8 13.5C12.7 13.6 12.6 13.6 12.4 13.5C11.4 13 10.6 12.4 9.9 11.5C9.7 11.3 9.9 11.2 10.1 10.9L10.4 10.5C10.5 10.3 10.5 10.2 10.4 10C10.3 9.9 9.9 8.9 9.7 8.5C9.5 8.1 9.3 8.1 9.1 8.1H8.8C8.6 8.1 8.4 8.2 8.2 8.4C8 8.6 7.5 9.1 7.5 10.1C7.5 11.1 8.2 12.1 8.3 12.2C8.4 12.3 9.9 14.7 12.2 15.5C14 16.2 14.5 16 15 15.9C15.5 15.8 16.3 15.3 16.5 14.8C16.6 14.3 16.6 13.8 16.5 13.7C16.4 13.5 16.2 13.4 15.3 13.3Z"
        fill="white"
      />
    </svg>
  );
}

export function LocationIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z"
        fill="#EF4444"
      />
    </svg>
  );
}

export function PhoneIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8C7.8 13.2 9.8 15.2 12.2 16.4L14 14.6C14.2 14.4 14.6 14.4 14.8 14.6C15.6 14.8 16.4 15 17.2 15C17.6 15 18 15.4 18 15.8V18C18 18.4 17.6 18.8 17.2 18.8C9.8 18.8 4 13 4 5.6C4 5.2 4.4 4.8 4.8 4.8H7.4C7.8 4.8 8.2 5.2 8.2 5.6C8.2 6.4 8.4 7.2 8.6 8C8.6 8.2 8.6 8.6 8.4 8.8L6.6 10.6V10.8Z"
        fill="#22C55E"
      />
    </svg>
  );
}

export function EmailIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="3" fill="#3B82F6" />
      <path d="M2 7L12 13L22 7" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MapPinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z"
        fill="#EF4444"
      />
    </svg>
  );
}
