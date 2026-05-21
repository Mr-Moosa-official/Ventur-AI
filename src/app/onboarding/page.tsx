
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, ArrowRight, ArrowLeft } from "lucide-react";
import Image from "next/image";

const STEPS = [
  {
    title: "Basic Info",
    description: "Tell us the name and industry of your future venture.",
  },
  {
    title: "Mission & Vision",
    description: "What are your primary goals for this business plan?",
  },
  {
    title: "The Product",
    description: "Describe what you're building and who it's for.",
  }
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    companyName: "",
    industryType: "",
    primaryGoals: "",
    businessDescription: "",
    targetAudience: "",
    keyProductsServices: "",
  });

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      // Save data locally and go to dashboard
      localStorage.setItem("venturai_profile", JSON.stringify(formData));
      router.push("/dashboard");
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 overflow-hidden relative">
      <div className="absolute top-10 left-10 flex items-center gap-2">
        <div className="p-1.5 bg-primary rounded-lg">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-headline font-bold">VenturAI</span>
      </div>

      <div className="grid lg:grid-cols-2 w-full max-w-6xl gap-10 items-center">
        <div className="hidden lg:block relative h-[600px] w-full rounded-2xl overflow-hidden border border-border/20 shadow-2xl animate-slide-up">
           <Image 
            src="https://picsum.photos/seed/venturai-step/600/800" 
            alt="Venture AI Strategy" 
            fill 
            className="object-cover opacity-60"
            data-ai-hint="business strategy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <div className="absolute bottom-10 left-10 right-10">
            <h2 className="text-3xl font-headline font-bold mb-4">Precision planning for tomorrow's leaders.</h2>
            <p className="text-muted-foreground text-lg">Our AI sections architect helps you transform a simple vision into a comprehensive roadmap in seconds.</p>
          </div>
        </div>

        <div className="space-y-8 animate-slide-up">
          <div className="space-y-2">
            <div className="flex gap-2 mb-4">
              {STEPS.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= step ? "bg-accent" : "bg-muted"}`} 
                />
              ))}
            </div>
            <h1 className="text-4xl font-headline font-bold">{STEPS[step].title}</h1>
            <p className="text-muted-foreground">{STEPS[step].description}</p>
          </div>

          <Card className="bg-card/40 backdrop-blur-sm border-border/40">
            <CardContent className="pt-6 space-y-4">
              {step === 0 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input 
                      id="companyName" 
                      placeholder="e.g. VenturAI Solutions" 
                      value={formData.companyName}
                      onChange={(e) => updateFormData("companyName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industryType">Industry</Label>
                    <Input 
                      id="industryType" 
                      placeholder="e.g. Tech Startup / SaaS" 
                      value={formData.industryType}
                      onChange={(e) => updateFormData("industryType", e.target.value)}
                    />
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="primaryGoals">Primary Goals</Label>
                    <Textarea 
                      id="primaryGoals" 
                      placeholder="e.g. Secure $500k seed funding, achieve product-market fit..." 
                      className="min-h-[120px]"
                      value={formData.primaryGoals}
                      onChange={(e) => updateFormData("primaryGoals", e.target.value)}
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="businessDescription">Short Description</Label>
                    <Input 
                      id="businessDescription" 
                      placeholder="One sentence about what you do" 
                      value={formData.businessDescription}
                      onChange={(e) => updateFormData("businessDescription", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="targetAudience">Target Audience</Label>
                    <Input 
                      id="targetAudience" 
                      placeholder="e.g. Small business owners" 
                      value={formData.targetAudience}
                      onChange={(e) => updateFormData("targetAudience", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="keyProducts">Key Products / Services</Label>
                    <Input 
                      id="keyProducts" 
                      placeholder="List your main offerings" 
                      value={formData.keyProductsServices}
                      onChange={(e) => updateFormData("keyProductsServices", e.target.value)}
                    />
                  </div>
                </>
              )}
            </CardContent>
            <CardFooter className="flex justify-between pt-6">
              <Button 
                variant="ghost" 
                onClick={handleBack} 
                disabled={step === 0}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              <Button onClick={handleNext} className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                {step === STEPS.length - 1 ? "Launch Dashboard" : "Next Step"}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
