'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/button'
import type { ContactFormPayload } from '@/types/api'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type FormValues = z.infer<typeof schema>

const subjects = [
  'General Enquiry',
  'Media / Press',
  'Collaboration / Partnership',
  'Security Tip / Disclosure',
  'Consulting',
  'Other',
]

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormValues) => {
    setServerError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data as ContactFormPayload),
      })
      if (!res.ok) {
        const json = await res.json().catch(() => ({}))
        throw new Error((json as { error?: string }).error ?? 'Something went wrong. Please try again.')
      }
      setSubmitted(true)
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
        <div className="p-3 bg-accent-cyber/10 rounded-full">
          <CheckCircle size={32} className="text-accent-cyber" />
        </div>
        <h3 className="font-display font-bold text-2xl text-[#1c1410]">Message received.</h3>
        <p className="text-[#6b5c52] max-w-sm">
          Thank you for reaching out. I&apos;ll get back to you as soon as possible.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          id="name"
          label="Full Name"
          placeholder="Jane Smith"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          id="email"
          type="email"
          label="Email Address"
          placeholder="jane@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="subject" className="block text-sm font-semibold text-[#1c1410]">
          Subject
        </label>
        <select
          id="subject"
          className="w-full px-4 py-3 text-base bg-surface border border-border rounded-sm text-[#1c1410] focus:outline-none focus:ring-2 focus:ring-[#1c1410] focus:ring-offset-1 focus:bg-white hover:border-[#b2b8bb] transition-colors"
          defaultValue=""
          {...register('subject')}
        >
          <option value="" disabled>
            Select a subject
          </option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.subject && <p className="text-xs text-accent-alert">{errors.subject.message}</p>}
      </div>

      <Textarea
        id="message"
        label="Message"
        placeholder="Tell me what's on your mind..."
        rows={6}
        error={errors.message?.message}
        {...register('message')}
      />

      {serverError && (
        <p className="text-sm text-accent-alert bg-accent-alert/5 border border-accent-alert/20 rounded-sm px-4 py-3">
          {serverError}
        </p>
      )}

      <Button type="submit" size="lg" loading={isSubmitting} className="w-full md:w-auto">
        {isSubmitting ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  )
}
