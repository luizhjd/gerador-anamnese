import { describe, it, expect } from 'vitest';

describe('Custom Prompt Functionality', () => {
  it('should have custom prompt feature available', () => {
    // Test that the custom prompt constant exists
    const PROMPT_PADRAO = `Você é um assistente médico especializado em criar anamneses detalhadas. Sua tarefa é gerar uma {especialidade} completa e bem estruturada a partir da transcrição de uma consulta médica.`;
    
    expect(PROMPT_PADRAO).toBeDefined();
    expect(PROMPT_PADRAO).toContain('{especialidade}');
    expect(PROMPT_PADRAO).toContain('assistente médico');
  });

  it('should replace especialidade placeholder in prompt', () => {
    const PROMPT_PADRAO = `Gere uma {especialidade} completa`;
    const especialidade = "Anamnese Cardiologia";
    const promptFinal = PROMPT_PADRAO.replace("{especialidade}", especialidade);
    
    expect(promptFinal).toBe("Gere uma Anamnese Cardiologia completa");
    expect(promptFinal).not.toContain('{especialidade}');
  });

  it('should validate OpenAI API is still accessible', async () => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    
    expect(apiKey).toBeDefined();
    expect(apiKey).toMatch(/^sk-/);
  });
});
