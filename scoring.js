

/* =========================================
   TEMPERAMENT DEFINITIONS
   (Human-centered, emotionally resonant)
========================================= */

const temperamentProfiles = {
  melancholic: {
    label: "Melancholic",
    core: "thoughtful, analytical, and depth-oriented",
    strengths: [
      "deep thinking",
      "attention to detail",
      "emotional insight",
      "strong sense of meaning"
    ],
    underStress: "tends to overanalyze and become self-critical",
    motivation: "clarity, purpose, and understanding",
    description: `
You naturally approach life with reflection and depth.
You tend to think before acting, notice subtleties others miss,
and value meaning over surface-level results.
    `
  },

  choleric: {
    label: "Choleric",
    core: "decisive, driven, and goal-oriented",
    strengths: [
      "strong leadership",
      "decisiveness",
      "confidence under pressure",
      "ability to drive change"
    ],
    underStress: "may become impatient or overly controlling",
    motivation: "progress, impact, and achievement",
    description: `
You are naturally inclined to take charge and move things forward.
You value momentum and results, and you are comfortable making decisions
when others hesitate.
    `
  },

  sanguine: {
    label: "Sanguine",
    core: "expressive, enthusiastic, and people-oriented",
    strengths: [
      "emotional openness",
      "communication",
      "optimism",
      "ability to energize others"
    ],
    underStress: "can become scattered or emotionally reactive",
    motivation: "connection, expression, and shared experiences",
    description: `
You experience life through connection and expression.
You are energized by people, ideas, and emotional exchange,
and you often bring warmth into the spaces you occupy.
    `
  },

  phlegmatic: {
    label: "Phlegmatic",
    core: "calm, steady, and harmony-seeking",
    strengths: [
      "emotional stability",
      "patience",
      "empathy",
      "conflict mediation"
    ],
    underStress: "may withdraw or suppress personal needs",
    motivation: "peace, consistency, and emotional safety",
    description: `
You naturally create calm wherever you go.
You prefer stability over chaos and often act as a grounding presence
for others, even in emotionally charged situations.
    `
  }
};

/* =========================================
   CALCULATE RESULT
========================================= */

export function calculateResult(answers) {
  const score = {
    melancholic: 0,
    choleric: 0,
    sanguine: 0,
    phlegmatic: 0
  };

  answers.forEach(value => {
    if (score[value] !== undefined) {
      score[value]++;
    }
  });

  const sorted = Object.entries(score)
    .sort((a, b) => b[1] - a[1]);

  return {
    primary: sorted[0][0],
    secondary: sorted[1][0],
    breakdown: score
  };
}

/* =========================================
   GENERATE USER-FACING EXPLANATION
========================================= */

export function generateReason(primaryKey, secondaryKey) {
  const primary = temperamentProfiles[primaryKey];
  const secondary = temperamentProfiles[secondaryKey];

  return `
Your responses most strongly reflect a **${primary.label}** temperament,
with meaningful influence from **${secondary.label}** traits.

${primary.description.trim()}

At your core, you are ${primary.core}.  
You are often motivated by ${primary.motivation}, and your natural strengths
include ${primary.strengths.join(", ")}.

At the same time, your ${secondary.label.toLowerCase()} tendencies add another layer
to how you respond — especially in social, emotional, or high-pressure situations.

This blend explains why your behavior may shift depending on context:
you lead with ${primary.label.toLowerCase()} instincts,
but your ${secondary.label.toLowerCase()} side becomes more visible
under certain conditions.

There is no “ideal” temperament — only awareness.
Understanding this balance gives you leverage, not limitation.
  `.trim();
}
