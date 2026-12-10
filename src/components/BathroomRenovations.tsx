import { Link } from 'react-router-dom'
import { ArrowRight, Check, Wrench, Layers, ClipboardCheck, Droplets } from 'lucide-react'
import ServicePageLayout from './ServicePageLayout'
import { BATHROOM_FAQS } from '../data/servicesData'
import { getServicePageSchema, PAGES_SEO, SITE_URL } from '../utils/seoData'

const BathroomRenovations = () => {
  const seo = PAGES_SEO['bathroom-renovations']
  const schema = getServicePageSchema({
    serviceName: 'Bathroom Renovations Devonport',
    serviceType: 'Bathroom Renovation & Wet-Area Building',
    description: seo.description,
    pagePath: seo.canonicalPath,
    ogImage: seo.ogImage || `${SITE_URL}/images/back-entrance-1.jpg`,
    faqs: BATHROOM_FAQS,
  })

  const scopeItems = [
    {
      icon: Layers,
      title: 'Subfloor & Structural Framing Checks',
      body: 'Older Devonport homes often hide moisture-affected joists, uneven floor boards, or out-of-plumb stud walls behind dated linings. We inspect and rectify structural timber framing so waterproofing membranes and tiles sit on a square, level, and plumb base.',
    },
    {
      icon: Wrench,
      title: 'Layout Reconfigurations & Cavity Sliders',
      body: 'Where an existing bathroom, ensuite, or combined laundry-WC feels cramped, we reframe internal walls, resize doorways, and install heavy-duty cavity sliders to reclaim usable floor space without extending the footprint.',
    },
    {
      icon: Droplets,
      title: 'Wet-Area Preparation & Trade Coordination',
      body: 'A durable bathroom renovation in Tasmania depends on clean sequencing between carpentry and specialist wet-area trades. We coordinate trusted local licensed plumbers, electricians, waterproofers, and tilers so every rough-in, fall, and seal lines up cleanly.',
    },
    {
      icon: ClipboardCheck,
      title: 'Fixtures, Joinery & Practical Storage',
      body: 'From vanity wall backing and recessed shower niche framing to skirting, architraves, and door hardware, every carpentry detail is measured and fitted for daily durability.',
    },
  ]

  const processSteps = [
    {
      step: '01',
      title: 'Onsite Inspection in Devonport',
      text: 'Jacob visits your home to measure the room, inspect subfloor access and wall structure, discuss how you use the space, and note plumbing and ventilation paths.',
    },
    {
      step: '02',
      title: 'Clear Scope, Approvals & Written Quote',
      text: 'You receive a transparent written quote outlining structural carpentry, trade coordination, and whether any plumbing or building permits apply under Tasmanian rules before contract signing.',
    },
    {
      step: '03',
      title: 'Strip-Out & Structural Carpentry',
      text: 'Existing fixtures and linings are stripped back cleanly so joists, bearers, wall studs, noggings, and cavity slider frames can be repaired or reframed square, level, and plumb.',
    },
    {
      step: '04',
      title: 'Rough-Ins, Linings & Waterproofing',
      text: 'Licensed plumbers and electricians complete rough-ins inside the prepared frame before wet-area sheeting, waterproofing, and tiling proceed in proper sequence.',
    },
    {
      step: '05',
      title: 'Fit-Off, Final Carpentry & Handover',
      text: 'Vanities, screens, tapware, architraves, doors, and hardware are fitted and checked personally so the finished bathroom is ready for everyday family use.',
    },
  ]

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <ServicePageLayout
      pageKey="bathroom-renovations"
      schema={schema}
      eyebrow="Quality Craftsmanship"
      h1={
        <>
          Bathroom Renovations <span className="text-gold">Devonport</span> &amp; North West Tasmania
        </>
      }
      heroLead="Practical, structurally sound bathroom renovations led by licensed builder and master carpenter Jacob Aubrey Ray Steers. Built square, level, and plumb from subfloor framing through to final fit-off across Devonport, Sheffield, Latrobe, and the North West Coast."
      heroImage="/images/back-entrance-1.jpg"
      heroImageAlt="Aubreys Building Sheffield renovation project featuring interior laundry and powder room framing, cavity sliders, and Tasmanian Oak weatherboard finishes"
      primaryCtaLabel="Request a Bathroom Quote"
      faqHeading={
        <>
          Bathroom Renovation <span className="text-gold">FAQs.</span>
        </>
      }
      faqIntro="Straightforward answers for Devonport and North West Tasmanian homeowners planning a bathroom, ensuite, or wet-area renovation."
      faqs={BATHROOM_FAQS}
    >
      {/* Section 1: Local Context & Why Structure Comes First */}