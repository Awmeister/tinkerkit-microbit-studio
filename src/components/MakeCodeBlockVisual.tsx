import React from 'react';
import type { MakeCodeBlockItem } from '../types';
import { getCategoryDef } from '../data/makecodeCategories';
import { PixelIcon } from './PixelSprites';
import {
  ChevronDown,
  Grid,
  CircleDot,
  Headphones,
  ToggleLeft,
  Signal,
  RotateCw,
  GitBranch,
  Menu,
  Calculator,
  Code,
  Tv,
  Puzzle,
  PlusCircle,
  FunctionSquare,
  ListOrdered,
  Type,
  Gamepad2,
  Image,
  Disc,
  Usb,
  Server,
  Square,
} from 'lucide-react';

interface MakeCodeCategoryIconProps {
  iconName: string;
  className?: string;
}

export const MakeCodeCategoryIcon: React.FC<MakeCodeCategoryIconProps> = ({
  iconName,
  className = 'w-4 h-4',
}) => {
  switch (iconName) {
    case 'Grid':
      return <Grid className={className} />;
    case 'CircleDot':
      return <CircleDot className={className} />;
    case 'Headphones':
      return <Headphones className={className} />;
    case 'ToggleLeft':
      return <ToggleLeft className={className} />;
    case 'Signal':
      return <Signal className={className} />;
    case 'RotateCw':
      return <RotateCw className={className} />;
    case 'GitBranch':
      return <GitBranch className={className} />;
    case 'Menu':
      return <Menu className={className} />;
    case 'Calculator':
      return <Calculator className={className} />;
    case 'Code':
      return <Code className={className} />;
    case 'Tv':
      return <Tv className={className} />;
    case 'Puzzle':
      return <Puzzle className={className} />;
    case 'PlusCircle':
      return <PlusCircle className={className} />;
    case 'FunctionSquare':
      return <FunctionSquare className={className} />;
    case 'ListOrdered':
      return <ListOrdered className={className} />;
    case 'Type':
      return <Type className={className} />;
    case 'Gamepad2':
      return <Gamepad2 className={className} />;
    case 'Image':
      return <Image className={className} />;
    case 'Disc':
      return <Disc className={className} />;
    case 'Usb':
      return <Usb className={className} />;
    case 'Server':
      return <Server className={className} />;
    default:
      return <Square className={className} />;
  }
};

interface MakeCodeBlockBadgeProps {
  block: MakeCodeBlockItem;
}

/**
 * Bevarer de præcise officielle MakeCode-kategorinavne og kategorifarver,
 * stylet som skarpe 16-bit pixel-blokke med sorte konturer og 3D-fasning.
 */
export const MakeCodeBlockBadge: React.FC<MakeCodeBlockBadgeProps> = ({ block }) => {
  const catDef = getCategoryDef(block.category);
  const color = catDef.color || block.categoryColor;

  return (
    <div
      className="inline-flex flex-wrap items-center gap-2 py-1.5 px-2.5 border-[3px] border-[#181425] text-xs font-bold text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.35),inset_0_-3px_0_rgba(0,0,0,0.28),3px_3px_0_#181425]"
      style={{ backgroundColor: color }}
    >
      {/* Officiel kategori-mærkat med ikon */}
      <span className="inline-flex items-center space-x-1 text-[10px] uppercase tracking-wider bg-[#181425]/55 border border-white/30 px-1.5 py-0.5 font-code text-white">
        <MakeCodeCategoryIcon iconName={catDef.iconName} className="w-3 h-3 text-white shrink-0" />
        <span>{catDef.isAdvanced ? `Avanceret -> ${catDef.name}` : catDef.name}</span>
      </span>

      {/* Bloknavn */}
      <span className="font-bold tracking-tight text-white [text-shadow:1px_1px_0_rgba(24,20,37,0.75)]">
        {block.name}
      </span>

      {/* Dropdown eller parameter-felt */}
      {block.params && (
        <span className="inline-flex items-center space-x-0.5 bg-[#181425]/65 text-[#FFE42B] px-1.5 py-0.5 text-[11px] font-code border border-white/35">
          <span>{block.params}</span>
          <ChevronDown className="w-3 h-3 text-white/90" />
        </span>
      )}
    </div>
  );
};

interface BlockPaletteGridProps {
  blocks: MakeCodeBlockItem[];
}

export const BlockPaletteGrid: React.FC<BlockPaletteGridProps> = ({ blocks }) => {
  // Gruppér blokke efter MakeCode kategori
  const categories = Array.from(new Set(blocks.map(b => b.category)));

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 text-xs text-[#4A423C] font-semibold">
        <PixelIcon name="tag" className="w-4 h-4 shrink-0" />
        <span>Find disse blokke i MakeCode-menuen inden du starter:</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map(cat => {
          const catDef = getCategoryDef(cat);
          const catBlocks = blocks.filter(b => b.category === cat);
          const color = catDef.color;

          return (
            <div
              key={cat}
              className="p-3.5 bg-[#FFFBF4] border-[3px] border-[#181425] shadow-[3px_3px_0_#181425] space-y-2.5"
            >
              <div className="flex items-center justify-between border-b-2 border-dashed border-[#BEB3A5] pb-2 gap-2">
                <span
                  className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 border-2 border-[#181425] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.3),2px_2px_0_#181425]"
                  style={{ backgroundColor: color }}
                >
                  <MakeCodeCategoryIcon iconName={catDef.iconName} className="w-3.5 h-3.5 text-white shrink-0" />
                  <span className="[text-shadow:1px_1px_0_rgba(24,20,37,0.7)]">
                    {catDef.isAdvanced ? `Avanceret -> ${catDef.name}` : catDef.name}
                  </span>
                </span>
                <span className="text-[11px] text-[#4A423C] font-code font-bold">
                  {catBlocks.length} {catBlocks.length === 1 ? 'blok' : 'blokke'}
                </span>
              </div>

              <div className="flex flex-col gap-2.5 pt-0.5">
                {catBlocks.map((b, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <MakeCodeBlockBadge block={{ ...b, categoryColor: color }} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
