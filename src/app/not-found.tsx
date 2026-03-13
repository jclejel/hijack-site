import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center section-x">
      <div className="text-center space-y-6">
        <p className="font-mono text-6xl font-bold text-[#e5e7eb]">404</p>
        <h1 className="font-display font-bold text-2xl text-[#0f0f0f]">
          Page not found
        </h1>
        <p className="text-[#4a4f52] max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f0f0f] hover:gap-3 transition-all"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
