
"use client";

import { useEffect, useState } from "react";
import { ProgressOverview } from "@/components/dashboard/ProgressOverview";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Zap, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  PieChart, 
  Activity,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { BusinessPlanSection, BusinessProfile } from "@/lib/types";

export default function DashboardPage() {
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [sections, setSections] = useState<BusinessPlanSection[]>([
    { id: '1', title: 'Executive Summary', content: '', isComplete: false, type: 'executive_summary' },
    { id: '2', title: 'Company Description', content: '', isComplete: false, type: 'company_description' },
    { id: '3', title: 'Market Analysis', content: '', isComplete: false, type: 'market_analysis' },
    { id: '4', title: 'Competitive Landscape', content: '', isComplete: false, type: 'competitors' },
    { id: '5', title: 'Financial Overview', content: '', isComplete: false, type: 'financial_overview' },
  ]);

  useEffect(() => {
    const saved = localStorage.getItem("venturai_profile");
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div className="p-4 bg-muted rounded-full animate-pulse">
           <Zap className="w-12 h-12 text-muted-foreground" />
        </div>
        <div>
          <h2 className="text-2xl font-headline font-bold">No Business Profile Found</h2>
          <p className="text-muted-foreground">Let's start by setting up your basic business info.</p>
        </div>
        <Link href="/onboarding">
          <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-slide-up">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-bold">Welcome back, {profile.companyName}</h1>
          <p className="text-muted-foreground text-lg">Your business strategy is taking shape. Let's finish the draft.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="border-accent/20 text-accent hover:bg-accent/5">
             <Activity className="w-4 h-4 mr-2" />
             View Metrics
           </Button>
           <Link href="/dashboard/sections">
             <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
               Continue Drafting
               <ArrowRight className="w-4 h-4 ml-2" />
             </Button>
           </Link>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card className="border-border/40 bg-card/60 overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <Sparkles className="w-24 h-24 text-accent" />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl font-headline">Recommended Next Action</CardTitle>
              <CardDescription>Our AI recommends completing your SWOT analysis to sharpen your pitch.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-muted/40 rounded-xl border border-border/40 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <PieChart className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Market Analysis & SWOT</h3>
                    <p className="text-sm text-muted-foreground">Estimated time: 2 mins with AI</p>
                  </div>
                </div>
                <Link href="/dashboard/market">
                  <Button size="sm" variant="secondary" className="bg-accent/20 text-accent hover:bg-accent/30">
                    Start Now
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="border-border/40 bg-card/60 hover:bg-card/80 transition-colors cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                   <div className="p-2 bg-primary/10 rounded-md">
                     <FileText className="w-5 h-5 text-primary" />
                   </div>
                   <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-headline font-bold mb-1">Executive Summary</h3>
                <p className="text-xs text-muted-foreground">Draft your high-level vision and goals.</p>
              </CardContent>
            </Card>
            
            <Card className="border-border/40 bg-card/60 hover:bg-card/80 transition-colors cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                   <div className="p-2 bg-accent/10 rounded-md">
                     <PieChart className="w-5 h-5 text-accent" />
                   </div>
                   <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-headline font-bold mb-1">Financial Overview</h3>
                <p className="text-xs text-muted-foreground">Projected growth and funding requirements.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <ProgressOverview sections={sections} />
          
          <Card className="border-accent/20 bg-accent/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-headline uppercase tracking-wider text-accent">Pro Tip</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">
                Try to be as specific as possible in your profile. The more detail you give the AI architect, the more tailored your SWOT analysis will be.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
