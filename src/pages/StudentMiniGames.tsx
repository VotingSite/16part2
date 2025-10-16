import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentHeader } from "@/components/StudentHeader";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Zap, 
  Target, 
  Sparkles,
  Trophy,
  Timer,
  RefreshCw,
  ArrowLeft
} from "lucide-react";
import { toast } from "sonner";

interface MiniGame {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
}

const games: MiniGame[] = [
  {
    id: "memory",
    name: "Memory Match",
    description: "Test your memory with card matching",
    icon: Brain,
    color: "primary"
  },
  {
    id: "reaction",
    name: "Quick Click",
    description: "Test your reaction time",
    icon: Zap,
    color: "accent"
  },
  {
    id: "math",
    name: "Math Sprint",
    description: "Solve quick math problems",
    icon: Target,
    color: "primary"
  }
];

const MemoryGame = ({ onClose }: { onClose: () => void }) => {
  const emojis = ["🎯", "🚀", "⭐", "💎", "🏆", "🎨"];
  const [cards, setCards] = useState(() => 
    [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
  );
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].flipped || cards[index].matched) return;

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;
      
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          const updatedCards = [...cards];
          updatedCards[first].matched = true;
          updatedCards[second].matched = true;
          setCards(updatedCards);
          setFlippedIndices([]);
          
          if (updatedCards.every(card => card.matched)) {
            setWon(true);
            toast.success(`You won in ${moves + 1} moves! 🎉`);
          }
        }, 500);
      } else {
        setTimeout(() => {
          const updatedCards = [...cards];
          updatedCards[first].flipped = false;
          updatedCards[second].flipped = false;
          setCards(updatedCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  const resetGame = () => {
    setCards(
      [...emojis, ...emojis]
        .sort(() => Math.random() - 0.5)
        .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
    );
    setFlippedIndices([]);
    setMoves(0);
    setWon(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button onClick={onClose} variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Games
          </Button>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            <span className="font-semibold text-lg">Moves: {moves}</span>
          </div>
        </div>
        <Button onClick={resetGame} variant="outline" size="sm">
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>
      
      <motion.div 
        className="grid grid-cols-4 gap-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        {cards.map((card, index) => (
          <motion.button
            key={card.id}
            initial={{ opacity: 0, rotateY: -180 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCardClick(index)}
            className={`aspect-square rounded-2xl flex items-center justify-center text-4xl font-bold transition-all duration-300 ${
              card.flipped || card.matched
                ? "bg-gradient-to-br from-primary to-accent border-2 border-primary glow"
                : "glass-strong hover:glass border-2 border-border"
            } ${card.matched ? "opacity-60 scale-95" : ""}`}
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: card.flipped || card.matched ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {card.flipped || card.matched ? card.emoji : "?"}
            </motion.span>
          </motion.button>
        ))}
      </motion.div>
      
      <AnimatePresence>
        {won && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <GlassCard glow className="text-center py-6">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-gradient mb-2">Congratulations! 🎉</h3>
              <p className="text-muted-foreground mb-4">You completed the game in {moves} moves!</p>
              <Button onClick={resetGame} className="bg-primary hover:bg-primary/90">
                Play Again
              </Button>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ReactionGame = ({ onClose }: { onClose: () => void }) => {
  const [waiting, setWaiting] = useState(true);
  const [active, setActive] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [bestTime, setBestTime] = useState<number | null>(null);

  const startGame = () => {
    setWaiting(false);
    setReactionTime(null);
    const delay = Math.random() * 3000 + 1000;
    
    setTimeout(() => {
      setActive(true);
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (active) {
      const time = Date.now() - startTime;
      setReactionTime(time);
      setActive(false);
      setWaiting(true);
      
      if (!bestTime || time < bestTime) {
        setBestTime(time);
        toast.success(`New best time: ${time}ms! 🎯`);
      }
    } else if (!waiting) {
      toast.error("Too early! Wait for green.");
      setWaiting(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button onClick={onClose} variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Games
        </Button>
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" />
          <span className="font-semibold text-lg">
            Best: {bestTime ? `${bestTime}ms` : "N/A"}
          </span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={handleClick}
        className={`h-96 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border-4 ${
          active 
            ? "bg-gradient-to-br from-accent to-accent/50 border-accent glow-strong" 
            : waiting
            ? "glass-strong border-border hover:border-primary/50"
            : "bg-gradient-to-br from-muted to-muted/50 border-muted-foreground/20"
        }`}
      >
        <AnimatePresence mode="wait">
          {waiting && !active && (
            <motion.div
              key="waiting"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center"
            >
              <Timer className="w-16 h-16 mx-auto mb-4 text-primary" />
              <p className="text-2xl font-bold mb-4">Click when it turns green!</p>
              {reactionTime && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="mt-4"
                >
                  <p className="text-sm text-muted-foreground mb-2">Your time:</p>
                  <p className="text-4xl font-bold text-gradient">{reactionTime}ms</p>
                </motion.div>
              )}
            </motion.div>
          )}
          {active && (
            <motion.div
              key="active"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <Zap className="w-20 h-20 mx-auto mb-4 animate-pulse" />
              <p className="text-3xl font-bold animate-pulse">CLICK NOW!</p>
            </motion.div>
          )}
          {!waiting && !active && (
            <motion.div
              key="preparing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <Brain className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              </motion.div>
              <p className="text-2xl font-bold text-muted-foreground">Wait for it...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {waiting && (
        <Button onClick={startGame} className="w-full bg-accent hover:bg-accent/90 h-14 text-lg">
          <RefreshCw className="w-5 h-5 mr-2" />
          {reactionTime ? "Try Again" : "Start Game"}
        </Button>
      )}
    </div>
  );
};

const MathGame = ({ onClose }: { onClose: () => void }) => {
  const generateProblem = () => {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;
    const operations = ["+", "-", "×"];
    const op = operations[Math.floor(Math.random() * operations.length)];
    
    let answer = 0;
    if (op === "+") answer = num1 + num2;
    else if (op === "-") answer = num1 - num2;
    else answer = num1 * num2;
    
    return { num1, num2, op, answer };
  };

  const [problem, setProblem] = useState(generateProblem());
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameActive, setGameActive] = useState(false);

  const startGame = () => {
    setGameActive(true);
    setScore(0);
    setStreak(0);
    setTimeLeft(30);
    setProblem(generateProblem());
    setUserAnswer("");
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameActive(false);
          toast.success(`Game Over! Final Score: ${score} 🎯`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const checkAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gameActive) return;
    
    const isCorrect = parseInt(userAnswer) === problem.answer;
    
    if (isCorrect) {
      setScore(score + 1);
      setStreak(streak + 1);
      toast.success("Correct! ✨");
    } else {
      setStreak(0);
      toast.error(`Wrong! Answer was ${problem.answer}`);
    }
    
    setUserAnswer("");
    setProblem(generateProblem());
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button onClick={onClose} variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Games
        </Button>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            <span className="font-semibold text-lg">Score: {score}</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="font-semibold text-lg">Streak: {streak}</span>
          </div>
        </div>
      </div>

      {!gameActive ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <GlassCard glow className="max-w-md mx-auto">
            <Target className="w-20 h-20 mx-auto mb-6 text-primary" />
            <h3 className="text-3xl font-bold text-gradient mb-4">Math Sprint</h3>
            <p className="text-lg text-muted-foreground mb-8">
              Solve as many problems as you can in 30 seconds!
            </p>
            <Button onClick={startGame} className="bg-primary hover:bg-primary/90 h-14 px-8 text-lg">
              <Zap className="w-5 h-5 mr-2" />
              Start Game
            </Button>
          </GlassCard>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <motion.div
            animate={{ scale: timeLeft <= 5 ? [1, 1.1, 1] : 1 }}
            transition={{ repeat: timeLeft <= 5 ? Infinity : 0, duration: 0.5 }}
            className="flex items-center justify-center gap-3"
          >
            <Timer className={`w-6 h-6 ${timeLeft <= 5 ? "text-destructive" : "text-accent"}`} />
            <span className={`text-4xl font-bold ${timeLeft <= 5 ? "text-destructive" : "text-gradient"}`}>
              {timeLeft}s
            </span>
          </motion.div>

          <GlassCard glow className="p-12">
            <motion.p
              key={`${problem.num1}-${problem.op}-${problem.num2}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-6xl font-bold text-center mb-8 text-gradient"
            >
              {problem.num1} {problem.op} {problem.num2} = ?
            </motion.p>
            
            <form onSubmit={checkAnswer} className="flex gap-3">
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="flex-1 px-6 py-4 rounded-xl glass-strong border-2 border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-center text-2xl font-bold transition-all"
                placeholder="Your answer"
                autoFocus
              />
              <Button type="submit" className="bg-primary hover:bg-primary/90 px-8 h-auto text-lg">
                Submit
              </Button>
            </form>
          </GlassCard>
        </motion.div>
      )}
    </div>
  );
};

export default function StudentMiniGames() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  const renderGame = () => {
    switch (selectedGame) {
      case "memory":
        return <MemoryGame onClose={() => setSelectedGame(null)} />;
      case "reaction":
        return <ReactionGame onClose={() => setSelectedGame(null)} />;
      case "math":
        return <MathGame onClose={() => setSelectedGame(null)} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <StudentSidebar />
      <StudentHeader />

      <div className="flex-1 ml-20 transition-all duration-300">
        <main className="container mx-auto px-4 py-8 mt-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
              <Sparkles className="w-10 h-10 text-primary" />
              <span className="text-gradient">Brain Training Games</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Sharpen your mind with fun and interactive challenges
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {!selectedGame ? (
              <motion.div
                key="games-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="grid md:grid-cols-3 gap-6"
              >
                {games.map((game, index) => (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    onClick={() => setSelectedGame(game.id)}
                    className="cursor-pointer"
                  >
                    <GlassCard 
                      hover 
                      glow
                      className="h-full p-8"
                    >
                      <div className="text-center space-y-4">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 10 }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${
                            game.color === "primary" 
                              ? "from-primary to-primary/50" 
                              : "from-accent to-accent/50"
                          } flex items-center justify-center glow`}
                        >
                          <game.icon className="w-10 h-10 text-white" />
                        </motion.div>
                        <h3 className="font-bold text-2xl text-gradient">{game.name}</h3>
                        <p className="text-muted-foreground">{game.description}</p>
                        <Button 
                          className={`w-full h-12 text-lg ${
                            game.color === "primary"
                              ? "bg-primary hover:bg-primary/90"
                              : "bg-accent hover:bg-accent/90"
                          }`}
                        >
                          <Zap className="w-4 h-4 mr-2" />
                          Play Now
                        </Button>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="game-active"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <GlassCard glow className="p-8">
                  {renderGame()}
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
