// ===================================================================
//  Project Screenshots Configuration & Asset Mapping
//
//  To add screenshots for a project:
//  1. Drop the image file into: /public/project_photo/<folder-name>/
//  2. Add the filename (or an object with caption) to the project's array below!
// ===================================================================

export const projectScreenshotsConfig = {
  // GitOps-Based Kubernetes Deployment with Argo CD
  'argo-cd': {
    folder: 'argo-cd',
    title: 'GitOps-Based Kubernetes Deployment with Argo CD',
    images: [
      {
        file: 'Screenshot 2026-09-01 151430.png',
        title: 'Argo CD Applications Dashboard',
        caption: 'Argo CD UI visualizing synced Kubernetes application manifests and cluster state.',
      },
      {
        file: 'Screenshot 2026-09-01 151817.png',
        title: 'Cluster Resource Topology & Sync Status',
        caption: 'Detailed live synchronization status, pods, services, and health metrics.',
      },
      {
        file: 'Screenshot 2026-09-01 151840.png',
        title: 'Deployment & Pod Tree Health',
        caption: 'Pod tree visualization displaying replica sets and automated self-healing.',
      },
      {
        file: 'Screenshot 2026-09-01 151900.png',
        title: 'GitOps Automated Drift Detection',
        caption: 'Automated drift detection and Git sync history log.',
      },
    ],
  },

  // AgriSL — AI Farming Platform
  'agrisl': {
    folder: 'agrisl',
    title: 'AgriSL — Bilingual AI Agricultural Platform',
    images: [
      {
        file: 'Hero.png',
        title: '01. AgriSL Landing Page & Agricultural Hub',
        caption: 'Modern bilingual landing portal highlighting AgriSL’s three-in-one AI platform: crop disease detection, chatbot assistant, and verified expert advisory portal for Sri Lankan farmers.',
      },
      {
        file: 'register.png',
        title: '02. Multi-Role Registration & Officer Verification Upload',
        caption: 'Role-based registration interface (Farmer, Officer, Admin) where agricultural officers upload official credentials for admin review and approval before publishing privileges activate.',
      },
      {
        file: 'profile_editor.png',
        title: '03. User Profile & Security Management',
        caption: 'Account settings supporting profile photo management, telephone contact updates, and secure password changes across all user roles.',
      },
      {
        file: 'farmer_dashboard.png',
        title: '04. Farmer Portal & Operations Dashboard',
        caption: 'Personalized farmer workspace highlighting recent crop disease scans, diagnostic history, saved agronomy articles, weather indicators, and system notifications.',
      },
      {
        file: 'chat.png',
        title: '05. AI Farming Chatbot — Crop & District Selection',
        caption: 'Interactive conversational interface enabling farmers to pick their cultivated crop and administrative district to receive real-time, localized agronomic advice.',
      },
      {
        file: 'chatbot.png',
        title: '06. Bilingual AI Conversational Assistant',
        caption: 'Bilingual AI chatbot providing contextual farming guidance in Sinhala and English, tailored to regional soil varieties, microclimates, and seasonal pests.',
      },
      {
        file: 'deasese.png',
        title: '07. Plant Disease Detection Hub',
        caption: 'Central plant disease detection landing and instructions interface, guiding farmers through capturing and uploading diseased leaf photos.',
      },
      {
        file: 'deasese_detection.png',
        title: '08. Three-Stage AI Detection & Photo Inference',
        caption: 'Plant photo upload and inference portal integrating PlantNet species ID, custom TensorFlow.js MobileNetV2 classification, and GPT-4o Vision diagnostic synthesis.',
      },
      {
        file: 'deasese_report.png',
        title: '09. Bilingual Disease Diagnostic Report & Severity Rating',
        caption: 'Comprehensive diagnosis in Sinhala and English: identified pathology, severity rating, root causes, immediate actions, exact treatment steps, and officer alert criteria.',
      },
      {
        file: 'deasese_reort_review.png',
        title: '10. Detailed Treatment Protocols & Chemical Dosages',
        caption: 'Actionable treatment guide detailing chemical and organic spray ratios, application intervals, preventative cultural practices, and common mistakes to avoid.',
      },
      {
        file: 'officer_dashboard.png',
        title: '11. Agricultural Officer Command Center',
        caption: 'Officer command center showing published agronomic articles, reader ratings, pending farmer community queries, and regional crop health trends.',
      },
      {
        file: 'officer_article.png',
        title: '12. Officer Bilingual Article Publishing Studio',
        caption: 'Rich article drafting studio allowing verified agricultural officers to author and publish bilingual farming advisories accessible publicly without signup.',
      },
      {
        file: 'officer_report.png',
        title: '13. Officer Disease Consultation & Field Reports',
        caption: 'Specialized officer review view to examine escalated crop disease reports from local farmers and provide verified treatment approvals.',
      },
      {
        file: 'admin_dashboard.png',
        title: '14. Admin Operations & System Control Plane',
        caption: 'Central administration dashboard for overseeing platform analytics, user accounts, and reviewing uploaded officer credential documents for official accreditation.',
      },
      {
        file: 'admin_article.png',
        title: '15. Admin Article Moderation & Advisory Oversight',
        caption: 'Administrative article review queue ensuring published agricultural advisories meet national quality and scientific standards.',
      },
      {
        file: 'admin_disaese_report_level.png',
        title: '16. Regional Disease Surveillance & Outbreak Analytics',
        caption: 'Administrative disease monitoring view tracking infection severity levels and outbreak trends across agricultural districts in Sri Lanka.',
      },
    ],
  },

  // AgroLink — Direct Agricultural Trade Platform
  'agrolink': {
    folder: 'agrolink',
    title: 'AgroLink — Direct Agricultural Trade Platform',
    images: [
      {
        file: '1.png',
        title: '01. AgroLink Sign-In & Direct Trade Portal',
        caption: 'Authentication portal introducing AgroLink’s direct farm-to-buyer marketplace with zero middlemen, fair market prices, and 25-district delivery.',
      },
      {
        file: '2.png',
        title: '02. Role-Based Account Registration (Farmer / Buyer)',
        caption: 'Dual-role onboarding screen allowing users to register as either a Farmer (grow & sell produce) or a Commercial Buyer (browse & order direct).',
      },
      {
        file: '3.png',
        title: '03. Farmer Control Center & Operations Dashboard',
        caption: 'Farmer dashboard displaying wallet balance, total direct wholesale revenue, active listings, pending orders requiring action, and active crop cycles.',
      },
      {
        file: '4.png',
        title: '04. Produce Marketplace & District Filtering',
        caption: 'Searchable agricultural marketplace with category tabs, district filtering, price sorting, stock availability, and direct WhatsApp/call actions.',
      },
      {
        file: '5.png',
        title: '05. Live Market Prices & Direct Savings Benchmarks',
        caption: 'Transparent daily price comparison cards contrasting direct farm-gate prices against official retail market rates with percentage savings.',
      },
      {
        file: '6.png',
        title: '06. Farmer Earnings, Wallet & Audit Ledger',
        caption: 'Financial ledger tracking current balance, gross produce credits, refunds/reversals, and an append-only transaction history.',
      },
      {
        file: '7.png',
        title: '07. Farmer Order Management & Fulfillment Queue',
        caption: 'Order tracking view showing delivery/pickup modes, payment status, confirmation state, and itemized grand totals.',
      },
      {
        file: '8.png',
        title: '08. Commercial Buyer Dashboard & Order Progress',
        caption: 'Buyer workspace summarizing total spend, active orders in confirmation or transit, and step-by-step fulfillment progress bars.',
      },
      {
        file: '9.png',
        title: '09. Produce Listing Details, Price Benchmark & Map',
        caption: 'Detailed product view with Pettah wholesale price benchmark slider, available stock, interactive field location map, and direct order action.',
      },
      {
        file: '10.png',
        title: '10. Admin Platform Performance & Analytics Console',
        caption: 'Full-featured admin console with SQL-aggregated KPIs (users, listings, orders, GMV, AOV), daily order/value charts, PDPA requests, and audit controls.',
      },
    ],
  },

  // DailyVita — Offline-First Health & Fitness Android App
  'daily-vita-mobileapp': {
    folder: 'daily-vita-mobileapp',
    title: 'DailyVita — Offline-First Health & Fitness App',
    images: [
      {
        file: '1.png',
        title: '01. DailyVita Sign-In & Brand Launch',
        caption: 'Material 3 authentication screen with Firebase Auth integration, password visibility toggle, password reset, and registration flow.',
      },
      {
        file: '2.png',
        title: '02. Account Registration & Validation',
        caption: 'Account creation form with inline validation (minimum 8 characters with a number) and seamless onboarding into DailyVita.',
      },
      {
        file: '3.png',
        title: '03. Home Dashboard & VitaRing Wellness Score',
        caption: 'Animated VitaRing Wellness Score (0–100), streak tracker, calories, water, sleep, mood, today’s workout, and VitaSyncChip pending sync indicator.',
      },
      {
        file: '4.png',
        title: '04. Profile, Daily Goals & Body Metrics',
        caption: 'Customizable daily targets for calories, water, sleep, and body weight with automatic BMI calculation and smart goal recalculation.',
      },
      {
        file: '5.png',
        title: '05. Habits Tracker — Water, Sleep & Daily Checklist',
        caption: 'Interactive hydration counter (+1 glass), sleep logging, daily habit completion checklist, and streak tracking.',
      },
      {
        file: '6.png',
        title: '06. Once-Per-Day Mood & Energy Journal',
        caption: 'Mood selector (Rough to Great), 1–5 energy slider, optional reflection notes, 7-day averages, and entry management.',
      },
      {
        file: '7.png',
        title: '07. Workouts Library — Search, Filters & Templates',
        caption: 'Full workout CRUD with live search, category filters (Strength, Cardio, Bodyweight), reusable templates, and weekly training plan.',
      },
      {
        file: '8.png',
        title: '08. Active Workout Session & Live Pace',
        caption: 'Real-time workout execution tracking distance, duration, live pace calculation (min/km), set completion, and rest timer controls.',
      },
      {
        file: '9.png',
        title: '09. Post-Workout Summary & Personal Bests',
        caption: 'Session summary displaying total time, completed sets, volume, personal best (PR) detection, and estimated calories burned.',
      },
      {
        file: '10.png',
        title: '10. Nutrition Dashboard & Macro Targets',
        caption: 'Daily calorie and macro progress (Protein, Carbs, Fat) with offline-first meal logging, meal planner shortcut, and Copy Yesterday.',
      },
      {
        file: '11.png',
        title: '11. Add Meal — Separate Amount & Per-100 g Mode',
        caption: 'Dedicated quantity and unit selector (g, ml, serving) with quick-add presets and per-100 g or total nutrition entry.',
      },
      {
        file: '12.png',
        title: '12. Weekly Meal Planner & My Foods',
        caption: 'Day-by-day meal planning calendar with calorie/macro totals, Copy Day, and one-tap logging from saved meals.',
      },
      {
        file: '13.png',
        title: '13. Progress Analytics & Personal Records',
        caption: 'Weight trend chart, best streak, average wellness score, total distance, fastest pace, and bodyweight rep records.',
      },
      {
        file: '14.png',
        title: '14. Profile & Smart Goal Recalculation',
        caption: 'User profile overview with editable display name, daily goal configuration, and BMI status badge.',
      },
      {
        file: '15.png',
        title: '15. Preferences, Units & Offline Sync Controls',
        caption: 'Theme selector (System/Light/Dark), kg/lb and km/mi unit toggles, reminder nudges, manual Sync Now, and pending-changes status.',
      },
      {
        file: '16.png',
        title: '16. Dark Mode Dashboard & VitaRing',
        caption: 'Material 3 dark theme preserving 4.5:1+ contrast across the Wellness Score ring, metric cards, and 5-tab navigation bar.',
      },
      {
        file: '17.png',
        title: '17. Dark Mode Settings & Sync Status',
        caption: 'Dark theme preferences view showcasing active Dark mode selection, unit toggles, and offline sync ledger.',
      },
      {
        file: '18.png',
        title: '18. Nutrition Validation & Auto-Calculation',
        caption: 'Inline form validation paired with real-time per-100 g macro scaling and Save as My Food shortcut.',
      },
      {
        file: '19.png',
        title: '19. Exercise-Type Redesign (4 Modes)',
        caption: 'Modal supporting Strength, Bodyweight, Distance, and Timed exercises with dynamic fields and automatic pace calculation.',
      },
    ],
  },

  // Hotel Menu Manager
  'hotel-menu-manager': {
    folder: 'hotel-menu-manager',
    title: 'Hotel Menu Manager',
    images: [
      {
        file: 'Screenshot 2026-03-06 122617.png',
        title: 'User Registration — Delicious Dining',
        caption: 'Account creation screen for the "Delicious Dining" hotel menu app, supporting Customer and Admin role selection with secure sign-up flow.',
      },
      {
        file: 'Screenshot 2026-03-06 122711.png',
        title: 'User Sign-In — Delicious Dining',
        caption: 'Secure login portal for the Hotel Menu Manager, deployed live on AWS EC2, accessible via public IP.',
      },
      {
        file: 'Screenshot 2026-09-24 131335.png',
        title: 'GitHub Actions CI/CD — Deploy Hotel Menu Manager',
        caption: '15 GitHub Actions workflow runs automating Docker build, push, and deployment to AWS EC2 — showing successful and iterated pipeline runs.',
      },
      {
        file: 'Screenshot 2026-03-07 183447.png',
        title: 'AWS EC2 Instances Dashboard',
        caption: 'AWS EC2 console showing the "hotel-menu-server" instance (t2.nano) running in ap-south-1b alongside other managed workloads — all checks passed.',
      },
      {
        file: 'Screenshot 2026-03-07 000931.png',
        title: 'AWS CloudWatch — EC2 Resource Health',
        caption: 'CloudWatch Resource Health view for the hotel-menu-server EC2 instance, displaying CPU utilization trend, network bytes, and disk I/O metrics.',
      },
      {
        file: 'Screenshot 2026-03-06 234057.png',
        title: 'CloudWatch Metrics — CPU Utilization Graph',
        caption: 'CloudWatch metric graph for hotel-menu-server showing CPUUtilization over a 1-week window, confirming healthy and stable server performance.',
      },
      {
        file: 'Screenshot 2026-03-06 233345.png',
        title: 'CloudWatch Metrics — EC2 Per-Instance Metrics',
        caption: 'AWS CloudWatch per-instance metric browser listing all available metrics for the hotel-menu-server EC2 instance (NetworkPacketsIn, EBSReadBytes, NetworkIn, etc.).',
      },
      {
        file: 'Screenshot 2026-03-06 235432.png',
        title: 'CloudWatch Logs Insights — Query Interface',
        caption: 'CloudWatch Logs Insights query interface configured for hotel-menu-server log groups, enabling log analysis and visualizations.',
      },
      {
        file: 'Screenshot 2026-03-06 235609.png',
        title: 'CloudWatch Logs Insights — Log Group Selector',
        caption: 'Log group selection dialog in CloudWatch Logs Insights, allowing scoped querying across application log streams for the hotel-menu-server.',
      },
    ],
  },

  // TourMateAI — AI Travel Planner
  'tourmateai': {
    folder: 'tourmateai',
    title: 'TourMateAI — AI Travel Planner',
    images: [
      {
        file: 'Screenshot 2026-07-21 201630.png',
        title: 'TourMateAI Landing & Smart Assistant',
        caption: 'Modern landing portal highlighting AI travel planning, real-time weather integration, and landmark recognition across Sri Lanka.',
      },
      {
        file: 'Screenshot 2026-07-21 202007.png',
        title: 'Destination Discovery & Mood Filter',
        caption: 'Interactive attraction search and category filtering across heritage sites, crescent beaches, hiking trails, and cultural landmarks.',
      },
      {
        file: 'Screenshot 2026-07-21 202231.png',
        title: 'Attraction Details & Live Weather Forecast',
        caption: 'Detailed destination overview featuring real-time weather conditions, GPS coordinates, and traveler community reviews.',
      },
      {
        file: 'Screenshot 2026-08-27 124916.png',
        title: 'AI Multi-Day Itinerary Builder',
        caption: 'Automated itinerary generator scheduling personalized day-by-day routes, custom stops, and transit times.',
      },
      {
        file: 'Screenshot 2026-08-26 172431.png',
        title: 'AI Landmark Recognition (Sigiriya Rock Fortress)',
        caption: 'Computer Vision ML model detecting historical landmarks from user photos with high confidence accuracy.',
      },
      {
        file: 'Screenshot 2026-08-28 131514.png',
        title: 'Landmark Photo Upload & Identification History',
        caption: 'Image upload portal supporting drag-and-drop inference alongside historical landmark identification logs.',
      },
      {
        file: 'Screenshot 2026-08-26 173413.png',
        title: 'Spatial & Nearby Destination Recommendations',
        caption: 'Intelligent geolocation engine recommending nearby attractions, wildlife parks, and cultural highlights.',
      },
      {
        file: 'Screenshot 2026-07-21 202527.png',
        title: 'Admin Operations & Attraction Management',
        caption: 'Centralized administrative portal managing attraction databases, coordinates, user profiles, and itineraries.',
      },
      {
        file: 'Screenshot 2026-07-21 201744.png',
        title: 'Secure User Authentication (Firebase Auth)',
        caption: 'User login and session management interface integrated with Firebase Authentication.',
      },
    ],
  },

  // Real-Time ChatApp
  'realtime-chat': {
    folder: 'realtime-chat',
    title: 'Real-Time ChatApp',
    images: [
      {
        file: 'Screenshot 2026-01-30 183005.png',
        title: 'Chat Room — Live Messaging Interface',
        caption: 'Real-time messaging interface with dynamic chat rooms, active user list, and instant message delivery powered by WebSockets.',
      },
      {
        file: 'Screenshot 2026-01-30 183609.png',
        title: 'Authentication & Room Selection',
        caption: 'Secure user authentication flow and room selection UI enabling users to join or create dynamic conversation channels.',
      },
    ],
  },

  // Cloud-Native Web Application Platform
  'cloud-native-platform': {
    folder: 'cloud-native-platform',
    title: 'Cloud-Native Web Application Platform',
    images: [],
  },
};

/**
 * Normalizes an image entry (string or object) into a standardized screenshot object.
 */
function normalizeImage(entry, folder, projectTitle, index) {
  if (typeof entry === 'string') {
    return {
      src: `/project_photo/${folder}/${entry}`,
      thumbnail: `/project_photo/${folder}/${entry}`,
      title: `${projectTitle} - Screenshot ${index + 1}`,
      caption: '',
      alt: `${projectTitle} screenshot ${index + 1}`,
      filename: entry,
    };
  }

  const filename = entry.file || entry.src;
  const src = filename.startsWith('/') ? filename : `/project_photo/${folder}/${filename}`;

  return {
    src,
    thumbnail: entry.thumbnail ? (entry.thumbnail.startsWith('/') ? entry.thumbnail : `/project_photo/${folder}/${entry.thumbnail}`) : src,
    title: entry.title || `${projectTitle} - Screenshot ${index + 1}`,
    caption: entry.caption || '',
    alt: entry.alt || entry.title || `${projectTitle} screenshot ${index + 1}`,
    filename,
  };
}

/**
 * Get all screenshots for a project by its id (or slug/title match).
 * Returns an array of normalized screenshot objects.
 */
export function getProjectScreenshots(projectId) {
  if (!projectId) return [];

  // Direct ID lookup
  let config = projectScreenshotsConfig[projectId];

  // Fallback: search by folder or normalized title match
  if (!config) {
    const key = Object.keys(projectScreenshotsConfig).find(
      (k) =>
        k.toLowerCase() === projectId.toLowerCase() ||
        projectScreenshotsConfig[k].title.toLowerCase() === projectId.toLowerCase()
    );
    if (key) config = projectScreenshotsConfig[key];
  }

  if (!config || !Array.isArray(config.images)) return [];

  const folder = config.folder || projectId;
  const title = config.title || projectId;

  return config.images
    .filter(Boolean)
    .map((img, idx) => normalizeImage(img, folder, title, idx));
}

/**
 * Check if a project has any screenshots available.
 */
export function hasScreenshots(projectId) {
  const screenshots = getProjectScreenshots(projectId);
  return screenshots.length > 0;
}

/**
 * Get total number of screenshots for a project.
 */
export function getScreenshotCount(projectId) {
  return getProjectScreenshots(projectId).length;
}

/**
 * Get the primary (cover) screenshot for a project.
 */
export function getPrimaryScreenshot(projectId) {
  const screenshots = getProjectScreenshots(projectId);
  return screenshots.length > 0 ? screenshots[0] : null;
}
