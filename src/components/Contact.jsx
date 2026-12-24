import React, { useEffect, useState } from 'react';
import endpoints from '../constants/endpoints';
import '../css/contact.css';

function Contact() {
  const [contact, setContact] = useState(null);
  const [email, setEmail] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch(endpoints.contact, { method: 'GET' }).then((res) => res.json()),
      fetch(endpoints.social, { method: 'GET' }).then((res) => res.json()),
    ])
      .then(([contactData, socialData]) => {
        setContact(contactData);
        const emailEntry = (socialData?.social || []).find(
          (item) => item.network === 'email',
        );
        if (emailEntry?.href) {
          setEmail({
            href: emailEntry.href,
            label: emailEntry.href.replace(/^mailto:/i, ''),
          });
        }
      })
      .catch((err) => err);
  }, []);

  if (!contact) {
    return null;
  }

  return (
    <div id="contact" className="tile contact-side-tile span-2">
      <h3 className="contact-side-heading">{contact.heading}</h3>
      {contact.description && (
        <p className="contact-side-desc">{contact.description}</p>
      )}

      <ul className="contact-side-list">
        {email && (
          <li className="contact-side-row">
            <a
              className="contact-side-item contact-side-item--link"
              href={email.href}
            >
              <span className="contact-side-icon" aria-hidden="true">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <span className="contact-side-text">
                <span className="contact-side-label">Email</span>
                <span className="contact-side-value">{email.label}</span>
              </span>
            </a>
          </li>
        )}

        {contact.phone && contact.phoneHref && (
          <li className="contact-side-row">
            <a
              className="contact-side-item contact-side-item--link"
              href={contact.phoneHref}
            >
              <span className="contact-side-icon" aria-hidden="true">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className="contact-side-text">
                <span className="contact-side-label">Phone</span>
                <span className="contact-side-value">{contact.phone}</span>
              </span>
            </a>
          </li>
        )}

        {contact.location && (
          <li className="contact-side-row">
            <div className="contact-side-item">
              <span className="contact-side-icon" aria-hidden="true">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span className="contact-side-text">
                <span className="contact-side-label">Location</span>
                <span className="contact-side-value">{contact.location}</span>
              </span>
            </div>
          </li>
        )}
      </ul>
    </div>
  );
}

export default Contact;
