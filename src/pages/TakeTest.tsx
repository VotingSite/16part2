import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Clock,
  CheckCircle,
  XCircle,
  Award,
  ArrowLeft,
  ArrowRight,
  Flag,
} from "lucide-react";
import { toast } from "sonner";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

const testQuestions: Record<string, Question[]> = {
  "1": [
    {
      id: 1,
      question: "If a train travels 120 km in 2 hours, what is its average speed?",
      options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What is 15% of 200?",
      options: ["25", "30", "35", "40"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "If x + 5 = 12, what is the value of x?",
      options: ["5", "6", "7", "8"],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What is the area of a rectangle with length 8 cm and width 5 cm?",
      options: ["30 cm²", "35 cm²", "40 cm²", "45 cm²"],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "If 3x = 27, what is x?",
      options: ["7", "8", "9", "10"],
      correctAnswer: 2,
    },
  ],
  "2": [
    {
      id: 1,
      question: "If all roses are flowers and some flowers fade quickly, what can we conclude?",
      options: [
        "All roses fade quickly",
        "Some roses may fade quickly",
        "No roses fade quickly",
        "All flowers are roses",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Complete the sequence: 2, 6, 12, 20, ?",
      options: ["28", "30", "32", "34"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Which number doesn't belong: 3, 5, 7, 9, 12?",
      options: ["3", "5", "9", "12"],
      correctAnswer: 3,
    },
  ],
  "3": [
    {
      id: 1,
      question: "Choose the correct synonym for 'ABUNDANT':",
      options: ["Scarce", "Plentiful", "Limited", "Rare"],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Identify the antonym of 'VERBOSE':",
      options: ["Talkative", "Wordy", "Concise", "Lengthy"],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Complete the analogy: Book : Author :: Painting : ?",
      options: ["Canvas", "Artist", "Gallery", "Frame"],
      correctAnswer: 1,
    },
  ],
};

const testNames: Record<string, string> = {
  "1": "Quantitative Aptitude",
  "2": "Logical Reasoning",
  "3": "Verbal Ability",
};

export default function TakeTest() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [showResults, setShowResults] = useState(false);
  const [flagged, setFlagged] = useState<Set<number>>(new Set());

  const questions = testQuestions[testId || "1"] || testQuestions["1"];
  const testName = testNames[testId || "1"] || "Test";

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const toggleFlag = () => {
    const newFlagged = new Set(flagged);
    if (flagged.has(currentQuestion)) {
      newFlagged.delete(currentQuestion);
    } else {
      newFlagged.add(currentQuestion);
    }
    setFlagged(newFlagged);
  };

  const handleSubmit = () => {
    setShowResults(true);
    toast.success("Test submitted successfully!");
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return {
      correct,
      total: questions.length,
      percentage: Math.round((correct / questions.length) * 100),
    };
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (showResults) {
    const score = calculateScore();
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <GlassCard glow className="text-center p-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <Award className="w-20 h-20 text-primary mx-auto mb-6" />
            </motion.div>

            <h1 className="text-4xl font-bold text-gradient mb-4">Test Complete!</h1>
            <p className="text-xl text-muted-foreground mb-8">{testName}</p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl glass-strong">
                <p className="text-sm text-muted-foreground mb-1">Score</p>
                <p className="text-3xl font-bold text-gradient">{score.percentage}%</p>
              </div>
              <div className="p-4 rounded-xl glass-strong">
                <p className="text-sm text-muted-foreground mb-1">Correct</p>
                <p className="text-3xl font-bold text-green-500">{score.correct}</p>
              </div>
              <div className="p-4 rounded-xl glass-strong">
                <p className="text-sm text-muted-foreground mb-1">Wrong</p>
                <p className="text-3xl font-bold text-red-500">
                  {score.total - score.correct}
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-lg font-semibold mb-4">Review Answers</h3>
              {questions.map((q) => {
                const userAnswer = answers[q.id];
                const isCorrect = userAnswer === q.correctAnswer;
                return (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: q.id * 0.1 }}
                    className={`p-4 rounded-xl glass-strong border-2 ${
                      isCorrect ? "border-green-500/50" : "border-red-500/50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                      )}
                      <div className="flex-1 text-left">
                        <p className="font-medium mb-2">{q.question}</p>
                        <div className="text-sm space-y-1">
                          {userAnswer !== undefined && (
                            <p className={isCorrect ? "text-green-500" : "text-red-500"}>
                              Your answer: {q.options[userAnswer]}
                            </p>
                          )}
                          {!isCorrect && (
                            <p className="text-green-500">
                              Correct answer: {q.options[q.correctAnswer]}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => navigate("/student/results")}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                View All Results
              </Button>
              <Button
                onClick={() => navigate("/student")}
                variant="outline"
                className="flex-1"
              >
                Back to Dashboard
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <GlassCard className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/student")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Exit
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gradient">{testName}</h1>
                <p className="text-sm text-muted-foreground">
                  Question {currentQuestion + 1} of {questions.length}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleFlag}
                className={flagged.has(currentQuestion) ? "text-accent" : ""}
              >
                <Flag className="w-4 h-4 mr-2" />
                {flagged.has(currentQuestion) ? "Flagged" : "Flag"}
              </Button>
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-xl ${
                  timeLeft < 300 ? "bg-red-500/20 text-red-500" : "glass-strong"
                }`}
              >
                <Clock className="w-5 h-5" />
                <span className="font-bold text-lg">{formatTime(timeLeft)}</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <Progress value={progress} className="h-2" />
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard glow className="p-8 mb-6">
              <h2 className="text-2xl font-bold mb-6">{currentQ.question}</h2>

              <RadioGroup
                value={answers[currentQ.id]?.toString()}
                onValueChange={(value) =>
                  handleAnswerSelect(currentQ.id, parseInt(value))
                }
                className="space-y-4"
              >
                {currentQ.options.map((option, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center space-x-3 p-4 rounded-xl glass-strong hover:glass border-2 transition-all cursor-pointer ${
                      answers[currentQ.id] === index
                        ? "border-primary bg-primary/10"
                        : "border-transparent"
                    }`}
                    onClick={() => handleAnswerSelect(currentQ.id, index)}
                  >
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label
                      htmlFor={`option-${index}`}
                      className="flex-1 cursor-pointer text-base"
                    >
                      {option}
                    </Label>
                  </motion.div>
                ))}
              </RadioGroup>
            </GlassCard>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              <div className="flex gap-2">
                {questions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestion(index)}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                      index === currentQuestion
                        ? "bg-primary text-white"
                        : answers[questions[index].id] !== undefined
                        ? "bg-accent/20 text-accent"
                        : "glass-strong hover:glass"
                    } ${flagged.has(index) ? "ring-2 ring-accent" : ""}`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              {currentQuestion === questions.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  className="bg-accent hover:bg-accent/90"
                >
                  Submit Test
                </Button>
              ) : (
                <Button onClick={handleNext} className="bg-primary hover:bg-primary/90">
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
