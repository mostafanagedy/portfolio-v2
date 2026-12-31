"use client";

import React from "react";
import { Mail, MessageCircle, Linkedin, Github } from "lucide-react";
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
              <Linkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a className="home-contact-row__item" href={socialLinks.github} target="_blank" rel="noopener noreferrer">
              <Github size={15} aria-hidden="true" />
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
