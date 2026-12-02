import React from 'react';
import type { Project, Sensor } from '../types';
import { SensorIcon } from './SensorIcon';
import { PixelIcon } from './PixelSprites';
import { useArcadeSound } from '../utils/SoundContext';

interface ProjectCardProps {
  project: Project;
  sensors: Sensor[];
  selectedSensorIds: string[];
  onOpenProject: (project: Project) => void;
  onSelectMissingSensor: (sensorId: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  sensors,
  selectedSensorIds,
  onOpenProject,
  onSelectMissingSensor,
}) => {
  const { playSelect } = useArcadeSound();

  const missingSensorIds = project.requiredSensors.filter(
    id => !selectedSensorIds.includes(id)
  );

  const isReady = missingSensorIds.length === 0;
  const isMissingOne = missingSensorIds.length === 1;

  const getSensorById = (id: string) => sensors.find(s => s.id === id);

  return (
    <article
      className={`border-[3px] border-[#181425] flex flex-col justify-between transition-transform duration-100 hover:-translate-x-[1px] hover:-translate-y-[2px] ${
        isReady
          ? 'bg-[#FFFBF4] shadow-[5px_5px_0_#181425]'
          : isMissingOne
          ? 'bg-[#F8F2E8] shadow-[4px_4px_0_#181425]'
          : 'bg-[#EBE3D8] shadow-[3px_3px_0_#181425] opacity-90 hover:opacity-100'
      }`}
    >
      {/* Patron-topbjælke (farvekodet efter status) */}
      <div
        className={`px-4 py-2 border-b-[3px] border-[#181425] flex items-center justify-between gap-2 ${
          isReady
            ? 'bg-[#2EB357] text-white'
            : isMissingOne
            ? 'bg-[#EA8C2A] text-[#181425]'
            : 'bg-[#BEB3A5] text-[#181425]'
        }`}
      >
        <div className="flex items-center space-x-2 min-w-0">
          {isReady ? (
            <span className="inline-block w-2.5 h-2.5 bg-[#FFE42B] border border-[#181425] animate-arcade-blink shrink-0" />
          ) : isMissingOne ? (
            <PixelIcon name="alert" className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <span className="inline-block w-2.5 h-2.5 bg-[#6E5E57] border border-[#181425] shrink-0" />
          )}
          <span className="font-pixel text-[11px] font-bold truncate">
            {isReady
              ? 'Klar til at bygge'
              : isMissingOne
              ? 'Mangler 1 sensor'
              : `Mangler ${missingSensorIds.length} sensorer`}
          </span>
        </div>

        {/* Sværhedsgrad og tid */}
        <div className="flex items-center space-x-1.5 shrink-0">
          <span
            className={`px-1.5 py-0.5 border-2 border-[#181425] font-pixel text-[10px] font-bold ${
              project.difficulty === 'begynder'
                ? 'bg-[#9CE3FF] text-[#181425]'
                : project.difficulty === 'mellem'
                ? 'bg-[#B9A8E8] text-[#181425]'
                : 'bg-[#DF3226] text-white'
            }`}
          >
            {project.difficulty === 'begynder'
              ? 'Begynder'
              : project.difficulty === 'mellem'
              ? 'Mellem'
              : 'Udfordring'}
          </span>
        </div>
      </div>

      {/* Kort-indhold */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center space-x-1 text-xs font-code font-bold text-[#5C524A]">
            <PixelIcon name="clock" className="w-3.5 h-3.5" />
            <span>{project.estimatedTime}</span>
          </span>
        </div>

        {/* Titel og tagline */}
        <h3 className="font-pixel text-base font-bold text-[#181425] leading-snug">
          {project.title}
        </h3>
        <p className="text-sm text-[#4A423C] mt-1.5 line-clamp-2 leading-relaxed font-medium">
          {project.tagline}
        </p>

        {/* Påkrævet hardware */}
        <div className="mt-4 pt-3.5 border-t-2 border-dashed border-[#BEB3A5]">
          <p className="font-pixel text-[10px] text-[#5C524A] uppercase tracking-wider mb-2">
            Påkrævet hardware:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.requiredSensors.map(sensorId => {
              const sensor = getSensorById(sensorId);
              const isSelected = selectedSensorIds.includes(sensorId);

              if (!sensor) return null;

              if (isSelected) {
                return (
                  <span
                    key={sensorId}
                    className="inline-flex items-center space-x-1.5 px-2 py-1 bg-[#F3ECE2] text-[#181425] border-2 border-[#181425] text-xs font-semibold"
                    title={`${sensor.name} er valgt`}
                  >
                    <SensorIcon name={sensor.icon} className="w-4 h-4 shrink-0" />
                    <span>{sensor.name}</span>
                  </span>
                );
              }

              return (
                <button
                  type="button"
                  key={sensorId}
                  onClick={() => {
                    playSelect();
                    onSelectMissingSensor(sensorId);
                  }}
                  className="inline-flex items-center space-x-1.5 px-2 py-1 bg-[#FFE9C2] hover:bg-[#FFE42B] text-[#181425] border-2 border-[#181425] shadow-[2px_2px_0_#181425] active:translate-x-[1px] active:translate-y-[1px] text-xs font-bold cursor-pointer transition-colors"
                  title={`Klik for at vælge ${sensor.name}`}
                >
                  <SensorIcon name={sensor.icon} className="w-4 h-4 shrink-0" />
                  <span>{sensor.name}</span>
                  <PixelIcon name="plus" className="w-3 h-3 text-[#DF3226]" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Hvis der mangler præcis 1 sensor */}
        {isMissingOne && (
          <div className="mt-3.5 p-2.5 bg-[#FFF1D6] border-2 border-[#181425] text-xs text-[#181425] flex items-center justify-between gap-2">
            <span className="font-medium">
              Tilføj <strong>{getSensorById(missingSensorIds[0])?.name}</strong> for at låse op:
            </span>
            <button
              type="button"
              onClick={() => {
                playSelect();
                onSelectMissingSensor(missingSensorIds[0]);
              }}
              className="pixel-btn pixel-btn-orange px-2 py-1 text-[10px] shrink-0"
            >
              Vælg sensor
            </button>
          </div>
        )}

        {/* Udvidelser teaser */}
        {project.expansionSensors.length > 0 && (
          <div className="mt-auto pt-3.5 text-xs text-[#5C524A] flex items-center space-x-1.5">
            <PixelIcon name="sparkles" className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate font-medium">
              Kan udvides med:{' '}
              <strong className="text-[#181425]">
                {project.expansionSensors
                  .map(e => getSensorById(e.sensorId)?.name)
                  .filter(Boolean)
                  .join(', ')}
              </strong>
            </span>
          </div>
        )}
      </div>

      {/* Nederste handling */}
      <div className="p-3.5 bg-[#EFE7DC] border-t-[3px] border-[#181425]">
        <button
          type="button"
          onClick={() => onOpenProject(project)}
          className={`w-full py-2.5 px-4 text-xs sm:text-sm space-x-2 group pixel-btn ${
            isReady ? 'pixel-btn-yellow' : 'pixel-btn-cream'
          }`}
        >
          <span>{isReady ? 'Start lektion og kode' : 'Udforsk projekt'}</span>
          <PixelIcon
            name="chevronRight"
            className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
          />
        </button>
      </div>
    </article>
  );
};
