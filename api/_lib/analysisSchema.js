export const ALLOWED_RISK_LEVELS = [
  'High Risk',
  'Suspicious',
  'No Clear Red Flags',
]

export const ALLOWED_CATEGORIES = [
  'Digital arrest / Fake authority',
  'Romance scam',
  'Blackmail / Sextortion',
  'Family emergency',
  'Financial coercion',
  'Other / Not sure',
]

export const MAX_CONVERSATION_CHARS = 8000
export const MAX_CALL_CHARS = 5000
export const MAX_COMBINED_CHARS = 10000
export const MIN_MEANINGFUL_CHARS = 10

export function countMeaningfulChars(text) {
  return text.replace(/[\s\p{P}\p{S}]/gu, '').length
}

export function validateAnalyzeRequestBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Request body must be a JSON object.' }
  }

  const rawConversation = body.conversationText ?? ''
  const rawCall = body.callDescription ?? ''
  const rawCategory = body.category ?? ''

  if (
    typeof rawConversation !== 'string' ||
    typeof rawCall !== 'string' ||
    typeof rawCategory !== 'string'
  ) {
    return {
      ok: false,
      error: 'Submitted text fields and category must be strings.',
    }
  }

  const conversationText = rawConversation.trim()
  const callDescription = rawCall.trim()
  const category = rawCategory.trim()

  if (category && !ALLOWED_CATEGORIES.includes(category)) {
    return {
      ok: false,
      error: 'Selected category is not recognized.',
    }
  }

  if (!conversationText && !callDescription) {
    return {
      ok: false,
      error:
        'Please paste a suspicious conversation or describe a suspicious phone call.',
    }
  }

  if (
    conversationText.length > MAX_CONVERSATION_CHARS ||
    callDescription.length > MAX_CALL_CHARS ||
    conversationText.length + callDescription.length > MAX_COMBINED_CHARS
  ) {
    return {
      ok: false,
      error: `Submission is too long. Please keep total text under ${MAX_COMBINED_CHARS.toLocaleString()} characters.`,
    }
  }

  const meaningfulCount =
    countMeaningfulChars(conversationText) +
    countMeaningfulChars(callDescription)

  if (meaningfulCount < MIN_MEANINGFUL_CHARS) {
    return {
      ok: false,
      error:
        'Please provide a bit more detail (at least 10 letters or numbers) so the situation can be analysed.',
    }
  }

  return {
    ok: true,
    data: {
      conversationText,
      callDescription,
      category,
    },
  }
}

export const ANALYSIS_RESPONSE_JSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    riskLevel: {
      type: 'string',
      enum: ALLOWED_RISK_LEVELS,
      description:
        'Overall hook-stage manipulation risk: High Risk, Suspicious, or No Clear Red Flags.',
    },
    summary: {
      type: 'string',
      description:
        'Brief plain-English summary of why the situation received its riskLevel.',
    },
    detectedTactics: {
      type: 'array',
      description:
        'Only tactics clearly supported by exact evidence from the submitted input. Empty array if none.',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          tactic: {
            type: 'string',
            description: 'Name of the psychological manipulation tactic.',
          },
          explanation: {
            type: 'string',
            description:
              'Simple English explanation of how this tactic pressures the person.',
          },
          evidence: {
            type: 'string',
            description:
              'Exact quote or direct detail from the submitted input supporting this tactic.',
          },
        },
        required: ['tactic', 'explanation', 'evidence'],
      },
    },
    pressureTimeline: {
      type: 'array',
      description:
        'Chronological stages strictly supported by the submitted input. Do not invent stages. Empty array if no progression is present.',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          step: {
            type: 'integer',
            description: 'Sequential step number starting at 1.',
          },
          stage: {
            type: 'string',
            description: 'Short label for this stage.',
          },
          tactic: {
            type: 'string',
            description: 'Manipulation tactic used at this stage.',
          },
          description: {
            type: 'string',
            description: 'Brief plain-English description of what occurred.',
          },
          evidence: {
            type: 'string',
            description:
              'Supporting quote or detail directly from the submitted input.',
          },
        },
        required: ['step', 'stage', 'tactic', 'description', 'evidence'],
      },
    },
    nextSafeMove: {
      type: 'string',
      description:
        'The single most important immediate practical safety action the person should take right now.',
    },
    whatNotToDo: {
      type: 'array',
      description: 'Concrete actions the person should avoid taking.',
      items: { type: 'string' },
    },
    verificationGuidance: {
      type: 'array',
      description:
        'Practical, independent ways to verify the claim safely without contacting the sender.',
      items: { type: 'string' },
    },
    uncertainty: {
      type: 'string',
      description:
        'Honest note on limitations, missing context, or what cannot be confirmed from text alone.',
    },
  },
  required: [
    'riskLevel',
    'summary',
    'detectedTactics',
    'pressureTimeline',
    'nextSafeMove',
    'whatNotToDo',
    'verificationGuidance',
    'uncertainty',
  ],
}

export function validateAndNormalizeAnalysis(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return null
  }

  if (!ALLOWED_RISK_LEVELS.includes(payload.riskLevel)) {
    return null
  }

  if (
    typeof payload.summary !== 'string' ||
    !payload.summary.trim() ||
    typeof payload.nextSafeMove !== 'string' ||
    !payload.nextSafeMove.trim() ||
    typeof payload.uncertainty !== 'string' ||
    !payload.uncertainty.trim()
  ) {
    return null
  }

  if (
    !Array.isArray(payload.detectedTactics) ||
    !Array.isArray(payload.pressureTimeline) ||
    !Array.isArray(payload.whatNotToDo) ||
    !Array.isArray(payload.verificationGuidance)
  ) {
    return null
  }

  const detectedTactics = []
  for (const item of payload.detectedTactics) {
    if (!item || typeof item !== 'object') return null
    if (
      typeof item.tactic !== 'string' ||
      !item.tactic.trim() ||
      typeof item.explanation !== 'string' ||
      !item.explanation.trim() ||
      typeof item.evidence !== 'string' ||
      !item.evidence.trim()
    ) {
      return null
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
    if (!item || typeof item !== 'object') return null
    if (
      typeof item.stage !== 'string' ||
      !item.stage.trim() ||
      typeof item.tactic !== 'string' ||
      !item.tactic.trim() ||
      typeof item.description !== 'string' ||
      !item.description.trim() ||
      typeof item.evidence !== 'string' ||
      !item.evidence.trim()
    ) {
      return null
    }
    pressureTimeline.push({
      step: i + 1,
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
    return null
  }

  return {
    riskLevel: payload.riskLevel,
    summary: payload.summary.trim(),
    detectedTactics,
    pressureTimeline,
    nextSafeMove: payload.nextSafeMove.trim(),
    whatNotToDo,
    verificationGuidance,
    uncertainty: payload.uncertainty.trim(),
  }
}
