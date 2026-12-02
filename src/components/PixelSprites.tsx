import React from 'react';

/**
 * Custom 16-bit pixel-art sprites & arcade scene elements inspired by
 * Manolo Saviantoni's Street Fighter Pixel Art Arcade Cabinet.
 * All SVGs use integer pixel grids and crispEdges for authentic sharp pixel art.
 */

export const PixelMicrobitRig: React.FC<{ className?: string }> = ({ className = 'w-28 h-24' }) => (
  <svg
    viewBox="0 0 36 28"
    className={`pixel-art ${className}`}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {/* BBC micro:bit v2 board */}
    <rect x="6" y="1" width="24" height="16" fill="#181425" />
    <rect x="7" y="2" width="22" height="14" fill="#322B40" />
    <rect x="7" y="2" width="22" height="1" fill="#4A415C" />
    {/* Golden capacitive touch logo */}
    <rect x="15" y="3" width="6" height="2" fill="#FFE42B" />
    <rect x="16" y="3" width="4" height="1" fill="#FFF7A6" />
    {/* Microphone red indicator LED */}
    <rect x="24" y="3" width="2" height="2" fill="#DF3226" />
    <rect x="24" y="3" width="1" height="1" fill="#FF8A7E" />
    {/* Button A (left) */}
    <rect x="8" y="7" width="4" height="4" fill="#181425" />
    <rect x="9" y="8" width="2" height="2" fill="#F6F0E6" />
    {/* Button B (right) */}
    <rect x="24" y="7" width="4" height="4" fill="#181425" />
    <rect x="25" y="8" width="2" height="2" fill="#F6F0E6" />
    {/* 5x5 Red LED matrix displaying a glowing pixel heart */}
    <rect x="13" y="6" width="10" height="7" fill="#181425" />
    <rect x="15" y="7" width="2" height="1" fill="#FF3B30" />
    <rect x="19" y="7" width="2" height="1" fill="#FF3B30" />
    <rect x="14" y="8" width="8" height="2" fill="#FF3B30" />
    <rect x="15" y="8" width="1" height="1" fill="#FFA69E" />
    <rect x="15" y="10" width="6" height="1" fill="#FF3B30" />
    <rect x="17" y="11" width="2" height="1" fill="#FF3B30" />
    {/* Golden edge connector teeth */}
    <rect x="7" y="14" width="3" height="2" fill="#FFE42B" />
    <rect x="11" y="14" width="3" height="2" fill="#FFE42B" />
    <rect x="16" y="14" width="4" height="2" fill="#FFE42B" />
    <rect x="22" y="14" width="3" height="2" fill="#FFE42B" />
    <rect x="26" y="14" width="3" height="2" fill="#FFE42B" />

    {/* Octopus:bit blue breakout board beneath */}
    <rect x="2" y="16" width="32" height="11" fill="#181425" />
    <rect x="3" y="17" width="30" height="9" fill="#2F75E2" />
    <rect x="3" y="17" width="30" height="1" fill="#63A0FF" />
    <rect x="3" y="25" width="30" height="1" fill="#1A4B9E" />
    {/* Slot where micro:bit plugs in */}
    <rect x="6" y="17" width="24" height="2" fill="#181425" />
    {/* G-V-S 3-color pin headers (Black, Red, Yellow) */}
    <rect x="5" y="21" width="3" height="3" fill="#181425" />
    <rect x="6" y="22" width="1" height="1" fill="#B9AEA0" />
    <rect x="9" y="21" width="3" height="3" fill="#DF3226" />
    <rect x="10" y="22" width="1" height="1" fill="#FF9E96" />
    <rect x="13" y="21" width="3" height="3" fill="#FFE42B" />
    <rect x="14" y="22" width="1" height="1" fill="#FFF9B8" />
    {/* Right side pin bank */}
    <rect x="20" y="21" width="3" height="3" fill="#181425" />
    <rect x="21" y="22" width="1" height="1" fill="#B9AEA0" />
    <rect x="24" y="21" width="3" height="3" fill="#DF3226" />
    <rect x="25" y="22" width="1" height="1" fill="#FF9E96" />
    <rect x="28" y="21" width="3" height="3" fill="#FFE42B" />
    <rect x="29" y="22" width="1" height="1" fill="#FFF9B8" />
    {/* Green power LED on Octopus:bit */}
    <rect x="17" y="21" width="2" height="2" fill="#2EB357" />
    <rect x="17" y="21" width="1" height="1" fill="#A6FFBE" />
  </svg>
);

export const PixelJoystick: React.FC<{ className?: string }> = ({ className = 'w-10 h-11' }) => (
  <svg viewBox="0 0 16 18" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
    {/* Glossy cherry-red ball top */}
    <rect x="5" y="1" width="6" height="1" fill="#181425" />
    <rect x="4" y="2" width="8" height="1" fill="#181425" />
    <rect x="3" y="3" width="10" height="5" fill="#181425" />
    <rect x="4" y="8" width="8" height="1" fill="#181425" />
    <rect x="5" y="9" width="6" height="1" fill="#181425" />

    <rect x="5" y="2" width="6" height="7" fill="#DF3226" />
    <rect x="4" y="3" width="8" height="5" fill="#DF3226" />
    {/* Shading & white specular highlight */}
    <rect x="5" y="3" width="2" height="2" fill="#FFFFFF" />
    <rect x="7" y="2" width="2" height="1" fill="#FF7366" />
    <rect x="5" y="8" width="6" height="1" fill="#9B1B13" />
    <rect x="10" y="5" width="2" height="3" fill="#9B1B13" />

    {/* Silver shaft */}
    <rect x="6" y="10" width="4" height="5" fill="#181425" />
    <rect x="7" y="10" width="2" height="5" fill="#DDD3C6" />
    <rect x="7" y="10" width="1" height="5" fill="#FFFFFF" />

    {/* Dust washer base */}
    <rect x="2" y="14" width="12" height="3" fill="#181425" />
    <rect x="3" y="15" width="10" height="1" fill="#524641" />
  </svg>
);

export const PixelArcadeButtonCluster: React.FC<{ className?: string }> = ({ className = 'w-20 h-8' }) => (
  <svg viewBox="0 0 32 12" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
    {/* Row 1: Yellow, Blue, Red */}
    <rect x="1" y="1" width="8" height="5" fill="#181425" />
    <rect x="2" y="2" width="6" height="2" fill="#FFE42B" />
    <rect x="2" y="2" width="4" height="1" fill="#FFF7A6" />
    <rect x="2" y="4" width="6" height="1" fill="#C99600" />

    <rect x="11" y="1" width="8" height="5" fill="#181425" />
    <rect x="12" y="2" width="6" height="2" fill="#2F75E2" />
    <rect x="12" y="2" width="4" height="1" fill="#73ADFF" />
    <rect x="12" y="4" width="6" height="1" fill="#1A4B9E" />

    <rect x="21" y="1" width="8" height="5" fill="#181425" />
    <rect x="22" y="2" width="6" height="2" fill="#DF3226" />
    <rect x="22" y="2" width="4" height="1" fill="#FF7C70" />
    <rect x="22" y="4" width="6" height="1" fill="#9B1B13" />

    {/* Row 2 offset: Green, Yellow, Blue */}
    <rect x="3" y="6" width="8" height="5" fill="#181425" />
    <rect x="4" y="7" width="6" height="2" fill="#2EB357" />
    <rect x="4" y="7" width="4" height="1" fill="#7EF0A2" />
    <rect x="4" y="9" width="6" height="1" fill="#197A36" />

    <rect x="13" y="6" width="8" height="5" fill="#181425" />
    <rect x="14" y="7" width="6" height="2" fill="#FFE42B" />
    <rect x="14" y="7" width="4" height="1" fill="#FFF7A6" />
    <rect x="14" y="9" width="6" height="1" fill="#C99600" />

    <rect x="23" y="6" width="8" height="5" fill="#181425" />
    <rect x="24" y="7" width="6" height="2" fill="#2F75E2" />
    <rect x="24" y="7" width="4" height="1" fill="#73ADFF" />
    <rect x="24" y="9" width="6" height="1" fill="#1A4B9E" />
  </svg>
);

export const PixelTorch: React.FC<{ className?: string }> = ({ className = 'w-8 h-10' }) => (
  <svg viewBox="0 0 14 18" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
    {/* Animated flame */}
    <g className="animate-torch-flicker">
      <rect x="6" y="0" width="2" height="2" fill="#181425" />
      <rect x="4" y="2" width="6" height="2" fill="#181425" />
      <rect x="3" y="4" width="8" height="4" fill="#181425" />
      <rect x="6" y="1" width="2" height="2" fill="#FF6B00" />
      <rect x="5" y="3" width="4" height="2" fill="#FF8C00" />
      <rect x="4" y="5" width="6" height="3" fill="#FF6B00" />
      <rect x="5" y="5" width="4" height="3" fill="#FFE42B" />
      <rect x="6" y="6" width="2" height="2" fill="#FFFCE0" />
    </g>
    {/* Wooden barrel */}
    <rect x="2" y="8" width="10" height="10" fill="#181425" />
    <rect x="3" y="9" width="8" height="8" fill="#8C5327" />
    <rect x="3" y="9" width="2" height="8" fill="#B5723C" />
    <rect x="9" y="9" width="2" height="8" fill="#5E3516" />
    {/* Iron hoops */}
    <rect x="3" y="11" width="8" height="1" fill="#453A35" />
    <rect x="3" y="15" width="8" height="1" fill="#453A35" />
  </svg>
);

export const PixelCoinSlot: React.FC<{ className?: string; label?: string }> = ({ className = 'w-10 h-12', label = '25¢' }) => (
  <svg viewBox="0 0 16 20" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-label={label}>
    <rect x="1" y="1" width="14" height="18" fill="#181425" />
    <rect x="2" y="2" width="12" height="16" fill="#EA8C2A" />
    <rect x="2" y="2" width="12" height="2" fill="#FFB95C" />
    <rect x="2" y="16" width="12" height="2" fill="#B05B12" />
    {/* Vertical coin slit */}
    <rect x="7" y="5" width="2" height="9" fill="#181425" />
    <rect x="9" y="5" width="1" height="9" fill="#FFD38A" />
  </svg>
);

export const PixelCreditLamp: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 14 14" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
    <rect x="4" y="1" width="6" height="12" fill="#181425" />
    <rect x="1" y="4" width="12" height="6" fill="#181425" />
    <rect x="2" y="2" width="10" height="10" fill="#181425" />
    <rect x="4" y="2" width="6" height="10" fill="#FFE42B" />
    <rect x="2" y="4" width="10" height="6" fill="#FFE42B" />
    <rect x="3" y="3" width="8" height="8" fill="#FFE42B" />
    <rect x="4" y="4" width="3" height="3" fill="#FFFDE0" />
    <rect x="8" y="8" width="2" height="2" fill="#D49E00" />
  </svg>
);

export const PixelCloud: React.FC<{ className?: string }> = ({ className = 'w-28 h-14' }) => (
  <svg viewBox="0 0 32 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
    {/* Black pixel cloud outline */}
    <rect x="9" y="1" width="10" height="1" fill="#181425" />
    <rect x="7" y="2" width="2" height="2" fill="#181425" />
    <rect x="19" y="2" width="2" height="2" fill="#181425" />
    <rect x="4" y="4" width="3" height="1" fill="#181425" />
    <rect x="21" y="4" width="5" height="1" fill="#181425" />
    <rect x="2" y="5" width="2" height="2" fill="#181425" />
    <rect x="26" y="5" width="2" height="2" fill="#181425" />
    <rect x="1" y="7" width="1" height="5" fill="#181425" />
    <rect x="28" y="7" width="2" height="2" fill="#181425" />
    <rect x="30" y="9" width="1" height="3" fill="#181425" />
    <rect x="2" y="12" width="28" height="1" fill="#181425" />
    {/* Crisp white cloud interior */}
    <rect x="9" y="2" width="10" height="3" fill="#FFFFFF" />
    <rect x="7" y="4" width="14" height="2" fill="#FFFFFF" />
    <rect x="4" y="5" width="22" height="3" fill="#FFFFFF" />
    <rect x="2" y="7" width="26" height="4" fill="#FFFFFF" />
    <rect x="2" y="9" width="28" height="3" fill="#FFFFFF" />
    {/* Pale sky-blue bottom shading */}
    <rect x="2" y="10" width="28" height="2" fill="#CBEAFF" />
    <rect x="4" y="9" width="6" height="1" fill="#E3F5FF" />
  </svg>
);

export type PixelIconName =
  | 'check'
  | 'chevronRight'
  | 'arrowLeft'
  | 'info'
  | 'sparkles'
  | 'zap'
  | 'download'
  | 'copy'
  | 'search'
  | 'book'
  | 'gamepad'
  | 'shield'
  | 'bot'
  | 'home'
  | 'sprout'
  | 'music'
  | 'clock'
  | 'alert'
  | 'wrench'
  | 'flag'
  | 'lightbulb'
  | 'close'
  | 'external'
  | 'github'
  | 'speakerOn'
  | 'speakerOff'
  | 'target'
  | 'gitBranch'
  | 'code'
  | 'radio'
  | 'fileDown'
  | 'heart'
  | 'plus'
  | 'layers'
  | 'filter'
  | 'package'
  | 'cpu'
  | 'tag';

interface PixelIconProps {
  name: PixelIconName;
  className?: string;
}

export const PixelIcon: React.FC<PixelIconProps> = ({ name, className = 'w-4 h-4' }) => {
  switch (name) {
    case 'check':
      return (
        <svg viewBox="0 0 12 12" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="9" y="2" width="2" height="2" fill="currentColor" />
          <rect x="7" y="4" width="2" height="2" fill="currentColor" />
          <rect x="5" y="6" width="2" height="2" fill="currentColor" />
          <rect x="3" y="8" width="2" height="2" fill="currentColor" />
          <rect x="1" y="6" width="2" height="2" fill="currentColor" />
        </svg>
      );

    case 'chevronRight':
      return (
        <svg viewBox="0 0 12 12" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="1" width="2" height="2" fill="currentColor" />
          <rect x="5" y="3" width="2" height="2" fill="currentColor" />
          <rect x="7" y="5" width="2" height="2" fill="currentColor" />
          <rect x="5" y="7" width="2" height="2" fill="currentColor" />
          <rect x="3" y="9" width="2" height="2" fill="currentColor" />
        </svg>
      );

    case 'arrowLeft':
      return (
        <svg viewBox="0 0 12 12" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="1" width="2" height="2" fill="currentColor" />
          <rect x="3" y="3" width="2" height="2" fill="currentColor" />
          <rect x="1" y="5" width="10" height="2" fill="currentColor" />
          <rect x="3" y="7" width="2" height="2" fill="currentColor" />
          <rect x="5" y="9" width="2" height="2" fill="currentColor" />
        </svg>
      );

    case 'close':
      return (
        <svg viewBox="0 0 12 12" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="2" height="2" fill="currentColor" />
          <rect x="8" y="2" width="2" height="2" fill="currentColor" />
          <rect x="4" y="4" width="4" height="4" fill="currentColor" />
          <rect x="2" y="8" width="2" height="2" fill="currentColor" />
          <rect x="8" y="8" width="2" height="2" fill="currentColor" />
        </svg>
      );

    case 'plus':
      return (
        <svg viewBox="0 0 12 12" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="2" width="2" height="8" fill="currentColor" />
          <rect x="2" y="5" width="8" height="2" fill="currentColor" />
        </svg>
      );

    case 'info':
      return (
        <svg viewBox="0 0 14 14" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="1" width="8" height="12" fill="#181425" />
          <rect x="1" y="3" width="12" height="8" fill="#181425" />
          <rect x="3" y="2" width="8" height="10" fill="#2F75E2" />
          <rect x="2" y="3" width="10" height="8" fill="#2F75E2" />
          <rect x="6" y="3" width="2" height="2" fill="#FFFFFF" />
          <rect x="6" y="6" width="2" height="5" fill="#FFFFFF" />
        </svg>
      );

    case 'speakerOn':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="5" width="4" height="6" fill="#181425" />
          <rect x="5" y="3" width="2" height="10" fill="#181425" />
          <rect x="7" y="1" width="3" height="14" fill="#181425" />
          <rect x="2" y="6" width="3" height="4" fill="#FFE42B" />
          <rect x="5" y="4" width="2" height="8" fill="#FFE42B" />
          <rect x="7" y="2" width="2" height="12" fill="#FFE42B" />
          {/* Sound waves */}
          <rect x="11" y="5" width="2" height="6" fill="#2EB357" />
          <rect x="14" y="3" width="2" height="10" fill="#2EB357" />
        </svg>
      );

    case 'speakerOff':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="5" width="4" height="6" fill="#181425" />
          <rect x="5" y="3" width="2" height="10" fill="#181425" />
          <rect x="7" y="1" width="3" height="14" fill="#181425" />
          <rect x="2" y="6" width="3" height="4" fill="#B9AEA0" />
          <rect x="5" y="4" width="2" height="8" fill="#B9AEA0" />
          <rect x="7" y="2" width="2" height="12" fill="#B9AEA0" />
          {/* Red mute X */}
          <rect x="11" y="5" width="2" height="2" fill="#DF3226" />
          <rect x="14" y="5" width="2" height="2" fill="#DF3226" />
          <rect x="12" y="7" width="3" height="2" fill="#DF3226" />
          <rect x="11" y="9" width="2" height="2" fill="#DF3226" />
          <rect x="14" y="9" width="2" height="2" fill="#DF3226" />
        </svg>
      );

    case 'search':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="1" width="6" height="2" fill="#181425" />
          <rect x="1" y="3" width="2" height="6" fill="#181425" />
          <rect x="9" y="3" width="2" height="6" fill="#181425" />
          <rect x="3" y="9" width="6" height="2" fill="#181425" />
          <rect x="3" y="3" width="6" height="6" fill="#9CE3FF" />
          <rect x="4" y="4" width="2" height="2" fill="#FFFFFF" />
          <rect x="10" y="10" width="2" height="2" fill="#181425" />
          <rect x="12" y="12" width="3" height="3" fill="#181425" />
        </svg>
      );

    case 'book':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="1" width="12" height="14" fill="#181425" />
          <rect x="3" y="2" width="2" height="12" fill="#1A4B9E" />
          <rect x="5" y="2" width="8" height="12" fill="#2F75E2" />
          <rect x="6" y="4" width="6" height="2" fill="#FFE42B" />
          <rect x="6" y="8" width="5" height="1" fill="#FFFBF4" />
          <rect x="6" y="10" width="4" height="1" fill="#FFFBF4" />
        </svg>
      );

    case 'wrench':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="8" y="1" width="6" height="6" fill="#181425" />
          <rect x="9" y="2" width="4" height="4" fill="#DDD3C6" />
          <rect x="11" y="2" width="2" height="2" fill="#181425" />
          <rect x="6" y="6" width="4" height="4" fill="#181425" />
          <rect x="7" y="7" width="2" height="2" fill="#DDD3C6" />
          <rect x="4" y="8" width="4" height="4" fill="#181425" />
          <rect x="5" y="9" width="2" height="2" fill="#DDD3C6" />
          <rect x="2" y="10" width="4" height="4" fill="#181425" />
          <rect x="3" y="11" width="2" height="2" fill="#EA8C2A" />
        </svg>
      );

    case 'shield':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="1" width="10" height="9" fill="#181425" />
          <rect x="4" y="10" width="8" height="2" fill="#181425" />
          <rect x="5" y="12" width="6" height="2" fill="#181425" />
          <rect x="7" y="14" width="2" height="1" fill="#181425" />
          <rect x="4" y="2" width="8" height="8" fill="#DF3226" />
          <rect x="5" y="10" width="6" height="2" fill="#DF3226" />
          <rect x="6" y="12" width="4" height="1" fill="#9B1B13" />
          <rect x="7" y="3" width="2" height="7" fill="#FFE42B" />
          <rect x="5" y="5" width="6" height="2" fill="#FFE42B" />
        </svg>
      );

    case 'bot':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="1" width="2" height="3" fill="#181425" />
          <rect x="7" y="1" width="2" height="1" fill="#DF3226" />
          <rect x="2" y="4" width="12" height="10" fill="#181425" />
          <rect x="3" y="5" width="10" height="8" fill="#B9AEA0" />
          <rect x="4" y="7" width="3" height="3" fill="#181425" />
          <rect x="5" y="8" width="1" height="1" fill="#FFE42B" />
          <rect x="9" y="7" width="3" height="3" fill="#181425" />
          <rect x="10" y="8" width="1" height="1" fill="#FFE42B" />
          <rect x="5" y="11" width="6" height="1" fill="#181425" />
        </svg>
      );

    case 'home':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="1" width="2" height="2" fill="#181425" />
          <rect x="5" y="3" width="6" height="2" fill="#181425" />
          <rect x="3" y="5" width="10" height="2" fill="#181425" />
          <rect x="1" y="7" width="14" height="2" fill="#DF3226" />
          <rect x="3" y="8" width="10" height="7" fill="#181425" />
          <rect x="4" y="8" width="8" height="6" fill="#FFFBF4" />
          <rect x="7" y="10" width="3" height="4" fill="#EA8C2A" />
        </svg>
      );

    case 'sprout':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="4" width="6" height="4" fill="#181425" />
          <rect x="3" y="5" width="4" height="2" fill="#2EB357" />
          <rect x="8" y="2" width="6" height="4" fill="#181425" />
          <rect x="9" y="3" width="4" height="2" fill="#4DE07A" />
          <rect x="7" y="5" width="2" height="8" fill="#181425" />
          <rect x="4" y="12" width="8" height="3" fill="#181425" />
          <rect x="5" y="13" width="6" height="1" fill="#8C5327" />
        </svg>
      );

    case 'gamepad':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="4" width="14" height="9" fill="#181425" />
          <rect x="2" y="5" width="12" height="7" fill="#DDD3C6" />
          <rect x="4" y="7" width="2" height="4" fill="#181425" />
          <rect x="3" y="8" width="4" height="2" fill="#181425" />
          <rect x="10" y="7" width="2" height="2" fill="#DF3226" />
          <rect x="11" y="9" width="2" height="2" fill="#2F75E2" />
        </svg>
      );

    case 'music':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="6" y="2" width="8" height="3" fill="#181425" />
          <rect x="7" y="3" width="6" height="1" fill="#B9A8E8" />
          <rect x="6" y="5" width="2" height="7" fill="#181425" />
          <rect x="12" y="5" width="2" height="6" fill="#181425" />
          <rect x="3" y="10" width="5" height="4" fill="#181425" />
          <rect x="4" y="11" width="3" height="2" fill="#FFE42B" />
          <rect x="9" y="9" width="5" height="4" fill="#181425" />
          <rect x="10" y="10" width="3" height="2" fill="#FFE42B" />
        </svg>
      );

    case 'clock':
      return (
        <svg viewBox="0 0 14 14" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="1" width="6" height="12" fill="#181425" />
          <rect x="1" y="4" width="12" height="6" fill="#181425" />
          <rect x="2" y="2" width="10" height="10" fill="#181425" />
          <rect x="4" y="2" width="6" height="10" fill="#FFFBF4" />
          <rect x="2" y="4" width="10" height="6" fill="#FFFBF4" />
          <rect x="6" y="3" width="2" height="5" fill="#181425" />
          <rect x="7" y="6" width="4" height="2" fill="#DF3226" />
        </svg>
      );

    case 'alert':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="1" width="2" height="2" fill="#181425" />
          <rect x="5" y="3" width="6" height="3" fill="#181425" />
          <rect x="3" y="6" width="10" height="4" fill="#181425" />
          <rect x="1" y="10" width="14" height="5" fill="#181425" />
          <rect x="7" y="3" width="2" height="2" fill="#FFE42B" />
          <rect x="5" y="5" width="6" height="4" fill="#FFE42B" />
          <rect x="3" y="9" width="10" height="5" fill="#FFE42B" />
          <rect x="7" y="6" width="2" height="4" fill="#181425" />
          <rect x="7" y="11" width="2" height="2" fill="#181425" />
        </svg>
      );

    case 'sparkles':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="1" width="2" height="14" fill="#FFE42B" />
          <rect x="1" y="7" width="14" height="2" fill="#FFE42B" />
          <rect x="5" y="5" width="6" height="6" fill="#FFE42B" />
          <rect x="7" y="7" width="2" height="2" fill="#FFFFFF" />
          <rect x="2" y="2" width="2" height="2" fill="#EA8C2A" />
          <rect x="12" y="12" width="2" height="2" fill="#EA8C2A" />
        </svg>
      );

    case 'zap':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="1" width="5" height="3" fill="#181425" />
          <rect x="5" y="4" width="6" height="3" fill="#181425" />
          <rect x="3" y="7" width="10" height="3" fill="#181425" />
          <rect x="6" y="10" width="5" height="3" fill="#181425" />
          <rect x="5" y="13" width="4" height="2" fill="#181425" />
          <rect x="8" y="2" width="3" height="2" fill="#FFE42B" />
          <rect x="6" y="4" width="4" height="3" fill="#FFE42B" />
          <rect x="4" y="7" width="8" height="2" fill="#FFF7A6" />
          <rect x="7" y="9" width="3" height="3" fill="#FFE42B" />
          <rect x="6" y="12" width="2" height="2" fill="#EA8C2A" />
        </svg>
      );

    case 'lightbulb':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="1" width="8" height="8" fill="#181425" />
          <rect x="5" y="2" width="6" height="6" fill="#FFE42B" />
          <rect x="6" y="3" width="2" height="2" fill="#FFFFFF" />
          <rect x="5" y="9" width="6" height="4" fill="#181425" />
          <rect x="6" y="10" width="4" height="2" fill="#B9AEA0" />
          <rect x="6" y="13" width="4" height="2" fill="#181425" />
        </svg>
      );

    case 'target':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" fill="#181425" />
          <rect x="3" y="3" width="10" height="10" fill="#DF3226" />
          <rect x="5" y="5" width="6" height="6" fill="#FFFFFF" />
          <rect x="7" y="7" width="2" height="2" fill="#DF3226" />
        </svg>
      );

    case 'gitBranch':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="2" width="4" height="4" fill="#181425" />
          <rect x="4" y="3" width="2" height="2" fill="#FFE42B" />
          <rect x="4" y="6" width="2" height="5" fill="#181425" />
          <rect x="3" y="10" width="4" height="4" fill="#181425" />
          <rect x="4" y="11" width="2" height="2" fill="#2EB357" />
          <rect x="6" y="7" width="5" height="2" fill="#181425" />
          <rect x="9" y="2" width="4" height="4" fill="#181425" />
          <rect x="10" y="3" width="2" height="2" fill="#2F75E2" />
          <rect x="10" y="6" width="2" height="3" fill="#181425" />
        </svg>
      );

    case 'code':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="4" width="2" height="2" fill="currentColor" />
          <rect x="2" y="6" width="2" height="4" fill="currentColor" />
          <rect x="4" y="10" width="2" height="2" fill="currentColor" />
          <rect x="7" y="3" width="2" height="10" fill="#EA8C2A" />
          <rect x="10" y="4" width="2" height="2" fill="currentColor" />
          <rect x="12" y="6" width="2" height="4" fill="currentColor" />
          <rect x="10" y="10" width="2" height="2" fill="currentColor" />
        </svg>
      );

    case 'download':
    case 'fileDown':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="1" width="2" height="8" fill="currentColor" />
          <rect x="4" y="6" width="8" height="2" fill="currentColor" />
          <rect x="6" y="8" width="4" height="2" fill="currentColor" />
          <rect x="2" y="12" width="12" height="3" fill="currentColor" />
        </svg>
      );

    case 'copy':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="8" height="9" fill="#181425" />
          <rect x="3" y="3" width="6" height="7" fill="#DDD3C6" />
          <rect x="6" y="5" width="8" height="9" fill="#181425" />
          <rect x="7" y="6" width="6" height="7" fill="#FFFBF4" />
          <rect x="8" y="8" width="4" height="1" fill="#181425" />
          <rect x="8" y="10" width="3" height="1" fill="#181425" />
        </svg>
      );

    case 'external':
      return (
        <svg viewBox="0 0 12 12" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="6" y="1" width="5" height="2" fill="currentColor" />
          <rect x="9" y="1" width="2" height="5" fill="currentColor" />
          <rect x="5" y="5" width="2" height="2" fill="currentColor" />
          <rect x="7" y="3" width="2" height="2" fill="currentColor" />
          <rect x="1" y="3" width="2" height="8" fill="currentColor" />
          <rect x="1" y="9" width="8" height="2" fill="currentColor" />
        </svg>
      );

    case 'radio':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="6" y="6" width="4" height="4" fill="#181425" />
          <rect x="7" y="7" width="2" height="2" fill="#FFE42B" />
          <rect x="3" y="4" width="2" height="8" fill="currentColor" />
          <rect x="11" y="4" width="2" height="8" fill="currentColor" />
          <rect x="1" y="2" width="1" height="12" fill="currentColor" />
          <rect x="14" y="2" width="1" height="12" fill="currentColor" />
        </svg>
      );

    case 'heart':
      return (
        <svg viewBox="0 0 14 14" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="4" height="2" fill="#181425" />
          <rect x="8" y="2" width="4" height="2" fill="#181425" />
          <rect x="1" y="4" width="12" height="4" fill="#181425" />
          <rect x="3" y="8" width="8" height="2" fill="#181425" />
          <rect x="5" y="10" width="4" height="2" fill="#181425" />
          <rect x="3" y="3" width="3" height="2" fill="#DF3226" />
          <rect x="8" y="3" width="3" height="2" fill="#DF3226" />
          <rect x="2" y="4" width="10" height="4" fill="#DF3226" />
          <rect x="4" y="8" width="6" height="2" fill="#DF3226" />
          <rect x="6" y="10" width="2" height="1" fill="#DF3226" />
          <rect x="3" y="4" width="2" height="2" fill="#FF8F87" />
        </svg>
      );

    case 'layers':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="12" height="4" fill="#181425" />
          <rect x="3" y="3" width="10" height="2" fill="#FFE42B" />
          <rect x="2" y="7" width="12" height="3" fill="#181425" />
          <rect x="3" y="8" width="10" height="1" fill="#2F75E2" />
          <rect x="2" y="11" width="12" height="3" fill="#181425" />
          <rect x="3" y="12" width="10" height="1" fill="#2EB357" />
        </svg>
      );

    case 'filter':
      return (
        <svg viewBox="0 0 14 14" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="2" width="12" height="2" fill="currentColor" />
          <rect x="3" y="5" width="8" height="2" fill="currentColor" />
          <rect x="5" y="8" width="4" height="4" fill="currentColor" />
        </svg>
      );

    case 'package':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" fill="#181425" />
          <rect x="3" y="3" width="10" height="10" fill="#EA8C2A" />
          <rect x="3" y="7" width="10" height="2" fill="#181425" />
          <rect x="7" y="3" width="2" height="10" fill="#181425" />
          <rect x="6" y="6" width="4" height="4" fill="#FFE42B" />
        </svg>
      );

    case 'cpu':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="3" width="14" height="10" fill="#181425" />
          <rect x="2" y="4" width="12" height="8" fill="#322B40" />
          <rect x="6" y="6" width="4" height="4" fill="#DF3226" />
          <rect x="7" y="7" width="2" height="2" fill="#FFE42B" />
          <rect x="3" y="11" width="2" height="2" fill="#FFE42B" />
          <rect x="7" y="11" width="2" height="2" fill="#FFE42B" />
          <rect x="11" y="11" width="2" height="2" fill="#FFE42B" />
        </svg>
      );

    case 'tag':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" fill="#181425" />
          <rect x="3" y="3" width="6" height="6" fill="#FFE42B" />
          <rect x="4" y="4" width="2" height="2" fill="#181425" />
          <rect x="6" y="6" width="8" height="8" fill="#181425" />
          <rect x="7" y="7" width="6" height="6" fill="#EA8C2A" />
        </svg>
      );

    case 'flag':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="1" width="2" height="14" fill="#181425" />
          <rect x="4" y="2" width="10" height="7" fill="#181425" />
          <rect x="4" y="3" width="9" height="5" fill="#DF3226" />
          <rect x="4" y="5" width="9" height="1" fill="#FFFFFF" />
          <rect x="7" y="3" width="1" height="5" fill="#FFFFFF" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="1" width="8" height="2" fill="currentColor" />
          <rect x="2" y="3" width="12" height="8" fill="currentColor" />
          <rect x="4" y="11" width="8" height="3" fill="currentColor" />
          <rect x="5" y="5" width="2" height="2" fill="#FFFBF4" />
          <rect x="9" y="5" width="2" height="2" fill="#FFFBF4" />
          <rect x="6" y="9" width="4" height="2" fill="#FFFBF4" />
          <rect x="6" y="12" width="4" height="2" fill="#FFFBF4" />
        </svg>
      );

    default:
      return null;
  }
};
