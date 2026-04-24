const SOCIALS = [
    {
        label: 'Instagram',
        href: 'https://www.instagram.com/koepistreet_/',
        Icon: IconInstagram,
    },
    {
        label: 'Facebook',
        href: 'https://www.facebook.com/profile.php?id=61567259736233',
        Icon: IconFacebook,
    },
    {
        label: 'TikTok',
        href: 'https://www.tiktok.com/@_koepistreet',
        Icon: IconTikTok,
    },
];

function IconInstagram({ className }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" strokeWidth="2" />
            <path strokeWidth="2" d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

function IconFacebook({ className }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
            <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
            />
        </svg>
    );
}

function IconTikTok({ className }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
    );
}

export default function SocialLinks({ className = '', inline = false }) {
    const listClass = inline
        ? 'flex flex-wrap items-center gap-2 sm:gap-3'
        : 'flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2';

    const iconClass = 'h-5 w-5';

    return (
        <ul className={`${listClass} ${className}`.trim()} role="list">
            {SOCIALS.map(({ label, href, Icon }) => (
                <li key={href}>
                    <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-han-line/80 bg-white/90 text-han-muted shadow-sm transition hover:border-han-ink/25 hover:text-han-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-han-ink/30 focus-visible:ring-offset-2 focus-visible:ring-offset-han-cream"
                    >
                        <Icon className={iconClass} />
                    </a>
                </li>
            ))}
        </ul>
    );
}
