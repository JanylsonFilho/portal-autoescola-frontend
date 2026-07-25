import type { InstructorActivitySummary } from "../../types/AdminInstructorActivity"
import { formatScore } from "../../utils/formatScore"

interface AdminInstructorSummaryListProps {
  instructors: InstructorActivitySummary[]
}

export function AdminInstructorSummaryList({ instructors }: AdminInstructorSummaryListProps) {
  return (
    <section className="premium-panel border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,#141518_0%,#18191c_100%)] p-5 lg:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent-gold)]">Visão por instrutor</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Quem está operando no período</h2>
        </div>
        <span className="w-fit rounded-full border border-[rgba(214,181,65,0.28)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--accent-gold)]">
          {instructors.length} perfis
        </span>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        {instructors.map((instructor) => (
          <article
            key={instructor.id}
            className="rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{instructor.name}</h3>
                <p className="mt-1 text-sm text-[rgba(255,255,255,0.58)]">Categoria {instructor.category}</p>
              </div>
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                  instructor.evaluationsCount > 0
                    ? "bg-emerald-500/14 text-emerald-200"
                    : "bg-[rgba(255,255,255,0.06)] text-[rgba(255,255,255,0.62)]"
                }`}
              >
                {instructor.status}
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Metric label="Avaliações" value={String(instructor.evaluationsCount)} />
              <Metric label="Alunos únicos" value={String(instructor.uniqueStudents)} />
              <Metric
                label="Última atividade"
                value={instructor.lastActivityAt ? formatDateTime(instructor.lastActivityAt) : "-"}
              />
              <Metric label="Média" value={formatScore(instructor.averageScore).replace(".", ",")} highlight />
            </div>
          </article>
        ))}

        {instructors.length === 0 ? (
          <p className="rounded-[24px] border border-dashed border-[rgba(255,255,255,0.12)] px-5 py-10 text-center text-[var(--text-secondary)] xl:col-span-2">
            Nenhuma avaliação foi encontrada para os filtros selecionados.
          </p>
        ) : null}
      </div>
    </section>
  )
}

function Metric({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-[20px] border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.12)] px-4 py-3">
      <p className="text-xs uppercase tracking-[0.16em] text-[rgba(255,255,255,0.44)]">{label}</p>
      <p className={`mt-2 text-lg font-semibold ${highlight ? "text-[var(--accent-gold)]" : "text-white"}`}>{value}</p>
    </div>
  )
}

function formatDateTime(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date)
}
