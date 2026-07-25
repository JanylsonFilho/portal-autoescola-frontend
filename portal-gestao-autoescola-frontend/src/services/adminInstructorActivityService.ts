import api from "./api"
import type {
  AdminActivityFilters,
  InstructorActivityListResponse,
  InstructorActivitySummaryResponse,
  InstructorOption,
} from "../types/AdminInstructorActivity"

export const adminInstructorActivityService = {
  async getActivitySummary(params: AdminActivityFilters): Promise<InstructorActivitySummaryResponse> {
    const { data } = await api.get<InstructorActivitySummaryResponse>("/admin/instructors/activity-summary", { params })
    return data
  },

  async getActivityList(params: AdminActivityFilters): Promise<InstructorActivityListResponse> {
    const { data } = await api.get<InstructorActivityListResponse>("/admin/instructors/activity-list", { params })
    return data
  },

  async getInstructorOptions(): Promise<{ items: InstructorOption[] }> {
    const { data } = await api.get<{ items: InstructorOption[] }>("/admin/instructors/options")
    return data
  },
}
