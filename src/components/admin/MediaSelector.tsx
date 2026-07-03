'use client'

import { useState, useRef, useEffect } from 'react'

interface MediaFile {
  id: number
  name: string
  url: string
  alt?: string
}

interface MediaSelectorProps {
  onSelect: (url: string) => void
  onClose: () => void
  currentImage?: string
}

export default function MediaSelector({ onSelect, onClose, currentImage }: MediaSelectorProps) {
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([
    { id: 1, name: 'hero-image.jpg', url: 'https://picsum.photos/seed/media1/800/600', alt: 'Hero Image' },
    { id: 2, name: 'blog-banner.png', url: 'https://picsum.photos/seed/media2/800/600', alt: 'Blog Banner' },
    { id: 3, name: 'team-photo.jpg', url: 'https://picsum.photos/seed/media3/800/600', alt: 'Team Photo' },
    { id: 4, name: 'product-shot.jpg', url: 'https://picsum.photos/seed/media4/800/600', alt: 'Product' },
    { id: 5, name: 'office-space.jpg', url: 'https://picsum.photos/seed/media5/800/600', alt: 'Office' },
    { id: 6, name: 'event-photo.jpg', url: 'https://picsum.photos/seed/media6/800/600', alt: 'Event' },
  ])
  const [selectedImage, setSelectedImage] = useState<string>(currentImage || '')
  const [showUpload, setShowUpload] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [urlInput, setUrlInput] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFiles = (files: FileList) => {
    setUploading(true)
    
    Array.from(files).forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const newFile: MediaFile = {
            id: Date.now() + Math.random(),
            name: file.name,
            url: e.target?.result as string,
            alt: file.name.replace(/\.[^/.]+$/, ''),
          }
          setMediaFiles(prev => [newFile, ...prev])
          setSelectedImage(newFile.url)
        }
        reader.readAsDataURL(file)
      }
    })
    
    setTimeout(() => {
      setUploading(false)
      setShowUpload(false)
    }, 1000)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files)
    }
  }

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      const newFile: MediaFile = {
        id: Date.now(),
        name: 'External Image',
        url: urlInput.trim(),
        alt: 'External Image',
      }
      setMediaFiles(prev => [newFile, ...prev])
      setSelectedImage(newFile.url)
      setUrlInput('')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="max-w-5xl w-full max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col" 
        style={{ backgroundColor: 'var(--bg-primary)' }} onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
          <div>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Select Image</h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              Choose from library or upload new
            </p>
          </div>
           <button onClick={onClose} className="p-2 rounded-lg hover:opacity-80 transition-all" 
             style={{ backgroundColor: 'var(--bg-secondary)' }}
             type="button"
             aria-label="Close media selector">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 py-3 border-b flex gap-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-secondary)' }}>
           <button 
             onClick={() => setShowUpload(false)}
             className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${!showUpload ? 'shadow-sm' : ''}`}
             style={{ 
               backgroundColor: !showUpload ? 'var(--bg-primary)' : 'transparent',
               color: !showUpload ? 'var(--accent)' : 'var(--text-secondary)'
             }}
             type="button"
             aria-label="View media library">
             Media Library
           </button>
           <button 
             onClick={() => setShowUpload(true)}
             className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${showUpload ? 'shadow-sm' : ''}`}
             style={{ 
               backgroundColor: showUpload ? 'var(--bg-primary)' : 'transparent',
               color: showUpload ? 'var(--accent)' : 'var(--text-secondary)'
             }}
             type="button"
             aria-label="Upload new media">
             Upload New
           </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {showUpload ? (
            <div className="space-y-6">
              {/* Drag & Drop Upload */}
              <div 
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${dragActive ? 'scale-105' : ''}`}
                style={{ 
                  borderColor: dragActive ? '#6366f1' : 'var(--border)', 
                  backgroundColor: dragActive ? 'rgba(99, 102, 241, 0.05)' : 'var(--bg-secondary)' 
                }}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}>
                {uploading ? (
                  <div>
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-transparent mx-auto mb-4" 
                      style={{ borderColor: 'var(--accent)' }}></div>
                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Uploading...</p>
                  </div>
                ) : (
                  <>
                    <div className="text-6xl mb-4">📤</div>
                    <p className="font-semibold text-xl mb-2" style={{ color: 'var(--text-primary)' }}>
                      Drag and drop your image here
                    </p>
                    <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
                      or click to browse from your device
                    </p>
                     <input type="file" ref={fileInputRef} className="hidden" multiple accept="image/*" onChange={handleFileInput} />
                     <button 
                       onClick={() => fileInputRef.current?.click()} 
                       className="px-8 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition-all shadow-lg"
                       style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                       type="button"
                       aria-label="Choose files to upload">
                       Choose Files
                     </button>
                    <p className="mt-4 text-xs" style={{ color: 'var(--text-tertiary)' }}>
                      Supports: JPG, PNG, GIF, WebP (Max 10MB each)
                    </p>
                  </>
                )}
              </div>

              {/* URL Input */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                  Or paste image URL
                </label>
                <div className="flex gap-2">
                  <input 
                    type="url" 
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="flex-1 px-4 py-3 border rounded-xl outline-none focus:ring-2 transition-all"
                    style={{ 
                      backgroundColor: 'var(--bg-secondary)', 
                      borderColor: 'var(--border)', 
                      color: 'var(--text-primary)' 
                    }}
                  />
                   <button 
                     onClick={handleUrlSubmit}
                     disabled={!urlInput.trim()}
                     className="px-6 py-3 rounded-xl text-white font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                     style={{ backgroundColor: 'var(--accent)' }}
                     type="button"
                     aria-label="Add image from URL">
                     Add URL
                   </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {mediaFiles.map((file) => (
                <div 
                  key={file.id}
                  onClick={() => setSelectedImage(file.url)}
                  className={`relative rounded-xl overflow-hidden cursor-pointer transition-all hover:scale-105 ${
                    selectedImage === file.url ? 'ring-4 ring-offset-2' : 'hover:shadow-lg'
                  }`}
                  style={{ 
                    backgroundColor: 'var(--bg-secondary)' 
                  } as React.CSSProperties}>
                  <div className="aspect-square">
                    <img src={file.url} alt={file.alt} className="w-full h-full object-cover" />
                  </div>
                  {selectedImage === file.url && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                        <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                  )}
                  <div className="p-2">
                    <p className="text-xs font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                      {file.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex items-center justify-between" 
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {selectedImage ? (
              <span className="font-medium" style={{ color: 'var(--accent)' }}>Image selected</span>
            ) : (
              <span>No image selected</span>
            )}
          </div>
           <div className="flex gap-3">
             <button 
               onClick={onClose}
               className="px-6 py-2.5 rounded-xl font-medium transition-all hover:opacity-80"
               style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
               type="button"
               aria-label="Cancel selection">
               Cancel
             </button>
             <button 
               onClick={() => {
                 if (selectedImage) {
                   onSelect(selectedImage)
                   onClose()
                 }
               }}
               disabled={!selectedImage}
               className="px-6 py-2.5 rounded-xl text-white font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
               style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
               type="button"
               aria-label="Select image">
               Select Image
             </button>
           </div>
        </div>
      </div>
    </div>
  )
}
