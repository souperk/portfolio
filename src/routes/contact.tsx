import { createFileRoute } from "@tanstack/react-router"
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faEnvelope,
  faMapLocation,
} from "@fortawesome/free-solid-svg-icons"

import "~/styles/contact-page.css"

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Kostas Alexopoulos" },
      {
        name: "description",
        content:
          "Get in touch with Kostas Alexopoulos — Senior Software Engineer based in Athens, Greece.",
      },
      { name: "og:title", content: "Contact — Kostas Alexopoulos" },
      { name: "og:description", content: "Get in touch with Kostas Alexopoulos — Senior Software Engineer based in Athens, Greece." },
    ],
  }),
})

function ContactPage() {
  return (
    <div className="contact-page">
      <div className="contact-page__left">
        <h1 className="gradient-text">Get in Touch</h1>
        <p className="contact-page__intro">
          Interested in working together or have a question? Feel free to
          reach out through any of the channels below.
        </p>
        <p className="contact-page__availability">
          Not actively looking, but always open to interesting conversations.
          I typically respond within 1–2 business days.
        </p>
      </div>
      <div className="contact-page__info">
        <h2>Contact Details</h2>
        <a
          className="contact-info contact-info--link"
          href="mailto:kalexopoulos@protonmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon icon={faEnvelope} className="contact-info__icon" />
          <span className="contact-info__text">
            kalexopoulos@protonmail.com
          </span>
        </a>
        <div className="contact-info">
          <FontAwesomeIcon
            className="contact-info__icon"
            icon={faMapLocation}
          />
          <span className="contact-info__text">Athens, Greece</span>
        </div>
        <a
          className="contact-info contact-info--link"
          href="https://github.com/souperk"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon className="contact-info__icon" icon={faGithub} />
          <span className="contact-info__text">souperk</span>
        </a>
        <a
          className="contact-info contact-info--link"
          href="https://www.linkedin.com/in/kostas-alexopoulos-3aab75120/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon className="contact-info__icon" icon={faLinkedin} />
          <span className="contact-info__text">Kostas Alexopoulos</span>
        </a>
      </div>
    </div>
  )
}
