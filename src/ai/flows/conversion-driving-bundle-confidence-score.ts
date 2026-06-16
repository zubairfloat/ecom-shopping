'use server';
/**
 * @fileOverview This file defines a Genkit flow to calculate a confidence-scored match percentage
 * for product bundles, helping shoppers assess relevance.
 *
 * - conversionDrivingBundleConfidenceScore - A function that calculates the confidence score for a product bundle.
 * - ConversionDrivingBundleConfidenceScoreInput - The input type for the flow.
 * - ConversionDrivingBundleConfidenceScoreOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConversionDrivingBundleConfidenceScoreInputSchema = z.object({
  productName: z.string().describe('The name of the main product.'),
  productDescription: z.string().describe('A detailed description of the main product.'),
  bundleItems: z
    .array(
      z.object({
        name: z.string().describe('The name of an item in the bundle.'),
        description: z.string().describe('A description of an item in the bundle.'),
      })
    )
    .describe('A list of items included in the bundle.'),
});
export type ConversionDrivingBundleConfidenceScoreInput = z.infer<
  typeof ConversionDrivingBundleConfidenceScoreInputSchema
>;

const ConversionDrivingBundleConfidenceScoreOutputSchema = z.object({
  confidenceScore: z
    .number()
    .min(0)
    .max(100)
    .describe('A confidence score (0-100) indicating how well the bundle matches the main product.'),
  reasoning: z
    .string()
    .describe('A detailed explanation for the given confidence score and bundle relevance.'),
});
export type ConversionDrivingBundleConfidenceScoreOutput = z.infer<
  typeof ConversionDrivingBundleConfidenceScoreOutputSchema
>;

export async function conversionDrivingBundleConfidenceScore(
  input: ConversionDrivingBundleConfidenceScoreInput
): Promise<ConversionDrivingBundleConfidenceScoreOutput> {
  return conversionDrivingBundleConfidenceScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'conversionDrivingBundleConfidenceScorePrompt',
  input: {schema: ConversionDrivingBundleConfidenceScoreInputSchema},
  output: {schema: ConversionDrivingBundleConfidenceScoreOutputSchema},
  prompt: `You are an expert e-commerce merchandiser specializing in product bundling and customer psychology. Your task is to evaluate the relevance and appeal of a product bundle in relation to a main product.

Main Product:
Name: {{{productName}}}
Description: {{{productDescription}}}

Bundle Items:
{{#each bundleItems}}
- Name: {{{this.name}}}
  Description: {{{this.description}}}
{{/each}}

Based on the main product and the items in the bundle, assess the overall synergy, utility, and desirability of the bundle for a potential customer. Provide a confidence score from 0 (very poor match) to 100 (perfect, highly appealing match) and detailed reasoning for your score, focusing on how well the bundle drives conversion for the main product.`,
});

const conversionDrivingBundleConfidenceScoreFlow = ai.defineFlow(
  {
    name: 'conversionDrivingBundleConfidenceScoreFlow',
    inputSchema: ConversionDrivingBundleConfidenceScoreInputSchema,
    outputSchema: ConversionDrivingBundleConfidenceScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
