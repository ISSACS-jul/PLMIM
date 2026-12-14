interface PropiedadesLogo {
  className?: string;
}

/**
 * Emblema vectorial fiel al recuadro redondeado del árbol dorado (Suite MIM).
 */
export function LogoPlmim({ className = 'h-9 w-9' }: PropiedadesLogo) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      role="img"
      aria-label="Logo PLMIM Suite MIM"
    >
      <defs>
        <clipPath id="plmim-recuadro-clip">
          <rect x="0" y="0" width="128" height="128" rx="30" />
        </clipPath>
        <linearGradient id="plmim-fondo-logo" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#24304b" />
          <stop offset="100%" stopColor="#161f33" />
        </linearGradient>
        <linearGradient id="plmim-sombra-arbol" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f1524" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#0f1524" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g clipPath="url(#plmim-recuadro-clip)">
        <rect x="0" y="0" width="128" height="128" rx="30" fill="url(#plmim-fondo-logo)" />

        {/* Sombra diagonal interior sutil */}
        <polygon points="88,36 128,76 128,128 50,128 60,96 74,72" fill="url(#plmim-sombra-arbol)" />

        {/* Copa del árbol dorado en capas suaves */}
        <circle cx="34" cy="64" r="15" fill="#f5b31a" />
        <circle cx="42" cy="48" r="16" fill="#f8c624" />
        <circle cx="58" cy="36" r="17" fill="#fbd838" />
        <circle cx="77" cy="38" r="16" fill="#f4b21c" />
        <circle cx="94" cy="52" r="15" fill="#ec9f14" />
        <circle cx="96" cy="69" r="14" fill="#f3ad18" />
        <circle cx="80" cy="76" r="16" fill="#f7bf22" />
        <circle cx="62" cy="76" r="15" fill="#f8cb2b" />
        <circle cx="46" cy="76" r="15" fill="#fbd534" />
        <circle cx="64" cy="56" r="22" fill="#fce14b" />
        <circle cx="48" cy="56" r="15" fill="#feda3e" />
        <circle cx="78" cy="56" r="16" fill="#f7be22" />
        <circle cx="37" cy="70" r="10" fill="#ffe866" />
        <circle cx="61" cy="35" r="12" fill="#ffea6d" />

        {/* Tronco y ramas geométricas */}
        <path
          d="M46 105 C56 102 60 95 60 80 L59 56 L64 56 L66 78 C67 94 72 102 82 105 Z"
          fill="#6d5642"
        />
        <path
          d="M64 56 L66 78 C67 94 72 102 82 105 L67 105 L64 84 Z"
          fill="#594534"
        />
        <path
          d="M61 72 L45 58 L48 54 L63 67 Z M62 64 L54 47 L58 45 L65 62 Z M64 70 L84 55 L86 59 L65 75 Z M65 76 L87 69 L88 73 L66 80 Z"
          fill="#6d5642"
        />
        <path
          d="M44 64 L36 60 L38 57 L46 61 Z M78 60 L82 48 L86 49 L81 62 Z"
          fill="#5f4a38"
        />

        {/* Pequeños recortes de luz entre el follaje */}
        <polygon points="73,63 79,61 81,66 75,68" fill="#1e273d" opacity="0.85" />
      </g>
    </svg>
  );
}
