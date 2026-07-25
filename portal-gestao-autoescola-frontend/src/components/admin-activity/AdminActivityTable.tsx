import { Link } from "react-router-dom"
import type { InstructorActivityItem } from "../../types/AdminInstructorActivity"
import { formatDate } from "../../utils/formatDate"
import { formatScore } from "../../utils/formatScore"

interface AdminActivityTableProps {
  items: InstructorActivityItem[]
}

export function AdminActivityTable({ items }: AdminActivityTableProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-[24px] border border-dashed border-[rgba(255,255,255,0.12)] px-5 py-12 text-center text-[var(--text-secondary)]">
        Nenhuma avaliação foi encontrada para os filtros selecionados.
      </div>
    )
  }

  return (
    <>
      <div className="hidden overflow-hidden rounded-[24px] border border-[rgba(255,255,255,0.08)] xl:block">
        <table className="min-w-full divide-y divide-[rgba(255,255,255,0.08)]">
          <thead className="bg-[rgba(255,255,255,0.03)]">
            <tr className="text-left text-xs uppercase tracking-[0.18em] text-[rgba(255,255,255,0.46)]">
              <th className="px-5 py-4">Data</th>
              <th className="px-5 py-4">Instrutor</th>
              <th className="px-5 py-4">Aluno</th>
              <th className="px-5 py-4">Aula</th>
              <th className="px-5 py-4">Média</th>
              <th className="px-5 py-4">Observação</th>
              <th className="px-5 py-4 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
            {items.map((item) => (
              <tr key={item.evaluationId} className="align-top">
                <td className="px-5 py-4 text-sm text-white">
                  <div>{formatDate(item.lessonDate)}</div>
                  <div className="mt-1 text-xs text-[rgba(255,255,255,0.48)]">{formatTime(item.createdAt)}</div>
                </td>
                <td className="px-5 py-4 text-sm text-white">{item.instructor.name}</td>
                <td className="px-5 py-4 text-sm">
                  <div className="font-medium text-white">{item.student.name}</div>
                  <div className="mt-1 text-xs text-[rgba(255,255,255,0.48)]">{item.student.whatsapp}</div>
                </td>
                <td className="px-5 py-4 text-sm text-white">Aula {item.lessonNumber}</td>
                <td className="px-5 py-4 text-sm font-semibold text-[var(--accent-gold)]">
                  {formatScore(item.averageScore).replace(".", ",")}
                </td>
                <td className="max-w-[280px] px-5 py-4 text-sm text-[rgba(255,255,255,0.72)]">
                  {item.observations?.trim() || "Sem observações registradas."}
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    to={`/alunos/${item.student.id}`}
                    className="inline-flex rounded-2xl border border-[rgba(214,181,65,0.28)] px-3 py-2 text-sm font-medium text-[var(--accent-gold)] transition hover:bg-[rgba(214,181,65,0.08)]"
                  >
                    Ver aluno
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 xl:hidden">
        {items.map((item) => (
          <article
            key={item.evaluationId}
            className="rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-5"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm text-[rgba(255,255,255,0.56)]">
                  {formatDate(item.lessonDate)} • {formatTime(item.createdAt)}
                </p>
                <h3 className="mt-2 break-words text-lg font-semibold text-white">{item.student.name}</h3>
                <p className="mt-1 break-words text-sm text-[rgba(255,255,255,0.56)]">{item.instructor.name}</p>
              </div>
              <div className="w-fit rounded-[18px] border border-[rgba(214,181,65,0.18)] px-3 py-2 text-sm font-semibold text-[var(--accent-gold)]">
                {formatScore(item.averageScore).replace(".", ",")}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <InfoRow label="Aula" value={String(item.lessonNumber)} />
              <InfoRow label="WhatsApp" value={item.student.whatsapp} />
            </div>

            <p className="mt-4 text-sm leading-7 text-[rgba(255,255,255,0.72)]">
              {item.observations?.trim() || "Sem observações registradas."}
            </p>

            <Link
              to={`/alunos/${item.student.id}`}
              className="mt-4 inline-flex w-full justify-center rounded-2xl border border-[rgba(214,181,65,0.28)] px-3 py-2 text-sm font-medium text-[var(--accent-gold)] transition hover:bg-[rgba(214,181,65,0.08)] sm:w-auto"
            >
              Ver detalhes do aluno
            </Link>
          </article>
        ))}
      </div>
    </>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[18px] border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.12)] px-4 py-3">
      <p className="text-xs uppercase tracking-[0.16em] text-[rgba(255,255,255,0.42)]">{label}</p>
      <p className="mt-2 text-sm font-medium text-white">{value}</p>
    </div>
  )
}

function formatTime(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "-"

  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date)
}
