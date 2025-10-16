import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, X, Save } from "lucide-react";
import { toast } from "sonner";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  marks: number;
}

interface CreateQuestionProps {
  onQuestionCreated?: (question: Question) => void;
}

export function CreateQuestion({ onQuestionCreated }: CreateQuestionProps) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState<number>(0);
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [marks, setMarks] = useState(1);

  const categories = ["Quantitative", "Logical", "Verbal", "Data Interpretation", "General Knowledge"];
  const difficulties: ("Easy" | "Medium" | "Hard")[] = ["Easy", "Medium", "Hard"];

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    if (options.length < 6) {
      setOptions([...options, ""]);
    }
  };

  const removeOption = (index: number) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, i) => i !== index);
      setOptions(newOptions);
      if (correctAnswer === index) {
        setCorrectAnswer(0);
      } else if (correctAnswer > index) {
        setCorrectAnswer(correctAnswer - 1);
      }
    }
  };

  const handleSubmit = () => {
    // Validation
    if (!question.trim()) {
      toast.error("Please enter a question");
      return;
    }
    if (!category) {
      toast.error("Please select a category");
      return;
    }
    if (options.some(opt => !opt.trim())) {
      toast.error("Please fill all options");
      return;
    }

    const newQuestion: Question = {
      id: `Q${Date.now()}`,
      question,
      options,
      correctAnswer,
      category,
      difficulty,
      marks,
    };

    onQuestionCreated?.(newQuestion);
    toast.success("Question created successfully!", {
      description: `Added to ${category} category`,
    });

    // Reset form
    setQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectAnswer(0);
    setCategory("");
    setDifficulty("Medium");
    setMarks(1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <GlassCard glow className="space-y-6">
        {/* Question Text */}
        <div>
          <label className="block text-sm font-medium mb-2">Question</label>
          <Input
            placeholder="Enter your question here..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="glass text-base"
          />
        </div>

        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium mb-3">Category</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <motion.div
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Badge
                  variant={category === cat ? "default" : "outline"}
                  className={`cursor-pointer transition-all duration-300 ${
                    category === cat
                      ? "bg-primary text-primary-foreground glow"
                      : "glass hover:glass-strong"
                  }`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Difficulty & Marks */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-3">Difficulty</label>
            <div className="flex gap-2">
              {difficulties.map((diff) => (
                <motion.div
                  key={diff}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1"
                >
                  <Badge
                    variant={difficulty === diff ? "default" : "outline"}
                    className={`w-full cursor-pointer text-center justify-center transition-all duration-300 ${
                      difficulty === diff
                        ? diff === "Easy"
                          ? "bg-green-500 text-white"
                          : diff === "Medium"
                          ? "bg-yellow-500 text-white"
                          : "bg-red-500 text-white"
                        : "glass hover:glass-strong"
                    }`}
                    onClick={() => setDifficulty(diff)}
                  >
                    {diff}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Marks</label>
            <Input
              type="number"
              min="1"
              max="10"
              value={marks}
              onChange={(e) => setMarks(parseInt(e.target.value) || 1)}
              className="glass"
            />
          </div>
        </div>

        {/* Options */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium">Options</label>
            {options.length < 6 && (
              <Button
                variant="outline"
                size="sm"
                onClick={addOption}
                className="glass hover:glow"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Option
              </Button>
            )}
          </div>

          <div className="space-y-3">
            {options.map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctAnswer"
                    checked={correctAnswer === index}
                    onChange={() => setCorrectAnswer(index)}
                    className="w-4 h-4 accent-primary cursor-pointer"
                  />
                  <span className="text-sm font-medium text-muted-foreground">
                    {String.fromCharCode(65 + index)}
                  </span>
                </div>

                <Input
                  placeholder={`Option ${String.fromCharCode(65 + index)}`}
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  className="glass flex-1"
                />

                {options.length > 2 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeOption(index)}
                    className="hover:bg-destructive/10 hover:text-destructive"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground mt-2">
            Select the correct answer by clicking the radio button
          </p>
        </div>

        {/* Submit Button */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-medium glow"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Question to Bank
          </Button>
        </motion.div>
      </GlassCard>
    </motion.div>
  );
}
