import React from "react";

/**
 * Renders the support email link targeting Gmail compose directly.
 */
export function SupportEmailLink({
  email = "support@do365tech.com",
  subject,
  className = "",
}: {
  email?: string;
  subject?: string;
  className?: string;
}) {
  const gmailHref = subject
    ? `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`
    : `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(email)}`;

  return (
    <a
      href={gmailHref}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {email}
    </a>
  );
}
