import { useState, useRef } from 'react'
import { uploadToCloudinary } from '../../utils/cloudinary.js'
import Spinner from './Spinner.jsx'

export default function ImageUpload({ onUpload, folder, currentUrl, className }) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(currentUrl || null)
  const [error, setError] = useState(null)
  const inputRef = useRef()

  const handleChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setError(null)
    setPreview(URL.createObjectURL(file))
    setUploading(true)

    try {
      const result = await uploadToCloudinary(file, folder)
      onUpload(result.secure_url, result.public_id)
    } catch (err) {
      setError(err.message)
      setPreview(currentUrl || null)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className={className}>
      <div
        className="relative w-full h-36 rounded-lg border-2 border-dashed border-border bg-surface-2 flex items-center justify-center cursor-pointer hover:border-accent transition-colors overflow-hidden"
        onClick={() => inputRef.current?.click()}
      >
        {uploading && (
          <div className="absolute inset-0 bg-surface-2/80 flex items-center justify-center">
            <Spinner />
          </div>
        )}
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center">
            <p className="text-muted text-xs">Click to upload image</p>
            <p className="text-muted/50 text-[11px] mt-1">JPG, PNG, WEBP</p>
          </div>
        )}
      </div>
      {error && <p className="text-danger text-xs mt-1">{error}</p>}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  )
}
