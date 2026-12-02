import React, { useEffect } from 'react';
import { PixelIcon, PixelMicrobitRig } from './PixelSprites';
import { useArcadeSound } from '../utils/SoundContext';

interface GettingStartedModalProps {
  onClose: () => void;
}

export const GettingStartedModal: React.FC<GettingStartedModalProps> = ({ onClose }) => {
  const { playClick, playSelect } = useArcadeSound();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181425]/75 overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Kom godt i gang: Hardware og ledninger"
        className="relative w-full max-w-2xl bg-[#DDD3C6] border-[4px] border-[#181425] shadow-[8px_8px_0_#181425] overflow-hidden my-auto animate-modal-pop"
        onClick={e => e.stopPropagation()}
      >
        {/* Lavendel marquee-header */}
        <div className="arcade-marquee-bg border-b-[4px] border-[#181425] px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-1.5 bg-[#FFFBF4] border-[3px] border-[#181425] shadow-[2px_2px_0_#181425] shrink-0">
              <PixelMicrobitRig className="w-12 h-9" />
            </div>
            <div>
              <h3 className="font-pixel text-base sm:text-lg font-bold text-[#181425]">
                Kom godt i gang: Hardware og ledninger
              </h3>
              <p className="text-xs font-semibold text-[#2B2521]">
                Lynhurtig guide til BBC micro:bit v2 og ElecFreaks Tinker Kit
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playClick();
              onClose();
            }}
            className="pixel-btn pixel-btn-red p-1.5 shrink-0"
            aria-label="Luk vindue"
          >
            <PixelIcon name="close" className="w-4 h-4" />
          </button>
        </div>

        {/* Guide-indhold */}
        <div className="p-5 sm:p-6 bg-[#FFFBF4] space-y-4 text-xs sm:text-sm text-[#2B2521] leading-relaxed">
          {/* 1. Hvad er Octopus:bit boardet? */}
          <div className="p-4 bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425]">
            <h4 className="font-pixel font-bold text-[#181425] text-xs sm:text-sm flex items-center space-x-2 mb-1.5">
              <PixelIcon name="layers" className="w-4 h-4 shrink-0" />
              <span>1. Hvad er Octopus:bit breakout-boardet?</span>
            </h4>
            <p className="font-medium">
              Octopus:bit er det blå udvidelseskort, der følger med Tinker Kittet. Microbitten stikkes direkte ned i det store stik med skærmen vendt fremad. Kortet forvandler microbittens små stikben til brugervenlige 3-bens porte, som passer perfekt til ledningerne i kittet.
            </p>
          </div>

          {/* 2. G-V-S Farvekode */}
          <div className="p-4 bg-[#EEF7FF] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425]">
            <h4 className="font-pixel font-bold text-[#181425] text-xs sm:text-sm flex items-center space-x-2 mb-2">
              <PixelIcon name="zap" className="w-4 h-4 shrink-0" />
              <span>2. Den gyldne regel: G-V-S farvekoden</span>
            </h4>
            <p className="mb-3 font-medium">
              Hvert stik på Octopus:bit har 3 farvede ben i en række. Sørg altid for at vende ledningen rigtigt:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-code text-xs">
              <div className="p-2.5 bg-[#261619] text-[#FFFBF4] border-2 border-[#181425]">
                <span className="block text-[#DDD3C6] font-bold">G = Ground (Jord)</span>
                Sort eller brun ledning (0 Volt)
              </div>
              <div className="p-2.5 bg-[#DF3226] text-white border-2 border-[#181425]">
                <span className="block text-[#FFE42B] font-bold">V = VCC (Strøm)</span>
                Rød ledning (3.3 Volt forsyning)
              </div>
              <div className="p-2.5 bg-[#FFE42B] text-[#181425] border-2 border-[#181425]">
                <span className="block font-bold">S = Signal (Data)</span>
                Gul, hvid el. orange ledning
              </div>
            </div>
          </div>

          {/* 3. micro:bit v2 fordele */}
          <div className="p-4 bg-[#EAF9EE] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425]">
            <h4 className="font-pixel font-bold text-[#181425] text-xs sm:text-sm flex items-center space-x-2 mb-1.5">
              <PixelIcon name="shield" className="w-4 h-4 shrink-0" />
              <span>3. Fordele ved micro:bit v2</span>
            </h4>
            <p className="font-medium text-xs sm:text-sm">
              Version 2 af micro:bit har en indbygget mikrofon med rød LED-diode, en integreret højttaler på bagsiden og et touch-følsomt guld-logo på toppen. Du behøver derfor ofte færre kabler for at lave lyd og interaktion.
            </p>
          </div>
        </div>

        {/* Luk knap */}
        <div className="px-5 py-3.5 bg-[#DDD3C6] border-t-[3px] border-[#181425] flex justify-end">
          <button
            type="button"
            onClick={() => {
              playSelect();
              onClose();
            }}
            className="pixel-btn pixel-btn-yellow px-5 py-2 text-xs sm:text-sm"
          >
            Forstået, lad os bygge!
          </button>
        </div>
      </div>
    </div>
  );
};
