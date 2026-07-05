const categoryAFieldLabels = {
  parking_score: "Postura",
  mirrors_score: "Equilíbrio",
} as const

const categoryAFieldHints = {
  parking_score: "Postura e domínio da moto durante a aula",
  mirrors_score: "Equilíbrio e estabilidade na condução",
} as const

const categoryAPublicLabels = {
  baliza: "Postura",
  retrovisores: "Equilíbrio",
} as const

export type EvaluationScoreKey =
  | "clutch_score"
  | "gears_score"
  | "parking_score"
  | "mirrors_score"
  | "signaling_score"
  | "emotional_control_score"
  | "general_safety_score"

export type PublicDashboardScoreKey =
  | "embreagem"
  | "marchas"
  | "baliza"
  | "retrovisores"
  | "sinalizacao"
  | "controle_emocional"
  | "seguranca_geral"

export function isCategoryA(category?: string | null) {
  return (category ?? "").trim().toUpperCase() === "A"
}

export function getEvaluationCriteriaLabel(
  category: string | undefined | null,
  key: EvaluationScoreKey,
  fallback: string,
) {
  if (isCategoryA(category) && key in categoryAFieldLabels) {
    return categoryAFieldLabels[key as keyof typeof categoryAFieldLabels]
  }

  return fallback
}

export function getEvaluationCriteriaHint(
  category: string | undefined | null,
  key: EvaluationScoreKey,
  fallback: string,
) {
  if (isCategoryA(category) && key in categoryAFieldHints) {
    return categoryAFieldHints[key as keyof typeof categoryAFieldHints]
  }

  return fallback
}

export function getPublicDashboardCriteriaLabel(
  category: string | undefined | null,
  key: PublicDashboardScoreKey,
  fallback: string,
) {
  if (isCategoryA(category) && key in categoryAPublicLabels) {
    return categoryAPublicLabels[key as keyof typeof categoryAPublicLabels]
  }

  return fallback
}
