import clsx from 'clsx'

export default function Spinner({ size = 'md', className }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-10 h-10' }
  return (
    <div
      className={clsx(
        'animate-spin rounded-full border-2 border-surface-4 border-t-accent',
        sizes[size],
        className,
      )}
    />
  )
}

export function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-40">
      <Spinner size="lg" />
    </div>
  )
}
