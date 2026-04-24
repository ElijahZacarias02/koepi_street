export default function AboutPage() {
    return (
        <div className="relative mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-han-accent-deep">About</p>
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-snug tracking-tight text-han-ink sm:text-4xl">
                A shop built for regulars, not trends.
            </h1>
            <p className="mt-2 text-sm text-han-muted">Same faces, same corner, same good light.</p>

            <div className="mt-12 space-y-7 text-[15px] leading-6 text-han-muted sm:leading-7">
                <p>
                    Koepi Street began as a Saturday cart on this sidewalk—one grinder on loan, paper cups, and neighbors
                    who waited in the drizzle without complaining.
                </p>
                <p>
                    When this corner opened up, we signed quickly. The floor still creaks in the same places; morning sun
                    still lands on the front tables around half past seven.
                </p>
                <p>
                    We are not here to reinvent coffee. We dial recipes until they feel honest, keep names simple, and
                    leave a few seats empty for anyone who needs a quiet hour—even on the days when you just want to sit
                    and say nothing.
                </p>
                <p className="rounded-2xl border border-han-line/70 bg-white/60 px-5 py-4 text-sm text-han-muted">
                    If it is your first visit, order whatever sounds good. Tell us if you are in a hurry or settling in—we
                    will match the pace.
                </p>
            </div>
        </div>
    );
}
