export interface Journal {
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

export interface Certificate {
  id: string
  journal: Journal
  reviewerName: string
  reviewerInstitution: string
  reviewTopic: string
  certificateDate: string
  signatureUrl?: string | null
  certificateNumber: string
  createdAt: string
}
