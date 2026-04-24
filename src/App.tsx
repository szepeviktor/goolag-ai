/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Copy } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 selection:bg-blue-600/10">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[1024px] aspect-auto md:aspect-[4/3] bg-slate-50 flex flex-col items-center justify-between p-8 md:p-12 overflow-hidden border-8 border-white shadow-2xl relative"
        id="main-container"
      >
        {/* Header Section */}
        <div className="w-full flex justify-between items-start">
          <div className="flex flex-col">
            <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-slate-400 mb-1 font-sans">Project / 01</span>
            <h2 className="text-xl font-light text-slate-800 tracking-tight italic font-serif">Glyph Study</h2>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-blue-600" />
            </div>
            <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-200" />
            </div>
          </div>
        </div>

        {/* Central Visualization */}
        <div className="relative flex items-center justify-center w-full max-w-[500px] aspect-square">
          {/* Dashed Grid Lines */}
          <div className="absolute inset-0 border-[1px] border-dashed border-slate-200 pointer-events-none" />
          
          {/* Main Glyph Container */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-[80%] h-[80%] border border-slate-100 flex items-center justify-center shadow-sm bg-white rounded-sm relative group overflow-hidden">
              <motion.span 
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-[200px] md:text-[240px] font-normal leading-none text-blue-600 font-serif lowercase select-none cursor-default italic"
              >
                a
              </motion.span>
              <div className="absolute inset-x-0 bottom-0 h-px bg-slate-100 transform scale-x-[2]" />
              <div className="absolute inset-y-0 left-0 w-px bg-slate-100 transform scale-y-[2]" />
            </div>
          </motion.div>

          {/* Coordinate Labels */}
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-300">0.0</div>
          <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-300">1.0</div>
          <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 text-[10px] font-mono text-slate-300">Y_AXIS</div>
          <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 text-[10px] font-mono text-slate-300">X_AXIS</div>
        </div>

        {/* Footer Section */}
        <div className="w-full flex justify-between items-end mt-4">
          <div className="space-y-4">
            <div className="flex items-baseline space-x-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold font-sans">Primary Color:</span>
              <span className="text-sm font-mono text-blue-600">#2563EB</span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold font-sans">Typeface:</span>
              <span className="text-sm font-mono text-slate-600">EB Garamond Italic (Regular)</span>
            </div>
          </div>

          <div className="text-right">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-slate-900 text-white px-6 py-3 rounded-full flex items-center space-x-3 cursor-pointer shadow-lg hover:bg-slate-800 transition-colors"
            >
              <span className="text-[11px] font-medium tracking-[0.2em] uppercase font-sans">Copy Value</span>
              <Copy size={12} strokeWidth={2} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

