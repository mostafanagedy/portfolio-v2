"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  CheckCircle2,
  Send,
  Copy,
  MapPin,
  Share2,
  Network,
  ExternalLink,
  Download,
} from "lucide-react";
import { LinkedInIcon, GitHubIcon } from "./Icons";
import { BrandIcons } from "./TechIcons";
import { socialLinks, freelancePlatforms, followUsOn } from "../data/socialLinks";
import "./Contact.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(socialLinks.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="section contact-section" aria-label="Contact and hire Mostafa Nagedy">
      <div className="container contact-container">
        {/* Header with Accent Label, Title, Accent Bar, Subtitle */}
        <div className="section__header contact-header">
          <span className="contact__eyebrow">CONTACT</span>
          <h1 className="section__title contact-title">
            Let's <span className="text-accent">Connect</span>
          </h1>
          <div className="contact-title-bar" aria-hidden="true" />
          <p className="section__subtitle contact-subtitle">
            Have a project in mind or looking to hire? Feel free to reach out.
          </p>
        </div>

        {/* 2-Column Responsive Grid */}
        <div className="contact__grid">
          {/* Left Column: Direct channels & profiles (~60%) */}
          <div className="contact__info">
            {/* Row 1: Email & WhatsApp */}
            <div className="contact__info-row">
              {/* Email Card */}
              <div className="contact__card contact__card--email">
                <div className="contact__card-header">
                  <div className="contact__icon-box" aria-hidden="true">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h2 className="contact__card-title">Email Direct</h2>
                    <p className="contact__card-desc">Quickest way to reach me</p>
                  </div>
                </div>

                <div className="contact__email-row">
                  <a href={`mailto:${socialLinks.email}`} className="contact__email-link" title="Click to email directly">
                    {socialLinks.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="contact__copy-btn"
                    title="Copy email to clipboard"
                    type="button"
                    aria-label="Copy email address"
                  >
                    {copied ? <CheckCircle2 size={14} className="text-primary" /> : <Copy size={14} />}
                    <span>{copied ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
              </div>

              {/* WhatsApp Direct Card */}
              <div className="contact__card contact__card--whatsapp">
                <div className="contact__card-header">
                  <div
                    className="contact__icon-box contact__icon-box--whatsapp"
                    aria-hidden="true"
                  >
                    <BrandIcons.WhatsApp size={18} />
                  </div>
                  <div>
                    <h2 className="contact__card-title">WhatsApp Direct</h2>
                    <p className="contact__card-desc">Instant chat & fast response</p>
                  </div>
                </div>

                <div className="contact__email-row">
                  <a
                    href={socialLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__email-link"
                    title="Open WhatsApp chat"
                  >
                    {socialLinks.whatsappDisplay}
                  </a>
                  <a
                    href={socialLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__copy-btn contact__chat-btn"
                    title="Chat on WhatsApp"
                    aria-label="Chat on WhatsApp"
                  >
                    <Send size={13} aria-hidden="true" />
                    <span>Chat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Row 2: Networks & Freelance Platforms */}
            <div className="contact__info-row">
              {/* Professional Networks */}
              <div className="contact__card contact__card--networks">
                <div className="contact__card-header">
                  <div className="contact__icon-box" aria-hidden="true">
                    <Network size={18} />
                  </div>
                  <div>
                    <h2 className="contact__card-title">Professional Networks</h2>
                    <p className="contact__card-desc">Verified profiles & code</p>
                  </div>
                </div>
                <div className="contact__social-list">
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social-item"
                    title="Visit LinkedIn Profile"
                  >
                    <LinkedInIcon size={16} />
                    <span>LinkedIn Profile</span>
                    <ExternalLink size={13} className="contact__social-ext" />
                  </a>
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social-item"
                    title="Visit GitHub Repositories"
                  >
                    <GitHubIcon size={16} />
                    <span>GitHub Repositories</span>
                    <ExternalLink size={13} className="contact__social-ext" />
                  </a>
                  <a
                    href={socialLinks.devto}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social-item"
                    title="Visit Dev.to Articles"
                  >
                    <BrandIcons.Devto size={16} />
                    <span>Dev.to Articles</span>
                    <ExternalLink size={13} className="contact__social-ext" />
                  </a>
                </div>
              </div>

              {/* Hire via Platforms */}
              <div className="contact__card contact__card--platforms">
                <div className="contact__card-header">
                  <div className="contact__icon-box" aria-hidden="true">
                    <Share2 size={18} />
                  </div>
                  <div>
                    <h2 className="contact__card-title">Hire via Platforms</h2>
                    <p className="contact__card-desc">Freelance marketplaces</p>
                  </div>
                </div>
                <div className="contact__platforms">
                  {freelancePlatforms.map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact__platform-tag"
                      title={`Hire on ${platform.name}`}
                    >
                      <span>{platform.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 3: Follow Us On (Social Grid) */}
            <div className="contact__card contact__card--follow">
              <div className="contact__card-header">
                <div className="contact__icon-box" aria-hidden="true">
                  <Share2 size={18} />
                </div>
                <div>
                  <h2 className="contact__card-title">Follow Us On</h2>
                  <p className="contact__card-desc">Social media channels & community</p>
                </div>
              </div>

              <div className="contact__follow-grid">
                {followUsOn.map((item) => {
                  const Icon = BrandIcons[item.iconKey];
                  return (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`contact__follow-item contact__follow-item--${item.name.toLowerCase()}`}
                      title={`${item.name} (${item.handle})`}
                    >
                      <div className="contact__follow-icon-box" aria-hidden="true">
                        <Icon size={16} />
                      </div>
                      <div className="contact__follow-meta">
                        <span className="contact__follow-name">{item.name}</span>
                        <span className="contact__follow-handle">{item.handle}</span>
                      </div>
                      <ExternalLink size={12} className="contact__follow-arrow" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability Bar */}
            <div className="contact__location-badge" role="note">
              <MapPin size={16} className="text-primary" aria-hidden="true" />
              <span>Based in Egypt • Available for Remote & Freelance Globally</span>
            </div>
          </div>

          {/* Right Column: Direct contact, no form */}
          <div className="contact__form-container">
            <div className="contact__form-header">
              <div className="contact__form-eyebrow">
                <Send size={14} className="text-primary" aria-hidden="true" />
                <span>DIRECT CONTACT</span>
              </div>
              <h2 className="contact__form-title">Hiring? Say hello.</h2>
              <p className="contact__form-subtitle">
                Email or WhatsApp reaches me fastest. I reply the same day.
              </p>
            </div>

            <ul className="contact__direct-list">
              <li className="contact__direct-item">
                <div className="contact__icon-box" aria-hidden="true">
                  <Mail size={17} />
                </div>
                <div>
                  <span className="contact__direct-label">Email</span>
                  <a href={`mailto:${socialLinks.email}`} className="contact__direct-value">
                    {socialLinks.email}
                  </a>
                </div>
              </li>
              <li className="contact__direct-item">
                <div className="contact__icon-box" aria-hidden="true">
                  <Phone size={17} />
                </div>
                <div>
                  <span className="contact__direct-label">Phone</span>
                  <a href={`tel:${socialLinks.phoneIntl}`} className="contact__direct-value">
                    {socialLinks.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="contact__direct-item">
                <div className="contact__icon-box contact__icon-box--whatsapp" aria-hidden="true">
                  <BrandIcons.WhatsApp size={17} />
                </div>
                <div>
                  <span className="contact__direct-label">WhatsApp</span>
                  <a
                    href={socialLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__direct-value"
                  >
                    Chat now
                  </a>
                </div>
              </li>
              <li className="contact__direct-item">
                <div className="contact__icon-box" aria-hidden="true">
                  <GitHubIcon size={17} />
                </div>
                <div>
                  <span className="contact__direct-label">GitHub</span>
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__direct-value"
                  >
                    github.com/mostafanagedy
                  </a>
                </div>
              </li>
            </ul>

            <a
              href="/Mostafa-Nagdy-CV.pdf"
              download="Mostafa-Nagedy-CV.pdf"
              className="btn btn--primary contact__cv-btn"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
