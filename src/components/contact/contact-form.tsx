import { useState } from 'react'
import { TbSend } from 'react-icons/tb'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { site } from '@/data/site'

/**
 * Until a server handler exists, the form hands the message to the visitor's
 * own mail client. Swap `handoff` for a server function when the sales desk
 * has an inbox integration, and keep the field names as they are.
 */
export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null)

  function handoff(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    // FormData.get returns string | File | null; only a string is meaningful
    // for these fields, and String(File) would yield "[object File]".
    const read = (field: string) => {
      const value = data.get(field)
      return typeof value === 'string' ? value : ''
    }

    const name = read('name')
    const email = read('email')
    const subject = read('subject')
    const message = read('message')

    const body = `${message}\n\n—\n${name}\n${email}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`

    setStatus(
      `Opening your email app with a message to ${site.email}. Send it from there and we will reply within one business day.`,
    )
  }

  return (
    <form onSubmit={handoff} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Jane Wanjiru"
            className="h-11 rounded-lg border-steel-300 px-3"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@company.co.ke"
            className="h-11 rounded-lg border-steel-300 px-3"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          name="subject"
          required
          placeholder="Bulk AGO for a 12-truck fleet"
          className="h-11 rounded-lg border-steel-300 px-3"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Volumes, delivery points, and how often you need refilling."
          className="min-h-36 rounded-lg border-steel-300 p-3"
        />
      </div>

      <Button type="submit" size="lg" className="h-11 self-start px-5 text-sm">
        <TbSend aria-hidden className="size-4" />
        Send us a message
      </Button>

      <p aria-live="polite" className="text-sm text-steel-600">
        {status}
      </p>
    </form>
  )
}
