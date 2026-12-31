"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import "./ProjectCarousel.css";

const DECK = projects.filter((p) => p.featured !== false);
const VISIBLE_SIDE = 2; // cards rendered on each side of the active one

export default function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const drag = useRef({ startX: 0, startY: 0, dx: 0, active: false, locked: false });
  const deckRef = useRef<HTMLDivElement | null>(null);

  const count = DECK.length;

  const go = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  const step = useCallback(
    (dir: number) => {
      go(index + dir);
    },
    [go, index]
  );

  // Keyboard: arrow keys move the deck when it has focus.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(count - 1);
    }
  };

  // Pointer swipe / drag. Horizontal intent only, so a vertical swipe still
  // scrolls the page on a phone.
  const onPointerDown = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      active: true,
      locked: false,
    };
    setIsDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (!drag.current.active) return;
    const dx = event.clientX - drag.current.startX;
    const dy = event.clientY - drag.current.startY;

    if (!drag.current.locked) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        // Vertical gesture: hand it back to the page.
        drag.current.active = false;
        setIsDragging(false);
        setDragX(0);
        return;
      }
      drag.current.locked = true;
    }

    const limit = 160;
    const clamped = Math.max(-limit, Math.min(limit, dx));
    // Keep the distance in the ref too: the pointerup handler must not depend
    // on a state update having landed first, or a fast flick reads as zero.
    drag.current.dx = clamped;
    setDragX(clamped);
  };

  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    const travelled = drag.current.dx;
    drag.current.dx = 0;
    setIsDragging(false);
    setDragX(0);
    if (Math.abs(travelled) > 44) step(travelled < 0 ? 1 : -1);
  };

  useEffect(() => {
    const cancel = () => {
      drag.current.active = false;
      setIsDragging(false);
      setDragX(0);
    };
    window.addEventListener("blur", cancel);
    return () => window.removeEventListener("blur", cancel);
  }, []);

  const active = DECK[index];

  return (
    <section
      className={`pcarousel${isDragging ? " is-dragging" : ""}`}
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onKeyDown={onKeyDown}
      tabIndex={0}
    >
      <div className="pcarousel__header">
        <div>
          <span className="pcarousel__eyebrow">SELECTED WORK</span>
          <h2 className="pcarousel__title">
            Things I&apos;ve <span className="pcarousel__title-accent">built</span>
          </h2>
        </div>
        <div className="pcarousel__controls">
          <button
            type="button"
            className="pcarousel__btn"
            onClick={() => step(-1)}
            aria-label="Previous project"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <span className="pcarousel__counter" aria-live="polite">
            <strong>{index + 1}</strong> / {count}
          </span>
          <button
            type="button"
            className="pcarousel__btn"
            onClick={() => step(1)}
            aria-label="Next project"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="pcarousel__stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => drag.current.active && endDrag()}
      >
        <div
          className="pcarousel__deck"
          ref={deckRef}
          style={{ transform: `translateX(${dragX}px)` }}
        >
          {DECK.map((project, i) => {
            // The deck is a ring, not a row: the card before the first is the
            // last one, and the card after the last is the first, so neither
            // end is a dead end and the turn keeps its direction.
            let rel = i - index;
            if (rel > count / 2) rel -= count;
            else if (rel < -count / 2) rel += count;
            const clamped = Math.max(-VISIBLE_SIDE, Math.min(VISIBLE_SIDE, rel));
            const abs = Math.abs(clamped);
            const isActive = rel === 0;
            const isHidden = Math.abs(rel) > VISIBLE_SIDE;
            const href =
              project.externalOnly || !project.repoName
                ? project.url
                : `/projects/${project.slug}`;
            const isExternal = /^https?:/.test(href);

            const cardInner = (
              <>
                <div className="pcarousel__media">
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={640}
                    height={360}
                  />
                </div>
                <div className="pcarousel__body">
                  {/* A neighbour card is only partly visible, so its label is
                      pushed to the exposed edge and never wraps into the card
                      in front of it. */}
                  <h3
                    className={`pcarousel__card-title${isActive ? "" : " pcarousel__card-title--edge"}`}
                    style={isActive ? undefined : { textAlign: clamped > 0 ? "right" : "left" }}
                  >
                    {project.title}
                  </h3>
                  {isActive && (
                    <ul className="pcarousel__tags" aria-label="Stack">
                      {project.tags.slice(0, 4).map((tag) => (
                        <li key={tag} className="pcarousel__tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                  {/* Body copy belongs to the card facing the viewer only: a
                      neighbour showing a paragraph reads as clipped text behind
                      the active card, not as depth. */}
                  <div className={`pcarousel__more${isActive ? " is-shown" : ""}`}>
                    <p className="pcarousel__card-desc">{project.description}</p>
                    <span className="pcarousel__cta">
                      {isExternal ? "Open project" : "View project"}
                      {isExternal ? (
                        <ExternalLink size={13} aria-hidden="true" />
                      ) : (
                        <ArrowRight size={13} aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </div>
              </>
            );

            return (
              <article
                key={project.slug}
                className={`pcarousel__card${isActive ? " is-active" : ""}${
                  abs === 1 ? " is-near" : ""
                }${isHidden ? " is-hidden" : ""}`}
                style={{
                  transform: `translateX(calc(-50% + ${clamped * 56}%)) translateZ(${
                    -abs * 105
                  }px) rotateY(${clamped * -33}deg) scale(${1 - abs * 0.045})`,
                  zIndex: 20 - abs,
                  opacity: isHidden ? 0 : 1,
                  pointerEvents: isHidden ? "none" : "auto",
                }}
                aria-hidden={!isActive}
              >
                {isExternal ? (
                  <a
                    className="pcarousel__link"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    draggable={false}
                  >
                    {cardInner}
                  </a>
                ) : (
                  <Link
                    className="pcarousel__link"
                    href={href}
                    tabIndex={isActive ? 0 : -1}
                    draggable={false}
                  >
                    {cardInner}
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <div className="pcarousel__dots" role="tablist" aria-label="Choose a project">
        {DECK.map((project, i) => (
          <button
            key={project.slug}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={project.title}
            className={`pcarousel__dot${i === index ? " is-active" : ""}`}
            onClick={() => go(i)}
          />
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {active ? `${active.title}, project ${index + 1} of ${count}` : ""}
      </p>
    </section>
  );
}
