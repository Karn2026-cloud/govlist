import React from 'react';
import { useApp } from '../../context/AppContext';
import { PlayCircle, RotateCcw, AlertTriangle, UserCheck } from 'lucide-react';

export const DemoBanner: React.FC = () => {
  const { startGuidedTour, resetScenario, currentRole, setRole, guidedTourActive } = useApp();

  return (
    <aside aria-label="Demonstration Notice" className="bg-[#17212B] text-white text-xs border-b border-[#2D3A49] py-1.5 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap text-center sm:text-left">
          <span className="bg-[#A66A00] text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
            Demonstration Environment
          </span>
          <span className="text-gray-300 font-medium">
            Smart India Hackathon 2026 (SIH26136) — Maharashtra State Innovation Society
          </span>
          <span className="hidden md:inline text-gray-500">•</span>
          <span className="hidden md:inline text-blue-300 text-[11px]">
            Primary Scenario: CH-MH-2026-014 (Rural Water Contamination Early Detection)
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!guidedTourActive && (
            <button
              onClick={startGuidedTour}
              className="bg-[#123B63] hover:bg-[#1D5E8C] text-white px-2.5 py-1 rounded text-[11px] font-semibold flex items-center gap-1.5 border border-[#2F6F95]"
            >
              <PlayCircle className="w-3.5 h-3.5 text-blue-300" />
              Start Guided Tour
            </button>
          )}

          <button
            onClick={resetScenario}
            className="bg-[#2D3A49] hover:bg-[#3E4E62] text-gray-200 hover:text-white px-2 py-1 rounded text-[11px] font-medium flex items-center gap-1"
            title="Reset demonstration data"
          >
            <RotateCcw className="w-3 h-3" />
            Reset State
          </button>
        </div>
      </div>
    </aside>
  );
};
