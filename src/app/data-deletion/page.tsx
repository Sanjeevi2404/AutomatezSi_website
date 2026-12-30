import type { Metadata } from "next";
import { SupportEmailLink } from "@/components/SupportEmailLink";
import { LegalPage } from "../legal-page";

export const metadata: Metadata = {
  title: "User Data Deletion | AutomatezSI",
  description: "Instructions to permanently delete an AutomatezSI CRM account and workspace data.",
};

export default function DataDeletionPage() {
  return (
    <LegalPage
      eyebrow="Your Data"
      title="User Data Deletion Instructions"
      description="Permanently delete your AutomatezSI CRM account and associated workspace data."
      updated="December 29, 2026"
      columns={3}
    >
      <section>
        <p className="legal-eyebrow">Option 1</p>
        <h2>Instant Self-Service Deletion</h2>
        <ol>
          <li>Open <a href="https://crm.automatez.si/login" target="_blank" rel="noopener noreferrer">AutomatezSI CRM</a> as the Workspace Owner.</li>
          <li>Go to <strong>Settings → Login &amp; security</strong>.</li>
          <li>Scroll to <strong>Delete account</strong> and click <strong>Delete account</strong>.</li>
          <li>Verify your current password and enter the 6-digit email verification code sent to your registered email.</li>
          <li>Confirm permanent deletion.</li>
        </ol>
      </section>
      <section>
        <p className="legal-eyebrow">Data Scope</p>
        <h2>What Gets Permanently Deleted</h2>
        <p>Your workspace account, user profile, login sessions, and, for Owner deletion, all workspace team member logins and profiles. Connected WhatsApp channels, encrypted tokens, webhook configurations, templates, broadcasts, flows, automations, AI configurations, knowledge base, contacts, conversations, messages, tags, and deals are permanently deleted.</p>
      </section>
      <section>
        <p className="legal-eyebrow">Option 2</p>
        <h2>Request Deletion by Email</h2>
        <p>You may remove app access in <strong>Facebook Settings → Security and login → Business Integrations</strong>, then email <SupportEmailLink subject="Data Deletion Request – AutomatezSI CRM" /> from your registered email address with the subject <strong>“Data Deletion Request – AutomatezSI CRM”</strong>.</p>
        <p>All deletion requests sent by email are verified and permanently completed within 7 business days, with confirmation sent by email.</p>
      </section>
    </LegalPage>
  );
}
