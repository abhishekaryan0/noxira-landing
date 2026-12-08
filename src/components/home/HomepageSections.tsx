import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Inbox,
  Radio,
  Users,
  UserSquare2,
  Send,
  Zap,
  MessageSquare,
  BarChart2,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Lock,
  KeyRound,
  Layers,
  UserCheck,
  Settings2,
} from "lucide-react";

/* ============================================================================
 * SECTION 3 — BUSINESS COMMUNICATION CHALLENGES
 * ============================================================================ */
const CHALLENGES = [
  {
    problem: "Multiple messaging applications",
    detail: "Teams switch across separate phone apps, browser tabs, and social dashboards all day.",
    solution: "Unify WhatsApp, Instagram, Messenger, Telegram, and Website Chat inside one workspace.",
  },
  {
    problem: "Conversations spread across different accounts",
    detail: "Multiple brand pages, numbers, and bots operate in silos with no shared context.",
    solution: "Connect multiple accounts per platform while preserving each account's identity.",
  },
  {
    problem: "Missed customer messages",
    detail: "Unassigned threads slip through the cracks during busy hours or shift handoffs.",
    solution: "Track Open, Unread, and Resolved states cleanly in a shared team queue.",
  },
  {
    problem: "Difficulty assigning conversations to employees",
    detail: "Staff reply to the same customer twice or wait on manual forwarding.",
    solution: "Route incoming conversations automatically via Manual, Round Robin, or Balanced rules.",
  },
  {
    problem: "Limited visibility into team activity",
    detail: "Managers cannot see who is handling which thread or where queues are backing up.",
    solution: "Inspect channel distribution, workload balance, and status trends in Reports & Analytics.",
  },
  {
    problem: "Time-consuming campaign management",
    detail: "Exporting contact lists and tracking broadcast replies manually slows outreach.",
    solution: "Segment opted-in contact groups, schedule broadcasts, and manage replies in one place.",
  },
];

export function ChallengesSection() {
  return (
    <section
      id="challenges"
      className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Why Teams Switch to Noxira
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Customer Communication Shouldn&apos;t Be Fragmented.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Replace disconnected messaging tools and manual handoffs with structured, team-wide
            communication workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHALLENGES.map((item) => (
            <div
              key={item.problem}
              className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                    {item.problem}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
              <div className="pt-2.5 border-t border-[#E2E8F0] dark:border-slate-800 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <p className="text-xs text-[#111827] dark:text-slate-200 leading-relaxed">
                  {item.solution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 4 — CORE PLATFORM FEATURES
 * ============================================================================ */
const CORE_FEATURES = [
  {
    icon: Inbox,
    title: "Unified Inbox",
    href: "/product/unified-inbox",
    description:
      "Manage customer conversations from connected messaging channels in one centralized workspace.",
  },
  {
    icon: Radio,
    title: "Social Channel Management",
    href: "/product/social-messaging",
    description:
      "Connect and organize business messaging accounts with controlled workspace and team access.",
  },
  {
    icon: Users,
    title: "Team Management",
    href: "/product/team-management",
    description:
      "Manage users, roles, permissions, conversation assignments, and team collaboration.",
  },
  {
    icon: UserSquare2,
    title: "Contacts & CRM",
    href: "/product/contacts",
    description:
      "Organize customer records, contact information, tags, and conversation context.",
  },
  {
    icon: Send,
    title: "Broadcasts & Campaigns",
    href: "/product/broadcasts",
    description:
      "Create and manage supported business messaging campaigns for authorized audiences.",
  },
  {
    icon: Zap,
    title: "Automation",
    href: "/product/automation",
    description:
      "Organize supported communication workflows and automate repetitive activities.",
  },
  {
    icon: MessageSquare,
    title: "Website Live Chat",
    href: "/product/live-chat",
    description:
      "Allow website visitors to communicate with your business through an integrated chat experience.",
  },
  {
    icon: BarChart2,
    title: "Reports & Analytics",
    href: "/product/analytics",
    description:
      "Understand communication activity, campaign performance, and available team metrics.",
  },
  {
    icon: CreditCard,
    title: "Subscription & Usage Management",
    href: "/pricing",
    description: "Manage plans, available features, usage limits, and account billing.",
  },
];

export function CoreFeaturesSection() {
  return (
    <section
      id="features"
      className="bg-white dark:bg-slate-900 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Core Platform Features
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Everything Your Team Needs to Manage Customer Communication.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Manage conversations, organize customers, collaborate with your team, and run
            communication campaigns from one connected workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <Link
                key={feat.title}
                href={feat.href}
                className="group rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-6 flex flex-col justify-between space-y-4 hover:border-[#2563EB] transition-colors"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 5 — HOW NOXIRA CONNECTS YOUR COMMUNICATION WORKFLOW
 * ============================================================================ */
const WORKFLOW_STAGES = [
  {
    step: "01",
    title: "Connect",
    detail: "Connect your supported business messaging channels.",
    icon: Radio,
  },
  {
    step: "02",
    title: "Organize",
    detail: "Bring conversations and customer information into one workspace.",
    icon: Inbox,
  },
  {
    step: "03",
    title: "Collaborate",
    detail: "Assign conversations to teams and authorized agents.",
    icon: Users,
  },
  {
    step: "04",
    title: "Engage & Measure",
    detail: "Respond to customers, manage campaigns, and review available reports.",
    icon: BarChart2,
  },
];

export function WorkflowDiagramSection() {
  return (
    <section
      id="workflow"
      className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Connected Communication Flow
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            One Connected Workflow. From First Message to Customer Engagement.
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="relative rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-[#2563EB]">
                    {stage.step} — {stage.title}
                  </span>
                  <Icon className="w-5 h-5 text-[#0D9488]" />
                </div>
                <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed pt-1">
                  {stage.detail}
                </p>
                {idx < WORKFLOW_STAGES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 items-center justify-center text-[#2563EB] shadow-sm"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 6 — BUSINESS BROADCASTS AND CAMPAIGN MANAGEMENT
 * ============================================================================ */
export function BroadcastsShowcaseSection() {
  return (
    <section
      id="broadcasts"
      className="bg-white dark:bg-slate-900 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Business Broadcasts &amp; Campaigns
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Reach Your Audience Through Connected Business Messaging.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
            Organize outbound communication with structured campaign creation, audience group
            selection, connected channel selection, campaign scheduling, status tracking, and
            available delivery reports — all inside the same workspace where your team handles
            live replies.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#111827] dark:text-slate-200">
            {[
              "Audience & contact group selection",
              "Connected channel selection",
              "Campaign scheduling & status tracking",
              "Available delivery & reply reports",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
            Campaign functionality is subject to connected provider policies, customer opt-in
            permissions, approved templates where required, and applicable messaging rules.
          </p>
          <div className="pt-1">
            <Link
              href="/product/broadcasts"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              <span>Explore Broadcasts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Clean Campaign Workflow Diagram (no dashboard mockup) */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-6 sm:p-8 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              Campaign Execution Flow
            </div>
            <div className="space-y-3">
              {[
                {
                  step: "1",
                  title: "Select Opted-In Audience",
                  sub: "Target segmented contact groups with consent & DND checks",
                },
                {
                  step: "2",
                  title: "Choose Channel & Compose",
                  sub: "Pick a connected channel and prepare compliant campaign content",
                },
                {
                  step: "3",
                  title: "Schedule & Monitor Status",
                  sub: "Launch immediately or schedule while tracking execution state",
                },
                {
                  step: "4",
                  title: "Route Replies to Unified Inbox",
                  sub: "Convert campaign responses into assigned team conversations",
                },
              ].map((row) => (
                <div
                  key={row.step}
                  className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
                >
                  <span className="w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] text-xs font-bold flex items-center justify-center shrink-0">
                    {row.step}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#111827] dark:text-white">
                      {row.title}
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                      {row.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 7 — TEAM COLLABORATION
 * ============================================================================ */
export function TeamCollaborationHomeSection() {
  return (
    <section
      id="team-collaboration"
      className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Clean Workspace -> Teams -> Conversations Diagram */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
            <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 p-4 text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Business Workspace
              </div>
              <div className="text-sm font-bold text-[#111827] dark:text-white mt-0.5">
                Owner &amp; Manager Governance
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: "Support Team", scope: "Assigned support channels & queues" },
                { name: "Sales Team", scope: "Inbound lead & inquiry channels" },
                { name: "Marketing Team", scope: "Campaigns & contact segments" },
              ].map((team) => (
                <div
                  key={team.name}
                  className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-3.5 space-y-1"
                >
                  <div className="text-xs font-bold text-[#111827] dark:text-white">{team.name}</div>
                  <div className="text-[11px] text-[#64748B] dark:text-slate-400 leading-snug">
                    {team.scope}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-300">
              <span>Routing: Manual • Round Robin • Balanced</span>
              <span className="font-semibold text-[#0D9488]">Private Internal Notes</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Team Collaboration &amp; Permissions
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Give Every Team the Right Conversations.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
            Structure workspace-based access with clear roles for Owners, Managers, and Agents.
            Map connected channels to dedicated teams, assign conversations cleanly, collaborate
            with private internal notes, and keep complete team visibility.
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-[#111827] dark:text-slate-200">
            {[
              "Role-based access & connected channel permissions",
              "Manual, Round Robin, and Balanced Workload conversation assignment",
              "Private internal notes inside conversation threads",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-1">
            <Link
              href="/product/team-management"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              <span>Explore Team Management</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 9 — HOW NOXIRA WORKS (ONBOARDING)
 * ============================================================================ */
const ONBOARDING_STEPS = [
  {
    num: "01",
    title: "Create your business workspace",
    detail: "Set up your organization's isolated workspace and select a fitting plan.",
  },
  {
    num: "02",
    title: "Connect your supported communication channels",
    detail: "Link WhatsApp Business, Instagram, Messenger, Telegram, or Website Live Chat.",
  },
  {
    num: "03",
    title: "Invite your team and configure permissions",
    detail: "Create teams, assign Owner/Manager/Agent roles, and set channel routing rules.",
  },
  {
    num: "04",
    title: "Start managing conversations and campaigns",
    detail: "Resolve customer threads in the Unified Inbox and launch segmented broadcasts.",
  },
];

export function HowNoxiraWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Simple Onboarding
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Get Your Business Communication Organized in Simple Steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ONBOARDING_STEPS.map((s) => (
            <div
              key={s.num}
              className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2.5"
            >
              <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-[#2563EB]">
                STEP {s.num}
              </span>
              <h3 className="text-base font-bold text-[#111827] dark:text-white">{s.title}</h3>
              <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 10 — SECURITY AND WORKSPACE CONTROL
 * ============================================================================ */
const SECURITY_CONTROLS = [
  {
    icon: Layers,
    title: "Workspace-Based Account Separation",
    detail: "Each business operates in its own isolated tenant workspace with scoped data.",
  },
  {
    icon: UserCheck,
    title: "Role-Based Access",
    detail: "Separate Owner, Manager, and Agent responsibilities across billing and inbox actions.",
  },
  {
    icon: ShieldCheck,
    title: "Team Permissions",
    detail: "Restrict agent visibility strictly to authorized teams and mapped channels.",
  },
  {
    icon: Settings2,
    title: "Connected Account Management",
    detail: "Manage channel authorizations, webhook health, and disconnects without sharing passwords.",
  },
  {
    icon: KeyRound,
    title: "Authentication & Session Security",
    detail: "Protected workspace sign-in, session management, and encrypted channel credentials.",
  },
  {
    icon: Lock,
    title: "Account & Subscription Management",
    detail: "Transparent control over plan entitlements, user seats, channel slots, and wallet usage.",
  },
];

export function SecurityControlSection() {
  return (
    <section
      id="security"
      className="bg-white dark:bg-slate-900 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Governance &amp; Control
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Your Business Communication. Organized With Control.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Built with structured multi-tenant separation, role-based access, and controlled
            channel management.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECURITY_CONTROLS.map((ctrl) => {
            const Icon = ctrl.icon;
            return (
              <div
                key={ctrl.title}
                className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-5 space-y-2.5"
              >
                <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-[#0D9488] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-[#111827] dark:text-white">{ctrl.title}</h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {ctrl.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
