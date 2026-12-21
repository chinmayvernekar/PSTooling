/**
 * Seeds Sanity with all existing website text, structure, categories, projects, and images.
 * Usage:
 *   1. Set SANITY_STUDIO_PROJECT_ID, SANITY_STUDIO_DATASET=production, and SANITY_API_TOKEN (Editor/Admin token)
 *   2. Run: npm run seed
 */
import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import {createClient} from '@sanity/client'

const require = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const studioDir = path.resolve(__dirname, '..')
const siteRoot = path.resolve(studioDir, '..')

// Load studio/.env if present
const envPath = path.join(studioDir, '.env')
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
    }
  }
}

let client
let projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'buarbtc0'
let dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const token = process.env.SANITY_API_TOKEN

if (token) {
  client = createClient({
    projectId,
    dataset,
    apiVersion: '2024-10-01',
    token,
    useCdn: false,
  })
} else {
  // When invoked via `npx sanity exec scripts/seed-sanity.mjs --with-user-token`
  const {getCliClient} = require('sanity/cli')
  client = getCliClient({apiVersion: '2024-10-01'})
  projectId = client.config().projectId
  dataset = client.config().dataset
}

const assetCache = new Map()

async function uploadLocalImage(relPath) {
  if (assetCache.has(relPath)) return assetCache.get(relPath)
  const fullPath = path.join(siteRoot, relPath)
  if (!fs.existsSync(fullPath)) {
    console.warn('Missing local image:', relPath)
    return null
  }
  const filename = path.basename(relPath)
  const asset = await client.assets.upload('image', fs.createReadStream(fullPath), {filename})
  const ref = {_type: 'image', asset: {_type: 'reference', _ref: asset._id}}
  assetCache.set(relPath, ref)
  console.log('  Uploaded:', relPath)
  return ref
}

async function uploadRemoteImage(url, filename) {
  if (assetCache.has(url)) return assetCache.get(url)
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    const asset = await client.assets.upload('image', buf, {filename})
    const ref = {_type: 'image', asset: {_type: 'reference', _ref: asset._id}}
    assetCache.set(url, ref)
    console.log('  Imported remote asset:', filename)
    return ref
  } catch (err) {
    console.warn('  Could not fetch remote image:', url, err.message)
    return null
  }
}

async function run() {
  console.log(`Seeding Sanity project ${projectId} (${dataset})...`)

  // 1. Global settings
  const logoImg = await uploadLocalImage('assets/images/logo.svg')
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    ...(logoImg ? {logo: logoImg} : {}),
    brandTitle: 'PRO CADCAM Services',
    brandSub: 'P S Toolings',
    brandTagline: 'Imagine · Think · Create',
    headerCtaLabel: 'Request a quote',
    email: 'prakash@procadindia.com',
    phones: ['+91 98200 79110', '+91 87795 35340'],
    address: '32, Gilbert Compound, Durga Mandir Road, Kherani, Sakinaka, Andheri East, Mumbai 400072',
    copyrightText: '© 2026 Pro CADCAM Services. All rights reserved.',
  })

  // 2. Home Page
  const homeHeroImg = await uploadRemoteImage(
    'https://static.wixstatic.com/media/8246d9_6c8a10e91a4a42e3a15fe016a1922523~mv2.jpg/v1/fit/w_1280,h_960,q_85,enc_avif,quality_auto/8246d9_6c8a10e91a4a42e3a15fe016a1922523~mv2.jpg',
    'home-hero-cnc.jpg',
  )
  const homeProofImg = await uploadRemoteImage(
    'https://static.wixstatic.com/media/8246d9_a4df90b684cc4119847a4253dcae8d1a~mv2.jpg/v1/fill/w_800,h_800,al_c,q_85,enc_avif,quality_auto/8246d9_a4df90b684cc4119847a4253dcae8d1a~mv2.jpg',
    'home-proof-component.jpg',
  )
  await client.createOrReplace({
    _id: 'homePage',
    _type: 'homePage',
    heroEyebrow: 'Precision engineering · Mumbai, India',
    heroHeadlinePrefix: 'Ideas engineered into',
    heroHeadlineAccent: 'reality.',
    heroCopy:
      'From the first CAD concept to precision tooling and production-ready parts, PS Toolings brings the entire manufacturing journey under one roof.',
    ...(homeHeroImg ? {heroImage: homeHeroImg} : {}),
    heroVisualLabel: 'CNC / TOOLING / COMPONENTS',
    heroBadgeNumber: '01',
    heroBadgeText: 'Design to production',
    heroMetrics: [
      {_key: 'm1', value: '2006', label: 'Engineering roots'},
      {_key: 'm2', value: '7–15', label: 'Days for typical rapid tools'},
      {_key: 'm3', value: '5-Axis', label: 'CAM programming capability'},
    ],
    capKicker: '01 / Capability stack',
    capMeta: 'Design · Tooling · Production',
    capHeadlinePrefix: 'One engineering partner.',
    capHeadlineAccent: 'Every critical step.',
    capIntro:
      'We eliminate handoffs between design, toolroom and manufacturing—so your ideas reach the market with fewer compromises and more control.',
    capabilityCards: [
      {_key: 'c1', number: '01', title: 'Product design & development', description: 'Research-led concept development, CAD, prototypes and DFM thinking.', link: 'services.html#design'},
      {_key: 'c2', number: '02', title: 'Injection mold making', description: 'Precision mold engineering, new builds, modifications and recovery.', link: 'services.html#molds'},
      {_key: 'c3', number: '03', title: 'Rapid pilot tooling', description: 'Fast, practical tooling for testing, early production and market entry.', link: 'services.html#rapid'},
      {_key: 'c4', number: '04', title: 'Precision components', description: 'CNC milled, turned and molded parts in demanding materials.', link: 'services.html#components'},
    ],
    statementKicker: 'Imagine / Think / Create',
    statementHeadlinePrefix: 'Not a machine shop.',
    statementHeadlineAccent: 'A problem-solving toolroom.',
    statementCopy:
      'PS Toolings works at the intersection of design intent and manufacturing reality. Our shop-floor knowledge means complex ideas are engineered for the way they will actually be made.',
    statementButtonLabel: 'Meet PS Toolings',
    workflowKicker: '02 / Our method',
    workflowMeta: '5-Stage Engineering Loop',
    workflowHeadlinePrefix: 'Built around the',
    workflowHeadlineAccent: 'real-world use case.',
    workflowSteps: [
      {_key: 'w1', number: '01', title: 'Empathise', description: 'Understand the operational environment and user challenge.', foot: 'Discovery'},
      {_key: 'w2', number: '02', title: 'Define', description: 'Set requirements, tolerances and material constraints.', foot: 'Specification'},
      {_key: 'w3', number: '03', title: 'Ideate', description: 'Explore CAD-led concepts and practical solutions.', foot: 'CAD Concepts'},
      {_key: 'w4', number: '04', title: 'Prototype', description: 'Build iterations for form, fit and process validation.', foot: 'Iteration'},
      {_key: 'w5', number: '05', title: 'Test', description: 'Validate for performance, manufacture and market.', foot: 'Validation'},
    ],
    ...(homeProofImg ? {proofImage: homeProofImg} : {}),
    proofImageAlt: 'Precision-machined component',
    proofTag: 'PS / 2026',
    proofKicker: '03 / Built for critical work',
    proofHeadlinePrefix: 'When replacement is not an',
    proofHeadlineAccent: 'option.',
    proofCopy:
      'We machine precision components and develop indigenous spares for engineering, FMCG, defence and aerospace applications—shortening downtime and replacing long import cycles.',
    proofBullets: [
      'Aluminium, special alloys, stainless steel, titanium & Inconel',
      'Engineering plastics including Delrin, Teflon, PVC & nylon',
      'Samples or drawings transformed into production-ready parts',
    ],
    ctaText: 'Have a part, tool or product in mind?',
    ctaButtonLabel: 'Let’s engineer it',
  })

  // 3. About Page
  const aboutHeroImg = await uploadRemoteImage(
    'https://static.wixstatic.com/media/8246d9_24218ff956c0409491ba9ac719803b25~mv2.jpg/v1/fill/w_1800,h_850,al_c,q_85,enc_avif,quality_auto/8246d9_24218ff956c0409491ba9ac719803b25~mv2.jpg',
    'about-hero.jpg',
  )
  await client.createOrReplace({
    _id: 'aboutPage',
    _type: 'aboutPage',
    ...(aboutHeroImg ? {heroImage: aboutHeroImg} : {}),
    heroEyebrow: 'About PRO CADCAM Services',
    heroHeadlinePrefix: 'Experience where',
    heroHeadlineAccent: 'it matters most.',
    heroSubtitle: 'Engineering insight built from the manufacturing shop floor upward.',
    storyKicker: 'Our story / Since 2006',
    storyHeadlinePrefix: 'Design thinking.',
    storyHeadlineAccent: 'Toolroom discipline.',
    storyParagraphs: [
      'PS Toolings began in October 2006 as Pro CADCAM Services, providing 3D design, product design, reverse engineering, CAM programming up to five axes, 2D drafting, CNC machining and software training.',
      'Today, PS Toolings is a precision mold maker and supplier of injection-molded, CNC-machined components. We take on complex tooling challenges—new builds, modification work, production recovery and the engineering decisions that make the difference between an attractive model and a reliable product.',
      'Our work is led by Prakash Shetty, a mechanical engineer whose career began in the Godrej & Boyce toolroom and aerospace component manufacturing. That practical foundation is what keeps every PS Toolings solution grounded in manufacturability.',
    ],
    valuesKicker: 'What guides us',
    valuesHeadlinePrefix: 'Principles forged on',
    valuesHeadlineAccent: 'the shop floor.',
    valuesIntro: 'Three operating commitments behind every mold, fixture, and production part.',
    valuesCards: [
      {_key: 'v1', number: '01', title: 'Own the outcome', description: 'We think across the full workflow—from intent and materials to tooling, process and final part.', foot: 'Full-workflow accountability'},
      {_key: 'v2', number: '02', title: 'Build for reality', description: 'Every proposal is shaped by manufacturing constraints, performance and repeatability.', foot: 'Precision & repeatability'},
      {_key: 'v3', number: '03', title: 'Keep improving', description: 'We continually upgrade technologies and processes to meet changing needs.', foot: 'Continuous capability growth'},
    ],
    missionKicker: 'Our mission',
    missionQuote: '“To become the preferred partner for converting ideas and concepts into actual products.”',
    missionSubtext: 'One point of contact for ideation, conceptualisation, product design, tooling and part manufacturing.',
    timelineKicker: 'The path',
    timelineHeadlinePrefix: 'Two decades of',
    timelineHeadlineAccent: 'toolroom evolution.',
    timelineSpan: '2006 — Today · Mumbai',
    timelineMilestones: [
      {_key: 't1', year: '2006', indexLabel: '01 / Foundation', title: 'Pro CADCAM Services', description: 'Design, CAD/CAM, reverse engineering and CNC expertise established in Mumbai.', tags: ['CAD/CAM', 'Reverse Engineering', 'CNC'], isCurrent: false},
      {_key: 't2', year: '2010', indexLabel: '02 / Expansion', title: 'Precision tooling & molding', description: 'A dedicated precision tooling and injection-molded component practice takes shape.', tags: ['Mold Making', 'Injection Molding'], isCurrent: false},
      {_key: 't3', year: 'Today', indexLabel: '03 / End-to-End', title: 'One partner, end to end', description: 'Products, tools and precision parts delivered for demanding industrial applications.', tags: ['Design', 'Tooling', 'Production'], isCurrent: true},
    ],
    ctaText: 'Need an engineering partner who understands the workshop?',
    ctaButtonLabel: 'Start a conversation',
  })

  // 4. Services Page (with all 5 carousels)
  const servicesHeroVisual = await uploadRemoteImage(
    'https://static.wixstatic.com/media/8246d9_c7812a81c6b84a7883734f2593a048b3~mv2.gif/v1/fill/w_1600,h_850,al_c,q_85,enc_avif,quality_auto/8246d9_c7812a81c6b84a7883734f2593a048b3~mv2.gif',
    'services-design-process.gif',
  )

  const slideDefs = {
    design: [
      {file: 'assets/images/content/product-design.jpg', alt: 'CAD wireframe to CNC aluminum prototype', caption: 'Concept ideation, 3D CAD modelling and manufacturable prototype validation'},
      {file: 'assets/images/showcase/general-engineering/blower.jpg', alt: '3D CAD assembly of an industrial blower housing', caption: 'Industrial blower housing 3D CAD assembly and airflow geometry'},
      {file: 'assets/images/showcase/white-goods/front-body-cabinet.jpg', alt: '3D CAD model of an appliance front body cabinet', caption: 'Thin-wall appliance enclosure design engineered for moldability'},
      {file: 'assets/images/showcase/electrical/eolr.jpg', alt: '3D CAD model of an electrical enclosure assembly', caption: 'Multi-feature electrical housing CAD design and rib engineering'},
    ],
    molds: [
      {file: 'assets/images/content/injection-mold-pro.jpg', alt: 'Precision CNC-machined hardened tool-steel mold halves', caption: 'Precision core and cavity mold engineering for repeatable production'},
      {file: 'assets/images/showcase/molds/cam-tools-01.jpg', alt: '3D CAD injection mold base assembly', caption: '3D core & cavity mold base CAD assembly with cooling and ejection'},
      {file: 'assets/images/content/injection-mold.jpeg', alt: 'Hardened steel multi-cavity injection mold plate', caption: 'Multi-cavity hardened tool-steel mold assembly with threaded cores'},
      {file: 'assets/images/showcase/molds/lens-insert.jpg', alt: 'Precision machined optical reflector mold insert', caption: 'Precision-machined optical lens mold insert detail'},
    ],
    molding: [
      {file: 'assets/images/content/injection-molding-pro.jpg', alt: 'Injection molded polymer housings and POM gears', caption: 'Production-ready injection-molded components across engineering resins'},
      {file: 'assets/images/showcase/white-goods/toweldispenser.jpg', alt: 'Injection molded white ABS towel dispenser housing', caption: 'Gloss-finished ABS appliance housing molded and supplied to spec'},
      {file: 'assets/images/content/molded-part.jpeg', alt: 'Precision injection molded blue polymer caps', caption: 'High-volume precision-threaded polymer closures'},
      {file: 'assets/images/portfolio/image40.jpeg', alt: 'Injection molded chair back with in-mold labelling', caption: 'Two-tone and in-mold labelled precision furniture component'},
    ],
    rapid: [
      {file: 'assets/images/content/rapid-tooling-pro.jpg', alt: 'Rapid pilot mold insert block with color swatches', caption: 'Rapid modular tooling with molded test parts and resin color validation'},
      {file: 'assets/images/portfolio/image28.jpeg', alt: 'CNC machined LH and RH family tool cavity block', caption: 'Rapid LH + RH family tool insert geometry for pilot runs'},
      {file: 'assets/images/content/precision-assembly.jpeg', alt: 'Precision machined multi-cavity pilot mold plate', caption: 'Multi-cavity CNC-machined pilot mold plate for fast validation'},
      {file: 'assets/images/showcase/general-engineering/top-bottom-casing.jpg', alt: '3D CAD top and bottom enclosure casing design', caption: 'Top and bottom pilot enclosure parts validated before full production'},
    ],
    components: [
      {file: 'assets/images/showcase/components/heatsink.jpg', alt: 'Precision CNC-machined aluminium finned heatsink', caption: 'CNC-machined aluminium heatsink for thermal management'},
      {file: 'assets/images/showcase/components/biscuit-shaft.jpg', alt: 'CNC machined helical stainless steel shaft', caption: 'Multi-axis CNC-machined stainless helical industrial shaft'},
      {file: 'assets/images/showcase/components/swashset.jpg', alt: 'Precision machined industrial swash plate assemblies', caption: 'Precision-machined metal and elastomer swash plate assemblies'},
      {file: 'assets/images/showcase/components/lobes-biscuits.jpg', alt: 'CNC milled splined stainless steel rotary lobes', caption: 'Custom CNC-milled rotary lobes and splined machine spares'},
    ],
  }

  const buildSlides = async (items) => {
    const out = []
    for (let i = 0; i < items.length; i++) {
      const img = await uploadLocalImage(items[i].file)
      if (img) {
        out.push({
          _key: `sl-${i + 1}`,
          _type: 'mediaImage',
          image: img,
          alt: items[i].alt,
          caption: items[i].caption,
        })
      }
    }
    return out
  }

  await client.createOrReplace({
    _id: 'servicesPage',
    _type: 'servicesPage',
    heroEyebrow: 'Engineering capabilities',
    heroHeadlinePrefix: 'From a blank screen to a',
    heroHeadlineAccent: 'finished part.',
    heroSubtitle: 'A connected service stack for teams that need to move with certainty.',
    heroVisualBarLeft: '01 / WORKFLOW',
    heroVisualBarRight: 'EMPATHISE → TEST',
    ...(servicesHeroVisual ? {heroVisualImage: servicesHeroVisual} : {}),
    sections: [
      {
        _key: 'sec-design',
        anchorId: 'design',
        number: '01',
        title: 'Product design & development',
        headlinePrefix: 'Imagine. Think.',
        headlineAccent: 'Create.',
        description:
          'We turn a concept or idea into an efficient, manufacturable product. The work begins with the end user and moves through design definition, ideation, prototype development and testing.',
        bullets: [
          'Concept development and product design',
          '3D modelling, 2D drafting and reverse engineering',
          'Design for manufacture, prototypes and validation',
        ],
        barLeft: '01 / DESIGN → PROTOTYPE',
        barRight: 'CAD · DFM · REVERSE ENGINEERING',
        slides: await buildSlides(slideDefs.design),
      },
      {
        _key: 'sec-molds',
        anchorId: 'molds',
        number: '02',
        title: 'Plastic injection mold making',
        headlinePrefix: 'Art meets',
        headlineAccent: 'repeatability.',
        description:
          'Precision molds engineered for the actual production environment. We support new builds, modification work, troubleshooting and recovery of tooling issues.',
        bullets: [
          'CAD/CAM, CNC, EDM and inspection-led workflow',
          'Complex mold engineering and production troubleshooting',
          'Plastic molded components across a variety of resins',
        ],
        barLeft: '02 / TOOLROOM ENGINEERING',
        barRight: 'CAD/CAM · CNC · EDM · INSPECTION',
        slides: await buildSlides(slideDefs.molds),
      },
      {
        _key: 'sec-molding',
        anchorId: 'molding',
        number: '03',
        title: 'Part production',
        headlinePrefix: 'Plastic injection',
        headlineAccent: 'molding.',
        description:
          'Production-ready molded parts for validated designs, from short pilot runs through repeat production. Our molding capability stays closely connected to the tooling team for faster problem solving.',
        bullets: [
          '140T × 2 and 180T injection molding machines',
          'Controlled production support and part inspection',
          'Practical handover from mold trial to molded component',
        ],
        barLeft: '03 / PART PRODUCTION',
        barRight: '140T × 2 · 180T × 1 PRESSES',
        slides: await buildSlides(slideDefs.molding),
      },
      {
        _key: 'sec-rapid',
        anchorId: 'rapid',
        number: '04',
        title: 'Rapid / soft / pilot tooling',
        headlinePrefix: 'Test fast.',
        headlineAccent: 'Launch smarter.',
        description:
          'When time-to-market is critical, rapid tools help prove functionality, manufacturability, reliability and color selection before a large tooling commitment.',
        bullets: [
          'Typical 100 × 100 mm tools in 7–15 days',
          'Soft tooling up to 500 × 500 × 200 mm in around 30 days',
          'Pilot tooling in P20, 1.2311 or 1.2738 for initial production lots',
        ],
        barLeft: '04 / RAPID → PILOT',
        barRight: 'P20 · 1.2311 · 1.2738 TOOLING',
        slides: await buildSlides(slideDefs.rapid),
      },
      {
        _key: 'sec-components',
        anchorId: 'components',
        number: '05',
        title: 'Precision / molded components',
        headlinePrefix: 'Built to keep',
        headlineAccent: 'operations moving.',
        description:
          'We manufacture CNC-milled, CNC-turned and injection-molded components for defence, aerospace, engineering and machine applications. Existing samples and drawings become reliable local parts.',
        bullets: [
          'Aluminium, alloy steels, titanium, Inconel, brass & bronze',
          'Delrin, Teflon, PVC, nylon and silicone elastomers',
          'Machine spares including POM gears and swash plates',
        ],
        barLeft: '05 / PRECISION COMPONENTS',
        barRight: 'CNC MILLED · TURNED · MOLDED',
        slides: await buildSlides(slideDefs.components),
      },
    ],
    resultsKicker: 'Engineering that answers practical pressure',
    resultsStats: [
      {_key: 'r1', value: '30 days', label: 'For substantial soft tools'},
      {_key: 'r2', value: '500 mm', label: 'Square rapid-tool footprint'},
      {_key: 'r3', value: '∞', label: 'Ideas worth making'},
    ],
    ctaText: 'Your brief can start with a sketch, sample or CAD file.',
    ctaButtonLabel: 'Request a quote',
  })

  // 5. Infrastructure Page
  const infraHeroImg = await uploadRemoteImage(
    'https://static.wixstatic.com/media/8246d9_d55d79b837fa4dcbbc5de5de3e5ee301~mv2.jpg/v1/fill/w_1800,h_850,al_c,q_85,enc_avif,quality_auto/1___VMX24i-XP-Angle_edited.jpg',
    'infra-hero.jpg',
  )
  const cncImg = await uploadLocalImage('assets/images/content/cnc-machine.jpg')
  const galMoldImg = await uploadLocalImage('assets/images/content/injection-mold-pro.jpg')
  const galMoldingImg = await uploadLocalImage('assets/images/content/injection-molding-pro.jpg')
  await client.createOrReplace({
    _id: 'infrastructurePage',
    _type: 'infrastructurePage',
    ...(infraHeroImg ? {heroImage: infraHeroImg} : {}),
    heroEyebrow: 'Shop-floor capability',
    heroHeadlinePrefix: 'Capacity with',
    heroHeadlineAccent: 'control.',
    heroSubtitle: 'Machines selected for precision, paired with a workflow built for dependable delivery.',
    introKicker: '01 / Equipment',
    introMeta: 'In-House Toolroom · Mumbai',
    introHeadlinePrefix: 'Capability that starts',
    introHeadlineAccent: 'on the shop floor.',
    introCopy:
      'Our CNC, EDM and support equipment gives the team the flexibility to tackle precise cavity work, complex components and larger stock removal in-house.',
    metrics: [
      {_key: 'im1', label: 'Peak spindle', value: '20,000 RPM', subtext: 'High-speed contouring'},
      {_key: 'im2', label: 'Max travel', value: '1,100 × 650 mm', subtext: 'Cosmos CVM1160 envelope'},
      {_key: 'im3', label: 'EDM & CNC', value: '5 Machines', subtext: 'Hurco, Cosmos, Electronica & Vinpak'},
      {_key: 'im4', label: 'Molding presses', value: '140T – 200T', subtext: '3 Precimold injection units'},
    ],
    tableBarLeft: 'EQUIPMENT SCHEDULE · IN-HOUSE CAPACITY',
    tableBarRight: '7 CORE PRODUCTION UNITS',
    equipmentRows: [
      {_key: 'eq1', machine: 'Hurco VMX4', make: 'Hurco', travel: '610 × 510 × 610', tableSize: '738 × 510', spindle: '12,000 RPM', qty: '1', application: 'High-speed, high-torque cavity milling'},
      {_key: 'eq2', machine: 'Hurco VM10 / VM10i', make: 'Hurco', travel: '660 × 406 × 508', tableSize: '762 × 406', spindle: '10,000–20,000 RPM', qty: '1', application: 'Precision machining & high-speed contouring'},
      {_key: 'eq3', machine: 'Cosmos CVM1160', make: 'Cosmos', travel: '1,100 × 650 × 600', tableSize: '1,250 × 600', spindle: '8,000 RPM', qty: '1', application: 'Large-scale heavy stock removal'},
      {_key: 'eq4', machine: 'Spark EDM', make: 'Electronica', travel: '300 × 400 × 500', tableSize: '300 × 400', spindle: '—', qty: '1', application: 'Spark erosion for sharp internal geometry'},
      {_key: 'eq5', machine: 'EDM', make: 'Vinpak', travel: '400 × 400 × 550', tableSize: '400 × 400', spindle: '—', qty: '1', application: 'Spark erosion for sharp internal geometry'},
      {_key: 'eq6', machine: 'Precimold 140T', make: 'Precimold', travel: '—', tableSize: '—', spindle: '—', qty: '2 nos', application: 'Injection molding'},
      {_key: 'eq7', machine: 'Precimold 180T', make: 'Precimold', travel: '—', tableSize: '—', spindle: '—', qty: '1 no', application: 'Injection molding'},
    ],
    supportEquipment: [
      'Surface grinding',
      'Radial drilling',
      '2 × bench drills',
      'ACE 500 CNC lathe',
      '140T × 2 and 180T injection molding machines',
    ],
    controlKicker: '02 / Control systems',
    controlHeadlinePrefix: 'Toolpaths are only as good as their',
    controlHeadlineAccent: 'execution.',
    controlCopy:
      'The Hurco WinMax control platform supports both conversational programming and complex CAM-generated G-code. Native solid-model import helps the operator work directly with part geometry at the machine.',
    controlPills: ['Conversational + NC', 'Solid-Model Import'],
    machineBarLeft: '02 / CNC PLATFORM',
    machineBarRight: 'HURCO VMX24i · WINMAX®',
    ...(cncImg ? {machineImage: cncImg} : {}),
    machineImageAlt: 'Hurco CNC machining centre in the Pro CADCAM Services facility',
    machineCaptionLeft: 'HURCO / CNC VMC',
    machineCaptionRight: 'DUAL-SCREEN WINMAX CONTROL',
    galleryCards: [
      {
        _key: 'gc1',
        barLeft: 'TOOLROOM · CNC & EDM',
        barRight: 'CORE & CAVITY PRECISION',
        ...(galMoldImg ? {image: galMoldImg} : {}),
        alt: 'Precision CNC-machined hardened steel injection mold halves',
        caption: 'CNC machining & precision mold tooling capability',
      },
      {
        _key: 'gc2',
        barLeft: 'MOLDING · 140T × 2 & 180T × 1',
        barRight: 'PART PRODUCTION',
        ...(galMoldingImg ? {image: galMoldingImg} : {}),
        alt: 'Injection molded engineering polymer components and press platen',
        caption: 'Injection molding capacity — 140T × 2 and 180T × 1',
      },
    ],
    surfaceKicker: '03 / Surface intelligence',
    surfaceMeta: 'WinMax® Motion Control',
    surfaceHeadlinePrefix: 'Precision is not',
    surfaceHeadlineAccent: 'just a measurement.',
    surfaceCards: [
      {_key: 'sc1', number: '01', title: 'UltiMotion', description: 'A dynamic motion-control approach that evaluates toolpaths ahead of time to minimise vibration through complex geometry.', foot: 'Look-ahead path optimization'},
      {_key: 'sc2', number: '02', title: 'Surface finish quality', description: 'Control settings that prioritise finish quality across servo, cornering, acceleration and jerk behaviour for smoother cavities.', foot: 'Servo & cornering control'},
    ],
    ctaText: 'Send us the part, tool or production challenge.',
    ctaButtonLabel: 'Talk to our team',
  })

  // 6. Materials Page
  const matHeroImg = await uploadRemoteImage(
    'https://static.wixstatic.com/media/8246d9_6acac2cb23e6452ebd55fa6b09bff178~mv2.jpg/v1/fit/w_1200,h_1100,q_80,enc_avif,quality_auto/8246d9_6acac2cb23e6452ebd55fa6b09bff178~mv2.jpg',
    'materials-hero.jpg',
  )
  await client.createOrReplace({
    _id: 'materialsPage',
    _type: 'materialsPage',
    ...(matHeroImg ? {heroImage: matHeroImg} : {}),
    heroEyebrow: 'Technical resource',
    heroHeadlinePrefix: 'Choose material with',
    heroHeadlineAccent: 'intent.',
    heroSubtitle: 'A practical comparison of commonly used pre-hardened mold steels.',
    introKicker: 'P20 family / overview',
    introHeadlinePrefix: 'Steel selection shapes',
    introHeadlineAccent: 'every downstream result.',
    introCopy:
      'Cooling efficiency, service life, dimensional accuracy and surface finish all begin with the right base material. We specify tooling steel around your part, resin, cavity geometry and production plan.',
    tableBarLeft: 'MOLD STEEL COMPARISON · P20 SERIES',
    tableBarRight: 'DIN 1.2311 · 1.2312 · 1.2738',
    comparisonRows: [
      {_key: 'mr1', property: 'Key alloying element', din12311: 'Cr-Mo', din12312: 'Cr-Mo + sulfur', din12738: 'Cr-Mo + nickel'},
      {_key: 'mr2', property: 'Pre-hardened state', din12311: '28–32 HRC', din12312: '28–32 HRC', din12738: '30–38 HRC'},
      {_key: 'mr3', property: 'Machinability', din12311: 'Good', din12312: 'Excellent', din12738: 'Good, slightly slower'},
      {_key: 'mr4', property: 'Polishability', din12311: 'Good', din12312: 'Poor', din12738: 'Excellent'},
      {_key: 'mr5', property: 'Weldability', din12311: 'Good', din12312: 'Very poor', din12738: 'Good'},
      {_key: 'mr6', property: 'Through-hardness size', din12311: 'Up to 400 × 300 mm', din12312: 'Up to 400 × 300 mm', din12738: 'Up to 600 × 500 mm'},
      {_key: 'mr7', property: 'Thermal conductivity', din12311: '~30 W/(m·K)', din12312: '~30 W/(m·K)', din12738: '20–24 W/(m·K)'},
    ],
    cardsKicker: 'Material in context',
    materialCards: [
      {_key: 'mc1', grade: 'DIN 1.2312 · P20 + S', title: 'Optimised for material removal', description: 'Higher sulphur promotes easy, self-breaking chips and fast machining. It is most useful where speed matters more than cosmetic cavity finish; sulphide inclusions reduce polishability and make welding repairs more difficult.', tag: 'High machinability · Fast roughing'},
      {_key: 'mc2', grade: 'DIN 1.2738 · P20 + Ni', title: 'Built for high-fidelity molding', description: 'Nickel improves through-hardening, polishability and dimensional stability in larger blocks. It is a strong choice when part finish, abrasive materials or longer mold life demand more from the steel.', tag: 'High polish · Deep through-hardness'},
    ],
    calloutKicker: 'Specify with confidence',
    calloutHeadlinePrefix: 'The best mold steel is the one that',
    calloutHeadlineAccent: 'matches the production reality.',
    calloutCopy:
      'Let’s evaluate resin, part geometry, surface target, cycle expectation and tool-life requirements together—before material decisions become costly changes.',
    calloutButtonLabel: 'Discuss your tooling',
  })

  // 7. Portfolio Page + Categories + Projects
  const portHeroImg = await uploadLocalImage('assets/images/portfolio/image2.jpeg')
  await client.createOrReplace({
    _id: 'portfolioPage',
    _type: 'portfolioPage',
    ...(portHeroImg ? {heroImage: portHeroImg} : {}),
    heroEyebrow: 'Selected work',
    heroHeadlinePrefix: 'Designed for the',
    heroHeadlineAccent: 'real world.',
    heroSubtitle:
      'A selection of product, tooling and component work delivered across industrial, automotive, electrical and consumer applications.',
    sectorKicker: 'Browse by sector',
    introKicker: 'Project catalogue',
    introHeadlinePrefix: 'From the first brief',
    introHeadlineAccent: 'to the finished part.',
    introCopy:
      'Every project brings practical tooling and manufacturing knowledge to the original product requirement. Hover a photograph to read the project notes from the portfolio review.',
    ctaText: 'Want your project to be the next one here?',
    ctaButtonLabel: 'Start a conversation',
  })

  const categoriesSeed = [
    {slug: 'white-goods', title: 'White Goods', cover: 'assets/images/showcase/white-goods/toweldispenser.jpg', description: 'Consumer appliances and daily-use product housings.', order: 1},
    {slug: 'electrical', title: 'Electrical', cover: 'assets/images/showcase/electrical/eolr.jpg', description: 'Durable electrical enclosures and component systems.', order: 2},
    {slug: 'automotive', title: 'Automotive', cover: 'assets/images/portfolio/image37.jpeg', description: 'Automotive tooling, trim and production components.', order: 3},
    {slug: 'general-engineering', title: 'General Engineering', cover: 'assets/images/showcase/general-engineering/blower.jpg', description: 'Purpose-built parts for industrial applications.', order: 4},
    {slug: 'toys', title: 'Toys', cover: 'assets/images/showcase/toys/doctor-set-kit.jpg', description: 'Detailed consumer-product and toy tooling.', order: 5},
    {slug: 'furniture', title: 'Furniture', cover: 'assets/images/portfolio/image40.jpeg', description: 'Furniture fittings, forms and molded details.', order: 6},
    {slug: 'medical', title: 'Medical', cover: 'assets/images/portfolio/image9.jpeg', description: 'Sanitary and medical-adjacent product assemblies.', order: 7},
  ]

  for (const c of categoriesSeed) {
    const coverImage = await uploadLocalImage(c.cover)
    await client.createOrReplace({
      _id: `cat-${c.slug}`,
      _type: 'portfolioCategory',
      title: c.title,
      slug: {_type: 'slug', current: c.slug},
      description: c.description,
      ...(coverImage ? {coverImage} : {}),
      order: c.order,
    })
  }

  const projectsSeed = [
    {id: 'proj-towel-dispenser', title: 'Towel dispenser', sector: 'cat-white-goods', badge: 'Product development', desc: 'Product design. All parts molds developed. Molded part supply.', img: 'assets/images/portfolio/image2.jpeg', catOnly: false, order: 1},
    {id: 'proj-hand-dryer', title: 'Hand dryer', sector: 'cat-white-goods', badge: 'Injection tooling', desc: 'All plastic parts molds for PC and PCGF30. Supply of molded components.', img: 'assets/images/portfolio/image3.jpeg', catOnly: false, order: 2},
    {id: 'proj-board-game', title: 'Board game cubes', sector: 'cat-toys', badge: 'Consumer product', desc: 'Product design. 4 cavity injection mold. Supply of parts. High quality fit and finish required.', img: 'assets/images/portfolio/image4.jpeg', catOnly: false, order: 3},
    {id: 'proj-reflector', title: 'Reflector mold for lighting', sector: 'cat-electrical', badge: 'Lighting tooling', desc: 'Reflector mold for lighting. Image: mold insert.', img: 'assets/images/portfolio/image5.jpeg', catOnly: false, order: 4},
    {id: 'proj-sanitiser', title: 'Automatic sanitiser dispenser', sector: 'cat-medical', badge: 'Product to production', desc: 'Auto sanitiser dispenser for Germany. Product design, tool development and molded part supply.', img: 'assets/images/portfolio/image6.jpeg', catOnly: false, order: 5},
    {id: 'proj-scanfit', title: 'ScanFit assemblies', sector: 'cat-medical', badge: 'Assembly tooling', desc: 'ScanFit assemblies. All part molds done by PS Toolings.', img: 'assets/images/portfolio/image9.jpeg', catOnly: false, order: 6},
    {id: 'proj-nylon-gf', title: 'Nylon 66 GF35FR component', sector: 'cat-electrical', badge: 'Electrical', desc: 'Electrical component. Nylon 66 GF35FR. Part size 550 x 300 x 310 mm.', img: 'assets/images/portfolio/image11.jpeg', catOnly: false, order: 7},
    {id: 'proj-ev-charger', title: 'EV charger parts', sector: 'cat-electrical', badge: 'Electrical mobility', desc: 'EV charger parts in ABS + PC + FR.', img: 'assets/images/portfolio/image22.jpeg', catOnly: false, order: 8},
    {id: 'proj-lh-rh-family', title: 'LH + RH family tool', sector: 'cat-automotive', badge: 'Family tooling', desc: 'LH + RH family tool. Molding material ABS + PC + FR. Mold size 760 x 360 x 420 mm.', img: 'assets/images/portfolio/image28.jpeg', catOnly: false, order: 9},
    {id: 'proj-activa-silencer', title: 'Honda Activa silencer cover', sector: 'cat-automotive', badge: 'Automotive', desc: 'Silencer cover for Honda Activa. Injection mold developed with etched detailing.', img: 'assets/images/portfolio/image37.jpeg', catOnly: false, order: 10},
    {id: 'proj-air-filter', title: 'Air filter tooling', sector: 'cat-automotive', badge: 'Automotive', desc: 'Air filter for two wheelers. Paper is insert molded during the molding process.', img: 'assets/images/portfolio/image39.jpeg', catOnly: false, order: 11},
    {id: 'proj-chair-iml', title: 'Chair back with IML', sector: 'cat-furniture', badge: 'Furniture', desc: 'Chair back mold with IML. Injection mold for a chair back that snap fits into the plastic chair.', img: 'assets/images/portfolio/image40.jpeg', catOnly: false, order: 12},
    {id: 'proj-pc-chair', title: 'PC chair back inserts', sector: 'cat-furniture', badge: 'Furniture', desc: 'PC transparent back inserts for a plastic chair.', img: 'assets/images/portfolio/image41.jpeg', catOnly: false, order: 13},
    {id: 'proj-table-leg', title: 'Centre table leg tool', sector: 'cat-furniture', badge: 'Furniture', desc: 'Leg mold for a centre table. Four cavity leg mold.', img: 'assets/images/portfolio/image43.jpeg', catOnly: false, order: 14},
    {id: 'proj-blower', title: 'Industrial blower housing', sector: 'cat-general-engineering', badge: 'General engineering', desc: 'Purpose-built blower housing CAD & mold development.', img: 'assets/images/showcase/general-engineering/blower.jpg', catOnly: false, order: 15},
    {id: 'proj-doctor-kit', title: 'Doctor set kit', sector: 'cat-toys', badge: 'Toys', desc: 'Multi-cavity consumer toy tooling in PP/ABS.', img: 'assets/images/showcase/toys/doctor-set-kit.jpg', catOnly: false, order: 16},
    {id: 'proj-eolr', title: 'EOLR electrical enclosure', sector: 'cat-electrical', badge: 'Electrical', desc: 'Precision electrical relay enclosure CAD and mold.', img: 'assets/images/showcase/electrical/eolr.jpg', catOnly: false, order: 17},
    {id: 'proj-wg-cabinet', title: 'Front body cabinet', sector: 'cat-white-goods', badge: 'White Goods', desc: 'Appliance front cabinet tooling.', img: 'assets/images/showcase/white-goods/front-body-cabinet.jpg', catOnly: true, order: 18},
  ]

  for (const pr of projectsSeed) {
    const image = await uploadLocalImage(pr.img)
    if (!image) continue
    await client.createOrReplace({
      _id: pr.id,
      _type: 'portfolioProject',
      title: pr.title,
      sector: {_type: 'reference', _ref: pr.sector},
      badgeLabel: pr.badge,
      description: pr.desc,
      image,
      alt: pr.title,
      showInCatalogue: !pr.catOnly,
      order: pr.order,
    })
  }

  // 8. Contact Page
  await client.createOrReplace({
    _id: 'contactPage',
    _type: 'contactPage',
    heroEyebrow: 'Start a project',
    heroHeadlinePrefix: 'Let’s make your next idea',
    heroHeadlineAccent: 'real.',
    heroSubtitle: 'Tell us what you need. A sketch, part sample, drawing or detailed brief is a good place to start.',
    asideKicker: 'Contact details',
    asideHeadlinePrefix: 'Bring us the',
    asideHeadlineAccent: 'challenge.',
    asideNote: 'We’ll use your preferred contact method to discuss the brief.',
    formKicker: 'Project enquiry',
    serviceOptions: [
      'Product design & development',
      'Plastic injection mold making',
      'Rapid / pilot tooling',
      'Precision components / machine spares',
      'Other engineering enquiry',
    ],
    formSubmitLabel: 'Prepare enquiry email',
    formStatusNote: 'Submitting opens your email application with the completed enquiry—no project data is stored on this site.',
  })

  console.log('Done! All pages, images, categories, and portfolio projects have been seeded.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
