'use client'

import { useState, useRef } from 'react'
import AdminShell, { DeleteModal, PageHeader, PrimaryButton } from '@/components/admin/AdminShell'

interface MediaFile {
  id: number
  name: string
  size: string
  date: string
  url: string
  alt?: string
}

export default function MediaPage() {
  const [showUpload, setShowUpload] = useState(false)
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([
    { id: 1, name: 'hero-image.jpg', size: '85 KB', date: '2025-01-15', url: 'https://picsum.photos/seed/media1/400/250', alt: 'Hero Image' },
    { id: 2, name: 'blog-banner.png', size: '62 KB', date: '2025-01-20', url: 'https://picsum.photos/seed/media2/400/250', alt: 'Blog Banner' },
    { id: 3, name: 'team-photo.jpg', size: '94 KB', date: '2025-02-01', url: 'https://picsum.photos/seed/media3/400/250', alt: 'Team Photo' },
  ])
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [previewImage, setPreviewImage] = useState<MediaFile | null>(null)
  const [editImage, setEditImage] = useState<MediaFile | null>(null)
  const [editForm, setEditForm] = useState({ name: '', alt: '' })
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null)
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
            size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
            date: new Date().toISOString().split('T')[0],
            url: e.target?.result as string,
            alt: file.name.replace(/\.[^/.]+$/, ''),
          }
          setMediaFiles(prev => [newFile, ...prev])
          setPreviewImage(newFile)
        }
        reader.readAsDataURL(file)
      }
    })
    setTimeout(() => { setUploading(false); setShowUpload(false) }, 1000)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true)
    else if (e.type === 'dragleave') setDragActive(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) handleFiles(e.dataTransfer.files)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) handleFiles(e.target.files)
  }

  const handleDelete = (id: number) => {
    setMediaFiles(mediaFiles.filter(f => f.id !== id))
    setShowDeleteConfirm(null)
    if (previewImage?.id === id) setPreviewImage(null)
    if (editImage?.id === id) setEditImage(null)
  }

  const handleEdit = (file: MediaFile) => {
    setEditImage(file)
    setEditForm({ name: file.name, alt: file.alt || '' })
  }

  const handleSaveEdit = () => {
    if (editImage) {
      setMediaFiles(mediaFiles.map(f => f.id === editImage.id ? { ...f, name: editForm.name, alt: editForm.alt } : f))
      setEditImage(null)
    }
  }

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url)
  }

  return (
    <AdminShell title="Media" action={<PrimaryButton onClick={() => setShowUpload(!showUpload)}>↑ Upload</PrimaryButton>}>

      {/* Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setPreviewImage(null)}>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-white">
              <div className="relative">
                <img src={previewImage.url} alt={previewImage.alt} className="w-full max-h-[70vh] object-contain" />
                <button onClick={() => setPreviewImage(null)} className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all" type="button" aria-label="Close preview">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg text-slate-900">{previewImage.name}</h3>
                  <p className="text-sm text-slate-500">{previewImage.size} · {previewImage.date}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleCopyUrl(previewImage.url)} className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors" type="button">Copy URL</button>
                  <button onClick={() => { setPreviewImage(null); handleEdit(previewImage) }} className="px-4 py-2 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors" type="button">Edit</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editImage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setEditImage(null)}>
          <div className="max-w-lg w-full rounded-2xl shadow-2xl p-6 bg-white border border-slate-200" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Edit Image</h3>
            <img src={editImage.url} alt={editImage.alt} className="w-full h-48 object-cover rounded-xl mb-4" />
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">File Name</label>
                <input type="text" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-800" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Alt Text</label>
                <input type="text" value={editForm.alt} onChange={(e) => setEditForm({...editForm, alt: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-slate-50 text-slate-800" placeholder="Describe the image..." />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSaveEdit} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} type="button">Save Changes</button>
              <button onClick={() => setEditImage(null)} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors" type="button">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteConfirm && (
        <DeleteModal
          title="Delete File"
          description="Are you sure you want to delete this file? This cannot be undone."
          onConfirm={() => handleDelete(showDeleteConfirm)}
          onCancel={() => setShowDeleteConfirm(null)}
        />
      )}

      <PageHeader
        title="Media Library"
        subtitle={`${mediaFiles.length} files`}
        action={<PrimaryButton onClick={() => setShowUpload(!showUpload)}>↑ Upload</PrimaryButton>}
      />

      {/* Upload area */}
      {showUpload && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <div
            className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${dragActive ? 'border-indigo-400 bg-indigo-50 scale-[1.01]' : 'border-slate-200 bg-slate-50'}`}
            onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
          >
            {uploading ? (
              <div>
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4" />
                <p className="text-slate-600 font-medium">Uploading…</p>
              </div>
            ) : (
              <>
                <div className="text-5xl mb-4">📁</div>
                <p className="font-semibold text-lg text-slate-800 mb-1">Drag and drop files here</p>
                <p className="text-sm text-slate-500 mb-4">or click to browse</p>
                <input type="file" ref={fileInputRef} className="hidden" multiple accept="image/*" onChange={handleFileInput} />
                <button type="button" onClick={() => fileInputRef.current?.click()}
                  className="px-8 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition-all shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                  Choose Files
                </button>
                <p className="mt-4 text-xs text-slate-400">Supports: JPG, PNG, GIF, WebP (Max 10MB)</p>
              </>
            )}
          </div>
          <button type="button" onClick={() => setShowUpload(false)}
            className="mt-4 px-5 py-2 rounded-xl text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">
            Close
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Files', value: mediaFiles.length,                                                              color: '#6366f1' },
          { label: 'Images',      value: mediaFiles.length,                                                              color: '#10b981' },
          { label: 'Total Size',  value: `${mediaFiles.reduce((s, f) => s + parseInt(f.size.split(' ')[0]), 0)}+ KB`,   color: '#06b6d4' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-4">
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {mediaFiles.map((file) => (
          <div key={file.id} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <div className="relative h-44 cursor-pointer overflow-hidden" onClick={() => setPreviewImage(file)}>
              <img src={file.url} alt={file.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <div className="flex gap-1.5">
                  {[
                    { label: 'Preview', icon: <svg className="w-4 h-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>, onClick: (e: React.MouseEvent) => { e.stopPropagation(); setPreviewImage(file) }, cls: 'bg-white/90 hover:bg-white' },
                    { label: 'Edit',    icon: <svg className="w-4 h-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>, onClick: (e: React.MouseEvent) => { e.stopPropagation(); handleEdit(file) }, cls: 'bg-white/90 hover:bg-white' },
                    { label: 'Copy',   icon: <svg className="w-4 h-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>, onClick: (e: React.MouseEvent) => { e.stopPropagation(); handleCopyUrl(file.url) }, cls: 'bg-white/90 hover:bg-white' },
                    { label: 'Delete', icon: <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>, onClick: (e: React.MouseEvent) => { e.stopPropagation(); setShowDeleteConfirm(file.id) }, cls: 'bg-red-500/90 hover:bg-red-500' },
                  ].map((btn) => (
                    <button key={btn.label} type="button" onClick={btn.onClick} aria-label={`${btn.label} image`}
                      className={`p-2 rounded-lg transition-all ${btn.cls}`}>
                      {btn.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold text-slate-900 truncate">{file.name}</p>
              {file.alt && <p className="text-xs text-slate-400 truncate mt-0.5">Alt: {file.alt}</p>}
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-400">{file.size}</span>
                <div className="flex gap-1">
                  <button type="button" onClick={() => setPreviewImage(file)} className="p-1.5 rounded-lg text-indigo-500 hover:bg-indigo-50 transition-colors" aria-label="Preview">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </button>
                  <button type="button" onClick={() => handleEdit(file)} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors" aria-label="Edit">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button type="button" onClick={() => setShowDeleteConfirm(file.id)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition-colors" aria-label="Delete">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  )
}
