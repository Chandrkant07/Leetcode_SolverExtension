import {
  GenerateResponseParamsType,
  GenerateResponseReturnType,
  ModalInterface,
} from '../../interface/ModalInterface'
import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { generateObjectResponce } from '../utils'
import { VALID_MODELS } from '@/constants/valid_modals'

export class GeminiAI implements ModalInterface {
  name: string
  private apiKey: string = ''
  private modelName: string

  constructor(name: string, modelName: string) {
    this.name = name
    this.modelName = modelName
  }

  init(apiKey: string) {
    this.apiKey = apiKey
    // Debug logging - mask most of the API key for security
    const maskedKey = apiKey ? `${apiKey.substring(0, 5)}...${apiKey.substring(apiKey.length - 3)}` : 'EMPTY'
    console.log(`[${this.name}] Initializing with API key: ${maskedKey}`)
    console.log(`[${this.name}] API key length: ${apiKey?.length || 0}`)
  }

  async generateResponse(
    props: GenerateResponseParamsType
  ): GenerateResponseReturnType {
    try {
      const google = createGoogleGenerativeAI({
        apiKey: this.apiKey,
      })

      let data = await generateObjectResponce({
        model: google(this.modelName),
        messages: props.messages,
        systemPrompt: props.systemPrompt,
        prompt: props.prompt,
        extractedCode: props.extractedCode,
      })

      return {
        error: null,
        success: data.object,
      }
    } catch (error: any) {
      console.error(`[${this.name}] API Error:`, error)
      console.error(`[${this.name}] Error message:`, error?.message)
      console.error(`[${this.name}] Error details:`, JSON.stringify(error, null, 2))
      return { error, success: null }
    }
  }
}
