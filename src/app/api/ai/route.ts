import { defineNextJsHandler } from '@genkit-ai/next';
import '@/ai/flows/risk-detection-and-confirmation';

// This exports a handler that will serve all defined Genkit flows.
// The risk detection flow will be available at /api/ai/detectAndConfirmRiskFlow
export const POST = defineNextJsHandler();
