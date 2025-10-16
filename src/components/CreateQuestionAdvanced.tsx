import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, X, Save, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { addQuestion, addQuestions } from "@/firebase/firebase";

const categories = ["Quantitative", "Logical", "Verbal", "Data Interpretation", "General Knowledge"];
const difficulties = ["Easy", "Medium", "Hard"] as const;

export function CreateQuestionAdvanced() {
  const [mode, setMode] = useState<"manual" | "ai">("manual");
  
  // Manual creation state
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState<typeof difficulties[number]>("Medium");
  const [marks, setMarks] = useState(1);
  
  // AI generation state
  const [aiTopic, setAiTopic] = useState("");
  const [aiCategory, setAiCategory] = useState("");
  const [aiDifficulty, setAiDifficulty] = useState<typeof difficulties[number]>("Medium");
  const [aiNumberOfQuestions, setAiNumberOfQuestions] = useState(1);
  const [generating, setGenerating] = useState(false);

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

  const handleManualSubmit = async () => {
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

    try {
      await addQuestion({
        question_text: question,
        options,
        correct_answer: correctAnswer,
        category,
        difficulty,
        marks,
      });

      toast.success("Question added to database!", {
        description: `${category} - ${difficulty}`,
      });

      // Reset form
      setQuestion("");
      setOptions(["", "", "", ""]);
      setCorrectAnswer(0);
      setCategory("");
      setDifficulty("Medium");
      setMarks(1);
    } catch (error: any) {
      toast.error("Failed to save question", {
        description: error.message,
      });
    }
  };

  const handleAIGenerate = async () => {
    if (!aiTopic.trim()) {
      toast.error("Please enter a topic");
      return;
    }
    if (!aiCategory) {
      toast.error("Please select a category");
      return;
    }

    setGenerating(true);

    try {
      const systemPrompt = `You are an expert at creating aptitude test questions. Generate ${aiNumberOfQuestions} high-quality multiple choice question(s) based on the provided parameters. Return a JSON array of questions, each with: question, options (array of 4), correctAnswer (index 0-3), category, difficulty, marks (1-3).`;

      const resp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Generate ${aiNumberOfQuestions} ${aiDifficulty} level question(s) about: ${aiTopic} in the ${aiCategory} category` }
          ]
        }),
      });

      if (!resp.ok) {
        const txt = await resp.text();
        throw new Error(txt || "AI generation failed");
      }

      const data = await resp.json();
      const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
      const questions = toolCall ? JSON.parse(toolCall.function.arguments).questions : data.questions || [];

      if (!questions || !questions.length) {
        throw new Error("No questions generated");
      }

      // Insert all generated questions into Firebase
      await addQuestions(
        questions.map((q: any) => ({
          question_text: q.question,
          options: q.options,
          correct_answer: q.correctAnswer,
          category: q.category,
          difficulty: q.difficulty,
          marks: q.marks,
        }))
      );

      toast.success(`${questions.length} AI-generated question(s) added!`, {
        description: `Topic: ${aiTopic}`,
      });

      // Reset form
      setAiTopic("");
      setAiCategory("");
      setAiDifficulty("Medium");
      setAiNumberOfQuestions(1);
    } catch (error: any) {
      const msg = error?.message || String(error);
      if (msg.includes("Rate limit")) {
        toast.error("Rate limit exceeded", { description: "Please try again in a few moments" });
      } else if (msg.includes("Payment required")) {
        toast.error("Credits required", { description: "Please add credits to your workspace" });
      } else {
        toast.error("Failed to generate questions", { description: msg });
      }
    } finally {
      setGenerating(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Tabs value={mode} onValueChange={(v) => setMode(v as typeof mode)}>
        <TabsList className="glass-strong w-full grid grid-cols-2">
          <TabsTrigger value="manual" className="data-[state=active]:glow">Manual Creation</TabsTrigger>
          <TabsTrigger value="ai" className="data-[state=active]:glow"><Sparkles className="w-4 h-4 mr-2" />AI Generation</TabsTrigger>
        </TabsList>

        <TabsContent value="manual">
          <GlassCard glow className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Question *</label>
              <Textarea placeholder="Enter your question here..." value={question} onChange={(e) => setQuestion(e.target.value)} className="glass min-h-24 text-base" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Category *</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <motion.div key={cat} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Badge variant={category === cat ? "default" : "outline"} className={`cursor-pointer transition-all duration-300 ${category === cat ? "bg-primary text-primary-foreground glow" : "glass hover:glass-strong"}`} onClick={() => setCategory(cat)}>{cat}</Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-3">Difficulty *</label>
                <div className="flex gap-2">
                  {difficulties.map((diff) => (
                    <motion.div key={diff} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                      <Badge variant={difficulty === diff ? "default" : "outline"} className={`w-full cursor-pointer text-center justify-center transition-all duration-300 ${difficulty === diff ? (diff === "Easy" ? "bg-green-500 text-white" : diff === "Medium" ? "bg-yellow-500 text-white" : "bg-red-500 text-white") : "glass hover:glass-strong"}`} onClick={() => setDifficulty(diff)}>{diff}</Badge>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Marks</label>
                <Input type="number" value={marks} onChange={(e) => setMarks(Number(e.target.value))} className="glass" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium mb-2">Options</label>
              {options.map((opt, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <Input value={opt} onChange={(e) => handleOptionChange(idx, e.target.value)} className="flex-1 glass" />
                  {options.length > 2 && <Button variant="ghost" onClick={() => removeOption(idx)}>-</Button>}
                </div>
              ))}
              <div>
                <Button onClick={addOption} className="mt-2">Add Option</Button>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <Button onClick={handleManualSubmit} className="bg-primary">Save Question</Button>
            </div>
          </GlassCard>
        </TabsContent>

        <TabsContent value="ai">
          <GlassCard glow className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Topic *</label>
              <Input placeholder="e.g., Permutations and Combinations" value={aiTopic} onChange={(e) => setAiTopic(e.target.value)} className="glass" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-3">Category *</label>
                <select value={aiCategory} onChange={(e) => setAiCategory(e.target.value)} className="w-full glass p-2">
                  <option value="">Select</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-3">Difficulty *</label>
                <select value={aiDifficulty} onChange={(e) => setAiDifficulty(e.target.value)} className="w-full glass p-2">
                  {difficulties.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Number of Questions</label>
              <Input type="number" value={aiNumberOfQuestions} onChange={(e) => setAiNumberOfQuestions(Number(e.target.value))} className="glass" />
            </div>

            <div className="flex gap-2 justify-end">
              <Button onClick={handleAIGenerate} className="bg-accent" disabled={generating}>
                {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : "Generate Questions"}
              </Button>
            </div>
          </GlassCard>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
