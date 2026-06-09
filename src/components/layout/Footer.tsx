import { Mail, Phone, Download } from 'lucide-react'
import { profile } from '@/data/profile'

export function Footer() {
  return (
    <footer className="border-t border-dashboard-border bg-dashboard-bg">
      <div className="mx-auto max-w-5xl px-6 py-12 text-center">
        <h3 className="text-xl font-bold text-dashboard-text mb-4">联系我</h3>
        <div className="flex flex-wrap justify-center gap-6 mb-6 text-dashboard-muted">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 hover:text-dashboard-accent transition-colors"
          >
            <Mail className="w-4 h-4" />
            {profile.email}
          </a>
          <span className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            {profile.phone}
          </span>
        </div>
        <div className="flex justify-center gap-4 mb-8">
          <a
            href="/resume.pdf"
            download
            className="rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm px-4 py-2 text-sm text-dashboard-text hover:text-dashboard-accent transition-colors inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            下载简历 PDF
          </a>
        </div>
        <p className="text-xs text-dashboard-muted">
          &copy; 2025 {profile.name} &middot; Built with Next.js &middot; Deployed on Vercel
        </p>
      </div>
    </footer>
  )
}
