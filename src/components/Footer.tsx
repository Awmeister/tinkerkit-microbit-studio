import React from 'react';
import { PixelCoinSlot, PixelCreditLamp, PixelIcon } from './PixelSprites';
import { SensorIcon } from './SensorIcon';
import { useArcadeSound } from '../utils/SoundContext';

export const Footer: React.FC = () => {
  const { playClick } = useArcadeSound();

  return (
    <footer className="border-t-4 border-[#181425] bg-[#C8BEB2] text-xs text-[#2B2521]">
      {/* Møntdør-sektion inspireret af arkademaskinens nederste frontpanel */}
      <div className="px-4 sm:px-6 lg:px-8 py-7 space-y-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Venstre: Platform-skilt */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#322B40] border-[3px] border-[#181425] shadow-[2px_2px_0_#181425] flex items-center justify-center shrink-0">
              <SensorIcon name="Cpu" className="w-7 h-7" />
            </div>
            <div>
              <p className="font-pixel font-bold text-[#181425] text-xs sm:text-sm">
                micro:bit v2 og ElecFreaks Tinker Kit læringsplatform
              </p>
              <p className="text-xs text-[#4A423C] font-medium mt-0.5">
                Pædagogisk undervisningsværktøj udviklet til faget teknologiforståelse
              </p>
            </div>
          </div>

          {/* Center: Møntindkast og gule kreditlamper (Dribbble coin-door signatur) */}
          <div
            aria-hidden="true"
            className="flex items-center space-x-3 px-4 py-2 bg-[#B5ABA0] border-[3px] border-[#181425] shadow-[inset_0_3px_0_#9A9085]"
          >
            <PixelCreditLamp className="w-6 h-6 animate-arcade-blink" />
            <PixelCoinSlot className="w-7 h-9" />
            <div className="px-2 py-1 bg-[#261619] border-2 border-[#181425] font-pixel-display text-[9px] text-[#FFE42B] text-center leading-tight">
              FREE
              <br />
              PLAY
            </div>
            <PixelCoinSlot className="w-7 h-9" />
            <PixelCreditLamp className="w-6 h-6 animate-arcade-blink" />
          </div>

          {/* Højre: Eksterne værktøjslinks */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href="https://makecode.microbit.org"
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="pixel-btn pixel-btn-cream px-3 py-1.5 text-[11px] space-x-1.5"
            >
              <span>Microsoft MakeCode</span>
              <PixelIcon name="external" className="w-3 h-3" />
            </a>
            <a
              href="https://python.microbit.org"
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="pixel-btn pixel-btn-cream px-3 py-1.5 text-[11px] space-x-1.5"
            >
              <span>MicroPython-editor</span>
              <PixelIcon name="external" className="w-3 h-3" />
            </a>
            <a
              href="https://www.elecfreaks.com/learn-en/microbitKit/Tinker_Kit/tinker_kit.html"
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="pixel-btn pixel-btn-cream px-3 py-1.5 text-[11px] space-x-1.5"
            >
              <span>ElecFreaks Tinker Kit</span>
              <PixelIcon name="external" className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Nederste lavendelstribede sokkel */}
      <div className="arcade-marquee-bg border-t-4 border-[#181425] px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-semibold text-[#181425]">
          <p className="bg-[#FFFBF4]/90 border-2 border-[#181425] px-2.5 py-0.5">
            Klar til direkte deployment på GitHub Pages • 100 % statisk og browser-afviklet
          </p>
          <p className="bg-[#FFFBF4]/90 border-2 border-[#181425] px-2.5 py-0.5 flex items-center space-x-1.5">
            <span>Bygget med nysgerrighed og maker-glæde</span>
            <PixelIcon name="heart" className="w-3.5 h-3.5" />
          </p>
        </div>
      </div>
    </footer>
  );
};
