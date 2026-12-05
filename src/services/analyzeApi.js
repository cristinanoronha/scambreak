import { validateAnalysisResponse } from '../utils/validateAnalysis.js'

export async function analyzeSituation(
  { conversationText, callDescription, category },
  { signal } = {},
) {
  let response
  try {
    response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        conversationText,
        callDescription,
        category,
      }),
      signal,
    })
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw err
    }
    throw new Error(
      'Unable to reach the analysis server. Please check your connection and try again.',
    )
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    throw new Error(
      data?.error ||
        'Unable to complete the analysis right now. Please try again.',
    )
  }

  const validation = validateAnalysisResponse(data)
  if (!validation.valid) {
    throw new Error(
      'The analysis response was incomplete or unexpected. Please try again.',
    )
  }

  return {
    ...validation.data,
    isSampleDemo: false,
  }
}
