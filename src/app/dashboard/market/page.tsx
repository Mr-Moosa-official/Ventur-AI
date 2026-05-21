
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { generateMarketAnalysis } from "@/ai/flows/generate-market-analysis-flow";
import { useToast } from "@/hooks/use-toast";
import { BusinessProfile } from "@/lib/types";
import { Sparkles, RefreshCw, Save, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function MarketAnalysisPage() {
  const { toast } = useToast();
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("venturai_profile");
    if (saved) setProfile(JSON.parse(saved));
    const savedMarket = localStorage.getItem("venturai_market");
    if (savedMarket) setData(JSON.parse(savedMarket));
  }, []);

  const handleGenerate = async () => {
    if (!profile) return;
    setIsGenerating(true);
    try {
      const result = await generateMarketAnalysis({
        businessName: profile.companyName,
        industry: profile.industryType,
        businessDescription: profile.businessDescription,
        targetAudience: profile.targetAudience,
        keyProductsServices: profile.keyProductsServices,
      });
      setData(result);
      localStorage.setItem("venturai_market", JSON.stringify(result));
      toast({
        title: "Analysis Complete",
        description: "Your SWOT and Competitive Landscape are ready.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to analyze market. Please check your profile data.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-bold">Market Analyst</h1>
          <p className="text-muted-foreground text-lg">Dynamic intelligence on your competitive landscape.</p>
        </div>
        <Button 
          onClick={handleGenerate} 
          disabled={isGenerating}
          className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
        >
          {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          {isGenerating ? "Analyzing..." : "Generate Analysis"}
        </Button>
      </div>

      {!data && !isGenerating && (
        <Card className="border-dashed border-border/60 bg-transparent py-20">
          <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="p-4 bg-muted/40 rounded-full">
               <PieChart className="w-12 h-12 text-muted-foreground" />
            </div>
            <div className="max-w-md">
              <h3 className="text-xl font-headline font-bold">No Analysis Generated</h3>
              <p className="text-muted-foreground">Click the button above to use AI to research your industry trends and competitors.</p>
            </div>
          </CardContent>
        </Card>
      )}

      {data && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-border/40 bg-card/60">
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center gap-2">
                SWOT Analysis
                <Badge variant="outline" className="border-accent/40 text-accent ml-2">AI Generated</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-bold text-accent text-sm uppercase tracking-wider">Strengths</h4>
                  <ul className="space-y-2">
                    {data.swotAnalysis.strengths.map((s: string, i: number) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-bold text-destructive text-sm uppercase tracking-wider">Weaknesses</h4>
                  <ul className="space-y-2">
                    {data.swotAnalysis.weaknesses.map((s: string, i: number) => (
                      <li key={i} className="text-sm text-muted-foreground">{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3 pt-4 border-t border-border/40">
                  <h4 className="font-bold text-primary text-sm uppercase tracking-wider">Opportunities</h4>
                  <ul className="space-y-2">
                    {data.swotAnalysis.opportunities.map((s: string, i: number) => (
                      <li key={i} className="text-sm">{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3 pt-4 border-t border-border/40">
                  <h4 className="font-bold text-orange-500 text-sm uppercase tracking-wider">Threats</h4>
                  <ul className="space-y-2">
                    {data.swotAnalysis.threats.map((s: string, i: number) => (
                      <li key={i} className="text-sm text-muted-foreground">{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
             <Card className="border-border/40 bg-card/60">
                <CardHeader>
                  <CardTitle className="font-headline">Competitive Landscape</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2">Main Competitors</h4>
                    <div className="flex flex-wrap gap-2">
                      {data.competitiveLandscape.mainCompetitors.map((c: string, i: number) => (
                        <Badge key={i} variant="secondary">{c}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2">Your Advantages</h4>
                    <ul className="space-y-2">
                      {data.competitiveLandscape.competitiveAdvantages.map((a: string, i: number) => (
                        <li key={i} className="text-sm flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
             </Card>

             <Card className="border-border/40 bg-card/60">
                <CardHeader>
                  <CardTitle className="font-headline">Market Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {data.competitiveLandscape.marketTrends.map((t: string, i: number) => (
                      <li key={i} className="text-sm leading-relaxed border-l-2 border-accent/20 pl-4">{t}</li>
                    ))}
                  </ul>
                </CardContent>
             </Card>
          </div>
        </div>
      )}
    </div>
  );
}
