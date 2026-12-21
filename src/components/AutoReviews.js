/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

const EVIDENCE_LINKS = [
  { label: "People", title: "Who leads the studio?", text: "Zameet Mubashir leads fashion design. Ahad Mubashir oversees operations and project coordination.", href: "/about/founders", cta: "Meet the co-founders" },
  { label: "Pricing", title: "What’s included?", text: "Compare prices, file formats and revisions. We confirm the scope and fee before you pay.", href: "/pricing", cta: "Compare packages" },
  { label: "Process", title: "What do I approve?", text: "See when you can review designs, request changes and approve the final files or sample.", href: "/how-it-works#workflow", cta: "See the steps" },
  { label: "Production", title: "Who checks quality?", text: "See what Zameett and suppliers check before bulk production and dispatch.", href: "/supply-chain", cta: "View quality checks" },
];

function hasRating(value) {
  return Number.isFinite(value) && value >= 1 && value <= 5;
}

function stars(rating) {
  const filled = Math.round(rating);
  return `${"★".repeat(filled)}${"☆".repeat(5 - filled)}`;
}

export default function AutoReviews() {
  const [googleData, setGoogleData] = useState(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);
  const trackRef = useRef(null);
  const liveReviews = useMemo(
    () => googleData?.configured && googleData.reviews?.length ? googleData.reviews.slice(0, 3) : [],
    [googleData],
  );

  useEffect(() => {
    let active = true;
    fetch("/api/google-reviews")
      .then((response) => response.ok ? response.json() : null)
      .then((data) => { if (active && data) setGoogleData(data); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const updateCarouselState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollBack(track.scrollLeft > 4);
    setCanScrollForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const frame = window.requestAnimationFrame(updateCarouselState);
    track.addEventListener("scroll", updateCarouselState, { passive: true });
    const observer = new ResizeObserver(updateCarouselState);
    observer.observe(track);
    return () => {
      window.cancelAnimationFrame(frame);
      track.removeEventListener("scroll", updateCarouselState);
      observer.disconnect();
    };
  }, [liveReviews.length, updateCarouselState]);

  function move(direction) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".t-card");
    const gap = Number.parseFloat(getComputedStyle(track).gap || "18");
    const distance = (card?.getBoundingClientRect().width || track.clientWidth) + gap;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  if (!liveReviews.length) return (
    <div className="trust-evidence-grid reveal">
      {EVIDENCE_LINKS.map((item, index) => <Link className="trust-evidence-card" href={item.href} key={item.title}>
        <span>{String(index + 1).padStart(2, "0")} · {item.label}</span>
        <strong>{item.title}</strong>
        <p>{item.text}</p>
        <b>{item.cta} →</b>
      </Link>)}
    </div>
  );

  return <>
    <p className="t-rating">
      {hasRating(googleData.rating) && <>★ {googleData.rating.toFixed(1)} out of 5 · </>}
      Reviews from Google
    </p>
    <div className="review-carousel">
      <div className="review-carousel-toolbar">
        <span>Swipe or use the arrows</span>
        <div>
          <button type="button" onClick={() => move(-1)} disabled={!canScrollBack} aria-label="Previous review">←</button>
          <button type="button" onClick={() => move(1)} disabled={!canScrollForward} aria-label="Next review">→</button>
        </div>
      </div>
      <div className="review-carousel-track reveal" ref={trackRef} role="region" aria-roledescription="carousel" aria-label="Client feedback">
        {liveReviews.map((review) => {
          return <article className="t-card" key={review.id}>
            {review.photoUri && <img className="google-review-avatar" src={review.photoUri} alt="" referrerPolicy="no-referrer" />}
            {hasRating(review.rating) && <div className="t-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>{stars(review.rating)}</div>}
            <p>“{review.text}”</p>
            <div className="t-name">{review.name}</div>
            <div className="t-role">{review.relativeTime || "Google review"}</div>
            {review.mapsUri && <a className="google-review-link" href={review.mapsUri} target="_blank" rel="noreferrer">View Google source →</a>}
          </article>;
        })}
      </div>
    </div>
  </>;
}
