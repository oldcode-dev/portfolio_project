import type { IncomingMessage, ServerResponse } from 'node:http'

type QuoteRequest = IncomingMessage & { body?: unknown }
type QuoteResponse = ServerResponse & {
  status(code: number): QuoteResponse
  json(body: { error?: string; confirmationSent?: boolean }): QuoteResponse
}

type QuoteDetails = {
  name: string
  email: string
  organization: string
  service: string
  timeline: string
  budget: string
  details: string
}

const services = [
  'IT troubleshooting & setup',
  'Wi-Fi & internet support',
  'Email & business software',
  'Backup & file transfer',
  'Account & device protection',
  'Virus removal',
  'Professional web design',
  'Other',
]

const timelines = ['As soon as possible', 'Within 2 weeks', 'Within a month', 'Flexible']
const budgets = ['Not sure yet', 'Under GH₵500', 'GH₵500–1,500', 'GH₵1,500+']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readText(
  body: Record<string, unknown>,
  key: string,
  maxLength: number,
  required = false,
): string | null {
  const value = body[key]
  if (typeof value !== 'string') return required ? null : ''

  const trimmed = value.trim()
  if (trimmed.length > maxLength || (required && trimmed.length === 0)) return null
  return trimmed
}

function isAllowed(value: string, choices: string[]) {
  return value === '' || choices.includes(value)
}

function readQuoteDetails(body: Record<string, unknown>): QuoteDetails | null {
  const name = readText(body, 'name', 120, true)
  const email = readText(body, 'email', 254, true)
  const organization = readText(body, 'organization', 160)
  const service = readText(body, 'service', 100, true)
  const timeline = readText(body, 'timeline', 60)
  const budget = readText(body, 'budget', 60)
  const details = readText(body, 'details', 5000, true)

  if (
    name === null ||
    email === null ||
    organization === null ||
    service === null ||
    timeline === null ||
    budget === null ||
    details === null ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !services.includes(service) ||
    !isAllowed(timeline, timelines) ||
    !isAllowed(budget, budgets)
  ) {
    return null
  }

  return { name, email, organization, service, timeline, budget, details }
}

async function sendEmail({
  apiKey,
  from,
  to,
  subject,
  text,
  replyTo,
}: {
  apiKey: string
  from: string
  to: string
  subject: string
  text: string
  replyTo: string
}) {
  return fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      text,
      reply_to: replyTo,
    }),
  })
}

export default async function handler(req: QuoteRequest, res: QuoteResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Use POST to submit a quote request.' })
  }

  const origin = req.headers.origin
  if (origin) {
    let originHost: string
    try {
      originHost = new URL(origin).host
    } catch {
      return res.status(403).json({ error: 'Quote requests must be submitted from this site.' })
    }
    if (originHost !== req.headers.host) {
      return res.status(403).json({ error: 'Quote requests must be submitted from this site.' })
    }
  }

  if (!isRecord(req.body)) {
    return res.status(400).json({ error: 'Please check the form and try again.' })
  }

  if (typeof req.body.website === 'string' && req.body.website.trim() !== '') {
    return res.status(400).json({ error: 'Please check the form and try again.' })
  }

  const quote = readQuoteDetails(req.body)
  if (!quote) {
    return res.status(400).json({ error: 'Please check the form and try again.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.QUOTE_FROM_EMAIL
  const to = process.env.QUOTE_TO_EMAIL
  if (!apiKey || !from || !to) {
    console.error('Quote email is missing one or more required environment variables.')
    return res.status(503).json({
      error: 'Quote requests are temporarily unavailable. Please email techwithernie@gmail.com.',
    })
  }

  const notificationText = [
    'A new quote request was submitted on Tech with Ernie.',
    '',
    `Name: ${quote.name}`,
    `Email: ${quote.email}`,
    `Organization: ${quote.organization || 'Not provided'}`,
    `Service: ${quote.service}`,
    `Timeline: ${quote.timeline || 'Not provided'}`,
    `Budget: ${quote.budget || 'Not provided'}`,
    '',
    'Details:',
    quote.details,
  ].join('\n')

  let notification
  try {
    notification = await sendEmail({
      apiKey,
      from,
      to,
      subject: 'New quote request — Tech with Ernie',
      text: notificationText,
      replyTo: quote.email,
    })
  } catch (error) {
    console.error('Resend could not deliver the quote notification.', error)
    return res.status(502).json({
      error: 'We could not send your request. Please try again or email techwithernie@gmail.com.',
    })
  }

  if (!notification.ok) {
    console.error('Resend rejected the quote notification with status', notification.status)
    return res.status(502).json({
      error: 'We could not send your request. Please try again or email techwithernie@gmail.com.',
    })
  }

  const confirmationText = [
    `Hi ${quote.name},`,
    '',
    'Thank you for contacting Tech with Ernie. Your quote request has been received. I will review it and reply within 2 business days.',
    '',
    'Regards,',
    'Ernie',
    'Tech with Ernie',
  ].join('\n')

  let confirmationSent = true
  try {
    const confirmation = await sendEmail({
      apiKey,
      from,
      to: quote.email,
      subject: 'We received your quote request — Tech with Ernie',
      text: confirmationText,
      replyTo: to,
    })
    confirmationSent = confirmation.ok
    if (!confirmation.ok) {
      console.error('Resend rejected the customer confirmation with status', confirmation.status)
    }
  } catch (error) {
    confirmationSent = false
    console.error('Resend could not deliver the customer confirmation.', error)
  }

  return res.status(200).json({ confirmationSent })
}
