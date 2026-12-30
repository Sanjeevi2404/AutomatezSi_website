import type { Metadata } from "next";
import { SupportEmailLink } from "@/components/SupportEmailLink";
import { LegalPage } from "../legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | AutomatezSI",
  description: "Privacy policy for AutomatezSI CRM by DO365 Technologies Pvt Ltd.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title="Privacy Policy"
      description="How DO365 Technologies Pvt Ltd collects, uses, protects, and deletes information on AutomatezSI CRM."
      updated="December 29, 2026"
      columns={2}
    >
      <section>
        <p className="legal-eyebrow">01 · Collection</p>
        <h2>Information We Collect</h2>
        <ul>
          <li>Account registration information including name, email address, hashed password, role, workspace, and department settings.</li>
          <li>WhatsApp Business Platform and Meta Cloud API connection data, including WABA ID, Phone Number ID, business display number, and encrypted API access tokens.</li>
          <li>CRM and messaging data processed for your workspace, including customer names, phone numbers, WhatsApp Business-Scoped User IDs, inbound and outbound messages, media attachments, templates, tags, deals, and appointment records.</li>
          <li>Technical and security logs, including IP and session metadata used for active session management and audit logs.</li>
        </ul>
      </section>
      <section>
        <p className="legal-eyebrow">02 · Usage</p>
        <h2>How We Use Information</h2>
        <p>AutomatezSI CRM is operated by <strong>DO365 Technologies Pvt Ltd</strong>. We use information solely to provide the CRM Inbox, automated Flows, Automations, Broadcasts, and AI reply features requested by your workspace, authenticate users, prevent abuse, and deliver OTP security emails.</p>
        <p>We never sell customer data, WhatsApp messages, or Meta user data to third parties, and we never use WhatsApp message data for advertising.</p>
      </section>
      <section>
        <p className="legal-eyebrow">03 · Platform Data</p>
        <h2>Meta and WhatsApp Platform Data</h2>
        <p>Data obtained through Meta APIs, including WhatsApp Cloud API and Facebook Login for Business, is isolated per tenant workspace and used strictly to operate workspace messaging and CRM workflows in accordance with Meta Platform Terms and WhatsApp Business Terms.</p>
        <p>Access tokens are encrypted at rest with AES-256-GCM and are never exposed to client browsers.</p>
      </section>
      <section>
        <p className="legal-eyebrow">04 · AI Processing</p>
        <h2>AI Processing Disclosure</h2>
        <p>Workspaces may optionally configure their own AI provider API keys. When enabled by a workspace, AI drafting and auto-reply features process conversation context and workspace knowledge base documents solely on behalf of that workspace.</p>
        <p>WhatsApp and Meta customer data is never used to train public or third-party AI models.</p>
      </section>
      <section>
        <p className="legal-eyebrow">05 · Retention</p>
        <h2>Data Retention and Deletion</h2>
        <p>Workspace data is retained while the account is active and permanently deleted upon account deletion. See <a href="/data-deletion">User Data Deletion Instructions</a>.</p>
      </section>
      <section>
        <p className="legal-eyebrow">06 · User Rights</p>
        <h2>User Rights and Contact</h2>
        <p>You may request access, export, update, or deletion of your data by contacting <strong>DO365 Technologies Pvt Ltd</strong> at <SupportEmailLink />.</p>
      </section>
    </LegalPage>
  );
}
