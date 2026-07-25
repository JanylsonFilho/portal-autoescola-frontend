export type ActivityPeriod = "today" | "yesterday" | "last7days" | "last30days" | "custom"

export interface AdminActivityFilters {
  period: ActivityPeriod
  startDate?: string
  endDate?: string
  instructorId?: number | "all"
  page?: number
  limit?: number
  search?: string
}

export interface InstructorActivityTotals {
  evaluations: number
  activeInstructors: number
  uniqueStudents: number
  averageScore: number
  lastActivityAt: string | null
}

export interface InstructorActivitySummary {
  id: number
  name: string
  category: string
  evaluationsCount: number
  uniqueStudents: number
  lastActivityAt: string | null
  averageScore: number
  status: "Ativo no período" | "Sem atividade no período"
}

export interface InstructorActivitySummaryResponse {
  filters: {
    period: ActivityPeriod
    startDate: string
    endDate: string
    instructorId: number | "all"
    page: number
    limit: number
    search: string | null
  }
  totals: InstructorActivityTotals
  instructors: InstructorActivitySummary[]
}

export interface InstructorActivityItem {
  evaluationId: number
  lessonDate: string
  createdAt: string
  lessonNumber: number
  student: {
    id: number
    name: string
    whatsapp: string
  }
  instructor: {
    id: number
    name: string
  }
  averageScore: number
  observations: string | null
}

export interface InstructorActivityListResponse {
  items: InstructorActivityItem[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface InstructorOption {
  id: number
  name: string
  category: string
}
