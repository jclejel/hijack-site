import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(20),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid form data.' }, { status: 400 })
    }

    const { name, email, subject, message } = parsed.data

    // Send via Resend if API key is configured
    const resendKey = process.env.RESEND_API_KEY
    const recipientEmail = process.env.CONTACT_EMAIL ?? 'hello@hijack.dev'

    if (resendKey) {
      const { Resend } = await import('resend')
      const resend = new Resend(resendKey)

      const { error } = await resend.emails.send({
        from: 'Hijack Contact <noreply@hijack.dev>',
        to: recipientEmail,
        replyTo: email,
        subject: `[Hijack] ${subject} — from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
            <h2 style="margin-bottom:16px;">New contact form submission</h2>
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#6b5c52;font-size:14px;">Name</td><td style="padding:8px 0;font-size:14px;">${name}</td></tr>
              <tr><td style="padding:8px 0;color:#6b5c52;font-size:14px;">Email</td><td style="padding:8px 0;font-size:14px;"><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding:8px 0;color:#6b5c52;font-size:14px;">Subject</td><td style="padding:8px 0;font-size:14px;">${subject}</td></tr>
            </table>
            <hr style="margin:16px 0;border:none;border-top:1px solid #e5e7eb;" />
            <p style="font-size:14px;line-height:1.6;white-space:pre-wrap;">${message}</p>
          </div>
        `,
      })

      if (error) {
        console.error('Resend error:', error)
        return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 })
      }
    } else {
      // Log to console in development when no API key is set
      console.log('[Contact Form Submission]', { name, email, subject, message })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}
