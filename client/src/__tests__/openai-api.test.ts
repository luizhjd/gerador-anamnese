import { describe, it, expect } from 'vitest';

describe('OpenAI API Integration', () => {
  it('should validate OpenAI API key', async () => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    
    expect(apiKey).toBeDefined();
    expect(apiKey).toMatch(/^sk-/);
    
    // Test API connection with a minimal request
    const response = await fetch('https://api.openai.com/v1/models', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });
    
    expect(response.ok).toBe(true);
    const data = await response.json();
    expect(data.data).toBeDefined();
    expect(Array.isArray(data.data)).toBe(true);
  }, 10000); // 10 second timeout for API call
});
