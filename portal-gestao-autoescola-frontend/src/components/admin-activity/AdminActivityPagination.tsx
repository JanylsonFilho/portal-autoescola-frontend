import { Button } from "../Button"

interface AdminActivityPaginationProps {
  page: number
  totalPages: number
  total: number
  onPageChange: (page: number) => void
  loading: boolean
}

export function AdminActivityPagination({
  page,
  totalPages,
  total,
  onPageChange,
  loading,
}: AdminActivityPaginationProps) {
  return (
    <div className="flex flex-col gap-4 border-t border-[rgba(255,255,255,0.08)] pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-[rgba(255,255,255,0.58)]">
        {total} avaliações encontradas • página {page} de {totalPages}
      </p>

      <div className="flex items-center gap-3">
        <Button variant="ghost" disabled={page <= 1} loading={loading && page > 1} onClick={() => onPageChange(page - 1)}>
          Página anterior
        </Button>
        <Button
          variant="secondary"
          disabled={page >= totalPages}
          loading={loading && page < totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Próxima página
        </Button>
      </div>
    </div>
  )
}
