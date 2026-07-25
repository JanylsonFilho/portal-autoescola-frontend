import type { InstructorActivitySummaryResponse } from "../../types/AdminInstructorActivity"
import { formatScore } from "../../utils/formatScore"

interface AdminActivitySummaryCardsProps {
  summary: InstructorActivitySummaryResponse
  selectedInstructorId: string
}

export function AdminActivitySummaryCards({
  summary,
  selectedInstructorId,
}: AdminActivitySummaryCardsProps) {
  const isAllInstructors = selectedInstructorId === "all"

  const cards = isAllInstructors
    ? [
        { label: "Avaliações no período", value: String(summary.totals.evaluations), helper: "volume total registrado" },
        { label: "Instrutores com atividade", value: String(summary.totals.activeInstructors), helper: "produziram no período" },
        { label: "Alunos avaliados", value: String(summary.totals.uniqueStudents), helper: "alunos únicos acompanhados" },
        { label: "Média geral", value: formatScore(summary.totals.averageScore).replace(".", ","), helper: "média por avaliação" },
      ]
    : [
        { label: "Avaliações do instrutor", value: String(summary.totals.evaluations), helper: "aulas registradas no período" },
        { label: "Alunos avaliados", value: String(summary.totals.uniqueStudents), helper: "alunos únicos atendidos" },
        {
          label: "Última atividade",
          value: summary.totals.lastActivityAt ? formatDateTime(summary.totals.lastActivityAt) : "-",
          helper: "registro mais recente",
        },
        { label: "Média das avaliações", value: formatScore(summary.totals.averageScore).replace(".", ","), helper: "média operacional" },
      ]

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => {
        const isLongValue = card.label === "Última atividade"

        return (
        <article
          key={card.label}
          className={`rounded-[24px] border p-5 ${
            index === cards.length - 1
              ? "border-[rgba(214,181,65,0.42)] bg-[linear-gradient(180deg,rgba(94,77,31,0.32)_0%,rgba(68,56,29,0.46)_100%)]"
              : "border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,rgba(38,40,44,0.96)_0%,rgba(28,30,34,0.98)_100%)]"
          }`}
        >
          <p className="text-sm text-[rgba(255,255,255,0.72)]">{card.label}</p>
          <p
            className={`mt-3 font-bold text-white ${
              isLongValue ? "break-words text-2xl sm:text-3xl xl:text-4xl" : "text-4xl xl:text-5xl"
            }`}
          >
            {card.value}
          </p>
          <p className="mt-3 text-sm text-[rgba(255,255,255,0.48)]">{card.helper}</p>
        </article>
        )
      })}
    </section>
  )
}

function formatDateTime(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date)
}
