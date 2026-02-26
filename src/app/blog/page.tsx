'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Clock } from 'lucide-react'
import { GlassNav, SectionHeader, PillButton, Footer, Badge } from '@/components/studypilot'

const POSTS = [
  {
    slug: 'spaced-repetition-exam-prep',
    category: 'Study Science',
    title: 'Why spaced repetition is the single highest-leverage study technique',
    excerpt:
      'Most students re-read their notes. Research is clear that this is one of the least effective ways to prepare for a high-stakes exam. Here is what actually works — and why.',
    date: '24 Jan 2025',
    readTime: '6 min read',
    featured: true,
  },
  {
    slug: 'exam-simulation-anxiety',
    category: 'Exam Strategy',
    title: 'How realistic exam simulation reduces test anxiety',
    excerpt:
      'Anxiety in exams is often driven by unfamiliarity. Repeated exposure to exam-like conditions under pressure is one of the most evidence-backed approaches to managing performance anxiety.',
    date: '18 Jan 2025',
    readTime: '5 min read',
    featured: false,
  },
  {
    slug: 'feynman-technique-study',
    category: 'Learning Methods',
    title: 'The Feynman technique: understanding vs. memorising',
    excerpt:
      'The ability to explain a concept from first principles is a more reliable predictor of exam performance than rote memorisation. Here is how to build that understanding systematically.',
    date: '12 Jan 2025',
    readTime: '7 min read',
    featured: false,
  },
  {
    slug: 'weak-topic-detection',
    category: 'Product',
    title: 'How StudyPilot identifies your true weak areas',
    excerpt:
      'Students are notoriously bad at knowing which topics they actually struggle with. Confidence and accuracy are often inversely correlated. Here is how our diagnostic engine closes that gap.',
    date: '5 Jan 2025',
    readTime: '4 min read',
    featured: false,
  },
  {
    slug: 'active-recall-science',
    category: 'Study Science',
    title: 'Active recall: the evidence and the practice',
    excerpt:
      'Retrieval practice outperforms rereading, highlighting, and summarising — by a significant margin. A breakdown of the research and how to apply it effectively in exam preparation.',
    date: '28 Dec 2024',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'building-study-schedule',
    category: 'Exam Strategy',
    title: 'How to build a study schedule that actually holds',
    excerpt:
      'Most study schedules fail because they are designed around time, not around performance gaps. A framework for planning revision that is driven by evidence, not habit.',
    date: '20 Dec 2024',
    readTime: '6 min read',
    featured: false,
  },
]

const CATEGORIES = ['All', 'Study Science', 'Exam Strategy', 'Learning Methods', 'Product']

export default function BlogPage() {
  return (
    <div className="bg-[#050505] min-h-screen">
      <GlassNav />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-5">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <Badge variant="neutral">The StudyPilot Blog</Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.07 }}
            className="text-[clamp(2rem,5vw,3.2rem)] font-semibold text-white/90 leading-[1.07] tracking-tight max-w-[22ch]"
          >
            Study science and exam strategy.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.13 }}
            className="text-[15px] text-white/40 leading-relaxed max-w-[44ch]"
          >
            Evidence-based writing on how to prepare for high-stakes exams — without
            wasting time on approaches that do not work.
          </motion.p>
        </div>
      </section>

      {/* Category filter */}
      <div className="px-4 sm:px-6 pb-10">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-xl text-[12px] font-medium border transition-all ${
                cat === 'All'
                  ? 'bg-white/[0.06] border-white/[0.12] text-white/70'
                  : 'bg-white/[0.02] border-white/[0.06] text-white/35 hover:text-white/60 hover:bg-white/[0.04]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Posts grid */}
      <section className="py-6 px-4 sm:px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          {/* Featured post */}
          {POSTS.filter((p) => p.featured).map((post) => (
            <motion.a
              key={post.slug}
              href={`/blog/${post.slug}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -3 }}
              className="block rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 sm:p-10 mb-5 group"
            >
              <div className="flex flex-col gap-4 max-w-3xl">
                <div className="flex items-center gap-3">
                  <Badge variant="blue">{post.category}</Badge>
                  <span className="text-[11px] text-white/25">Featured</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white/85 leading-tight group-hover:text-white/95 transition-colors">
                  {post.title}
                </h2>
                <p className="text-[14px] text-white/42 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-4">
                  <span className="text-[11px] text-white/25">{post.date}</span>
                  <span className="text-[11px] text-white/25 flex items-center gap-1">
                    <Clock size={10} /> {post.readTime}
                  </span>
                  <span className="text-[12px] text-white/45 group-hover:text-white/70 transition-colors flex items-center gap-1 ml-auto">
                    Read <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}

          {/* Post grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {POSTS.filter((p) => !p.featured).map((post, i) => (
              <motion.a
                key={post.slug}
                href={`/blog/${post.slug}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                whileHover={{ y: -3 }}
                className="group block rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 flex flex-col gap-4"
              >
                <Badge variant="neutral" size="sm">{post.category}</Badge>
                <h3 className="text-sm font-semibold text-white/78 leading-snug group-hover:text-white/92 transition-colors">
                  {post.title}
                </h3>
                <p className="text-[12px] text-white/38 leading-relaxed line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/[0.05]">
                  <span className="text-[10px] text-white/22">{post.date}</span>
                  <span className="text-[10px] text-white/22 flex items-center gap-1">
                    <Clock size={9} /> {post.readTime}
                  </span>
                  <span className="ml-auto text-[11px] text-white/35 group-hover:text-white/60 transition-colors flex items-center gap-1">
                    Read <ArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
