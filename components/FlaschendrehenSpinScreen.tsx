import React, { useState, useEffect, useRef, useMemo } from 'react';
import { CustomTruthOrDareSet } from '../types';
import { useNotification } from './Notification';

interface FlaschendrehenSpinScreenProps {
  players: string[];
  taskData: CustomTruthOrDareSet[];
  onEndGame: () => void;
}

const BottleIcon: React.FC = () => (
    // Der neue Pfad hat ein natives Seitenverhältnis von ca. 3:10. Wir passen die viewBox an
    // das Anzeige-Seitenverhältnis von 60:180 (also 1:3 oder 3.33:10) an, um Verzerrungen zu vermeiden.
    <svg width="60" height="180" viewBox="1.83 0 3.34 10" className="drop-shadow-lg">
        <defs>
            <linearGradient id="bottleGlass" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#facc15" /> {/* yellow-400 */}
                <stop offset="50%" stopColor="#f97316" /> {/* orange-500 */}
                <stop offset="100%" stopColor="#ea580c" /> {/* orange-600 */}
            </linearGradient>
            <filter id="bottleGlow">
                <feGaussianBlur in="SourceGraphic" stdDeviation="0.1" result="blur" />
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="glow" />
                <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
        
        <g filter="url(#bottleGlow)">
            <path
                // Vom Benutzer bereitgestellter Pfad, mit V8Z geschlossen, um eine vollständige Form zu bilden.
                d="M2 8c0 1 0 2 1 2H4c1 0 1-1 1-2V4C5 2 4 3 4 1V0C4 -0.3 3 -0.3 3 0V1C3 3 2 2 2 4V8Z"
                fill="url(#bottleGlass)"
            />
        </g>
    </svg>
);


const FlaschendrehenSpinScreen: React.FC<FlaschendrehenSpinScreenProps> = ({ players, taskData, onEndGame }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [taskType, setTaskType] = useState<'Wahrheit' | 'Pflicht' | null>(null);
  const [task, setTask] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [usedTruths, setUsedTruths] = useState<string[]>([]);
  const [usedDares, setUsedDares] = useState<string[]>([]);
  const { addNotification } = useNotification();
  
  const bottleRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState({ w: 320, h: 420 });

  // Misst den freien Platz für die Bühne
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect;
      setStage({ w: Math.max(200, Math.floor(Math.min(width, 520))), h: Math.max(200, Math.floor(Math.min(height, 640))) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const allTruths = useMemo(() => taskData.flatMap(set => set.wahrheit), [taskData]);
  const allDares = useMemo(() => taskData.flatMap(set => set.pflicht), [taskData]);

  useEffect(() => {
    const bottle = bottleRef.current;
    if (!bottle) return;
    
    const handleTransitionEnd = () => {
      setIsSpinning(false);
      
      const actualRotation = rotation % 360;
      const playerAngle = 360 / players.length;
      let selectedIndex = Math.floor(((360 - actualRotation + playerAngle / 2) % 360) / playerAngle);
      selectedIndex = (players.length - selectedIndex) % players.length;

      setSelectedPlayer(players[selectedIndex]);
      setIsModalOpen(true);
    };

    bottle.addEventListener('transitionend', handleTransitionEnd);
    return () => bottle.removeEventListener('transitionend', handleTransitionEnd);
  }, [rotation, players]);
  
  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setTask(null);
    setTaskType(null);
    setSelectedPlayer(null);
    
    const randomSpins = Math.floor(Math.random() * 4) + 3; // 3 to 6 full spins
    const randomAngle = Math.random() * 360;
    setRotation(rotation + (randomSpins * 360) + randomAngle);
  };

  const handleSelectTaskType = (type: 'Wahrheit' | 'Pflicht') => {
    setTaskType(type);

    if (taskData.length === 0) {
        setTask("Keine Aufgaben gefunden. Denkt euch selbst etwas aus!");
        return;
    }

    const isTruth = type === 'Wahrheit';
    const allTasks = isTruth ? allTruths : allDares;
    const usedTasks = isTruth ? usedTruths : usedDares;
    const setUsedTasks = isTruth ? setUsedTruths : setUsedDares;

    if (allTasks.length === 0) {
        setTask(`Hoppla, in den gewählten Kategorien gibt es keine ${type}-Aufgaben. Wähle die andere Option oder denkt euch selbst etwas aus!`);
        return;
    }

    let availableTasks = allTasks.filter(t => !usedTasks.includes(t));

    if (availableTasks.length === 0) {
        addNotification(`Alle ${type}-Aufgaben wurden gestellt. Sie werden jetzt wiederholt.`, 'info');
        setUsedTasks([]);
        availableTasks = allTasks;
    }

    const fetchedTask = availableTasks[Math.floor(Math.random() * availableTasks.length)];
    setTask(fetchedTask);
    setUsedTasks(prev => [...prev, fetchedTask]);
  };
  
  const handleNextRound = () => {
    setIsModalOpen(false);
  };

  // Die Bühne (Namenschips + Flasche) füllt den freien Platz zwischen Titel und Buttons. Die Chips werden so
  // angeordnet, dass sie sich weder untereinander noch mit der Flasche überlappen und im Bereich bleiben.
  const CHIP_H = 22;
  const CHIP_STEP = CHIP_H + 3; // Abstand zwischen äußerem und innerem Ring
  const BOTTLE_R = 82; // Platz, den die (gedrehte) Flasche vom Mittelpunkt aus braucht
  const BOTTLE_SCALE = 0.85;

  // Jeder Chip sitzt auf dem Strahl vom Flaschenmittelpunkt zu seinem Winkel (so zeigt die Flasche exakt auf ihn),
  // ganz außen am Rand. Würde er einen früheren Chip berühren, rückt er nach innen. Es wird die größte Chipbreite
  // gewählt, bei der alles passt (lange Namen werden sonst mit "…" gekürzt).
  const { chipCenters, chipMaxWidth } = useMemo(() => {
    const n = players.length;
    const tryLayout = (width: number, maxLevel: number) => {
      const placed: { l: number; t: number; r: number; b: number }[] = [];
      const centers: { x: number; y: number }[] = [];
      for (let index = 0; index < n; index++) {
        const angle = (index / n) * 2 * Math.PI - Math.PI / 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        let found: { x: number; y: number } | null = null;
        for (let level = 0; level <= maxLevel; level++) {
          const off = level * CHIP_STEP;
          const ax = stage.w / 2 - width / 2 - off;
          const ay = stage.h / 2 - CHIP_H / 2 - off;
          if (ax <= 0 || ay <= 0) break;
          const r = Math.min(Math.abs(cos) > 1e-9 ? ax / Math.abs(cos) : Infinity, Math.abs(sin) > 1e-9 ? ay / Math.abs(sin) : Infinity);
          const x = stage.w / 2 + r * cos;
          const y = stage.h / 2 + r * sin;
          const box = { l: x - width / 2, t: y - CHIP_H / 2, r: x + width / 2, b: y + CHIP_H / 2 };
          const m = 3;
          if (!placed.some(o => box.l < o.r + m && box.r > o.l - m && box.t < o.b + m && box.b > o.t - m)) {
            const dx = Math.max(box.l - stage.w / 2, 0, stage.w / 2 - box.r);
            const dy = Math.max(box.t - stage.h / 2, 0, stage.h / 2 - box.b);
            if (Math.hypot(dx, dy) >= BOTTLE_R) { placed.push(box); found = { x, y }; }
            break;
          }
        }
        if (!found) return null;
        centers.push(found);
      }
      return centers;
    };
    for (let width = 120; width >= 56; width -= 4) {
      const centers = tryLayout(width, 2);
      if (centers) return { chipCenters: centers, chipMaxWidth: width };
    }
    // Notfall (winziger Bildschirm): kleinste Breite, Position auf dem äußeren Ring
    const fallback = players.map((_, index) => {
      const angle = (index / n) * 2 * Math.PI - Math.PI / 2;
      return { x: stage.w / 2 + (stage.w / 2 - 28) * Math.cos(angle), y: stage.h / 2 + (stage.h / 2 - CHIP_H / 2) * Math.sin(angle) };
    });
    return { chipCenters: fallback, chipMaxWidth: 56 };
  }, [players.length, stage.w, stage.h]);

  return (
    <div className="flex flex-col items-center h-full bg-gray-900 p-4 text-center overflow-hidden">
        <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-br from-yellow-400 to-orange-500 mb-2 shrink-0">Flaschendrehen</h1>
        
        <div ref={stageRef} className="flex-1 min-h-0 w-full flex items-center justify-center">
          <div className="relative" style={{ width: stage.w, height: stage.h }} data-testid="bottle-stage">
            <div className="absolute" style={{ left: 0, top: 0, width: stage.w, height: stage.h }}>
              {players.map((player, index) => (
                  <div
                    key={index}
                    data-testid="player-chip"
                    className="absolute"
                    style={{ left: chipCenters[index].x, top: chipCenters[index].y, transform: 'translate(-50%, -50%)' }}
                  >
                     <span
                       className={`block rounded-full font-bold transition-colors duration-300 ${selectedPlayer === player ? 'bg-orange-500 text-white shadow-lg' : 'bg-gray-700 text-gray-200'}`}
                       style={{ height: CHIP_H, lineHeight: `${CHIP_H}px`, padding: '0 8px', fontSize: 12, maxWidth: chipMaxWidth, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                     >{player}</span>
                  </div>
              ))}

              <div
                  ref={bottleRef}
                  data-testid="bottle"
                  style={{ left: stage.w / 2, top: stage.h / 2, width: 60, height: 180, transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${BOTTLE_SCALE})` }}
                  className="absolute transition-transform duration-[5000ms] ease-out-quint"
              >
                  <BottleIcon />
              </div>
            </div>
          </div>
        </div>

        <div className="flex space-x-4 mt-2 shrink-0">
             <button
                onClick={handleSpin}
                disabled={isSpinning || isModalOpen}
                className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold py-4 px-12 rounded-lg text-2xl transition-all duration-300 shadow-lg shadow-orange-500/30 transform hover:scale-105 disabled:from-gray-500 disabled:to-gray-600 disabled:shadow-none disabled:cursor-not-allowed disabled:scale-100"
            >
                {isSpinning ? '...' : 'Drehen!'}
            </button>
            <button
                onClick={onEndGame}
                className="bg-gray-700 text-gray-300 font-bold py-4 px-8 rounded-lg text-xl hover:bg-gray-600 transition-colors"
            >
                Beenden
            </button>
        </div>

        {isModalOpen && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in" aria-modal="true" role="dialog">
              <div className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-lg space-y-6 border border-gray-700 text-center transform animate-scale-in">
                  <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">{selectedPlayer}, du bist dran!</h2>
                  
                  {task ? (
                      <div className="space-y-4">
                          <p className="text-sm font-bold uppercase text-yellow-400">{taskType}</p>
                          <p className="text-2xl text-white bg-gray-900/50 p-4 rounded-lg min-h-[100px] flex items-center justify-center">{task}</p>
                      </div>
                  ) : (
                      <div className="space-y-4">
                        <p className="text-xl text-gray-300">Wähle deine Herausforderung:</p>
                        <div className="flex justify-center space-x-4 pt-2">
                            <button onClick={() => handleSelectTaskType('Wahrheit')} className="px-8 py-3 rounded-md text-lg font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-transform hover:scale-105">
                                Wahrheit
                            </button>
                            <button onClick={() => handleSelectTaskType('Pflicht')} className="px-8 py-3 rounded-md text-lg font-semibold bg-red-600 text-white hover:bg-red-500 transition-transform hover:scale-105">
                                Pflicht
                            </button>
                        </div>
                      </div>
                  )}
                  
                  {task && (
                      <button onClick={handleNextRound} className="w-full mt-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold py-3 rounded-lg text-xl transition-all duration-300 shadow-lg shadow-orange-500/30 transform hover:scale-105">
                          Nächste Runde
                      </button>
                  )}
              </div>
            </div>
        )}
        <style>{`
          .ease-out-quint { transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1); }
          @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
          .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
          @keyframes scale-in { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
          .animate-scale-in { animation: scale-in 0.3s ease-out forwards; }
        `}</style>
    </div>
  );
};

export default FlaschendrehenSpinScreen;