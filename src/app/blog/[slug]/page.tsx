'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Calendar } from 'lucide-react'
import { GlassNav, PillButton, Footer, Badge } from '@/components/studypilot'

// Template blog post — in production this would be driven by a CMS or MDX

export default function BlogPostPage() {
  return (
    <div className="bg-[#050505] min-h-screen">
      <GlassNav />

      <article className="pt-32 pb-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Back link */}
          <motion.a
            href="/blog"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 text-[12px] text-white/30 hover:text-white/60 transition-colors mb-10"
          >
            <ArrowLeft size={13} /> Back to blog
          </motion.a>

          {/* Article header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="flex flex-col gap-5 mb-12"
          >
            <Badge variant="blue">Study Science</Badge>
            <h1 className="text-[clamp(1.75rem,4.5vw,2.8rem)] font-semibold text-white/90 leading-[1.1] tracking-tight">
              Why spaced repetition is the single highest-leverage study technique
            </h1>
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-1.5 text-[12px] text-white/28">
                <Calendar size={11} /> 24 January 2025
              </span>
              <span className="flex items-center gap-1.5 text-[12px] text-white/28">
                <Clock size={11} /> 6 min read
              </span>
            </div>
            <div className="h-px bg-white/[0.07]" />
          </motion.div>

          {/* Article body */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="prose-studypilot"
            style={{
              '--tw-prose-body': 'rgba(255,255,255,0.55)',
            } as React.CSSProperties}
          >
            <div className="flex flex-col gap-6 text-[15px] text-white/55 leading-relaxed">
              <p>
                Most students preparing for high-stakes exams spend the majority of their
                time re-reading notes and highlighting. The research on learning and memory
                is unambiguous: this is one of the least effective approaches available.
              </p>

              <h2 className="text-xl font-semibold text-white/80 mt-4">
                The forgetting curve
              </h2>
              <p>
                Hermann Ebbinghaus documented in the 1880s that memory decays
                exponentially over time. Without any intervention, a student who learns
                material today will have forgotten roughly 70% of it within 24 hours.
                This is not a failure of effort or intelligence — it is simply how human
                memory works.
              </p>
              <p>
                Ebbinghaus also discovered that reviewing material at the right interval
                — just before the point of forgetting — dramatically extends retention and
                reduces the total review time required to achieve mastery. This is the
                foundational principle behind spaced repetition.
              </p>

              <h2 className="text-xl font-semibold text-white/80 mt-4">
                What the research actually shows
              </h2>
              <p>
                Dozens of well-controlled studies have replicated and extended
                Ebbinghaus&apos;s findings. A 2013 meta-analysis by Dunlosky et al.
                reviewed ten study techniques and rated spaced practice as one of only two
                with high utility — alongside retrieval practice (testing yourself). Both
                substantially outperformed re-reading, highlighting, summarising, and
                keyword mnemonics.
              </p>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-5">
                <p className="text-[13px] text-white/42 italic leading-relaxed">
                  &ldquo;Distributing practice over time — rather than massing it — is one
                  of the most robust findings in cognitive psychology, and one of the most
                  underutilised by students.&rdquo;
                </p>
                <p className="text-[11px] text-white/25 mt-2">
                  Dunlosky et al., Psychological Science in the Public Interest, 2013
                </p>
              </div>

              <h2 className="text-xl font-semibold text-white/80 mt-4">
                Why most students do not use it
              </h2>
              <p>
                Spaced repetition feels harder than re-reading. When you space out your
                revision, the material feels less fresh, which creates the illusion that
                you are learning less effectively. In reality, that difficulty — known as
                &ldquo;desirable difficulty&rdquo; — is exactly what drives deep encoding.
              </p>
              <p>
                Re-reading, by contrast, produces fluency without understanding. The
                material feels familiar, which students interpret as mastery. This
                metacognitive error is one of the primary reasons students are surprised
                by their exam results.
              </p>

              <h2 className="text-xl font-semibold text-white/80 mt-4">
                How to apply it in practice
              </h2>
              <p>
                The principle is simple: review material at increasing intervals. After
                first learning a concept, review it after 1 day. Then after 3 days. Then
                7. Then 14. Then 30. Each successful recall extends the interval; a failed
                recall resets it.
              </p>
              <p>
                In practice, implementing this manually is difficult. The scheduling
                overhead alone discourages most students. Effective study software
                handles this automatically — identifying what you have not reviewed
                recently, surfacing it at the right time, and adjusting intervals based
                on your performance.
              </p>

              <div className="rounded-xl border border-blue-500/[0.15] bg-blue-500/[0.05] p-5 mt-2">
                <p className="text-[13px] text-white/55 leading-relaxed">
                  <span className="font-semibold text-white/70">In StudyPilot:</span>{' '}
                  Every topic you engage with is tracked. After each exam session,
                  weak topics are automatically added to your spaced repetition queue
                  with an appropriate review interval. You do not need to manage the
                  schedule — the system does it for you.
                </p>
              </div>

              <h2 className="text-xl font-semibold text-white/80 mt-4">The takeaway</h2>
              <p>
                If you are preparing for an exam and you are not using spaced repetition,
                you are leaving a significant performance advantage on the table. The
                evidence is not ambiguous. The technique is not complicated. The barrier
                is almost entirely psychological — it requires tolerating the discomfort
                of feeling like you have forgotten things.
              </p>
              <p>
                That discomfort is the signal that learning is happening. Lean into it.
              </p>
            </div>
          </motion.div>

          {/* Article footer */}
          <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <a
              href="/blog"
              className="flex items-center gap-2 text-[13px] text-white/35 hover:text-white/60 transition-colors"
            >
              <ArrowLeft size={13} /> Back to all articles
            </a>
            <PillButton href="#">Try StudyPilot free</PillButton>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}
