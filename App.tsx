import React, { useState } from 'react';
import CameraView from './components/CameraView';
import ExcelMapper from './components/ExcelMapper';
import AIStudio from './components/AIStudio';
import { CapturedImage, AppMode, OverlayConfig } from './types';
import { DEFAULT_OVERLAY_CONFIG } from './constants';
import { Camera, Table, LayoutGrid, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.CAMERA);
  const [photos, setPhotos] = useState<CapturedImage[]>([]);
  const [overlayConfig, setOverlayConfig] = useState<OverlayConfig>(DEFAULT_OVERLAY_CONFIG);

  const handleCapture = (image: CapturedImage) => {
    setPhotos(prev => [image, ...prev]);
    // Optional haptic feedback
    if (navigator.vibrate) navigator.vibrate(50);
  };

  // Replaces toggleOverlay with a more generic updater to handle strings (LayoutMode) and booleans
  const updateOverlayConfig = (updates: Partial<OverlayConfig>) => {
    setOverlayConfig(prev => ({ ...prev, ...updates }));
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-black text-white">
      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {mode === AppMode.CAMERA && (
          <CameraView 
            onCapture={handleCapture} 
            overlayConfig={overlayConfig}
            onConfigChange={updateOverlayConfig}
          />
        )}
        
        {mode === AppMode.EXCEL_MAP && (
          <ExcelMapper 
            photos={photos} 
            onBack={() => setMode(AppMode.CAMERA)} 
          />
        )}

        {mode === AppMode.AI_STUDIO && (
          <AIStudio />
        )}

        {mode === AppMode.GALLERY && (
            <div className="h-full overflow-y-auto p-4 bg-gray-900 grid grid-cols-2 gap-4">
                <div className="col-span-2 flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Gallery ({photos.length})</h2>
                    <button onClick={() => setMode(AppMode.CAMERA)} className="text-blue-400">Back</button>
                </div>
                {photos.map(p => (
                    <div key={p.id} className="relative aspect-square bg-gray-800 rounded overflow-hidden border border-gray-700">
                        <img src={p.dataUrl} className="w-full h-full object-cover" loading="lazy" />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1 text-[10px] font-mono truncate">
                            {p.timestamp.toLocaleTimeString()}
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>

      {/* Navigation Bar */}
      <nav className="h-16 bg-gray-900 border-t border-gray-800 flex items-center justify-around z-20">
        <button 
          onClick={() => setMode(AppMode.CAMERA)}
          className={`flex flex-col items-center gap-1 p-2 ${mode === AppMode.CAMERA ? 'text-yellow-500' : 'text-gray-400'}`}
        >
          <Camera size={24} />
          <span className="text-[10px]">Camera</span>
        </button>

        <button 
          onClick={() => setMode(AppMode.EXCEL_MAP)}
          className={`flex flex-col items-center gap-1 p-2 ${mode === AppMode.EXCEL_MAP ? 'text-green-500' : 'text-gray-400'}`}
        >
          <Table size={24} />
          <span className="text-[10px]">Excel</span>
        </button>

        <button 
          onClick={() => setMode(AppMode.AI_STUDIO)}
          className={`flex flex-col items-center gap-1 p-2 ${mode === AppMode.AI_STUDIO ? 'text-purple-500' : 'text-gray-400'}`}
        >
          <Sparkles size={24} />
          <span className="text-[10px]">AI Tools</span>
        </button>

        <button 
          onClick={() => setMode(AppMode.GALLERY)}
          className={`flex flex-col items-center gap-1 p-2 ${mode === AppMode.GALLERY ? 'text-blue-500' : 'text-gray-400'}`}
        >
          <LayoutGrid size={24} />
          <span className="text-[10px]">Gallery</span>
        </button>
      </nav>
    </div>
  );
};

export default App;