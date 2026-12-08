import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing access to and use of the Noxira business communication platform, subscriptions, messaging wallet, and third-party channel integrations.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms and Conditions", path: "/terms" },
        ])}
      />
      <header className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" aria-label="Back to Noxira Home">
            <Image
              src="/brand/noxira-logo-light.png"
              alt="Noxira"
              width={140}
              height={30}
              className="h-7 w-auto object-contain"
            />
          </Link>
          <Link href="/" className="text-sm font-semibold text-[#2563EB] hover:underline">
            Back to Home
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-14 space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
            Noxira Terms and Conditions
          </h1>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#64748B]">
            <p>
              <strong className="font-semibold text-[#111827]">Effective Date:</strong>{" "}
              [Insert Effective Date]
            </p>
            <p>
              <strong className="font-semibold text-[#111827]">Last Updated:</strong>{" "}
              [Insert Last Updated Date]
            </p>
          </div>
        </div>

        <article className="rounded-xl bg-white border border-[#E2E8F0] p-6 sm:p-10 space-y-8 text-sm text-[#475569] leading-relaxed">
          {/* 1 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              1. Introduction and Acceptance
            </h2>
            <p>Welcome to Noxira.</p>
            <p>
              These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of the
              Noxira website, application, platform, software, integrations, and related services.
            </p>
            <p>
              Noxira (&quot;Noxira&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
              provides a business communication platform designed to help organizations manage
              customer messaging, conversations, connected channels, broadcasts, team collaboration,
              contacts, automation, and related communication workflows.
            </p>
            <p>
              By accessing the website, creating an account, purchasing a subscription, or using any
              part of the platform, you agree to these Terms.
            </p>
            <p>
              If you are using Noxira on behalf of a company, organization, or other legal entity,
              you represent that you are authorized to bind that entity to these Terms.
            </p>
            <p>If you do not agree with these Terms, do not access or use Noxira.</p>
          </section>

          {/* 2 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">2. Definitions</h2>
            <p>For the purposes of these Terms:</p>
            <dl className="space-y-2">
              <div>
                <dt className="font-semibold text-[#111827] inline">Noxira:</dt>{" "}
                <dd className="inline">
                  The business communication platform and related services operated by [Insert Legal
                  Company Name].
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">Platform:</dt>{" "}
                <dd className="inline">
                  The Noxira website, application, software, dashboard, APIs if provided, and
                  associated services.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">Customer:</dt>{" "}
                <dd className="inline">
                  A business, organization, or individual who creates or purchases a Noxira account.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">Workspace:</dt>{" "}
                <dd className="inline">
                  A separate customer environment used to manage users, channels, conversations,
                  contacts, subscriptions, and settings.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">Account Owner:</dt>{" "}
                <dd className="inline">
                  The person authorized to manage a customer&apos;s Noxira workspace and
                  subscription.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">User:</dt>{" "}
                <dd className="inline">
                  An individual authorized by a customer to access the platform.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">Agent:</dt>{" "}
                <dd className="inline">
                  A user who handles conversations or performs other permitted communication
                  activities.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">Content:</dt>{" "}
                <dd className="inline">
                  Messages, media, contact information, files, campaign materials, and other
                  information uploaded, transmitted, or stored through Noxira.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">Connected Channel:</dt>{" "}
                <dd className="inline">
                  A third-party messaging account or communication channel connected to Noxira.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">Subscription:</dt>{" "}
                <dd className="inline">
                  A paid or trial-based plan that grants access to specified platform functionality.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111827] inline">Third-Party Provider:</dt>{" "}
                <dd className="inline">
                  An external company or platform that provides messaging, payment, hosting,
                  infrastructure, or other integrated services.
                </dd>
              </div>
            </dl>
          </section>

          {/* 3 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">3. Eligibility and Business Use</h2>
            <p>Noxira is primarily intended for business and organizational communication.</p>
            <p>To use the platform, you must:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Have legal capacity to enter into an agreement.</li>
              <li>Provide accurate registration information.</li>
              <li>Be authorized to represent your business where applicable.</li>
              <li>Use the platform for lawful purposes.</li>
              <li>Comply with these Terms and applicable laws.</li>
              <li>Maintain control over your account and authorized users.</li>
            </ul>
            <p>
              You must not use Noxira where doing so would violate applicable law or third-party
              platform requirements.
            </p>
          </section>

          {/* 4 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              4. Account Registration and Security
            </h2>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              4.1 Account Information
            </h3>
            <p>
              You agree to provide accurate, complete, and current information during registration
              and account management. You must update information when it changes.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              4.2 Account Credentials
            </h3>
            <p>You are responsible for:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Protecting your login credentials.</li>
              <li>Maintaining the security of your account.</li>
              <li>Restricting unauthorized access.</li>
              <li>Managing your team&apos;s permissions.</li>
              <li>Reporting suspected account compromise.</li>
            </ul>
            <p>
              You must not share individual login credentials in a way that compromises account
              security.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">4.3 Authorized Users</h3>
            <p>
              Workspace owners may invite users and assign roles, subject to the subscription plan
              and platform permissions.
            </p>
            <p>The Account Owner is responsible for:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Authorizing workspace users.</li>
              <li>Assigning appropriate permissions.</li>
              <li>Removing access when users leave the organization.</li>
              <li>Reviewing connected channel permissions.</li>
              <li>Monitoring workspace activity.</li>
            </ul>
            <p>
              Actions performed by authorized users within a workspace may be treated as actions of
              the customer.
            </p>
          </section>

          {/* 5 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">5. Description of Services</h2>
            <p>
              Noxira provides access to available business communication functionality, which may
              include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Unified Inbox.</li>
              <li>Connected messaging channels.</li>
              <li>WhatsApp Business integrations.</li>
              <li>Instagram messaging integrations.</li>
              <li>Facebook Messenger integrations.</li>
              <li>Telegram integrations.</li>
              <li>Website Live Chat.</li>
              <li>Contact management.</li>
              <li>Team management.</li>
              <li>Conversation assignment.</li>
              <li>Broadcasts and campaigns.</li>
              <li>Messaging workflows and automation.</li>
              <li>Reports and analytics.</li>
              <li>Subscription and usage management.</li>
              <li>Other features introduced from time to time.</li>
            </ul>
            <p>
              The availability of features depends on the customer&apos;s subscription, account
              configuration, connected channels, geographic availability, third-party provider
              capabilities, and other applicable restrictions.
            </p>
            <p>
              We may introduce, improve, modify, or discontinue features as reasonably necessary,
              subject to applicable law and contractual commitments.
            </p>
          </section>

          {/* 6 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              6. Third-Party Channel Integrations
            </h2>
            <p>
              Noxira may allow customers to connect third-party communication platforms. Examples
              include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>WhatsApp Business.</li>
              <li>Instagram.</li>
              <li>Facebook Messenger.</li>
              <li>Telegram.</li>
              <li>Other supported messaging services.</li>
            </ul>
            <p>
              These integrations may require the customer to authorize access, provide credentials,
              configure webhooks, or complete verification with the relevant provider.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              6.1 Customer Authorization
            </h3>
            <p>
              You confirm that you have the necessary rights and authority to connect each account.
              You must not connect accounts belonging to another person or organization without
              authorization.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">6.2 Third-Party Terms</h3>
            <p>
              Your use of connected services remains subject to the applicable third-party terms,
              policies, developer requirements, messaging rules, and technical limitations. You are
              responsible for complying with those requirements.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">6.3 Provider Changes</h3>
            <p>
              Third-party providers may change their APIs, permissions, pricing, availability,
              messaging rules, or integration requirements. Such changes may affect Noxira&apos;s
              ability to provide particular features. Noxira is not responsible for changes made
              independently by third-party providers.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              6.4 Connection Revocation
            </h3>
            <p>
              If a connected account is disconnected, restricted, suspended, or loses required
              permissions, related functionality may stop working. You are responsible for
              maintaining valid authorizations and reconnecting accounts where required.
            </p>
          </section>

          {/* 7 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              7. Customer Responsibilities for Messaging
            </h2>
            <p>
              Customers are solely responsible for the messages, campaigns, content, and
              communications they initiate or authorize through Noxira. You agree that you will:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Communicate only with recipients you are legally permitted to contact.</li>
              <li>Obtain required consent or other lawful authorization.</li>
              <li>Respect opt-out and unsubscribe requests.</li>
              <li>Follow applicable marketing and telecommunications regulations.</li>
              <li>Follow the policies of connected messaging providers.</li>
              <li>Use accurate sender identities.</li>
              <li>Avoid misleading or deceptive messages.</li>
              <li>Avoid unauthorized contact lists.</li>
              <li>Maintain appropriate records of permissions and consent where required.</li>
            </ul>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              7.1 Prohibited Messaging
            </h3>
            <p>You must not use Noxira to send or distribute:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Spam.</li>
              <li>Phishing messages.</li>
              <li>Fraudulent communications.</li>
              <li>Malware or malicious links.</li>
              <li>Threats or harassment.</li>
              <li>Impersonation messages.</li>
              <li>Illegal promotional content.</li>
              <li>Unauthorized bulk messages.</li>
              <li>Content that violates applicable laws.</li>
              <li>Content prohibited by connected channel providers.</li>
            </ul>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              7.2 WhatsApp and Other Channel Policies
            </h3>
            <p>
              Customers using WhatsApp, Instagram, Facebook Messenger, Telegram, or other connected
              channels must comply with the relevant provider&apos;s policies and technical
              requirements. These may include requirements concerning:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Business verification.</li>
              <li>Templates.</li>
              <li>Customer consent.</li>
              <li>Messaging windows.</li>
              <li>Content restrictions.</li>
              <li>Rate limits.</li>
              <li>Account quality.</li>
              <li>Opt-out mechanisms.</li>
            </ul>
            <p>
              Noxira does not guarantee that a third-party provider will approve every account,
              template, message, campaign, or integration.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">7.3 Sender Identity</h3>
            <p>
              You must not use sender identities, business names, phone numbers, or account
              credentials that you do not own or have authorization to use. You must not impersonate
              another business, person, or organization.
            </p>
          </section>

          {/* 8 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">8. Broadcasts and Campaigns</h2>
            <p>
              Where broadcast and campaign functionality is available, customers are responsible for:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Selecting lawful recipient lists.</li>
              <li>Verifying recipient permissions.</li>
              <li>Reviewing campaign content.</li>
              <li>Selecting supported channels.</li>
              <li>Respecting provider restrictions.</li>
              <li>Monitoring campaign status.</li>
              <li>Handling customer responses and opt-outs.</li>
            </ul>
            <p>
              Noxira does not guarantee that every campaign message will be delivered, read, or acted
              upon. Delivery may be affected by recipient availability, channel restrictions,
              provider policies, network conditions, rate limits, account quality, and other
              external factors. Campaign execution may be subject to plan limits, usage
              restrictions, and additional charges.
            </p>
          </section>

          {/* 9 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              9. Content Ownership and License
            </h2>
            <h3 className="text-base font-semibold text-[#111827] pt-1">9.1 Customer Content</h3>
            <p>
              You retain ownership of content and materials that you submit to Noxira, subject to
              any rights belonging to third parties. You grant Noxira a limited, non-exclusive,
              worldwide license to host, store, process, transmit, display, and otherwise use that
              content only as reasonably necessary to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Provide the services.</li>
              <li>Process authorized communications.</li>
              <li>Maintain the platform.</li>
              <li>Provide customer support.</li>
              <li>Protect the platform.</li>
              <li>Comply with applicable legal requirements.</li>
            </ul>
            <p>
              This license ends when the relevant content is deleted or the services terminate,
              subject to lawful retention, backup cycles, and contractual requirements.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              9.2 Customer Responsibility
            </h3>
            <p>
              You represent that you have the rights and permissions necessary to upload, store,
              transmit, and use your content through Noxira. You remain responsible for the
              accuracy, legality, and appropriateness of your content.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              9.3 Noxira Intellectual Property
            </h3>
            <p>
              Noxira and its licensors retain all rights in the platform, software, design,
              branding, documentation, trademarks, and related intellectual property. Except for the
              limited right to use the platform under these Terms, no ownership rights are
              transferred to you. You must not:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Copy or reproduce substantial parts of the platform without authorization.</li>
              <li>Reverse engineer or decompile the software except where legally permitted.</li>
              <li>Remove proprietary notices.</li>
              <li>Resell or sublicense the platform without permission.</li>
              <li>Use Noxira branding without authorization.</li>
              <li>Attempt to access source code or restricted systems.</li>
            </ul>
          </section>

          {/* 10 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">10. Subscriptions and Plans</h2>
            <p>
              Access to certain features requires an active subscription. Noxira may offer
              different plans with different:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Pricing.</li>
              <li>User limits.</li>
              <li>Team member limits.</li>
              <li>Connected channel limits.</li>
              <li>Usage limits.</li>
              <li>Storage limits.</li>
              <li>Broadcast limits.</li>
              <li>Automation limits.</li>
              <li>Reporting capabilities.</li>
              <li>Feature entitlements.</li>
            </ul>
            <p>The applicable plan details will be displayed during purchase or within the account.</p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">10.1 Plan Limits</h3>
            <p>
              Your usage is subject to the limits and entitlements of your selected subscription.
              Noxira may restrict features when plan limits are reached, subject to the applicable
              plan and service rules.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">10.2 Plan Changes</h3>
            <p>
              Where supported, customers may upgrade or downgrade their subscriptions. Changes may
              affect pricing, limits, features, billing periods, and available functionality. The
              applicable charges and effective dates should be displayed before a paid plan change
              is confirmed.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              10.3 Trials and Promotional Plans
            </h3>
            <p>
              Trial periods and promotional plans may be subject to specific eligibility, duration,
              and usage restrictions. Unless otherwise stated, promotional access does not guarantee
              continued free access.
            </p>
          </section>

          {/* 11 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              11. Payments, Invoices, Taxes and Refunds
            </h2>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              11.1 Payment Obligations
            </h3>
            <p>
              You agree to pay the applicable subscription fees, add-on fees, usage charges, and
              other charges displayed during purchase. All payments must be made through the payment
              methods supported by Noxira.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              11.2 Payment Processing
            </h3>
            <p>
              Payments may be processed through third-party payment gateways. Your payment may also
              be subject to the payment provider&apos;s terms and privacy policy.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">11.3 Taxes</h3>
            <p>
              Prices may be subject to applicable taxes, including Goods and Services Tax (GST)
              where relevant. The applicable tax treatment, rate, taxable amount, and final payable
              amount will be determined according to the applicable law and transaction details. You
              are responsible for providing accurate billing information and tax identification
              details where required.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">11.4 Invoices</h3>
            <p>
              Noxira may issue invoices or payment records for eligible transactions. You should
              review invoices and notify us of any apparent billing discrepancies within a
              reasonable time.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">11.5 Failed Payments</h3>
            <p>
              If a payment fails, is reversed, or remains unpaid, access to paid features may be
              restricted or suspended after applicable notices and grace periods, where provided.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">11.6 Refunds</h3>
            <p>
              Refund eligibility will depend on the type of purchase, applicable law, the displayed
              refund policy, and the circumstances of the transaction. Unless required by law or
              expressly stated otherwise, subscription fees for an already-started billing period
              may be non-refundable. This does not exclude any mandatory statutory rights. Approved
              refunds may be processed through the original payment method or another permitted
              method.
            </p>
          </section>

          {/* 12 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              12. Messaging Wallet and Usage Charges
            </h2>
            <p>Where Noxira provides a messaging wallet or prepaid usage balance:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Wallet balances are recorded in the customer&apos;s account.</li>
              <li>Charges may be deducted for eligible usage.</li>
              <li>Applicable rates and charges should be displayed or made available.</li>
              <li>Transaction records may be maintained.</li>
              <li>Failed or reversed transactions may require reconciliation.</li>
              <li>Promotional credits may have separate expiry and usage conditions.</li>
            </ul>
            <p>
              A wallet balance is a platform usage balance and should not be treated as a bank
              deposit or general-purpose payment account. Wallet funds must not be used for
              unlawful transactions or activities. Any refund, transfer, expiry, or adjustment of
              wallet balances will be governed by the applicable wallet policy and mandatory law.
            </p>
          </section>

          {/* 13 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              13. Service Availability and Maintenance
            </h2>
            <p>
              We aim to provide a reliable service, but uninterrupted availability cannot be
              guaranteed. Service availability may be affected by:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Scheduled maintenance.</li>
              <li>Emergency maintenance.</li>
              <li>Network outages.</li>
              <li>Cloud infrastructure issues.</li>
              <li>Third-party messaging provider interruptions.</li>
              <li>Payment gateway failures.</li>
              <li>Security incidents.</li>
              <li>Events outside our reasonable control.</li>
            </ul>
            <p>
              We may temporarily suspend parts of the platform for maintenance, security, or
              operational reasons. Where reasonably practical, we will provide advance notice of
              planned material interruptions.
            </p>
          </section>

          {/* 14 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              14. Data Protection and Privacy
            </h2>
            <p>
              Your use of Noxira is also governed by our{" "}
              <Link href="/privacy" className="text-[#2563EB] hover:underline font-medium">
                Privacy Policy
              </Link>
              . The Privacy Policy explains how we process personal information. You acknowledge that:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>You are responsible for personal information you upload or manage.</li>
              <li>You must provide appropriate notices to your contacts.</li>
              <li>You must obtain required consent or other lawful authorization.</li>
              <li>You must respect privacy rights and communication preferences.</li>
              <li>You must comply with applicable data protection laws.</li>
            </ul>
            <p>
              Where Noxira processes personal information on your behalf, additional data processing
              terms may apply.
            </p>
          </section>

          {/* 15 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              15. Data Processing Agreement
            </h2>
            <p>
              Business customers that use Noxira to process personal information on their behalf
              may require a separate Data Processing Agreement (DPA). The DPA may address:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Processing instructions.</li>
              <li>Processing purposes.</li>
              <li>Data categories.</li>
              <li>Security measures.</li>
              <li>Sub-processors.</li>
              <li>International transfers.</li>
              <li>Data subject requests.</li>
              <li>Personal data breaches.</li>
              <li>Retention and deletion.</li>
              <li>Audit and compliance obligations.</li>
            </ul>
            <p>Where applicable, the DPA will supplement these Terms.</p>
          </section>

          {/* 16 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">16. Acceptable Use</h2>
            <p>You must not:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Use Noxira for illegal activities.</li>
              <li>Send spam or unauthorized bulk messages.</li>
              <li>Distribute malware.</li>
              <li>Attempt unauthorized access.</li>
              <li>Interfere with platform security.</li>
              <li>Circumvent subscription or usage restrictions.</li>
              <li>Abuse messaging provider integrations.</li>
              <li>Upload unlawful or infringing content.</li>
              <li>Harass or threaten individuals.</li>
              <li>Impersonate another person or organization.</li>
              <li>Use the platform to distribute fraudulent content.</li>
              <li>Attempt to disrupt the platform or other customers.</li>
              <li>Access another customer&apos;s workspace without authorization.</li>
              <li>Reverse engineer or exploit the platform.</li>
              <li>Use automated methods to overload the service.</li>
              <li>Resell platform access without permission.</li>
            </ul>
            <p>We may investigate suspected violations and take appropriate action.</p>
          </section>

          {/* 17 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              17. Account Suspension and Termination
            </h2>
            <p>We may suspend or restrict an account where reasonably necessary because of:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Violation of these Terms.</li>
              <li>Illegal or abusive messaging.</li>
              <li>Fraudulent activity.</li>
              <li>Unauthorized access.</li>
              <li>Security risks.</li>
              <li>Non-payment.</li>
              <li>Third-party provider restrictions.</li>
              <li>Abuse of platform resources.</li>
              <li>Legal or regulatory requirements.</li>
            </ul>
            <p>
              Where appropriate, we may provide notice and an opportunity to address the issue.
              Serious security, legal, or abuse risks may require immediate action. Customers may
              request account termination through the available account settings or by contacting
              support.
            </p>
            <h3 className="text-base font-semibold text-[#111827] pt-1">
              17.1 Consequences of Termination
            </h3>
            <p>After termination:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Access to the workspace may be disabled.</li>
              <li>Connected channel functionality may stop.</li>
              <li>Active subscriptions may be handled under the applicable billing terms.</li>
              <li>
                Data retention and deletion will be governed by the Privacy Policy and applicable
                agreements.
              </li>
              <li>Outstanding financial obligations may remain payable.</li>
              <li>Certain records may be retained where legally required.</li>
            </ul>
            <p>
              Termination does not automatically erase every backup, invoice, transaction, or audit
              record.
            </p>
          </section>

          {/* 18 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">18. Third-Party Services</h2>
            <p>
              Noxira may depend on third-party services for messaging, infrastructure, payments,
              storage, analytics, or other functionality. Those services are provided under their
              own terms.
            </p>
            <p>
              Noxira does not control independent third-party services and is not responsible for
              their separate policies, availability, or decisions, except to the extent
              responsibility cannot legally be excluded. Customers are responsible for reviewing
              relevant third-party requirements before connecting accounts.
            </p>
          </section>

          {/* 19 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">19. Warranties and Disclaimers</h2>
            <p>
              To the extent permitted by law, Noxira is provided on an &quot;as available&quot;
              basis. We do not guarantee:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Uninterrupted availability.</li>
              <li>Error-free operation.</li>
              <li>Delivery of every message.</li>
              <li>Approval of every third-party integration.</li>
              <li>Continuous availability of external APIs.</li>
              <li>That every campaign will reach its intended recipients.</li>
              <li>Specific business, sales, marketing, or customer engagement results.</li>
            </ul>
            <p>
              We will use reasonable efforts to operate and maintain the platform. Nothing in these
              Terms excludes warranties or rights that cannot lawfully be excluded.
            </p>
          </section>

          {/* 20 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">20. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, Noxira will not be liable for
              indirect, incidental, special, punitive, or consequential losses, including loss of
              profits, business opportunities, reputation, or anticipated savings.
            </p>
            <p>
              To the extent permitted by law, Noxira&apos;s aggregate liability arising from the
              services and these Terms will not exceed the fees paid by the customer to Noxira for
              the relevant services during the twelve months immediately preceding the event giving
              rise to the claim.
            </p>
            <p>
              This limitation will not apply to liability that cannot legally be limited or excluded
              under applicable law. Nothing in this section removes any mandatory statutory rights.
            </p>
          </section>

          {/* 21 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">21. Indemnification</h2>
            <p>
              To the extent permitted by law, you agree to indemnify and hold harmless Noxira, its
              officers, employees, and service providers from third-party claims, losses,
              liabilities, and reasonable costs arising from:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Your unlawful use of the platform.</li>
              <li>Your violation of these Terms.</li>
              <li>Your violation of third-party messaging policies.</li>
              <li>Your unauthorized use of contact information.</li>
              <li>Your infringement of third-party rights.</li>
              <li>Your content or communications.</li>
              <li>Your failure to obtain required permissions or consents.</li>
            </ul>
            <p>
              This obligation will not apply to the extent a claim is caused by Noxira&apos;s own
              unlawful conduct or other liability that cannot legally be excluded.
            </p>
          </section>

          {/* 22 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              22. Changes to the Platform and Terms
            </h2>
            <p>
              We may update the platform, features, and these Terms from time to time. Changes may
              be necessary due to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Product improvements.</li>
              <li>New integrations.</li>
              <li>Security requirements.</li>
              <li>Legal or regulatory changes.</li>
              <li>Operational requirements.</li>
              <li>Changes in third-party provider policies.</li>
            </ul>
            <p>
              We will update the &quot;Last Updated&quot; date when these Terms change. Where a
              material change requires notice or consent, we will follow the applicable legal
              requirements. Continued use after updated Terms take effect constitutes acceptance
              where legally permitted.
            </p>
          </section>

          {/* 23 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">23. Force Majeure</h2>
            <p>
              Noxira will not be responsible for a delay or failure caused by events beyond its
              reasonable control. These events may include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Natural disasters.</li>
              <li>Government actions.</li>
              <li>Internet or telecommunications failures.</li>
              <li>Cloud infrastructure outages.</li>
              <li>War or civil disturbance.</li>
              <li>Epidemics or public emergencies.</li>
              <li>Cyberattacks.</li>
              <li>Third-party provider failures.</li>
              <li>Other events beyond reasonable control.</li>
            </ul>
            <p>We will take reasonable steps to reduce the effects of such events.</p>
          </section>

          {/* 24 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">
              24. Governing Law and Dispute Resolution
            </h2>
            <p>
              These Terms will be governed by the laws of India, subject to mandatory legal
              protections that may apply in other jurisdictions.
            </p>
            <p>
              The parties will first attempt to resolve disputes through good-faith discussions. If
              a dispute cannot be resolved through discussion, it will be submitted to the courts of
              [Insert City and State], India, subject to applicable law and mandatory jurisdiction
              rules.
            </p>
            <p>
              Nothing in this section prevents a party from seeking urgent legal relief where
              appropriate.
            </p>
          </section>

          {/* 25 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">25. Severability</h2>
            <p>
              If any provision of these Terms is found invalid or unenforceable, the remaining
              provisions will continue to apply to the extent permitted by law. The invalid
              provision will be interpreted or modified to the minimum extent necessary to make it
              enforceable where legally permitted.
            </p>
          </section>

          {/* 26 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">26. Waiver</h2>
            <p>
              Failure to enforce a provision of these Terms does not constitute a waiver of the
              right to enforce it later.
            </p>
          </section>

          {/* 27 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">27. Assignment</h2>
            <p>
              You may not transfer your rights or obligations under these Terms without our prior
              written consent, except where permitted by law.
            </p>
            <p>
              Noxira may assign or transfer its rights and obligations as part of a merger,
              restructuring, acquisition, or business transfer, subject to applicable law.
            </p>
          </section>

          {/* 28 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">28. Entire Agreement</h2>
            <p>
              These Terms, together with the Privacy Policy, applicable subscription details, and
              any additional agreements such as a Data Processing Agreement, form the agreement
              governing your use of Noxira.
            </p>
            <p>
              If a separate written agreement conflicts with these Terms, the separate agreement will
              control to the extent of the conflict where expressly agreed.
            </p>
          </section>

          {/* 29 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#111827]">29. Contact Information</h2>
            <p>For questions concerning these Terms, contact:</p>
            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1 text-[#111827]">
              <p className="font-bold">Noxira Legal Team</p>
              <p>Legal Entity: [Insert Registered Legal Company Name]</p>
              <p>
                Website:{" "}
                <a
                  href="https://noxira.in"
                  className="text-[#2563EB] hover:underline"
                  rel="noopener noreferrer"
                >
                  https://noxira.in
                </a>
              </p>
              <p>Email: [Insert Legal or Support Email]</p>
              <p>Registered Address: [Insert Registered Business Address]</p>
            </div>
          </section>

          <div className="pt-6 border-t border-[#E2E8F0]">
            <p className="font-semibold text-[#111827]">
              By creating an account, purchasing a subscription, or using Noxira, you confirm that
              you have read and agree to these Terms and Conditions.
            </p>
          </div>
        </article>
      </main>
    </div>
  );
}
