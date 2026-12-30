import type { Metadata } from "next";
import { LegalPage } from "../legal-page";

export const metadata: Metadata = {
  title: "Terms of Service | AutomatezSI",
  description: "Terms of Service for AutomatezSI CRM by DO365 Technologies Pvt Ltd.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal Terms"
      title="Terms of Service"
      description="Terms governing use of the AutomatezSI CRM multi-tenant WhatsApp Business platform."
      updated="December 29, 2026"
      columns={2}
    >
      <section>
        <p className="legal-eyebrow">01 · Overview</p>
        <h2>Acceptance and Service Description</h2>
        <p>By using AutomatezSI CRM, you agree to these Terms. The service provides multi-tenant WhatsApp Business CRM, shared inbox, automation, broadcast, pipeline, and AI tools.</p>
      </section>
      <section>
        <p className="legal-eyebrow">02 · Accounts</p>
        <h2>Account Responsibilities and Team Roles</h2>
        <p>Workspace owners and administrators manage team members, departments, and connected WhatsApp Business numbers. Each workspace is responsible for all activity performed under its account.</p>
      </section>
      <section>
        <p className="legal-eyebrow">03 · Compliance</p>
        <h2>Meta and WhatsApp Compliance</h2>
        <p>Users must comply with Meta Platform Terms, WhatsApp Business Messaging Policy, and Commerce Policy. Valid customer opt-in is required before broadcasts or template messages, and Meta-approved templates must be used outside the 24-hour customer service window.</p>
        <p>Spam, unsolicited bulk messages, abusive content, and prohibited goods or services are strictly prohibited. Violations may result in immediate suspension or termination.</p>
      </section>
      <section>
        <p className="legal-eyebrow">04 · Security</p>
        <h2>Credentials and Security</h2>
        <p>Users must keep login credentials, OTP codes, API keys, and Meta tokens secure and must not share or misuse them.</p>
      </section>
      <section className="md:col-span-2">
        <p className="legal-eyebrow">05 · Service Terms</p>
        <h2>Availability, Termination, and Liability</h2>
        <p>The service is provided as available and may include maintenance or interruption. We may terminate or suspend accounts for policy violations. Users may terminate and delete their workspace at any time.</p>
        <p>To the maximum extent permitted by law, DO365 Technologies Pvt Ltd is not liable for indirect or consequential losses arising from use of the service.</p>
      </section>
    </LegalPage>
  );
}
