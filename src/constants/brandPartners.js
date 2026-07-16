import { IMG, BRAND_LOGOS } from "./images";

const logoBySlug = Object.fromEntries(BRAND_LOGOS.map((b) => [b.slug, b.logo]));

// ---------------------------------------------------------------------------
// BRAND_PARTNERS — single source of truth for the brand partner tiles on the
// homepage AND the brand detail pages they link to.
//
// - `logo` is pulled automatically from BRAND_LOGOS in constants/images.js
//   by matching `slug` — update the logo path there, not here.
// - `products` use existing stock photography from IMG as placeholders.
//   Swap `image` for real product photography whenever you have it — nothing
//   else needs to change.
// ---------------------------------------------------------------------------
const BRAND_DATA = [
    {
        name: "Hikvision",
        slug: "hikvision",
        category: "CCTV",
        tagline: "The world's largest video surveillance manufacturer",
        description:
            "Hikvision anchors most of the CCTV systems we deploy — from single-camera shopfronts to multi-building estate networks. We rely on their range for consistent image quality, wide low-light performance, and hardware that holds up to years of continuous outdoor use across Nigerian climates.",
        products: [
            {
                name: "Turret & Dome Cameras",
                image: IMG.prodCCTV,
                blurb: "Our default choice for perimeter and indoor coverage — vandal-resistant housings, strong night vision, and a form factor that blends into most building aesthetics.",
            },
            {
                name: "NVR & DVR Recorders",
                image: IMG.heroServer,
                blurb: "The recording backbone behind every install — reliable multi-channel storage with remote playback, built to run unattended for years.",
            },
            {
                name: "PTZ & Thermal Cameras",
                image: IMG.heroCCTV,
                blurb: "Deployed on larger sites and perimeters where operators need to track movement live or detect heat signatures in total darkness.",
            },
        ],
    },
    {
        name: "Motorola",
        slug: "motorola",
        category: "Two-Way Radio",
        tagline: "Professional two-way radio, trusted on the toughest sites",
        description:
            "Motorola radios are our standard for large-scale event coordination, site security teams, and facilities that need dependable push-to-talk communication where mobile networks can't be relied on.",
        products: [
            {
                name: "MOTOTRBO Digital Radios",
                image: IMG.prodRadio,
                blurb: "Clear digital audio, long battery life, and rugged builds — the radios our own event and security teams reach for first.",
            },
            {
                name: "Repeater Systems",
                image: IMG.svcRadio,
                blurb: "Extends coverage across sprawling sites — estates, campuses, and multi-floor buildings — so no team member drops out of range.",
            },
        ],
    },
    {
        name: "Apollo",
        slug: "apollo",
        category: "Access Control",
        tagline: "Access control engineered for high-traffic sites",
        description:
            "Apollo's access control hardware is built for volume — banks, offices and institutions where hundreds of credentials move through a door every day without fail.",
        products: [
            {
                name: "Card & Fob Readers",
                image: IMG.prodAccess,
                blurb: "Fast, reliable credential reads at entry points, integrated with our access management software for full audit trails.",
            },
            {
                name: "Electromagnetic Locks",
                image: IMG.heroLock,
                blurb: "Fail-safe locking hardware paired with our access systems for secure, code-compliant doors on every floor.",
            },
        ],
    },
    {
        name: "Paxton",
        slug: "paxton",
        category: "Access Control",
        tagline: "Simple, scalable access management",
        description:
            "Paxton gives us a lighter-weight access control option for smaller offices and residential sites — full-featured, but quicker to install and manage day-to-day.",
        products: [
            {
                name: "Net2 Access Control",
                image: IMG.prodAccess,
                blurb: "Software-driven door management that scales from a single entrance to a multi-door office without added complexity.",
            },
            {
                name: "Proximity Readers",
                image: IMG.heroLock,
                blurb: "Compact, reliable readers that pair with Net2 for straightforward day-to-day credential management.",
            },
        ],
    },
    {
        name: "ZKTeco",
        slug: "zkteco",
        category: "Biometrics",
        tagline: "Biometric access and time & attendance",
        description:
            "ZKTeco's fingerprint and facial recognition terminals give us a biometric layer on top of card-based access — commonly paired with attendance tracking for offices and factories.",
        products: [
            {
                name: "Fingerprint Terminals",
                image: IMG.prodAccess,
                blurb: "Fast, accurate fingerprint matching at the door — no cards to lose or lend, and a built-in attendance log for HR teams.",
            },
            {
                name: "Facial Recognition Access",
                image: IMG.aboutHandshake,
                blurb: "Touchless entry for high-traffic lobbies, matching faces in under a second even with masks or changing lighting.",
            },
        ],
    },
    {
        name: "Gent",
        slug: "gent",
        category: "Fire Alarms",
        tagline: "Addressable fire detection for critical buildings",
        description:
            "Gent's addressable fire alarm panels are our go-to for banks, hospitals, and large commercial buildings — systems that pinpoint exactly which detector triggered, cutting response time when it matters most.",
        products: [
            {
                name: "Addressable Fire Panels",
                image: IMG.prodFire,
                blurb: "Pinpoints the exact zone and device in alarm, giving on-site teams precise, fast information during an incident.",
            },
            {
                name: "Smoke & Heat Detectors",
                image: IMG.svcFire,
                blurb: "Reliable early detection hardware wired into a fully monitored, code-compliant fire system.",
            },
        ],
    },
    {
        name: "Ajax",
        slug: "ajax",
        category: "Alarms",
        tagline: "Wireless intrusion detection, professionally monitored",
        description:
            "Ajax gives us a fast-to-deploy wireless alarm option for homes and offices — motion, door and window sensors that report instantly to a monitoring app or control room.",
        products: [
            {
                name: "Motion & Door Sensors",
                image: IMG.heroLock,
                blurb: "Wireless sensors that install in minutes and report instantly the moment a door, window or room is breached.",
            },
            {
                name: "Hub & Monitoring App",
                image: IMG.aboutTeam,
                blurb: "Central hub ties every sensor together, pushing real-time alerts to your phone and our monitoring desk.",
            },
        ],
    },
    {
        name: "SRNE",
        slug: "srne",
        category: "Inverters",
        tagline: "Solar inverters built for off-grid reliability",
        description:
            "SRNE inverters form the core of the solar and hybrid power systems we design for homes, estates and facilities looking to cut generator dependence.",
        products: [
            {
                name: "Hybrid Solar Inverters",
                image: IMG.prodSolar,
                blurb: "Manages solar, battery and grid input together — the core component in the hybrid power systems we design for homes and estates.",
            },
            {
                name: "MPPT Charge Controllers",
                image: IMG.svcPower,
                blurb: "Maximizes energy harvest from every panel, extending battery life and system efficiency across the installation's lifetime.",
            },
        ],
    },
    {
        name: "Icom",
        slug: "icom",
        category: "Radio",
        tagline: "Marine and land-mobile radio communication",
        description:
            "Icom rounds out our radio offering for specialized environments — marine operations, remote sites, and teams that need a proven alternative frequency band.",
        products: [
            {
                name: "Land Mobile Radios",
                image: IMG.prodRadio,
                blurb: "Dependable handheld and mobile units for teams operating outside standard coverage zones.",
            },
        ],
    },
    {
        name: "Panasonic",
        slug: "panasonic",
        category: "Radio",
        tagline: "Trusted communication and AV hardware",
        description:
            "We turn to Panasonic for select radio and communication hardware where their build quality and long product support cycles are the deciding factor.",
        products: [
            {
                name: "Two-Way Radio Handsets",
                image: IMG.svcRadio,
                blurb: "Rugged, reliable handsets used across a number of our facility and event communication deployments.",
            },
        ],
    },
    {
        name: "Kenwood",
        slug: "kenwood",
        category: "Radio",
        tagline: "Reliable radio hardware for everyday operations",
        description:
            "Kenwood gives clients a cost-effective, dependable radio option for day-to-day site operations where budget and simplicity matter as much as performance.",
        products: [
            {
                name: "Portable Radio Handsets",
                image: IMG.prodRadio,
                blurb: "Straightforward, durable handsets that cover the everyday communication needs of facility and event teams.",
            },
        ],
    },
    {
        name: "Tuya",
        slug: "tuya",
        category: "Smart Home",
        tagline: "Home automation, intruder detection & smart locks in one ecosystem",
        description:
            "Tuya powers the smart home side of our residential installs — connecting locks, sensors and automation into a single app, so clients get intruder detection, access and everyday convenience without juggling multiple systems.",
        products: [
            {
                name: "Smart Door Locks",
                image: IMG.heroLock,
                blurb: "App, PIN, fingerprint or card entry with real-time access logs — a popular upgrade on our residential and estate installs.",
            },
            {
                name: "Home Automation Hub",
                image: IMG.aboutTeam,
                blurb: "Ties lighting, sensors and locks into one app, with automations and scenes clients can set up themselves after handover.",
            },
            {
                name: "Wireless Intrusion Sensors",
                image: IMG.aboutHandshake,
                blurb: "Door, window and motion sensors that feed straight into the same app as the locks and automation — one system, one login.",
            },
        ],
    },
    {
        name: "Texecom",
        slug: "texecom",
        category: "Intruder Detection",
        tagline: "Premier-grade intruder alarm systems, built for reliability",
        description:
            "Texecom gives us a step up for higher-spec intruder detection projects — control panels and sensors known for low false-alarm rates and long-range wireless performance, popular on both commercial sites and premium residential installs.",
        products: [
            {
                name: "Premier Elite Control Panels",
                image: IMG.heroLock,
                blurb: "Scalable hybrid panels supporting wired and wireless zones, from single homes to multi-area commercial sites.",
            },
            {
                name: "Ricochet Wireless Sensors",
                image: IMG.aboutTeam,
                blurb: "Mesh-networked wireless detectors that relay signal through each other, giving reliable coverage even in large or awkward buildings.",
            },
        ],
    },
];

export const BRAND_PARTNERS = BRAND_DATA.map((b) => ({
    ...b,
    logo: logoBySlug[b.slug],
}));