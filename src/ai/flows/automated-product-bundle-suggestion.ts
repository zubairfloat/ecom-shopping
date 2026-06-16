
'use server';
/**
 * @fileOverview This file implements a Genkit flow that suggests product bundles based on a shopper's current product view or shopping cart items.
 *
 * - automatedProductBundleSuggestion - A function that handles the product bundle suggestion process.
 * - AutomatedProductBundleSuggestionInput - The input type for the automatedProductBundleSuggestion function.
 * - AutomatedProductBundleSuggestionOutput - The return type for the automatedProductBundleSuggestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProductSchema = z.object({
  id: z.string().describe('The unique identifier for the product.'),
  name: z.string().describe('The name of the product.'),
  description: z.string().describe('A brief description of the product.'),
  category: z.string().describe('The category the product belongs to (e.g., Electronics, Apparel, Home Goods).'),
  price: z.number().describe('The price of the product.'),
});

const CartItemSchema = z.object({
  productId: z.string().describe('The unique identifier for the product in the cart.'),
  productName: z.string().describe('The name of the product in the cart.'),
  quantity: z.number().int().positive().describe('The quantity of this product in the cart.'),
  price: z.number().describe('The price of a single unit of this product.'),
});

const AutomatedProductBundleSuggestionInputSchema = z.object({
  currentProduct: ProductSchema.optional().describe('Details of the product the shopper is currently viewing.'),
  cartItems: z.array(CartItemSchema).optional().describe('A list of products currently in the shopper\'s cart.'),
  productCatalog: z.array(ProductSchema).describe('The full catalog of available products to choose from for bundles.'),
});
export type AutomatedProductBundleSuggestionInput = z.infer<typeof AutomatedProductBundleSuggestionInputSchema>;

const SuggestedBundleSchema = z.object({
  bundleName: z.string().describe('A descriptive name for the suggested product bundle.'),
  description: z.string().describe('A brief explanation of why this bundle is relevant and beneficial to the shopper.'),
  products: z.array(z.object({
    productId: z.string().describe('The unique identifier for a product in the bundle.'),
    productName: z.string().describe('The name of a product in the bundle.'),
  })).min(2).max(4).describe('A list of 2 to 4 products included in this bundle. Products must come from the provided product catalog.'),
  confidenceScore: z.number().min(0.0).max(1.0).describe('A score from 0.0 to 1.0 indicating how confident the AI is that this bundle is relevant and attractive to the shopper.'),
});

const AutomatedProductBundleSuggestionOutputSchema = z.object({
  suggestedBundles: z.array(SuggestedBundleSchema).max(3).describe('An array of up to 3 suggested product bundles.'),
});
export type AutomatedProductBundleSuggestionOutput = z.infer<typeof AutomatedProductBundleSuggestionOutputSchema>;

export async function automatedProductBundleSuggestion(input: AutomatedProductBundleSuggestionInput): Promise<AutomatedProductBundleSuggestionOutput> {
  return automatedProductBundleSuggestionFlow(input);
}

const automatedProductBundleSuggestionPrompt = ai.definePrompt({
  name: 'automatedProductBundleSuggestionPrompt',
  input: { schema: AutomatedProductBundleSuggestionInputSchema },
  output: { schema: AutomatedProductBundleSuggestionOutputSchema },
  prompt: `You are a Commerce Intelligence Engine. Your goal is to analyze a shopper's current context and suggest highly relevant product bundles from the provided product catalog to encourage additional purchases and enhance the shopping experience.

Consider the following information:

{{#if currentProduct}}
Current Product Being Viewed:
ID: {{{currentProduct.id}}}
Name: {{{currentProduct.name}}}
Category: {{{currentProduct.category}}}
Description: {{{currentProduct.description}}}
Price: \${{{currentProduct.price}}}
{{/if}}

{{#if cartItems}}
Items currently in the shopping cart:
{{#each cartItems}}
- ID: {{{this.productId}}}, Name: {{{this.productName}}}, Quantity: {{{this.quantity}}}, Price: \${{{this.price}}}
{{/each}}
{{/if}}

Available Product Catalog (use these products for bundles):
{{#each productCatalog}}
- ID: {{{this.id}}}, Name: {{{this.name}}}, Category: {{{this.category}}}, Description: {{{this.description}}}, Price: \${{{this.price}}}
{{/each}}

Based on the shopper's context (current product or cart items) and the available product catalog, suggest up to 3 contextually relevant product bundles. Each bundle should consist of 2-4 complementary products. For each suggested bundle, provide a descriptive name, a brief explanation of why it's a good bundle, and a confidence score (from 0.0 to 1.0) indicating how relevant and attractive you believe the bundle is. Only use products from the 'Available Product Catalog'. Ensure product IDs in bundles match those in the catalog.

Strictly adhere to the following JSON output format:

\`\`\`json
{{{_output_schema}}}
\`\`\`
`,
});

const automatedProductBundleSuggestionFlow = ai.defineFlow(
  {
    name: 'automatedProductBundleSuggestionFlow',
    inputSchema: AutomatedProductBundleSuggestionInputSchema,
    outputSchema: AutomatedProductBundleSuggestionOutputSchema,
  },
  async (input) => {
    const { output } = await automatedProductBundleSuggestionPrompt(input);
    if (!output) {
      throw new Error('Failed to generate product bundle suggestions.');
    }
    return output;
  }
);
