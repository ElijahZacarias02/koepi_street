import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatPeso } from "../lib/formatMoney";

function ArrowRightIcon({ className = "h-4 w-4" }) {
    return (
        <svg
            className={className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
        >
            <path d="M5 12h16M17 8l4 4-4 4" />
        </svg>
    );
}

function collectFirstMenuItems(sections, limit) {
    const out = [];
    for (const section of sections ?? []) {
        for (const item of section.items ?? []) {
            out.push(item);
            if (out.length >= limit) {
                return out;
            }
        }
    }
    return out;
}

/** 96×96 menu-style thumbnail (matches Menu page list). */
function PopularThumb({ alt, src }) {
    const [ok, setOk] = useState(true);
    if (!src || !ok) {
        return (
            <div
                className="h-24 w-24 shrink-0 rounded-2xl bg-han-line/40 ring-1 ring-han-line/60"
                aria-hidden
            />
        );
    }
    return (
        <img
            src={src}
            alt={alt}
            width={128}
            height={128}
            sizes="96px"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="h-24 w-24 shrink-0 rounded-2xl object-cover shadow-sm ring-1 ring-han-line/60"
            onError={() => setOk(false)}
        />
    );
}

export default function HomePage() {
    const [popularItems, setPopularItems] = useState([]);
    const [popularState, setPopularState] = useState("loading");

    useEffect(() => {
        let cancelled = false;

        async function loadPopular() {
            try {
                const response = await fetch("/api/menu", {
                    headers: { Accept: "application/json" },
                });
                if (!response.ok) {
                    throw new Error("menu");
                }
                const payload = await response.json();
                const firstThree = collectFirstMenuItems(payload.sections, 3);
                if (!cancelled) {
                    setPopularItems(firstThree);
                    setPopularState("ready");
                }
            } catch {
                if (!cancelled) {
                    setPopularState("error");
                }
            }
        }

        loadPopular();
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <div>
            <section className="relative overflow-hidden border-b border-han-line/60">
                <div className="relative mx-auto grid max-w-5xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-8 lg:py-24">
                    <div className="space-y-8">
                        <div className="space-y-3">
                            <p className="inline-flex items-center gap-2 rounded-full border border-han-line/90 bg-han-card/95 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-han-accent-deep">
                                <span
                                    className="h-1.5 w-1.5 rounded-full bg-han-accent-deep"
                                    aria-hidden
                                />
                                House roast
                            </p>
                            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-han-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                                The corner where the block slows down for a{" "}
                                <span className="text-han-accent-deep">
                                    proper cup
                                </span>
                                .
                            </h1>
                        </div>
                        <p className="max-w-md text-sm leading-6 text-han-muted sm:text-[15px] sm:leading-7">
                            Same stripe of sidewalk, softer light—think Korean
                            alley cafés with room to unspool a thought. We keep
                            batches small, roasts gentle, and the spare chair
                            open for whoever needs it.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                to="/menu"
                                className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-han-ink px-7 py-3.5 text-sm font-semibold text-han-cream shadow-md transition-[color,background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-han-accent-deep hover:shadow-lg"
                            >
                                <span>View Full Menu</span>
                                <span className="inline-flex shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1">
                                    <ArrowRightIcon />
                                </span>
                            </Link>
                            <Link
                                to="/about"
                                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-han-line bg-han-card/95 px-7 py-3.5 text-sm font-semibold text-han-ink shadow-sm transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:border-han-accent-deep/35 hover:bg-white"
                            >
                                About Us
                            </Link>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="overflow-hidden rounded-3xl border border-han-line/80 bg-han-card shadow-[0_20px_48px_-14px_var(--color-han-shadow)] ring-1 ring-han-line/40">
                            <div className="flex aspect-[4/5] flex-col justify-between bg-han-cream/80 p-8 sm:p-10">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-han-muted">
                                        Today’s drip gossip
                                    </p>
                                    <p className="mt-4 font-serif text-2xl text-han-ink sm:text-3xl">
                                        Ethiopia Chelbesa
                                    </p>
                                    <p className="mt-3 text-sm leading-6 text-han-muted">
                                        Jasmine on the nose, peach iced tea in
                                        the sip, honey at the end—the kind of
                                        cup you nurse while the street goes by.
                                    </p>
                                </div>
                                <div className="space-y-3 rounded-2xl border border-han-line/60 bg-white/90 p-5">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-han-muted">
                                            Double shot, house style
                                        </span>
                                        <span className="font-semibold tabular-nums text-han-ink">
                                            {formatPeso(3.25)}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-han-muted">
                                            Cardamom morning bun
                                        </span>
                                        <span className="font-semibold tabular-nums text-han-ink">
                                            {formatPeso(4.25)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                className="border-t border-han-line/70 bg-han-card/60"
                aria-labelledby="home-about-heading"
            >
                <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-han-accent-deep">
                        About us
                    </p>
                    <h2
                        id="home-about-heading"
                        className="mt-4 font-serif text-2xl font-semibold tracking-tight text-han-ink sm:text-3xl"
                    >
                        Built for regulars, not runway trends.
                    </h2>
                    <div className="mt-6 max-w-2xl space-y-4 text-sm leading-6 text-han-muted">
                        <p>
                            We started with paper cups on the curb, neighbors
                            who waited in the drizzle, and recipes tweaked until
                            they tasted like home—not a press release.
                        </p>
                        <p>
                            Same sun on the front tables, same promise: plain
                            names, a few quiet seats on purpose, and everyone
                            who comes back gets remembered like a friend, not a
                            segment on a spreadsheet.
                        </p>
                    </div>
                    <Link
                        to="/about"
                        className="mt-8 inline-flex cursor-pointer items-center justify-center rounded-full bg-han-ink px-7 py-3.5 text-sm font-semibold text-han-cream shadow-md transition-[background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-han-accent-deep hover:shadow-lg"
                    >
                        Meet the folks behind the bar
                    </Link>
                </div>
            </section>

            <section
                className="border-t border-han-line/70 bg-han-cream-dark/35"
                aria-labelledby="home-popular-heading"
            >
                <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-han-accent-deep">
                        From the counter
                    </p>
                    <h2
                        id="home-popular-heading"
                        className="mt-4 font-serif text-2xl font-semibold tracking-tight text-han-ink sm:text-3xl"
                    >
                        What the block’s ordering first
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-han-muted">
                        A peek at the top of our live board—same snapshots and
                        sticker prices you’ll see when you scroll the full menu.
                    </p>

                    {popularState === "loading" && (
                        <p
                            className="mt-10 text-sm text-han-muted"
                            role="status"
                        >
                            Polishing the chalkboard…
                        </p>
                    )}

                    {popularState === "error" && (
                        <p className="mt-10 text-sm text-han-muted">
                            The board’s shy right now.{" "}
                            <Link
                                to="/menu"
                                className="font-medium text-han-ink underline-offset-2 hover:underline"
                            >
                                Step inside the menu page
                            </Link>{" "}
                            and we’ll show you everything by hand.
                        </p>
                    )}

                    {popularState === "ready" && popularItems.length > 0 && (
                        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {popularItems.map((item) => (
                                <li
                                    key={item.id ?? item.name}
                                    className="flex gap-4 rounded-3xl border border-han-line/70 bg-white/95 p-5 shadow-sm sm:items-start"
                                >
                                    <PopularThumb
                                        src={item.image}
                                        alt={item.name ?? "Menu item"}
                                    />
                                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                                        <p className="font-medium text-han-ink">
                                            {item.name}
                                        </p>
                                        <p className="mt-auto pt-2 text-sm font-semibold tabular-nums text-han-accent-deep">
                                            {formatPeso(item.price)}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}

                    {popularState === "ready" && popularItems.length === 0 && (
                        <p className="mt-10 text-sm text-han-muted">
                            Drop a few photos in the kitchen folders and this
                            row fills up like magic—your neighbors are waiting.
                        </p>
                    )}

                    <Link
                        to="/menu"
                        className="group mt-10 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-han-line bg-han-card/95 px-7 py-3.5 text-sm font-semibold text-han-ink shadow-sm transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:border-han-accent-deep/35 hover:bg-white"
                    >
                        <span>See the full menu</span>
                        <span className="inline-flex shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1">
                            <ArrowRightIcon />
                        </span>
                    </Link>
                </div>
            </section>
        </div>
    );
}
