import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useWorkshop, NodeData, Explorer } from '../../context/WorkshopContext';
import { Compass, CheckCircle2, MapPin, Ticket, Train } from 'lucide-react';
import { FieldJournalModal } from '../modals/FieldJournalModal';
import { PassportModal } from '../modals/PassportModal';
import { useNavigate } from 'react-router';

// Custom Map Layout for 20 Nodes Metro Style
const MAP_LAYOUT = [
  // Quests (Pink) 0-5
  { x: 15, y: 35, color: '#CD4895' }, // 0
  { x: 30, y: 35, color: '#CD4895' }, // 1
  { x: 45, y: 35, color: '#CD4895' }, // 2
  { x: 60, y: 35, color: '#CD4895' }, // 3
  { x: 75, y: 35, color: '#CD4895' }, // 4
  { x: 90, y: 35, color: '#CD4895' }, // 5
  
  // Insights (Green) 6-10
  { x: 30, y: 15, color: '#008737' }, // 6
  { x: 30, y: 55, color: '#008737' }, // 7
  { x: 30, y: 75, color: '#008737' }, // 8
  { x: 45, y: 75, color: '#008737' }, // 9
  { x: 60, y: 75, color: '#008737' }, // 10

  // Communication (Violet) 11-14
  { x: 75, y: 15, color: '#D7A5F2' }, // 11
  { x: 75, y: 55, color: '#D7A5F2' }, // 12
  { x: 75, y: 75, color: '#D7A5F2' }, // 13
  { x: 75, y: 90, color: '#D7A5F2' }, // 14
  
  // Artifacts (Lime) 15-19
  { x: 60, y: 55, color: '#A8D659' }, // 15
  { x: 45, y: 55, color: '#A8D659' }, // 16
  { x: 15, y: 55, color: '#A8D659' }, // 17
  { x: 15, y: 75, color: '#A8D659' }, // 18
  { x: 15, y: 90, color: '#A8D659' }, // 19
];

export function Board() {
  const { 
    destination, nodes, completedNodesCount, unlockedPhases, setUnlockedPhases,
    squad, pawnPositions, turnIndex, diceValue, rollDice, activeExplorer,
    isRiding, targetNode, validDestinations, travelToNode, passportData
  } = useWorkshop();
  
  const [activeNode, setActiveNode] = useState<NodeData | null>(null);
  const [showPassportModal, setShowPassportModal] = useState(false);
  const [showPostPassportModal, setShowPostPassportModal] = useState(false);
  const [explorationMode, setExplorationMode] = useState<'dice' | 'free'>('dice');
  const [showTutorial, setShowTutorial] = useState(true);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [hasPromptedPassport, setHasPromptedPassport] = useState(false);
  const [showPassportPrompt, setShowPassportPrompt] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (completedNodesCount === 4 && !hasPromptedPassport && !activeNode) {
      setTimeout(() => {
        setHasPromptedPassport(true);
        setShowPassportPrompt(true);
      }, 500);
    }
  }, [completedNodesCount, hasPromptedPassport, activeNode]);

  useEffect(() => {
    if (squad.length === 0) {
      navigate('/app');
    }
  }, [squad, navigate]);

  // Automatically open modal when ride finishes
  useEffect(() => {
    if (!isRiding && targetNode) {
      setActiveNode(targetNode);
    }
  }, [isRiding, targetNode]);

  const isPassportReady = completedNodesCount >= 4;
  const completedNodesList = nodes.filter(n => n.completed);

  // Group pawns by their current position
  const pawnsByPosition = squad.reduce((acc, explorer) => {
    const pos = pawnPositions[explorer.id] !== undefined ? pawnPositions[explorer.id] : -1;
    if (!acc[pos]) acc[pos] = [];
    acc[pos].push(explorer);
    return acc;
  }, {} as Record<number, Explorer[]>);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Quests': return '#CD4895';
      case 'Insights': return '#008737';
      case 'Communication': return '#D7A5F2';
      case 'Artifacts': return '#A8D659';
      default: return '#222222';
    }
  };

  return (
    <div className="h-screen bg-[#F7F7F7] font-['Inter'] relative overflow-hidden selection:bg-[#008737]/20 selection:text-[#008737] flex flex-col">
      
      {/* Train Animation Overlay */}
      <AnimatePresence>
        {isRiding && targetNode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
          >
            <div className="absolute inset-0 overflow-hidden opacity-30">
              <motion.div 
                className="w-full h-full bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] bg-[length:200%_100%]"
                animate={{ backgroundPosition: ["100% 0", "-100% 0"] }}
                transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
            
            <motion.div
              initial={{ scale: 0.9, x: -100 }}
              animate={{ scale: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="text-center z-10"
            >
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-8 text-black">
                <Train className="w-16 h-16" />
              </div>
              <h2 className="text-3xl font-light tracking-wider mb-2">Next Station...</h2>
              <p className="text-xl font-bold text-[#008737] bg-white px-6 py-2 rounded-full inline-block">{targetNode.title.replace(/^\d+\./, '')}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Header */}
      <nav className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-[#EBEBEB] z-40 px-6 py-4 flex-shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5 text-[#008737]" />
            <div>
              <span className="font-bold text-sm tracking-wider uppercase text-[#222222]">Metro Map</span>
              {destination && <span className="ml-2 text-sm text-[#717171]">({destination})</span>}
            </div>
          </div>

          <div className="flex items-center space-x-6 hidden md:flex">
            <div className={`flex items-center space-x-2 ${unlockedPhases >= 1 ? 'text-[#222222]' : 'text-[#B0B0B0]'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${unlockedPhases > 1 ? 'bg-[#222222] text-white' : 'bg-[#EBEBEB]'}`}>1</div>
              <span className="text-sm font-medium">Exploration</span>
            </div>
            <div className="w-8 h-[2px] bg-[#EBEBEB]"></div>
            <div className={`flex items-center space-x-2 ${unlockedPhases >= 2 ? 'text-[#222222]' : 'text-[#B0B0B0]'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${unlockedPhases > 2 ? 'bg-[#222222] text-white' : 'bg-[#EBEBEB]'}`}>2</div>
              <span className="text-sm font-medium">Cultural Persona</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Board Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Game Controls & Completed */}
        <div className="w-80 bg-white border-r border-[#EBEBEB] flex flex-col h-full overflow-hidden">
          <div className="p-6 pb-2 flex-shrink-0">
            {activeExplorer && (
              <div className="mb-6 p-6 rounded-2xl border border-[#EBEBEB] bg-[#F7F7F7] shadow-sm">
                <p className="text-xs font-bold text-[#717171] uppercase tracking-wider mb-4">Current Passenger</p>
                <div className="flex items-center space-x-4 mb-6">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner flex-shrink-0"
                    style={{ backgroundColor: activeExplorer.color }}
                  >
                    {activeExplorer.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#222222] text-lg leading-tight truncate">{activeExplorer.name}</p>
                    <p className="text-sm text-[#717171] mt-1">{activeExplorer.role}</p>
                  </div>
                </div>
                
                <div className="flex bg-white rounded-lg p-1 border border-[#EBEBEB] mb-4">
                  <button
                    onClick={() => setExplorationMode('dice')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${explorationMode === 'dice' ? 'bg-[#222222] text-white' : 'text-[#717171] hover:bg-[#F7F7F7]'}`}
                  >
                    Dice
                  </button>
                  <button
                    onClick={() => setExplorationMode('free')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${explorationMode === 'free' ? 'bg-[#222222] text-white' : 'text-[#717171] hover:bg-[#F7F7F7]'}`}
                  >
                    Free
                  </button>
                </div>
                
                {explorationMode === 'dice' ? (
                  <button
                    onClick={rollDice}
                    disabled={isRiding || validDestinations.length > 0}
                    className="w-full py-4 bg-[#222222] text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    <Ticket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Roll dice
                  </button>
                ) : (
                  <div className="w-full py-4 bg-[#EBEBEB] text-[#717171] rounded-xl font-medium flex items-center justify-center text-sm text-center px-4">
                    Click any station on the map to explore.
                  </div>
                )}
              </div>
            )}
            <h3 className="text-xs font-bold text-[#717171] uppercase tracking-wider mb-2">Visited Stations ({completedNodesCount})</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto px-6 pb-6">
            <div className="space-y-3">
              {completedNodesList.map(node => {
                return (
                  <div 
                    key={`comp-${node.id}`} 
                    onClick={() => setActiveNode(node)}
                    className="flex items-center space-x-3 p-3 rounded-xl border border-[#EBEBEB] bg-white shadow-sm cursor-pointer hover:border-[#008737] transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: getCategoryColor(node.category) + '20' }}>
                      <CheckCircle2 className="w-4 h-4" style={{ color: getCategoryColor(node.category) }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#222222] truncate">{node.title.replace(/^\d+\./, '')}</p>
                      <p className="text-xs text-[#717171] truncate">{node.category}</p>
                    </div>
                  </div>
                )
              })}
              {completedNodesCount === 0 && (
                <div className="text-center mt-6 p-6 border-2 border-dashed border-[#EBEBEB] rounded-2xl">
                  <Train className="w-8 h-8 text-[#B0B0B0] mx-auto mb-2" />
                  <p className="text-sm text-[#B0B0B0]">Awaiting departure...</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Metro Map Canvas */}
        <div className="flex-1 relative bg-[#F7F7F7] overflow-auto">
          <div className="absolute inset-0 p-12 min-w-[1000px] min-h-[800px] flex items-center justify-center">
            <div className="relative w-full max-w-5xl h-full mx-auto">
              
              {/* Draw Path (Metro Lines) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                {/* Pink Line */}
                <line x1="5%" y1="35%" x2="95%" y2="35%" stroke="#CD4895" strokeWidth="12" strokeLinecap="round" />
                <text x="10%" y="33%" fill="#222222" fontSize="14" fontWeight="bold" className="uppercase tracking-wider">Quests Line</text>
                
                {/* Green Line */}
                <line x1="30%" y1="10%" x2="30%" y2="75%" stroke="#008737" strokeWidth="12" strokeLinecap="round" />
                <line x1="30%" y1="75%" x2="65%" y2="75%" stroke="#008737" strokeWidth="12" strokeLinecap="round" />
                <circle cx="30%" cy="75%" r="6" fill="#008737" />
                <text x="32%" y="12%" fill="#222222" fontSize="14" fontWeight="bold" className="uppercase tracking-wider">Insights Line</text>

                {/* Violet Line */}
                <line x1="75%" y1="10%" x2="75%" y2="95%" stroke="#D7A5F2" strokeWidth="12" strokeLinecap="round" />
                <text x="77%" y="12%" fill="#222222" fontSize="14" fontWeight="bold" className="uppercase tracking-wider">Communication Line</text>
                
                {/* Lime Line */}
                <line x1="85%" y1="55%" x2="15%" y2="55%" stroke="#A8D659" strokeWidth="12" strokeLinecap="round" />
                <line x1="15%" y1="55%" x2="15%" y2="95%" stroke="#A8D659" strokeWidth="12" strokeLinecap="round" />
                <circle cx="15%" cy="55%" r="6" fill="#A8D659" />
                <text x="20%" y="91%" fill="#222222" fontSize="14" fontWeight="bold" className="uppercase tracking-wider" textAnchor="start">Artifacts Line</text>

                {/* Transfer Connections */}
                <line x1="90%" y1="35%" x2="30%" y2="15%" stroke="#B0B0B0" strokeWidth="4" strokeDasharray="8 8" />
                <line x1="60%" y1="75%" x2="75%" y2="15%" stroke="#B0B0B0" strokeWidth="4" strokeDasharray="8 8" />
                <line x1="75%" y1="90%" x2="60%" y2="55%" stroke="#B0B0B0" strokeWidth="4" strokeDasharray="8 8" />
                
                {/* Start Connections */}
                <line x1="5%" y1="35%" x2="15%" y2="35%" stroke="#B0B0B0" strokeWidth="4" strokeDasharray="8 8" />
                <line x1="5%" y1="35%" x2="30%" y2="15%" stroke="#B0B0B0" strokeWidth="4" strokeDasharray="8 8" />
                <line x1="5%" y1="35%" x2="75%" y2="15%" stroke="#B0B0B0" strokeWidth="4" strokeDasharray="8 8" />
                <line x1="5%" y1="35%" x2="60%" y2="55%" stroke="#B0B0B0" strokeWidth="4" strokeDasharray="8 8" />
              </svg>

              {/* Start Station for Pawns */}
              <motion.div
                className="absolute z-10"
                style={{ left: `5%`, top: `35%`, transform: 'translate(-50%, -50%)' }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <div className="flex items-center space-x-2 relative">
                  <div className="w-5 h-5 rounded-full bg-black" />
                  <span className="text-sm font-bold text-black uppercase tracking-widest mt-0.5">START</span>
                  
                  <AnimatePresence>
                    {(pawnsByPosition[-1] || []).length > 0 && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-10 left-0 flex space-x-1 bg-white/90 backdrop-blur-sm p-1.5 rounded-full border border-[#EBEBEB] shadow-md z-40"
                      >
                        {(pawnsByPosition[-1] || []).map(p => (
                          <div 
                            key={`pawn-start-${p.id}`} 
                            className="w-6 h-6 rounded-full text-white flex items-center justify-center text-xs font-bold relative group shadow-sm"
                            style={{ backgroundColor: p.color }}
                          >
                            {p.name.charAt(0)}
                            <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bottom-full mb-2 bg-[#222222] text-white text-[10px] whitespace-nowrap px-2 py-1 rounded pointer-events-none z-50 shadow-md left-1/2 -translate-x-1/2 flex items-center gap-1">
                              <span className="font-bold">{p.name}</span> <span className="text-[#B0B0B0] font-normal">({p.role})</span>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {nodes.slice(0, 20).map((node, i) => {
                const pos = MAP_LAYOUT[i];
                if (!pos) return null;

                const pawnsHere = pawnsByPosition[i] || [];
                const hasPawns = pawnsHere.length > 0;
                
                const isDiceTarget = validDestinations.includes(node.id) && !isRiding && explorationMode === 'dice';
                const isClickable = isDiceTarget || explorationMode === 'free' || node.completed;
                const isCompleted = node.completed;

                return (
                  <motion.div
                    key={node.id}
                    className="absolute z-10"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%, -50%)' }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.05, type: 'spring' }}
                  >
                    <button
                      onClick={() => {
                        if (isDiceTarget) travelToNode(node.id);
                        else if (isClickable) setActiveNode(node);
                      }}
                      disabled={!isClickable}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all relative border-[6px]
                        ${isDiceTarget ? 'scale-125 cursor-pointer shadow-[0_0_20px_rgba(205,72,149,0.8)] animate-pulse bg-white' : ''}
                        ${explorationMode === 'free' && !node.completed ? 'cursor-pointer hover:scale-110 bg-white' : ''}
                        ${node.completed ? 'cursor-pointer hover:scale-110' : ''}
                        ${!isClickable ? 'opacity-90 cursor-default bg-white' : ''}
                      `}
                      style={{ 
                        borderColor: pos.color,
                        backgroundColor: node.completed ? pos.color : undefined
                      }}
                    >
                      {node.completed && (
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      )}
                      {isDiceTarget && (
                        <div className="absolute -top-10 whitespace-nowrap bg-white text-[#222222] text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-[#DDDDDD] z-50">
                          Loading station...
                        </div>
                      )}
                      {/* Pawn Dots around the station */}
                      <AnimatePresence>
                        {hasPawns && (
                          <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-6 left-1/2 -translate-x-1/2 flex space-x-1 bg-white/90 backdrop-blur-sm p-1 rounded-full border border-[#EBEBEB] shadow-sm z-40"
                          >
                            {pawnsHere.map(p => (
                              <div 
                                key={`pawn-${p.id}`} 
                                className="w-5 h-5 rounded-full text-white flex items-center justify-center text-[10px] font-bold relative group"
                                style={{ backgroundColor: p.color }}
                              >
                                {p.name.charAt(0)}
                                <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bottom-full mb-2 bg-[#222222] text-white text-[10px] whitespace-nowrap px-2 py-1 rounded pointer-events-none z-50 shadow-md left-1/2 -translate-x-1/2 flex items-center gap-1">
                                  <span className="font-bold">{p.name}</span> <span className="text-[#B0B0B0] font-normal">({p.role})</span>
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                    
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-center pointer-events-none">
                      <span className="text-xs font-semibold text-[#222222] bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-[#EBEBEB]">{node.title.replace(/^\d+\./, '')}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* FAB for Persona */}
      <AnimatePresence>
        {isPassportReady && !passportData && !isRiding && !showPassportModal && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-12 right-12 z-40 flex gap-4"
          >
            {unlockedPhases >= 2 && (
              <button
                onClick={() => navigate('/app/conclusion')}
                className="bg-[#008737] text-white px-8 py-4 rounded-full font-semibold shadow-[0_8px_20px_rgba(0,135,55,0.3)] hover:scale-105 transition-transform flex items-center gap-3"
              >
                Finish Expedition
              </button>
            )}
            <button
              onClick={() => {
                setUnlockedPhases(2);
                setShowPassportModal(true);
              }}
              className="bg-[#222222] text-white px-8 py-4 rounded-full font-semibold shadow-[0_8px_20px_rgba(34,34,34,0.3)] hover:scale-105 transition-transform flex items-center gap-3"
            >
              <Ticket className="w-5 h-5" />
              Apply for passport
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {unlockedPhases >= 2 && passportData && !showPassportModal && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="fixed bottom-12 right-12 z-40"
          >
            <button
              onClick={() => navigate('/app/conclusion')}
              className="bg-[#008737] text-white px-8 py-4 rounded-full font-semibold shadow-[0_8px_20px_rgba(0,135,55,0.3)] hover:scale-105 transition-transform flex items-center gap-3"
            >
              Finish Expedition
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <AnimatePresence>
        {activeNode && activeExplorer && (
          <FieldJournalModal
            node={activeNode}
            explorer={activeExplorer}
            onClose={() => setActiveNode(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPassportModal && (
          <PassportModal onClose={(issued?: boolean) => {
            setShowPassportModal(false);
            if (issued) {
              setShowPostPassportModal(true);
            }
          }} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPostPassportModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-[#222222] mb-3">Cultural Passport Issued!</h3>
              <p className="text-[#717171] mb-8 leading-relaxed">
                You can now explore other stations to uncover more insights, or wrap up your expedition.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => navigate('/app/conclusion')}
                  className="w-full bg-[#008737] text-white py-3 rounded-full font-semibold hover:bg-[#00a343] transition-colors shadow-md"
                >
                  Finish Expedition
                </button>
                <button
                  onClick={() => setShowPostPassportModal(false)}
                  className="w-full bg-[#F7F7F7] text-[#222222] py-3 rounded-full font-semibold hover:bg-[#EBEBEB] transition-colors border border-[#DDDDDD]"
                >
                  Explore other insights
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showPassportPrompt && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[24px] p-8 max-w-md w-full text-center shadow-2xl"
            >
              <Ticket className="w-16 h-16 text-[#008737] mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-[#222222] mb-3">Expedition Milestone</h3>
              <p className="text-[#717171] mb-8 leading-relaxed">
                You've completed 4 stations! You are now eligible to create your Cultural Passport. Would you like to do this now?
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setShowPassportPrompt(false);
                    setUnlockedPhases(2);
                    setShowPassportModal(true);
                  }}
                  className="w-full bg-[#222222] text-white py-3 rounded-full font-semibold hover:bg-black transition-colors shadow-md"
                >
                  Yes, issue my passport
                </button>
                <button
                  onClick={() => setShowPassportPrompt(false)}
                  className="w-full bg-[#F7F7F7] text-[#222222] py-3 rounded-full font-semibold hover:bg-[#EBEBEB] transition-colors border border-[#DDDDDD]"
                >
                  Later, continue exploring
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTutorial && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[24px] p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
            >
              <button
                onClick={() => setShowTutorial(false)}
                className="absolute top-4 right-4 text-[#717171] hover:text-[#222222]"
              >
                Skip
              </button>
              
              <div className="mb-6">
                <div className="flex justify-between mb-8">
                  {[0, 1, 2].map(step => (
                    <div key={step} className={`h-1 flex-1 mx-1 rounded-full ${tutorialStep >= step ? 'bg-[#008737]' : 'bg-[#EBEBEB]'}`} />
                  ))}
                </div>
                
                {tutorialStep === 0 && (
                  <div className="text-center">
                    <Compass className="w-16 h-16 text-[#222222] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-4">Welcome to the Map</h3>
                    <p className="text-[#717171]">You are now exploring the cultural landscape of <strong>{destination}</strong>. Roll the dice to travel to stations randomly, or select 'Free' exploration to navigate the map on your own terms.</p>
                  </div>
                )}
                
                {tutorialStep === 1 && (
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-center">Metro Lines</h3>
                    <p className="text-[#717171] text-center mb-6">Each line focuses on a specific aspect of culture:</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-full bg-[#CD4895]" /><span className="font-medium">Quests</span> - Deep dives into user experiences</div>
                      <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-full bg-[#008737]" /><span className="font-medium">Insights</span> - Uncovering hidden cultural details</div>
                      <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-full bg-[#D7A5F2]" /><span className="font-medium">Communication</span> - How users interact</div>
                      <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-full bg-[#A8D659]" /><span className="font-medium">Artifacts</span> - Tangible cultural elements</div>
                    </div>
                  </div>
                )}
                
                {tutorialStep === 2 && (
                  <div className="text-center">
                    <Ticket className="w-16 h-16 text-[#222222] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-4">Your Goal</h3>
                    <p className="text-[#717171]">Complete at least <strong>4 stations</strong> to unlock your Cultural Passport. This passport will help you map the cultural persona based on your findings.</p>
                  </div>
                )}
              </div>
              
              <div className="flex justify-end gap-3 mt-8">
                {tutorialStep > 0 && (
                  <button onClick={() => setTutorialStep(s => s - 1)} className="px-6 py-2 rounded-full font-medium text-[#717171] hover:bg-[#F7F7F7]">Back</button>
                )}
                {tutorialStep < 2 ? (
                  <button onClick={() => setTutorialStep(s => s + 1)} className="px-6 py-2 rounded-full font-semibold bg-[#222222] text-white hover:bg-black">Next</button>
                ) : (
                  <button onClick={() => setShowTutorial(false)} className="px-6 py-2 rounded-full font-semibold bg-[#008737] text-white hover:bg-[#00a343]">Start Exploring</button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
