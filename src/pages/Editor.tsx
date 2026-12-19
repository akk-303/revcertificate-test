import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCertificateStore } from '@/lib/store'
import { certificateSchema, CertificateFormData } from '@/lib/schema'
import { generateCertificateNumber } from '@/lib/pdf'
import { FileUpload } from '@/components/ui/FileUpload'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Card } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import {
  Building,
  User,
  Image as ImageIcon,
  Save,
  Download,
  Plus,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const newId = () => crypto.randomUUID()

const section = (title: string, Icon: React.ComponentType<any>) => (
  <div className="flex items-center gap-2 mb-4">
    <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600">
      <Icon className="w-5 h-5" />
    </div>
    <h2 className="text-lg font-serif font-bold text-premium-ink">{title}</h2>
  </div>
)

export const Editor = () => {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CertificateFormData>({
    resolver: zodResolver(certificateSchema),
    defaultValues: {
      name: '',
      issn: '',
      publisher: '',
      address: '',
      city: '',
      country: '',
      website: '',
      email: '',
      phone: '',
      editorInChief: '',
      reviewerName: '',
      reviewerInstitution: '',
      reviewTopic: '',
      certificateDate: new Date().toISOString().split('T')[0],
      certificateNumber: generateCertificateNumber(),
    },
  })

  const { addCertificate, setCurrent } = useCertificateStore()
  const logoUrl = watch('logoUrl') as string | undefined
  const signatureUrl = watch('signatureUrl') as string | undefined

  const onSubmit = (data: CertificateFormData) => {
    const cert = {
      id: newId(),
      journal: {
        name: data.name,
        issn: data.issn,
        publisher: data.publisher,
        address: data.address,
        city: data.city,
        country: data.country,
        website: data.website || '',
        email: data.email,
        phone: data.phone,
        editorInChief: data.editorInChief,
        logoUrl: logoUrl ?? null,
      },
      reviewerName: data.reviewerName,
      reviewerInstitution: data.reviewerInstitution,
      reviewTopic: data.reviewTopic,
      certificateDate: data.certificateDate,
      signatureUrl: signatureUrl ?? null,
      certificateNumber: data.certificateNumber,
      createdAt: new Date().toISOString(),
    }
    addCertificate(cert)
    setCurrent(cert)
    navigate(`/certificate/${cert.id}`)
  }

  const handleLogoChange = (_file: File | null, preview: string | null) => {
    setValue('logoUrl', preview ?? undefined)
  }

  const handleSignatureChange = (_file: File | null, preview: string | null) => {
    setValue('signatureUrl', preview ?? undefined)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-bold text-premium-ink">
            Certificate Editor
          </h1>
          <p className="text-premium-muted">
            Design a premium reviewer certificate with your journal branding.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => onSubmit(watch() as CertificateFormData)}>
            <Save className="w-4 h-4 mr-2" /> Save Draft
          </Button>
          <Button
            onClick={() => onSubmit(watch() as CertificateFormData)}
            className="premium-btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" /> Create Certificate
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {section('Journal Information', Building)}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="col-span-2 lg:col-span-3">
            <Label required>Journal Name</Label>
            <Input
              {...register('name')}
              placeholder="e.g. International Journal of Advanced Research"
            />
            {errors.name && <span className="text-xs text-red-600">{String(errors.name)}</span>}
          </div>
          <div>
            <Label required>ISSN</Label>
            <Input {...register('issn')} placeholder="e.g. 1234-5678" />
            {errors.issn && <span className="text-xs text-red-600">{String(errors.issn)}</span>}
          </div>
          <div>
            <Label required>Publisher</Label>
            <Input {...register('publisher')} placeholder="e.g. Academic Press" />
            {errors.publisher && <span className="text-xs text-red-600">{String(errors.publisher)}</span>}
          </div>
          <div>
            <Label required>Address</Label>
            <Input {...register('address')} placeholder="Street address" />
            {errors.address && <span className="text-xs text-red-600">{String(errors.address)}</span>}
          </div>
          <div className="lg:col-span-2">
            <div className="grid gap-4 grid-cols-2">
              <div>
                <Label required>City</Label>
                <Input {...register('city')} placeholder="City" />
                {errors.city && <span className="text-xs text-red-600">{String(errors.city)}</span>}
              </div>
              <div>
                <Label required>Country</Label>
                <Input {...register('country')} placeholder="Country" />
                {errors.country && <span className="text-xs text-red-600">{String(errors.country)}</span>}
              </div>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="grid gap-4 grid-cols-2">
              <div>
                <Label>Website</Label>
                <Input {...register('website')} placeholder="https://journal.example.com" />
                {errors.website && <span className="text-xs text-red-600">{String(errors.website)}</span>}
              </div>
              <div>
                <Label required>Email</Label>
                <Input {...register('email')} placeholder="editor@journal.example.com" />
                {errors.email && <span className="text-xs text-red-600">{String(errors.email)}</span>}
              </div>
            </div>
          </div>
          <div>
            <Label required>Phone</Label>
            <Input {...register('phone')} placeholder="+1 234 567 8900" />
            {errors.phone && <span className="text-xs text-red-600">{String(errors.phone)}</span>}
          </div>
          <div>
            <Label required>Editor-in-Chief</Label>
            <Input {...register('editorInChief')} placeholder="Dr. Name Surname" />
            {errors.editorInChief && <span className="text-xs text-red-600">{String(errors.editorInChief)}</span>}
          </div>
        </div>

        {section('Journal Logo & Editor Signature', ImageIcon)}
        <div className="grid gap-6 md:grid-cols-2">
          <Card padded={false}>
            <div className="p-6">
              <Label required>Journal Logo</Label>
              <FileUpload
                accept="image/*"
                label="Upload journal logo (PNG/JPG)"
                onChange={handleLogoChange}
                value={logoUrl ?? null}
              />
            </div>
          </Card>
          <Card padded={false}>
            <div className="p-6">
              <Label required>Editor Signature</Label>
              <FileUpload
                accept="image/*"
                label="Upload editor's signature (PNG/JPG)"
                onChange={handleSignatureChange}
                value={signatureUrl ?? null}
              />
            </div>
          </Card>
        </div>

        {section('Reviewer Details', User)}
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <Label required>Reviewer Full Name</Label>
            <Input {...register('reviewerName')} placeholder="Dr. Reviewer Name" />
            {errors.reviewerName && <span className="text-xs text-red-600">{String(errors.reviewerName)}</span>}
          </div>
          <div>
            <Label required>Institution</Label>
            <Input {...register('reviewerInstitution')} placeholder="University / Institute" />
            {errors.reviewerInstitution && <span className="text-xs text-red-600">{String(errors.reviewerInstitution)}</span>}
          </div>
          <div className="lg:col-span-2">
            <Label required>Review Topic / Manuscript</Label>
            <Input {...register('reviewTopic')} placeholder="e.g. Machine Learning in Healthcare" />
            {errors.reviewTopic && <span className="text-xs text-red-600">{String(errors.reviewTopic)}</span>}
          </div>
          <div>
            <Label required>Certificate Date</Label>
            <Input type="date" {...register('certificateDate')} />
            {errors.certificateDate && <span className="text-xs text-red-600">{String(errors.certificateDate)}</span>}
          </div>
          <div>
            <Label required>Certificate Number</Label>
            <div className="flex gap-2">
              <Input
                {...register('certificateNumber')}
                placeholder="RC-..."
                readOnly
                className="bg-premium-dark/5"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setValue('certificateNumber', generateCertificateNumber())
                }
              >
                Regenerate
              </Button>
            </div>
            {errors.certificateNumber && <span className="text-xs text-red-600">{String(errors.certificateNumber)}</span>}
          </div>
        </div>

        <div className="pt-6">
          <Button
            type="submit"
            className="w-full premium-btn-primary py-4 text-lg"
          >
            <Download className="w-5 h-5 mr-2" /> Generate & Preview Certificate
          </Button>
        </div>
      </form>
    </div>
  )
}
