import { ReactNode } from "react";

interface AirmailEnvelopeProps {
  children: ReactNode;
  className?: string;
}

export function AirmailEnvelope({ children, className = "" }: AirmailEnvelopeProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Envelope background */}
      <div 
        className="relative"
        style={{
          background: "#E8D5BD",
          borderRadius: "4px",
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        {/* Airmail stripes border - Top */}
        <div className="absolute top-0 left-0 right-0 h-5 overflow-hidden">
          <svg width="100%" height="100%" preserveAspectRatio="none">
            <defs>
              <pattern id="diagonal-stripes-top" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect x="0" y="0" width="10" height="20" fill="#C85A54"/>
                <rect x="10" y="0" width="10" height="20" fill="#4A90A4"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diagonal-stripes-top)"/>
          </svg>
        </div>

        {/* Airmail stripes border - Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-5 overflow-hidden">
          <svg width="100%" height="100%" preserveAspectRatio="none">
            <defs>
              <pattern id="diagonal-stripes-bottom" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect x="0" y="0" width="10" height="20" fill="#C85A54"/>
                <rect x="10" y="0" width="10" height="20" fill="#4A90A4"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diagonal-stripes-bottom)"/>
          </svg>
        </div>

        {/* Airmail stripes border - Left */}
        <div className="absolute top-0 bottom-0 left-0 w-5 overflow-hidden">
          <svg width="100%" height="100%" preserveAspectRatio="none">
            <defs>
              <pattern id="diagonal-stripes-left" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect x="0" y="0" width="10" height="20" fill="#C85A54"/>
                <rect x="10" y="0" width="10" height="20" fill="#4A90A4"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diagonal-stripes-left)"/>
          </svg>
        </div>

        {/* Airmail stripes border - Right */}
        <div className="absolute top-0 bottom-0 right-0 w-5 overflow-hidden">
          <svg width="100%" height="100%" preserveAspectRatio="none">
            <defs>
              <pattern id="diagonal-stripes-right" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect x="0" y="0" width="10" height="20" fill="#C85A54"/>
                <rect x="10" y="0" width="10" height="20" fill="#4A90A4"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diagonal-stripes-right)"/>
          </svg>
        </div>

        {/* Content area */}
        <div className="relative" style={{ margin: "20px" }}>
          {/* Postmark circle - top right */}
          <div 
            className="absolute top-2 right-2 flex items-center justify-center"
            style={{
              width: "50px",
              height: "50px",
            }}
          >
            {/* Outer circle */}
            <div 
              className="absolute"
              style={{
                width: "50px",
                height: "50px",
                border: "2px solid #8B7355",
                borderRadius: "50%",
                opacity: 0.4,
              }}
            />
            {/* Inner circle */}
            <div 
              className="absolute"
              style={{
                width: "40px",
                height: "40px",
                border: "1.5px solid #8B7355",
                borderRadius: "50%",
                opacity: 0.4,
              }}
            />
          </div>

          {/* Address lines - left side */}
          <div className="absolute left-4 top-16 space-y-1.5">
            <div 
              className="bg-gray-700/25 rounded-full" 
              style={{ width: "60px", height: "2px" }}
            />
            <div 
              className="bg-gray-700/25 rounded-full" 
              style={{ width: "55px", height: "2px" }}
            />
            <div 
              className="bg-gray-700/25 rounded-full" 
              style={{ width: "50px", height: "2px" }}
            />
          </div>

          {/* Subtle stain effect */}
          <div 
            className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full opacity-[0.08] pointer-events-none"
            style={{ 
              background: "radial-gradient(circle, rgba(139, 115, 85, 0.4) 0%, transparent 70%)",
              transform: "translate(-50%, -50%)"
            }} 
          />

          {children}
        </div>
      </div>
    </div>
  );
}
