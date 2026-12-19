import React from 'react'
import { cn } from '@/lib/utils'
import Button from './Button'
import { Label } from './Label'

interface FileUploadProps {
  label?: string
  accept?: string
  onChange: (file: File | null, preview: string | null) => void
  value?: string | null
  disabled?: boolean
  className?: string
}

export const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  ({ className, label = 'Upload file', accept, onChange, value, disabled, ...props }, ref) => {
    const [preview, setPreview] = React.useState<string | null>(value ?? null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0] ?? null
      if (!file) {
        onChange(null, null)
        setPreview(null)
        return
      }
      const url = URL.createObjectURL(file)
      onChange(file, url)
      setPreview(url)
    }

    return (
      <div ref={ref} className={cn('relative', className)} {...props}>
        <Label htmlFor="file-upload" className="cursor-pointer block">
          {label}
        </Label>
        <input
          id="file-upload"
          type="file"
          accept={accept}
          className="sr-only"
          onChange={handleChange}
          disabled={disabled}
        />
        {preview && (
          <div className="mt-3 flex items-center gap-3">
            <img
              src={preview}
              alt="preview"
              className="w-20 h-20 rounded-xl object-cover border border-premium-line bg-white"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onChange(null, null)
                setPreview(null)
              }}
            >
              Remove
            </Button>
          </div>
        )}
      </div>
    )
  },
)
FileUpload.displayName = 'FileUpload'
