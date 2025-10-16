import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { getQuestions, getQuestionBanks, createQuestionBank, linkQuestionsToBank } from "@/firebase/firebase";
import { Brain, Plus, Trash2, Eye, Search, CheckSquare, Square } from "lucide-react";
import { toast } from "sonner";

interface Question {
  id: string;
  question_text: string;
  options: string[];
  correct_answer: number;
  category: string;
  difficulty: string;
  marks: number;
}

interface QuestionBank {
  id: string;
  bank_id: string;
  name: string;
  description: string;
  total_questions: number;
  total_marks: number;
  categories: string[];
}

export function QuestionBankManager() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionBanks, setQuestionBanks] = useState<QuestionBank[]>([]);
  const [selectedQuestions, setSelectedQuestions] = useState<Set<string>>(new Set());
  const [showCreateBank, setShowCreateBank] = useState(false);
  const [bankName, setBankName] = useState("");
  const [bankDescription, setBankDescription] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadQuestions();
    loadQuestionBanks();
  }, []);

  const loadQuestions = async () => {
    try {
      const data = await getQuestions();
      setQuestions((data || []).map(q => ({ ...q, options: Array.isArray(q.options) ? q.options as string[] : [] })));
    } catch (err) {
      toast.error("Failed to load questions");
    }
  };

  const loadQuestionBanks = async () => {
    try {
      const data = await getQuestionBanks();
      setQuestionBanks((data || []).map(bank => ({ ...bank, categories: Array.isArray(bank.categories) ? bank.categories as string[] : [] })));
    } catch (err) {
      toast.error("Failed to load question banks");
    }
  };

  const toggleQuestion = (id: string) => {
    const newSelected = new Set(selectedQuestions);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedQuestions(newSelected);
  };

  const handleCreateBank = async () => {
    if (!bankName.trim()) {
      toast.error("Please enter a bank name");
      return;
    }

    if (selectedQuestions.size === 0) {
      toast.error("Please select at least one question");
      return;
    }

    setLoading(true);

    try {
      const bankId = `BANK-${Date.now()}`;
      const bank = await createQuestionBank({ bank_id: bankId, name: bankName, description: bankDescription });
      if (!bank || !bank.id) throw new Error("Failed to create bank");

      const questionIds = Array.from(selectedQuestions);
      await linkQuestionsToBank(bank.id, questionIds);

      toast.success(`Question Bank created with ID: ${bankId}`, { description: `${selectedQuestions.size} questions added` });

      setBankName("");
      setBankDescription("");
      setSelectedQuestions(new Set());
      setShowCreateBank(false);
      loadQuestionBanks();
    } catch (error: any) {
      toast.error("Failed to create question bank", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const filteredQuestions = questions.filter(q =>
    q.question_text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Question Banks List */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gradient">Question Banks</h2>
            <p className="text-sm text-muted-foreground">{questionBanks.length} banks created</p>
          </div>
          <Button onClick={() => setShowCreateBank(!showCreateBank)} className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 glow"><Plus className="w-4 h-4 mr-2" />{showCreateBank ? "Cancel" : "Create Bank"}</Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
          {questionBanks.map((bank, index) => (
            <motion.div key={bank.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.05 }}>
              <GlassCard hover className="space-y-3">
                <div className="flex items-start justify-between">
                  <Badge className="glass font-mono text-xs">{bank.bank_id}</Badge>
                  <Button variant="ghost" size="icon" className="hover:bg-destructive/10 hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                </div>
                <h3 className="font-bold text-lg">{bank.name}</h3>
                {bank.description && (<p className="text-sm text-muted-foreground line-clamp-2">{bank.description}</p>)}
                <div className="flex gap-4 text-sm">
                  <div><span className="text-muted-foreground">Questions:</span><span className="ml-1 font-bold text-primary">{bank.total_questions}</span></div>
                  <div><span className="text-muted-foreground">Marks:</span><span className="ml-1 font-bold text-accent">{bank.total_marks}</span></div>
                </div>
                <div className="flex flex-wrap gap-1">{bank.categories.map((cat: string) => (<Badge key={cat} variant="outline" className="text-xs glass">{cat}</Badge>))}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Create Bank Interface */}
      <AnimatePresence>{showCreateBank && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
          <GlassCard glow className="space-y-6">
            <h3 className="font-bold text-xl text-gradient flex items-center gap-2"><Brain className="w-5 h-5" />Create Question Bank</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Bank Name *</label>
                <Input placeholder="e.g., Advanced Quantitative Bank" value={bankName} onChange={(e) => setBankName(e.target.value)} className="glass" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <Textarea placeholder="Brief description of this question bank..." value={bankDescription} onChange={(e) => setBankDescription(e.target.value)} className="glass min-h-20" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium">Select Questions ({selectedQuestions.size} selected)</label>
                  <div className="relative flex-1 max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10 glass" />
                  </div>
                </div>

                <div className="max-h-96 overflow-y-auto space-y-2 p-4 rounded-lg glass-strong">
                  {filteredQuestions.length === 0 ? (<div className="text-center py-8 text-muted-foreground"><Brain className="w-12 h-12 mx-auto mb-4 opacity-50" /><p>No questions found</p></div>) : (
                    filteredQuestions.map((q) => (
                      <motion.div key={q.id} whileHover={{ scale: 1.01 }} className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${selectedQuestions.has(q.id) ? "glass-strong glow" : "hover:glass"}`} onClick={() => toggleQuestion(q.id)}>
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium text-sm">{q.question_text}</h4>
                            <p className="text-xs text-muted-foreground">{q.category} • {q.difficulty}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Checkbox checked={selectedQuestions.has(q.id)} onCheckedChange={() => toggleQuestion(q.id)} />
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleCreateBank} className="bg-primary">Create Bank</Button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      )}</AnimatePresence>
    </div>
  );
}
