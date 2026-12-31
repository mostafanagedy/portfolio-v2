"use client";

import React from "react";
import { Mail, MessageCircle } from "lucide-react";
import Hero from "../components/Hero";
import { socialLinks } from "../data/socialLinks";
import StatsPanel from "../components/StatsPanel";
import ProfileSidebar from "../components/ProfileSidebar";
import ProjectCarousel from "../components/ProjectCarousel";
import "./page.css";

export default function HomePage() {
  return (
    <div className="home-view">
      {/* Cinematic Full-Screen Workspace Background with Dark Overlay */}
      <div className="home-ambient-bg" aria-hidden="true" />

      <div className="container home-container">
        {/* Top: Hero & Profile Sidebar Grid */}
        <section className="home-main-section" aria-label="Developer Introduction and Overview">
          <div className="hero-main-area">
            <Hero />
          </div>

          {/* Phone-only availability badge, kept next to the hero */}
          <div className="home-mobile-badge">
            <span className="home-mobile-badge__dot" aria-hidden="true" />
            Open to Opportunities
          </div>

          {/* Phone-only contact strip: the full sidebar lives on /contact */}
          <nav className="home-contact-row" aria-label="Contact links">
            <a className="home-contact-row__item" href={`mailto:${socialLinks.email}`}>
              <Mail size={15} aria-hidden="true" />
              <span>Email</span>
            </a>
            <a className="home-contact-row__item" href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a className="home-contact-row__item" href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.1a4.2 4.2 0 0 1 3.8-2.1c4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a className="home-contact-row__item" href={socialLinks.github} target="_blank" rel="noopener noreferrer">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
              </svg>
              <span>GitHub</span>
            </a>
          </nav>

          {/* Desktop & Mobile Quick-Access Sidebar */}
          <div className="hero-sidebar-area">
            <ProfileSidebar />
          </div>
        </section>

        {/* Bottom: Anchored Stats & Opportunities Panel */}
        <div className="home-stats-area">
          <StatsPanel />
        </div>

        {/* Selected work: 3D project deck, below the hero */}
        <div className="home-carousel-area">
          <ProjectCarousel />
        </div>
      </div>
    </div>
  );
}
