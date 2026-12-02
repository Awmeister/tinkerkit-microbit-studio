import React from 'react';

interface SensorIconProps {
  name: string;
  className?: string;
}

/**
 * Custom 16-bit Pixel-Art Hardware Sprite Icons for all 17 BBC micro:bit v2 & ElecFreaks Tinker Kit sensors.
 * Drawn on crisp 16x16 pixel grids with heavy #181425 arcade outlines and 2-tone cel shading.
 */
export const SensorIcon: React.FC<SensorIconProps> = ({ name, className = 'w-6 h-6' }) => {
  switch (name) {
    // PIR Motion Sensor (White Fresnel dome + blue PCB + IR wave pixels)
    case 'Activity':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          {/* IR heat wave dots */}
          <rect x="7" y="0" width="2" height="1" fill="#EA8C2A" />
          <rect x="4" y="1" width="2" height="1" fill="#FFE42B" />
          <rect x="10" y="1" width="2" height="1" fill="#FFE42B" />
          {/* Dome */}
          <rect x="4" y="3" width="8" height="7" fill="#181425" />
          <rect x="5" y="4" width="6" height="5" fill="#FFFBF4" />
          <rect x="6" y="5" width="2" height="2" fill="#E3DDD4" />
          <rect x="9" y="6" width="2" height="2" fill="#D4C9BE" />
          {/* Blue Tinker Kit PCB */}
          <rect x="2" y="9" width="12" height="5" fill="#181425" />
          <rect x="3" y="10" width="10" height="3" fill="#2F75E2" />
          <rect x="5" y="14" width="2" height="2" fill="#FFE42B" />
          <rect x="9" y="14" width="2" height="2" fill="#DF3226" />
        </svg>
      );

    // Sonar:bit Ultrasonic Distance Sensor (Twin silver transducer eyes + cyan pulse)
    case 'Radio':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          {/* Cyan sound wave */}
          <rect x="5" y="1" width="6" height="1" fill="#24B8E8" />
          <rect x="3" y="2" width="2" height="1" fill="#24B8E8" />
          <rect x="11" y="2" width="2" height="1" fill="#24B8E8" />
          {/* PCB housing */}
          <rect x="1" y="4" width="14" height="10" fill="#181425" />
          <rect x="2" y="5" width="12" height="8" fill="#2F75E2" />
          {/* Left ultrasonic eye */}
          <rect x="3" y="6" width="4" height="5" fill="#181425" />
          <rect x="4" y="7" width="2" height="3" fill="#DDD3C6" />
          <rect x="4" y="7" width="1" height="1" fill="#FFFFFF" />
          {/* Right ultrasonic eye */}
          <rect x="9" y="6" width="4" height="5" fill="#181425" />
          <rect x="10" y="7" width="2" height="3" fill="#DDD3C6" />
          <rect x="10" y="7" width="1" height="1" fill="#FFFFFF" />
          {/* Connector pins */}
          <rect x="6" y="14" width="4" height="2" fill="#FFE42B" />
        </svg>
      );

    // Mini Servo 180° (Blue micro-servo body + white servo horn + 3 wires)
    case 'RotateCw':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          {/* White servo arm */}
          <rect x="2" y="1" width="12" height="4" fill="#181425" />
          <rect x="3" y="2" width="10" height="2" fill="#FFFBF4" />
          <rect x="7" y="2" width="2" height="2" fill="#B9AEA0" />
          {/* Blue micro servo box */}
          <rect x="3" y="5" width="10" height="9" fill="#181425" />
          <rect x="4" y="6" width="8" height="7" fill="#2F75E2" />
          <rect x="4" y="6" width="8" height="2" fill="#63A0FF" />
          <rect x="2" y="7" width="12" height="2" fill="#181425" />
          {/* 3 servo wires */}
          <rect x="5" y="14" width="2" height="2" fill="#6E5E57" />
          <rect x="7" y="14" width="2" height="2" fill="#DF3226" />
          <rect x="9" y="14" width="2" height="2" fill="#EA8C2A" />
        </svg>
      );

    // OLED Display 0.96" (Black pixel screen with cyan bar graph)
    case 'Monitor':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="2" width="14" height="12" fill="#181425" />
          <rect x="2" y="3" width="12" height="10" fill="#2F75E2" />
          {/* Inner OLED glass */}
          <rect x="3" y="4" width="10" height="7" fill="#181425" />
          {/* Yellow header bar + cyan pixel graph */}
          <rect x="4" y="5" width="8" height="1" fill="#FFE42B" />
          <rect x="4" y="8" width="2" height="2" fill="#59C8FF" />
          <rect x="7" y="7" width="2" height="3" fill="#59C8FF" />
          <rect x="10" y="6" width="2" height="4" fill="#59C8FF" />
          {/* I2C pins */}
          <rect x="4" y="14" width="2" height="2" fill="#FFE42B" />
          <rect x="7" y="14" width="2" height="2" fill="#FFE42B" />
          <rect x="10" y="14" width="2" height="2" fill="#FFE42B" />
        </svg>
      );

    // Soil Moisture Sensor (Golden fork probes + blue water drop)
    case 'Droplets':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          {/* Blue PCB top */}
          <rect x="3" y="1" width="10" height="5" fill="#181425" />
          <rect x="4" y="2" width="8" height="3" fill="#2F75E2" />
          {/* Twin golden fork prongs */}
          <rect x="3" y="6" width="4" height="9" fill="#181425" />
          <rect x="4" y="6" width="2" height="8" fill="#FFE42B" />
          <rect x="9" y="6" width="4" height="9" fill="#181425" />
          <rect x="10" y="6" width="2" height="8" fill="#FFE42B" />
          {/* Cyan water droplet */}
          <rect x="7" y="8" width="2" height="2" fill="#24B8E8" />
          <rect x="6" y="10" width="4" height="3" fill="#24B8E8" />
          <rect x="7" y="10" width="1" height="1" fill="#FFFFFF" />
        </svg>
      );

    // Crash Sensor / Microswitch (Red/black switch with silver lever)
    case 'MousePointerClick':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          {/* Silver lever arm */}
          <rect x="2" y="2" width="10" height="2" fill="#181425" />
          <rect x="3" y="3" width="9" height="1" fill="#DDD3C6" />
          {/* Red actuator nub */}
          <rect x="6" y="4" width="3" height="2" fill="#DF3226" />
          {/* Switch body */}
          <rect x="2" y="6" width="12" height="8" fill="#181425" />
          <rect x="3" y="7" width="10" height="6" fill="#4A423C" />
          <rect x="4" y="8" width="8" height="2" fill="#DF3226" />
          <rect x="4" y="14" width="2" height="2" fill="#FFE42B" />
          <rect x="10" y="14" width="2" height="2" fill="#FFE42B" />
        </svg>
      );

    // ADKeypad (5 colorful arcade buttons A-E)
    case 'Keyboard':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="3" width="14" height="11" fill="#181425" />
          <rect x="2" y="4" width="12" height="9" fill="#2F75E2" />
          {/* 5 colored buttons */}
          <rect x="3" y="5" width="3" height="3" fill="#DF3226" />
          <rect x="7" y="5" width="3" height="3" fill="#FFE42B" />
          <rect x="11" y="5" width="2" height="3" fill="#2EB357" />
          <rect x="4" y="9" width="3" height="3" fill="#EA8C2A" />
          <rect x="9" y="9" width="3" height="3" fill="#B9A8E8" />
        </svg>
      );

    // Potentiometer (Rotary dial knob)
    case 'Sliders':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" fill="#181425" />
          <rect x="3" y="3" width="10" height="10" fill="#2F75E2" />
          {/* Circular pixel dial */}
          <rect x="5" y="4" width="6" height="8" fill="#181425" />
          <rect x="4" y="5" width="8" height="6" fill="#181425" />
          <rect x="5" y="5" width="6" height="6" fill="#FFE42B" />
          {/* Indicator notch */}
          <rect x="7" y="5" width="2" height="3" fill="#181425" />
          <rect x="5" y="14" width="6" height="2" fill="#DDD3C6" />
        </svg>
      );

    // Passive Buzzer (Black piezo cylinder + gold center + music note)
    case 'Volume2':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          {/* Floating note */}
          <rect x="11" y="1" width="4" height="2" fill="#EA8C2A" />
          <rect x="11" y="3" width="1" height="4" fill="#EA8C2A" />
          <rect x="9" y="5" width="3" height="2" fill="#EA8C2A" />
          {/* Piezo cylinder */}
          <rect x="2" y="4" width="9" height="10" fill="#181425" />
          <rect x="3" y="5" width="7" height="8" fill="#322B40" />
          <rect x="5" y="7" width="3" height="4" fill="#FFE42B" />
          <rect x="6" y="8" width="1" height="2" fill="#181425" />
        </svg>
      );

    // Built-in Microphone v2 (Mic + glowing red LED indicator)
    case 'Mic':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="1" width="6" height="8" fill="#181425" />
          <rect x="6" y="2" width="4" height="6" fill="#DDD3C6" />
          <rect x="6" y="4" width="4" height="1" fill="#8D8175" />
          <rect x="6" y="6" width="4" height="1" fill="#8D8175" />
          {/* Stand */}
          <rect x="3" y="6" width="2" height="5" fill="#181425" />
          <rect x="11" y="6" width="2" height="5" fill="#181425" />
          <rect x="4" y="10" width="8" height="2" fill="#181425" />
          <rect x="7" y="12" width="2" height="2" fill="#181425" />
          <rect x="4" y="14" width="8" height="2" fill="#181425" />
          {/* micro:bit v2 red mic LED */}
          <rect x="12" y="2" width="3" height="3" fill="#DF3226" />
          <rect x="13" y="2" width="1" height="1" fill="#FFFFFF" />
        </svg>
      );

    // Built-in Speaker v2 (Magnetic speaker + sound waves)
    case 'Speaker':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="2" width="11" height="12" fill="#181425" />
          <rect x="2" y="3" width="9" height="10" fill="#4A423C" />
          <rect x="4" y="5" width="5" height="6" fill="#181425" />
          <rect x="5" y="6" width="3" height="4" fill="#B9A8E8" />
          <rect x="6" y="7" width="1" height="2" fill="#FFE42B" />
          {/* Waves */}
          <rect x="13" y="5" width="2" height="6" fill="#24B8E8" />
        </svg>
      );

    // Golden Capacitive Touch Logo (v2)
    case 'Fingerprint':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="4" width="14" height="8" fill="#181425" />
          <rect x="2" y="5" width="12" height="6" fill="#FFE42B" />
          <rect x="3" y="6" width="10" height="1" fill="#FFF7A6" />
          {/* Two micro:bit logo eyes */}
          <rect x="4" y="7" width="2" height="2" fill="#181425" />
          <rect x="10" y="7" width="2" height="2" fill="#181425" />
          {/* Sparkles */}
          <rect x="7" y="1" width="2" height="2" fill="#EA8C2A" />
          <rect x="12" y="1" width="2" height="2" fill="#FFE42B" />
        </svg>
      );

    // Accelerometer / Motion Compass
    case 'Compass':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="2" width="10" height="12" fill="#181425" />
          <rect x="2" y="3" width="12" height="10" fill="#181425" />
          <rect x="4" y="3" width="8" height="10" fill="#FFFBF4" />
          <rect x="3" y="4" width="10" height="8" fill="#FFFBF4" />
          {/* Red North needle & Blue South needle */}
          <rect x="7" y="4" width="2" height="4" fill="#DF3226" />
          <rect x="7" y="8" width="2" height="4" fill="#2F75E2" />
          <rect x="7" y="7" width="2" height="2" fill="#FFE42B" />
        </svg>
      );

    // Light Sensor (Pixel Sun)
    case 'Sun':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="0" width="2" height="3" fill="#EA8C2A" />
          <rect x="7" y="13" width="2" height="3" fill="#EA8C2A" />
          <rect x="0" y="7" width="3" height="2" fill="#EA8C2A" />
          <rect x="13" y="7" width="3" height="2" fill="#EA8C2A" />
          <rect x="2" y="2" width="2" height="2" fill="#FFE42B" />
          <rect x="12" y="2" width="2" height="2" fill="#FFE42B" />
          <rect x="2" y="12" width="2" height="2" fill="#FFE42B" />
          <rect x="12" y="12" width="2" height="2" fill="#FFE42B" />
          {/* Sun core */}
          <rect x="4" y="4" width="8" height="8" fill="#181425" />
          <rect x="5" y="5" width="6" height="6" fill="#FFE42B" />
          <rect x="6" y="6" width="2" height="2" fill="#FFFFFF" />
        </svg>
      );

    // Temperature Sensor (Pixel Thermometer)
    case 'Thermometer':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="6" y="1" width="4" height="9" fill="#181425" />
          <rect x="4" y="9" width="8" height="6" fill="#181425" />
          <rect x="7" y="2" width="2" height="7" fill="#FFFBF4" />
          <rect x="7" y="5" width="2" height="5" fill="#DF3226" />
          <rect x="5" y="10" width="6" height="4" fill="#DF3226" />
          <rect x="6" y="11" width="2" height="1" fill="#FF9E96" />
          {/* Tick marks */}
          <rect x="11" y="3" width="2" height="1" fill="#181425" />
          <rect x="11" y="5" width="2" height="1" fill="#181425" />
          <rect x="11" y="7" width="2" height="1" fill="#181425" />
        </svg>
      );

    // Physical Buttons A & B
    case 'ToggleRight':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          {/* Button A (red) */}
          <rect x="1" y="4" width="6" height="8" fill="#181425" />
          <rect x="2" y="5" width="4" height="6" fill="#DF3226" />
          <rect x="3" y="6" width="2" height="2" fill="#FF8A7E" />
          {/* Button B (yellow) */}
          <rect x="9" y="4" width="6" height="8" fill="#181425" />
          <rect x="10" y="5" width="4" height="6" fill="#FFE42B" />
          <rect x="11" y="6" width="2" height="2" fill="#FFF7A6" />
        </svg>
      );

    // 5x5 LED Matrix Display (Mini micro:bit with red LED heart)
    case 'Grid':
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="2" width="14" height="12" fill="#181425" />
          <rect x="2" y="3" width="12" height="10" fill="#322B40" />
          {/* 5x5 LED Heart */}
          <rect x="4" y="4" width="2" height="2" fill="#FF3B30" />
          <rect x="10" y="4" width="2" height="2" fill="#FF3B30" />
          <rect x="3" y="6" width="10" height="2" fill="#FF3B30" />
          <rect x="5" y="8" width="6" height="2" fill="#FF3B30" />
          <rect x="7" y="10" width="2" height="2" fill="#FF3B30" />
        </svg>
      );

    // Default BBC micro:bit v2 pixel sprite
    default:
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="2" width="14" height="11" fill="#181425" />
          <rect x="2" y="3" width="12" height="9" fill="#322B40" />
          <rect x="6" y="4" width="4" height="1" fill="#FFE42B" />
          <rect x="5" y="6" width="6" height="4" fill="#DF3226" />
          <rect x="6" y="7" width="4" height="2" fill="#FF8A7E" />
          <rect x="2" y="12" width="2" height="2" fill="#FFE42B" />
          <rect x="5" y="12" width="2" height="2" fill="#FFE42B" />
          <rect x="9" y="12" width="2" height="2" fill="#FFE42B" />
          <rect x="12" y="12" width="2" height="2" fill="#FFE42B" />
        </svg>
      );
  }
};
