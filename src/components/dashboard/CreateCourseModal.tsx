'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Upload, FileText, Image, FileType, Check, Sparkles, Calendar, Trash2 } from 'lucide-react'
import type { CreateCourseModalProps } from './types'

type Step = 'info' | 'upload' | 'ready'

interface LocalFile {
  id: string
  name: string
  size: string
  type: 'pdf' | 'image' | 'text'
  progress: number
}

function fileIcon(type: string) {
  if (type === 'pdf') return FileText
  if (type === 'image') return Image
  return FileType
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function getFileType(name: string): 'pdf' | 'image' | 'text' {
  const ext = name.split('.').pop()?.toLowerCase()
  if (ext === 'pdf') return 'pdf'
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'heic'].includes(ext ?? '')) return 'image'
  return 'text'
}

const STEPS: Step[] = ['info', 'upload', 'ready']

export function CreateCourseModal({ open, onClose, onSubmit, onUploadMaterials, onGenerateFirstExam }: CreateCourseModalProps) {
  const [step, setStep] = useState<Step>('info')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [examDate, setExamDate] = useState('')
  const [files, setFiles] = useState<LocalFile[]>([])
  const [dragging, setDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSubmitInfo = () => {
    if (!name.trim()) return
    onSubmit?.({ name: name.trim(), description: description.trim(), examDate: examDate || null })
    setStep('upload')
  }

  const simulateUpload = useCallback((newFiles: LocalFile[]) => {
    newFiles.forEach((f) => {
      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 25 + 10
        if (progress >= 100) {
          progress = 100
          clearInterval(interval)
        }
        setFiles((prev) => prev.map((pf) => (pf.id === f.id ? { ...pf, progress } : pf)))
      }, 200)
    })
  }, [])

  const handleFiles = useCallback((fileList: FileList | null) => {
    if (!fileList) return
    const newFiles: LocalFile[] = Array.from(fileList).map((f, i) => ({
      id: `file-${Date.now()}-${i}`,
      name: f.name,
      size: formatFileSize(f.size),
      type: getFileType(f.name),
      progress: 0,
    }))
    setFiles((prev) => [...prev, ...newFiles])
    onUploadMaterials?.(Array.from(fileList))
    simulateUpload(newFiles)
  }, [onUploadMaterials, simulateUpload])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    handleFiles(e.dataTransfer.files)
  }, [handleFiles])

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id))
  const allUploaded = files.length > 0 && files.every((f) => f.progress >= 100)

  const handleClose = () => {
    setStep('info'); setName(''); setDescription(''); setExamDate(''); setFiles([])
    onClose?.()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div className="fixed inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={handleClose} />

      <motion.div className="relative w-full max-w-[480px] overflow-hidden rounded-2xl"
        style={{ background: '#0D0D1A', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 24px 80px rgba(0,0,0,0.6)' }}
        initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}>

        {/* Top gradient line */}
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #7C3AED, transparent)' }} />

        {/* Close button */}
        <button onClick={handleClose}
          className="absolute right-4 top-4 z-10 rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-white/6 hover:text-zinc-300">
          <X className="h-5 w-5" />
        </button>

        {/* Step indicator */}
        <div className="flex items-center gap-2 px-6 pt-6">
          {STEPS.map((s, i) => {
            const stepIndex = STEPS.indexOf(step)
            const isPast = stepIndex > i
            const isCurrent = stepIndex === i
            return (
              <div key={s} className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold transition-all"
                  style={isCurrent ? { background: 'linear-gradient(135deg, #7C3AED, #5B21B6)', color: 'white' }
                    : isPast ? { background: 'rgba(124,58,237,0.2)', color: '#A78BFA' }
                    : { background: 'rgba(255,255,255,0.05)', color: '#52525b' }}>
                  {isPast ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </div>
                {i < 2 && (
                  <div className="h-px w-8 transition-all"
                    style={{ background: isPast ? 'rgba(124,58,237,0.4)' : 'rgba(255,255,255,0.08)' }} />
                )}
              </div>
            )
          })}
        </div>

        {/* Step: Course Info */}
        {step === 'info' && (
          <div className="p-6">
            <h2 className="text-lg font-bold text-white">Create New Course</h2>
            <p className="mt-1 text-sm text-zinc-500">Name your course and add optional details.</p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-400">
                  Course Name <span className="text-rose-400">*</span>
                </label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Organic Chemistry" autoFocus
                  className="w-full rounded-xl border px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: name ? 'rgba(124,58,237,0.5)' : 'rgba(255,255,255,0.08)', boxShadow: name ? '0 0 0 3px rgba(124,58,237,0.1)' : 'none' }}
                  onKeyDown={(e) => { if (e.key === 'Enter' && name.trim()) handleSubmitInfo() }} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-400">
                  Description <span className="text-xs font-normal text-zinc-600">(optional)</span>
                </label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief course description or notes..." rows={2}
                  className="w-full resize-none rounded-xl border px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }} />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-400">
                  <Calendar className="h-3.5 w-3.5 text-zinc-600" />
                  Exam Date <span className="text-xs font-normal text-zinc-600">(optional)</span>
                </label>
                <input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm text-white outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)', colorScheme: 'dark' }} />
              </div>
            </div>

            <button onClick={handleSubmitInfo} disabled={!name.trim()}
              className="mt-6 w-full rounded-xl py-3 text-sm font-semibold transition-all btn-primary disabled:opacity-30 disabled:cursor-not-allowed text-white">
              Continue
            </button>
          </div>
        )}

        {/* Step: Upload Materials */}
        {step === 'upload' && (
          <div className="p-6">
            <h2 className="text-lg font-bold text-white">Upload Materials</h2>
            <p className="mt-1 text-sm text-zinc-500">Add your notes, slides, or past papers to generate practice exams.</p>

            <div onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)} onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 transition-all"
              style={{ borderColor: dragging ? '#7C3AED' : 'rgba(255,255,255,0.1)', background: dragging ? 'rgba(124,58,237,0.08)' : 'rgba(255,255,255,0.02)' }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full"
                style={{ background: dragging ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.05)' }}>
                <Upload className={`h-5 w-5 ${dragging ? 'text-violet-400' : 'text-zinc-600'}`} />
              </div>
              <p className="mt-3 text-sm font-medium text-zinc-300">
                {dragging ? 'Drop files here' : 'Drag & drop files here'}
              </p>
              <p className="mt-1 text-xs text-zinc-600">PDF, images, or text files</p>
              <input ref={fileInputRef} type="file" multiple
                accept=".pdf,.jpg,.jpeg,.png,.gif,.webp,.txt,.md"
                onChange={(e) => handleFiles(e.target.files)} className="hidden" />
            </div>

            {files.length > 0 && (
              <div className="mt-4 space-y-2">
                {files.map((f) => {
                  const Icon = fileIcon(f.type)
                  const done = f.progress >= 100
                  return (
                    <div key={f.id} className="flex items-center gap-3 rounded-xl border px-3 py-2.5"
                      style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.07)' }}>
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                        style={{ background: done ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)' }}>
                        {done ? <Check className="h-4 w-4 text-emerald-400" /> : <Icon className="h-4 w-4 text-zinc-500" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-zinc-300">{f.name}</p>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-[10px] text-zinc-600">{f.size}</span>
                          {!done && (
                            <div className="h-1 flex-1 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                              <div className="h-full rounded-full bg-violet-500 transition-all"
                                style={{ width: `${Math.min(f.progress, 100)}%` }} />
                            </div>
                          )}
                          {done && <span className="text-[10px] font-medium text-emerald-400">Uploaded</span>}
                        </div>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); removeFile(f.id) }}
                        className="rounded-md p-1 text-zinc-600 transition-colors hover:bg-white/6 hover:text-zinc-400">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button onClick={() => setStep('info')}
                className="rounded-xl border px-4 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/4"
                style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                Back
              </button>
              <button onClick={() => allUploaded && setStep('ready')} disabled={!allUploaded}
                className="flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all btn-primary disabled:opacity-30 disabled:cursor-not-allowed text-white">
                {files.length === 0 ? 'Upload files to continue' : allUploaded ? 'Continue' : 'Uploading...'}
              </button>
            </div>
          </div>
        )}

        {/* Step: Ready */}
        {step === 'ready' && (
          <div className="p-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
              style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.2)' }}>
              <Check className="h-8 w-8 text-emerald-400" />
            </div>
            <h2 className="text-lg font-bold text-white">Your materials are ready</h2>
            <p className="mt-1 text-sm text-zinc-500">
              <span className="font-medium text-zinc-300">{name}</span> has been created with{' '}
              {files.length} file{files.length !== 1 ? 's' : ''}.
            </p>

            <div className="mx-auto mt-5 max-w-xs rounded-xl border px-4 py-3"
              style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)' }}>
              <div className="flex items-center justify-center gap-4 text-xs text-zinc-500">
                {files.filter((f) => f.type === 'pdf').length > 0 && (
                  <span className="flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5" />
                    {files.filter((f) => f.type === 'pdf').length} PDF
                  </span>
                )}
                {files.filter((f) => f.type === 'image').length > 0 && (
                  <span className="flex items-center gap-1">
                    <Image className="h-3.5 w-3.5" />
                    {files.filter((f) => f.type === 'image').length} image{files.filter((f) => f.type === 'image').length !== 1 ? 's' : ''}
                  </span>
                )}
                {files.filter((f) => f.type === 'text').length > 0 && (
                  <span className="flex items-center gap-1">
                    <FileType className="h-3.5 w-3.5" />
                    {files.filter((f) => f.type === 'text').length} text
                  </span>
                )}
              </div>
            </div>

            <button onClick={() => onGenerateFirstExam?.()}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl btn-primary py-3 text-sm font-semibold text-white">
              <Sparkles className="h-4 w-4" />
              Generate Your First Exam
            </button>
            <button onClick={handleClose}
              className="mt-2 w-full py-2 text-sm text-zinc-600 transition-colors hover:text-zinc-400">
              I'll do this later
            </button>
          </div>
        )}
      </motion.div>
    </div>
  )
}
