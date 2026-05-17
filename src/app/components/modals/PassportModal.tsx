import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Globe2 } from 'lucide-react';
import { useWorkshop, PassportData } from '../../context/WorkshopContext';

interface Props {
  onClose: (issued?: boolean) => void;
}

const NEW_QUESTIONS = [
  { key: 'surprisingThing', label: 'What was the most surprising thing you found?', placeholder: '...' },
  { key: 'visualMotifs', label: 'What recurring visual motifs have you noticed on websites from this culture?', placeholder: '...' },
  { key: 'trustworthyProduct', label: 'What would you need to add or remove, to make a product feel trustworthy to this audience?', placeholder: '...' },
  { key: 'designSensibility', label: 'In 2–3 sentences: how would you describe the design sensibility of this culture to a colleague before a kick-off meeting?', placeholder: '...' },
  { key: 'actionableInsight', label: 'What is the single most actionable insight for a designer entering this market?', placeholder: '...' },
];

const SLIDERS = [
  { key: 'hierarchy', label: 'Hierarchy', left: 'low', right: 'high' },
  { key: 'identification', label: 'Identification', left: 'individual', right: 'together' },
  { key: 'time', label: 'Time', left: 'past', right: 'future' },
  { key: 'aim', label: 'Aim', left: 'care', right: 'achievement' },
  { key: 'gender', label: 'Gender', left: 'separated', right: 'equal' },
  { key: 'space', label: 'Space', left: 'private', right: 'public' },
  { key: 'attitude', label: 'Attitude', left: 'fun', right: 'duty' },
  { key: 'expression', label: 'Expression', left: 'neutral', right: 'emotional' },
  { key: 'truth', label: 'Truth', left: 'Absolute', right: 'Contextual' },
  { key: 'unknownYet', label: 'The ones we do not know yet', left: '?', right: '?' },
];

export function PassportModal({ onClose }: Props) {
  const { destination, setPassportData, setUnlockedPhases } = useWorkshop();
  const [data, setData] = useState<Partial<PassportData>>({
    surprisingThing: '',
    visualMotifs: '',
    trustworthyProduct: '',
    designSensibility: '',
    actionableInsight: '',
    hierarchy: 50,
    identification: 50,
    time: 50,
    aim: 50,
    gender: 50,
    space: 50,
    attitude: 50,
    expression: 50,
    truth: 50,
    unknownYet: 50,
  });
  const [isStamping, setIsStamping] = useState(false);

  const handleFinalize = () => {
    setIsStamping(true);
    setTimeout(() => {
      setPassportData(data as PassportData);
      setUnlockedPhases(2); // Unlocks Phase 2 (Conclusion)
      onClose(true);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm selection:bg-[#008737]/20 selection:text-[#008737]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-[24px] shadow-2xl w-full max-w-3xl overflow-hidden font-['Inter'] relative flex flex-col max-h-[90vh]"
      >
        <div className="flex items-center justify-between p-6 border-b border-[#EBEBEB] bg-[#F7F7F7] flex-shrink-0">
          <div className="flex items-center space-x-3">
            <Globe2 className="w-6 h-6 text-[#222222]" />
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#222222]">Cultural Passport</h2>
              <p className="text-xs text-[#717171] uppercase tracking-wider font-semibold">Destination: <span className="text-[#008737]">{destination}</span></p>
            </div>
          </div>
          <button onClick={() => onClose(false)} className="p-2 rounded-full hover:bg-white transition-colors text-[#717171] hover:text-[#222222]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto flex-1">
          <div className="mb-8 max-w-2xl text-left">
            <h3 className="text-3xl font-semibold mb-3 tracking-tight">Synthesize Your Findings</h3>
            <p className="text-[#717171] leading-relaxed">
              Summarise your findings from your exploration of culture and try to identify the socio-cultural dimensions proposed by Boeijen & Zijlstra in their 2020 book ‘Culture Sensitive Design’, which will form the foundation and knowledge base from which you can continue your design journey.
            </p>
          </div>

          <div className="space-y-8 mb-12">
            {NEW_QUESTIONS.map((q) => (
              <div key={q.key}>
                <label className="block text-sm font-semibold text-[#222222] mb-2">{q.label}</label>
                <textarea
                  className="w-full h-24 p-4 border border-[#DDDDDD] rounded-xl focus:border-[#008737] focus:ring-1 focus:ring-[#008737] outline-none transition-all resize-none text-sm text-[#222222] placeholder:text-[#B0B0B0]"
                  placeholder={q.placeholder}
                  value={(data as any)[q.key] || ''}
                  onChange={(e) => setData(prev => ({ ...prev, [q.key]: e.target.value }))}
                />
              </div>
            ))}
          </div>

          <div className="space-y-8 border-t border-[#EBEBEB] pt-8">
            <div>
              <h4 className="text-xl font-bold text-[#222222]">Socio-Cultural Dimensions</h4>
              <p className="text-sm text-[#717171] mt-1 mb-6">by Boeijen & Zijlstra, from Culture Sensitive book 2020</p>
            </div>
            {SLIDERS.map((s) => (
              <div key={s.key} className="flex flex-col mb-6">
                <div className="flex justify-between text-xs font-bold text-[#717171] uppercase tracking-wider mb-2">
                  <span>{s.left}</span>
                  <span className="text-[#222222]">{s.label}</span>
                  <span>{s.right}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={(data as any)[s.key] || 50}
                  onChange={(e) => setData(prev => ({ ...prev, [s.key]: Number(e.target.value) }))}
                  className="w-full h-2 bg-[#EBEBEB] rounded-lg appearance-none cursor-pointer accent-[#222222]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-[#EBEBEB] flex justify-end bg-[#F7F7F7] flex-shrink-0">
          <button
            onClick={handleFinalize}
            disabled={isStamping}
            className="bg-[#222222] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-black transition-colors flex items-center shadow-md disabled:opacity-50"
          >
            Issue Passport
          </button>
        </div>

        {/* Stamping Animation Overlay */}
        <AnimatePresence>
          {isStamping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center flex-col"
            >
              <motion.div
                initial={{ scale: 3, opacity: 0, rotate: -15 }}
                animate={{ scale: 1, opacity: 1, rotate: -5 }}
                transition={{ type: "spring", damping: 12, stiffness: 200 }}
                className="w-48 h-48 border-8 border-[#008737] rounded-full flex items-center justify-center relative mb-8"
              >
                <div className="absolute inset-2 border-4 border-[#008737] rounded-full" />
                <div className="text-center text-[#008737]">
                  <Check className="w-16 h-16 mx-auto mb-1 stroke-[4]" />
                  <span className="font-black text-2xl uppercase tracking-widest">Approved</span>
                </div>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-bold text-[#222222]"
              >
                Cultural Passport Issued
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}