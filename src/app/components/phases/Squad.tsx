import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Camera, Map, Compass, Globe } from 'lucide-react';
import { Role, Explorer, useWorkshop } from '../../context/WorkshopContext';

const AVAILABLE_ROLES: { role: Role; icon: React.ReactNode; color: string }[] = [
  { role: 'Photographer', icon: <Camera className="w-16 h-16" />, color: '#CD4895' }, // Pink
  { role: 'Backpacker with map', icon: <Map className="w-16 h-16" />, color: '#008737' }, // Green
  { role: 'Traveler with compass', icon: <Compass className="w-16 h-16" />, color: '#D7A5F2' }, // Violet
  { role: 'Local guide', icon: <Globe className="w-16 h-16" />, color: '#A8D659' }, // Lime
];

const roleDisplayNames: Record<Role, string> = {
  'Photographer': 'Photographer',
  'Backpacker with map': 'Backpacker with map',
  'Traveler with compass': 'Traveler with compass',
  'Local guide': 'Local guide'
};

const roleAddLabels: Record<Role, string> = {
  'Photographer': '+ Add Photographer',
  'Backpacker with map': '+ Add Backpacker',
  'Traveler with compass': '+ Add Traveler with Compass',
  'Local guide': '+ Add Local Guide'
};

export function Squad() {
  const { destination, squad, setSquad } = useWorkshop();
  const navigate = useNavigate();
  const [isPunching, setIsPunching] = useState(false);
  const [mode, setMode] = useState<'solo' | 'group' | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!destination) {
      navigate('/app');
    }
  }, [destination, navigate]);

  useEffect(() => {
    audioRef.current = new Audio('https://cdn.freesound.org/previews/154/154117_2628469-lq.mp3');
  }, []);

  const handleAdd = (roleInfo: typeof AVAILABLE_ROLES[0]) => {
    if (squad.find(s => s.role === roleInfo.role)) return; 
    
    const newExplorer: Explorer = {
      id: Math.random().toString(36).substring(7),
      name: '',
      role: roleInfo.role,
      color: roleInfo.color
    };
    setSquad([...squad, newExplorer]);
  };

  const handleRemove = (id: string) => {
    setSquad(squad.filter(s => s.id !== id));
  };

  const updateName = (id: string, name: string) => {
    setSquad(squad.map(s => s.id === id ? { ...s, name } : s));
  };

  const isReady = squad.length > 0 && squad.every(s => s.name.trim() !== '');
  const availableRoles = AVAILABLE_ROLES.filter(r => !squad.find(s => s.role === r.role));

  const beginExpedition = () => {
    setIsPunching(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log('Audio playback prevented by browser policy'));
    }
    
    setTimeout(() => {
      navigate('/app/expedition');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white text-[#222222] font-['Inter'] selection:bg-[#008737]/20 selection:text-[#008737] flex flex-col pt-24 px-8 pb-48 overflow-x-hidden overflow-y-auto">
      
      <AnimatePresence>
        {isPunching && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white text-[#222222]"
          >
            <motion.div
              initial={{ scale: 0.8, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="text-center"
            >
              <div className="w-32 h-64 bg-[#A7EDBC] rounded-md mx-auto mb-8 relative overflow-hidden flex flex-col justify-between p-4 shadow-2xl">
                <div className="text-black text-xs font-bold uppercase text-center border-b border-black pb-2">Design Pass</div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.1 }}
                  className="absolute bottom-8 right-4 w-6 h-6 bg-white rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]"
                />
                <div className="text-black text-center mt-auto font-mono text-[10px]">
                  {destination.substring(0, 10).toUpperCase()}
                </div>
              </div>
              <h2 className="text-2xl font-light tracking-widest uppercase">Validating Ticket...</h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto w-full"
      >
        <div className="mb-16">
          <p className="text-sm font-semibold tracking-wider text-[#717171] uppercase mb-2">Departure</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Assemble your squad</h1>
          <p className="text-xl text-[#717171] mt-4">
            Choose your pawn or join forces with the team.
          </p>
          <p className="text-lg text-[#B0B0B0] mt-2">Destination: <span className="text-[#222222] font-medium">{destination || 'Unknown Territory'}</span></p>
        </div>

        {!mode ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode('solo')}
              className="bg-white border-2 border-[#EBEBEB] hover:border-[#008737] rounded-[24px] p-10 cursor-pointer transition-colors shadow-sm hover:shadow-md flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-[#008737]/10 rounded-full flex items-center justify-center mb-6">
                <Globe className="w-10 h-10 text-[#008737]" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Travel Solo</h2>
              <p className="text-[#717171]">Embark on the expedition by yourself and dive deep into the culture.</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode('group')}
              className="bg-white border-2 border-[#EBEBEB] hover:border-[#CD4895] rounded-[24px] p-10 cursor-pointer transition-colors shadow-sm hover:shadow-md flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-[#CD4895]/10 rounded-full flex items-center justify-center mb-6">
                <Map className="w-10 h-10 text-[#CD4895]" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Group Expedition</h2>
              <p className="text-[#717171]">Assemble a team of explorers and share your discoveries together.</p>
            </motion.div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <AnimatePresence>
              {squad.map((explorer) => {
              const roleInfo = AVAILABLE_ROLES.find(r => r.role === explorer.role);
              return (
                <motion.div
                  key={explorer.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="relative group border bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col h-[280px]"
                  style={{ borderColor: roleInfo?.color || '#DDDDDD' }}
                >
                  <button
                    onClick={() => handleRemove(explorer.id)}
                    className="absolute top-4 right-4 text-[#717171] hover:text-[#222222] transition-colors p-1 z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="w-full flex-1 flex flex-col items-center justify-center mb-6">
                    <div 
                      className="w-24 h-24 rounded-full flex items-center justify-center mb-4 text-white shadow-lg"
                      style={{ backgroundColor: roleInfo?.color }}
                    >
                      {roleInfo?.icon}
                    </div>
                    <div className="text-sm font-semibold tracking-wider uppercase" style={{ color: roleInfo?.color }}>
                      {roleDisplayNames[explorer.role]}
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="Explorer Name"
                    value={explorer.name}
                    onChange={(e) => updateName(explorer.id, e.target.value)}
                    className="w-full bg-transparent border-b pb-2 text-base outline-none transition-colors placeholder:text-[#B0B0B0] text-center text-[#222222]"
                    style={{ borderBottomColor: roleInfo?.color || '#DDDDDD' }}
                  />
                </motion.div>
              );
            })}

            {(mode === 'group' || (mode === 'solo' && squad.length < 1)) && availableRoles.map(role => (
              <motion.div
                key={`empty-${role.role}`}
                layout
                onClick={() => handleAdd(role)}
                className="border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-[#717171] bg-white transition-all h-[280px] cursor-pointer relative overflow-hidden group"
                style={{ borderColor: '#DDDDDD' }}
                whileHover={{ borderColor: role.color }}
              >
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-6 text-white opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all shadow-md"
                  style={{ backgroundColor: role.color }}
                >
                  {React.cloneElement(role.icon as React.ReactElement, { className: 'w-10 h-10' })}
                </div>
                <span 
                  className="font-medium flex items-center gap-2 text-center transition-colors z-10 text-sm"
                  style={{ color: '#222222' }}
                >
                  {roleAddLabels[role.role]}
                </span>
              </motion.div>
            ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>

      {/* Floating Action Button - Changed to sticky for better mobile support when keyboard is open */}
      <AnimatePresence>
        {isReady && !isPunching && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-0 right-0 flex justify-center z-40 pointer-events-none px-4"
          >
            <button
              onClick={beginExpedition}
              className="pointer-events-auto bg-[#008737] text-white px-10 py-4 w-full md:w-auto max-w-sm rounded-full font-semibold text-lg shadow-[0_8px_20px_rgba(0,135,55,0.3)] hover:scale-105 transition-transform active:scale-95 flex items-center justify-center gap-2"
            >
              Begin Expedition
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}