import { useState } from 'react'
import { Settings as SettingsIcon, Database, Shield, Download, Upload, RotateCcw } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { useCertificateStore } from '@/lib/store'

export const Settings = () => {
  const { certificates, setCertificates } = useCertificateStore()

  const [appName, setAppName] = useState('Reviewer Cert')
  const [supportEmail, setSupportEmail] = useState('support@example.com')
  const [defaultIssuer, setDefaultIssuer] = useState('')
  const [autoNumber, setAutoNumber] = useState(true)
  const [emailNotifications, setEmailNotifications] = useState(true)

  const handleExport = () => {
    const data = JSON.stringify(certificates, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `reviewer-certificates-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string)
        if (Array.isArray(data)) {
          setCertificates(data)
        }
      } catch {
        alert('Invalid certificates file')
      }
    }
    reader.readAsText(file)
  }

  const handleClearAll = () => {
    if (confirm('Are you sure you want to delete all certificates? This cannot be undone.')) {
      setCertificates([])
    }
  }

  const handleSave = () => {
    // Persist settings (stored in localStorage)
    localStorage.setItem(
      'reviewer-cert-settings',
      JSON.stringify({ appName, supportEmail, defaultIssuer, autoNumber, emailNotifications }),
    )
    alert('Settings saved successfully')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-bold text-premium-ink">Settings</h1>
          <p className="text-premium-muted">Manage your certificate application preferences.</p>
        </div>
        <Button onClick={handleSave} className="premium-btn-primary">
          Save Changes
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
              <SettingsIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-premium-ink">Application</h2>
              <p className="text-sm text-premium-muted">General application settings</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <Label htmlFor="app-name">Application Name</Label>
              <Input
                id="app-name"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder="Reviewer Cert"
              />
            </div>
            <div>
              <Label htmlFor="support-email">Support Email</Label>
              <Input
                id="support-email"
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                placeholder="support@example.com"
              />
            </div>
            <div>
              <Label htmlFor="default-issuer">Default Issuer / Organization</Label>
              <Input
                id="default-issuer"
                value={defaultIssuer}
                onChange={(e) => setDefaultIssuer(e.target.value)}
                placeholder="e.g. Academic Journal Publisher"
              />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-premium-ink">Preferences</h2>
              <p className="text-sm text-premium-muted">Certificate generation options</p>
            </div>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm font-medium text-premium-ink">Auto-generate certificate numbers</p>
                <p className="text-xs text-premium-muted">Automatically create unique RC- numbers</p>
              </div>
              <input
                type="checkbox"
                checked={autoNumber}
                onChange={(e) => setAutoNumber(e.target.checked)}
                className="w-5 h-5 rounded border-premium-line text-brand-600 focus:ring-brand-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm font-medium text-premium-ink">Email notifications</p>
                <p className="text-xs text-premium-muted">Send email when a certificate is generated</p>
              </div>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="w-5 h-5 rounded border-premium-line text-brand-600 focus:ring-brand-500"
              />
            </label>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-premium-ink">Data Management</h2>
              <p className="text-sm text-premium-muted">
                {certificates.length} certificate{certificates.length !== 1 ? 's' : ''} stored locally
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" /> Export Data
            </Button>
            <Button variant="outline" onClick={() => document.getElementById('import-file')?.click()}>
              <Upload className="w-4 h-4 mr-2" /> Import Data
            </Button>
            <input
              id="import-file"
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImport}
            />
            <Button variant="outline" onClick={handleClearAll} className="text-red-600 hover:text-red-700">
              <RotateCcw className="w-4 h-4 mr-2" /> Clear All
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-premium-ink">About</h2>
              <p className="text-sm text-premium-muted">Application information</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-premium-muted">Version</span>
              <span className="font-medium text-premium-ink">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-premium-muted">Data Storage</span>
              <span className="font-medium text-premium-ink">Local (Browser)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-premium-muted">Support</span>
              <span className="font-medium text-premium-ink">{supportEmail || 'Not configured'}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
