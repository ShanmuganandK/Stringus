import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { SITE } from '@/data/site';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const TOPIC_MAP: Record<string, string> = {
  tinku: 'tinku',
  'android-beta': 'android-beta',
  'suggest-problem': 'suggest-problem',
  upcoming: 'upcoming',
  notes: 'upcoming',
  vault: 'upcoming',
  'nifty-tracker': 'upcoming',
  'stream-interface': 'upcoming',
  founder: 'founder',
};

export default function ConversationStarter() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(SITE.topics[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'submitted' | 'fallback'>('idle');
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const topicParam = params.get('topic');
    if (topicParam && TOPIC_MAP[topicParam]) {
      const mapped = TOPIC_MAP[topicParam];
      setSelectedTopicId(mapped);
      if (['notes', 'vault', 'nifty-tracker', 'stream-interface'].includes(topicParam)) {
        setMessage(`Question or input regarding ${topicParam.replace('-', ' ')}: `);
      }
    }
  }, []);

  const currentTopic = SITE.topics.find((t) => t.id === selectedTopicId) ?? SITE.topics[0];
  const recommendedAddress =
    currentTopic.recommendedMailbox === 'tinku' ? SITE.contacts.tinku : SITE.contacts.primary;

  function chooseTopic(topicId: string) {
    setSelectedTopicId(topicId);
    const url = new URL(window.location.href);
    url.searchParams.set('topic', topicId);
    window.history.replaceState({}, '', url.toString());
  }

  async function copyAddress(address: string) {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: { preventDefault: () => void }) {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address so we can reply.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Please share a brief note (at least 8 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);

    const payload = new URLSearchParams({
      'form-name': 'stringus-contact',
      topic: currentTopic.label,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
      if (response.ok) {
        setSubmitState('submitted');
      } else {
        setSubmitState('fallback');
      }
    } catch {
      setSubmitState('fallback');
    } finally {
      setSubmitting(false);
    }
  }

  const mailtoHref = `mailto:${recommendedAddress}?subject=${encodeURIComponent(
    `[Stringus] ${currentTopic.label}`,
  )}&body=${encodeURIComponent(
    message.trim() ? `${message.trim()}\n\n— ${name.trim() || 'Visitor'}` : currentTopic.prompt,
  )}`;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-border bg-surface-elevated p-6">
          <h2 className="font-display text-xl font-bold text-ink">Pick a conversation focus</h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Select what brings you here so we route your question cleanly.
          </p>

          <div
            role="group"
            aria-label="Conversation topics"
            className="mt-4 flex flex-col gap-2"
          >
            {SITE.topics.map((topic) => {
              const active = topic.id === selectedTopicId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => chooseTopic(topic.id)}
                  className={`flex min-h-11 items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-border bg-surface text-ink hover:bg-surface-subtle'
                  }`}
                >
                  <span>{topic.label}</span>
                  <span className="text-xs font-medium text-ink-muted">
                    {topic.recommendedMailbox === 'tinku' ? 'Tinku' : 'Studio'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border border-border bg-surface p-4">
            <p className="text-xs font-semibold text-ink-muted">Direct mailbox for this topic</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${recommendedAddress}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-accent-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{recommendedAddress}</span>
              </a>

              <button
                type="button"
                onClick={() => copyAddress(recommendedAddress)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 text-xs font-semibold text-ink transition-colors duration-150 hover:bg-surface-subtle"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-status-live" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
            <p aria-live="polite" className="sr-only">
              {copied ? `Copied ${recommendedAddress} to clipboard.` : ''}
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-ink">Send a note directly</h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Every message goes straight to founder Shanmuganand Kanniappan — no third-party CRM or
            tracking scripts.
          </p>

          {submitState === 'submitted' ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-xl border border-status-live bg-status-live-bg p-6 text-status-live"
            >
              <p className="font-display text-lg font-bold">Message received by Stringus</p>
              <p className="mt-1.5 text-sm">
                Thank you, {name}. We will reply to {email} shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitState('idle');
                  setMessage('');
                }}
                className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-status-live bg-surface-elevated px-4 py-2 text-sm font-semibold text-ink"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form
              name="stringus-contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-5"
            >
              <input type="hidden" name="form-name" value="stringus-contact" />
              <input type="hidden" name="topic" value={currentTopic.label} />
              <p className="hidden">
                <label>
                  Leave this field empty: <input name="bot-field" />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-ink">
                    Your name
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="e.g. Aisha Khan…"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
                  />
                  {errors.name ? (
                    <p id="error-name" className="mt-1.5 text-xs font-medium text-encourage-ink">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-ink">
                    Email address
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    placeholder="you@example.com…"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
                  />
                  {errors.email ? (
                    <p id="error-email" className="mt-1.5 text-xs font-medium text-encourage-ink">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-ink">
                  Message ({currentTopic.label})
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder={`${currentTopic.prompt.replace(/\.$/, '')}…`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted"
                />
                {errors.message ? (
                  <p id="error-message" className="mt-1.5 text-xs font-medium text-encourage-ink">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {submitState === 'fallback' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-brass bg-brass-soft p-4 text-sm text-ink"
                >
                  <p className="font-semibold">Local preview form endpoint is not hosted on Netlify yet.</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    When live on Netlify, this submits automatically. In local preview, open your
                    email app with your note pre-filled:
                  </p>
                  <a
                    href={mailtoHref}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-ink no-underline"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open email draft to {recommendedAddress}</span>
                  </a>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors duration-150 hover:bg-accent-hover disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending…' : 'Send message to Stringus'}</span>
                </button>
                <span className="text-xs text-ink-muted">
                  Or write directly to{' '}
                  <a href={mailtoHref} className="font-semibold text-accent hover:text-accent-hover">
                    {recommendedAddress}
                  </a>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
