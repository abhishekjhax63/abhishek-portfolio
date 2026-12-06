import { useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Send } from 'lucide-react'
import { Button3D } from '../ui/Button3D'
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialIcon } from '../ui/SocialIcon'
import { availableSocials, collaborationOptions, has, site } from '../../config/site'
import { cn } from '../../lib/utils'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

type NoticeTone = 'success' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldBase =
  'mt-2 h-12 w-full rounded-xl border bg-white/[0.03] px-4 text-sm text-pearl placeholder:text-platinum/35 outline-none transition-colors focus:border-ice/50 focus:bg-white/[0.05]'
const areaBase =
  'mt-2 min-h-[140px] w-full resize-y rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-pearl placeholder:text-platinum/35 outline-none transition-colors focus:border-ice/50 focus:bg-white/[0.05]'

export function Contact() {
  const contactEmail = has(site.contact.email) ? site.contact.email : null
  const reduced = useReducedMotion()

  const nameRef = useRef<HTMLInputElement>(null)

  const [selected, setSelected] = useState<string[]>([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [subject, setSubject] = useState('Collaboration enquiry')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [notice, setNotice] = useState<{ tone: NoticeTone; message: string } | null>(null)
  const [emailCopied, setEmailCopied] = useState(false)

  const intent = selected.join(', ')

  function toggleOption(option: string) {
    setSelected((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option],
    )
  }

  function focusForm() {
    nameRef.current?.focus()
    nameRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  async function copyEmail() {
    if (!contactEmail) return
    try {
      await navigator.clipboard.writeText(contactEmail)
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 2200)
    } catch {
      window.prompt('Copy this email address', contactEmail)
    }
  }

  function validate(): FormErrors {
    const next: FormErrors = {}
    if (!name.trim()) next.name = 'Please enter your name.'
    if (!email.trim()) next.email = 'Please enter your email address.'
    else if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.'
    if (!message.trim()) next.message = 'Please add a short message.'
    return next
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!contactEmail) return

    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setNotice({ tone: 'error', message: 'Please fix the highlighted fields and try again.' })
      return
    }

    const mailSubject = intent ? `${subject.trim() || 'Project enquiry'} — ${intent}` : subject.trim()
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nCompany: ${company.trim() || 'Not provided'}\n\n${message.trim()}`
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(body)}`
    setNotice({
      tone: 'success',
      message:
        'Opening your email app with a pre-filled message. Press send there to reach out — nothing is sent automatically.',
    })
  }

  const NoticeIcon = notice?.tone === 'error' ? AlertCircle : CheckCircle2

  return (
    <section id="contact" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="pointer-events-none absolute inset-0 flex justify-center" aria-hidden>
        <div className="h-full w-full max-w-4xl bg-[radial-gradient(60%_50%_at_50%_0%,rgba(203,181,139,0.07),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-8xl">
        <SectionHeading
          align="center"
          eyebrow="Contact"
          title="Let's Build Something Extraordinary."
          description="Great ideas deserve great execution."
        />

        <div className="mx-auto mt-8 h-px max-w-xs bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left — collaboration + socials */}
          <Reveal variant="fade" className="flex flex-col gap-8">
            <PremiumGlassBanner surfaceClassName="p-6 sm:p-7">
              <p className="text-[11px] uppercase tracking-[0.3em] text-platinum/50">
                What would you like to build?
              </p>
              <div
                role="group"
                aria-label="Collaboration interests"
                className="mt-5 flex flex-wrap gap-2.5"
              >
                {collaborationOptions.map((option) => {
                  const active = selected.includes(option)
                  return (
                    <motion.button
                      key={option}
                      type="button"
                      onClick={() => toggleOption(option)}
                      aria-pressed={active}
                      whileTap={{ scale: 0.96 }}
                      className={cn(
                        'inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-300',
                        active
                          ? 'border-ice/50 bg-ice/[0.12] text-pearl'
                          : 'border-white/[0.12] bg-white/[0.02] text-platinum/70 hover:border-white/25 hover:text-pearl',
                      )}
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          active ? 'bg-ice' : 'bg-white/25',
                        )}
                      />
                      {option}
                    </motion.button>
                  )
                })}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-platinum/45">
                {selected.length > 0
                  ? `${selected.length} selected — this becomes your message subject.`
                  : 'Pick one or more, or just send a general message.'}
              </p>
            </PremiumGlassBanner>

            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-platinum/50">
                Or reach out directly
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {contactEmail && (
                  <>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[linear-gradient(180deg,#f7f8fa,#b7bec7)] px-4 text-xs font-semibold text-obsidian transition-transform hover:scale-[1.02] active:scale-95"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Email
                    </a>
                    <button
                      type="button"
                      onClick={() => void copyEmail()}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 text-xs text-platinum/80 transition-colors hover:border-ice/30 hover:text-pearl"
                    >
                      {emailCopied ? <Check className="h-3.5 w-3.5 text-ice" /> : <Copy className="h-3.5 w-3.5" />}
                      {emailCopied ? 'Email Copied' : 'Copy Email'}
                    </button>
                  </>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {availableSocials.map((social) => {
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target={social.id === 'email' ? undefined : '_blank'}
                      rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.02] px-4 py-2.5 text-sm text-platinum/80 transition-colors hover:border-white/25 hover:text-pearl"
                    >
                      <SocialIcon id={social.id} className="h-4 w-4 text-ice" />
                      <span className="font-medium">{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )
                })}
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal variant="fade" delay={0.08}>
            <PremiumGlassBanner surfaceClassName="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] uppercase tracking-[0.22em] text-platinum/50"
                  >
                    Name
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={cn(fieldBase, errors.name ? 'border-red-400/60' : 'border-white/10')}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-300/90">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-[11px] uppercase tracking-[0.22em] text-platinum/50"
                  >
                    Company or Organization <span className="text-platinum/35">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your organization"
                    className={cn(fieldBase, 'border-white/10')}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] uppercase tracking-[0.22em] text-platinum/50"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={cn(
                      fieldBase,
                      errors.email ? 'border-red-400/60' : 'border-white/10',
                    )}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-300/90">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] uppercase tracking-[0.22em] text-platinum/50"
                  >
                    Subject / Intent
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What would you like to discuss?"
                    className={cn(fieldBase, 'border-white/10')}
                  />
                  <p className="mt-1.5 text-[11px] text-platinum/40">
                    Selected collaboration options are added to the email subject.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] uppercase tracking-[0.22em] text-platinum/50"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me about the idea, the problem, or the opportunity…"
                    className={cn(
                      areaBase,
                      errors.message ? 'border-red-400/60' : 'border-white/10',
                    )}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-300/90">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button3D
                  type="submit"
                  variant="metal"
                  size="lg"
                  disabled={!contactEmail}
                  icon={<Send className="h-4 w-4" />}
                  className="w-full"
                >
                  {contactEmail ? 'Send Message' : 'Email Unavailable'}
                </Button3D>

                {/* success / validation notice */}
                <AnimatePresence>
                  {notice && (
                    <motion.p
                      role="status"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={cn(
                        'flex items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed',
                        notice.tone === 'success'
                          ? 'border-ice/25 bg-ice/[0.07] text-platinum/80'
                          : 'border-red-400/30 bg-red-500/[0.07] text-platinum/80',
                      )}
                    >
                      <NoticeIcon className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{notice.message}</span>
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* persistent notice when no destination email is configured */}
                {!contactEmail && (
                  <p
                    role="status"
                    className="flex items-start gap-3 rounded-2xl border border-gold/25 bg-gold/[0.06] p-4 text-sm leading-relaxed text-platinum/75"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>
                      <span className="font-medium text-pearl">
                        Direct email isn’t configured yet.
                      </span>{' '}
                      Please reach out through the social channels listed — they’re the fastest way
                      to reach me.
                    </span>
                  </p>
                )}
              </form>
            </PremiumGlassBanner>
          </Reveal>
        </div>

        {/* Final CTA */}
        <div className="mt-16 flex flex-col items-center gap-5 text-center">
          <Button3D variant="metal" size="lg" onClick={focusForm}>
            Start a Project
          </Button3D>
          <p className="max-w-md text-pretty break-words text-sm leading-relaxed text-platinum/55">
            {contactEmail
              ? `Prefer email? Write to ${contactEmail}.`
              : 'Share your idea through the form above, or reach out on the channels listed.'}
          </p>
        </div>
      </div>
    </section>
  )
}
