export default function Pagination({ page, count, pageSize, onPageChange }) {
  const totalPages = Math.ceil(count / pageSize)
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-between mt-4 text-sm">
      <span className="text-muted">
        Page {page} of {totalPages} &mdash; {count} total
      </span>
      <div className="flex gap-2">
        <button
          className="btn-ghost px-3 py-1.5 text-xs"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </button>
        <button
          className="btn-ghost px-3 py-1.5 text-xs"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}
