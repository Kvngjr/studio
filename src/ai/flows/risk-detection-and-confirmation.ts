'use server';
/**
 * @fileOverview This file implements the risk detection and confirmation flow.
 *
 * - detectAndConfirmRisk - A function that takes audio data as input, analyzes it for risk, and sends a confirmation alert.
 * - DetectAndConfirmRiskInput - The input type for the detectAndConfirmRisk function.
 * - DetectAndConfirmRiskOutput - The return type for the detectAndConfirmRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAndConfirmRiskInputSchema = z.object({audioDataUri: z.string().describe(
  "Audio data as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
)});
export type DetectAndConfirmRiskInput = z.infer<typeof DetectAndConfirmRiskInputSchema>;

const DetectAndConfirmRiskOutputSchema = z.object({
  confirmationAlertSent: z
    .boolean()
    .describe('Whether a confirmation alert was sent to the user.'),
});
export type DetectAndConfirmRiskOutput = z.infer<typeof DetectAndConfirmRiskOutputSchema>;

export async function detectAndConfirmRisk(input: DetectAndConfirmRiskInput): Promise<DetectAndConfirmRiskOutput> {
  return detectAndConfirmRiskFlow(input);
}

const riskDetectionPrompt = ai.definePrompt({
  name: 'riskDetectionPrompt',
  input: {schema: DetectAndConfirmRiskInputSchema},
  output: {schema: z.object({riskDetected: z.boolean().describe('true if risk is detected in audio, false otherwise.')})},
  prompt: `Analyze the audio data provided to detect potential emergency situations such as crashes or screams.

Audio data: {{media url=audioDataUri}}

Based on the audio analysis, determine if there is a high likelihood of an actual emergency. Set riskDetected to true if a risk is detected, and false otherwise.`,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
    ],
  }
});

const detectAndConfirmRiskFlow = ai.defineFlow(
  {
    name: 'detectAndConfirmRiskFlow',
    inputSchema: DetectAndConfirmRiskInputSchema,
    outputSchema: DetectAndConfirmRiskOutputSchema,
  },
  async input => {
    const {output} = await riskDetectionPrompt(input);

    if (output && output.riskDetected) {
      // Simulate sending a silent confirmation alert to the user.
      // In a real application, this would involve sending a push notification
      // or similar mechanism.
      console.log('Silent confirmation alert sent to the user.');
      return {confirmationAlertSent: true};
    }

    return {confirmationAlertSent: false};
  }
);
