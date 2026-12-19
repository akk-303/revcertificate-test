import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Certificate, Journal } from '@/types'

export interface CertificateState {
  certificates: Certificate[]
  currentCertificate: Certificate | null
  setCertificates: (certs: Certificate[]) => void
  addCertificate: (cert: Certificate) => void
  updateCertificate: (id: string, patch: Partial<Certificate>) => void
  setCurrent: (cert: Certificate | null) => void
  removeCertificate: (id: string) => void
}

const initialJournal: Journal = {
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
  logoUrl: null,
}

const initialCertificate: Certificate = {
  id: '',
  journal: { ...initialJournal },
  reviewerName: '',
  reviewerInstitution: '',
  reviewTopic: '',
  certificateDate: new Date().toISOString().split('T')[0],
  signatureUrl: null,
  certificateNumber: '',
  createdAt: new Date().toISOString(),
}

export const useCertificateStore = create<CertificateState>()(
  persist(
    (set) => ({
      certificates: [],
      currentCertificate: { ...initialCertificate },
      setCertificates: (certs: Certificate[]) => set({ certificates: certs }),
      addCertificate: (cert: Certificate) =>
        set((state) => ({ certificates: [cert, ...state.certificates] })),
      updateCertificate: (id: string, patch: Partial<Certificate>) =>
        set((state) => ({
          certificates: state.certificates.map((c) =>
            c.id === id ? { ...c, ...patch } : c,
          ),
        })),
      setCurrent: (cert: Certificate | null) => set({ currentCertificate: cert }),
      removeCertificate: (id: string) =>
        set((state) => ({
          certificates: state.certificates.filter((c) => c.id !== id),
        })),
    }),
    {
      name: 'reviewer-certificate-storage',
    },
  ),
)
