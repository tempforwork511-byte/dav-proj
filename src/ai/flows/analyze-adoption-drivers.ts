'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the drivers of renewable energy adoption.
 *
 * The flow uses an LLM to identify correlations between various factors (policy, cost, GDP, investment) and renewable energy adoption rates.
 *
 * - analyzeAdoptionDrivers - A function that initiates the analysis and returns insights.
 * - AnalyzeAdoptionDriversInput - The input type for the analyzeAdoptionDrivers function.
 * - AnalyzeAdoptionDriversOutput - The return type for the analyzeAdoptionDrivers function.
 */

import {ai} from '@/ai/genkit';
import {getRenewableEnergyData} from '@/ai/tools/get-renewable-energy-data';
import {z} from 'genkit';

const AnalyzeAdoptionDriversInputSchema = z.object({
  country: z.string().describe('The country to analyze.'),
  factors: z
    .array(z.string())
    .describe(
      'A list of factors to consider for correlation analysis (e.g., policy, cost, GDP, investment).'
    ),
  timePeriod: z.string().describe('The time period to analyze (e.g., 2015-2025).'),
  data: z.any().describe('The data to analyze.'),
});
export type AnalyzeAdoptionDriversInput = z.infer<typeof AnalyzeAdoptionDriversInputSchema>;

const AnalyzeAdoptionDriversOutputSchema = z.object({
  insights: z.string().describe('Insights into the correlations between factors and renewable energy adoption rates.'),
});
export type AnalyzeAdoptionDriversOutput = z.infer<typeof AnalyzeAdoptionDriversOutputSchema>;

export async function analyzeAdoptionDrivers(
  input: AnalyzeAdoptionDriversInput
): Promise<AnalyzeAdoptionDriversOutput> {
  return analyzeAdoptionDriversFlow(input);
}

const analyzeAdoptionDriversPrompt = ai.definePrompt({
  name: 'analyzeAdoptionDriversPrompt',
  input: {schema: AnalyzeAdoptionDriversInputSchema},
  output: {schema: AnalyzeAdoptionDriversOutputSchema},
  tools: [getRenewableEnergyData],
  prompt: `You are an expert in renewable energy adoption trends.
  Analyze the correlation between the following factors and renewable energy adoption rates in {{country}} during the time period {{timePeriod}}:
  Factors: {{factors}}
  Use the getRenewableEnergyData tool to get the data for your analysis.
  Provide insights into which factors appear to be most strongly associated with renewable energy adoption.
  Indicate any potential causal relationships or confounding variables.
`,
});

const analyzeAdoptionDriversFlow = ai.defineFlow(
  {
    name: 'analyzeAdoptionDriversFlow',
    inputSchema: AnalyzeAdoptionDriversInputSchema,
    outputSchema: AnalyzeAdoptionDriversOutputSchema,
  },
  async input => {
    const {output} = await analyzeAdoptionDriversPrompt(input);
    return output!;
  }
);
