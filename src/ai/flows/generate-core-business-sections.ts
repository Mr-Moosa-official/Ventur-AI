'use server';
/**
 * @fileOverview A Genkit flow for generating initial drafts of core business plan sections.
 *
 * - generateCoreBusinessSections - A function that handles the generation of executive summary and company description.
 * - GenerateCoreBusinessSectionsInput - The input type for the generateCoreBusinessSections function.
 * - GenerateCoreBusinessSectionsOutput - The return type for the generateCoreBusinessSections function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCoreBusinessSectionsInputSchema = z.object({
  industryType: z
    .string()
    .describe(
      'The industry type of the business (e.g., "Tech Startup", "Restaurant", "E-commerce").'
    ),
  companyName: z
    .string()
    .describe('The name of the company (e.g., "VenturAI Solutions").'),
  primaryGoals: z
    .string()
    .describe(
      'The primary goals for the business plan (e.g., "Secure funding for expansion, launch new product line, achieve 10% market share").'
    ),
});
export type GenerateCoreBusinessSectionsInput = z.infer<
  typeof GenerateCoreBusinessSectionsInputSchema
>;

const GenerateCoreBusinessSectionsOutputSchema = z.object({
  executiveSummary: z.string().describe('A concise overview of the business plan.'),
  companyDescription: z
    .string()
    .describe('A detailed description of the company.'),
});
export type GenerateCoreBusinessSectionsOutput = z.infer<
  typeof GenerateCoreBusinessSectionsOutputSchema
>;

export async function generateCoreBusinessSections(
  input: GenerateCoreBusinessSectionsInput
): Promise<GenerateCoreBusinessSectionsOutput> {
  return generateCoreBusinessSectionsFlow(input);
}

const businessPlanPrompt = ai.definePrompt({
  name: 'generateCoreBusinessSectionsPrompt',
  input: {schema: GenerateCoreBusinessSectionsInputSchema},
  output: {schema: GenerateCoreBusinessSectionsOutputSchema},
  prompt: `You are an AI business plan generator. Your task is to create initial drafts of key business plan sections.

Generate a professional and compelling Executive Summary and Company Description based on the following information:

Company Name: {{{companyName}}}
Industry Type: {{{industryType}}}
Primary Goals: {{{primaryGoals}}}

---

Executive Summary:
Provide a concise overview of the business plan, highlighting the company's mission, products/services, target market, competitive advantages, and financial objectives. This section should be engaging and persuasive.

Company Description:
Detail the company's legal structure, mission statement, vision, values, history, current status, products/services offered, and the target market. Explain what the company does and why it exists.

Ensure both sections are well-structured, clear, and professional.`,
});

const generateCoreBusinessSectionsFlow = ai.defineFlow(
  {
    name: 'generateCoreBusinessSectionsFlow',
    inputSchema: GenerateCoreBusinessSectionsInputSchema,
    outputSchema: GenerateCoreBusinessSectionsOutputSchema,
  },
  async (input) => {
    const {output} = await businessPlanPrompt(input);
    if (!output) {
      throw new Error('Failed to generate business plan sections.');
    }
    return output;
  }
);
