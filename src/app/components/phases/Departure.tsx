import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { useWorkshop } from '../../context/WorkshopContext';
import { X, ChevronRight, ChevronLeft, Flag, Globe2, TrainFront, IdCard } from 'lucide-react';

const ONBOARDING_STEPS = [
  {
    header: 'Start the exploration',
    description: 'Embark on a journey of discovery to gain an understanding of your user’s culture. Uncover needs that standard reports won’t reveal.',
    icon: (
      <div className="bg-[#CD4895]/10 p-12 rounded-full flex items-center justify-center">
        <Globe2 className="w-32 h-32 text-[#CD4895]" strokeWidth={1} />
      </div>
    )
  },
  {
    header: 'Dive into culture',
    description: 'Each metro line has its own workshop cards. Roll the dice to discover new insights.',
    icon: (
      <div className="bg-[#008737]/10 p-12 rounded-full flex items-center justify-center">
        <TrainFront className="w-32 h-32 text-[#008737]" strokeWidth={1} />
      </div>
    )
  },
  {
    header: 'Mind the gap',
    description: 'Choose the culture you’d like to explore in more depth, either on your own or with a team. At the end, you will create a cultural persona summarising your findings.',
    icon: (
      <div className="bg-[#D7A5F2]/10 p-12 rounded-full flex items-center justify-center">
        <IdCard className="w-32 h-32 text-[#D7A5F2]" strokeWidth={1} />
      </div>
    )
  }
];

export function Departure() {
  const [input, setInput] = useState('');
  const [showIntro, setShowIntro] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);
  const { setDestination } = useWorkshop();
  const navigate = useNavigate();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && input.trim()) {
      setDestination(input.trim());
      navigate('/app/squad');
    }
  };

  const currentStep = ONBOARDING_STEPS[stepIndex];

  const nextStep = () => {
    if (stepIndex < ONBOARDING_STEPS.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      setShowIntro(false);
    }
  };

  const prevStep = () => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
    }
  };

  return (
    <div className={`min-h-screen ${showIntro ? 'bg-[#FAFAFA]' : 'bg-[#222222]'} text-[#222222] flex flex-col items-center justify-center font-sans px-4 sm:px-6 font-['Inter'] selection:bg-[#008737]/20 selection:text-[#008737] relative overflow-hidden transition-colors duration-500`}>
      
      <AnimatePresence mode="wait">
        {showIntro ? (
          <motion.div 
            key="onboarding"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="w-full max-w-2xl bg-white rounded-[24px] shadow-2xl flex flex-col overflow-hidden relative z-20"
          >
            <button 
              onClick={() => setShowIntro(false)} 
              className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-md rounded-full text-[#222222] hover:bg-gray-100 transition-colors shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-64 sm:h-80 w-full relative bg-white flex items-center justify-center p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stepIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex items-center justify-center p-8"
                >
                  {currentStep.icon}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="p-8 sm:p-10 bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stepIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="min-h-[140px] sm:min-h-[120px]"
                >
                  <div className="text-xs font-bold text-[#008737] uppercase tracking-wider mb-3">Step {stepIndex + 1} of {ONBOARDING_STEPS.length}</div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#222222] mb-4">{currentStep.header}</h2>
                  <p className="text-[#717171] leading-relaxed text-base sm:text-lg">{currentStep.description}</p>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between mt-8">
                <div className="flex items-center space-x-2">
                  {ONBOARDING_STEPS.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-2 rounded-full transition-all duration-300 ${i === stepIndex ? 'w-8 bg-[#008737]' : 'w-2 bg-[#EBEBEB]'}`} 
                    />
                  ))}
                </div>

                <div className="flex items-center space-x-3">
                  {stepIndex > 0 && (
                    <button 
                      onClick={prevStep}
                      className="p-3 rounded-full border border-[#EBEBEB] text-[#222222] hover:bg-[#F7F7F7] transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}
                  <button 
                    onClick={nextStep}
                    className="px-6 py-3 rounded-full bg-[#222222] text-white font-medium hover:bg-black transition-colors flex items-center space-x-2 shadow-md"
                  >
                    <span>{stepIndex === ONBOARDING_STEPS.length - 1 ? 'Start Expedition' : 'Next'}</span>
                    {stepIndex === ONBOARDING_STEPS.length - 1 ? <Flag className="w-4 h-4 ml-1" /> : <ChevronRight className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="departure"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-2xl text-center z-10"
          >
            <h1 className="text-sm font-medium tracking-widest uppercase text-white mb-8">
              Design Expedition
            </h1>
            
            <label htmlFor="destination" className="block text-4xl md:text-5xl font-bold mb-12 leading-tight text-[#A7EDBC]">
              Where are you heading?
            </label>
            
            <div className="relative group w-full max-w-md mx-auto">
              <input
                id="destination"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="e.g. Japan"
                className="w-full bg-transparent border-b-2 border-white/30 text-2xl py-4 px-2 outline-none transition-colors group-hover:border-white/70 focus:border-white text-center placeholder-white/50 text-white"
                autoFocus
              />
              {!input && (
                <motion.div 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-[50px] bg-white"
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              )}
            </div>
            
            {input.trim() && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => {
                  setDestination(input.trim());
                  navigate('/app/squad');
                }}
                className="mt-12 bg-white text-[#222222] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg active:scale-95"
              >
                Validate Travel Ticket
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}