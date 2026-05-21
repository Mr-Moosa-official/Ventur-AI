'use server';
/**
 * @fileOverview A Genkit flow for generating a draft of a SWOT analysis and competitive landscape.
 *
 * - generateMarketAnalysis - A function that handles the generation process.
 * - GenerateMarketAnalysisInput - The input type for the generateMarketAnalysis function.
 * - GenerateMarketAnalysisOutput - The return type for the generateMarketAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketAnalysisInputSchema = z.object({
  businessName: z.string().describe('The name of the business.'),
  industry: z.string().describe('The industry the business operates in.'),
  businessDescription: z
    .string()
    .describe('A brief description of the business.'),
  targetAudience: z
    .string()
    .describe('The primary target audience for the business.'),
  keyProductsServices: z
    .string()
    .describe('The main products or services offered by the business.'),
});
export type GenerateMarketAnalysisInput = z.infer<
  typeof GenerateMarketAnalysisInputSchema
>;

const GenerateMarketAnalysisOutputSchema = z.object({
  swotAnalysis: z.object({
    strengths: z.array(z.string()).describe('List of internal strengths.'),
    weaknesses: z.array(z.string()).describe('List of internal weaknesses.'),
    opportunities: z
      .array(z.string())
      .describe('List of external opportunities.'),
    threats: z.array(z.string()).describe('List of external threats.'),
  }),
  competitiveLandscape: z.object({
    mainCompetitors: z
      .array(z.string())
      .describe('List of primary competitors.'),
    competitiveAdvantages: z
      .array(z.string())
      .describe('List of key competitive advantages.'),
    marketTrends: z
      .array(z.string())
      .describe('List of relevant market trends and insights.'),
  }),
});
export type GenerateMarketAnalysisOutput = z.infer<
  typeof GenerateMarketAnalysisOutputSchema
>;

export async function generateMarketAnalysis(
  input: GenerateMarketAnalysisInput
): Promise<GenerateMarketAnalysisOutput> {
  return generateMarketAnalysisFlow(input);
}

const generateMarketAnalysisPrompt = ai.definePrompt({
  name: 'generateMarketAnalysisPrompt',
  input: { schema: GenerateMarketAnalysisInputSchema },
  output: { schema: GenerateMarketAnalysisOutputSchema },
  prompt: `You are an expert market analyst. Your task is to generate a comprehensive SWOT analysis and competitive landscape for a business based on the provided details.

Business Name: {{{businessName}}}
Industry: {{{industry}}}
Business Description: {{{businessDescription}}}
Target Audience: {{{targetAudience}}}
Key Products/Services: {{{keyProductsServices}}}

Based on this information, provide:
1. A detailed SWOT analysis (Strengths, Weaknesses, Opportunities, Threats).
2. A competitive landscape analysis including main competitors, competitive advantages, and relevant market trends.

Ensure the output is a valid JSON object matching the GenerateMarketAnalysisOutputSchema.`,
});

const generateMarketAnalysisFlow = ai.defineFlow(
  {
    name: 'generateMarketAnalysisFlow',
    inputSchema: GenerateMarketAnalysisInputSchema,
    outputSchema: GenerateMarketAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await generateMarketAnalysisPrompt(input);
    return output!;
  }
);
