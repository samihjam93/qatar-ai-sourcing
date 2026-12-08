"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";
import styles from "./app-shell.module.css";

type Role = "buyer" | "supplier" | "administrator";
type IconName =
  | "overview"
  | "request"
  | "specifications"
  | "catalogue"
  | "matches"
  | "saved"
  | "rfq"
  | "quotation"
  | "subscription"
  | "company"
  | "conduct"
  | "documents"
  | "status"
  | "applications"
  | "history"
  | "records"
  | "arrow";

type NavigationItem = { id: string; label: string; icon: IconName };
type NavigationGroup = { label: string; items: NavigationItem[] };
type Metric = {
  label: string;
  value: string;
  icon: IconName;
  accent: "blue" | "teal" | "amber" | "violet";
};
type Shortcut = {
  id: string;
  title: string;
  description: string;
  icon: IconName;
};

const roleLabels: Record<Role, string> = {
  buyer: "Buyer",
  supplier: "Supplier",
  administrator: "Administrator",
};

const roleInitials: Record<Role, string> = {
  buyer: "BY",
  supplier: "SU",
  administrator: "AD",
};

const navigation: Record<Role, NavigationGroup[]> = {
  buyer: [
    { label: "Workspace", items: [{ id: "overview", label: "Overview", icon: "overview" }] },
    {
      label: "Source",
      items: [
        { id: "new-request", label: "New request", icon: "request" },
        { id: "specifications", label: "Specifications", icon: "specifications" },
        { id: "supplier-catalogue", label: "Supplier catalogue", icon: "catalogue" },
        { id: "matching-results", label: "Matching results", icon: "matches" },
        { id: "saved-suppliers", label: "Saved suppliers", icon: "saved" },
      ],
    },
    {
      label: "Commercial",
      items: [
        { id: "rfqs", label: "RFQs", icon: "rfq" },
        { id: "quotations", label: "Quotations", icon: "quotation" },
        { id: "subscription", label: "Subscription plan", icon: "subscription" },
      ],
    },
  ],
  supplier: [
    { label: "Workspace", items: [{ id: "overview", label: "Overview", icon: "overview" }] },
    {
      label: "Company",
      items: [
        { id: "company-profile", label: "Company profile", icon: "company" },
        { id: "vendor-information", label: "Vendor Information Sheet", icon: "specifications" },
        { id: "code-of-conduct", label: "Code of Conduct", icon: "conduct" },
        { id: "supplier-declaration", label: "Supplier Declaration", icon: "documents" },
        { id: "document-checklist", label: "Document checklist", icon: "documents" },
        { id: "application-status", label: "Application status", icon: "status" },
      ],
    },
    {
      label: "Marketplace",
      items: [
        { id: "my-catalogue", label: "My catalogue", icon: "catalogue" },
        { id: "supplier-rfqs", label: "RFQs", icon: "rfq" },
        { id: "supplier-quotations", label: "Quotations", icon: "quotation" },
      ],
    },
    {
      label: "Account",
      items: [{ id: "supplier-subscription", label: "Subscription plan", icon: "subscription" }],
    },
  ],
  administrator: [
    { label: "Platform", items: [{ id: "overview", label: "Overview", icon: "overview" }] },
    {
      label: "Administration",
      items: [
        { id: "supplier-applications", label: "Supplier applications", icon: "applications" },
        { id: "review-history", label: "Review history", icon: "history" },
        { id: "admin-catalogue", label: "Catalogue", icon: "catalogue" },
        { id: "marketplace-records", label: "Marketplace records", icon: "records" },
      ],
    },
  ],
};

const dashboards: Record<
  Role,
  {
    eyebrow: string;
    title: string;
    description: string;
    metrics: Metric[];
    shortcuts: Shortcut[];
  }
> = {
  buyer: {
    eyebrow: "BUYER WORKSPACE",
    title: "Your sourcing, at a glance.",
    description: "A clear overview for turning business needs into confident sourcing decisions.",
    metrics: [
      { label: "Requests", value: "03", icon: "request", accent: "blue" },
      { label: "Saved matches", value: "12", icon: "matches", accent: "teal" },
      { label: "Open RFQs", value: "02", icon: "rfq", accent: "amber" },
      { label: "Quotations", value: "04", icon: "quotation", accent: "violet" },
    ],
    shortcuts: [
      { id: "supplier-catalogue", title: "Supplier catalogue", description: "Explore the catalogue workspace.", icon: "catalogue" },
      { id: "matching-results", title: "Matching results", description: "Preview the matching workspace.", icon: "matches" },
      { id: "rfqs", title: "RFQs & quotations", description: "Open the sourcing communications area.", icon: "rfq" },
    ],
  },
  supplier: {
    eyebrow: "SUPPLIER WORKSPACE",
    title: "Your business workspace.",
    description: "A concise home for supplier company information and marketplace activity.",
    metrics: [
      { label: "Catalogue listings", value: "08", icon: "catalogue", accent: "blue" },
      { label: "RFQs", value: "03", icon: "rfq", accent: "teal" },
      { label: "Quotations", value: "02", icon: "quotation", accent: "amber" },
      { label: "Applications", value: "01", icon: "status", accent: "violet" },
    ],
    shortcuts: [
      { id: "company-profile", title: "Company profile", description: "Preview supplier registration sections.", icon: "company" },
      { id: "my-catalogue", title: "My catalogue", description: "Open the catalogue workspace.", icon: "catalogue" },
      { id: "supplier-rfqs", title: "RFQs & quotations", description: "Open the supplier response area.", icon: "rfq" },
    ],
  },
  administrator: {
    eyebrow: "ADMINISTRATOR WORKSPACE",
    title: "Platform overview.",
    description: "A high-level view of the fictional marketplace demonstration.",
    metrics: [
      { label: "Applications", value: "08", icon: "applications", accent: "blue" },
      { label: "Under Review", value: "03", icon: "status", accent: "amber" },
      { label: "Clarifications", value: "02", icon: "documents", accent: "violet" },
      { label: "Approved suppliers", value: "24", icon: "company", accent: "teal" },
    ],
    shortcuts: [
      { id: "supplier-applications", title: "Supplier applications", description: "Preview the application review area.", icon: "applications" },
      { id: "review-history", title: "Review history", description: "Open the review history workspace.", icon: "history" },
      { id: "marketplace-records", title: "Marketplace records", description: "Open the marketplace overview area.", icon: "records" },
    ],
  },
};

const iconPaths: Record<IconName, string> = {
  overview: "M3 3h7v7H3z M14 3h7v5h-7z M14 12h7v9h-7z M3 14h7v7H3z",
  request: "M7 3h10l4 4v14H7z M17 3v5h4 M10 13h8 M10 17h6 M3 7v14h4",
  specifications: "M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",
  catalogue: "M3 7 12 3l9 4-9 4-9-4z M3 12l9 4 9-4 M3 17l9 4 9-4 M12 11v9",
  matches: "M4 13a8 8 0 1 1 2.3 5.7 M4 17v-4h4 M12 7v5l3 2",
  saved: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3z",
  rfq: "M7 3h10l4 4v14H7z M17 3v5h4 M10 13h8 M10 17h5 M3 7v14h4",
  quotation: "M4 19V5 M4 19h17 M8 15l4-4 3 2 5-6 M16 7h4v4",
  subscription: "M3 7h18v13H3z M3 10h18 M7 15h4 M7 4h10 M6 4v3 M18 4v3",
  company: "M3 21h18 M5 21V7l7-4 7 4v14 M9 10h.01 M15 10h.01 M9 14h.01 M15 14h.01 M10 21v-3h4v3",
  conduct: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4",
  documents: "M7 3h8l5 5v13H7z M15 3v5h5 M10 13h7 M10 17h7 M3 7v14h4",
  status: "M12 8v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  applications: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M20 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8",
  history: "M3 12a9 9 0 1 0 2.6-6.4L3 8 M3 3v5h5 M12 7v5l3 2",
  records: "M4 4h16v16H4z M8 8h8 M8 12h8 M8 16h5",
  arrow: "M5 12h14 M13 6l6 6-6 6",
};

function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      focusable="false"
      height="20"
      viewBox="0 0 24 24"
      width="20"
    >
      <path
        d={iconPaths[name]}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function isRole(value: string): value is Role {
  return value === "buyer" || value === "supplier" || value === "administrator";
}

export default function AppShell() {
  const [role, setRole] = useState<Role>("buyer");
  const [activeItemId, setActiveItemId] = useState("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const activeItem = navigation[role]
    .flatMap((group) => group.items)
    .find((item) => item.id === activeItemId);

  function handleRoleChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextRole = event.currentTarget.value;
    if (!isRole(nextRole)) return;

    setRole(nextRole);
    setActiveItemId("overview");
    setIsSidebarOpen(false);
  }

  function selectNavigationItem(itemId: string) {
    setActiveItemId(itemId);
    setIsSidebarOpen(false);
  }

  return (
    <div className={styles.appShell}>
      {isSidebarOpen && (
        <button
          aria-label="Close navigation menu"
          className={styles.mobileOverlay}
          onClick={() => setIsSidebarOpen(false)}
          type="button"
        />
      )}
      <aside
        aria-label="Main sidebar"
        className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarOpen : ""}`}
      >
        <button
          aria-label="Go to overview"
          className={styles.brand}
          onClick={() => selectNavigationItem("overview")}
          type="button"
        >
          <span aria-hidden="true" className={styles.brandMark}>Q</span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>Qatar AI Sourcing</span>
            <span className={styles.brandSubtitle}>SOURCING PLATFORM</span>
          </span>
        </button>

        <div className={styles.sidebarRole}>
          <span className={styles.sidebarRoleLabel}>CURRENT ROLE</span>
          <span className={styles.sidebarRoleValue}>
            <span aria-hidden="true" className={styles.roleIndicator} />
            {roleLabels[role]}
          </span>
        </div>

        <nav aria-label={`${roleLabels[role]} navigation`} className={styles.navigation}>
          {navigation[role].map((group) => (
            <div className={styles.navigationGroup} key={group.label}>
              <p className={styles.navigationLabel}>{group.label}</p>
              {group.items.map((item) => (
                <button
                  aria-current={activeItemId === item.id ? "page" : undefined}
                  className={`${styles.navigationItem} ${
                    activeItemId === item.id ? styles.navigationItemActive : ""
                  }`}
                  key={item.id}
                  onClick={() => selectNavigationItem(item.id)}
                  type="button"
                >
                  <Icon className={styles.navigationIcon} name={item.icon} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <span className={styles.prototypeDot} />
          <div>
            <strong>Prototype mode</strong>
            <span>Role preview only · not authentication</span>
          </div>
        </div>
      </aside>

      <div className={styles.workspace}>
        <header className={styles.topbar}>
          <div className={styles.topbarStart}>
            <button
              aria-expanded={isSidebarOpen}
              aria-label={isSidebarOpen ? "Close navigation" : "Open navigation"}
              className={styles.menuButton}
              onClick={() => setIsSidebarOpen((open) => !open)}
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
            <div className={styles.breadcrumbs}>
              <span>Workspace</span>
              <span aria-hidden="true" className={styles.breadcrumbDivider}>/</span>
              <strong>{activeItem?.label ?? "Overview"}</strong>
            </div>
          </div>
          <div className={styles.topbarEnd}>
            <label className={styles.roleSelector}>
              <span>Preview role</span>
              <select
                aria-label="Choose simulated role (not authentication)"
                onChange={handleRoleChange}
                value={role}
              >
                <option value="buyer">Buyer</option>
                <option value="supplier">Supplier</option>
                <option value="administrator">Administrator</option>
              </select>
            </label>
            <span aria-hidden="true" className={styles.avatar}>
              {roleInitials[role]}
            </span>
          </div>
        </header>

        {activeItemId === "overview" ? (
          <Dashboard role={role} onNavigate={selectNavigationItem} />
        ) : (
          <NavigationPlaceholder
            item={activeItem}
            onBack={() => selectNavigationItem("overview")}
          />
        )}
      </div>
    </div>
  );
}

function Dashboard({
  role,
  onNavigate,
}: {
  role: Role;
  onNavigate: (itemId: string) => void;
}) {
  const content = dashboards[role];

  return (
    <main className={styles.mainContent}>
      <div className={styles.pageHeading}>
        <div>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p className={styles.pageDescription}>{content.description}</p>
        </div>
        <span className={styles.demoBadge}><span />Illustrative demo</span>
      </div>

      <section aria-label="Workspace introduction" className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>QATAR AI SOURCING</span>
          <h2>Make every sourcing decision count.</h2>
          <p>
            A single workspace to bring requirements, suppliers, and offers
            into focus.
          </p>
        </div>
        <div aria-hidden="true" className={styles.heroArtwork}>
          <div className={styles.artworkRing} />
          <div className={styles.artworkCard}>
            <span className={styles.artworkCardIcon}><Icon name="matches" /></span>
            <span className={styles.artworkLines}><i /><i /><i /></span>
            <span className={styles.artworkCheck}>✓</span>
          </div>
        </div>
        <span aria-hidden="true" className={styles.heroOrb} />
      </section>

      <section aria-label="Illustrative workspace metrics" className={styles.metricGrid}>
        {content.metrics.map((metric) => (
          <article className={styles.metricCard} key={metric.label}>
            <div className={styles.metricTop}>
              <span className={`${styles.metricIcon} ${styles[metric.accent]}`}>
                <Icon name={metric.icon} />
              </span>
              <span className={styles.metricCaption}>DEMO</span>
            </div>
            <p className={styles.metricValue}>{metric.value}</p>
            <h2 className={styles.metricLabel}>{metric.label}</h2>
          </article>
        ))}
      </section>

      <section aria-labelledby="shortcuts-heading" className={styles.shortcutsSection}>
        <div className={styles.sectionHeading}>
          <div>
            <h2 id="shortcuts-heading">Explore your workspace</h2>
            <p>Navigation previews for the approved platform areas.</p>
          </div>
          <span className={styles.sampleNote}>Fictional placeholder content</span>
        </div>
        <div className={styles.shortcutGrid}>
          {content.shortcuts.map((shortcut) => (
            <button
              className={styles.shortcutCard}
              key={shortcut.id}
              onClick={() => onNavigate(shortcut.id)}
              type="button"
            >
              <span className={styles.shortcutIcon}><Icon name={shortcut.icon} /></span>
              <span className={styles.shortcutText}>
                <strong>{shortcut.title}</strong>
                <span>{shortcut.description}</span>
              </span>
              <Icon className={styles.shortcutArrow} name="arrow" />
            </button>
          ))}
        </div>
      </section>

      <aside className={styles.prototypeNotice}>
        <span aria-hidden="true" className={styles.noticeMark}>i</span>
        <p>
          This is a local interface preview. Dashboard figures are fictional;
          role switching is simulated and does not provide authentication.
        </p>
      </aside>
    </main>
  );
}

function NavigationPlaceholder({
  item,
  onBack,
}: {
  item?: NavigationItem;
  onBack: () => void;
}) {
  return (
    <main className={styles.mainContent}>
      <div className={styles.pageHeading}>
        <div>
          <p className={styles.eyebrow}>WORKSPACE NAVIGATION</p>
          <h1>{item?.label ?? "Workspace"}</h1>
          <p className={styles.pageDescription}>
            This area is part of the approved prototype scope.
          </p>
        </div>
      </div>
      <section className={styles.placeholderPanel}>
        <span className={styles.placeholderIcon}>
          <Icon name={item?.icon ?? "overview"} />
        </span>
        <p className={styles.eyebrow}>NAVIGATION PREVIEW</p>
        <h2>{item?.label ?? "Workspace"}</h2>
        <p>
          This section is a navigation placeholder. Its workflow has not been
          implemented in this task.
        </p>
        <button className={styles.backButton} onClick={onBack} type="button">
          Return to overview
        </button>
      </section>
    </main>
  );
}
