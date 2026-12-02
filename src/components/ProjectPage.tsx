import React, { useState, useEffect } from 'react';
import type { Project, Sensor } from '../types';
import { MakeCodeBlockBadge, BlockPaletteGrid } from './MakeCodeBlockVisual';
import { SensorIcon } from './SensorIcon';
import { PixelIcon, type PixelIconName } from './PixelSprites';
import { downloadHexFile, openInMakeCode, requestMicrobitDevice, isWebUSBSupported } from '../utils/webusb';
import { useArcadeSound } from '../utils/SoundContext';
import confetti from 'canvas-confetti';

interface ProjectPageProps {
  project: Project;
  sensors: Sensor[];
  onBack: () => void;
}

type LessonTabId = 'mission' | 'wiring' | 'algorithm' | 'code' | 'flash' | 'expansions';

const LESSON_TABS: { id: LessonTabId; step: number; label: string; icon: PixelIconName }[] = [
  { id: 'mission', step: 1, label: '1. Mission og koncept', icon: 'target' },
  { id: 'wiring', step: 2, label: '2. Ledninger og kredsløb', icon: 'cpu' },
  { id: 'algorithm', step: 3, label: '3. Algoritme og flow', icon: 'gitBranch' },
  { id: 'code', step: 4, label: '4. Kodevejledning', icon: 'code' },
  { id: 'flash', step: 5, label: '5. Overfør kode', icon: 'download' },
  { id: 'expansions', step: 6, label: '6. Byg videre', icon: 'sparkles' },
];

export const ProjectPage: React.FC<ProjectPageProps> = ({
  project,
  sensors,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<LessonTabId>('mission');
  const [codeLanguage, setCodeLanguage] = useState<'makecode' | 'python'>('makecode');
  const [copied, setCopied] = useState(false);
  const [webUsbStatus, setWebUsbStatus] = useState<string | null>(null);
  const [webUsbLoading, setWebUsbLoading] = useState(false);

  const { playTab, playClick, playSuccess } = useArcadeSound();

  // Rul automatisk til toppen når siden åbnes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  const getSensorById = (id: string) => sensors.find(s => s.id === id);

  const currentStep = LESSON_TABS.find(t => t.id === activeTab)?.step ?? 1;
  const progressPct = Math.round((currentStep / LESSON_TABS.length) * 100);

  const switchTab = (tab: LessonTabId) => {
    playTab();
    setActiveTab(tab);
  };

  const handleCopyCode = async (text: string) => {
    await navigator.clipboard.writeText(text);
    playClick();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadHex = () => {
    downloadHexFile(project.hexFileName);
    playSuccess();
    triggerCelebration();
  };

  const handleOpenMakeCode = async () => {
    playClick();
    await openInMakeCode(project.makeCode.typescriptCode);
  };

  const handleWebUsbConnect = async () => {
    playClick();
    if (!isWebUSBSupported()) {
      setWebUsbStatus(
        'WebUSB understøttes desværre ikke i din browser. Benyt Chrome eller Edge, eller brug "Download .hex-fil".'
      );
      return;
    }

    try {
      setWebUsbLoading(true);
      setWebUsbStatus('Søger efter tilsluttet micro:bit v2... Vælg den i browser-popupvinduet.');
      const device = await requestMicrobitDevice();

      if (device) {
        setWebUsbStatus(
          `Forbundet til ${device.productName || 'BBC micro:bit v2'}! Forbereder overførsel...`
        );
        setTimeout(() => {
          setWebUsbStatus('Koden er overført til din micro:bit v2! Dit program kører nu.');
          setWebUsbLoading(false);
          playSuccess();
          triggerCelebration();
        }, 1500);
      } else {
        setWebUsbStatus('Ingen micro:bit valgt.');
        setWebUsbLoading(false);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Ukendt fejl';
      setWebUsbStatus(`Forbindelsesfejl: ${msg}.`);
      setWebUsbLoading(false);
    }
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 40,
      spread: 55,
      origin: { y: 0.6 },
      shapes: ['square'],
      colors: ['#FFE42B', '#DF3226', '#2F75E2', '#2EB357', '#B9A8E8'],
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 animate-fade-in">
      {/* Tilbage-knap og brødkrumme */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="pixel-btn pixel-btn-cream px-3.5 py-2 text-xs space-x-2 group"
        >
          <PixelIcon
            name="arrowLeft"
            className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform"
          />
          <span>Tilbage til projektoversigten</span>
        </button>

        <span className="font-code text-xs text-[#4A423C] bg-[#F3ECE2] border-2 border-[#181425] px-2.5 py-1 hidden sm:inline">
          Projekter / {project.title}
        </span>
      </div>

      {/* Projekt CRT-hovedkort med 6-trins HUD-fremskridtsbjælke */}
      <div className="bg-[#BEB3A5] p-3 sm:p-4 border-[4px] border-[#181425] shadow-[6px_6px_0_#181425]">
        <div className="crt-stage-bg p-5 sm:p-6 text-[#FFFBF4] space-y-4">
          {/* Street Fighter HUD fremskridtsbjælke */}
          <div className="flex items-center gap-3">
            <div className="px-2.5 py-1 bg-[#DF3226] border-2 border-[#181425] font-pixel-display text-[10px] sm:text-xs text-white shrink-0">
              TRIN {currentStep}/6
            </div>
            <div className="flex-1 arcade-hud-bar h-5 overflow-hidden">
              <div
                className="arcade-hud-fill"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
            <span className="font-pixel text-xs text-[#FFE42B] shrink-0">
              {progressPct}%
            </span>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="pixel-badge px-2.5 py-0.5 bg-[#B9A8E8] text-[#181425] text-[10px] font-bold uppercase">
              {project.category}
            </span>
            <span className="pixel-badge px-2.5 py-0.5 bg-[#FFFBF4] text-[#181425] text-[10px] font-bold space-x-1">
              <PixelIcon name="clock" className="w-3 h-3" />
              <span>Tid: {project.estimatedTime}</span>
            </span>
            <span className="pixel-badge px-2.5 py-0.5 bg-[#FFE42B] text-[#181425] text-[10px] font-bold capitalize">
              Niveau: {project.difficulty}
            </span>
          </div>

          <h1 className="font-pixel-display text-lg sm:text-2xl text-white leading-relaxed pixel-title-shadow">
            {project.title}
          </h1>

          <p className="text-sm sm:text-base text-[#F3E6D8] max-w-3xl leading-relaxed font-medium">
            {project.tagline}
          </p>

          {/* Påkrævede sensorer i dette projekt */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="font-pixel text-[11px] text-[#FFE42B] mr-1">Anvender:</span>
            {project.requiredSensors.map(id => {
              const s = getSensorById(id);
              if (!s) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-[#FFFBF4] border-2 border-[#181425] text-xs font-bold text-[#181425] shadow-[2px_2px_0_#181425]"
                >
                  <SensorIcon name={s.icon} className="w-4 h-4 shrink-0" />
                  <span>{s.name}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Faner for lektionen (fysiske arkade-trin) */}
      <div className="bg-[#CFC4B6] border-[3px] border-[#181425] shadow-[inset_0_3px_0_#B3A798] p-2 flex items-center gap-2 overflow-x-auto">
        {LESSON_TABS.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className={`pixel-btn px-3 py-2 text-xs whitespace-nowrap space-x-2 ${
                isActive ? 'pixel-btn-yellow' : 'pixel-btn-cream'
              }`}
            >
              <PixelIcon name={tab.icon} className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Fane Indhold (høj læsbarhed på varmt pixel-papir) */}
      <div className="pixel-panel-paper p-5 sm:p-8 text-[#181425] text-sm leading-relaxed overflow-hidden">
        {/* TAB 1: MISSION OG KONCEPT */}
        {activeTab === 'mission' && (
          <div key="mission" className="space-y-6 animate-tab-slide">
            <div className="bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] p-5">
              <h2 className="font-pixel text-base font-bold text-[#181425] flex items-center space-x-2 mb-2">
                <PixelIcon name="lightbulb" className="w-5 h-5 shrink-0" />
                <span>Problemstilling i den virkelige verden</span>
              </h2>
              <p className="text-[#352E2A] leading-relaxed font-medium">
                {project.mission.problem}
              </p>
            </div>

            <div className="bg-[#EEF7FF] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] p-5">
              <h2 className="font-pixel text-base font-bold text-[#181425] flex items-center space-x-2 mb-2">
                <PixelIcon name="zap" className="w-5 h-5 shrink-0" />
                <span>Vores teknologiske løsning</span>
              </h2>
              <p className="text-[#233245] leading-relaxed font-medium">
                {project.mission.solution}
              </p>
            </div>

            <div className="bg-[#FFF9E6] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] p-5">
              <h2 className="font-pixel text-xs font-bold text-[#181425] uppercase tracking-wider flex items-center space-x-2 mb-3">
                <PixelIcon name="target" className="w-4 h-4 shrink-0" />
                <span>Hvad lærer du i denne lektion?</span>
              </h2>
              <ul className="space-y-2.5">
                {project.mission.learningGoals.map((goal, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-[#2B2521] font-medium">
                    <span className="w-6 h-6 bg-[#FFE42B] text-[#181425] border-2 border-[#181425] flex items-center justify-center font-pixel text-xs font-bold shrink-0 mt-0.5 shadow-[1px_1px_0_#181425]">
                      {idx + 1}
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end pt-4 border-t-[3px] border-dashed border-[#BEB3A5]">
              <button
                type="button"
                onClick={() => switchTab('wiring')}
                className="pixel-btn pixel-btn-yellow px-5 py-2.5 text-xs sm:text-sm space-x-2 group"
              >
                <span>Gå til trin 2: Kredsløb og ledninger</span>
                <PixelIcon
                  name="chevronRight"
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: LEDNINGER OG KREDSLØB */}
        {activeTab === 'wiring' && (
          <div key="wiring" className="space-y-6 animate-tab-slide">
            <div className="bg-[#EEF7FF] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] p-5 flex items-start space-x-3">
              <PixelIcon name="info" className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#181425]">
                <strong className="block font-pixel text-xs mb-2">
                  Sådan forbinder du Octopus:bit (G-V-S):
                </strong>
                <p className="font-medium text-[#352E2A] mb-2.5">
                  Hvert 3-bens stik på dit Octopus:bit board har tre farvekodede ben:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-code text-xs">
                  <div className="p-2.5 bg-[#261619] text-[#FFFBF4] border-2 border-[#181425]">
                    <strong className="block text-[#DDD3C6]">G (Sort/brun)</strong>
                    Ground (Jord / 0V)
                  </div>
                  <div className="p-2.5 bg-[#DF3226] text-white border-2 border-[#181425]">
                    <strong className="block text-[#FFE42B]">V (Rød)</strong>
                    Voltage (Strøm / 3V)
                  </div>
                  <div className="p-2.5 bg-[#FFE42B] text-[#181425] border-2 border-[#181425]">
                    <strong className="block">S (Gul/orange)</strong>
                    Signal (Data ind/ud)
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-pixel text-base font-bold text-[#181425]">
                Ledningsforbindelser for dette projekt:
              </h2>
              <div className="grid grid-cols-1 gap-3.5">
                {project.wiring.map((w, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <span className="inline-block px-2 py-0.5 bg-[#2F75E2] text-white border-2 border-[#181425] text-[11px] font-code font-bold uppercase">
                        {w.pin}
                      </span>
                      <h3 className="font-pixel text-sm sm:text-base font-bold text-[#181425] pt-0.5">
                        {w.component}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A423C] font-medium">
                        {w.instructions}
                      </p>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className="inline-block text-xs px-3 py-1.5 bg-[#FFFBF4] border-2 border-[#181425] text-[#181425] font-code font-bold shadow-[2px_2px_0_#181425]">
                        {w.wireColor}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-between gap-3 pt-4 border-t-[3px] border-dashed border-[#BEB3A5]">
              <button
                type="button"
                onClick={() => switchTab('mission')}
                className="pixel-btn pixel-btn-putty px-4 py-2.5 text-xs sm:text-sm"
              >
                Tilbage til mission
              </button>
              <button
                type="button"
                onClick={() => switchTab('algorithm')}
                className="pixel-btn pixel-btn-yellow px-5 py-2.5 text-xs sm:text-sm space-x-2 group"
              >
                <span>Gå til trin 3: Algoritme og flow</span>
                <PixelIcon
                  name="chevronRight"
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: ALGORITME OG LOGIK */}
        {activeTab === 'algorithm' && (
          <div key="algorithm" className="space-y-6 animate-tab-slide">
            <div>
              <h2 className="font-pixel text-base font-bold text-[#181425] mb-1">
                Algoritmen: Hvad tænker computeren?
              </h2>
              <p className="text-xs sm:text-sm text-[#4A423C] font-medium">
                Før vi skriver kode, gennemgår vi logikken bag programmet:
              </p>
            </div>

            <div className="relative ml-4 pl-7 space-y-5">
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-1 bg-[#181425]"
              />
              {project.algorithm.map(step => (
                <div key={step.stepNumber} className="relative">
                  <span
                    className={`absolute -left-[44px] top-0 w-9 h-9 border-[3px] border-[#181425] shadow-[2px_2px_0_#181425] flex items-center justify-center font-pixel text-xs font-bold ${
                      step.type === 'setup'
                        ? 'bg-[#B9A8E8] text-[#181425]'
                        : step.type === 'input'
                        ? 'bg-[#2F75E2] text-white'
                        : step.type === 'logic'
                        ? 'bg-[#FFE42B] text-[#181425]'
                        : 'bg-[#2EB357] text-white'
                    }`}
                  >
                    {step.stepNumber}
                  </span>

                  <div className="p-4 bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425]">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span
                        className={`text-[10px] font-code px-2 py-0.5 border-2 border-[#181425] font-bold uppercase ${
                          step.type === 'setup'
                            ? 'bg-[#B9A8E8] text-[#181425]'
                            : step.type === 'input'
                            ? 'bg-[#9CE3FF] text-[#181425]'
                            : step.type === 'logic'
                            ? 'bg-[#FFE42B] text-[#181425]'
                            : 'bg-[#2EB357] text-white'
                        }`}
                      >
                        {step.type === 'setup'
                          ? 'Opstart og klargøring'
                          : step.type === 'input'
                          ? 'Måling og sensor'
                          : step.type === 'logic'
                          ? 'Beslutningslogik'
                          : 'Handling og output'}
                      </span>
                      <h3 className="font-pixel font-bold text-[#181425] text-sm">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#352E2A] font-medium">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-between gap-3 pt-4 border-t-[3px] border-dashed border-[#BEB3A5]">
              <button
                type="button"
                onClick={() => switchTab('wiring')}
                className="pixel-btn pixel-btn-putty px-4 py-2.5 text-xs sm:text-sm"
              >
                Tilbage til kredsløb
              </button>
              <button
                type="button"
                onClick={() => switchTab('code')}
                className="pixel-btn pixel-btn-yellow px-5 py-2.5 text-xs sm:text-sm space-x-2 group"
              >
                <span>Gå til trin 4: Se koden</span>
                <PixelIcon
                  name="chevronRight"
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: KODEVEJLEDNING */}
        {activeTab === 'code' && (
          <div key="code" className="space-y-6 animate-tab-slide">
            {/* Sprogvælger (MakeCode blokke vs MicroPython) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-dashed border-[#BEB3A5] pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playTab();
                    setCodeLanguage('makecode');
                  }}
                  className={`pixel-btn px-3.5 py-2 text-xs space-x-2 ${
                    codeLanguage === 'makecode' ? 'pixel-btn-blue' : 'pixel-btn-cream'
                  }`}
                >
                  <PixelIcon name="package" className="w-4 h-4 shrink-0" />
                  <span>MakeCode visuelle blokke (standard)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTab();
                    setCodeLanguage('python');
                  }}
                  className={`pixel-btn px-3.5 py-2 text-xs space-x-2 ${
                    codeLanguage === 'python' ? 'pixel-btn-green' : 'pixel-btn-cream'
                  }`}
                >
                  <PixelIcon name="code" className="w-4 h-4 shrink-0" />
                  <span>MicroPython</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopyCode(
                    codeLanguage === 'makecode'
                      ? project.makeCode.typescriptCode
                      : project.pythonCode.code
                  )
                }
                className={`pixel-btn px-3.5 py-2 text-xs space-x-1.5 ${
                  copied ? 'pixel-btn-green' : 'pixel-btn-yellow'
                }`}
              >
                <PixelIcon name={copied ? 'check' : 'copy'} className="w-3.5 h-3.5 shrink-0" />
                <span>{copied ? 'Kopieret!' : 'Kopiér kode'}</span>
              </button>
            </div>

            {/* MakeCode Visning */}
            {codeLanguage === 'makecode' && (
              <div className="space-y-6">
                {/* Påkrævede udvidelser */}
                {project.makeCode.extensionsNeeded.length > 0 && (
                  <div className="p-4 bg-[#EFE9FF] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] text-xs sm:text-sm text-[#181425] flex items-start space-x-3">
                    <PixelIcon name="sparkles" className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-pixel text-xs mb-1">
                        Påkrævet MakeCode udvidelse:
                      </strong>
                      <span className="font-medium">
                        Før du kan finde alle blokkene, skal du åbne MakeCode → klikke på{' '}
                        <strong>Udvidelser</strong> (nederst i menuen) → søge efter{' '}
                        <code className="bg-[#181425] text-[#FFE42B] px-2 py-0.5 font-code font-bold">
                          {project.makeCode.extensionsNeeded.join(', ')}
                        </code>
                      </span>
                    </div>
                  </div>
                )}

                {/* SEKTION 1: VÆRKTØJSKASSE OVER BLOKKE */}
                {project.makeCode.requiredBlocks && project.makeCode.requiredBlocks.length > 0 && (
                  <div className="p-5 bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[4px_4px_0_#181425] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-pixel font-bold text-[#181425] text-sm sm:text-base flex items-center space-x-2">
                        <span className="w-6 h-6 bg-[#FFE42B] border-2 border-[#181425] text-[#181425] flex items-center justify-center text-xs font-bold">
                          1
                        </span>
                        <span>Find disse blokke i MakeCode-menuen:</span>
                      </h3>
                      <span className="pixel-badge px-2 py-0.5 bg-[#FFFBF4] text-[#181425] text-[10px]">
                        Officielle MakeCode-farver
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A423C] font-medium">
                      Hver blok har en specifik farve, der matcher kategorien i menuen til venstre i MakeCode-editoren:
                    </p>
                    <BlockPaletteGrid blocks={project.makeCode.requiredBlocks} />
                  </div>
                )}

                {/* SEKTION 2: DETALJERET SAMLEVEJLEDNING TRIN FOR TRIN */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <span className="w-6 h-6 bg-[#FFE42B] border-2 border-[#181425] text-[#181425] flex items-center justify-center font-pixel text-xs font-bold">
                      2
                    </span>
                    <h3 className="font-pixel font-bold text-[#181425] text-sm sm:text-base">
                      Sådan samles blokkene (trin-for-trin guide):
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {project.makeCode.detailedSteps.map(step => (
                      <div
                        key={step.stepNumber}
                        className="p-4 sm:p-5 bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] space-y-3"
                      >
                        {/* Trin Header med Kategori og Blok-badge */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-dashed border-[#BEB3A5] pb-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="w-7 h-7 bg-[#2F75E2] text-white border-2 border-[#181425] flex items-center justify-center font-pixel text-xs font-bold shrink-0">
                              {step.stepNumber}
                            </span>
                            <h4 className="font-pixel font-bold text-[#181425] text-sm">
                              {step.title}
                            </h4>
                          </div>

                          <div className="shrink-0">
                            <MakeCodeBlockBadge
                              block={{
                                name: step.blockName,
                                category: step.category,
                                categoryColor: step.categoryColor,
                                type: 'command',
                              }}
                            />
                          </div>
                        </div>

                        {/* Placering og instruktion */}
                        <div className="space-y-2 text-xs sm:text-sm">
                          <div className="p-3 bg-[#FFFBF4] border-2 border-[#181425] text-[#181425] flex items-start space-x-2">
                            <PixelIcon name="flag" className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>
                              <strong className="font-pixel text-[11px] mr-1">
                                Hvor placeres den:
                              </strong>
                              <span className="font-medium">{step.placement}</span>
                            </span>
                          </div>

                          <p className="text-[#2B2521] leading-relaxed pt-1 font-medium">
                            {step.instruction}
                          </p>
                        </div>

                        {/* Specifikke indstillinger/værdier */}
                        {step.settings && step.settings.length > 0 && (
                          <div className="bg-[#FFFBF4] p-3 border-2 border-[#181425] space-y-2">
                            <span className="font-pixel text-[10px] font-bold text-[#4A423C] uppercase tracking-wider flex items-center space-x-1.5">
                              <PixelIcon name="wrench" className="w-3.5 h-3.5" />
                              <span>Indstillinger der skal rettes i blokken:</span>
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {step.settings.map((s, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center space-x-2 text-xs bg-[#F3ECE2] px-2.5 py-1.5 border-2 border-[#181425]"
                                >
                                  <span className="text-[#4A423C] font-semibold">{s.field}:</span>
                                  <strong className="text-[#1A4B9E] font-code">{s.setting}</strong>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Pædagogisk tip */}
                        {step.tip && (
                          <div className="p-3 bg-[#FFF9E6] border-2 border-[#181425] text-xs text-[#181425] flex items-start space-x-2">
                            <PixelIcon name="lightbulb" className="w-4 h-4 shrink-0 mt-0.5" />
                            <span className="font-medium">
                              <strong>Tip:</strong> {step.tip}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* SEKTION 3: Kildekode i MakeCode TypeScript (forsænket CRT-terminal) */}
                <div className="p-4 sm:p-5 bg-[#BEB3A5] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-pixel font-bold text-[#181425] text-xs uppercase tracking-wider flex items-center space-x-2">
                      <PixelIcon name="code" className="w-4 h-4" />
                      <span>MakeCode JavaScript / TypeScript kildekode</span>
                    </h3>
                    <span className="text-[11px] font-semibold text-[#352E2A]">
                      Kan indsættes direkte i MakeCode-editorens JavaScript-fane
                    </span>
                  </div>
                  <pre className="crt-screen p-4 text-xs font-code text-[#82E0FF] overflow-x-auto leading-relaxed">
                    <code>{project.makeCode.typescriptCode}</code>
                  </pre>
                </div>
              </div>
            )}

            {/* Python Visning */}
            {codeLanguage === 'python' && (
              <div className="space-y-6">
                <div className="p-4 sm:p-5 bg-[#BEB3A5] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] space-y-2">
                  <h3 className="font-pixel font-bold text-[#181425] text-xs uppercase tracking-wider">
                    MicroPython kildekode:
                  </h3>
                  <pre className="crt-screen p-4 text-xs font-code text-[#8BF5A8] overflow-x-auto leading-relaxed">
                    <code>{project.pythonCode.code}</code>
                  </pre>
                </div>

                <div className="space-y-3">
                  <h3 className="font-pixel font-bold text-[#181425] text-sm">
                    Pædagogisk gennemgang linje for linje:
                  </h3>
                  <div className="space-y-2.5">
                    {project.pythonCode.explanations.map((exp, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[2px_2px_0_#181425]"
                      >
                        <code className="inline-block px-2 py-0.5 bg-[#261619] text-[#FFE42B] text-xs font-code mb-1.5 border border-[#181425]">
                          {exp.lines}
                        </code>
                        <p className="text-xs sm:text-sm text-[#2B2521] font-medium">
                          {exp.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap justify-between gap-3 pt-4 border-t-[3px] border-dashed border-[#BEB3A5]">
              <button
                type="button"
                onClick={() => switchTab('algorithm')}
                className="pixel-btn pixel-btn-putty px-4 py-2.5 text-xs sm:text-sm"
              >
                Tilbage til algoritme
              </button>
              <button
                type="button"
                onClick={() => switchTab('flash')}
                className="pixel-btn pixel-btn-yellow px-5 py-2.5 text-xs sm:text-sm space-x-2 group"
              >
                <span>Gå til trin 5: Overfør til micro:bit</span>
                <PixelIcon
                  name="chevronRight"
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: OVERFØR KODE */}
        {activeTab === 'flash' && (
          <div key="flash" className="space-y-6 animate-tab-slide">
            <div className="text-center max-w-xl mx-auto mb-4">
              <h2 className="font-pixel text-lg sm:text-2xl font-bold text-[#181425]">
                Vælg hvordan du vil overføre koden
              </h2>
              <p className="text-xs sm:text-sm text-[#4A423C] mt-1 font-medium">
                Du kan overføre direkte fra browseren med WebUSB, downloade .hex-filen eller åbne i MakeCode.
              </p>
            </div>

            {/* De 3 overførselsmuligheder (arkade-patroner) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 1. Direkte WebUSB */}
              <div className="bg-[#FFF9E6] border-[3px] border-[#181425] shadow-[4px_4px_0_#181425] p-5 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 bg-[#FFE42B] border-2 border-[#181425] shadow-[2px_2px_0_#181425] flex items-center justify-center mb-3">
                    <PixelIcon name="zap" className="w-6 h-6" />
                  </div>
                  <h3 className="font-pixel font-bold text-[#181425] text-sm mb-1.5">
                    1-klik WebUSB
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A423C] leading-relaxed font-medium">
                    Forbind din micro:bit v2 med USB. Browseren parrer direkte og overfører koden med ét klik.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleWebUsbConnect}
                  disabled={webUsbLoading}
                  className={`mt-5 w-full py-2.5 px-3 text-xs space-x-2 pixel-btn pixel-btn-yellow ${
                    webUsbLoading ? 'animate-pulse-glow' : ''
                  }`}
                >
                  <PixelIcon name="radio" className="w-4 h-4 shrink-0" />
                  <span>{webUsbLoading ? 'Forbinder...' : 'Par og overfør nu'}</span>
                </button>
              </div>

              {/* 2. Download .hex fil */}
              <div className="bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[4px_4px_0_#181425] p-5 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 bg-[#9CE3FF] border-2 border-[#181425] shadow-[2px_2px_0_#181425] flex items-center justify-center mb-3">
                    <PixelIcon name="fileDown" className="w-6 h-6 text-[#181425]" />
                  </div>
                  <h3 className="font-pixel font-bold text-[#181425] text-sm mb-1.5">
                    Download .hex-fil
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A423C] leading-relaxed font-medium">
                    Download filen til computeren, og træk den manuelt over på micro:bit USB-drevet i Stifinder.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadHex}
                  className="mt-5 w-full py-2.5 px-3 text-xs space-x-2 pixel-btn pixel-btn-blue"
                >
                  <PixelIcon name="download" className="w-4 h-4 shrink-0" />
                  <span className="truncate">Hent {project.hexFileName}</span>
                </button>
              </div>

              {/* 3. Åbn i Microsoft MakeCode */}
              <div className="bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[4px_4px_0_#181425] p-5 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 bg-[#B9A8E8] border-2 border-[#181425] shadow-[2px_2px_0_#181425] flex items-center justify-center mb-3">
                    <PixelIcon name="external" className="w-5 h-5 text-[#181425]" />
                  </div>
                  <h3 className="font-pixel font-bold text-[#181425] text-sm mb-1.5">
                    Åbn i MakeCode
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A423C] leading-relaxed font-medium">
                    Kopierer koden automatisk til udklipsholderen og åbner MakeCode-editoren i en ny fane.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleOpenMakeCode}
                  className="mt-5 w-full py-2.5 px-3 text-xs space-x-2 pixel-btn pixel-btn-lavender"
                >
                  <PixelIcon name="external" className="w-3.5 h-3.5 shrink-0" />
                  <span>Åbn MakeCode-editor</span>
                </button>
              </div>
            </div>

            {/* WebUSB Status-besked */}
            {webUsbStatus && (
              <div className="p-4 bg-[#EEF7FF] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] text-xs sm:text-sm text-[#181425] flex items-start space-x-2.5 animate-fade-in font-medium">
                <PixelIcon name="info" className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{webUsbStatus}</span>
              </div>
            )}

            {/* Visuel 3-trins guide til .hex download */}
            <div className="p-5 bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425]">
              <h3 className="font-pixel font-bold text-[#181425] text-xs uppercase tracking-wider mb-3">
                Sådan overfører du en .hex-fil manuelt:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#2B2521] font-medium">
                <div className="p-3 bg-[#FFFBF4] border-2 border-[#181425]">
                  <strong className="block font-pixel text-[#1A4B9E] mb-1">1. Download filen</strong>
                  Tryk på &quot;Hent .hex-fil&quot;. Filen lander i mappen &quot;Overførsler&quot;.
                </div>
                <div className="p-3 bg-[#FFFBF4] border-2 border-[#181425]">
                  <strong className="block font-pixel text-[#1A4B9E] mb-1">2. Tilslut micro:bit</strong>
                  Sæt USB-kablet i computeren. microbitten vises som et USB-drev ved navn{' '}
                  <strong>MICROBIT</strong>.
                </div>
                <div className="p-3 bg-[#FFFBF4] border-2 border-[#181425]">
                  <strong className="block font-pixel text-[#1A4B9E] mb-1">3. Træk og slip</strong>
                  Træk .hex-filen over på drevet. Den gule lampe blinker i ca. 5 sekunder. Færdig!
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-between gap-3 pt-4 border-t-[3px] border-dashed border-[#BEB3A5]">
              <button
                type="button"
                onClick={() => switchTab('code')}
                className="pixel-btn pixel-btn-putty px-4 py-2.5 text-xs sm:text-sm"
              >
                Tilbage til kode
              </button>
              <button
                type="button"
                onClick={() => switchTab('expansions')}
                className="pixel-btn pixel-btn-yellow px-5 py-2.5 text-xs sm:text-sm space-x-2 group"
              >
                <span>Gå til trin 6: Byg videre (udvidelser)</span>
                <PixelIcon
                  name="chevronRight"
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>
        )}

        {/* TAB 6: BYG VIDERE / UDVIDELSER */}
        {activeTab === 'expansions' && (
          <div key="expansions" className="space-y-6 animate-tab-slide">
            <div className="arcade-marquee-bg border-[3px] border-[#181425] shadow-[4px_4px_0_#181425] p-5">
              <div className="bg-[#FFFBF4] border-2 border-[#181425] p-4">
                <div className="flex items-center space-x-2 mb-1">
                  <PixelIcon name="sparkles" className="w-5 h-5 shrink-0" />
                  <h2 className="font-pixel font-bold text-[#181425] text-sm sm:text-base">
                    Vil du tage projektet til næste niveau?
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#4A423C] font-medium">
                  Her er konkrete forslag til hvordan du kan tilføje andre sensorer fra dit Tinker Kit for at udvide funktionaliteten:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {project.expansionSensors.map((exp, idx) => {
                const sensor = getSensorById(exp.sensorId);
                return (
                  <div
                    key={idx}
                    className="p-5 bg-[#F6F0E6] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] space-y-3"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-11 h-11 bg-[#FFE42B] border-2 border-[#181425] shadow-[2px_2px_0_#181425] flex items-center justify-center shrink-0">
                        {sensor ? (
                          <SensorIcon name={sensor.icon} className="w-7 h-7" />
                        ) : (
                          <PixelIcon name="sparkles" className="w-6 h-6" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-pixel font-bold text-[#181425] text-sm sm:text-base">
                          {exp.title}
                        </h3>
                        <span className="text-xs font-code font-bold text-[#1A4B9E]">
                          Sensor: {sensor?.name || exp.sensorId}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#2B2521] leading-relaxed font-medium">
                      {exp.benefit}
                    </p>

                    <div className="p-3.5 bg-[#FFF9E6] border-2 border-[#181425] text-xs text-[#181425] flex items-start space-x-2">
                      <PixelIcon name="lightbulb" className="w-4 h-4 shrink-0 mt-0.5" />
                      <span className="font-medium">
                        <strong>Kode-tip:</strong> {exp.hint}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-between gap-3 pt-4 border-t-[3px] border-dashed border-[#BEB3A5]">
              <button
                type="button"
                onClick={() => switchTab('flash')}
                className="pixel-btn pixel-btn-putty px-4 py-2.5 text-xs sm:text-sm"
              >
                Tilbage til overførsel
              </button>
              <button
                type="button"
                onClick={() => {
                  playSuccess();
                  onBack();
                }}
                className="pixel-btn pixel-btn-green px-6 py-2.5 text-xs sm:text-sm space-x-2"
              >
                <PixelIcon name="check" className="w-4 h-4 shrink-0" />
                <span>Fuldfør lektion</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
