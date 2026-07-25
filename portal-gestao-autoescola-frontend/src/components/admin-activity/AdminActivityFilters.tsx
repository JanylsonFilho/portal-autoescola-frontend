import { Select } from "../Select"
import { Button } from "../Button"
import type { ActivityPeriod, InstructorOption } from "../../types/AdminInstructorActivity"

interface AdminActivityFilterValues {
  period: ActivityPeriod
  instructorId: string
  startDate: string
  endDate: string
  search: string
}

interface AdminActivityFiltersProps {
  value: AdminActivityFilterValues
  instructorOptions: InstructorOption[]
  loading: boolean
  onChange: (field: keyof AdminActivityFilterValues, value: string) => void
  onCustomDateChange: (field: "startDate" | "endDate", value: string) => void
  onApply: () => void
}

const periodOptions: Array<{ value: ActivityPeriod; label: string }> = [
  { value: "today", label: "Hoje" },
  { value: "yesterday", label: "Ontem" },
  { value: "last7days", label: "Últimos 7 dias" },
  { value: "last30days", label: "Últimos 30 dias" },
  { value: "custom", label: "Período personalizado" },
]

export function AdminActivityFilters({
  value,
  instructorOptions,
  loading,
  onChange,
  onCustomDateChange,
  onApply,
}: AdminActivityFiltersProps) {
  const isCustomPeriod = value.period === "custom"

  return (
    <section className="premium-panel border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,#141518_0%,#18191c_100%)] p-5 lg:p-6">
      <div className="flex flex-col gap-5">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent-gold)]">Filtros operacionais</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Refine a leitura da atividade dos instrutores</h2>
        </div>

        <div className={`grid gap-4 md:grid-cols-2 ${isCustomPeriod ? "xl:grid-cols-[1.1fr_1fr_1fr_1fr_auto]" : "xl:grid-cols-[1.1fr_1fr_auto]"}`}>
          <Select
            label="Instrutor"
            value={value.instructorId}
            onChange={(event) => onChange("instructorId", event.target.value)}
            className="h-12 text-base"
          >
            <option value="all" className="bg-[#18191c] text-white">
              Todos os instrutores
            </option>
            {instructorOptions.map((option) => (
              <option key={option.id} value={String(option.id)} className="bg-[#18191c] text-white">
                {option.name} • Categoria {option.category}
              </option>
            ))}
          </Select>

          <Select
            label="Período"
            value={value.period}
            onChange={(event) => onChange("period", event.target.value)}
            className="h-12 text-base"
          >
            {periodOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-[#18191c] text-white">
                {option.label}
              </option>
            ))}
          </Select>

          {isCustomPeriod ? (
            <>
              <label className="space-y-2">
                <span className="text-sm text-[rgba(255,255,255,0.72)]">Data inicial</span>
                <input
                  type="date"
                  value={value.startDate}
                  onChange={(event) => onCustomDateChange("startDate", event.target.value)}
                  className="h-12 w-full rounded-2xl border border-[rgba(111,102,72,0.4)] bg-[var(--bg-input)] px-4 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-gold)] focus:ring-1 focus:ring-[var(--accent-gold)]"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm text-[rgba(255,255,255,0.72)]">Data final</span>
                <input
                  type="date"
                  value={value.endDate}
                  onChange={(event) => onCustomDateChange("endDate", event.target.value)}
                  className="h-12 w-full rounded-2xl border border-[rgba(111,102,72,0.4)] bg-[var(--bg-input)] px-4 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-gold)] focus:ring-1 focus:ring-[var(--accent-gold)]"
                />
              </label>
            </>
          ) : null}

          <div className="flex items-end">
            <Button className="h-12 w-full px-5" onClick={onApply} loading={loading}>
              Atualizar visão
            </Button>
          </div>
        </div>

        {isCustomPeriod ? (
          <p className="text-xs text-[rgba(255,255,255,0.48)]">
            Defina a data inicial e a data final para montar o intervalo personalizado.
          </p>
        ) : null}
        <label className="space-y-2">
          <span className="text-sm text-[rgba(255,255,255,0.72)]">Busca textual</span>
          <input
            type="text"
            value={value.search}
            onChange={(event) => onChange("search", event.target.value)}
            placeholder="Procure por aluno ou instrutor"
            className="h-12 w-full rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-4 text-sm text-white outline-none transition placeholder:text-[rgba(255,255,255,0.36)] focus:border-[rgba(214,181,65,0.45)]"
          />
        </label>
      </div>
    </section>
  )
}
