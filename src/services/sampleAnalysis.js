export const SITUATION_CATEGORIES = [
  'Digital arrest / Fake authority',
  'Romance scam',
  'Blackmail / Sextortion',
  'Family emergency',
  'Financial coercion',
  'Other / Not sure',
]

export const RISK_LEVELS = ['No Clear Red Flags', 'Suspicious', 'High Risk']

/**
 * Fixed demonstration dataset used only as an explicit, clearly labelled sample demo.
 * Never presented as live AI analysis.
 */
export const SAMPLE_ANALYSIS = {
  isSampleDemo: true,
  riskLevel: 'High Risk',
  summary:
    'In this demonstration scenario, the combination of impersonated law enforcement, a 30-minute arrest threat, forced secrecy, and a demand for a "refundable" transfer strongly matches high-risk hook-stage manipulation.',
  detectedTactics: [
    {
      tactic: 'False Authority & Impersonation',
      explanation:
        'The speaker claims to represent an official enforcement or bank fraud department to make you comply without questioning.',
      evidence:
        '"This is Inspector Sharma from Cyber Crime. A parcel with illegal items was linked to your ID."',
    },
    {
      tactic: 'Fear & Intimidation',
      explanation:
        'Threatening immediate arrest, frozen accounts, or criminal charges triggers panic so you focus on avoiding trouble rather than verifying facts.',
      evidence:
        '"An arrest warrant will be issued within 30 minutes unless you cooperate right now."',
    },
    {
      tactic: 'Secrecy & Isolation',
      explanation:
        'Forbidding you from hanging up or speaking to family stops anyone else from spotting the scam.',
      evidence:
        '"Stay on this video call and do not inform anyone—this is a confidential investigation."',
    },
    {
      tactic: 'Urgency & Financial Coercion',
      explanation:
        'Forcing an immediate transfer under a fake deadline prevents you from checking through official channels.',
      evidence:
        '"Transfer a refundable verification deposit now to clear your account before the court order."',
    },
  ],
  pressureTimeline: [
    {
      step: 1,
      stage: 'Authority Hook',
      tactic: 'False Authority & Impersonation',
      description:
        'Caller opens with an official-sounding title and claims your identity is linked to an urgent investigation.',
      evidence:
        '"This is Inspector Sharma from Cyber Crime. A parcel with illegal items was linked to your ID."',
    },
    {
      step: 2,
      stage: 'Fear Escalation',
      tactic: 'Fear & Intimidation',
      description:
        'Threatens an imminent arrest warrant to raise stress and reduce careful thinking.',
      evidence:
        '"An arrest warrant will be issued within 30 minutes unless you cooperate right now."',
    },
    {
      step: 3,
      stage: 'Isolation Control',
      tactic: 'Secrecy & Isolation',
      description:
        'Demands continuous contact and secrecy so you cannot ask a family member or official office.',
      evidence:
        '"Stay on this video call and do not inform anyone—this is a confidential investigation."',
    },
    {
      step: 4,
      stage: 'Financial Demand',
      tactic: 'Urgency & Financial Coercion',
      description:
        'Pushes for an immediate payment framed as a temporary or refundable verification step.',
      evidence:
        '"Transfer a refundable verification deposit now to clear your account before the court order."',
    },
  ],
  nextSafeMove:
    'Disconnect the call or stop replying immediately, and take 10 minutes away from the screen before doing anything.',
  whatNotToDo: [
    'Do not send money, gift cards, cryptocurrency, or "verification deposits."',
    'Do not share one-time passcodes (OTPs), banking details, or ID documents.',
    'Do not stay on a forced video call or install screen-sharing apps.',
    'Do not call back phone numbers or click links provided inside the suspicious message.',
  ],
  verificationGuidance: [
    'Independently look up the official phone number or website of your bank or local police—never use numbers given by the caller.',
    'Speak aloud to a trusted friend or family member about what just happened before taking any action.',
    'If you already shared banking details or sent money, contact your bank immediately using the number on the back of your card.',
  ],
  uncertainty:
    'Sample uncertainty note: Text or call summaries alone cannot confirm caller identity or spoofed phone numbers. Always verify independently through official channels before sharing information or money.',
}
