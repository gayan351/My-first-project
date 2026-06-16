"use client";

import { useState } from "react";
import { Sparkles, Loader2, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { TaskBreakdownOutput, taskBreakdownSuggestions } from "@/ai/flows/task-breakdown-suggestions";
import { Task } from "@/lib/types";

interface AISuggestionsProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onApply: (id: string, breakdown: TaskBreakdownOutput) => void;
  t: any;
}

export function AISuggestions({ task, isOpen, onClose, onApply, t }: AISuggestionsProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TaskBreakdownOutput | null>(null);

  const generateSuggestions = async () => {
    if (!task) return;
    setLoading(true);
    try {
      const breakdown = await taskBreakdownSuggestions({ taskTitle: task.title });
      setResult(breakdown);
    } catch (error) {
      console.error("AI breakdown failed", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (task && result) {
      onApply(task.id, result);
      onClose();
      setResult(null);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      if (!open) {
        onClose();
        setResult(null);
      }
    }}>
      <DialogContent className="max-w-md bg-card border-border shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-headline">
            <Sparkles className="h-5 w-5 text-accent" />
            {t.aiClarity}
          </DialogTitle>
        </DialogHeader>

        <div className="py-6 min-h-[150px] flex flex-col items-center justify-center">
          {!result && !loading && (
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">{t.subtitle} Analysis</p>
              <Button onClick={generateSuggestions} className="bg-primary hover:bg-primary/90">
                <Sparkles className="mr-2 h-4 w-4" />
                Analyze "{task?.title}"
              </Button>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center gap-4 py-8">
              <Loader2 className="h-8 w-8 text-primary animate-spin" />
              <p className="text-sm text-muted-foreground animate-pulse">Consulting Life Map Clarity Intelligence...</p>
            </div>
          )}

          {result && !loading && (
            <div className="w-full space-y-6 animate-in fade-in zoom-in-95">
              <div>
                <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">{t.subtasks}</h4>
                <ul className="space-y-3">
                  {result.subTasks.map((sub, idx) => (
                    <li key={idx} className="flex gap-3 text-sm p-3 rounded-lg bg-secondary/50 border border-border/50">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      {sub}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-2">{t.aiRationale}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed italic">
                  {result.rationale}
                </p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="sm:justify-between">
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          {result && (
            <Button onClick={handleApply} className="bg-primary hover:bg-primary/90 group">
              Apply to Map
              <Check className="ml-2 h-4 w-4 transition-transform group-hover:scale-125" />
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
