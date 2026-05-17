import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Role = 'Photographer' | 'Backpacker with map' | 'Traveler with compass' | 'Local guide';

export interface Explorer {
  id: string;
  name: string;
  role: Role;
  color: string;
}

export interface NodeData {
  id: string;
  title: string;
  category: string;
  background: string;
  task: string;
  designReflection: string;
  completed: boolean;
}

export interface PassportData {
  surprisingThing: string;
  visualMotifs: string;
  trustworthyProduct: string;
  designSensibility: string;
  actionableInsight: string;
  hierarchy: number;
  identification: number;
  time: number;
  aim: number;
  gender: number;
  space: number;
  attitude: number;
  expression: number;
  truth: number;
  unknownYet: number;
}

const RAW_NODES = [
  {
    title: '1.University',
    category: 'Quests',
    background: 'University websites are a great example of sites that can be found in many countries and therefore offer designers an excellent opportunity to explore cultural differences. For example, Ersti\'s scientific research has shown that, in comparison with Oxford (UK), the French Sorbonne (France) emphasises institutional features and goals over individual student expectations.',
    task: 'Analyse two university websites from different cultures. Consider the nature of these sites and who dominates the photos: students or professors and university authorities? Pay attention to the micro-copies, photos and site layout. Relate these findings to universities you are familiar with from your own culture.',
    designReflection: 'If you had to redesign the landing page of one of these websites to fit your culture, what changes would you make?'
  },
  {
    title: '2.Government',
    category: 'Quests',
    background: 'Government websites exist in many countries and offer the opportunity to compare their designs, much like University ones, which researchers have often studied in terms of cross-cultural differences. For example, Aladwani researched the views of Kuwaiti and British citizens on e-government websites and found that, for the British, intangible elements such as colours and fonts were more important, whereas the Kuwaitis placed greater value on technical performance.',
    task: 'Analyse two government websites from different countries. Are the sites user/citizen-friendly, or do they have a more bureaucratic tone? Analyse the information architecture to determine whether it reflects the practical concerns of residents or rigidly imposed structures.',
    designReflection: 'Suggest a change to an area of the website (e.g. part of the information architecture, a headline, forms or an error message) to increase or decrease the level of visibility of hierarchy in the government website design.'
  },
  {
    title: '3.Forms',
    category: 'Quests',
    background: 'Forms are a key part of UX design, so a poorly designed one can be a major headache for users. In the German-speaking DACH countries, cultural models often highlight a high degree of uncertainty avoidance, which may influence the accuracy of the information provided. Consequently, forms may include fields asking for an academic title.',
    task: 'Find forms from three different cultures within the same sector, such as banking, government websites, or local e-commerce sites. What differences do you notice? Are there any fields on the forms that you don\'t recognise? Do they ask for honorifics, your mother’s maiden name or your registered address, for example?',
    designReflection: 'Which of these fields do you think would be most difficult for users from your culture to fill in on a form?'
  },
  {
    title: '4.Trust',
    category: 'Quests',
    background: 'There are various ways in which websites can demonstrate trust in their brand. For example, I researched the Volvo website and found that the German version featured significantly more certificates and quality endorsements than the Swedish version.',
    task: 'Explore two local e-commerce sites from different cultures. What signs of trust can you identify on these sites? Rank them in order from what you consider to be the most important sign of trust to the least important on these sites.',
    designReflection: 'If you were designing a site for a culture with a high level of uncertainty avoidance, how would you design it to inspire trust?'
  },
  {
    title: '5.Dreams',
    category: 'Quests',
    background: 'Some websites offer products that people may see as embodying their dreams or lifestyle. Car websites are a good example of this, as they often sell a certain vision of life alongside. While researching car brands, I noticed for example that Audi\'s advertising focused on fast motorways, bright colours and German cities. In contrast, the Swedish version highlighted nature, muted colours, and the great outdoors.',
    task: 'Explore three car websites from the same brand, but from different cultures. Compare the designs and discuss the dreams and lifestyles they are selling. If you cannot find a brand that exhibits these differences, look for differences in different brands.',
    designReflection: 'If you were designing a car website for a brand from a chosen country intended for your culture, which brand values would you highlight in the design and what lifestyle and dreams would you be presenting to users from your culture?'
  },
  {
    title: '6.Career',
    category: 'Quests',
    background: 'What we value in our workplaces can vary across generations or between industries. In this exercise, we will try to look at this from an intercultural perspective.',
    task: 'Find three different job listing websites; try to include local sites from the culture for which you will be searching for results. What differences do you notice? Are there categories in the filters or highlighted information for the displayed roles that are not as prominent on websites from your own country?',
    designReflection: 'If you were to redesign one of these sites for the market in your country, what would you change?'
  },
  {
    title: '7.Luck',
    category: 'Insights',
    background: 'The concept of luck is represented differently around the world depending on the cultural context. In China, for instance, it is symbolised by the colour red. This tradition has spread to the business world, where red does not signify a fall in the stock market values, but an increase.',
    task: 'Start exploring the significance of colours in your own culture. What differences do you notice compared to other cultures?',
    designReflection: 'If you were to redesign your product, would you need to reconsider many of the colour choices?'
  },
  {
    title: '8.Mirror',
    category: 'Insights',
    background: 'Arabic and Hebrew are characterised by the fact that they are read from right to left (RTL). This, naturally, has consequences for the design.',
    task: 'Using your product or an app of your choice, redesign one of the pages by mirroring the elements. You can find a detailed guide about RTL on the Apple website, amongst other places.',
    designReflection: 'If you had to redesign your product or app today, what would be the biggest challenge?'
  },
  {
    title: '9.Icons',
    category: 'Insights',
    background: 'Some icons appear so frequently in an interface that it’s easy to forget their meaning isn’t universally understood by everyone. For example, when Amazon launched its interface in India in 2018, it didn’t realise that users who saw the magnifying glass icon thought it was a ping-pong paddle rather than a search tool.',
    task: 'Select three icons from your interface that serve as key reference points for users. Check whether you can find any case studies or other indicators that might suggest the icons’ meanings are not universally understood by the users you are designing for.',
    designReflection: 'If you were to launch your app in a different cultural context today, what research would you carry out to verify the universality of the meanings of the icons used in the design?'
  },
  {
    title: '10.Numbers',
    category: 'Insights',
    background: 'Does the date 05.01.2026 refer to 1st of May or 5th of January? Depending on the culture for which we are designing, date formats may vary. Added to this is the issue of full stops and commas, which can also differ in the notation of numbers and dates.',
    task: 'Choose two different cultures and check how dates and numbers are most commonly written in each.',
    designReflection: 'If you were to redesign the format of dates and numbers today in your product, how many components in your design system would be affected by this change?'
  },
  {
    title: '11.Time',
    category: 'Insights',
    background: 'Is being late in Spain the same as being late in Switzerland? Depending on the culture, people may have different attitudes towards time. The researcher Hall, for example, distinguished between monochronic and polychronic cultures. The former views time as more rigid, which can manifest itself in punctuality as a sign of respect. Polychronic cultures, on the other hand, may have a more relaxed attitude towards it.',
    task: 'Analyse your own or a selected product in terms of the sense of time in the interface. How would you identify the language of time currently used in the interface?',
    designReflection: 'How would you adapt the interface of an e-commerce order management system to better suit a monochronic or polychronic culture? What approach would you take to communicating delivery times?'
  },
  {
    title: '12.Silent Participant',
    category: 'Communication',
    background: 'Depending on the culture of the person we are interacting with, we may have different approaches to starting a conversation, interrupting it, or waiting for our turn. Erin Meyer discusses this dilemma in her book Cultural Map, noting that she encountered this phenomenon during business meetings with people for example from Chinese culture.',
    task: 'How can you change your approach within a creative team, or during user research, to give more space for cultures that are waiting for a clear signal from you to speak?',
    designReflection: 'Would you change any of the questions in one of your product surveys if you were to redesign it for a culture that approaches speaking up differently?'
  },
  {
    title: '13.Feedback Sandwich',
    category: 'Communication',
    background: 'The way we give feedback can vary from culture to culture. Erin Meyer suggests a particular way of giving feedback in her cultural model. She also gives examples of different methods, including those used in the USA and France. In the USA, feedback is usually given using the feedback sandwich method, whereas in France it tends to be more direct.',
    task: 'If you wanted to give feedback on design critique to someone from a different cultural background, how would you adapt the way you deliver that feedback after finding out where their culture is on the feedback scale?',
    designReflection: 'Would this information influence the way you collect data and feedback about your product if you wanted to gather feedback from different countries?'
  },
  {
    title: '14.Lost in Translation',
    category: 'Communication',
    background: 'As a non-native speaker translating texts, it’s easy to include idioms or metaphors in our work that don\'t translate as well as we’d hoped.',
    task: 'Discover a term, for instance in the technology and IT industry, that at first had a different meaning.',
    designReflection: 'Are there any phrases in your product that would be difficult to translate into another language without losing context and underlying meaning?'
  },
  {
    title: '15.UX writing',
    category: 'Communication',
    background: 'The researcher Hall once distinguished between low-context and high-context cultures. The former are characterised by a more direct approach to communication, while the latter rely on implicit communication.',
    task: 'Find two local websites from different cultural backgrounds and consider whether the UX writing on these sites reflects their low/high-context status, as defined by Hall.',
    designReflection: 'If your product was entering a new market, what new headlines and copy in the hero section would you create for that culture?'
  },
  {
    title: '16.Currency',
    category: 'Artifacts',
    background: 'Polish kings in Poland, or maritime motifs in Norway? What our banknotes depict offers a glimpse into our societies and values. Interestingly, in Sweden we find that there is equal representation of women and men on banknotes, and these are people who have made a significant contribution to culture or to the 20th century. That is why we find Astrid Lindgren, who is known for writing about Pippi Longstocking, on one of the banknotes.',
    task: 'Take a look at the banknotes and coins of the country for which you are designing. What do they depict? Have they always shown these, or has this changed? How do they compare to the banknotes used in your own country?',
    designReflection: 'What insights do you have regarding this culture? What values might be important to this culture, and how could these be reflected in the interface?'
  },
  {
    title: '17.Sport',
    category: 'Artifacts',
    background: 'Sport can be observed across cultures at many competitions, particularly at the Olympics, where sport between nations is showcased.',
    task: 'Does the country you are designing for have any national sports? Is this a widespread phenomenon that influences the leisure activities of people from that culture?',
    designReflection: 'How will these insights help you to gain a better understanding of the culture for which you are designing?'
  },
  {
    title: '18.Holidays',
    category: 'Artifacts',
    background: 'The way we spend our free time can vary from culture to culture. However, the country we live in often determines which bank holidays we have. One example of this is New Year\'s Day, which is celebrated on different dates in different countries. For instance, China celebrates the Lunar New Year, while Iran celebrates Nowruz.',
    task: 'Does the culture you’re designing for have different public holiday customs? Is the number of public holidays the same as in your own country? Are there periods when hardly anybody is working?',
    designReflection: 'Do these findings affect the way you will plan your product activities in the calendar?'
  },
  {
    title: '19.Sustainability',
    category: 'Artifacts',
    background: 'Depending on your culture’s approach to sustainability, you may find that certain information is particularly important to your target audience when it comes to sustainability-related highlights.',
    task: 'Explore local clothing websites from two different countries. How do the brands communicate with users regarding information on the production process and the sustainability of materials?',
    designReflection: 'Do the findings from this exercise mean you would need to rethink the placement of such information in your product?'
  },
  {
    title: '20.Past, Present, Future',
    category: 'Artifacts',
    background: 'The earliest car designs resembled horse-less carriages more than the vehicles we know today. This is what Boeijen & Zijlstra write in their book Culture-Sensitive Design. The authors propose the Past, Present, Future Timeline method, which I would also like to outline here. Designers are often future-oriented as authors underline, but a better understanding of history would also be beneficial in order to design the future more effectively.',
    task: 'Find an element that you would like to explore further on the past–present–future timeline. This could be a car, a general approach to transport or any other issue that is particularly relevant to your product.',
    designReflection: 'Describe the most interesting design insights that will influence your product’s design.'
  }
];

const initialNodes: NodeData[] = RAW_NODES.map((node, i) => ({
  id: `n${i+1}`,
  title: node.title,
  category: node.category,
  background: node.background,
  task: node.task,
  designReflection: node.designReflection,
  completed: false
}));

interface WorkshopContextType {
  destination: string;
  setDestination: (dest: string) => void;
  squad: Explorer[];
  setSquad: React.Dispatch<React.SetStateAction<Explorer[]>>;
  nodes: NodeData[];
  setNodes: React.Dispatch<React.SetStateAction<NodeData[]>>;
  passportData: PassportData | null;
  setPassportData: React.Dispatch<React.SetStateAction<PassportData | null>>;
  unlockedPhases: number;
  setUnlockedPhases: React.Dispatch<React.SetStateAction<number>>;
  
  // Board Mechanics
  completeNode: (id: string) => void;
  completedNodesCount: number;
  pawnPositions: Record<string, number>;
  setPawnPositions: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  turnIndex: number;
  setTurnIndex: React.Dispatch<React.SetStateAction<number>>;
  diceValue: number | null;
  rollDice: () => void;
  travelToNode: (nodeId: string) => void;
  validDestinations: string[];
  targetNode: NodeData | null;
  activeExplorer: Explorer | null;
  isRiding: boolean;
  setIsRiding: React.Dispatch<React.SetStateAction<boolean>>;
  resetWorkshop: () => void;
}

const METRO_EDGES = [
  // Start connects to the beginning of each line
  [-1,0], [-1,6], [-1,11], [-1,15],
  // Pink
  [0,1], [1,2], [2,3], [3,4], [4,5],
  // Green
  [6,1], [1,7], [7,8], [8,9], [9,10],
  // Violet
  [11,4], [4,12], [12,13], [13,14],
  // Lime
  [15,16], [16,7], [7,17], [17,18], [18,19],
  // Transfers
  [5,6], [10,11], [14,15]
];

const getNeighbors = (nodeId: number) => {
  return METRO_EDGES.filter(e => e.includes(nodeId)).map(e => e[0] === nodeId ? e[1] : e[0]);
};

const getValidDestinations = (startPos: number, steps: number, completedNodes: Set<string>): string[] => {
  const queue = [{ pos: startPos, path: [startPos] }];
  const validEnds = new Set<number>();
  
  while(queue.length > 0) {
    const { pos, path } = queue.shift()!;
    if (path.length - 1 === steps) {
      if (!completedNodes.has(`n${pos + 1}`)) {
        validEnds.add(pos);
      }
      continue;
    }
    
    const neighbors = getNeighbors(pos);
    for (const next of neighbors) {
      if (!path.includes(next)) {
        queue.push({ pos: next, path: [...path, next] });
      }
    }
  }
  
  return Array.from(validEnds).map(id => `n${id + 1}`);
};

const WorkshopContext = createContext<WorkshopContextType | undefined>(undefined);

export const WorkshopProvider = ({ children }: { children: ReactNode }) => {
  const [destination, setDestination] = useState('');
  const [squad, setSquad] = useState<Explorer[]>([]);
  const [nodes, setNodes] = useState<NodeData[]>(initialNodes);
  const [passportData, setPassportData] = useState<PassportData | null>(null);
  const [unlockedPhases, setUnlockedPhases] = useState(1);

  const [pawnPositions, setPawnPositions] = useState<Record<string, number>>({});
  const [turnIndex, setTurnIndex] = useState(0);
  const [diceValue, setDiceValue] = useState<number | null>(null);
  const [isRiding, setIsRiding] = useState(false);
  const [targetNode, setTargetNode] = useState<NodeData | null>(null);
  const [validDestinations, setValidDestinations] = useState<string[]>([]);

  const activeExplorer = squad.length > 0 ? squad[turnIndex % squad.length] : null;

  const rollDice = () => {
    if (!activeExplorer || isRiding || validDestinations.length > 0) return;
    
    const currentPos = pawnPositions[activeExplorer.id] !== undefined ? pawnPositions[activeExplorer.id] : -1;
    const completedSet = new Set(nodes.filter(n => n.completed).map(n => n.id));
    
    let val = 0;
    let destinations: string[] = [];
    
    let attempts = 0;
    while (attempts < 50) {
      val = Math.floor(Math.random() * 6) + 1;
      let possibleDests = getValidDestinations(currentPos, val, completedSet);
      
      // Exclude stations occupied by other players to avoid repetitions
      const occupied = Object.values(pawnPositions);
      destinations = possibleDests.filter(d => {
         const id = parseInt(d.replace('n', '')) - 1;
         return !occupied.includes(id);
      });
      
      if (destinations.length > 0) {
        break;
      }
      attempts++;
    }

    // Fallback if stuck: just pick any uncompleted and unoccupied node
    if (destinations.length === 0) {
      const occupied = Object.values(pawnPositions);
      const available = nodes.filter(n => !n.completed && !occupied.includes(parseInt(n.id.replace('n', '')) - 1));
      if (available.length > 0) {
        val = 1;
        destinations = [available[Math.floor(Math.random() * available.length)].id];
      }
    }

    // Auto-select destination if multiple, without waiting for user choice
    if (destinations.length > 0) {
      const randomDest = destinations[Math.floor(Math.random() * destinations.length)];
      setDiceValue(val);
      setValidDestinations([randomDest]);
      setTimeout(() => travelToNode(randomDest), 2000);
    } else {
      setDiceValue(val);
      setValidDestinations([]);
    }
  };
  
  const travelToNode = (nodeId: string) => {
    if (!activeExplorer || isRiding) return;
    
    const targetIdx = parseInt(nodeId.replace('n', '')) - 1;
    const target = nodes.find(n => n.id === nodeId) || nodes[0];
    
    setIsRiding(true);
    setTargetNode(target);
    setValidDestinations([]);
    
    setTimeout(() => {
      setPawnPositions(prev => ({ ...prev, [activeExplorer.id]: targetIdx }));
      setIsRiding(false);
    }, 2500);
  };

  const completeNode = (id: string) => {
    setNodes(prev => prev.map(n => n.id === id ? { ...n, completed: true } : n));
    setTurnIndex(prev => prev + 1);
    setDiceValue(null);
    setTargetNode(null);
  };

  const resetWorkshop = () => {
    setDestination('');
    setSquad([]);
    setNodes(initialNodes);
    setPassportData(null);
    setUnlockedPhases(1);
    setPawnPositions({});
    setTurnIndex(0);
    setDiceValue(null);
    setIsRiding(false);
    setValidDestinations([]);
  };

  const completedNodesCount = nodes.filter(n => n.completed).length;

  return (
    <WorkshopContext.Provider value={{
      destination, setDestination,
      squad, setSquad,
      nodes, setNodes,
      passportData, setPassportData,
      unlockedPhases, setUnlockedPhases,
      completeNode, completedNodesCount,
      pawnPositions, setPawnPositions,
      turnIndex, setTurnIndex,
      diceValue, rollDice,
      travelToNode, validDestinations,
      activeExplorer,
      isRiding, setIsRiding,
      targetNode,
      resetWorkshop
    }}>
      {children}
    </WorkshopContext.Provider>
  );
};

export const useWorkshop = () => {
  const context = useContext(WorkshopContext);
  if (!context) throw new Error('useWorkshop must be used within WorkshopProvider');
  return context;
};
