"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Trash2, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { Task } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onSuggest: (task: Task) => void;
  t: any;
}

export function TaskItem({ task, onToggle, onDelete, onSuggest, t }: TaskItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group relative animate-fade-in-up">
      <div 
        className={cn(
          "flex items-center gap-4 p-4 rounded-xl border transition-all duration-300",
          "bg-card hover:shadow-lg hover:border-primary/30",
          task.completed ? "opacity-60 bg-muted/30" : "opacity-100"
        )}
      >
        <button
          onClick={() => onToggle(task.id)}
          className="shrink-0 transition-transform active:scale-90"
        >
          {task.completed ? (
            <CheckCircle2 className="h-6 w-6 text-primary fill-primary/10" />
          ) : (
            <Circle className="h-6 w-6 text-muted-foreground hover:text-primary" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <p className={cn(
            "text-base font-medium truncate transition-all duration-300",
            task.completed ? "line-through text-muted-foreground" : "text-foreground"
          )}>
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] text-muted-foreground/60 uppercase tracking-widest font-semibold">
              {new Date(task.createdAt).toLocaleDateString()}
            </span>
            {task.subTasks && task.subTasks.length > 0 && (
              <Badge variant="secondary" className="h-4 px-1 text-[9px] bg-primary/10 text-primary border-none">
                {task.subTasks.length} {t.subtasks}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {!task.completed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onSuggest(task)}
              className="h-8 w-8 text-accent hover:text-accent hover:bg-accent/10"
              title={t.aiClarity}
            >
              <Sparkles className="h-4 w-4" />
            </Button>
          )}
          
          {(task.subTasks?.length ?? 0) > 0 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(!isExpanded)}
              className="h-8 w-8 text-muted-foreground"
            >
              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task.id)}
            className="h-8 w-8 text-destructive/60 hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {isExpanded && task.subTasks && (
        <div className="mt-2 ml-12 p-4 rounded-xl bg-accent/5 border border-accent/10 animate-in slide-in-from-top-2">
          <h4 className="text-xs font-headline font-bold text-accent mb-2 uppercase tracking-widest">{t.subtasks}</h4>
          <ul className="space-y-2">
            {task.subTasks.map((sub, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                {sub}
              </li>
            ))}
          </ul>
          {task.rationale && (
            <>
              <h4 className="text-xs font-headline font-bold text-accent mt-4 mb-2 uppercase tracking-widest">{t.aiRationale}</h4>
              <p className="text-xs text-muted-foreground italic leading-relaxed">
                {task.rationale}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
