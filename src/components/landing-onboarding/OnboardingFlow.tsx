'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, X, Check, Loader2, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react'
import type { OnboardingProps } from './types'

export function OnboardingFlow({ steps, onCreateCourse, onUploadMaterials, onSkip, onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [courseName, setCourseName] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [loadingIndex, setLoadingIndex] = useState(-1)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const step = steps[currentStep]
  const isNameStep = currentStep === 0
  const isUploadStep = currentStep === 1
  const isGeneratingStep = currentStep === 2

  useEffect(() => {
    if (!isGeneratingStep || !step?.loadingSteps) return
    setLoadingIndex(0)
    const total = step.loadingSteps.length
    let idx = 0
    const interval = setInterval(() => {
      idx++
      if (idx >= total) {
        clearInterval(interval)
        setLoadingIndex(total - 1)
        setTimeout(() => onComplete?.(), 1400)
      } else {
        setLoadingIndex(idx)
      }
    }, 1800)
    return () => clearInterval(interval)
  }, [isGeneratingStep, step?.loadingSteps, onComplete])

  const handleNext = () => {
    if (isNameStep) { onCreateCourse?.(courseName); setCurrentStep(1) }
    else if (isUploadStep) { onUploadMaterials?.(files); setCurrentStep(2) }
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setIsDragging(false)
    const dropped = Array.from(e.dataTransfer.files).filter(f => f.name.toLowerCase().endsWith('.pdf'))
    setFiles(prev => [...prev, ...dropped])
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return
    setFiles(prev => [...prev, ...Array.from(e.target.files!)])
    e.target.value = ''
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-12" style={{ background: '#07070F' }}>
      {/* Aurora */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[500px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)', filter: 'blur(60px)' }} />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="mb-10 flex items-center justify-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl" style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)', boxShadow: '0 0 20px rgba(124,58,237,0.4)' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1L12.5 4.5V10.5L7 13.5L1.5 10.5V4.5L7 1Z" fill="white" fillOpacity="0.95"/></svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-white">Study<span className="text-violet-400">Pilot</span></span>
        </div>

        {/* Step indicator */}
        <div className="mb-10 flex items-center justify-center gap-3">
          {steps.map((s, i) => (
            <div key={s.step} className="flex items-center gap-3">
              <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all duration-400 ${
                i < currentStep ? 'text-white' : i === currentStep ? 'text-white' : 'text-zinc-600'
              }`} style={i <= currentStep ? { background: 'linear-gradient(135deg, #7C3AED, #5B21B6)', boxShadow: i === currentStep ? '0 0 16px rgba(124,58,237,0.4)' : 'none' } : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                {i < currentStep ? <Check className="h-4 w-4" /> : s.step}
              </div>
              {i < steps.length - 1 && (
                <div className="h-px w-10 transition-all duration-500" style={{ background: i < currentStep ? '#7C3AED' : 'rgba(255,255,255,0.08)' }} />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div key={currentStep}
            initial={{ opacity: 0, x: 20, scale: 0.98 }} animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.98 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-white/8 p-8 shadow-2xl"
            style={{ background: '#0D0D1A', boxShadow: '0 24px 80px rgba(0,0,0,0.6)' }}>

            {/* Top gradient line */}
            <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #7C3AED, transparent)' }} />

            {/* Step 1: Name */}
            {isNameStep && (
              <div>
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}>
                  <Sparkles className="h-5 w-5 text-violet-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">{step.title}</h2>
                <p className="mt-2 text-sm text-zinc-500">{step.description}</p>

                <input type="text" value={courseName} onChange={e => setCourseName(e.target.value)}
                  placeholder={step.placeholder} autoFocus
                  className="mt-7 w-full rounded-xl border px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: courseName ? 'rgba(124,58,237,0.5)' : 'rgba(255,255,255,0.08)', boxShadow: courseName ? '0 0 0 3px rgba(124,58,237,0.1)' : 'none' }}
                  onKeyDown={e => { if (e.key === 'Enter' && courseName.trim()) handleNext() }} />

                <div className="mt-8 flex items-center justify-between">
                  <button onClick={() => onSkip?.()} className="text-sm text-zinc-600 transition-colors hover:text-zinc-400">Skip for now</button>
                  <button onClick={handleNext} disabled={!courseName.trim()}
                    className="inline-flex items-center gap-2 rounded-xl btn-primary px-6 py-3 text-sm font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed">
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Upload */}
            {isUploadStep && (
              <div>
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}>
                  <Upload className="h-5 w-5 text-violet-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">{step.title}</h2>
                <p className="mt-2 text-sm text-zinc-500">{step.description}</p>

                <div onDragOver={e => { e.preventDefault(); setIsDragging(true) }}
                  onDragLeave={() => setIsDragging(false)} onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-7 cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all duration-200"
                  style={{ borderColor: isDragging ? '#7C3AED' : 'rgba(255,255,255,0.08)', background: isDragging ? 'rgba(124,58,237,0.08)' : 'rgba(255,255,255,0.02)' }}>
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: isDragging ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.05)' }}>
                    <Upload className={`h-5 w-5 ${isDragging ? 'text-violet-400' : 'text-zinc-600'}`} />
                  </div>
                  <p className="text-sm font-medium text-zinc-300">{isDragging ? 'Drop your files here' : 'Drag & drop PDFs here'}</p>
                  <p className="mt-1 text-xs text-zinc-600">or click to browse · up to {step.maxSizeMb || 50}MB each</p>
                  <input ref={fileInputRef} type="file" accept=".pdf" multiple onChange={handleFileSelect} className="hidden" />
                </div>

                {files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {files.map((file, idx) => (
                      <div key={`${file.name}-${idx}`}
                        className="flex items-center gap-3 rounded-xl border border-white/6 px-4 py-3"
                        style={{ background: 'rgba(255,255,255,0.03)' }}>
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(124,58,237,0.15)' }}>
                          <FileText className="h-3.5 w-3.5 text-violet-400" />
                        </div>
                        <span className="flex-1 truncate text-xs text-zinc-300">{file.name}</span>
                        <span className="text-[10px] text-zinc-600">{(file.size / 1024 / 1024).toFixed(1)}MB</span>
                        <button onClick={e => { e.stopPropagation(); setFiles(prev => prev.filter((_, i) => i !== idx)) }}
                          className="rounded-lg p-1 text-zinc-600 transition-colors hover:bg-white/6 hover:text-zinc-400">
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-8 flex items-center justify-between">
                  <button onClick={() => setCurrentStep(0)} className="inline-flex items-center gap-1.5 text-sm text-zinc-600 transition-colors hover:text-zinc-400">
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <button onClick={handleNext} disabled={files.length === 0}
                    className="inline-flex items-center gap-2 rounded-xl btn-primary px-6 py-3 text-sm font-semibold text-white disabled:opacity-30 disabled:cursor-not-allowed">
                    Generate Exam <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Generating */}
            {isGeneratingStep && step.loadingSteps && (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl" style={{ background: loadingIndex >= step.loadingSteps.length - 1 ? 'rgba(16,185,129,0.12)' : 'rgba(124,58,237,0.12)' }}>
                  {loadingIndex < step.loadingSteps.length - 1
                    ? <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
                    : <Check className="h-8 w-8 text-emerald-400" />}
                </div>
                <h2 className="mt-6 text-2xl font-bold text-white">{step.title}</h2>
                <p className="mt-2 text-sm text-zinc-500">{step.description}</p>
                <div className="mx-auto mt-8 max-w-xs space-y-3">
                  {step.loadingSteps.map((label, i) => (
                    <div key={label} className={`flex items-center gap-3 text-sm transition-all duration-300 ${i < loadingIndex ? 'text-zinc-600' : i === loadingIndex ? 'font-semibold text-white' : 'text-zinc-800'}`}>
                      {i < loadingIndex ? <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                        : i === loadingIndex ? (loadingIndex === step.loadingSteps!.length - 1 ? <Check className="h-4 w-4 shrink-0 text-emerald-500" /> : <Loader2 className="h-4 w-4 shrink-0 animate-spin text-violet-400" />)
                        : <div className="h-4 w-4 shrink-0 rounded-full border border-white/10" />}
                      {label}
                    </div>
                  ))}
                </div>
                <div className="mx-auto mt-8 h-1.5 max-w-xs overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${((loadingIndex + 1) / step.loadingSteps.length) * 100}%`, background: 'linear-gradient(90deg, #7C3AED, #06B6D4)' }} />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {isUploadStep && (
          <p className="mt-5 text-center text-xs text-zinc-700">
            You can always upload more materials later from your course page.
          </p>
        )}
      </div>
    </div>
  )
}
