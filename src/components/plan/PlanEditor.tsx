
"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Save, Sparkles, RefreshCw } from "lucide-react";

interface PlanEditorProps {
  title: string;
  content: string;
  onSave: (newContent: string) => void;
  onGenerate?: () => Promise<void>;
  isGenerating?: boolean;
}

export function PlanEditor({ title, content, onSave, onGenerate, isGenerating }: PlanEditorProps) {
  const [value, setValue] = useState(content);

  const handleSave = () => {
    onSave(value);
  };

  return (
    <Card className="border-border/40 bg-card/60 backdrop-blur-sm animate-slide-up">
      <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 pb-4">
        <CardTitle className="text-xl font-headline">{title}</CardTitle>
        <div className="flex gap-2">
          {onGenerate && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onGenerate}
              disabled={isGenerating}
              className="gap-2 border-accent/20 hover:border-accent hover:bg-accent/10"
            >
              {isGenerating ? (
                <RefreshCw className="w-4 h-4 animate-spin text-accent" />
              ) : (
                <Sparkles className="w-4 h-4 text-accent" />
              )}
              {isGenerating ? "Generating..." : "AI Assist"}
            </Button>
          )}
          <Button size="sm" onClick={handleSave} className="gap-2 bg-primary hover:bg-primary/90">
            <Save className="w-4 h-4" />
            Save
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <Textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter your plan details here..."
          className="min-h-[400px] bg-transparent border-none focus-visible:ring-0 text-base leading-relaxed resize-none p-0"
        />
      </CardContent>
    </Card>
  );
}
