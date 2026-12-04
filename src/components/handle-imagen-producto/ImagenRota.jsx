export const ImagenRota = ({
  className = "",
  alt = "Imagen no disponible",
  ...props
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 308 411"
      width="308"
      height="411"
      className={className}
      role="img"
      aria-label={alt}
      {...props}
    >
      <defs>
        <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0b101d" />
          <stop offset="100%" stopColor="#141e33" />
        </linearGradient>
        <linearGradient id="neon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00d2ff" />
          <stop offset="100%" stopColor="#0055d4" />
        </linearGradient>
        <pattern
          id="tech-grid"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="#1e2d4a"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>
      <rect width="308" height="411" fill="url(#bg-grad)" />
      <rect width="308" height="411" fill="url(#tech-grid)" opacity="0.6" />
      <polygon
        points="16,12 292,12 296,16 296,395 292,399 16,399 12,395 12,16"
        fill="none"
        stroke="#00d2ff"
        strokeWidth="1.2"
        opacity="0.4"
      />
      <path
        d="M 12 36 L 12 12 L 36 12 M 272 12 L 296 12 L 296 36 M 12 375 L 12 399 L 36 399 M 272 399 L 296 399 L 296 375"
        fill="none"
        stroke="#00d2ff"
        strokeWidth="2.5"
      />
      <rect
        x="13"
        y="13"
        width="282"
        height="26"
        fill="url(#neon-grad)"
        opacity="0.85"
      />
      <circle cx="280" cy="26" r="4" fill="#ff3b5c" />
      <g transform="translate(154, 165)">
        <circle
          cx="0"
          cy="0"
          r="56"
          fill="none"
          stroke="#00d2ff"
          strokeWidth="1.5"
          strokeDasharray="18 8 4 8"
          opacity="0.7"
        />
        <circle
          cx="0"
          cy="0"
          r="46"
          fill="#0d1526"
          stroke="#1e355e"
          strokeWidth="1"
        />
        <g transform="translate(-26, -24)">
          <path
            d="M 0 0 L 24 0 L 20 14 L 27 26 L 21 44 L 0 44 Z"
            fill="none"
            stroke="#00d2ff"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polyline
            points="4,38 14,24 22,34"
            fill="none"
            stroke="#00d2ff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="11" cy="12" r="3.5" fill="#00d2ff" />
          <g transform="translate(5, 4)">
            <path
              d="M 25 0 L 48 0 L 48 44 L 22 44 L 28 26 L 21 14 Z"
              fill="none"
              stroke="#ff3b5c"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polyline
              points="25,33 34,20 44,38"
              fill="none"
              stroke="#ff3b5c"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>
      <text
        x="154"
        y="290"
        fontFamily="sans-serif"
        fontSize="17"
        fontWeight="bold"
        fill="#ffffff"
        textAnchor="middle"
        letterSpacing="1.5"
      >
        IMAGEN NO
      </text>
      <text
        x="154"
        y="312"
        fontFamily="sans-serif"
        fontSize="17"
        fontWeight="bold"
        fill="#00d2ff"
        textAnchor="middle"
        letterSpacing="1.5"
      >
        DISPONIBLE
      </text>
      <text
        x="154"
        y="338"
        fontFamily="monospace"
        fontSize="10"
        fill="#7c93bd"
        textAnchor="middle"
      >
        FALLO DE CONEXION CON EL SERVIDOR
      </text>
      <g
        transform="translate(154, 372)"
        opacity="0.45"
        stroke="#00d2ff"
        strokeWidth="1.5"
        fill="none"
      >
        <polygon points="-45,-5 -50,4 -40,4" />
        <circle cx="-15" cy="0" r="4.5" />
        <line x1="11" y1="-4" x2="19" y2="4" />
        <line x1="19" y1="-4" x2="11" y2="4" />
        <rect x="41" y="-4" width="8" height="8" />
      </g>
    </svg>
  );
};
