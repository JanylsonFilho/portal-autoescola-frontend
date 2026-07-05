import type { PublicDashboard } from "../../types/Student"
import {
  getPublicDashboardCriteriaLabel,
  type PublicDashboardScoreKey,
} from "../../utils/evaluationCriteria"

export const publicDashboardLabels: Record<string, string> = {
  embreagem: "Embreagem",
  marchas: "Marchas",
  baliza: "Baliza",
  retrovisores: "Retrovisores",
  sinalizacao: "Sinalização",
  controle_emocional: "Controle emocional",
  seguranca_geral: "Segurança geral",
}

export function getPublicDashboardLabel(
  category: string,
  key: keyof typeof publicDashboardLabels,
  labels?: Partial<Record<keyof typeof publicDashboardLabels, string>>,
) {
  return (
    labels?.[key] ??
    getPublicDashboardCriteriaLabel(
      category,
      key as PublicDashboardScoreKey,
      publicDashboardLabels[key],
    )
  )
}

export function chunkEvaluations(
  evaluations: PublicDashboard["evaluations"],
  size: number,
): PublicDashboard["evaluations"][] {
  const chunks: PublicDashboard["evaluations"][] = []

  for (let index = 0; index < evaluations.length; index += size) {
    chunks.push(evaluations.slice(index, index + size))
  }

  return chunks
}
