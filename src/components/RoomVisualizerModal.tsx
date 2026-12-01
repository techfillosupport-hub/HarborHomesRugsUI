'use client';

import React, { useState } from 'react';
import { X, Sparkles, Sliders, Maximize2, ShieldCheck, Check, ShoppingBag, Eye, RotateCw } from 'lucide-react';
import { Rug } from '../types/rug';
import { MOCK_RUGS } from '../data/rugs';
import { useStore } from '../context/StoreContext';

interface RoomVisualizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRug?: Rug | null;
  onAddToCart?: (rug: Rug, size: string, price: number) => void;
}

interface RoomScene {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  furnitureOverlayUrl?: string;
  rugTransform: string; // CSS transform for perspective
}

const ROOM_SCENES: RoomScene[] = [
  {
    id: 'living-modern',
    name: 'Modern Living Salon',
    category: 'Living Room',
    imageUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1600&q=85',
    rugTransform: 'perspective(1000px) rotateX(48deg) rotateZ(0deg) scale(0.92)'
  },
  {
    id: 'bedroom-suite',
    name: 'Master Sanctuary Bedroom',
    category: 'Bedroom',
    imageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=85',
    rugTransform: 'perspective(950px) rotateX(52deg) rotateZ(-2deg) scale(0.88)'
  },
  {
    id: 'dining-palace',
    name: 'Grand Dining Room',
    category: 'Dining Room',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    rugTransform: 'perspective(1000px) rotateX(46deg) rotateZ(1deg) scale(0.9)'
  }
];

export const RoomVisualizerModal: React.FC<RoomVisualizerModalProps> = ({
  isOpen,
  onClose,
  initialRug,
  onAddToCart
}) => {
  const { formatPrice } = useStore();
  const [selectedRug, setSelectedRug] = useState<Rug>(initialRug || MOCK_RUGS[0]);
  const [selectedScene, setSelectedScene] = useState<RoomScene>(ROOM_SCENES[0]);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(1);
  const [showSizeComparison, setShowSizeComparison] = useState(false);
  const [brightness, setBrightness] = useState(100);

  // Update selected rug if initialRug changes
  React.useEffect(() => {
    if (initialRug) setSelectedRug(initialRug);
  }, [initialRug]);

  if (!isOpen) return null;

  const currentSize = selectedRug.sizes[selectedSizeIndex] || selectedRug.sizes[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-6xl bg-[#1c1917] text-[#f7f2ea] rounded-sm shadow-2xl border border-[#443a31] overflow-hidden my-4 max-h-[95vh] flex flex-col">
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#26221d] border-b border-[#3d342b] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-[#996535]/20 rounded border border-[#996535]/40 text-[#d8a868]">
              <Sparkles className="w-4 h-4 text-[#d8a868]" />
            </div>
            <div>
              <h3 className="text-base font-serif font-medium text-white flex items-center gap-2">
                <span>Room Visualizer & AR Placement</span>
                <span className="text-[10px] bg-[#996535] text-white px-2 py-0.5 rounded-full uppercase tracking-wider font-sans">
                  Interactive Preview
                </span>
              </h3>
              <p className="text-xs text-[#b8a896] font-light">
                Preview how {selectedRug.name} sits proportionally within living spaces.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-stone-400 hover:text-white transition"
            aria-label="Close visualizer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Body */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Visual Canvas (Left) */}
          <div className="flex-1 bg-stone-950 relative flex items-center justify-center overflow-hidden min-h-[360px] lg:min-h-[500px]">
            {/* Background Room Photo */}
            <img
              src={selectedScene.imageUrl}
              alt={selectedScene.name}
              className="w-full h-full object-cover object-center transition-all duration-700"
              style={{ filter: `brightness(${brightness}%)` }}
            />

            {/* Simulated Placed Rug with 3D Perspective */}
            <div
              className="absolute bottom-6 sm:bottom-12 z-20 pointer-events-none transition-all duration-500 origin-bottom"
              style={{
                width: selectedSizeIndex === 0 ? '48%' : selectedSizeIndex === 1 ? '68%' : '84%',
                aspectRatio: '8/10',
                transform: selectedScene.rugTransform,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 15px rgba(0,0,0,0.5)',
              }}
            >
              <img
                src={selectedRug.images[0]}
                alt={selectedRug.name}
                className="w-full h-full object-cover rounded-sm border border-black/40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 mix-blend-multiply" />

              {/* Dimensions overlay tag */}
              <div className="absolute top-2 left-2 bg-black/75 backdrop-blur-sm text-[10px] text-[#e3c7a3] font-mono px-2 py-0.5 rounded border border-[#6b5e52]/40">
                {currentSize.sizeLabel} · {currentSize.dimensionsCm}
              </div>
            </div>

            {/* Size Comparison Footprint Outline */}
            {showSizeComparison && (
              <div
                className="absolute bottom-6 sm:bottom-12 z-10 pointer-events-none border-2 border-dashed border-[#d8a868] transition-all duration-500 origin-bottom rounded"
                style={{
                  width: '84%',
                  aspectRatio: '8/10',
                  transform: selectedScene.rugTransform,
                  backgroundColor: 'rgba(216, 168, 104, 0.12)'
                }}
              >
                <span className="absolute bottom-2 right-2 text-[10px] text-[#d8a868] font-mono bg-black/80 px-2 py-0.5 rounded">
                  Max 9' x 12' Footprint
                </span>
              </div>
            )}

            {/* Room Ambient Light Slider */}
            <div className="absolute bottom-4 left-4 z-30 bg-[#1c1917]/90 backdrop-blur-md px-3 py-2 rounded border border-[#3d342b] flex items-center gap-2 text-xs text-stone-300">
              <span className="text-[11px] text-stone-400">Lighting:</span>
              <input
                type="range"
                min="60"
                max="120"
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-20 accent-[#996535] cursor-pointer"
              />
            </div>

            {/* Toggle Size Outline */}
            <div className="absolute bottom-4 right-4 z-30">
              <button
                onClick={() => setShowSizeComparison(!showSizeComparison)}
                className={`px-3 py-1.5 rounded text-xs transition border flex items-center gap-1.5 backdrop-blur-md ${
                  showSizeComparison
                    ? 'bg-[#996535] border-[#996535] text-white'
                    : 'bg-[#1c1917]/85 border-[#443a31] text-stone-300 hover:text-white'
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{showSizeComparison ? 'Hide Room Outline' : 'Compare 9x12 Footprint'}</span>
              </button>
            </div>
          </div>

          {/* Controls Sidebar (Right) */}
          <div className="w-full lg:w-96 bg-[#211d19] border-t lg:border-t-0 lg:border-l border-[#3d342b] p-6 flex flex-col justify-between overflow-y-auto space-y-6">
            <div className="space-y-6">
              {/* Select Room Scene */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#d8a868] mb-2.5">
                  1. Choose Room Scene
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {ROOM_SCENES.map((scene) => (
                    <button
                      key={scene.id}
                      onClick={() => setSelectedScene(scene)}
                      className={`p-2 rounded text-left border transition text-xs ${
                        selectedScene.id === scene.id
                          ? 'border-[#996535] bg-[#332b24] text-white'
                          : 'border-[#382f27] bg-[#1a1714] text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      <div className="font-serif text-[11px] line-clamp-1">{scene.name}</div>
                      <div className="text-[9px] text-[#b8a896] mt-0.5">{scene.category}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Rug to Preview */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#d8a868] mb-2.5">
                  2. Select Rug Design
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {MOCK_RUGS.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRug(r)}
                      className={`w-full p-2 rounded flex items-center gap-3 border text-left transition ${
                        selectedRug.id === r.id
                          ? 'border-[#996535] bg-[#332b24]'
                          : 'border-[#382f27] bg-[#1a1714] hover:border-stone-500'
                      }`}
                    >
                      <img
                        src={r.images[0]}
                        alt={r.name}
                        className="w-10 h-12 object-cover rounded bg-stone-800 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] text-[#d8a868] font-medium uppercase tracking-wider block">
                          {r.weaveType}
                        </span>
                        <h4 className="text-xs text-white truncate font-serif">{r.name}</h4>
                        <span className="text-[11px] text-stone-400 block mt-0.5">
                          From {formatPrice(r.sizes[0].price)}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Rug Size */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8a868]">
                    3. Dimension & Proportion
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {selectedRug.sizes.map((s, idx) => (
                    <button
                      key={s.sizeLabel}
                      onClick={() => setSelectedSizeIndex(idx)}
                      className={`p-2.5 rounded border text-left transition ${
                        selectedSizeIndex === idx
                          ? 'border-[#996535] bg-[#332b24] text-white'
                          : 'border-[#382f27] bg-[#1a1714] text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      <div className="text-xs font-semibold text-white">{s.sizeLabel}</div>
                      <div className="text-[10px] text-[#b8a896]">{s.dimensionsCm}</div>
                      <div className="text-xs font-medium text-[#d8a868] mt-1">{formatPrice(s.price)}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#382f27] space-y-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-stone-400 block">Selected Rug Price:</span>
                  <span className="text-xl font-serif text-white font-medium">
                    {formatPrice(currentSize.price)}
                  </span>
                </div>
                <span className="text-[11px] text-emerald-400">
                  Free White-Glove Setup
                </span>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    onAddToCart?.(selectedRug, currentSize.sizeLabel, currentSize.price);
                    onClose();
                  }}
                  className="w-full py-3.5 bg-[#996535] hover:bg-[#b07742] text-white text-xs uppercase tracking-[0.2em] font-medium transition flex items-center justify-center gap-2 shadow-lg"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add This Size to Bag</span>
                </button>

                <a
                  href={`https://wa.me/911413987000?text=Hello%20Harbor%20Homes,%20I%20tested%20${encodeURIComponent(selectedRug.name)}%20(${currentSize.sizeLabel})%20in%20the%20Room%20Visualizer.%20I%20would%20like%20to%20schedule%20an%20in-home%20trial.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 bg-transparent border border-[#524538] hover:border-white text-[#f7f2ea] text-xs uppercase tracking-wider text-center block transition"
                >
                  Book In-Home Trial with This Rug
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

