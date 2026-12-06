/*
 * POST /api/contact
 *
 * Receives the "Send me a message" form and emails it to Karylle through Gmail.
 * Settings come from environment variables (see .env.example):
 *   NUXT_CONTACT_EMAIL_USER      the Gmail address that sends the email
 *   NUXT_CONTACT_EMAIL_PASSWORD  a Gmail App Password (not the normal password)
 *   NUXT_CONTACT_EMAIL_TO        where messages go (defaults to the sender)
 */
import nodemailer from 'nodemailer'

// Longest values we accept, so nobody can send huge messages.
const MAX_NAME = 100
const MAX_EMAIL = 200
const MAX_MESSAGE = 5000

// Simple spam limit: at most 5 messages per visitor (IP address) per hour.
// It lives in memory, so it resets when the server restarts. That's fine for a portfolio.
const LIMIT = 5
const WINDOW_MS = 60 * 60 * 1000
const recentSends = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const times = (recentSends.get(ip) ?? []).filter((time) => now - time < WINDOW_MS)
  if (times.length >= LIMIT) {
    recentSends.set(ip, times)
    return true
  }
  times.push(now)
  recentSends.set(ip, times)
  return false
}

// Turns any value into a trimmed string ("" if it isn't text).
function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event).catch(() => null)
  if (!body || typeof body !== 'object') {
    throw createError({ status: 400, statusText: 'Please fill in the form.' })
  }

  // "website" is a hidden field that people never see. Only bots fill it in,
  // so we pretend it worked and quietly skip sending.
  if (clean(body.website)) {
    return { ok: true }
  }

  const name = clean(body.name)
  const email = clean(body.email)
  const message = clean(body.message)

  if (!name || !email || !message) {
    throw createError({ status: 400, statusText: 'Please fill in your name, email and message.' })
  }
  if (name.length > MAX_NAME || email.length > MAX_EMAIL || message.length > MAX_MESSAGE) {
    throw createError({ status: 400, statusText: 'Your message is too long. Please shorten it.' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({ status: 400, statusText: 'Please enter a valid email address.' })
  }

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (isRateLimited(ip)) {
    throw createError({ status: 429, statusText: 'Too many messages. Please try again later.' })
  }

  const config = useRuntimeConfig(event)
  const { user, password, to } = config.contactEmail
  if (!user || !password) {
    console.error('[contact] Email is not set up: add NUXT_CONTACT_EMAIL_USER and NUXT_CONTACT_EMAIL_PASSWORD.')
    throw createError({ status: 503, statusText: 'Messages can’t be sent right now. Please try again later.' })
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass: password }
  })

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${user}>`,
      to: to || user,
      replyTo: { name, address: email }, // pressing Reply in Gmail answers the visitor
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\n---\nFrom: ${name}\nEmail: ${email}`
    })
  } catch (error) {
    console.error('[contact] Sending failed:', error)
    throw createError({ status: 502, statusText: 'Your message couldn’t be sent. Please try again later.' })
  }

  return { ok: true }
})
