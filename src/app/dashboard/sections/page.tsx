
"use client";

import { useEffect, useState } from "react";
import { PlanEditor } from "@/components/plan/PlanEditor";
import { generateCoreBusinessSections } from "@/ai/flows/generate-core-business-sections";
import { useToast } from "@/hooks/use-toast";
import { BusinessProfile } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SectionsPage() {
  const { toast } = useToast();
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [content, setContent] = useState({
    executiveSummary: "",
    companyDescription: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("venturai_profile");
    if (saved) {
      setProfile(JSON.parse(saved));
    }
    const savedContent = localStorage.getItem("venturai_content");
    if (savedContent) {
      setContent(JSON.parse(savedContent));
    }
  }, []);

  const saveContent = (newContent: any) => {
    const updated = { ...content, ...newContent };
    setContent(updated);
    localStorage.setItem("venturai_content", JSON.stringify(updated));
    toast({
      title: "Saved",
      description: "Section drafted successfully.",
    });
  };

  const handleGenerate = async () => {
    if (!profile) return;
    setIsGenerating(true);
    try {
      const result = await generateCoreBusinessSections({
        companyName: profile.companyName,
        industryType: profile.industryType,
        primaryGoals: profile.primaryGoals,
      });
      saveContent(result);
      toast({
        title: "Success",
        description: "AI successfully architected your core sections.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate sections. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="space-y-2">
        <h1 className="text-4xl font-headline font-bold">AI Section Architect</h1>
        <p className="text-muted-foreground text-lg">Focus on your vision while our AI drafts the heavy lifting.</p>
      </div>

      <Tabs defaultValue="exec" className="space-y-6">
        <TabsList className="bg-card border border-border/40 p-1 h-auto">
          <TabsTrigger value="exec" className="px-6 py-2.5">Executive Summary</TabsTrigger>
          <TabsTrigger value="company" className="px-6 py-2.5">Company Description</TabsTrigger>
        </TabsList>
        
        <TabsContent value="exec">
          <PlanEditor
            title="Executive Summary"
            content={content.executiveSummary}
            onSave={(val) => saveContent({ executiveSummary: val })}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
        </TabsContent>
        
        <TabsContent value="company">
          <PlanEditor
            title="Company Description"
            content={content.companyDescription}
            onSave={(val) => saveContent({ companyDescription: val })}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
