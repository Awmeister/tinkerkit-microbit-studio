import React from 'react';
import { PixelIcon } from './PixelSprites';
import { SensorIcon } from './SensorIcon';
import { useArcadeSound } from '../utils/SoundContext';

interface HeaderProps {
  onOpenGettingStarted: () => void;
  onGoHome?: () => void;
  selectedCount: number;
  totalSensors: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenGettingStarted,
  onGoHome,
  selectedCount,
  totalSensors,
}) => {
  const { soundEnabled, toggleSound, playClick } = useArcadeSound();

  return (
    <header className="sticky top-0 z-40 w-full arcade-marquee-bg border-b-4 border-[#181425] shadow-[0_4px_0_rgba(24,20,37,0.22)]">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[64px] sm:min-h-[68px] py-2 gap-2">
          {/* Venstre: Arcade Marquee-plade med logo og diagonal glimt-animation */}
          <button
            type="button"
            onClick={() => {
              playClick();
              onGoHome?.();
            }}
            className="group relative overflow-hidden shrink-0 flex items-center space-x-2 sm:space-x-2.5 px-2 sm:px-3 py-1 sm:py-1.5 bg-[#FFFBF4] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[1px] active:translate-y-[1px] transition-transform cursor-pointer text-left"
            title="Tilbage til forside"
          >
            {/* Periodisk hvidt diagonal-glimt som på Dribbble TORA-skiltet */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-white/75 animate-marquee-glint"
            />

            <div className="relative w-7 h-7 sm:w-9 sm:h-9 bg-[#322B40] border-2 border-[#181425] flex items-center justify-center shrink-0">
              <SensorIcon name="Cpu" className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>

            <div className="relative leading-none">
              <div className="flex items-center space-x-1 sm:space-x-1.5">
                <span className="font-pixel-display text-[10px] sm:text-sm text-[#181425] tracking-tight whitespace-nowrap">
                  micro:bit
                </span>
                <span className="font-pixel-display text-[9px] sm:text-xs px-1 sm:px-1.5 py-0.5 bg-[#DF3226] text-white border-2 border-[#181425] shrink-0">
                  v2
                </span>
              </div>
              <span className="block font-pixel text-[9px] sm:text-[11px] text-[#4A423C] mt-1 tracking-wide whitespace-nowrap">
                Tinker Kit Studio
              </span>
            </div>
          </button>

          {/* Højre: Sensor-tæller, 8-bit lydknap og arkade-handlinger */}
          <div className="flex items-center flex-nowrap shrink-0 justify-end gap-1 sm:gap-2">
            {/* Live sensor-tæller (HUD-mærkat) */}
            <div className="hidden lg:flex items-center space-x-2 px-2.5 py-1.5 bg-[#261619] text-[#FFFBF4] border-[3px] border-[#181425] shadow-[inset_0_2px_0_rgba(0,0,0,0.45)] text-xs font-pixel">
              <span className="inline-block w-2.5 h-2.5 bg-[#FFE42B] border border-[#181425] animate-arcade-blink" />
              <span>
                Valgt:{' '}
                <strong className="text-[#FFE42B]">{selectedCount}</strong>/{totalSensors}
              </span>
            </div>

            {/* Valgfri 8-bit arkadelyd-knap (slået fra som standard) */}
            <button
              type="button"
              onClick={toggleSound}
              className={`pixel-btn p-1.5 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs sm:space-x-1.5 ${
                soundEnabled ? 'pixel-btn-green' : 'pixel-btn-putty'
              }`}
              title={soundEnabled ? 'Slå 8-bit arkadelyd fra' : 'Slå 8-bit arkadelyd til'}
              aria-label={soundEnabled ? 'Slå 8-bit arkadelyd fra' : 'Slå 8-bit arkadelyd til'}
              aria-pressed={soundEnabled}
            >
              <PixelIcon
                name={soundEnabled ? 'speakerOn' : 'speakerOff'}
                className="w-4 h-4 shrink-0"
              />
              <span className="hidden md:inline">
                {soundEnabled ? 'Lyd: til' : 'Lyd: fra'}
              </span>
            </button>

            {/* Hardware-guide knap */}
            <button
              type="button"
              onClick={() => {
                playClick();
                onOpenGettingStarted();
              }}
              className="pixel-btn pixel-btn-yellow p-1.5 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs sm:space-x-1.5"
              title="Kom godt i gang med hardware og ledninger"
              aria-label="Hardware-guide"
            >
              <PixelIcon name="wrench" className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Hardware-guide</span>
            </button>

            {/* ElecFreaks dokumentation */}
            <a
              href="https://www.elecfreaks.com/learn-en/microbitKit/Tinker_Kit/tinker_kit.html"
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="pixel-btn pixel-btn-blue p-1.5 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs sm:space-x-1.5"
              title="Officiel ElecFreaks dokumentation"
              aria-label="ElecFreaks dokumentation"
            >
              <PixelIcon name="book" className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">ElecFreaks dokumentation</span>
              <span className="hidden sm:inline xl:hidden">ElecFreaks</span>
              <PixelIcon name="external" className="hidden sm:inline w-3 h-3 shrink-0" />
            </a>

            {/* GitHub link */}
            <a
              href="https://github.com/Awmeister/tinkerkit-microbit-studio"
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="pixel-btn pixel-btn-cream p-1.5 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs sm:space-x-1.5"
              title="Se kildekoden på GitHub"
              aria-label="Se kildekoden på GitHub"
            >
              <PixelIcon name="github" className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
