
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  /**
   * Gera uma resposta inteligente baseada no contexto da conversa.
   */
  async generateAIResponse(
    systemInstruction: string,
    history: { role: 'user' | 'model', parts: { text: string }[] }[],
    message: string
  ) {
    // Verificação básica de existência da chave
    if (!process.env.API_KEY) {
      return "Olá! Notei que sua chave de API não está configurada ou expirou. Por favor, clique no botão de status da API no topo para reconectar.";
    }

    try {
      // Criar instância logo antes da chamada para garantir que pegamos a chave atualizada do processo
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...history, { role: 'user', parts: [{ text: message }] }],
        config: {
          systemInstruction: systemInstruction + " Responda de forma curta, profissional e em português do Brasil.",
          temperature: 0.8,
          topK: 40,
          topP: 0.95,
        },
      });

      return response.text || "Entendi sua solicitação, mas tive dificuldade em gerar uma resposta agora. Como posso ajudar?";
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      
      // Se o erro for de entidade não encontrada ou autenticação, avisar o usuário
      if (error.message?.includes("Requested entity was not found") || error.status === 401 || error.status === 403) {
        return "Erro de Autenticação: Por favor, tente reconectar sua API Key clicando no status 'OFFLINE' no topo da página.";
      }
      
      return "Olá! Estamos com uma pequena instabilidade técnica no meu módulo de IA. Posso te ajudar de outra forma?";
    }
  }
}

export const geminiService = new GeminiService();
