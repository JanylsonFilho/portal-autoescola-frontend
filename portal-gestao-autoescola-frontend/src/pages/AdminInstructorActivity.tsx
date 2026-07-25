import { useEffect, useMemo, useState } from "react"
import { Navigate } from "react-router-dom"
import { AdminActivityFilters } from "../components/admin-activity/AdminActivityFilters"
import { AdminActivityPagination } from "../components/admin-activity/AdminActivityPagination"
import { AdminActivitySummaryCards } from "../components/admin-activity/AdminActivitySummaryCards"
import { AdminActivityTable } from "../components/admin-activity/AdminActivityTable"
import { AdminInstructorSummaryList } from "../components/admin-activity/AdminInstructorSummaryList"
import { useAuth } from "../contexts/AuthContext"
import { adminInstructorActivityService } from "../services/adminInstructorActivityService"
import type {
  ActivityPeriod,
  AdminActivityFilters as AdminActivityRequestFilters,
  InstructorActivityListResponse,
  InstructorActivitySummaryResponse,
  InstructorOption,
} from "../types/AdminInstructorActivity"
import { getApiErrorMessage } from "../utils/getApiErrorMessage"

const today = new Date().toISOString().slice(0, 10)

export function AdminInstructorActivity() {
  const { instructor } = useAuth()
  const [filters, setFilters] = useState({
    period: "today" as ActivityPeriod,
    instructorId: "all",
    startDate: today,
    endDate: today,
    search: "",
    page: 1,
    limit: 10,
  })
  const [summary, setSummary] = useState<InstructorActivitySummaryResponse | null>(null)
  const [activityList, setActivityList] = useState<InstructorActivityListResponse | null>(null)
  const [options, setOptions] = useState<InstructorOption[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const requestParams = useMemo(
    (): AdminActivityRequestFilters => ({
      period: filters.period,
      instructorId: filters.instructorId === "all" ? "all" : Number(filters.instructorId),
      search: filters.search.trim() || undefined,
      page: filters.page,
      limit: filters.limit,
      startDate: filters.period === "custom" ? filters.startDate : undefined,
      endDate: filters.period === "custom" ? filters.endDate : undefined,
    }),
    [filters],
  )

  useEffect(() => {
    if (instructor?.role !== "admin") {
      setLoading(false)
      return
    }

    async function loadInstructorOptions() {
      try {
        const data = await adminInstructorActivityService.getInstructorOptions()
        setOptions(data.items)
      } catch (err) {
        setError(getApiErrorMessage(err, "Não foi possível carregar as atividades dos instrutores."))
      }
    }

    loadInstructorOptions()
  }, [instructor?.role])

  useEffect(() => {
    if (instructor?.role !== "admin") {
      return
    }

    async function loadDashboard() {
      setLoading(true)
      setError(null)

      try {
        const [summaryData, listData] = await Promise.all([
          adminInstructorActivityService.getActivitySummary(requestParams),
          adminInstructorActivityService.getActivityList(requestParams),
        ])

        setSummary(summaryData)
        setActivityList(listData)
      } catch (err) {
        setError(getApiErrorMessage(err, "Não foi possível carregar as atividades dos instrutores."))
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [instructor?.role, requestParams])

  if (instructor && instructor.role !== "admin") {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="space-y-6">
      <section className="premium-panel overflow-hidden border-[rgba(255,255,255,0.08)] bg-[radial-gradient(circle_at_top_right,_rgba(214,181,65,0.14),_transparent_24%),linear-gradient(180deg,#101113_0%,#18191c_100%)] p-6 lg:p-10">
        <div className="max-w-4xl">
          <p className="text-[15px] font-medium text-[var(--accent-gold)]">Supervisão operacional</p>
          <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">Atividade dos instrutores</h1>
          <p className="mt-4 text-lg leading-9 text-[rgba(255,255,255,0.72)]">
            Acompanhe volume de avaliações, ritmo de produção e histórico operacional dos instrutores sem sair do painel
            administrativo.
          </p>
        </div>
      </section>

      <AdminActivityFilters
        value={filters}
        instructorOptions={options}
        loading={loading}
        onApply={() => setFilters((current) => ({ ...current, page: 1 }))}
        onCustomDateChange={(field, value) =>
          setFilters((current) => ({
            ...current,
            period: "custom",
            [field]: value,
            page: 1,
          }))
        }
        onChange={(field, value) =>
          setFilters((current) => ({
            ...current,
            [field]: value,
            page: field === "search" || field === "instructorId" || field === "period" ? 1 : current.page,
          }))
        }
      />

      {loading ? <p className="text-[var(--text-secondary)]">Carregando atividades dos instrutores...</p> : null}
      {error ? (
        <p className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>
      ) : null}

      {!loading && !error && summary && activityList ? (
        <>
          <AdminActivitySummaryCards summary={summary} selectedInstructorId={filters.instructorId} />
          <AdminInstructorSummaryList instructors={summary.instructors} />

          <section className="premium-panel border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,#141518_0%,#18191c_100%)] p-5 lg:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent-gold)]">Atividades realizadas</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Avaliações mais recentes</h2>
              </div>
              <p className="text-sm text-[rgba(255,255,255,0.56)] sm:text-right">Ordenação por registro mais recente</p>
            </div>

            <div className="mt-6">
              <AdminActivityTable items={activityList.items} />
            </div>

            <div className="mt-6">
              <AdminActivityPagination
                page={activityList.pagination.page}
                totalPages={activityList.pagination.totalPages}
                total={activityList.pagination.total}
                loading={loading}
                onPageChange={(page) => setFilters((current) => ({ ...current, page }))}
              />
            </div>
          </section>
        </>
      ) : null}
    </div>
  )
}
