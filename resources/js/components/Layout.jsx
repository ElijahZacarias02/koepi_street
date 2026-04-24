import { NavLink, Outlet } from "react-router-dom";
import { CAFE_ADDRESS, CAFE_MAPS_URL } from "../lib/siteInfo";
import SocialLinks from "./SocialLinks";

const navEase =
    "transition-[color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]";

const navClass = ({ isActive }) =>
    [
        "cursor-pointer rounded-full px-4 py-2 text-sm font-medium tracking-tight",
        navEase,
        isActive
            ? "bg-han-ink text-han-cream shadow-sm"
            : "text-han-muted hover:bg-han-card/90 hover:text-han-ink",
    ].join(" ");

export default function Layout() {
    return (
        <div className="flex min-h-dvh flex-col">
            <header className="sticky top-0 z-20 border-b border-han-line/80 bg-han-cream/90 shadow-[0_1px_0_0_oklch(1_0.01_90/0.65)] backdrop-blur-sm">
                <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-6 px-4 py-5 sm:px-6 lg:px-8">
                    <NavLink
                        to="/"
                        className="group flex cursor-pointer items-center gap-3.5"
                    >
                        <span
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-han-ink bg-han-card text-han-ink shadow-[inset_0_1px_0_0_oklch(1_0.008_90/0.9)] ring-1 ring-han-line/50 transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-px group-hover:shadow-md"
                            aria-hidden
                        >
                            <span className="font-serif text-lg font-semibold leading-none">
                                K
                            </span>
                        </span>
                        <span>
                            <span className="font-serif text-lg font-semibold tracking-tight text-han-ink sm:text-xl">
                                Koepi Street
                            </span>
                            <span className="mt-0.5 block text-[11px] font-medium text-han-muted sm:text-xs">
                                Corner cups, familiar faces
                            </span>
                        </span>
                    </NavLink>

                    <nav
                        className="flex flex-wrap items-center justify-end gap-1 sm:gap-1.5"
                        aria-label="Primary"
                    >
                        <NavLink to="/" className={navClass} end>
                            Home
                        </NavLink>
                        <NavLink to="/about" className={navClass}>
                            About
                        </NavLink>
                        <NavLink to="/menu" className={navClass}>
                            Menu
                        </NavLink>
                        <NavLink to="/contact" className={navClass}>
                            Contact Us
                        </NavLink>
                    </nav>
                </div>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="border-t border-han-line/90 bg-han-cream-dark/55">
                <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12 text-sm text-han-muted sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-y-8 sm:px-6 lg:px-8">
                    <div className="max-w-md space-y-2">
                        <p className="font-serif text-base text-han-ink">
                            The little shop on the block
                        </p>
                        <p className="leading-relaxed">
                            Pull up a chair for a proper pour-over, a waffle
                            that still tastes like Sunday, and the kind of hush
                            you only get when the whole block is rooting for
                            you.
                        </p>
                    </div>
                    <div className="shrink-0 space-y-2 sm:min-w-[10rem]">
                        <p className="text-xs font-medium uppercase tracking-widest text-han-accent-deep">
                            Find us online
                        </p>
                        <SocialLinks />
                    </div>
                    <div className="shrink-0 space-y-5 text-left sm:text-right">
                        <div className="space-y-1">
                            <p className="text-xs font-medium uppercase tracking-widest text-han-accent-deep">
                                Pouring hours
                            </p>
                            <p className="text-han-ink">
                                Seven days · 4:00 PM – 11:00 PM
                            </p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-xs font-medium uppercase tracking-widest text-han-accent-deep">
                                Our corner
                            </p>
                            <address className="not-italic">
                                <a
                                    href={CAFE_MAPS_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-han-ink underline-offset-2 transition hover:text-han-accent-deep hover:underline"
                                >
                                    {CAFE_ADDRESS}
                                </a>
                            </address>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
