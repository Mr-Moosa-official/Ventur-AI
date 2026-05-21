
export type BusinessPlanSection = {
  id: string;
  title: string;
  content: string;
  isComplete: boolean;
  type: 'executive_summary' | 'company_description' | 'market_analysis' | 'financial_overview' | 'swot_analysis' | 'competitors';
};

export type BusinessProfile = {
  companyName: string;
  industryType: string;
  primaryGoals: string;
  businessDescription: string;
  targetAudience: string;
  keyProductsServices: string;
};

export type BusinessPlan = {
  profile: BusinessProfile;
  sections: BusinessPlanSection[];
};
