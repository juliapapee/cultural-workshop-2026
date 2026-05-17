import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle } from 'lucide-react';
import { NodeData, useWorkshop, Explorer } from '../../context/WorkshopContext';

interface Props {
  node: NodeData;
  explorer: Explorer;
  onClose: () => void;
}

export function FieldJournalModal({ node, explorer, onClose }: Props) {
  const { completeNode, destination } = useWorkshop();

  const handleSubmit = () => {
    completeNode(node.id);
    onClose();
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Quests': return '#FFC5EC';
      case 'Insights': return '#A7EDBC';
      case 'Communication': return '#EBD4FF';
      case 'Artifacts': return '#E1FBBA';
      default: return '#F7F7F7';
    }
  };

  const categoryColor = getCategoryColor(node.category);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm selection:bg-[#222222]/20 selection:text-[#222222]">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden font-['Inter'] flex flex-col max-h-[90vh]"
      >
        {/* Header (Sticky, simple) */}
        <div className="flex items-start justify-between p-6 sm:p-8 flex-shrink-0 border-b border-[#EBEBEB]">
          <div className="flex-1 pr-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-2">
              <span className="text-sm uppercase tracking-widest font-bold" style={{ color: '#CD4895' }}>{node.category}</span>
              <span className="hidden sm:block text-[#B0B0B0]">•</span>
              <span className="text-sm uppercase tracking-widest font-bold text-[#717171]">Destination: <span className="text-[#222222]">{destination}</span></span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222222] leading-tight">{node.title.replace(/^\d+\./, '')}</h2>
          </div>
          <button onClick={onClose} className="p-2 -mr-2 -mt-2 rounded-full hover:bg-[#F7F7F7] transition-colors text-[#717171] hover:text-[#222222] flex-shrink-0">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Area (Scrollable) */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 text-[#222222] space-y-8 custom-scrollbar">
          <div className="leading-relaxed text-base sm:text-lg">
            <strong 
              className="inline-block px-3 py-1 rounded-md mb-3 font-bold text-sm uppercase tracking-wider text-[#222222]" 
              style={{ backgroundColor: categoryColor }}
            >
              Background
            </strong>
            <p className="text-[#484848] font-normal leading-relaxed">{node.background}</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-3 text-[#222222]">Task</h3>
            <p className="text-[#484848] leading-relaxed text-base sm:text-lg font-normal">{node.task}</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-3 text-[#222222]">Design Reflection</h3>
            <p className="text-[#484848] leading-relaxed italic text-base sm:text-lg font-normal">{node.designReflection}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 sm:p-8 border-t border-[#EBEBEB] flex justify-end items-center bg-white">
          <button
            onClick={handleSubmit}
            className="w-full bg-[#222222] text-white px-8 py-4 rounded-xl font-semibold hover:bg-black transition-colors shadow-sm flex items-center justify-center gap-3 active:scale-95 text-lg"
          >
            <CheckCircle className="w-5 h-5" />
            Complete Quest
          </button>
        </div>
      </motion.div>
    </div>
  );
}
