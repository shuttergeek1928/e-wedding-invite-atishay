import { useEffect } from 'react'
import { currentSiteUrl } from '../config/sides'
import { weddingConfig } from '../config/wedding'
import { useSite } from '../hooks/useSite'
import './PrivacyPolicy.css'

export default function PrivacyPolicy() {
  const site = useSite()
  const { couple, venues, privacy } = weddingConfig
  const siteUrl = currentSiteUrl()

  const coupleNames =
    site.family === 'groom'
      ? `${couple.partner1Full} & ${couple.partner2Full}`
      : `${couple.partner2Full} & ${couple.partner1Full}`

  useEffect(() => {
    const previousTitle = document.title
    document.title = `Privacy Policy — ${couple.partner1} & ${couple.partner2}`
    return () => {
      document.title = previousTitle
    }
  }, [couple.partner1, couple.partner2])

  return (
    <div className="privacy">
      <header className="privacy__header">
        <p className="privacy__blessing" lang="hi">
          {site.blessing}
        </p>
        <h1>Privacy Policy</h1>
        <p className="privacy__sub">
          Wedding Celebrations of {coupleNames}
        </p>
        <a className="privacy__back" href="/">
          ← Back to wedding invite
        </a>
      </header>

      <main className="privacy__card">
        <p className="privacy__meta">
          Effective Date: {privacy.effectiveDate} · Website:{' '}
          <a className="privacy__link" href={siteUrl}>
            {siteUrl}
          </a>
        </p>

        <div className="privacy__section">
          <h2>1. Overview</h2>
          <p>
            This Privacy Policy explains how personal information is collected,
            used, and protected in connection with the digital wedding
            invitation website and WhatsApp guest communication for the wedding
            celebrations of {coupleNames}, hosted by{' '}
            {site.inviteFrom}.
          </p>
        </div>

        <div className="privacy__section">
          <h2>2. Information We Collect</h2>
          <p>
            We collect and process only the limited information needed to share
            wedding invitations and coordinate guest hospitality:
          </p>
          <ul>
            <li>
              <strong>Guest Contact Details:</strong> Name and phone / WhatsApp
              number provided directly by you or already known to our host
              families.
            </li>
            <li>
              <strong>RSVP &amp; Event Preferences:</strong> Attendance
              confirmation, event days, guest count, and optional blessing notes
              voluntarily submitted through our website or via WhatsApp.
            </li>
            <li>
              <strong>Basic Technical Data:</strong> Standard browser and
              request metadata automatically transmitted when visiting the
              website for security and reliable delivery.
            </li>
          </ul>
        </div>

        <div className="privacy__section">
          <h2>3. How We Use Information &amp; WhatsApp Messaging</h2>
          <p>
            We use guest contact information solely for personal, non-commercial
            wedding communication, including:
          </p>
          <ul>
            <li>
              Sending personalized wedding invitations, ceremony schedules,
              venue directions, and event updates via WhatsApp (including the
              WhatsApp Business Platform).
            </li>
            <li>
              Managing RSVPs, travel coordination, and guest accommodations.
            </li>
            <li>Responding to questions or messages you send to us.</li>
          </ul>
          <p>
            We do not send promotional advertising, commercial marketing, or
            unrelated bulk messages.
          </p>
        </div>

        <div className="privacy__section">
          <h2>4. Opt-Out &amp; Messaging Preferences</h2>
          <p>
            Receiving WhatsApp updates is completely voluntary. You may opt out
            of future WhatsApp messages at any time by replying{' '}
            <strong>STOP</strong> to any message on WhatsApp or by contacting us
            using the details below.
          </p>
        </div>

        <div className="privacy__section">
          <h2>5. Information Sharing &amp; Third Parties</h2>
          <p>
            We do <strong>not</strong> sell, rent, or trade your personal
            information to any third party. Information is shared only with
            trusted technical infrastructure required to operate this invitation
            and messaging service — specifically Meta Platforms, Inc. (WhatsApp
            Business Platform) to deliver WhatsApp messages and our website
            hosting provider.
          </p>
        </div>

        <div className="privacy__section">
          <h2>6. Data Retention &amp; Deletion Requests</h2>
          <p>
            Guest RSVP and messaging records are retained only for the duration
            of the wedding celebrations (January 2027) and a brief post-event
            follow-up period, after which records are deleted. You may request
            access to, correction of, or immediate deletion of your contact
            details at any time by messaging us on WhatsApp or emailing{' '}
            <a
              className="privacy__link"
              href={`mailto:${privacy.contactEmail}`}
            >
              {privacy.contactEmail}
            </a>
            .
          </p>
        </div>

        <div className="privacy__section">
          <h2>7. Contact Us</h2>
          <p>
            For any privacy questions or data deletion requests, please contact:
          </p>
          <p>
            <strong>{site.inviteFrom}</strong>
            <br />
            {venues.home.address}, Madhya Pradesh, India
            <br />
            Email:{' '}
            <a
              className="privacy__link"
              href={`mailto:${privacy.contactEmail}`}
            >
              {privacy.contactEmail}
            </a>
          </p>
        </div>
      </main>

      <p className="privacy__footer">
        &copy; {new Date().getFullYear()} {couple.partner1} &amp;{' '}
        {couple.partner2}
      </p>
    </div>
  )
}
