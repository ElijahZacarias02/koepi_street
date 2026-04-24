import { useState } from 'react';
import SocialLinks from '../components/SocialLinks';
import { readCsrfToken } from '../lib/csrf';
import { CAFE_ADDRESS, CAFE_MAP_EMBED_SRC, CAFE_MAPS_URL } from '../lib/siteInfo';

const emptyForm = { name: '', email: '', message: '' };

export default function ContactPage() {
    const [form, setForm] = useState(emptyForm);
    const [status, setStatus] = useState('idle');
    const [banner, setBanner] = useState({ tone: 'success', text: '' });
    const [fieldErrors, setFieldErrors] = useState({});

    function updateField(event) {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setStatus('sending');
        setBanner({ tone: 'success', text: '' });
        setFieldErrors({});

        try {
            const response = await fetch('/contact', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': readCsrfToken(),
                },
                body: JSON.stringify(form),
            });

            const payload = await response.json().catch(() => ({}));

            if (!response.ok) {
                if (response.status === 422 && payload.errors) {
                    const nextErrors = Object.fromEntries(
                        Object.entries(payload.errors).map(([key, messages]) => [key, messages.join(' ')]),
                    );
                    setFieldErrors(nextErrors);
                    setStatus('idle');
                    return;
                }

                throw new Error(
                    payload.message ||
                        'The note didn’t make it through—try again in a minute.',
                );
            }

            setBanner({
                tone: 'success',
                text: payload.message || 'Got it—thanks for writing. We’ll read this between pours.',
            });
            setForm(emptyForm);
            setStatus('idle');
        } catch (error) {
            setBanner({ tone: 'error', text: error.message });
            setStatus('idle');
        }
    }

    return (
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-han-accent-deep">
                Visit & write
            </p>
            <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-han-ink sm:text-4xl">
                Tuck us a note—real paper energy, digital mailbox.
            </h1>
            <p className="mt-2 text-sm text-han-muted">
                Patio birthdays, office milk runs, or the croissant that wasn’t quite how you remembered—we want the story.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-han-muted">
                We read everything between batches and reply when the rush settles. No auto-bot poetry, promise.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,26rem)]">
                <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
                    <div className="rounded-2xl border border-han-line/70 bg-white/80 px-5 py-4 shadow-sm">
                        <p className="text-xs font-medium uppercase tracking-widest text-han-accent-deep">Find the door</p>
                        <address className="mt-2 not-italic text-sm leading-relaxed text-han-ink">
                            <a
                                href={CAFE_MAPS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline-offset-2 transition hover:text-han-accent-deep hover:underline"
                            >
                                {CAFE_ADDRESS}
                            </a>
                        </address>
                        <p className="mt-2 text-xs text-han-muted">
                            Tap the map when you’re pacing out your walk—we’ll leave the light on.
                        </p>
                        <div className="relative mt-4 aspect-4/3 w-full overflow-hidden rounded-xl bg-han-line/20 ring-1 ring-han-line/50">
                            <iframe
                                src={CAFE_MAP_EMBED_SRC}
                                title="Map to Koepi Street"
                                className="absolute inset-0 h-full w-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>
                    </div>
                    <div className="rounded-2xl border border-han-line/70 bg-white/80 px-5 py-4 shadow-sm">
                        <p className="text-xs font-medium uppercase tracking-widest text-han-accent-deep">Wave from the fence</p>
                        <SocialLinks className="mt-3" inline />
                    </div>
                </aside>

                <div className="space-y-6">
                    {banner.text && (
                        <p
                            className={`rounded-2xl px-4 py-3 text-sm ${
                                banner.tone === 'error'
                                    ? 'border border-neutral-300 bg-neutral-100 text-neutral-900'
                                    : 'border border-neutral-400 bg-white text-neutral-900'
                            }`}
                            role="status"
                        >
                            {banner.text}
                        </p>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-3xl border border-han-line/70 bg-white/95 p-6 shadow-sm sm:p-8"
                    >
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-han-ink">
                                What should we call you?
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                value={form.name}
                                onChange={updateField}
                                className="mt-2 w-full rounded-2xl border border-han-line bg-neutral-50 px-4 py-3 text-sm text-han-ink outline-none ring-neutral-400/25 transition focus:border-han-ink/30 focus:bg-white focus:ring-4"
                                required
                            />
                            {fieldErrors.name && (
                                <p className="mt-2 text-sm text-neutral-800">{fieldErrors.name}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-han-ink">
                                Email (so we can write back)
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={form.email}
                                onChange={updateField}
                                className="mt-2 w-full rounded-2xl border border-han-line bg-neutral-50 px-4 py-3 text-sm text-han-ink outline-none ring-neutral-400/25 transition focus:border-han-ink/30 focus:bg-white focus:ring-4"
                                required
                            />
                            {fieldErrors.email && (
                                <p className="mt-2 text-sm text-neutral-800">{fieldErrors.email}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-han-ink">
                                What’s on your mind?
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                value={form.message}
                                onChange={updateField}
                                className="mt-2 w-full resize-y rounded-2xl border border-han-line bg-neutral-50 px-4 py-3 text-sm text-han-ink outline-none ring-neutral-400/25 transition focus:border-han-ink/30 focus:bg-white focus:ring-4"
                                required
                            />
                            {fieldErrors.message && (
                                <p className="mt-2 text-sm text-neutral-800">{fieldErrors.message}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="w-full cursor-pointer rounded-full bg-han-ink py-3.5 text-sm font-semibold text-han-cream shadow-md transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-10"
                        >
                            {status === 'sending' ? 'Walking it to the mailbox…' : 'Pass it to the bar'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
