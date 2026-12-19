import { Link } from 'react-router-dom'
import { LayoutDashboard, FileText, UserCheck, Image } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import Button from '@/components/ui/Button'

export const Home = () => {
  const stats = [
    { label: 'Certificates Issued', value: '0', icon: FileText },
    { label: 'Journals Registered', value: '0', icon: Image },
    { label: 'Editors Verified', value: '0', icon: UserCheck },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-premium-ink mb-2">
          Reviewer Certificate System
        </h1>
        <p className="text-premium-muted">
          Generate premium, verifiable reviewer certificates for academic journals.
          Upload your journal logo and editor signature, then issue certificates in
          seconds.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} padded={true}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-premium-muted">{stat.label}</p>
                <p className="text-2xl font-bold text-premium-ink">{stat.value}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <h3 className="font-semibold text-premium-ink mb-4 flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-brand-600" /> Quick Start
          </h3>
          <ul className="space-y-3 text-sm text-premium-muted">
            <li className="flex items-center gap-2">
              <span className="text-brand-600">1</span> Enter full journal information
            </li>
            <li className="flex items-center gap-2">
              <span className="text-brand-600">2</span> Upload journal logo & editor signature
            </li>
            <li className="flex items-center gap-2">
              <span className="text-brand-600">3</span> Preview & download premium PDF
            </li>
          </ul>
        </Card>
        <Card>
          <h3 className="font-semibold text-premium-ink mb-4">Premium Features</h3>
          <ul className="space-y-3 text-sm text-premium-muted">
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Custom journal logo
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Editor signature
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> Full journal details on certificate
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span> PDF download
            </li>
          </ul>
        </Card>
        <Card>
          <Button
            asChild
            className="w-full premium-btn-primary"
            onClick={() => {}}
          >
            <Link to="/editor" className="text-white">
              Create First Certificate
            </Link>
          </Button>
        </Card>
      </div>
    </div>
  )
}
