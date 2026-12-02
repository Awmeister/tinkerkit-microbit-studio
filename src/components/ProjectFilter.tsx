import React from 'react';
import type { ProjectCategory, DifficultyLevel } from '../types';
import { PixelIcon, type PixelIconName } from './PixelSprites';
import { useArcadeSound } from '../utils/SoundContext';

interface ProjectFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: 'all' | 'ready' | 'missing_one';
  onStatusFilterChange: (status: 'all' | 'ready' | 'missing_one') => void;
  categoryFilter: 'all' | ProjectCategory;
  onCategoryFilterChange: (cat: 'all' | ProjectCategory) => void;
  difficultyFilter: 'all' | DifficultyLevel;
  onDifficultyFilterChange: (diff: 'all' | DifficultyLevel) => void;
  readyCount: number;
  missingOneCount: number;
  totalProjects: number;
}

const CATEGORIES: { id: 'all' | ProjectCategory; label: string; icon?: PixelIconName }[] = [
  { id: 'all', label: 'Alle emner' },
  { id: 'security', label: 'Sikkerhed', icon: 'shield' },
  { id: 'robotics', label: 'Robotik', icon: 'bot' },
  { id: 'smarthome', label: 'Smart home', icon: 'home' },
  { id: 'nature', label: 'Natur og klima', icon: 'sprout' },
  { id: 'games', label: 'Spil', icon: 'gamepad' },
  { id: 'audio', label: 'Lyd og musik', icon: 'music' },
];

export const ProjectFilter: React.FC<ProjectFilterProps> = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  difficultyFilter,
  onDifficultyFilterChange,
  readyCount,
  missingOneCount,
  totalProjects,
}) => {
  const { playTab } = useArcadeSound();

  return (
    <div className="pixel-panel p-4 space-y-4 mb-8">
      {/* Søgefelt og status-knapper */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Søgefelt */}
        <div className="relative flex-1 max-w-lg">
          <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
            <PixelIcon name="search" className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Søg efter projektnavn, f.eks. 'tyverialarm', 'plante', 'klaver'..."
            className="w-full pl-10 pr-4 py-2 bg-[#FFFBF4] border-[3px] border-[#181425] shadow-[inset_0_3px_0_#DDD3C6] text-sm font-medium text-[#181425] placeholder-[#7B7067] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#2F75E2]"
          />
        </div>

        {/* Status-filterknapper (arkade-switches) */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playTab();
              onStatusFilterChange('all');
            }}
            className={`pixel-btn px-3 py-1.5 text-xs space-x-1.5 ${
              statusFilter === 'all' ? 'pixel-btn-yellow' : 'pixel-btn-cream'
            }`}
          >
            <PixelIcon name="layers" className="w-3.5 h-3.5 shrink-0" />
            <span>Alle ({totalProjects})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playTab();
              onStatusFilterChange('ready');
            }}
            className={`pixel-btn px-3 py-1.5 text-xs space-x-1.5 ${
              statusFilter === 'ready' ? 'pixel-btn-green' : 'pixel-btn-cream'
            }`}
          >
            <PixelIcon name="check" className="w-3.5 h-3.5 shrink-0" />
            <span>Klar til at bygge ({readyCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playTab();
              onStatusFilterChange('missing_one');
            }}
            className={`pixel-btn px-3 py-1.5 text-xs space-x-1.5 ${
              statusFilter === 'missing_one' ? 'pixel-btn-orange' : 'pixel-btn-cream'
            }`}
          >
            <PixelIcon name="alert" className="w-3.5 h-3.5 shrink-0" />
            <span>Mangler kun 1 sensor ({missingOneCount})</span>
          </button>
        </div>
      </div>

      {/* Filter-chips: Kategori og sværhedsgrad */}
      <div className="flex flex-wrap items-center gap-2 pt-3 border-t-2 border-dashed border-[#BEB3A5]">
        <div className="flex items-center space-x-1.5 font-pixel text-[11px] text-[#4A423C] mr-1">
          <PixelIcon name="filter" className="w-3.5 h-3.5" />
          <span>Kategori:</span>
        </div>

        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              playTab();
              onCategoryFilterChange(cat.id);
            }}
            className={`pixel-btn px-2.5 py-1 text-[11px] space-x-1.5 ${
              categoryFilter === cat.id ? 'pixel-btn-blue' : 'pixel-btn-cream'
            }`}
          >
            {cat.icon && <PixelIcon name={cat.icon} className="w-3.5 h-3.5 shrink-0" />}
            <span>{cat.label}</span>
          </button>
        ))}

        <div className="flex items-center space-x-2 text-xs text-[#4A423C] sm:ml-auto pt-1 sm:pt-0">
          <label htmlFor="difficulty-select" className="font-pixel text-[11px]">
            Sværhedsgrad:
          </label>
          <select
            id="difficulty-select"
            value={difficultyFilter}
            onChange={e => {
              playTab();
              onDifficultyFilterChange(e.target.value as 'all' | DifficultyLevel);
            }}
            className="bg-[#FFFBF4] text-[#181425] font-pixel text-[11px] border-2 border-[#181425] shadow-[2px_2px_0_#181425] px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-[#2F75E2] cursor-pointer"
          >
            <option value="all">Alle niveauer</option>
            <option value="begynder">Begynder</option>
            <option value="mellem">Mellem</option>
            <option value="avanceret">Avanceret</option>
          </select>
        </div>
      </div>
    </div>
  );
};
