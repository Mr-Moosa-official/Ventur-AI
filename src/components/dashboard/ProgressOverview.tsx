
"use client";

import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Circle } from "lucide-react";
import { BusinessPlanSection } from "@/lib/types";

interface ProgressOverviewProps {
  sections: BusinessPlanSection[];
}

export function ProgressOverview({ sections }: ProgressOverviewProps) {
  const completedCount = sections.filter(s => s.isComplete).length;
  const percentage = Math.round((completedCount / sections.length) * 100);

  return (
    <Card className="border-border/40 bg-card/60">
      <CardHeader>
        <CardTitle className="text-lg font-headline flex items-center justify-between">
          Plan Completion
          <span className="text-accent">{percentage}%</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Progress value={percentage} className="h-2 bg-muted" />
        
        <div className="space-y-3">
          {sections.map((section) => (
            <div key={section.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                {section.isComplete ? (
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                ) : (
                  <Circle className="w-4 h-4 text-muted-foreground" />
                )}
                <span className={section.isComplete ? "text-foreground" : "text-muted-foreground"}>
                  {section.title}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                {section.isComplete ? "Ready" : "In Draft"}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
