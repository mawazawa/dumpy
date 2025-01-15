import { http, HttpResponse } from 'msw'

export const handlers = [
  // OpenAI handler
  http.post('https://api.openai.com/v1/chat/completions', () => {
    return HttpResponse.json({
      choices: [{ message: { content: 'Mock OpenAI response' } }]
    })
  }),

  // Anthropic handler
  http.post('https://api.anthropic.com/v1/messages', () => {
    return HttpResponse.json({
      content: [{ text: 'Mock Anthropic response' }]
    })
  }),

  // Google AI handler
  http.post('https://generativelanguage.googleapis.com/v1beta/models/*/generateContent', () => {
    return HttpResponse.json({
      candidates: [{ content: { parts: [{ text: 'Mock Google AI response' }] } }]
    })
  }),

  // File upload handler
  http.post('/api/upload', () => {
    return HttpResponse.json({ url: 'https://mock-upload-url.com/file.pdf' })
  })
]