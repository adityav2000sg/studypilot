import { NextResponse } from 'next/server'
import { writeFile, readFile, mkdir } from 'fs/promises'
import { join } from 'path'

const DATA_DIR = join(process.cwd(), 'data')
const WAITLIST_FILE = join(DATA_DIR, 'waitlist.json')

interface WaitlistEntry {
  email: string
  joinedAt: string
  ip?: string
}

async function readEntries(): Promise<WaitlistEntry[]> {
  try {
    const raw = await readFile(WAITLIST_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

async function writeEntries(entries: WaitlistEntry[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true })
  await writeFile(WAITLIST_FILE, JSON.stringify(entries, null, 2), 'utf-8')
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const email = (body.email ?? '').trim().toLowerCase()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    const entries = await readEntries()

    if (entries.some((e) => e.email === email)) {
      return NextResponse.json(
        { message: "You're already on the list! We'll let you know when we launch.", count: entries.length },
        { status: 200 }
      )
    }

    const forwarded = request.headers.get('x-forwarded-for')
    const ip = forwarded ? forwarded.split(',')[0].trim() : undefined

    entries.push({ email, joinedAt: new Date().toISOString(), ip })
    await writeEntries(entries)

    return NextResponse.json(
      { message: "You're on the list! 🎉 We'll reach out before launch.", count: entries.length },
      { status: 201 }
    )
  } catch (err) {
    console.error('[waitlist POST]', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const entries = await readEntries()
    return NextResponse.json({
      count: entries.length,
      entries: entries.map((e) => ({ email: e.email, joinedAt: e.joinedAt })),
    })
  } catch (err) {
    console.error('[waitlist GET]', err)
    return NextResponse.json({ count: 0, entries: [] })
  }
}
