import React from 'react';

interface IconProps {
  className?: string;
}

export const HtmlIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path fill="#E44D26" d="M27.854 116.354l-11.854-106.354h96l-11.854 106.354-36.146 10.046-36.146-10.046z"/>
    <path fill="#F16529" d="M64 123.636l30.985-8.608 10.09-90.528h-41.075v99.136z"/>
    <path fill="#EBEBEB" d="M64 45.197h-20.082l1.378 15.441h18.704v15.422h-18.704l-1.393-15.422-1.378-15.441-1.424-15.997h42.899v15.997zm0 46.222l-14.857-4.01-0.95-10.638h-15.474l1.868 20.93 29.413 8.163v-14.445z"/>
    <path fill="#FFFFFF" d="M64 76.06h18.704l-1.761 19.349-16.943 4.573v14.445l29.413-8.163 0.285-3.197 3.328-37.429 0.407-4.578 1.424-15.997h-34.456v15.997h18.704l-1.378 15.441h-17.326v14.445z"/>
    <path fill="#FFFFFF" d="M64 29.2h34.456l-1.424 15.997h-33.032v-15.997z"/>
  </svg>
);

export const CssIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path fill="#1572B6" d="M27.854 116.354l-11.854-106.354h96l-11.854 106.354-36.146 10.046-36.146-10.046z"/>
    <path fill="#33A9DC" d="M64 123.636l30.985-8.608 10.09-90.528h-41.075v99.136z"/>
    <path fill="#EBEBEB" d="M64 60.638h-18.704l-1.378-15.441h20.082v-15.997h-37.472l1.424 15.997 2.771 31.438h33.277v-15.997zm0 30.781l-14.857-4.01-0.95-10.638h-15.474l1.868 20.93 29.413 8.163v-14.445z"/>
    <path fill="#FFFFFF" d="M64 60.638v-15.997h34.456l-1.424 15.997h-33.032zm0 30.781v-14.445h18.704l-1.761 19.349-16.943 4.573v14.445l29.413-8.163 0.285-3.197 3.328-37.429 0.407-4.578 1.424-15.997h-36.456v15.997h19.704l-1.378 15.441h-18.326z"/>
  </svg>
);

export const SassIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <rect width="128" height="128" rx="20" fill="#201524" />
    <path
      fill="#CF649A"
      d="M98.6 68.3c-.6-1.5-2.2-2.9-4.8-4.2 3.4-6.4 3.7-12.7.9-15.8-3.4-3.7-9.8-3.2-16.8 1.2-4.2 2.7-8.6 6.8-12.7 11.8-3.3-3.1-6.8-5.9-10.4-8.2 4.4-4.8 9.3-8.8 14.5-11.8 1.7-1 2.3-3.1 1.3-4.8-1-1.7-3.1-2.3-4.8-1.3-5.8 3.4-11.3 7.8-16.3 13.2-6.5-3.3-13.4-5.2-19.8-5.2-8.3 0-14.1 3.2-16.1 9.1-2.1 6.1.4 14.4 7.2 23.3 6.9 9.1 16.7 17.5 28.5 24.5 1.7 1 3.9.4 4.9-1.3 1-1.7.4-3.9-1.3-4.9-10.9-6.5-20-14.2-26.4-22.6-5.8-7.6-7.8-14.4-6.2-19 1.4-4.1 5.3-6.1 11.2-6.1 5.4 0 11.3 1.6 16.8 4.4 3.4 1.7 6.7 3.8 9.8 6.2-7.2 10.8-12 21.6-13.9 31.4-.4 1.9.9 3.8 2.8 4.2 1.9.4 3.8-.9 4.2-2.8 1.8-9.2 6.3-19.3 13.1-29.5 3.3 2.1 6.5 4.6 9.5 7.4-8.3 11.9-13.5 24.3-14.8 35.5-.3 2 1.2 3.8 3.2 4 2 .3 3.8-1.2 4-3.2 1.2-10.4 6-22 13.9-33.1 3.5-2.7 7.2-5 10.9-6.9 4.8-2.5 8.9-3 10.8-.9 1.4 1.5.8 5.6-1.9 10.6-2.7 5-7.3 10.2-13.1 14.9-1.5 1.2-1.7 3.4-.5 4.9 1.2 1.5 3.4 1.7 4.9.5 6.7-5.4 11.9-11.4 15-17.3 1.9-3.7 2.6-7.3 1.9-10.4zm-22.3-9.5c3.5-4.2 7.2-7.7 10.8-10.1 5-3.3 9-3.7 11.1-1.4 1.9 2.1 1.7 6.4-.8 11.3-2.3 4.4-6.3 8.7-11.3 12.3-3.5-4.2-6.8-8.3-9.8-12.1z"
    />
  </svg>
);

export const JsIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <rect width="128" height="128" rx="16" fill="#F7DF1E" />
    <path
      fill="#000000"
      d="M37.5 103.5c6.2 3.6 13.5 5.8 20.5 5.8 17.5 0 24.5-9.2 24.5-23.8v-43.5h-15.8v43.2c0 8.5-3.5 12.8-11.2 12.8-5.2 0-9.8-2.2-13.8-4.8l-4.2 10.3zm48.8-1.5c7.2 4.2 16.5 6.8 25.8 6.8 15.2 0 24.8-7.8 24.8-19.8 0-11.2-8.5-16.8-20.5-22.2-8.2-3.8-12.8-6.5-12.8-11.5 0-4.5 3.8-8.2 10.5-8.2 6.5 0 12.2 2.5 16.5 5.5l5.2-11.2c-5.8-3.8-13.8-5.8-21.8-5.8-14.8 0-24.5 8.2-24.5 19.5 0 11.2 8.5 16.8 20.8 22.2 8.5 3.8 12.5 7 12.5 12 0 5.2-4.5 9-11.8 9-7.8 0-15-3.2-20.2-7l-4.5 12.7z"
      transform="scale(0.85) translate(10, 10)"
    />
  </svg>
);

export const ReactIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 115 102" className={className} fill="none">
    <ellipse cx="57.5" cy="51" rx="52" ry="19.5" stroke="#61DAFB" strokeWidth="4.2" />
    <ellipse cx="57.5" cy="51" rx="52" ry="19.5" stroke="#61DAFB" strokeWidth="4.2" transform="rotate(60 57.5 51)" />
    <ellipse cx="57.5" cy="51" rx="52" ry="19.5" stroke="#61DAFB" strokeWidth="4.2" transform="rotate(120 57.5 51)" />
    <circle cx="57.5" cy="51" r="9" fill="#61DAFB" />
  </svg>
);

export const GithubIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 98 96" className={className} fill="none">
    <circle cx="49" cy="48" r="46" fill="#181717" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M48.854 12C26.839 12 9 29.8 9 52.017c0 17.756 11.993 32.772 27.405 38.09 1.927.39 2.616-.859 2.616-1.862 0-.941-.08-4.152-.08-7.527-11.09 2.434-13.42-4.867-13.42-4.867-1.784-4.704-4.42-5.97-4.42-5.97-3.648-2.515.224-2.415.224-2.415 4.034.226 6.123 4.152 6.123 4.152 3.567 6.196 9.304 4.378 11.635 3.374.304-2.578 1.399-4.378 2.474-5.4-8.839-.941-18.143-4.478-18.143-20.083 0-4.478 1.54-8.078 4.114-10.9-.485-1.022-1.784-5.175.386-10.738 0 0 3.425-1.104 11.126 4.152a38.97 38.97 0 0 1 10.014-1.33c3.425 0 6.93.471 10.013 1.33 7.702-5.256 11.127-4.152 11.127-4.152 2.17 5.563.87 9.716.385 10.738 2.555 2.822 4.115 6.422 4.115 10.9 0 15.605-9.304 19.16-18.224 20.083 1.48 1.248 2.716 3.681 2.716 7.526 0 5.4-.08 9.797-.08 11.126 0 1.004.69 2.253 2.716 1.864C77.007 84.789 89 69.773 89 52.017 89 29.8 71.188 12 48.854 12z"
      fill="#FFFFFF"
    />
  </svg>
);

export const NodeIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path fill="#539E43" d="M64 6l50 29v58L64 122 14 93V35L64 6z"/>
    <path fill="#3E7B2E" d="M64 6l50 29-50 29V6z" opacity="0.3"/>
    <path fill="#68C34F" d="M64 6L14 35l50 29V6z" opacity="0.15"/>
    <path
      fill="#FFFFFF"
      d="M48 50c-6.6 0-12 5.4-12 12s5.4 12 12 12c3.2 0 6.1-1.3 8.2-3.3l-4.1-4.1c-1.1 1.1-2.5 1.8-4.1 1.8-3.5 0-6.4-2.9-6.4-6.4s2.9-6.4 6.4-6.4c1.6 0 3 .7 4.1 1.8l4.1-4.1C54.1 51.3 51.2 50 48 50zm20-1v25h-5.6V49H68zm14 0c-6.6 0-12 5.4-12 12s5.4 12 12 12 12-5.4 12-12-5.4-12-12-12zm0 18.4c-3.5 0-6.4-2.9-6.4-6.4s2.9-6.4 6.4-6.4 6.4 2.9 6.4 6.4-2.9 6.4-6.4 6.4z"
      transform="translate(-6, 2)"
    />
  </svg>
);

export const FirebaseIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path d="M22.5 98.4L37.8 2.2c.4-2.5 3.8-3.2 5.1-1.1l20.4 33.2-40.8 64.1z" fill="#FFA000"/>
    <path d="M22.5 98.4l1.2-1.8L63.3 34.3l12.4-20.1c1.2-2 4.3-2.1 5.7-.3l23.5 30.6-82.4 53.9z" fill="#F57C00"/>
    <path d="M68.8 125.8c-3 1.7-6.7 1.7-9.6 0L20.8 104.3l43.2-68.5 43.2 68.5-38.4 21.5z" fill="#FFCA28"/>
  </svg>
);

export const MongoIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path d="M64 4c-2.4 2.4-34 35.2-34 67.2 0 25.2 14.8 45 33.6 52.8h.8c18.8-7.8 33.6-27.6 33.6-52.8C98 39.2 66.4 6.4 64 4z" fill="#47A248"/>
    <path d="M64 4v120c18.8-7.8 33.6-27.6 33.6-52.8 0-32-31.2-64.8-33.6-67.2z" fill="#499D4A"/>
    <path d="M64 122c-1.5 0-3-.5-4.2-1.5-1.2-1-1.8-2.5-1.8-4.5 0-14 3-38 6-58 3 20 6 44 6 58 0 2-.6 3.5-1.8 4.5-1.2 1-2.7 1.5-4.2 1.5z" fill="#E8F5E9" opacity="0.8"/>
  </svg>
);

export const DockerIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path
      fill="#2496ED"
      d="M123.6 57.2c-2.4-.9-7.2-.9-10.8 1.4-1.4-3.6-4.5-6.6-8.9-8.4-1-.4-2.1-.7-3.2-.8-.7-3.9-3.2-12.7-14.7-12.7h-3.3c-1.2 0-2.3.9-2.3 2.1v9.6c0 1.2 1 2.1 2.3 2.1h3.3c7.2 0 8.7 5.7 9.2 8.7-2.6 1.4-5.3 3.6-7.3 6.6-5.8-2.6-14-3.4-23-3.4H3c-1.6 0-3 1.3-3 3 0 14.8 6.4 28.5 17.5 37.6 13.5 11 31.8 13.9 50.1 7.8 18.2-6.1 33.7-20.7 40.5-38.3 5.4 1 10.9-1.2 14.5-5.3.7-.9.4-2-.6-2.5l-4.4-1.8z"
    />
    <g fill="#2496ED">
      <rect x="23" y="47" width="9" height="8" rx="1.5"/>
      <rect x="35" y="47" width="9" height="8" rx="1.5"/>
      <rect x="47" y="47" width="9" height="8" rx="1.5"/>
      <rect x="59" y="47" width="9" height="8" rx="1.5"/>
      <rect x="35" y="36" width="9" height="8" rx="1.5"/>
      <rect x="47" y="36" width="9" height="8" rx="1.5"/>
      <rect x="59" y="36" width="9" height="8" rx="1.5"/>
      <rect x="47" y="25" width="9" height="8" rx="1.5"/>
      <rect x="59" y="25" width="9" height="8" rx="1.5"/>
    </g>
  </svg>
);

export const PythonIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path
      fill="#3776AB"
      d="M63.5 12c-27.2 0-25.5 11.8-25.5 11.8l.03 12.2h26v3.7H27.4s-16.7-1.9-16.7 25.4 14.6 26.2 14.6 26.2h8.7v-12.3s-.5-14.6 14.3-14.6h24.7s13.8.2 13.8-13.6V25.6s1.9-13.6-23.3-13.6zm-14.1 8.2c2.6 0 4.7 2.1 4.7 4.7s-2.1 4.7-4.7 4.7-4.7-2.1-4.7-4.7 2.1-4.7 4.7-4.7z"
    />
    <path
      fill="#FFD438"
      d="M64.5 116c27.2 0 25.5-11.8 25.5-11.8l-.03-12.2h-26v-3.7h36.6s16.7 1.9 16.7-25.4-14.6-26.2-14.6-26.2h-8.7v12.3s.5 14.6-14.3 14.6H55s-13.8-.2-13.8 13.6v25.2s-1.9 13.6 23.3 13.6zm14.1-8.2c-2.6 0-4.7-2.1-4.7-4.7s2.1-4.7 4.7-4.7 4.7 2.1 4.7 4.7-2.1 4.7-4.7 4.7z"
    />
  </svg>
);

export const JavaIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path
      fill="#5382A1"
      d="M44.5 98.2c19.4 1.5 35.8-2.6 44.5-5.3 0 0-4.6 3.6-16.4 6.7-14.6 3.8-38.3 3.6-46.7.7-1.7-.6 4.3-2.7 18.6-2.1zm-3.4 11.2c16.3 1.1 36.4-1.2 46.5-6.2 0 0-3.8 2.5-14.2 4.8-14.6 3.2-38 3.5-47.5.5-2.2-.7 3.3-1.6 15.2.9zm39.7-28.7c4.7-5.4 6.9-10.8 6.9-15.6 0-3.6-1.5-6.2-4.1-7.8-3.4-2.1-8.9-2.7-15.7-1.7l1.7-4.1c8.7-1.4 16.3-.7 21.2 2.3 4.3 2.6 6.8 6.9 6.8 12.1 0 6.6-3.2 13.9-9.8 20.8l-7-6zm-17.5 1.5c16.2 0 29.5-6.8 33-16.8 1.1-3.2.7-6.2-1.3-8.8-3.1-3.9-9.2-5.7-17-5.1-13.3 1-28.6 8.3-33.8 16.3-1.8 2.8-1.5 5.7.9 8.2 3.6 3.7 10.3 6.2 18.2 6.2z"
    />
    <path
      fill="#E76F00"
      d="M60.6 14.5c4.6 5.5-1.4 12.3-1.4 12.3s11.5-6.4 6.5-15.4c-4.9-8.7-15.3-7.5-15.3-7.5s6.1 4.6 10.2 10.6zm13.1 11.3c7.2 8.5-2.1 19.3-2.1 19.3s18.2-10.1 10.2-24.1c-7.7-13.6-24-11.8-24-11.8s9.6 7.2 15.9 16.6zM46.7 48.9c-8.9 2-15.4 5.3-15.4 9.1 0 5.4 13.1 9.9 31.8 10.4 19.8.5 35.8-3.6 35.8-9 0-3.5-6.8-6.6-16.7-8.5l.8-2.6c11.6 2.2 19.1 5.9 19.1 10.4 0 7.4-18.7 12.6-40.4 12-21-.5-37.4-6.3-37.4-13.7 0-4.7 7-8.9 18.9-11.3l3.5 3.2z"
    />
  </svg>
);

export const CIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path fill="#00599C" d="M64 6l48 28v56L64 118 16 90V34L64 6z"/>
    <path fill="#A8B9CC" d="M64 18l36 21v42L64 102 28 81V39L64 18z" opacity="0.25"/>
    <path fill="#FFFFFF" d="M78 47.5c-4-4.5-9.5-7-16-7-12.5 0-22.5 10-22.5 23.5s10 23.5 22.5 23.5c6.5 0 12-2.5 16-7l-7-7c-2.5 2.5-5.5 4-9 4-7.5 0-13-6-13-13.5s5.5-13.5 13-13.5c3.5 0 6.5 1.5 9 4l7-7z"/>
  </svg>
);

export const CppIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path fill="#00599C" d="M64 6l48 28v56L64 118 16 90V34L64 6z"/>
    <path fill="#659AD2" d="M64 18l36 21v42L64 102 28 81V39L64 18z" opacity="0.25"/>
    <path
      fill="#FFFFFF"
      d="M66 48c-3-3.5-7-5.5-12.5-5.5-10 0-18 8-18 18s8 18 18 18c5.5 0 9.5-2 12.5-5.5l-5.5-5.5c-2 2-4.5 3-7 3-6 0-9.5-4.5-9.5-10s3.5-10 9.5-10c2.5 0 5 1 7 3l5.5-5.5zm15 10h3v4h-3v3h-4v-3h-3v-4h3v-3h4v3zm14 0h3v4h-3v3h-4v-3h-3v-4h3v-3h4v3z"
    />
  </svg>
);

export const SqlIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <ellipse cx="64" cy="30" rx="42" ry="16" fill="#00758F"/>
    <ellipse cx="64" cy="30" rx="34" ry="12" fill="#33A9DC"/>
    <path d="M22 30v28c0 8.8 18.8 16 42 16s42-7.2 42-16V30c0 8.8-18.8 16-42 16s-42-7.2-42-16z" fill="#00758F"/>
    <path d="M22 58v28c0 8.8 18.8 16 42 16s42-7.2 42-16V58c0 8.8-18.8 16-42 16s-42-7.2-42-16z" fill="#005B73"/>
    <path d="M22 86v18c0 8.8 18.8 16 42 16s42-7.2 42-16V86c0 8.8-18.8 16-42 16s-42-7.2-42-16z" fill="#004354"/>
    <text x="64" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="bold" fontFamily="sans-serif">SQL</text>
  </svg>
);

export const FlaskIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path
      fill="#E2E8F0"
      d="M54 22h20v14l18 36c4 8 4 16 0 24-4 8-12 12-22 12H58c-10 0-18-4-22-12-4-8-4-16 0-24l18-36V22zm-4-6h28a3 3 0 0 1 0 6h-2v12.5l19 38c5 10 5 20.5 0 30.5-5 10-15 15-27 15H58c-12 0-22-5-27-15-5-10-5-20.5 0-30.5l19-38V22h-2a3 3 0 0 1 0-6z"
    />
    <circle cx="56" cy="86" r="5" fill="#38BDF8"/>
    <circle cx="70" cy="76" r="4" fill="#38BDF8"/>
    <circle cx="62" cy="66" r="3" fill="#38BDF8"/>
  </svg>
);

export const FastApiIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <circle cx="64" cy="64" r="56" fill="#059669"/>
    <path d="M68 26L38 68h22l-6 34 36-46H66l12-30z" fill="#FFFFFF"/>
  </svg>
);

export const MySqlIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path
      fill="#00758F"
      d="M102 70c-4-8-12-14-22-16 3-8 8-14 16-17-7-1-15 2-22 8-6-8-16-13-28-13-18 0-32 12-32 27 0 6 3 12 7 16-5 6-7 14-7 22 0 1.5.1 3 .3 4.5C21 95 30 92 40 92c8 0 16 2 24 5 12 5 24 5 34-1 6-4 10-10 12-17-3 0-6-3-8-9z"
    />
    <path
      fill="#F29111"
      d="M72 82c-6 4-13 6-21 6-6 0-12-1-18-3 6 4 13 6 21 6 7 0 14-2 20-5 6-3 12-8 16-15-6 4-12 8-18 11z"
    />
  </svg>
);

export const ScikitLearnIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <circle cx="48" cy="64" r="32" fill="#F7931E"/>
    <circle cx="80" cy="64" r="32" fill="#389CD0" opacity="0.85"/>
    <path d="M64 36c7.5 7 12 16.5 12 28s-4.5 21-12 28c-7.5-7-12-16.5-12-28s4.5-21 12-28z" fill="#005C8A"/>
    <circle cx="48" cy="64" r="8" fill="#FFFFFF"/>
    <circle cx="80" cy="64" r="8" fill="#FFFFFF"/>
  </svg>
);

export const NumPyIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path fill="#4DABCF" d="M64 16l42 24v48L64 112 22 88V40L64 16z"/>
    <path fill="#013243" d="M64 16l42 24-42 24-42-24 42-24z"/>
    <path fill="#4D77CF" d="M64 64l42-24v48L64 112V64z"/>
    <path fill="#166299" d="M22 40l42 24v48L22 88V40z"/>
    <text x="64" y="73" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="bold" fontFamily="sans-serif">Np</text>
  </svg>
);

export const PandasIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <rect x="28" y="24" width="18" height="80" rx="9" fill="#150458"/>
    <rect x="55" y="44" width="18" height="60" rx="9" fill="#E70488"/>
    <rect x="82" y="32" width="18" height="72" rx="9" fill="#00A3E0"/>
    <circle cx="37" cy="33" r="4.5" fill="#FFD438"/>
    <circle cx="64" cy="53" r="4.5" fill="#FFD438"/>
    <circle cx="91" cy="41" r="4.5" fill="#FFD438"/>
  </svg>
);

export const MatplotlibIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <rect x="20" y="70" width="14" height="38" rx="2" fill="#11557C"/>
    <rect x="42" y="48" width="14" height="60" rx="2" fill="#389CD0"/>
    <rect x="64" y="32" width="14" height="76" rx="2" fill="#F7931E"/>
    <rect x="86" y="56" width="14" height="52" rx="2" fill="#10B981"/>
    <path d="M24 64l24-20 22-16 22 22" fill="none" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="92" cy="50" r="5" fill="#FACC15"/>
  </svg>
);

export const LlmIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <defs>
      <linearGradient id="aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6"/>
        <stop offset="100%" stopColor="#EC4899"/>
      </linearGradient>
    </defs>
    <rect x="18" y="18" width="92" height="92" rx="24" fill="url(#aiGrad)"/>
    <path d="M64 36c2 12 12 22 24 24-12 2-22 12-24 24-2-12-12-22-24-24 12-2 22-12 24-24z" fill="#FFFFFF"/>
    <circle cx="86" cy="38" r="4" fill="#FDE047"/>
    <circle cx="42" cy="84" r="3" fill="#FDE047"/>
  </svg>
);

export const RagIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <defs>
      <linearGradient id="ragGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3B82F6"/>
        <stop offset="100%" stopColor="#10B981"/>
      </linearGradient>
    </defs>
    <rect x="24" y="24" width="48" height="64" rx="8" fill="#1E293B" stroke="url(#ragGrad)" strokeWidth="4"/>
    <line x1="36" y1="42" x2="60" y2="42" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round"/>
    <line x1="36" y1="56" x2="56" y2="56" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round"/>
    <line x1="36" y1="70" x2="50" y2="70" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="86" cy="80" r="24" fill="#3B82F6"/>
    <path d="M78 80l6 6 12-12" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ChromaDbIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <rect x="24" y="24" width="36" height="36" rx="8" fill="#FF5722"/>
    <rect x="68" y="24" width="36" height="36" rx="8" fill="#4CAF50"/>
    <rect x="24" y="68" width="36" height="36" rx="8" fill="#2196F3"/>
    <rect x="68" y="68" width="36" height="36" rx="8" fill="#FFC107"/>
  </svg>
);

export const PromptEngIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <rect x="18" y="22" width="92" height="84" rx="14" fill="#0F172A" stroke="#06B6D4" strokeWidth="4"/>
    <path d="M36 50l18 14-18 14" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="64" y1="78" x2="86" y2="78" stroke="#06B6D4" strokeWidth="5" strokeLinecap="round"/>
    <circle cx="94" cy="40" r="3" fill="#EC4899"/>
  </svg>
);

export const TransformersIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <circle cx="64" cy="64" r="54" fill="#1E293B" stroke="#6366F1" strokeWidth="4"/>
    <circle cx="38" cy="46" r="10" fill="#FFD21E"/>
    <circle cx="90" cy="46" r="10" fill="#FFD21E"/>
    <circle cx="64" cy="88" r="12" fill="#6366F1"/>
    <line x1="44" y1="52" x2="60" y2="80" stroke="#818CF8" strokeWidth="3"/>
    <line x1="84" y1="52" x2="68" y2="80" stroke="#818CF8" strokeWidth="3"/>
    <line x1="48" y1="46" x2="80" y2="46" stroke="#818CF8" strokeWidth="3"/>
  </svg>
);

export const VsCodeIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path fill="#0066B8" d="M96 16l-32 30 18 18L96 16z"/>
    <path fill="#007ACC" d="M96 112L46 64l18-18 32 66z"/>
    <path fill="#1F8AD2" d="M96 16l-66 52 66 60V16z"/>
    <path fill="#005B9E" d="M30 68l16-16-16-16L18 42v44l12-18z"/>
  </svg>
);

export const JupyterIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <circle cx="64" cy="22" r="14" fill="#F37626"/>
    <circle cx="64" cy="106" r="14" fill="#F37626"/>
    <circle cx="106" cy="64" r="10" fill="#767677"/>
    <path d="M22 64c0-23.2 18.8-42 42-42s42 18.8 42 42" fill="none" stroke="#F37626" strokeWidth="6" strokeLinecap="round"/>
    <path d="M106 64c0 23.2-18.8 42-42 42s-42-18.8-42-42" fill="none" stroke="#F37626" strokeWidth="6" strokeLinecap="round"/>
  </svg>
);

export const StreamlitIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <path fill="#FF4B4B" d="M64 24L18 96h92L64 24z"/>
    <path fill="#FF2B2B" d="M64 24l26 72h20L64 24z"/>
    <path fill="#FF7878" d="M64 56L42 96h44L64 56z"/>
  </svg>
);

export const DsaIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <circle cx="64" cy="30" r="14" fill="#10B981"/>
    <circle cx="36" cy="88" r="12" fill="#3B82F6"/>
    <circle cx="92" cy="88" r="12" fill="#3B82F6"/>
    <line x1="56" y1="42" x2="42" y2="76" stroke="#94A3B8" strokeWidth="4"/>
    <line x1="72" y1="42" x2="86" y2="76" stroke="#94A3B8" strokeWidth="4"/>
  </svg>
);

export const AlgorithmsIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <rect x="20" y="24" width="28" height="24" rx="6" fill="#6366F1"/>
    <rect x="80" y="24" width="28" height="24" rx="6" fill="#6366F1"/>
    <rect x="50" y="80" width="28" height="24" rx="6" fill="#EC4899"/>
    <path d="M34 48v16h24v16" fill="none" stroke="#A5B4FC" strokeWidth="4"/>
    <path d="M94 48v16H70v16" fill="none" stroke="#A5B4FC" strokeWidth="4"/>
  </svg>
);

export const MlIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <circle cx="32" cy="40" r="12" fill="#3B82F6"/>
    <circle cx="32" cy="88" r="12" fill="#3B82F6"/>
    <circle cx="64" cy="64" r="14" fill="#10B981"/>
    <circle cx="96" cy="40" r="12" fill="#F59E0B"/>
    <circle cx="96" cy="88" r="12" fill="#F59E0B"/>
    <line x1="44" y1="44" x2="52" y2="58" stroke="#94A3B8" strokeWidth="3"/>
    <line x1="44" y1="84" x2="52" y2="70" stroke="#94A3B8" strokeWidth="3"/>
    <line x1="76" y1="58" x2="84" y2="44" stroke="#94A3B8" strokeWidth="3"/>
    <line x1="76" y1="70" x2="84" y2="84" stroke="#94A3B8" strokeWidth="3"/>
  </svg>
);

export const PredictiveModelIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <circle cx="28" cy="84" r="5" fill="#38BDF8"/>
    <circle cx="44" cy="74" r="5" fill="#38BDF8"/>
    <circle cx="60" cy="56" r="5" fill="#38BDF8"/>
    <circle cx="76" cy="52" r="5" fill="#38BDF8"/>
    <circle cx="94" cy="34" r="5" fill="#38BDF8"/>
    <path d="M22 92L106 28" stroke="#F43F5E" strokeWidth="4" strokeLinecap="round"/>
    <path d="M18 108h92" stroke="#64748B" strokeWidth="4" strokeLinecap="round"/>
    <path d="M18 108V18" stroke="#64748B" strokeWidth="4" strokeLinecap="round"/>
  </svg>
);

export const DefaultCodeIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 128 128" className={className} fill="none">
    <rect x="18" y="22" width="92" height="84" rx="16" fill="#1E293B" stroke="#64748B" strokeWidth="4"/>
    <path d="M44 48L32 64l12 16M84 48l12 16-12 16M56 82l16-36" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/**
 * Returns matching SVG component for any skill key or name
 */
export const getSkillIconComponent = (name: string): React.FC<IconProps> => {
  const normalized = name.toLowerCase().trim();

  if (normalized.includes('html')) return HtmlIcon;
  if (normalized.includes('css')) return CssIcon;
  if (normalized.includes('sass') || normalized.includes('scss')) return SassIcon;
  if (normalized.includes('javascript') || normalized === 'js') return JsIcon;
  if (normalized.includes('react')) return ReactIcon;
  if (normalized.includes('github') || normalized.includes('git')) return GithubIcon;
  if (normalized.includes('node')) return NodeIcon;
  if (normalized.includes('firebase')) return FirebaseIcon;
  if (normalized.includes('mongo')) return MongoIcon;
  if (normalized.includes('docker')) return DockerIcon;
  if (normalized.includes('python')) return PythonIcon;
  if (normalized.includes('java') && !normalized.includes('script')) return JavaIcon;
  if (normalized === 'c') return CIcon;
  if (normalized === 'c++' || normalized.includes('cpp')) return CppIcon;
  if (normalized.includes('sql') && !normalized.includes('my')) return SqlIcon;
  if (normalized.includes('mysql')) return MySqlIcon;
  if (normalized.includes('flask')) return FlaskIcon;
  if (normalized.includes('fastapi')) return FastApiIcon;
  if (normalized.includes('scikit') || normalized.includes('sklearn')) return ScikitLearnIcon;
  if (normalized.includes('numpy')) return NumPyIcon;
  if (normalized.includes('pandas')) return PandasIcon;
  if (normalized.includes('matplotlib') || normalized.includes('seaborn')) return MatplotlibIcon;
  if (normalized.includes('llm') || normalized.includes('generative')) return LlmIcon;
  if (normalized.includes('rag')) return RagIcon;
  if (normalized.includes('chroma')) return ChromaDbIcon;
  if (normalized.includes('prompt')) return PromptEngIcon;
  if (normalized.includes('transformer')) return TransformersIcon;
  if (normalized.includes('vs code') || normalized.includes('vscode')) return VsCodeIcon;
  if (normalized.includes('jupyter')) return JupyterIcon;
  if (normalized.includes('streamlit')) return StreamlitIcon;
  if (normalized.includes('data structure')) return DsaIcon;
  if (normalized.includes('algorithm')) return AlgorithmsIcon;
  if (normalized.includes('machine learning') || normalized.includes('svm') || normalized.includes('random forest')) return MlIcon;
  if (normalized.includes('regression') || normalized.includes('predictive')) return PredictiveModelIcon;

  return DefaultCodeIcon;
};
