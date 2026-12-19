import { useCertificateStore } from '@/lib/store'
import { FileText, Clock, CheckCircle } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Link } from 'react-router-dom'

export const Dashboard = () => {
  const { certificates } = useCertificateStore()

  const total = certificates.length
  const thisMonth = certificates.filter((c) => {
    const d = new Date(c.createdAt)
    const now = new Date()
    return (
      d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    )
  }).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-bold text-premium-ink">
            Dashboard
          </h1>
          <p className="text-premium-muted">Manage your issued reviewer certificates.</p>
        </div>
        <Link to="/editor">
          <Button className="premium-btn-primary">New Certificate</Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-premium-muted">Total Certificates</p>
              <p className="text-3xl font-bold text-premium-ink">{total}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
              <FileText className="w-6 h-6" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-premium-muted">Issued This Month</p>
              <p className="text-3xl font-bold text-premium-ink">{thisMonth}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
              <Clock className="w-6 h-6" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-premium-muted">Verified Journals</p>
              <p className="text-3xl font-bold text-premium-ink">{new Set(certificates.map((c) => c.journal.issn)).size}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-premium-ink">Recent Certificates</h2>
          <Link to="/dashboard" className="text-sm text-brand-600 hover:underline">
            View all
          </Link>
        </div>
        <div className="overflow-hidden border border-premium-line rounded-xl">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-premium-dark/5 border-b border-premium-line">
                <th className="px-4 py-3 text-premium-muted font-medium">Certificate #</th>
                <th className="px-4 py-3 text-premium-muted font-medium">Journal</th>
                <th className="px-4 py-3 text-premium-muted font-medium">Reviewer</th>
                <th className="px-4 py-3 text-premium-muted font-medium">Date</th>
                <th className="px-4 py-3 text-premium-muted font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {[...certificates]
                .reverse()
                .slice(0, 5)
                .map((c) => (
                  <tr key={c.id} className="border-b border-premium-line/50 hover:bg-premium-dark/5 transition-colors">
                    <td className="px-4 py-3 font-medium text-premium-ink">
                      {c.certificateNumber}
                    </td>
                    <td className="px-4 py-3 text-premium-ink">{c.journal.name}</td>
                    <td className="px-4 py-3 text-premium-ink">{c.reviewerName}</td>
                    <td className="px-4 py-3 text-premium-muted">
                      {new Date(c.certificateDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/certificate/${c.id}`}
                        className="text-brand-600 text-sm hover:underline font-medium"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              {certificates.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-premium-muted">
                    No certificates yet. Create your first one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
