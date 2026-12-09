import React from "react";

export function ExcelIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="10" fill="#107C41" />
      <path
        d="M29 13H38C39.1046 13 40 13.8954 40 15V33C40 34.1046 39.1046 35 38 35H29V13Z"
        fill="#185C37"
      />
      <path
        d="M20 13H29V35H20V13Z"
        fill="#21A366"
      />
      <rect x="8" y="16" width="16" height="16" rx="3" fill="#107C41" />
      <path
        d="M12.5 20L15.2 24L12.5 28H14.5L16.2 25.3L17.9 28H19.9L17.2 24L19.9 20H17.9L16.2 22.7L14.5 20H12.5Z"
        fill="white"
      />
    </svg>
  );
}

export function SqlIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="10" fill="#0284C7" />
      <ellipse cx="24" cy="14" rx="14" ry="5" fill="#38BDF8" />
      <path
        d="M10 14V22C10 24.76 16.27 27 24 27C31.73 27 38 24.76 38 22V14"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M10 22V30C10 32.76 16.27 35 24 35C31.73 35 38 32.76 38 30V22"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text
        x="24"
        y="25"
        textAnchor="middle"
        fill="white"
        fontSize="9"
        fontWeight="900"
        fontFamily="sans-serif"
      >
        SQL
      </text>
    </svg>
  );
}

export function PowerBiIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="10" fill="#F2C811" />
      <rect x="12" y="24" width="6" height="14" rx="2" fill="#252423" />
      <rect x="21" y="18" width="6" height="20" rx="2" fill="#252423" />
      <rect x="30" y="12" width="6" height="26" rx="2" fill="#252423" />
    </svg>
  );
}

export function AiStackIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="10" fill="#0F172A" />
      <circle cx="16" cy="16" r="6" fill="#CC785C" />
      <circle cx="32" cy="16" r="6" fill="#10A37F" />
      <circle cx="24" cy="32" r="7" fill="#2563EB" />
      <path d="M24 21L27 27H21L24 21Z" fill="white" />
    </svg>
  );
}

export function JiraIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="10" fill="#0052CC" />
      <path
        d="M24 12L34 22L24 32L14 22L24 12Z"
        fill="#2684FF"
      />
      <path
        d="M24 18L29 23L24 28L19 23L24 18Z"
        fill="white"
      />
    </svg>
  );
}

export function PostmanIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="10" fill="#FF6C37" />
      <circle cx="24" cy="24" r="12" fill="white" />
      <path
        d="M24 16L30 24L24 32L21 28L25 24L21 20L24 16Z"
        fill="#FF6C37"
      />
    </svg>
  );
}

export function BpmnIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="10" fill="#4F46E5" />
      <circle cx="16" cy="24" r="5" stroke="white" strokeWidth="2.5" fill="none" />
      <rect x="24" y="19" width="10" height="10" rx="2" stroke="white" strokeWidth="2.5" fill="none" />
      <path d="M21 24H24" stroke="white" strokeWidth="2" />
      <path d="M34 24H37" stroke="white" strokeWidth="2" />
      <circle cx="38" cy="24" r="2" fill="white" />
    </svg>
  );
}

export function MicrosoftSuiteIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="13" y="13" width="10" height="10" fill="#F25022" rx="1" />
      <rect x="25" y="13" width="10" height="10" fill="#7FBA00" rx="1" />
      <rect x="13" y="25" width="10" height="10" fill="#00A4EF" rx="1" />
      <rect x="25" y="25" width="10" height="10" fill="#FFB900" rx="1" />
    </svg>
  );
}
