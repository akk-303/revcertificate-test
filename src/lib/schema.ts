import { z } from 'zod'

export const journalSchema = z.object({
  name: z.string().min(2, 'Journal name is required'),
  issn: z.string().min(1, 'ISSN is required'),
  publisher: z.string().min(2, 'Publisher is required'),
  address: z.string().min(2, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  country: z.string().min(2, 'Country is required'),
  website: z.string().url('Enter a valid website URL').optional().or(z.literal('')),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(1, 'Phone number is required'),
  editorInChief: z.string().min(2, 'Editor-in-Chief name is required'),
})

export const certificateSchema = journalSchema.extend({
  reviewerName: z.string().min(2, 'Reviewer name is required'),
  reviewerInstitution: z.string().min(2, 'Institution is required'),
  reviewTopic: z.string().min(2, 'Review topic is required'),
  certificateDate: z.string().min(1, 'Date is required'),
  signatureUrl: z.string().optional(),
  logoUrl: z.string().optional(),
  certificateNumber: z.string().min(1, 'Certificate number is required'),
})

export type JournalFormData = z.infer<typeof journalSchema>
export type CertificateFormData = z.infer<typeof certificateSchema>
