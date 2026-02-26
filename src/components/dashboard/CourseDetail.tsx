import { ArrowLeft, Sparkles, Calendar, FileText, Image, FileType, Trash2, Upload, BookOpen } from 'lucide-react'
import type { CourseDetailProps, Material } from './types'
import { MasteryBar } from './MasteryBar'
import { ExamHistoryRow } from './ExamHistoryRow'
import { TopicMasteryGrid } from './TopicMasteryGrid'

function materialIcon(type: Material['fileType']) {
  if (type === 'pdf') return FileText
  if (type === 'image') return Image
  return FileType
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function daysUntil(dateStr: string): string {
  const diff = Math.ceil((new Date(dateStr).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
  if (diff < 0) return 'Past'
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  return `${diff} days`
}

export function CourseDetail({
  course, materials, examHistory, topicMasteries,
  onGenerateExam, onReviewExam, onUploadMaterials, onDeleteMaterial, onBack,
}: CourseDetailProps) {
  return (
    <div className="min-h-full p-6 lg:p-10" style={{ background: '#07070F' }}>
      <div className="mx-auto max-w-5xl">
        {/* Back button */}
        <button onClick={() => onBack?.()}
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-violet-400">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </button>

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-white">{course.name}</h1>
            {course.description && (
              <p className="mt-1 text-sm text-zinc-500">{course.description}</p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {course.examDate && (
                <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-violet-300"
                  style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}>
                  <Calendar className="h-3 w-3" />
                  Exam: {formatDate(course.examDate)} ({daysUntil(course.examDate)})
                </span>
              )}
              <span className="text-xs text-zinc-600">{course.examsCount} exams taken</span>
              <span className="text-zinc-700">·</span>
              <span className="text-xs text-zinc-600">
                Latest score: <span className="font-medium text-zinc-400">{course.latestScore}%</span>
              </span>
            </div>
            <div className="mt-3 w-48">
              <MasteryBar breakdown={course.masteryBreakdown} />
            </div>
          </div>
          <button onClick={() => onGenerateExam?.()}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl btn-primary px-5 py-2.5 text-sm font-semibold text-white">
            <Sparkles className="h-4 w-4" />
            Generate New Exam
          </button>
        </div>

        {/* Materials Section */}
        <div className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-600">Materials</h2>
            <button onClick={() => onUploadMaterials?.([])}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/4"
              style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <Upload className="h-3.5 w-3.5" />
              Upload More
            </button>
          </div>

          {materials.length === 0 ? (
            <div className="mt-4 rounded-xl border-2 border-dashed px-6 py-10 text-center"
              style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <BookOpen className="mx-auto h-8 w-8 text-zinc-700" />
              <p className="mt-2 text-sm text-zinc-500">No materials uploaded yet</p>
              <button onClick={() => onUploadMaterials?.([])}
                className="mt-3 text-sm font-medium text-violet-400 hover:text-violet-300">
                Upload your first file
              </button>
            </div>
          ) : (
            <div className="mt-4 overflow-hidden rounded-2xl border"
              style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.08)' }}>
              {materials.map((mat, i) => {
                const Icon = materialIcon(mat.fileType)
                return (
                  <div key={mat.id}
                    className={`flex items-center gap-3 px-4 py-3 ${i > 0 ? 'border-t' : ''}`}
                    style={i > 0 ? { borderColor: 'rgba(255,255,255,0.06)' } : {}}>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.05)' }}>
                      <Icon className="h-4 w-4 text-zinc-500" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-zinc-300">{mat.fileName}</p>
                      <p className="text-[11px] text-zinc-600">{mat.fileSize} · {formatDate(mat.uploadedAt)}</p>
                    </div>
                    <button onClick={() => onDeleteMaterial?.(mat.id)}
                      className="rounded-md p-1.5 text-zinc-600 transition-colors hover:bg-rose-500/10 hover:text-rose-400">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Exam History Section */}
        <div className="mt-10">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-600">Exam History</h2>

          {examHistory.length === 0 ? (
            <div className="mt-4 rounded-xl border-2 border-dashed px-6 py-10 text-center"
              style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <Sparkles className="mx-auto h-8 w-8 text-zinc-700" />
              <p className="mt-2 text-sm text-zinc-500">No exams taken yet</p>
              <button onClick={() => onGenerateExam?.()}
                className="mt-3 text-sm font-medium text-violet-400 hover:text-violet-300">
                Generate your first exam
              </button>
            </div>
          ) : (
            <div className="mt-4 overflow-hidden rounded-2xl border"
              style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.08)' }}>
              {examHistory.map((entry, i) => (
                <ExamHistoryRow key={entry.id} entry={entry} even={i % 2 === 1}
                  onReview={() => onReviewExam?.(entry.id)} />
              ))}
            </div>
          )}
        </div>

        {/* Topic Mastery Section */}
        <div className="mt-10 pb-10">
          <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-600">Topic Mastery</h2>
          {topicMasteries.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed px-6 py-10 text-center"
              style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <p className="text-sm text-zinc-500">Take an exam to see topic mastery</p>
            </div>
          ) : (
            <TopicMasteryGrid topics={topicMasteries} />
          )}
        </div>
      </div>
    </div>
  )
}
