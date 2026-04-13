"use client";

export default function SocialSideLinks() {
  return (
    <ul id="social_side_links" aria-label="Quick contact links">
      <li>
        <a
          href="tel:+919500069794"
          className="calli"
          aria-label="Call"
          title="Call"
        >
          <i className="iconoir-phone" aria-hidden="true"></i>
        </a>
      </li>
      <li>
        <a
          target="_blank"
          href="https://wa.me/+919500069794"
          rel="noopener noreferrer"
          className="whap"
          aria-label="WhatsApp"
          title="WhatsApp"
        >
          <i className="la la-whatsapp" aria-hidden="true"></i>
        </a>
      </li>
    </ul>
  );
}
