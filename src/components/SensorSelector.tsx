import React, { useState } from 'react';
import type { Sensor, SensorCategory } from '../types';
import { SensorIcon } from './SensorIcon';
import { PixelIcon } from './PixelSprites';
import { useArcadeSound } from '../utils/SoundContext';

interface SensorSelectorProps {
  sensors: Sensor[];
  selectedSensorIds: string[];
  onToggleSensor: (sensorId: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  onSelectOnlyCategory: (category: SensorCategory) => void;
  onOpenSensorDetail: (sensor: Sensor) => void;
}

export const SensorSelector: React.FC<SensorSelectorProps> = ({
  sensors,
  selectedSensorIds,
  onToggleSensor,
  onSelectAll,
  onClearAll,
  onSelectOnlyCategory,
  onOpenSensorDetail,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | SensorCategory>('all');
  const { playSelect, playDeselect, playTab, playClick } = useArcadeSound();

  const filteredSensors = sensors.filter(sensor => {
    if (activeTab === 'all') return true;
    return sensor.category === activeTab;
  });

  const tinkerKitCount = sensors.filter(s => s.category === 'tinker_kit').length;
  const v2Count = sensors.filter(s => s.category === 'microbit_v2').length;

  const handleToggle = (sensorId: string, currentlySelected: boolean) => {
    if (currentlySelected) {
      playDeselect();
    } else {
      playSelect();
    }
    onToggleSensor(sensorId);
  };

  return (
    <section className="py-7 sm:py-9 px-4 sm:px-6 lg:px-8 border-b-4 border-[#181425] bg-[#DDD3C6]">
      {/* Sektionsoverskrift og hurtig-knapper */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center space-x-2 mb-2">
            <span className="pixel-badge px-2 py-0.5 bg-[#DF3226] text-white text-[10px]">
              1P UDSTYR
            </span>
            <span className="font-pixel text-[11px] text-[#4A423C]">
              {selectedSensorIds.length} af {sensors.length} moduler valgt
            </span>
          </div>
          <h2 className="font-pixel text-lg sm:text-2xl font-bold text-[#181425] tracking-tight">
            Hvilke sensorer vil du arbejde med?
          </h2>
          <p className="text-sm text-[#4A423C] mt-1 max-w-2xl font-medium">
            Klik på de moduler og sensorer, du har liggende foran dig. Siden finder automatisk ud af, hvilke projekter du kan bygge lige nu.
          </p>
        </div>

        {/* Hurtig-handlinger (arkadeknapper) */}
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playSelect();
              onSelectAll();
            }}
            className="pixel-btn pixel-btn-cream px-2.5 py-1.5 text-[11px] whitespace-nowrap"
          >
            Vælg alle ({sensors.length})
          </button>
          <button
            type="button"
            onClick={() => {
              playTab();
              onSelectOnlyCategory('tinker_kit');
            }}
            className="pixel-btn pixel-btn-lavender px-2.5 py-1.5 text-[11px] whitespace-nowrap"
          >
            Kun Tinker Kit
          </button>
          <button
            type="button"
            onClick={() => {
              playTab();
              onSelectOnlyCategory('microbit_v2');
            }}
            className="pixel-btn pixel-btn-lavender px-2.5 py-1.5 text-[11px] whitespace-nowrap"
          >
            Kun micro:bit v2
          </button>
          <button
            type="button"
            onClick={() => {
              playDeselect();
              onClearAll();
            }}
            className="pixel-btn pixel-btn-putty px-2.5 py-1.5 text-[11px] whitespace-nowrap"
          >
            Nulstil
          </button>
        </div>
      </div>

      {/* Kategori-faner som fysiske arkade-kontakter */}
      <div className="flex flex-wrap items-center gap-2 mb-6 p-2 bg-[#CFC4B6] border-[3px] border-[#181425] shadow-[inset_0_3px_0_#B3A798]">
        <button
          type="button"
          onClick={() => {
            playTab();
            setActiveTab('all');
          }}
          className={`pixel-btn px-3 py-1.5 text-xs space-x-2 ${
            activeTab === 'all' ? 'pixel-btn-yellow' : 'pixel-btn-cream'
          }`}
        >
          <PixelIcon name="layers" className="w-4 h-4 shrink-0" />
          <span>Alle moduler ({sensors.length})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playTab();
            setActiveTab('tinker_kit');
          }}
          className={`pixel-btn px-3 py-1.5 text-xs space-x-2 ${
            activeTab === 'tinker_kit' ? 'pixel-btn-yellow' : 'pixel-btn-cream'
          }`}
        >
          <PixelIcon name="package" className="w-4 h-4 shrink-0" />
          <span>ElecFreaks Tinker Kit ({tinkerKitCount})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playTab();
            setActiveTab('microbit_v2');
          }}
          className={`pixel-btn px-3 py-1.5 text-xs space-x-2 ${
            activeTab === 'microbit_v2' ? 'pixel-btn-yellow' : 'pixel-btn-cream'
          }`}
        >
          <PixelIcon name="cpu" className="w-4 h-4 shrink-0" />
          <span>micro:bit v2 indbyggede ({v2Count})</span>
        </button>
      </div>

      {/* Sensor Grid — 16-bit hardware-patroner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
        {filteredSensors.map(sensor => {
          const isSelected = selectedSensorIds.includes(sensor.id);

          return (
            <div
              key={sensor.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => handleToggle(sensor.id, isSelected)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggle(sensor.id, isSelected);
                }
              }}
              className={`group relative cursor-pointer select-none border-[3px] border-[#181425] transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#FFFBF4] shadow-[4px_4px_0_#181425] hover:-translate-x-[1px] hover:-translate-y-[1px]'
                  : 'bg-[#EBE3D8] shadow-[2px_2px_0_#181425] opacity-90 hover:opacity-100 hover:bg-[#F5EFE6]'
              }`}
            >
              {/* Top status-bjælke på valgte sensorer */}
              <div
                className={`h-2 w-full border-b-2 border-[#181425] ${
                  isSelected ? 'bg-[#2F75E2]' : 'bg-[#B9AEA0]'
                }`}
              />

              <div className="p-3.5 flex-1 flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    {/* Pixel-sprite og navn */}
                    <div className="flex items-start space-x-2.5 min-w-0 flex-1">
                      <div
                        className={`w-10 h-10 border-2 border-[#181425] flex items-center justify-center shrink-0 shadow-[2px_2px_0_#181425] ${
                          isSelected ? 'bg-[#FFE42B]' : 'bg-[#DDD3C6]'
                        }`}
                      >
                        <SensorIcon name={sensor.icon} className="w-7 h-7" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-retro-body text-[14px] font-bold text-[#181425] leading-tight break-words [overflow-wrap:anywhere] hyphens-auto">
                          {sensor.name}
                        </h3>
                        <span className="text-[11px] font-code text-[#5C524A] block mt-0.5 truncate">
                          {sensor.pinRecommendation}
                        </span>
                      </div>
                    </div>

                    {/* Pixel afkrydsningsboks */}
                    <div
                      className={`w-6 h-6 border-2 border-[#181425] flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#2EB357] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.4)]'
                          : 'bg-[#DDD3C6] text-transparent'
                      }`}
                    >
                      {isSelected && <PixelIcon name="check" className="w-3.5 h-3.5 animate-check-pop" />}
                    </div>
                  </div>

                  {/* Kort beskrivelse */}
                  <p className="text-xs text-[#4A423C] mt-2.5 line-clamp-2 leading-relaxed font-medium">
                    {sensor.shortDesc}
                  </p>
                </div>

                {/* Nederste linje med signaltype og Info-knap */}
                <div className="mt-3 pt-2.5 border-t-2 border-dashed border-[#BEB3A5] flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] px-2 py-0.5 border-2 border-[#181425] font-code font-bold uppercase ${
                      sensor.signalType === 'i2c'
                        ? 'bg-[#B9A8E8] text-[#181425]'
                        : sensor.signalType === 'analog'
                        ? 'bg-[#FFE42B] text-[#181425]'
                        : sensor.signalType === 'digital'
                        ? 'bg-[#9CE3FF] text-[#181425]'
                        : 'bg-[#F3ECE2] text-[#181425]'
                    }`}
                  >
                    {sensor.signalType === 'i2c'
                      ? 'I2C bus'
                      : sensor.signalType === 'analog'
                      ? 'Analog 0-1023'
                      : sensor.signalType === 'digital'
                      ? 'Digital 0/1'
                      : 'micro:bit v2'}
                  </span>

                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      playClick();
                      onOpenSensorDetail(sensor);
                    }}
                    className="p-1 bg-[#FFFBF4] hover:bg-[#FFE42B] border-2 border-[#181425] shadow-[1px_1px_0_#181425] transition-colors"
                    title={`Læs mere om ${sensor.name}`}
                    aria-label={`Læs mere om ${sensor.name}`}
                  >
                    <PixelIcon name="info" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
