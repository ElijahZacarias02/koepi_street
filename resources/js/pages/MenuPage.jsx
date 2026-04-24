import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatPeso } from "../lib/formatMoney";

const MENU_FILTERS = [
    { id: "all", label: "All" },
    { id: "drinks", label: "Sips" },
    { id: "food", label: "Bites" },
];
const MOTION_EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function sectionCategory(section) {
    if (section.category === "drinks" || section.category === "food") {
        return section.category;
    }

    return "drinks";
}

function sectionMatchesFilter(section, filter) {
    if (filter === "all") {
        return true;
    }

    return sectionCategory(section) === filter;
}

function normalizeProductQuery(query) {
    return query.trim().toLowerCase();
}

function itemMatchesProductQuery(item, normalizedQuery) {
    if (!normalizedQuery) {
        return true;
    }

    const name = String(item.name ?? "").toLowerCase();
    const description = String(item.description ?? "").toLowerCase();
    const notes = String(item.notes ?? "").toLowerCase();

    return (
        name.includes(normalizedQuery) ||
        description.includes(normalizedQuery) ||
        notes.includes(normalizedQuery)
    );
}

const MenuItemImage = memo(function MenuItemImage({ alt, src }) {
    const [visible, setVisible] = useState(true);

    if (!src || !visible) {
        return (
            <div
                className="h-40 w-40 shrink-0 rounded-2xl bg-han-line/40 ring-1 ring-han-line/60"
                aria-hidden
            />
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            width={200}
            height={200}
            sizes="160px"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="h-40 w-40 shrink-0 rounded-2xl object-cover shadow-sm ring-1 ring-han-line/60"
            onError={() => setVisible(false)}
        />
    );
});

function ProductDetailModal({ detail, onClose }) {
    const closeRef = useRef(null);
    const item = detail?.item;
    const categoryLabel = detail?.categoryLabel ?? "";

    useEffect(() => {
        if (!item) {
            return undefined;
        }

        function onKeyDown(e) {
            if (e.key === "Escape") {
                onClose();
            }
        }

        document.addEventListener("keydown", onKeyDown);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const t = window.setTimeout(() => {
            closeRef.current?.focus();
        }, 0);

        return () => {
            window.clearTimeout(t);
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = prevOverflow;
        };
    }, [item, onClose]);

    if (!item) {
        return null;
    }

    const blurb = item.description || item.notes || "";

    return (
        <div
            className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
            role="presentation"
        >
            <button
                type="button"
                className="absolute inset-0 cursor-pointer bg-han-ink/55"
                aria-label="Close this item"
                onClick={onClose}
            />
            <div
                className="relative z-10 flex max-h-[min(92vh,860px)] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-han-line/80 bg-han-cream shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="product-detail-title"
            >
                <div className="flex items-center justify-between gap-3 border-b border-han-line/60 px-5 py-4 sm:px-6">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-han-accent-deep">
                        {categoryLabel}
                    </p>
                    <button
                        ref={closeRef}
                        type="button"
                        className={`cursor-pointer rounded-xl px-3 py-1.5 text-sm font-medium text-han-muted ring-1 ring-han-line/70 transition-colors duration-200 ${MOTION_EASE} hover:bg-white/80 hover:text-han-ink`}
                        onClick={onClose}
                    >
                        Back to the list
                    </button>
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-4 sm:px-6">
                    <div className="overflow-hidden rounded-2xl bg-han-line/30 ring-1 ring-han-line/50">
                        {item.image ? (
                            <img
                                src={item.image}
                                alt={item.name}
                                className="mx-auto max-h-[min(52vh,420px)] w-full object-contain"
                                decoding="async"
                            />
                        ) : (
                            <div
                                className="flex aspect-4/3 w-full items-center justify-center bg-han-line/40 text-sm text-han-muted"
                                aria-hidden
                            >
                                Photo on its way
                            </div>
                        )}
                    </div>
                    <h2
                        id="product-detail-title"
                        className="mt-5 font-serif text-2xl font-semibold tracking-tight text-han-ink"
                    >
                        {item.name}
                    </h2>
                    <p className="mt-2 text-lg font-semibold tabular-nums text-han-accent-deep">
                        {formatPeso(item.price)}
                    </p>
                    {blurb ? (
                        <p className="mt-4 text-sm leading-6 text-han-muted">
                            {blurb}
                        </p>
                    ) : (
                        <p className="mt-4 text-sm italic leading-6 text-han-muted">
                            Description coming soon. Ask the bar team for
                            details.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function MenuPage() {
    const [sections, setSections] = useState([]);
    const [loadState, setLoadState] = useState("loading");
    const [errorMessage, setErrorMessage] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");
    const [productQuery, setProductQuery] = useState("");
    const [detailModal, setDetailModal] = useState(null);

    const closeModal = useCallback(() => setDetailModal(null), []);

    const openDetail = useCallback((item, categoryLabel) => {
        setDetailModal({ item, categoryLabel });
    }, []);

    const normalizedProductQuery = useMemo(
        () => normalizeProductQuery(productQuery),
        [productQuery],
    );

    const hasCategoryMatch = useMemo(
        () =>
            sections.some((section) =>
                sectionMatchesFilter(section, activeFilter),
            ),
        [sections, activeFilter],
    );

    const hasVisibleSections = useMemo(
        () =>
            sections.some((section) => {
                if (!sectionMatchesFilter(section, activeFilter)) {
                    return false;
                }

                if (!normalizedProductQuery) {
                    return true;
                }

                return (section.items ?? []).some((item) =>
                    itemMatchesProductQuery(item, normalizedProductQuery),
                );
            }),
        [sections, activeFilter, normalizedProductQuery],
    );

    useEffect(() => {
        let cancelled = false;

        async function loadMenu() {
            try {
                const response = await fetch("/api/menu", {
                    headers: { Accept: "application/json" },
                });

                if (!response.ok) {
                    throw new Error(
                        "The menu’s taking a breather—give us a moment and try again.",
                    );
                }

                const payload = await response.json();

                if (!cancelled) {
                    setSections(payload.sections ?? []);
                    setLoadState("ready");
                }
            } catch (error) {
                if (!cancelled) {
                    setErrorMessage(
                        error.message ||
                            "Something tripped behind the counter—try again soon.",
                    );
                    setLoadState("error");
                }
            }
        }

        loadMenu();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            {detailModal && (
                <ProductDetailModal detail={detailModal} onClose={closeModal} />
            )}

            {loadState === "loading" && (
                <div className="mt-10 space-y-6" role="status" aria-live="polite">
                    <p className="text-sm leading-6 text-han-muted">
                        Loading menu items...
                    </p>
                    <div className="rounded-2xl border border-han-line/60 bg-white/90 p-6 shadow-sm">
                        <div className="h-4 w-36 animate-pulse rounded bg-han-line/60" />
                        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                            {[...Array(8)].map((_, idx) => (
                                <div
                                    key={`menu-skeleton-${idx}`}
                                    className="rounded-2xl border border-han-line/50 bg-han-cream/30 p-3 sm:p-4"
                                >
                                    <div className="mx-auto h-40 w-40 animate-pulse rounded-2xl bg-han-line/50" />
                                    <div className="mx-auto mt-3 h-4 w-24 animate-pulse rounded bg-han-line/50" />
                                    <div className="mx-auto mt-2 h-4 w-16 animate-pulse rounded bg-han-line/50" />
                                    <div className="mt-4 h-9 animate-pulse rounded-xl bg-han-line/50" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {loadState === "error" && (
                <p
                    className="mt-12 rounded-2xl border border-neutral-300 bg-neutral-100 px-4 py-3 text-sm text-neutral-900"
                    role="alert"
                >
                    {errorMessage}
                </p>
            )}

            {loadState === "ready" && (
                <div className="relative mt-10">
                    <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
                        <div
                            className="flex flex-wrap gap-2 rounded-2xl border border-han-line/70 bg-white/95 p-1.5 shadow-sm"
                            role="tablist"
                            aria-label="Menu sections"
                        >
                            {MENU_FILTERS.map((tab) => {
                                const isActive = activeFilter === tab.id;

                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        className={[
                                            `cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium tracking-tight transition-colors duration-200 ${MOTION_EASE}`,
                                            isActive
                                                ? "bg-han-ink text-han-cream shadow-sm"
                                                : "text-han-muted hover:bg-han-cream/80 hover:text-han-ink",
                                        ].join(" ")}
                                        onClick={() => setActiveFilter(tab.id)}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        <div
                            className="relative w-full min-w-0 sm:max-w-xs sm:flex-1 sm:basis-64"
                            role="search"
                        >
                            <label
                                htmlFor="menu-product-filter"
                                className="sr-only"
                            >
                                Filter products by name or description
                            </label>
                            <input
                                id="menu-product-filter"
                                type="search"
                                value={productQuery}
                                onChange={(e) =>
                                    setProductQuery(e.target.value)
                                }
                                placeholder="Filter products..."
                                autoComplete="off"
                                className={[
                                    "w-full rounded-2xl border border-han-line/80 bg-han-card/95 py-2.5 pl-4 text-sm text-han-ink shadow-sm outline-none ring-han-line/40 transition-[border-color,box-shadow] duration-200 placeholder:text-han-muted/80 focus:border-han-accent-deep/40 focus:ring-2 focus:ring-han-accent-deep/20",
                                    normalizedProductQuery
                                        ? "pr-18"
                                        : "pr-4",
                                ].join(" ")}
                            />
                            {normalizedProductQuery ? (
                                <button
                                    type="button"
                                    className={`absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-han-muted transition-colors duration-200 ${MOTION_EASE} hover:bg-han-line/40 hover:text-han-ink`}
                                    onClick={() => setProductQuery("")}
                                >
                                    Clear
                                </button>
                            ) : null}
                        </div>
                    </div>

                    <div
                        className="relative mt-12 flex flex-col gap-10"
                        role="tabpanel"
                    >
                        {!hasVisibleSections ? (
                            <p className="rounded-2xl border border-han-line/60 bg-neutral-50 px-4 py-6 text-center text-sm text-han-muted">
                                {normalizedProductQuery && hasCategoryMatch
                                    ? `No products match "${productQuery.trim()}". Try another word or clear the filter.`
                                    : "No items in this category yet. Check another tab or come back shortly."}
                            </p>
                        ) : (
                            sections.map((section) => {
                                const categoryOk = sectionMatchesFilter(
                                    section,
                                    activeFilter,
                                );
                                const itemsFiltered = (section.items ?? []).filter(
                                    (item) =>
                                        itemMatchesProductQuery(
                                            item,
                                            normalizedProductQuery,
                                        ),
                                );
                                const visible =
                                    categoryOk && itemsFiltered.length > 0;

                                return (
                                    <section
                                        key={section.id}
                                        hidden={!visible}
                                        className={`rounded-3xl border border-han-line/70 bg-white/95 p-6 shadow-sm transition-transform duration-300 ${MOTION_EASE} sm:p-8`}
                                        aria-labelledby={`section-${section.id}`}
                                        style={{ transitionDelay: `${Math.min(180, section.items.length * 20)}ms` }}
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-han-line/60 pb-5">
                                            <div>
                                                <h2
                                                    id={`section-${section.id}`}
                                                    className="mt-1 font-serif text-2xl font-semibold tracking-tight text-han-ink"
                                                >
                                                    {section.title}
                                                </h2>
                                                {section.description && (
                                                    <p className="mt-3 max-w-xl text-sm leading-6 text-han-muted">
                                                        {section.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                                            {itemsFiltered.map((item) => (
                                                <li
                                                    key={`${section.id}-${item.id ?? item.name}`}
                                                    className={`flex min-h-0 flex-col rounded-2xl border border-han-line/60 bg-han-cream/40 p-3 shadow-sm ring-1 ring-han-line/30 transition-all duration-200 ${MOTION_EASE} hover:-translate-y-0.5 sm:p-4`}
                                                >
                                                    <div className="flex justify-center">
                                                        <MenuItemImage
                                                            src={item.image}
                                                            alt={item.name}
                                                        />
                                                    </div>
                                                    <p className="mt-3 line-clamp-2 text-center text-sm font-medium leading-snug text-han-ink">
                                                        {item.name}
                                                    </p>
                                                    <div className="mt-auto flex flex-col gap-2 pt-3">
                                                        <p className="text-center text-sm font-semibold tabular-nums text-han-accent-deep">
                                                            {formatPeso(
                                                                item.price,
                                                            )}
                                                        </p>
                                                        <button
                                                            type="button"
                                                            className={`w-full cursor-pointer rounded-xl bg-han-ink px-3 py-2 text-center text-xs font-medium text-han-cream shadow-sm ring-1 ring-han-ink/20 transition-all duration-200 ${MOTION_EASE} hover:-translate-y-0.5 hover:bg-han-ink/90 sm:text-sm`}
                                                            onClick={() =>
                                                                openDetail(
                                                                    item,
                                                                    sectionCategory(
                                                                        section,
                                                                    ) ===
                                                                        "food"
                                                                        ? "Food"
                                                                        : "Drinks",
                                                                )
                                                            }
                                                        >
                                                            Closer look
                                                        </button>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                );
                            })
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
