import React, { useEffect } from 'react';
import type { Sensor } from '../types';
import { SensorIcon } from './SensorIcon';
import { PixelIcon } from './PixelSprites';
import { useArcadeSound } from '../utils/SoundContext';

interface SensorModalProps {
  sensor: Sensor;
  onClose: () => void;
  onToggleSelect: (sensorId: string) => void;
  isSelected: boolean;
}

export const SensorModal: React.FC<SensorModalProps> = ({
  sensor,
  onClose,
  onToggleSelect,
  isSelected,
}) => {
  const { playSelect, playDeselect, playClick } = useArcadeSound();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181425]/75 animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={sensor.name}
        className="relative w-full max-w-lg bg-[#DDD3C6] border-[4px] border-[#181425] shadow-[8px_8px_0_#181425] overflow-hidden animate-modal-pop"
        onClick={e => e.stopPropagation()}
      >
        {/* Lavendel marquee-topbjælke */}
        <div className="arcade-marquee-bg border-b-[4px] border-[#181425] px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-11 h-11 bg-[#FFE42B] border-[3px] border-[#181425] shadow-[2px_2px_0_#181425] flex items-center justify-center shrink-0">
              <SensorIcon name={sensor.icon} className="w-7 h-7" />
            </div>
            <div className="min-w-0">
              <span className="inline-block px-1.5 py-0.5 bg-[#FFFBF4] border-2 border-[#181425] text-[10px] font-pixel text-[#181425] uppercase">
                {sensor.category === 'tinker_kit' ? 'ElecFreaks Tinker Kit' : 'micro:bit v2'}
              </span>
              <h3 className="font-pixel text-base sm:text-lg font-bold text-[#181425] mt-0.5 truncate">
                {sensor.name}
              </h3>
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

        {/* Indhold */}
        <div className="p-5 bg-[#FFFBF4] space-y-3.5 text-sm text-[#2B2521] leading-relaxed">
          <div className="p-3.5 bg-[#F6F0E6] border-[3px] border-[#181425]">
            <h4 className="font-pixel text-xs font-bold text-[#181425] uppercase tracking-wider mb-1.5 flex items-center space-x-1.5">
              <PixelIcon name="info" className="w-4 h-4 shrink-0" />
              <span>Hvordan virker den?</span>
            </h4>
            <p className="font-medium">{sensor.description}</p>
          </div>

          {/* Teknisk tip */}
          <div className="p-3.5 bg-[#FFF9E6] border-[3px] border-[#181425]">
            <h4 className="font-pixel text-xs font-bold text-[#181425] uppercase tracking-wider mb-1.5 flex items-center space-x-1.5">
              <PixelIcon name="lightbulb" className="w-4 h-4 shrink-0" />
              <span>Pædagogisk og teknisk tip</span>
            </h4>
            <p className="text-xs sm:text-sm font-medium text-[#352E2A]">{sensor.techTip}</p>
          </div>

          {/* Signaltype og port */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-[#F6F0E6] border-2 border-[#181425]">
              <span className="font-pixel text-[10px] text-[#5C524A] block mb-0.5">
                Signaltype:
              </span>
              <strong className="text-[#181425] font-code uppercase text-sm">
                {sensor.signalType}
              </strong>
            </div>

            <div className="p-3 bg-[#F6F0E6] border-2 border-[#181425]">
              <span className="font-pixel text-[10px] text-[#5C524A] block mb-0.5">
                Anbefalet port:
              </span>
              <strong className="text-[#1A4B9E] font-code text-xs">
                {sensor.pinRecommendation}
              </strong>
            </div>
          </div>
        </div>

        {/* Handlinger */}
        <div className="px-5 py-3.5 bg-[#DDD3C6] border-t-[3px] border-[#181425] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (isSelected) {
                playDeselect();
              } else {
                playSelect();
              }
              onToggleSelect(sensor.id);
              onClose();
            }}
            className={`pixel-btn px-4 py-2 text-xs ${
              isSelected ? 'pixel-btn-red' : 'pixel-btn-yellow'
            }`}
          >
            {isSelected ? 'Fjern fra mit udvalg' : '+ Vælg denne sensor'}
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              onClose();
            }}
            className="pixel-btn pixel-btn-cream px-4 py-2 text-xs"
          >
            Luk
          </button>
        </div>
      </div>
    </div>
  );
};
