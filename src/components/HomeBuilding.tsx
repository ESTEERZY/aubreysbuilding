import { Link } from 'react-router-dom'
import { ArrowRight, Check, Home, Hammer, Compass, TreePine } from 'lucide-react'
import ServicePageLayout from './ServicePageLayout'
import { HOME_BUILDING_FAQS } from '../data/servicesData'
import { getServicePageSchema, PAGES_SEO, SITE_URL } from '../utils/seoData'

const HomeBuilding = () => {
  const seo = PAGES_SEO['home-building']
  const schema = getServicePageSchema({
    serviceName: 'Home Building & Residential Extensions Devonport',
    serviceType: 'Custom Home Building & Residential Carpentry',
    description: seo.description,
    pagePath: seo.canonicalPath,
    ogImage: seo.ogImage || `${SITE_URL}/images/back-entrance-1.jpg`,
    faqs: HOME_BUILDING_FAQS,
  })

  const buildingServices = [
    {
      icon: Home,
      title: 'Custom New Homes & Structural Carpentry',
      body: 'From ground-up residential builds to structural timber framing, we build custom homes tailored to your block, orientation, and everyday family living—never cookie-cutter volume shortcuts.',
    },
    {
      icon: Hammer,
      title: 'Home Extensions & Floorplan Reconfigurations',
      body: 'Turn dead hallways, dated lean-tos, or cramped rear entries into functional living zones, extra bedrooms, or integrated laundry and wet-area spaces with seamless structural tie-ins.',
    },
    {
      icon: Compass,
      title: 'Exterior Cladding & Structural Remediation',
      body: 'Update tired exteriors with durable Tasmanian Oak weatherboards, roof framing adjustments, and masonry-anchored structural additions engineered for North West Tasmanian weather.',
    },
    {
      icon: TreePine,
      title: 'Hardwood Decks, Pergolas & Timber-Truss Gazebos',
      body: 'Extend indoor living outside with Select Grade Jarrah decks, H3/H4 treated pine pergolas, and onsite custom-framed timber-truss gazebos built to frame coastal or mountain views.',
    },
  ]

  const buildStages = [
    {
      stage: '01',
      title: 'Site Walk & Practical Brief',
      detail: 'We meet on your Devonport or North West Coast site to review slope, access, wind exposure, existing house structure, and what you want the finished build to achieve.',
    },
    {
      stage: '02',
      title: 'Plans, Draftsman & Tasmanian Permits',
      detail: 'Where architectural drawings, engineering, or local council planning and building permits are required, we coordinate cleanly with draftsmen and specialist consultants.',
    },
    {
      stage: '03',
      title: 'Detailed Scope & Formal Contract',
      detail: 'Following plan review and site assessment, we issue a clear written quote and contract outlining specifications, stages, and realistic build timelines.',
    },
    {
      stage: '04',
      title: 'Onsite Framing & Weatherproofing',
      detail: 'Jacob and the Aubreys Building team execute structural framing, subfloors, trusses, cladding, and roofing with strict square, level, and plumb tolerances.',
    },
    {
      stage: '05',
      title: 'Trade Fit-Off & Final Walkthrough',
      detail: 'Trusted local plumbers, electricians, and finishing trades complete internal fit-off before a final builder walkthrough and handover.',
    },
  ]

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <ServicePageLayout
      pageKey="home-building"
      schema={schema}
      eyebrow="Built With Precision"
      h1={
        <>
          Home Building &amp; Residential Extensions in <span className="text-gold">Devonport</span> &amp; Tasmania
        </>
      }
      heroLead="Precision carpentry, custom residential building, and structural home extensions across Devonport, Sheffield, Latrobe, and the North West Coast. Delivered hands-on by licensed builder Jacob Aubrey Ray Steers."
      heroImage="/images/lake-barrington-1.jpg"
      heroImageAlt="Custom Select Grade Jarrah hardwood deck and structural balustrade built by Aubreys Building overlooking Lake Barrington, Tasmania"
      primaryCtaLabel="Request a Build Consultation"
      faqHeading={
        <>
          Home Building <span className="text-gold">FAQs.</span>
        </>
      }
      faqIntro="Key questions answered for homeowners planning a custom build, structural extension, or major renovation in Devonport and North West Tasmania."
      faqs={HOME_BUILDING_FAQS}
    >
      {/* Section 1: Builder-Led Home Building Philosophy */}