import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BADGES, CATEGORIES, DISHES, RESTAURANT, type Badge, type Dish } from './data';

const norm = (value: string) =>
    value
        .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[ؤئ]/g, 'ء')
        .toLowerCase()
        .trim();

const badgeLabel = (badge: Badge) => BADGES[badge];

function countLabel(count: number) {
    if (count === 0) return 'مفيش نتائج';
    if (count === 1) return 'طبق واحد';
    if (count === 2) return 'طبقين';
    if (count <= 10) return `${count} أطباق`;
    return `${count} طبقًا`;
}

const ALL = { id: 'all', name: 'كل القائمة' };

function SearchIcon() {
    return (
        <svg className="sf-search__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
            <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
    );
}

function CloseIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
    );
}

function EmptyIcon() {
    return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

function DishCard({ dish, index, onOpen }: { dish: Dish; index: number; onOpen: (dish: Dish) => void }) {
    return (
        <button
            type="button"
            className="sf-card"
            style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
            onClick={() => onOpen(dish)}
            aria-label={`${dish.name}، ${dish.price} جنيه`}
        >
            <span className="sf-card__media">
                <img src={dish.image} alt={dish.imageAlt} width={480} height={480} loading="lazy" decoding="async" />
            </span>
            <span className="sf-card__body">
                <span className="sf-card__top">
                    <span className="sf-card__name">{dish.name}</span>
                    <span className="sf-card__price">
                        {dish.price} <span className="sf-card__cur">ج.م</span>
                    </span>
                </span>
                <span className="sf-card__desc">{dish.short}</span>
                {dish.badges.length > 0 && (
                    <span className="sf-card__badges">
                        {dish.badges.map((badge) => (
                            <span key={badge} className={`sf-badge sf-badge--${badge}`}>
                                {badgeLabel(badge)}
                            </span>
                        ))}
                    </span>
                )}
            </span>
        </button>
    );
}

function DishDialog({ dish, onClose }: { dish: Dish | null; onClose: () => void }) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (dish && !dialog.open) dialog.showModal();
        if (!dish && dialog.open) dialog.close();
    }, [dish]);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        const handleClose = () => onClose();
        dialog.addEventListener('close', handleClose);
        return () => dialog.removeEventListener('close', handleClose);
    }, [onClose]);

    const category = dish ? CATEGORIES.find((item) => item.id === dish.category)?.name ?? '' : '';

    return (
        <dialog
            ref={ref}
            className="sf-dialog"
            aria-label={dish ? dish.name : 'تفاصيل الطبق'}
            onClick={(event) => {
                if (event.target === ref.current) ref.current?.close();
            }}
        >
            {dish && (
                <div className="sf-dialog__scroll">
                    <div className="sf-dialog__media">
                        <img src={dish.image} alt={dish.imageAlt} decoding="async" />
                        <button type="button" className="sf-dialog__close" onClick={() => ref.current?.close()} aria-label="إغلاق">
                            <CloseIcon />
                        </button>
                    </div>
                    <div className="sf-dialog__body">
                        <p className="sf-dialog__kicker">{category}</p>
                        <h2 className="sf-dialog__name">{dish.name}</h2>
                        <div className="sf-dialog__price">
                            {dish.price} <span>ج.م</span>
                        </div>
                        {dish.badges.length > 0 && (
                            <div className="sf-card__badges sf-dialog__badges">
                                {dish.badges.map((badge) => (
                                    <span key={badge} className={`sf-badge sf-badge--${badge}`}>
                                        {badgeLabel(badge)}
                                    </span>
                                ))}
                            </div>
                        )}
                        <p className="sf-dialog__text">{dish.long}</p>

                        <p className="sf-dialog__label">المكونات</p>
                        <ul className="sf-chips">
                            {dish.ingredients.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>

                        <div className="sf-dialog__facts">
                            <div className="sf-fact">
                                <p className="sf-fact__k">الحجم</p>
                                <p className="sf-fact__v">{dish.serves}</p>
                            </div>
                            <div className="sf-fact">
                                <p className="sf-fact__k">يقدم مع</p>
                                <p className="sf-fact__v">{dish.pairing}</p>
                            </div>
                        </div>
                    </div>
                    <div className="sf-dialog__bar">
                        <span>الأسعار شاملة الضريبة</span>
                        <span className="sf-dialog__bar-price">{dish.price} ج.م</span>
                    </div>
                </div>
            )}
        </dialog>
    );
}

export function App() {
    const [query, setQuery] = useState('');
    const [active, setActive] = useState('all');
    const [selected, setSelected] = useState<Dish | null>(null);

    const trimmed = query.trim();
    const needle = norm(trimmed);

    const matchedCategories = useMemo(
        () => new Set(CATEGORIES.filter((category) => needle && norm(category.name).includes(needle)).map((category) => category.id)),
        [needle],
    );

    const results = useMemo(() => {
        return DISHES.filter((dish) => {
            if (!needle && active !== 'all' && dish.category !== active) return false;
            if (!needle) return true;
            const haystack = [
                dish.name,
                dish.short,
                dish.long,
                dish.pairing,
                ...dish.ingredients,
                ...dish.badges.map(badgeLabel),
            ]
                .map(norm)
                .join(' ');
            return haystack.includes(needle) || matchedCategories.has(dish.category);
        });
    }, [active, needle, matchedCategories]);

    const tabs = [ALL, ...CATEGORIES];
    const suggestions = useMemo(
        () => (results.length === 0 ? DISHES.filter((dish) => dish.badges.includes('top')).slice(0, 3) : []),
        [results.length],
    );

    return (
        <div className="sf-app">
            <header className="sf-hero">
                <img className="sf-hero__img" src={RESTAURANT.hero} alt={RESTAURANT.heroAlt} />
                <div className="sf-hero__shade" aria-hidden="true" />
                <div className="sf-hero__content">
                    <p className="sf-hero__kicker">{RESTAURANT.tagline}</p>
                    <h1 className="sf-hero__brand">{RESTAURANT.name}</h1>
                    <p className="sf-hero__meta">
                        <span className="sf-open">
                            <span className="sf-open__dot" aria-hidden="true" />
                            {RESTAURANT.openNote}
                        </span>
                        <span>{RESTAURANT.area}</span>
                    </p>
                </div>
            </header>

            <div className="sf-search">
                <SearchIcon />
                <input
                    className="sf-search__input"
                    type="search"
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        if (event.target.value.trim() && active !== 'all') setActive('all');
                    }}
                    onKeyDown={(event) => {
                        if (event.key === 'Escape') setQuery('');
                    }}
                    placeholder="ابحث عن طبق أو مكوّن…"
                    aria-label="ابحث في القائمة"
                    enterKeyHint="search"
                />
                {trimmed && (
                    <button type="button" className="sf-search__clear" onClick={() => setQuery('')} aria-label="امسح البحث">
                        <CloseIcon />
                    </button>
                )}
            </div>

            <div className="sf-head">
                <h2 className="sf-head__title">{trimmed ? 'نتائج البحث' : 'قائمة الطعام'}</h2>
                <p className="sf-head__count" aria-live="polite">
                    {countLabel(results.length)}
                </p>
            </div>

            <div className="sf-tabs" role="tablist" aria-label="أقسام القائمة">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active === tab.id}
                        className={`sf-tab${active === tab.id ? ' is-active' : ''}`}
                        onClick={() => setActive(tab.id)}
                    >
                        {tab.name}
                    </button>
                ))}
            </div>

            {results.length > 0 ? (
                <div className="sf-grid" key={active}>
                    {results.map((dish, index) => (
                        <DishCard key={dish.id} dish={dish} index={index} onOpen={setSelected} />
                    ))}
                </div>
            ) : (
                <div className="sf-empty">
                    <span className="sf-empty__icon">
                        <EmptyIcon />
                    </span>
                    <p className="sf-empty__title">مفيش طبق بالاسم ده</p>
                    <p className="sf-empty__text">جرّب كلمة تانية، أو ابدأ من الأطباق اللي الكل بيطلبها.</p>
                    <div className="sf-empty__actions">
                        {suggestions.map((dish) => (
                            <button key={dish.id} type="button" className="sf-chip-btn" onClick={() => setQuery(dish.name)}>
                                {dish.name}
                            </button>
                        ))}
                        <button type="button" className="sf-chip-btn sf-chip-btn--ghost" onClick={() => setQuery('')}>
                            امسح البحث
                        </button>
                    </div>
                </div>
            )}

            <footer className="sf-foot">
                <p className="sf-foot__brand">{RESTAURANT.name}</p>
                <p className="sf-foot__line">{RESTAURANT.area}</p>
                <p className="sf-foot__line">{RESTAURANT.hours}</p>
                <p className="sf-foot__note">الأسعار بالجنيه المصري وشاملة الضريبة.</p>
                <p className="sf-foot__demo">نموذج تجريبي لعرض قائمة تفاعلية — المطعم خيالي.</p>
            </footer>

            <DishDialog dish={selected} onClose={() => setSelected(null)} />
        </div>
    );
}
