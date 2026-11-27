import React from 'react';

interface GenesisSpiralLogoProps {
  className?: string;
  spinning?: boolean;
}

export const GenesisSpiralLogo: React.FC<GenesisSpiralLogoProps> = ({
  className = 'h-7 w-7',
  spinning = false,
}) => {
  return (
    <img
      src="./assets/brand/genesis_spiral_icon.png"
      alt="Genesis Egypt Official Spiral Logo"
      className={`${className} object-contain select-none ${
        spinning ? 'animate-[spin_6s_linear_infinite]' : ''
      }`}
      draggable={false}
    />
  );
};
