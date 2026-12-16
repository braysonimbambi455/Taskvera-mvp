export default function JobTypeBadge({ type }: { type?: string | null }) {
  if (type === 'long_term') {
    return (
      <span className="text-xs bg-purple-100 text-purple-800 font-bold px-2 py-1 rounded-full uppercase tracking-wide">
        ⏳ Long-term
      </span>
    )
  }
  return (
    <span className="text-xs bg-gray-100 text-gray-700 font-bold px-2 py-1 rounded-full uppercase tracking-wide">
      Short-term
    </span>
  )
}