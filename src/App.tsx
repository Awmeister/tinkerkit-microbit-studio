import React, { useState, useMemo } from 'react';
import { SENSORS } from './data/sensors';
import { PROJECTS } from './data/projects';
import type { Project, Sensor, ProjectCategory, DifficultyLevel, SensorCategory } from './types';
import { Header } from './components/Header';
import { SensorSelector } from './components/SensorSelector';
import { ProjectFilter } from './components/ProjectFilter';
import { ProjectCard } from './components/ProjectCard';
import { ProjectPage } from './components/ProjectPage';
import { SensorModal } from './components/SensorModal';
import { GettingStartedModal } from './components/GettingStartedModal';
import { Footer } from './components/Footer';
import {
  PixelCloud,
  PixelTorch,
  PixelMicrobitRig,
  PixelJoystick,
  PixelArcadeButtonCluster,
  PixelIcon,
} from './components/PixelSprites';
import { useArcadeSound } from './utils/SoundContext';

export const App: React.FC = () => {
  // Start med standardudvalg: De fleste populære sensorer valgt
  const [selectedSensorIds, setSelectedSensorIds] = useState<string[]>([
    'pir',
    'sonar',
    'servo',
    'oled',
    'mb_speaker',
    'mb_matrix',
    'mb_mic',
    'mb_touch',
    'mb_buttons',
    'mb_accel',
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ready' | 'missing_one'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ProjectCategory>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyLevel>('all');

  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeSensor, setActiveSensor] = useState<Sensor | null>(null);
  const [isGettingStartedOpen, setIsGettingStartedOpen] = useState(false);

  const { playClick, playSelect, playStart } = useArcadeSound();

  // Håndter tilvalg/fravalg af enkelt sensor
  const handleToggleSensor = (sensorId: string) => {
    setSelectedSensorIds(prev =>
      prev.includes(sensorId)
        ? prev.filter(id => id !== sensorId)
        : [...prev, sensorId]
    );
  };

  const handleSelectAll = () => {
    setSelectedSensorIds(SENSORS.map(s => s.id));
  };

  const handleClearAll = () => {
    setSelectedSensorIds([]);
  };

  const handleSelectOnlyCategory = (category: SensorCategory) => {
    setSelectedSensorIds(SENSORS.filter(s => s.category === category).map(s => s.id));
  };

  const handleSelectMissingSensor = (sensorId: string) => {
    if (!selectedSensorIds.includes(sensorId)) {
      playSelect();
      setSelectedSensorIds(prev => [...prev, sensorId]);
    }
  };

  // Beregn og filtrer projekter baseret på valgte sensorer og filtre
  const { filteredProjects, readyCount, missingOneCount } = useMemo(() => {
    let ready = 0;
    let missingOne = 0;

    PROJECTS.forEach(p => {
      const missingCount = p.requiredSensors.filter(
        id => !selectedSensorIds.includes(id)
      ).length;
      if (missingCount === 0) ready++;
      if (missingCount === 1) missingOne++;
    });

    const filtered = PROJECTS.filter(project => {
      // 1. Søgning
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = project.title.toLowerCase().includes(q);
        const matchesTagline = project.tagline.toLowerCase().includes(q);
        const matchesSensors = project.requiredSensors.some(id => {
          const s = SENSORS.find(sensor => sensor.id === id);
          return s && s.name.toLowerCase().includes(q);
        });

        if (!matchesTitle && !matchesTagline && !matchesSensors) {
          return false;
        }
      }

      // 2. Kategori filter
      if (categoryFilter !== 'all' && project.category !== categoryFilter) {
        return false;
      }

      // 3. Sværhedsgrad filter
      if (difficultyFilter !== 'all' && project.difficulty !== difficultyFilter) {
        return false;
      }

      // 4. Status filter
      const missingCount = project.requiredSensors.filter(
        id => !selectedSensorIds.includes(id)
      ).length;

      if (statusFilter === 'ready' && missingCount > 0) return false;
      if (statusFilter === 'missing_one' && missingCount !== 1) return false;

      return true;
    });

    // Sorter: Projekter der er klar til at bygge kommer først
    filtered.sort((a, b) => {
      const aMissing = a.requiredSensors.filter(id => !selectedSensorIds.includes(id)).length;
      const bMissing = b.requiredSensors.filter(id => !selectedSensorIds.includes(id)).length;
      return aMissing - bMissing;
    });

    return {
      filteredProjects: filtered,
      readyCount: ready,
      missingOneCount: missingOne,
    };
  }, [selectedSensorIds, searchQuery, statusFilter, categoryFilter, difficultyFilter]);

  const sensorPct = Math.round((selectedSensorIds.length / SENSORS.length) * 100);
  const readyPct = Math.round((readyCount / PROJECTS.length) * 100);

  return (
    <div className="relative min-h-screen arcade-sky text-[#181425] flex flex-col overflow-x-hidden">
      {/* Baggrunds-diorama: Svævende 16-bit pixel-skyer i dagslys-himlen */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute top-6 left-4 sm:left-10 opacity-95 animate-cloud-drift">
          <PixelCloud className="w-24 sm:w-36 h-12 sm:h-16" />
        </div>
        <div className="absolute top-20 right-4 sm:right-12 opacity-90 animate-cloud-drift-slow">
          <PixelCloud className="w-28 sm:w-40 h-14 sm:h-18" />
        </div>
        <div className="hidden xl:block absolute top-64 left-6 opacity-85 animate-cloud-drift-slow">
          <PixelCloud className="w-24 h-12" />
        </div>
        <div className="hidden xl:block absolute top-80 right-8 opacity-85 animate-cloud-drift">
          <PixelCloud className="w-28 h-14" />
        </div>

        {/* Subtil by-silhuet og pixel-hegn i nederste horisont */}
        <div className="absolute bottom-0 inset-x-0 h-28 flex items-end justify-between opacity-75">
          <div className="w-28 h-28 bg-[#D4CBC0] border-[4px] border-[#181425] -ml-1 -mb-1 hidden 2xl:block" />
          <div className="w-20 h-20 bg-[#BEB4A8] border-[4px] border-[#181425] -mr-1 -mb-1 hidden 2xl:block" />
        </div>
        <div className="absolute bottom-0 inset-x-0 h-10 arcade-fence-bg border-t-4 border-[#181425] opacity-85" />
      </div>

      {/* Centreret 16-bit Arkademaskine-kabinet */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-0 sm:px-4 lg:px-6 py-0 sm:py-5 flex-1 flex flex-col">
        {/* Kabinettets tag-krone med tøndefakler som på Dribbble-kabinettet */}
        <div className="hidden sm:flex items-end justify-between px-6 -mb-1 relative z-20">
          <div className="flex items-end space-x-2">
            <PixelTorch className="w-8 h-10" />
            <div className="h-5 px-3 bg-[#DDD3C6] border-t-4 border-x-4 border-[#181425] font-pixel text-[10px] text-[#4A423C] flex items-center">
              BBC MICRO:BIT V2 • ARCADE EDITION
            </div>
          </div>
          <div className="flex items-end space-x-2">
            <div className="h-5 px-3 bg-[#DDD3C6] border-t-4 border-x-4 border-[#181425] font-pixel text-[10px] text-[#4A423C] flex items-center space-x-1.5">
              <span className="inline-block w-2 h-2 bg-[#2EB357] border border-[#181425] animate-arcade-blink" />
              <span>1P KLAR</span>
            </div>
            <PixelTorch className="w-8 h-10" />
          </div>
        </div>

        {/* Selve arkademaskine-skallen */}
        <div className="arcade-cabinet-shell flex-1 flex flex-col">
          {/* Top Lavendel-Marquee Header */}
          <Header
            onOpenGettingStarted={() => setIsGettingStartedOpen(true)}
            onGoHome={() => {
              setActiveProject(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            selectedCount={selectedSensorIds.length}
            totalSensors={SENSORS.length}
          />

          {/* Hovedindhold: Enten fuld lektionsside eller projektoversigt */}
          {activeProject ? (
            <main className="flex-1 w-full bg-[#DDD3C6]">
              <ProjectPage
                project={activeProject}
                sensors={SENSORS}
                onBack={() => {
                  playClick();
                  setActiveProject(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </main>
          ) : (
            <>
              {/* HERO CRT-SKÆRM (Forsænket arkade-skærmramme med HUD-energibjælker) */}
              <div className="bg-[#BEB3A5] p-3 sm:p-6 border-b-4 border-[#181425]">
                <div className="crt-stage-bg p-4 sm:p-7 text-[#FFFBF4] relative overflow-hidden">
                  {/* Street Fighter-inspireret HUD-topbjælke */}
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 mb-6">
                    {/* Venstre HUD-bjælke: Valgte sensorer */}
                    <div>
                      <div className="flex items-center justify-between font-pixel text-[10px] sm:text-xs mb-1">
                        <span className="text-[#FFE42B]">SENSORER</span>
                        <span className="text-[#FFFBF4]">
                          {selectedSensorIds.length}/{SENSORS.length}
                        </span>
                      </div>
                      <div className="arcade-hud-bar h-5 overflow-hidden">
                        <div
                          className="arcade-hud-fill"
                          style={{ transform: `scaleX(${sensorPct / 100})` }}
                        />
                      </div>
                    </div>

                    {/* Center rød pixel-emblem (som KO-mærket) */}
                    <div className="px-2.5 sm:px-3.5 py-1.5 bg-[#DF3226] border-[3px] border-[#181425] shadow-[inset_0_2px_0_#FF7C70,2px_2px_0_#181425] text-center">
                      <span className="font-pixel-display text-xs sm:text-sm text-white block leading-none">
                        V2
                      </span>
                    </div>

                    {/* Højre HUD-bjælke: Projekter klar */}
                    <div>
                      <div className="flex items-center justify-between font-pixel text-[10px] sm:text-xs mb-1">
                        <span className="text-[#FFFBF4]">
                          {readyCount}/{PROJECTS.length}
                        </span>
                        <span className="text-[#95F7B2]">KLAR</span>
                      </div>
                      <div className="arcade-hud-bar h-5 overflow-hidden">
                        <div
                          className="arcade-hud-fill-green"
                          style={{ transform: `scaleX(${readyPct / 100})` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Scene-midte: Animeret pixel micro:bit + titel og handling */}
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-2">
                    <div className="flex-1 text-center md:text-left space-y-3.5">
                      <h1 className="font-pixel-display text-lg sm:text-2xl lg:text-3xl text-white leading-relaxed pixel-title-shadow">
                        Lær at bygge og kode med{' '}
                        <span className="text-[#FFE42B]">micro:bit v2 og Tinker Kit</span>
                      </h1>

                      <p className="text-sm sm:text-base text-[#F3E6D8] max-w-2xl leading-relaxed font-medium">
                        Vælg de sensorer du vil eksperimentere med, find spændende projekter inden for smart home, robotik og spil, og følg pædagogiske kode-lektioner med MakeCode-blokke eller Python.
                      </p>

                      <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            playClick();
                            setIsGettingStartedOpen(true);
                          }}
                          className="pixel-btn pixel-btn-yellow px-4 py-2.5 text-xs sm:text-sm space-x-2"
                        >
                          <PixelIcon name="wrench" className="w-4 h-4 shrink-0" />
                          <span>Se hardware-guide for begyndere</span>
                        </button>
                      </div>
                    </div>

                    {/* Pixel-art micro:bit v2 + Octopus:bit rig på scenen */}
                    <div className="shrink-0 flex flex-col items-center">
                      <div className="p-3 bg-[#261619]/75 border-[3px] border-[#181425] shadow-[4px_4px_0_#181425]">
                        <div className="animate-pixel-bob">
                          <PixelMicrobitRig className="w-36 h-28 sm:w-44 sm:h-36" />
                        </div>
                      </div>
                      <span className="mt-2 font-pixel text-[10px] text-[#FFE42B] tracking-wider">
                        OCTOPUS:BIT + V2 RIG
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skråtstillet brunt arkade-kontrolpanel med joysticks og primærfarvede knapper */}
              <div
                aria-hidden="true"
                className="arcade-deck-strip px-4 sm:px-10 py-2.5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center space-x-3 sm:space-x-5">
                  <PixelJoystick className="w-8 h-9 sm:w-10 sm:h-11" />
                  <PixelArcadeButtonCluster className="w-16 h-7 sm:w-20 sm:h-8" />
                </div>

                <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-[#261619] border-2 border-[#181425] text-[11px] font-pixel text-[#FFE42B]">
                  <span className="w-2 h-2 bg-[#DF3226] inline-block animate-arcade-blink" />
                  <span>VÆLG SENSORER → START LEKTION → OVERFØR KODE</span>
                </div>

                <div className="flex items-center space-x-3 sm:space-x-5">
                  <PixelArcadeButtonCluster className="w-16 h-7 sm:w-20 sm:h-8" />
                  <PixelJoystick className="w-8 h-9 sm:w-10 sm:h-11" />
                </div>
              </div>

              {/* TRIN 1: SENSORVÆLGER */}
              <SensorSelector
                sensors={SENSORS}
                selectedSensorIds={selectedSensorIds}
                onToggleSensor={handleToggleSensor}
                onSelectAll={handleSelectAll}
                onClearAll={handleClearAll}
                onSelectOnlyCategory={handleSelectOnlyCategory}
                onOpenSensorDetail={sensor => setActiveSensor(sensor)}
              />

              {/* TRIN 2: PROJEKTOVERBLIK OG FILTER */}
              <main className="flex-1 w-full bg-[#DDD3C6] px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-5">
                  <div className="inline-flex items-center space-x-2 mb-2">
                    <span className="pixel-badge px-2 py-0.5 bg-[#2F75E2] text-white text-[10px]">
                      VÆLG BANE
                    </span>
                    <span className="font-pixel text-[11px] text-[#4A423C]">
                      {filteredProjects.length} projekter vist
                    </span>
                  </div>
                  <h2 className="font-pixel text-lg sm:text-2xl font-bold text-[#181425] tracking-tight">
                    Foreslåede projekter til dine sensorer
                  </h2>
                  <p className="text-sm text-[#4A423C] mt-1 font-medium">
                    Her er projekter der matcher dine valgte sensorer. Du kan filtrere eller klikke for at åbne lektionen.
                  </p>
                </div>

                {/* Filter Toolbar */}
                <ProjectFilter
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                  categoryFilter={categoryFilter}
                  onCategoryFilterChange={setCategoryFilter}
                  difficultyFilter={difficultyFilter}
                  onDifficultyFilterChange={setDifficultyFilter}
                  readyCount={readyCount}
                  missingOneCount={missingOneCount}
                  totalProjects={PROJECTS.length}
                />

                {/* Projekt Grid */}
                {filteredProjects.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map(project => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        sensors={SENSORS}
                        selectedSensorIds={selectedSensorIds}
                        onOpenProject={p => {
                          playStart();
                          setActiveProject(p);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        onSelectMissingSensor={handleSelectMissingSensor}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="pixel-panel-paper p-10 text-center max-w-lg mx-auto">
                    <div className="w-14 h-14 mx-auto mb-3 bg-[#FFE42B] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] flex items-center justify-center">
                      <PixelIcon name="search" className="w-8 h-8" />
                    </div>
                    <h3 className="font-pixel text-base font-bold text-[#181425] mb-1">
                      Ingen projekter fundet med disse filtre
                    </h3>
                    <p className="text-sm text-[#4A423C] mb-5">
                      Prøv at nulstille filtrene eller vælg flere sensorer øverst på siden.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        playSelect();
                        setSearchQuery('');
                        setStatusFilter('all');
                        setCategoryFilter('all');
                        setDifficultyFilter('all');
                        handleSelectAll();
                      }}
                      className="pixel-btn pixel-btn-yellow px-4 py-2 text-xs"
                    >
                      Vis alle projekter
                    </button>
                  </div>
                )}
              </main>
            </>
          )}

          {/* Møntdør-footer (som nederste del af Dribbble-arkademaskinen) */}
          <Footer />
        </div>
      </div>

      {/* Sensor Info Modal */}
      {activeSensor && (
        <SensorModal
          sensor={activeSensor}
          isSelected={selectedSensorIds.includes(activeSensor.id)}
          onToggleSelect={handleToggleSensor}
          onClose={() => setActiveSensor(null)}
        />
      )}

      {/* Kom godt i gang Hardware-guide Modal */}
      {isGettingStartedOpen && (
        <GettingStartedModal onClose={() => setIsGettingStartedOpen(false)} />
      )}
    </div>
  );
};

export default App;
