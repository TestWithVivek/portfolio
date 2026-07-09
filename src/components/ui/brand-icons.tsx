type BrandIconProps = {
  size?: number;
  className?: string;
};

export function LinkedInIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.15 1.45-2.15 2.94v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.11 20.45H3.56V9h3.55v11.45z" />
    </svg>
  );
}

export function YouTubeIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.5 6.9a3.02 3.02 0 0 0-2.12-2.14C19.51 4.3 12 4.3 12 4.3s-7.51 0-9.38.46A3.02 3.02 0 0 0 .5 6.9 31.6 31.6 0 0 0 .04 12a31.6 31.6 0 0 0 .46 5.1 3.02 3.02 0 0 0 2.12 2.14c1.87.46 9.38.46 9.38.46s7.51 0 9.38-.46a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 23.96 12a31.6 31.6 0 0 0-.46-5.1zM9.6 15.5V8.5l6.27 3.5-6.27 3.5z" />
    </svg>
  );
}

export function UdemyIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2 4.5 6.2v3.1l7.5-4.2 7.5 4.2V6.2L12 2zM4.5 11v6.1c0 1 .53 1.92 1.4 2.42l4.7 2.7c.87.5 1.93.5 2.8 0l4.7-2.7c.87-.5 1.4-1.42 1.4-2.42V11l-7.5 4.2L4.5 11zm7.5 1.1v6.3l-3-1.72v-2.86L12 12.1z" />
    </svg>
  );
}

export function GitHubIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.6 4.6 0 0 1 1.2-3.2 4.3 4.3 0 0 1 .1-3.2s1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.6 3.3-1.2 3.3-1.2a4.3 4.3 0 0 1 .1 3.2 4.6 4.6 0 0 1 1.2 3.2c0 4.7-2.8 5.7-5.5 6a2.6 2.6 0 0 1 .8 2v3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z" />
    </svg>
  );
}

export function TopmateIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="1" y="1" width="22" height="22" rx="6" fill="currentColor" fillOpacity="0.14" />
      <path
        d="M6 7.2h12M12 7.2v10.4"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
