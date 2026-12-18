export interface GalleryItem {
  src: string;
  title: string;
  caption: string;
}

export interface StackRow {
  name: string;
  version: string;
  why: string;
}

export interface CloudRow {
  service: string;
  role: string;
  cost: 'FREE' | 'PAID';
  notes: string;
}

export interface FlowStep {
  step: string;
  layer: string;
  detail: string;
}

export interface SchemaItem {
  name: string;
  detail: string;
}

export interface ResourceItem {
  name: string;
  desc: string;
}

export interface ProjectDeepSpec {
  subtitle: string;
  badgeSuffix: string;
  overviewParagraph: string;
  snapshot: { label: string; value: string; highlight?: boolean }[];
  gallery: GalleryItem[];
  architectureFlow: FlowStep[];
  frontendStack: StackRow[];
  backendStack?: StackRow[];
  coreLanguages: { name: string; note: string }[];
  cloudServices: CloudRow[];
  schemaTitle: string;
  schemaSubtitle?: string;
  schemaItems: SchemaItem[];
  devResources: ResourceItem[];
}

export const PROJECT_DEEP_SPECS: Record<string, ProjectDeepSpec> = {
  'portfolio-builder': {
    subtitle: 'Full-Stack SPA • React 19 + Node/Express + MongoDB Atlas',
    badgeSuffix: '99% Free Infrastructure',
    overviewParagraph:
      'Portfolio Builder is a full-stack single-page application that lets users create, customise, and export professional portfolio websites — no coding required. After signing up (OTP-verified email), users fill in their profile: bio, skills, projects, experience, and education. They pick a pre-built template, preview it live, then download either a complete ZIP package or a rendered PDF. Auth state is persisted via secure httpOnly JWT cookies — eliminating the XSS attack surface entirely.',
    snapshot: [
      { label: 'Live Domain', value: 'portfolio-builder.online' },
      { label: 'Client Export', value: 'JSZip + html2pdf.js' },
      { label: 'Security', value: 'httpOnly JWT + OTP', highlight: true },
      { label: 'Billing Tiers', value: 'Free / Studio / Pro' },
    ],
    gallery: [
      {
        src: '/projects/portfolio-builder/hero-overview.jpg',
        title: 'Your Portfolio Without The Code',
        caption: 'Landing hero, live profile preview card & 3-step no-code workflow',
      },
      {
        src: '/projects/portfolio-builder/account-signup.jpg',
        title: 'Easy Account Sign Up',
        caption: 'OTP-verified email onboarding with httpOnly JWT cookie sessions',
      },
      {
        src: '/projects/portfolio-builder/personalized-portfolio.jpg',
        title: 'Personalized User Portfolio',
        caption: 'Structured editor for bio, social links, education, skills & projects',
      },
      {
        src: '/projects/portfolio-builder/design-templates.jpg',
        title: 'Pre-Built Design Templates',
        caption: '6+ responsive themes including Modern Dark, Minimal White & Glassmorphism',
      },
      {
        src: '/projects/portfolio-builder/pricing-plans.jpg',
        title: 'Transparent Pricing Plans',
        caption: 'Freemium tiers (Free / Studio / Pro) with admin-approved UTR billing',
      },
    ],
    architectureFlow: [
      { step: '01', layer: 'User Browser', detail: 'React SPA served from Cloudflare Pages CDN edge nodes globally.' },
      { step: '02', layer: 'API Layer', detail: 'Express REST API on Render — custom domain api.portfolio-builder.online via GoDaddy DNS.' },
      { step: '03', layer: 'Database', detail: 'MongoDB Atlas cluster — all user data persisted through Mongoose ODM models.' },
      { step: '04', layer: 'Media', detail: 'Multer intercepts file uploads → Cloudinary stores & CDN-serves images and certs.' },
      { step: '05', layer: 'Auth', detail: 'JWT signed tokens stored in httpOnly cookies. No localStorage → no XSS exposure.' },
      { step: '06', layer: 'Email', detail: 'Resend dispatches OTP and admin alerts; Nodemailer acts as SMTP fallback.' },
    ],
    frontendStack: [
      { name: 'React 19', version: '^19.2.0', why: 'Component-driven UI with hooks. Declarative, reusable — ideal for dynamic template previews and form-heavy flows.' },
      { name: 'React Router DOM', version: '^7.14.0', why: 'Declarative client-side routing for the SPA. Zero full-page reloads; navigation feels instant.' },
      { name: 'Vite', version: '^7.3.1', why: 'Sub-second dev HMR and optimised production bundles — far faster than Create React App.' },
      { name: 'html2pdf.js', version: '^0.14.0', why: 'Converts rendered portfolio HTML to PDF entirely in-browser — no server-side rendering required.' },
      { name: 'JSZip', version: '^0.10.1', why: 'Packages the complete template (HTML + CSS + assets) into a ZIP download, fully client-side.' },
      { name: 'Cloudflare Wrangler', version: '^4.81.1', why: 'CLI for deploying the built SPA to Cloudflare Pages — global CDN, free tier, instant rollbacks.' },
    ],
    backendStack: [
      { name: 'Node.js + Express', version: '^5.2.1', why: 'Lightweight REST API. JS on the server = one language end-to-end; Express is minimal and fast to wire up.' },
      { name: 'Mongoose', version: '^9.6.1', why: 'MongoDB ODM — schema validation, sub-document arrays, and virtuals without writing raw queries.' },
      { name: 'JWT (jsonwebtoken)', version: '^9.0.3', why: 'Stateless auth tokens stored in httpOnly cookies. JS can never read httpOnly cookies, so XSS is neutralised.' },
      { name: 'Bcrypt', version: 'planned', why: 'Adaptive password hashing — industry standard; planned for the next release cycle.' },
      { name: 'Multer', version: '^2.1.1', why: 'Multipart upload middleware: intercepts profile photos and certificates before forwarding to Cloudinary.' },
      { name: 'Resend', version: '^6.12.2', why: 'Transactional email (OTP verification, admin alerts). Clean REST API, generous free tier (100/day).' },
      { name: 'Nodemailer', version: '^8.0.7', why: 'Standard SMTP fallback transport if Resend is unavailable — redundancy in critical email delivery.' },
      { name: 'CORS / dotenv / cookie', version: '—', why: 'Security & config utilities: CORS locks trusted origins; dotenv keeps secrets out of the codebase.' },
    ],
    coreLanguages: [
      { name: 'JavaScript ES6+', note: 'Single language across the entire stack (React UI + Node/Express API). Reduces context-switching and lets shared utilities live in one repo.' },
      { name: 'HTML5', note: 'Semantic markup for app pages and downloadable portfolio templates. Clean structure aids accessibility and preserves PDF export fidelity.' },
      { name: 'Vanilla CSS3', note: 'Custom theming, dark/light mode, responsive layouts and animations — zero framework overhead, full design control over every pixel.' },
    ],
    cloudServices: [
      { service: 'Cloudflare Pages', role: 'Frontend Hosting', cost: 'FREE', notes: 'Global CDN edge delivery, instant Wrangler deploys, free SSL.' },
      { service: 'Render', role: 'Backend Hosting', cost: 'FREE', notes: 'Managed Node/Express hosting. Free tier sufficient for indie load.' },
      { service: 'MongoDB Atlas', role: 'Database', cost: 'FREE', notes: '512 MB managed cluster. Auto-backups, integrates cleanly with Mongoose.' },
      { service: 'Cloudinary', role: 'Media Storage', cost: 'FREE', notes: '25 GB bandwidth/month free. CDN-served images for profiles & certs.' },
      { service: 'Resend', role: 'Transactional Email', cost: 'FREE', notes: '100 emails/day free tier. OTP & admin alert delivery.' },
      { service: 'GoDaddy', role: 'Domain Name', cost: 'PAID', notes: 'The only paid component — custom domain (portfolio-builder.online).' },
    ],
    schemaTitle: 'Database Schema (MongoDB Atlas)',
    schemaItems: [
      {
        name: 'User Collection',
        detail:
          'Auth: email (unique), password, lastLogin · Profile: name, profileImage, about, phone, address · Social: instagram, facebook, github, linkedin, portfolio, extra · Arrays: education[], projects[], experience[], skills[] · Subscription: plan (free/studio/pro), planExpiry, planPending (UTR, amount, billing, submittedAt)',
      },
      {
        name: 'Feedback Collection',
        detail:
          'Fields: type (Feature Request / Bug Report / Suggestion / General Love), message, name, submittedAt — captures landing-page user feedback.',
      },
    ],
    devResources: [
      { name: 'VS Code', desc: 'Primary IDE — rich extension ecosystem, integrated Git diff and terminal.' },
      { name: 'npm', desc: 'Package management for both client and server workspaces.' },
      { name: 'Git / GitHub', desc: 'Version control, feature branching, and authoritative source of truth.' },
      { name: 'GPT Image Gen', desc: 'AI-generated placeholder images and template preview assets.' },
      { name: 'remove.bg', desc: 'One-click background removal for profile photos — free tier.' },
      { name: 'ezgif.com', desc: 'GIF background removal for animated icons used in portfolio templates.' },
      { name: 'Flaticon', desc: 'High-quality static and animated icons for skill badges and UI elements.' },
      { name: 'LottieFiles', desc: 'Lightweight JSON-based Lottie animations for loading states and UI polish.' },
    ],
  },

  'mkd-mobility-keeper': {
    subtitle: 'Full-Stack SPA • React 19 + Vite 8 + Supabase (PostgreSQL + Auth + RLS)',
    badgeSuffix: '100% Free-Tier Infrastructure',
    overviewParagraph:
      'MKD Vehicle Management is a single-page garage telemetry and preventive maintenance application for tracking multi-vehicle fleets across Two Wheelers (Bikes, Scooters, Cruisers, Streetfighters, Superbikes) and Four Wheelers (Hatchbacks, Sedans, SUVs, Compact SUVs, Pickups, Sports Cars). Users switch vehicle profiles instantaneously, log fuel refills with a 3-way reactive calculator and tank-to-tank mileage tracking, monitor 18 category-specific wear components (with New Vehicle vs. 2nd Hand baseline support and General Service Checklist), and track repairs, documents, service reminders, modifications, and operational spend — isolated per user via Supabase PostgreSQL RLS with automatic localStorage guest fallback.',
    snapshot: [
      { label: 'Live App', value: 'vehiclemanagement.my-p.workers.dev' },
      { label: 'Database', value: 'Supabase PostgreSQL (11 Tables)' },
      { label: 'Isolation', value: 'Row Level Security (RLS)', highlight: true },
      { label: 'Offline Mode', value: 'localStorage Guest Fallback' },
    ],
    gallery: [
      {
        src: '/projects/mkd/garage-telemetry-dashboard.jpg',
        title: 'Garage Telemetry Dashboard',
        caption: 'Live cockpit with instrument cluster, vehicle switcher & component wear overview',
      },
      {
        src: '/projects/mkd/fuel-ledger-analytics.jpg',
        title: 'Fuel Ledger & Analytics',
        caption: '3-way reactive calculator & tank-to-tank mileage tracking across refills',
      },
      {
        src: '/projects/mkd/component-maintenance-tracker.jpg',
        title: 'Component Maintenance Tracker',
        caption: '18 wear components per vehicle with New vs. 2nd Hand baselines & service logs',
      },
      {
        src: '/projects/mkd/document-expiry-reminders.jpg',
        title: 'Document Expiry & Reminders',
        caption: 'RC, Insurance, PUC & Warranty tracking plus scheduled Free/Paid service reminders',
      },
      {
        src: '/projects/mkd/accessories-modifications.jpg',
        title: 'Accessories & Modifications',
        caption: 'Track installed parts, riding gear, wishlist items & upgrade costs',
      },
      {
        src: '/projects/mkd/investment-cost-analytics.jpg',
        title: 'Investment & Cost Analytics',
        caption: 'Monthly & yearly expenditure breakdowns across fuel, docs, wear & services',
      },
      {
        src: '/projects/mkd/finance-history-ledger.jpg',
        title: 'Finance History & Ledger',
        caption: 'Unified operational spend & lifetime investment across 5 financial streams',
      },
      {
        src: '/projects/mkd/system-settings-exports.jpg',
        title: 'System Settings & Exports',
        caption: 'Multi-vehicle profiles, PDF/JSON exports, display units & cloud sync',
      },
    ],
    architectureFlow: [
      { step: '01', layer: 'User Browser', detail: 'React 19 SPA (vite build static bundle) with client-side routing (react-router-dom) and reactive state (useProvideFleetData).' },
      { step: '02', layer: 'State & Analytics', detail: 'useFleetData.js binds primaryVehicle atomically to activeVehicleId, computes tank-to-tank mileage, odometer sync & operational spend.' },
      { step: '03', layer: 'Offline Fallback', detail: 'Unauthenticated sessions persist seamlessly to localStorage (mkd_guest_fleet_data and mkd_active_vehicle_code).' },
      { step: '04', layer: 'Backend-as-a-Service', detail: '@supabase/supabase-js communicates directly over HTTPS REST/Auth with Supabase — no separate Node/Express server required.' },
      { step: '05', layer: 'Database & Security', detail: 'Supabase PostgreSQL enforces strict per-user isolation via auth.uid() = user_id RLS policies on all 11 tables.' },
    ],
    frontendStack: [
      { name: 'React & React DOM', version: '^19.3.1', why: 'Component-driven UI with hooks and Context (FleetDataProvider, AuthContext) for atomic multi-vehicle state updates and telemetry charts.' },
      { name: 'React Router DOM', version: '^7.18.5', why: 'Client-side SPA routing across Dashboard, Fuel History, Maintenance, Dates & Reminders, Modifications, Finance, and Settings.' },
      { name: 'Vite', version: '^8.3.6', why: 'Sub-second dev HMR and fast production bundling (@vitejs/plugin-react ^6.1.2).' },
      { name: 'Tailwind CSS', version: '^4.3.5', why: 'Utility-first styling via @tailwindcss/vite (^4.3.5) for dark-mode cockpit layouts and custom animations.' },
      { name: 'Recharts', version: '^3.11.0', why: 'Composable responsive area/bar charts for Fuel Mileage, Cumulative Distance, Monthly Expenses, and Fleet Type analytics.' },
      { name: 'Lucide React', version: '^1.75.0', why: 'Crisp vector iconography across navigation, stat cards, and vehicle maintenance categories.' },
      { name: '@supabase/supabase-js', version: '^2.119.1', why: 'Direct client SDK for Supabase Auth sessions, PostgreSQL CRUD queries, and automatic JWT token handling.' },
    ],
    coreLanguages: [
      { name: 'JavaScript (ES6+ / JSX)', note: 'Primary language across UI components, custom hooks (useFleetData, useAuth), analytics calculations, and the Supabase service layer.' },
      { name: 'SQL (PostgreSQL)', note: 'Relational schema definitions, check constraints, foreign keys, and per-user Row Level Security (RLS) policies in supabase/schema.sql.' },
      { name: 'HTML5', note: 'Semantic SPA entry document (index.html) and accessible UI form/dialog structure.' },
      { name: 'CSS3 (Tailwind CSS v4)', note: 'Dark cockpit UI theme (#0d1014 / #12161c), neon-lime (#a3e635) accents, responsive grid layouts, and custom animations.' },
    ],
    cloudServices: [
      { service: 'Supabase PostgreSQL', role: 'Relational Database', cost: 'FREE', notes: '500 MB free tier; hosts all 11 tables with foreign-key cascades and RLS policies.' },
      { service: 'Supabase Auth', role: 'Authentication & Sessions', cost: 'FREE', notes: 'Email/password & session management; powers auth.uid() isolation.' },
      { service: 'GitHub', role: 'Source Control', cost: 'FREE', notes: 'Repository hosting (Mubashir12-a/VehicleManagement).' },
      { service: 'Static SPA Hosting', role: 'Frontend Delivery', cost: 'FREE', notes: 'Pure static dist/ bundle deployed on Cloudflare Workers / Pages edge CDN.' },
    ],
    schemaTitle: 'Database Schema (Supabase PostgreSQL)',
    schemaSubtitle: '11 tables in public schema, all protected with Row Level Security (RLS)',
    schemaItems: [
      { name: 'profiles', detail: '1:1 with auth.users: id (uuid PK), email, full_name, phone, avatar_url, bio, preferences (jsonb: currency ₹, distance km, fuel L).' },
      { name: 'vehicles', detail: 'Vehicle Profiles: vehicle_code (unique), user_id, name, brand, model, category, sub_type, engine_cc, top_speed, plate, fuel_type, mileage, fuel_level, purchase_date, ex_showroom_price, status.' },
      { name: 'fuel_refills', detail: 'Fuel & Mileage Logs: vehicle_code, refill_date, odometer_km, liters, price_per_liter, amount_spent, fuel_level_after, fuel_fill_type (Full Tank / Partial), station_name, location, notes.' },
      { name: 'maintenance_items', detail: '18 Wear Components per Vehicle: vehicle_code, item_key, label, interval_km, last_service_odo, sort_order.' },
      { name: 'component_service_logs', detail: 'Per-Component History: vehicle_code, item_key, service_date, odometer_km, cost, notes (updates maintenance_items.last_service_odo).' },
      { name: 'vehicle_repairs', detail: 'General Service Bills & Repairs: vehicle_code, repair_title, category (incl. General Service), repair_date, odometer_km, cost, garage_name, notes.' },
      { name: 'vehicle_documents', detail: 'Legal & Compliance Docs: vehicle_code, doc_type, title, doc_number, issuer, issue_date, expiry_date, duration_years, max_odometer_km, amount_paid, notes.' },
      { name: 'service_reminders', detail: 'Scheduled Free/Paid Services: vehicle_code, title, service_type, due_date_from, duration_days_min/max, due_date, due_odometer_km/max, status, completed_date, completed_odometer_km, amount_paid, service_center, invoice_no.' },
      { name: 'vehicle_modifications', detail: 'Upgrades & Accessories: vehicle_code, title, category, brand, installed_date, odometer_km, cost, installed_by, status (Installed / Removed / Wishlist), notes.' },
      { name: 'maintenance_logs', detail: 'Work Orders: work_order_code, vehicle_code, vehicle_name, service_type, due_date, estimated_cost, priority, status.' },
      { name: 'monthly_fleet_metrics', detail: 'Monthly Aggregates: month_label, sort_order, mileage, fuel_cost, maintenance_cost.' },
    ],
    devResources: [
      { name: 'Oxlint (^1.90.0)', desc: 'Ultra-fast JavaScript/React linter (npm run lint) for catching bugs and unused code in milliseconds.' },
      { name: 'npm', desc: 'Package management and script runner (dev, build, lint, preview).' },
      { name: 'Git / GitHub', desc: 'Version control (Mubashir12-a/VehicleManagement.git) and source of truth.' },
      { name: 'Transparent Vehicle Assets', desc: 'Custom PNG illustrations in public/illustrations/ mapped dynamically by category, subtype, and CC.' },
    ],
  },
};
