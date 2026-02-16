/**
 * List of valid models that can be used in the application.
 */
export const VALID_MODELS = [
  {
    model: 'gpt-3.5-turbo',
    name: 'openai_3.5_turbo',
    display: 'GPT-3.5 Turbo',
  },
  {
    model: 'gpt-4o',
    name: 'openai_4o',
    display: 'GPT-4 Optimized',
  },
  {
    model: 'gemini-1.5-flash',
    name: 'gemini_1.5_flash',
    display: 'Gemini 1.5 Flash',
  },
  {
    model: 'gemini-1.5-pro',
    name: 'gemini_1.5_pro',
    display: 'Gemini 1.5 Pro',
  },
  {
    model: 'gemini-1.0-pro',
    name: 'gemini_1.0_pro',
    display: 'Gemini 1.0 Pro',
  },
]

/**
 * Type of valid models that can be used in the application.
 */
export type ValidModel = 'openai_3.5_turbo' | 'openai_4o' | 'gemini_1.5_flash' | 'gemini_1.5_pro' | 'gemini_1.0_pro'
