import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCertificateStore } from '@/lib/store'
import { exportCertificateToPDF } from '@/lib/pdf'
import Button from '@/components/ui/Button'
import {
  Image as ImageIcon,
  Signature,
  Mail,
  Phone,
  Globe,
  MapPin,
  Download,
  Printer,
  Copy,
  Award,
  ShieldCheck,
} from 'lucide-react'

interface CertificatePageProps {
  certificate: {
    id: string
    journal: {
      name: string
      issn: string
      publisher: string
      address: string
      city: string
      country: string
      website?: string
      email: string
      phone: string
      editorInChief: string
      logoUrl?: string | null
    }
    reviewerName: string
    reviewerInstitution: string
    reviewTopic: string
    certificateDate: string
    signatureUrl?: string | null
    certificateNumber: string
    createdAt: string
  }
}

export const Certificate = () => {
  const { id } = useParams<{ id: string }>()
  const { certificates } = useCertificateStore()
  const certificate = certificates.find((c) => c.id === id) as
    | CertificatePageProps['certificate']
    | undefined

  if (!certificate) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-16rem)] text-center">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-red-600 mb-4">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-premium-ink">Certificate not found</h2>
        <p className="text-premium-muted">The requested certificate does not exist.</p>
        <Link to="/dashboard" className="mt-4 text-brand-600 hover:underline font-medium">
          Back to Dashboard
        </Link>
      </div>
    )
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })

  const handleDownloadPDF = () => {
    const el = document.getElementById('certificate-preview')
    if (!el) return
    exportCertificateToPDF(
      el,
      `Reviewer-Certificate-${certificate.certificateNumber}.pdf`,
    )
  }

  const handlePrint = () => {
    window.print()
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href)
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-premium-ink">
            Certificate Preview
          </h1>
          <p className="text-premium-muted">
            #{certificate.certificateNumber} &bull;
            {formatDate(certificate.certificateDate)}
          </p>
        </div>
        <div className="flex gap-3">
          <Button onClick={handleDownloadPDF} className="premium-btn-primary">
            <Download className="w-4 h-4 mr-2" /> Download PDF
          </Button>
          <Button variant="ghost" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" /> Print
          </Button>
          <Button variant="outline" onClick={handleCopy}>
            <Copy className="w-4 h-4 mr-2" /> Copy Link
          </Button>
        </div>
      </div>

      <div className="flex justify-center">
        <div id="certificate-preview" className="certificate-container relative">
          <div className="certificate-border" />
          <div className="certificate-bg" />

          {/* Premium header decorative band */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-600 via-brand-900 to-premium-dark z-10" />

          <div className="relative z-20 p-10 md:p-14">
            {/* Header */}
            <div className="flex justify-between items-start mb-12">
              <div className="max-w-xs">
                {certificate.journal.logoUrl ? (
                  <img
                    src={certificate.journal.logoUrl}
                    alt="Journal Logo"
                    className="w-32 h-auto object-contain drop-shadow-sm"
                  />
                ) : (
                  <div className="w-32 h-12 rounded-xl bg-premium-dark flex items-center justify-center text-white font-serif text-xl font-bold border-2 border-white">
                    JL
                  </div>
                )}
              </div>
              <div className="text-right hidden md:block">
                <div className="text-xs font-semibold text-premium-muted tracking-widest uppercase mb-1">
                  Official Certificate
                </div>
                <div className="text-brand-600 font-serif font-bold text-xl">
                  Reviewer Certificate
                </div>
              </div>
            </div>

            {/* Title */}
            <div className="text-center mb-12">
              <div className="w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center mx-auto text-brand-600 mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-4xl font-bold text-premium-ink mb-2">
                Certificate of Review
              </h2>
              <p className="text-premium-muted text-lg max-w-md mx-auto">
                This certificate is proudly presented to recognize the valuable
                contribution to the peer-review process.
              </p>
            </div>

            {/* Recipient */}
            <div className="bg-premium-dark/5 rounded-2xl p-8 border border-premium-line/50 mb-12">
              <p className="text-xs font-semibold text-premium-muted tracking-widest uppercase mb-2">
                Awarded to
              </p>
              <p className="font-serif text-3xl font-bold text-premium-ink mb-2">
                {certificate.reviewerName}
              </p>
              <p className="text-brand-600 text-lg font-medium mb-1">
                {certificate.reviewerInstitution}
              </p>
              <p className="text-premium-muted">
                Review Topic: <span className="text-premium-ink font-medium">{certificate.reviewTopic}</span>
              </p>
            </div>

            {/* Journal Information - Full */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div>
                <p className="text-xs font-semibold text-premium-muted tracking-widest uppercase mb-3">
                  Journal Details
                </p>
                <div className="space-y-4">
                  <InfoRow icon={ImageIcon} label="Journal Name">
                    {certificate.journal.name}
                  </InfoRow>
                  <InfoRow
                    icon={{ className: 'w-5 h-5 text-premium-muted' }}
                    label="ISSN"
                  >
                    {certificate.journal.issn}
                  </InfoRow>
                  <InfoRow icon={BuildingIcon} label="Publisher">
                    {certificate.journal.publisher}
                  </InfoRow>
                  <InfoRow icon={MapPin} label="Address">
                    {certificate.journal.address}, {certificate.journal.city}, {certificate.journal.country}
                  </InfoRow>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-premium-muted tracking-widest uppercase mb-3">
                  Contact &amp; Editorial
                </p>
                <div className="space-y-4">
                  <InfoRow icon={Globe} label="Website">
                    {certificate.journal.website || '—'}
                  </InfoRow>
                  <InfoRow icon={Mail} label="Email">{certificate.journal.email}</InfoRow>
                  <InfoRow icon={Phone} label="Phone">{certificate.journal.phone}</InfoRow>
                  <InfoRow
                    icon={Signature}
                    label="Editor-in-Chief"
                  >
                    {certificate.journal.editorInChief}
                  </InfoRow>
                </div>
              </div>
            </div>

            {/* Signature */}
            <div className="flex justify-between items-end pt-8 border-t border-premium-line/30">
              <div className="max-w-xs text-center">
                <div className="h-20 w-48 flex items-end justify-center">
                  {certificate.signatureUrl ? (
                    <img
                      src={certificate.signatureUrl}
                      alt="Editor Signature"
                      className="h-auto w-full drop-shadow-sm opacity-90"
                    />
                  ) : (
                    <div className="h-8 w-32 border-b-2 border-premium-dark mx-auto mt-2" />
                  )}
                </div>
                <p className="mt-3 text-sm text-premium-muted font-medium">
                  {certificate.journal.editorInChief}
                </p>
                <p className="text-xs text-premium-muted">
                  Editor-in-Chief, {certificate.journal.name}
                </p>
              </div>
              <div className="text-right hidden md:block">
                <div className="w-20 h-1 border-premium-line/30 mx-auto mb-4" />
                <p className="text-xs text-premium-muted">Date</p>
                <p className="text-sm font-medium text-premium-ink">
                  {formatDate(certificate.certificateDate)}
                </p>
                <p className="text-xs text-premium-muted mt-1">
                  Cert No: {certificate.certificateNumber}
                </p>
              </div>
            </div>

            {/* Footer seal */}
            <div className="mt-12 flex justify-center">
              <div className="flex items-center gap-2 text-xs text-premium-muted uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-brand-600" />
                Verified &amp; Issued by {certificate.journal.name}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="Card">
        <h3 className="font-semibold text-premium-ink mb-3">Certificate Details</h3>
        <div className="grid gap-3 text-sm">
          <div className="flex justify-between border-b border-premium-line pb-2">
            <span className="text-premium-muted">Certificate Number</span>
            <span className="font-mono font-medium">{certificate.certificateNumber}</span>
          </div>
          <div className="flex justify-between border-b border-premium-line pb-2">
            <span className="text-premium-muted">Journal</span>
            <span className="font-medium">{certificate.journal.name}</span>
          </div>
          <div className="flex justify-between border-b border-premium-line pb-2">
            <span className="text-premium-muted">Reviewer</span>
            <span className="font-medium">{certificate.reviewerName}</span>
          </div>
          <div className="flex justify-between border-b border-premium-line pb-2">
            <span className="text-premium-muted">Date</span>
            <span className="font-medium">{formatDate(certificate.certificateDate)}</span>
          </div>
          <div className="flex justify-between border-b border-premium-line pb-2">
            <span className="text-premium-muted">ISSN</span>
            <span className="font-medium">{certificate.journal.issn}</span>
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" /> Print Certificate
          </Button>
          <Button variant="outline" onClick={handleCopy}>
            <Copy className="w-4 h-4 mr-2" /> Copy Link
          </Button>
          <Link to="/dashboard" className="px-4 py-2 rounded-xl border border-premium-line text-sm font-medium text-premium-muted hover:bg-premium-dark/5 transition-colors">
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}

const InfoRow = ({
  icon: Icon,
  label,
  children,
}: {
  icon: any
  label: string
  children: React.ReactNode
}) => (
  <div className="flex items-center gap-3">
    <div className="w-5 h-5 flex-shrink-0 text-brand-600">
      <Icon />
    </div>
    <div>
      <p className="text-xs text-premium-muted">{label}</p>
      <p className="text-sm font-medium text-premium-ink">{children}</p>
    </div>
  </div>
)

const BuildingIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
    />
  </svg>
)
