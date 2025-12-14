const CodeMateLogo = ({ size = 100 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0 8px 16px rgba(34, 197, 94, 0.3))' }}
    >
      {/* Background Circle */}
      <circle cx="100" cy="100" r="95" fill="url(#gradient1)" />
      
      {/* Code Brackets */}
      <path
        d="M 60 70 L 45 100 L 60 130"
        stroke="#22c55e"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M 140 70 L 155 100 L 140 130"
        stroke="#22c55e"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      
      {/* Forward Slash */}
      <line
        x1="110"
        y1="70"
        x2="90"
        y2="130"
        stroke="#3b82f6"
        strokeWidth="8"
        strokeLinecap="round"
      />
      
      {/* Handshake/Connection Symbol */}
      <circle cx="75" cy="145" r="8" fill="#22c55e" />
      <circle cx="125" cy="145" r="8" fill="#3b82f6" />
      <path
        d="M 75 145 Q 100 135 125 145"
        stroke="#8b5cf6"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Gradient Definitions */}
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(15, 23, 42, 0.95)" />
          <stop offset="100%" stopColor="rgba(30, 41, 59, 0.95)" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default CodeMateLogo;
