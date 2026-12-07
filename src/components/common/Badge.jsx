import clsx from 'clsx'

export default function Badge({ label, colorClass }) {
  return (
    <span className={clsx('badge', colorClass)}>
      {label}
    </span>
  )
}
