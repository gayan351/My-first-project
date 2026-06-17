"use client";

import { useState, useEffect } from "react";
import { Plus, ListTodo, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Task } from "@/lib/types";
import { Language, translations } from "@/lib/translations";
import { ThemeToggle } from "@/components/life-map/theme-toggle";
import { LanguageToggle } from "@/components/life-map/language-toggle";
import { TaskItem } from "@/components/life-map/task-item";
import { AISuggestions } from "@/components/life-map/ai-suggestions";
import { TaskBreakdownOutput } from "@/ai/flows/task-breakdown-suggestions";
import { Separator } from "@/components/ui/separator";

export default function LifeMapPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [lang, setLang] = useState<Language>("en");
  const [isMounted, setIsMounted] = useState(false);
  const [suggestingTask, setSuggestingTask] = useState<Task | null>(null);

  const t = translations[lang];

  // Persistence
  useEffect(() => {
    const savedTasks = localStorage.getItem("life-map-tasks");
    const savedLang = localStorage.getItem("life-map-lang");
    
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error("Failed to parse saved tasks", e);
      }
    }
    
    if (savedLang && Object.keys(translations).includes(savedLang)) {
      setLang(savedLang as Language);
    }
    
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("life-map-tasks", JSON.stringify(tasks));
      localStorage.setItem("life-map-lang", lang);
    }
  }, [tasks, lang, isMounted]);

  const addTask = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: inputValue.trim(),
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
    setInputValue("");
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const applyBreakdown = (id: string, breakdown: TaskBreakdownOutput) => {
    setTasks(tasks.map(task => 
      task.id === id ? { 
        ...task, 
        subTasks: breakdown.subTasks, 
        rationale: breakdown.rationale 
      } : task
    ));
  };

  if (!isMounted) return null;

  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-default">
            <div className="p-1.5 rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <h1 className="font-headline font-bold text-xl tracking-tight text-foreground">
              {t.title}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle current={lang} onSelect={setLang} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-6 py-12 flex flex-col gap-10">
        {/* Intro */}
        <section className="space-y-2 text-center sm:text-left">
          <p className="text-primary font-headline font-bold text-sm uppercase tracking-widest animate-in fade-in slide-in-from-left-4">
            {t.subtitle}
          </p>
          <h2 className="text-4xl font-headline font-bold tracking-tight text-foreground sm:text-5xl">
            Design your day.
          </h2>
        </section>

        {/* Input Area */}
        <form onSubmit={addTask} className="relative group">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t.placeholder}
            className="h-16 pl-6 pr-20 text-lg rounded-2xl bg-card border-border shadow-sm focus:ring-primary focus:border-primary/50 transition-all placeholder:text-muted-foreground/50"
          />
          <div className="absolute right-2 top-2 h-12 w-12">
            <Button
              type="submit"
              size="icon"
              disabled={!inputValue.trim()}
              className="h-full w-full rounded-xl bg-primary hover:bg-primary/90 shadow-lg active:scale-95 transition-all"
            >
              <Plus className="h-6 w-6" />
            </Button>
          </div>
        </form>

        {/* Task List */}
        <div className="space-y-8 pb-20">
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground text-center animate-in fade-in zoom-in-95">
              <div className="p-6 rounded-full bg-muted/30 mb-6">
                <ListTodo className="h-12 w-12 opacity-20" />
              </div>
              <p className="text-lg font-medium">{t.empty}</p>
              <p className="text-sm opacity-60">Add a task to start your roadmap.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Active Tasks */}
              {activeTasks.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-2">
                    <h3 className="text-xs font-headline font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      {t.pending}
                      <span className="h-1 w-1 rounded-full bg-primary" />
                    </h3>
                    <span className="text-[10px] font-mono text-muted-foreground/50">
                      {activeTasks.length} items
                    </span>
                  </div>
                  <div className="space-y-3">
                    {activeTasks.map(task => (
                      <TaskItem 
                        key={task.id} 
                        task={task} 
                        onToggle={toggleTask} 
                        onDelete={deleteTask}
                        onSuggest={(t) => setSuggestingTask(t)}
                        t={t}
                      />
                    ))}
                  </div>
                </div>
              )}

              {activeTasks.length > 0 && completedTasks.length > 0 && (
                <Separator className="bg-border/50" />
              )}

              {/* Completed Tasks */}
              {completedTasks.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-2">
                    <h3 className="text-xs font-headline font-bold uppercase tracking-widest text-muted-foreground/60">
                      {t.completed}
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {completedTasks.map(task => (
                      <TaskItem 
                        key={task.id} 
                        task={task} 
                        onToggle={toggleTask} 
                        onDelete={deleteTask}
                        onSuggest={(t) => setSuggestingTask(t)}
                        t={t}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* AI Suggestions Modal */}
      <AISuggestions 
        task={suggestingTask}
        isOpen={!!suggestingTask}
        onClose={() => setSuggestingTask(null)}
        onApply={applyBreakdown}
        t={t}
      />

      {/* Footer Branding */}
      <footer className="py-8 text-center border-t bg-muted/10">
        <div className="flex flex-col items-center gap-2 opacity-30 select-none">
          <MapPin className="h-4 w-4" />
          <span className="text-[10px] font-headline font-bold tracking-[0.3em] uppercase">Life Map Protocol</span>
        </div>
      </footer>
    </div>
  );
}
