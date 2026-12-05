export const ALLOWED_RISK_LEVELS = [
  'High Risk',
  'Suspicious',
  'No Clear Red Flags',
]

export const MAX_CONVERSATION_CHARS = 8000
export const MAX_CALL_CHARS = 5000
export const MAX_COMBINED_CHARS = 10000
export const MIN_MEANINGFUL_CHARS = 10

export function countMeaningfulChars(text) {
  return text.replace(/[\s\p{P}\p{S}]/gu, '').length
}

export function validateSituationForm(conversationText, callDescription) {
  const trimmedConversation = conversationText.trim()
  const trimmedCall = callDescription.trim()

  if (!trimmedConversation && !trimmedCall) {
    return 'Please paste a suspicious conversation or describe a suspicious phone call before analysing.'
  }

  if (trimmedConversation.length > MAX_CONVERSATION_CHARS) {
    return `The pasted conversation is too long (maximum ${MAX_CONVERSATION_CHARS.toLocaleString()} characters). Please shorten it and try again.`
  }

  if (trimmedCall.length > MAX_CALL_CHARS) {
    return `The phone call description is too long (maximum ${MAX_CALL_CHARS.toLocaleString()} characters). Please shorten it and try again.`
  }

  if (trimmedConversation.length + trimmedCall.length > MAX_COMBINED_CHARS) {
    return `Combined submission is too long (maximum ${MAX_COMBINED_CHARS.toLocaleString()} characters). Please shorten it and try again.`
  }

  const meaningfulLength =
    countMeaningfulChars(trimmedConversation) +
    countMeaningfulChars(trimmedCall)

  if (meaningfulLength < MIN_MEANINGFUL_CHARS) {
    return 'Please include at least a short sentence or a few clear details (minimum 10 letters or numbers) so the situation can be reviewed.'
  }

  return ''
}

export function validateAnalysisResponse(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { valid: false, error: 'Analysis response is missing or invalid.' }
  }

  if (!ALLOWED_RISK_LEVELS.includes(payload.riskLevel)) {
    return { valid: false, error: 'Analysis response has an invalid risk level.' }
  }

  if (
    typeof payload.summary !== 'string' ||
    !payload.summary.trim() ||
    typeof payload.nextSafeMove !== 'string' ||
    !payload.nextSafeMove.trim() ||
    typeof payload.uncertainty !== 'string' ||
    !payload.uncertainty.trim()
  ) {
    return {
      valid: false,
      error: 'Analysis response is missing required summary or safety fields.',
    }
  }

  if (
    !Array.isArray(payload.detectedTactics) ||
    !Array.isArray(payload.pressureTimeline) ||
    !Array.isArray(payload.whatNotToDo) ||
    !Array.isArray(payload.verificationGuidance)
  ) {
    return {
      valid: false,
      error: 'Analysis response lists have an invalid structure.',
    }
  }

  const detectedTactics = []
  for (const item of payload.detectedTactics) {
    if (
      !item ||
      typeof item !== 'object' ||
      typeof item.tactic !== 'string' ||
      !item.tactic.trim() ||
      typeof item.explanation !== 'string' ||
      !item.explanation.trim() ||
      typeof item.evidence !== 'string' ||
      !item.evidence.trim()
    ) {
      return {
        valid: false,
        error: 'A detected tactic entry is missing required fields.',
      }
    }
    detectedTactics.push({
      tactic: item.tactic.trim(),
      explanation: item.explanation.trim(),
      evidence: item.evidence.trim(),
    })
  }

  const pressureTimeline = []
  for (let i = 0; i < payload.pressureTimeline.length; i += 1) {
    const item = payload.pressureTimeline[i]
    if (
      !item ||
      typeof item !== 'object' ||
      typeof item.stage !== 'string' ||
      !item.stage.trim() ||
      typeof item.tactic !== 'string' ||
      !item.tactic.trim() ||
      typeof item.description !== 'string' ||
      !item.description.trim() ||
      typeof item.evidence !== 'string' ||
      !item.evidence.trim()
    ) {
      return {
        valid: false,
        error: 'A pressure timeline entry is missing required fields.',
      }
    }
    pressureTimeline.push({
      step: typeof item.step === 'number' ? item.step : i + 1,
      stage: item.stage.trim(),
      tactic: item.tactic.trim(),
      description: item.description.trim(),
      evidence: item.evidence.trim(),
    })
  }

  const whatNotToDo = payload.whatNotToDo
    .filter((item) => typeof item === 'string' && item.trim())
    .map((item) => item.trim())

  const verificationGuidance = payload.verificationGuidance
    .filter((item) => typeof item === 'string' && item.trim())
    .map((item) => item.trim())

  if (whatNotToDo.length === 0 || verificationGuidance.length === 0) {
    return {
      valid: false,
      error: 'Analysis response is missing safety or verification guidance.',
    }
  }

  return {
    valid: true,
    data: {
      isSampleDemo: Boolean(payload.isSampleDemo),
      riskLevel: payload.riskLevel,
      summary: payload.summary.trim(),
      detectedTactics,
      pressureTimeline,
      nextSafeMove: payload.nextSafeMove.trim(),
      whatNotToDo,
      verificationGuidance,
      uncertainty: payload.uncertainty.trim(),
    },
  }
}
