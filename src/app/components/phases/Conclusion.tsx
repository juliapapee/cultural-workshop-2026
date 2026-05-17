import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { useWorkshop } from '../../context/WorkshopContext';
import { Ticket, MapPin, Globe, CheckCircle2 } from 'lucide-react';

export function Conclusion() {
  const { destination, nodes, resetWorkshop } = useWorkshop();
  const navigate = useNavigate();

  const completedNodes = nodes.filter(n => n.completed);

  const handleRestart = () => {
    resetWorkshop();
    navigate('/app');
  };

  return (
    <div className="min-h-[100dvh] bg-[#F7F7F7] font-['Inter'] flex flex-col items-center justify-center p-4 selection:bg-[#008737]/20 selection:text-[#008737] overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl flex flex-col h-full max-h-[90vh]"
      >
        <div className="text-center mb-6 flex-shrink-0">
          <div className="w-16 h-16 bg-[#008737]/10 text-[#008737] rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#222222] tracking-tight mb-3">Expedition Complete</h1>
          <p className="text-sm sm:text-base text-[#717171]">
            You've successfully explored <strong className="text-[#222222]">{destination || 'Unknown Territory'}</strong>.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-[#EBEBEB] flex flex-col min-h-0 flex-1">
          <div className="p-4 sm:p-6 border-b border-[#EBEBEB] flex-1 overflow-y-auto">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#008737]" />
              Stations Visited
            </h2>
            
            {completedNodes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {completedNodes.map((node, i) => (
                  <motion.div 
                    key={node.id} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#F7F7F7] border border-[#EBEBEB]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#008737] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-[#717171] uppercase tracking-wider mb-0.5">{node.category}</p>
                      <h3 className="text-sm text-[#222222] font-semibold leading-tight">{node.title.replace(/^\d+\./, '')}</h3>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 bg-[#F7F7F7] rounded-xl border border-dashed border-[#EBEBEB]">
                <p className="text-xs text-[#717171] italic">No stations were visited.</p>
              </div>
            )}
          </div>
          
          <div className="p-4 sm:p-6 bg-[#FAFAFA] text-[#222222] flex-shrink-0 border-t border-[#EBEBEB]">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <h3 className="text-base sm:text-lg font-bold mb-1">Every culture has a story.</h3>
                <p className="text-[#717171] text-xs sm:text-sm">You’ve just got to know one of them a little better.</p>
              </div>
              <button
                onClick={handleRestart}
                className="w-full sm:w-auto bg-[#008737] text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-[#00732E] transition-all shadow-[0_4px_10px_rgba(0,135,55,0.3)] hover:scale-105 flex items-center justify-center gap-2 active:scale-95 whitespace-nowrap flex-shrink-0"
              >
                <Ticket className="w-4 h-4" />
                Book next trip
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}