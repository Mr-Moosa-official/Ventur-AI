
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Zap, ArrowRight, Shield, Globe, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-primary rounded-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-headline font-bold tracking-tight">VenturAI</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="#features" className="hover:text-accent transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-accent transition-colors">Pricing</Link>
          <Link href="#about" className="hover:text-accent transition-colors">About</Link>
        </div>
        <Link href="/onboarding">
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Get Started</Button>
        </Link>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-4xl text-center space-y-8 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider">
             <Star className="w-3 h-3" />
             AI-Powered Planning
          </div>
          <h1 className="text-6xl md:text-8xl font-headline font-bold leading-tight">
            Draft your future with <span className="text-accent">Precision.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The intelligent architect for entrepreneurs. Generate comprehensive business plans, SWOT analyses, and market landscapes in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/onboarding">
              <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 rounded-full gap-2">
                Build My Plan Now
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-border/60 hover:bg-muted/40 rounded-full">
              View Sample Plan
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-32 w-full animate-slide-up" style={{ animationDelay: '0.2s' }}>
           <div className="p-8 rounded-3xl bg-card/40 border border-border/40 backdrop-blur-sm space-y-4">
             <div className="p-3 bg-accent/10 rounded-2xl w-fit">
               <Zap className="w-6 h-6 text-accent" />
             </div>
             <h3 className="text-xl font-headline font-bold">Section Architect</h3>
             <p className="text-muted-foreground leading-relaxed">Let AI draft professional Executive Summaries and financial goals based on your vision.</p>
           </div>
           
           <div className="p-8 rounded-3xl bg-card/40 border border-border/40 backdrop-blur-sm space-y-4">
             <div className="p-3 bg-primary/10 rounded-2xl w-fit">
               <Globe className="w-6 h-6 text-primary" />
             </div>
             <h3 className="text-xl font-headline font-bold">Market Intelligence</h3>
             <p className="text-muted-foreground leading-relaxed">Dynamic SWOT and competitive analysis generated using current industry trends and data.</p>
           </div>

           <div className="p-8 rounded-3xl bg-card/40 border border-border/40 backdrop-blur-sm space-y-4">
             <div className="p-3 bg-white/5 rounded-2xl w-fit">
               <Shield className="w-6 h-6 text-white" />
             </div>
             <h3 className="text-xl font-headline font-bold">Ready to Launch</h3>
             <p className="text-muted-foreground leading-relaxed">Instantly export your plan into a professional PDF format ready for investors and banks.</p>
           </div>
        </div>
      </main>

      <footer className="p-10 border-t border-border/20 text-center text-sm text-muted-foreground">
        <p>© 2024 VenturAI. Built for future founders.</p>
      </footer>
    </div>
  );
}
