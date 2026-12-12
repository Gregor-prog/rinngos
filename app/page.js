import Link from 'next/link';
import ActivismCampaignFeature from '@/components/ActivismCampaignFeature';
import HeroSection from '@/components/HeroSection';
import UpcomingEvent from '@/components/UpcomingEvent';
import { programs } from '@/lib/data';
import { unObservancesPath } from '@/lib/un-observances';
import { riversRinngosMou } from '@/lib/rivers-rinngos-mou';

export const dynamic = 'force-dynamic';
import {
  ArrowRightIcon,
  UsersIcon,
  ScaleIcon,
  LeafIcon,
  FileTextIcon,
  TreeIcon,
  HeartHandshakeIcon,
  LightbulbIcon,
  CogsIcon,
  TrendingUpIcon,
  HandshakeIcon,
  GraduationCapIcon,
  BriefcaseIcon,
  BotIcon
} from '@/components/Icons';

export const metadata = { alternates: { canonical: '/' },
  title: 'Rivers Network of NGOs (RINNGOS) | NGO Network',
  description: 'A network supporting civil society organisations, community planning and partnerships across Rivers State.'
};

export default function HomePage() {
  const icons = [UsersIcon, ScaleIcon, LeafIcon, FileTextIcon, HeartHandshakeIcon, TreeIcon, HeartHandshakeIcon, LightbulbIcon, HandshakeIcon, CogsIcon];
  const programmes = programs.map((program, index) => ({ num: Number(program[0]), title: program[1], icon: icons[index], href: '/programmes#p' + program[0] }));



  return (
    <main className="ref-main">
      {/* 1. Hero Section & Metrics Ribbon */}
      <HeroSection />

      <div className="container">
        <ActivismCampaignFeature />
      </div>

      {/* 2. Our 10 Strategic Programmes */}
      <section className="ref-section ref-programmes-section" id="programmes">
        <div className="container">
          <div className="ref-section-header">
            <div className="ref-header-text">
              <h2 className="ref-section-title">Our 10 Strategic Programmes</h2>
              <p className="ref-section-subtitle">
                Working across key areas to build a more inclusive, equitable and resilient Rivers State.
              </p>
            </div>
            <Link href="/programmes" className="btn-ref-viewall">
              <span>View All Programmes</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>

          <div className="ref-programmes-grid">
            {programmes.map((p) => {
              const IconComp = p.icon;
              return (
                <Link key={p.num} href={p.href} className="ref-program-card">
                  <div className="ref-program-num">{p.num}</div>
                  <div className="ref-program-icon-box">
                    <IconComp size={24} />
                  </div>
                  <span className="ref-program-name">{p.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Four Strategic Portals / Pillars Grid */}
      <section className="ref-section ref-portals-section">
        <div className="container">
          <div className="ref-portals-grid">
            {/* Portal 1: Community Development Plans */}
            <div className="ref-portal-card">
              <div className="ref-portal-icon green-map">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path
                    d="M10 24L18 12L28 16L38 10L36 34L26 40L14 36L10 24Z"
                    stroke="#15803d"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    fill="rgba(21, 128, 61, 0.12)"
                  />
                  <circle cx="24" cy="24" r="3.5" fill="#15803d" />
                </svg>
              </div>
              <div className="ref-portal-content">
                <h3>Community Development Plans for all 23 LGAs</h3>
                <p>
                  Explore proposed Community Development Plans (CDPs) for all 23 Local Government Areas in Rivers State.
                </p>
              </div>
              <Link href="/community-plans" className="btn-portal-outline">
                <span>Explore the LGA Framework</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            {/* Portal 2: RINNGOS Clinic */}
            <div className="ref-portal-card">
              <div className="ref-portal-icon blue-robot">
                <BotIcon size={40} className="robot-svg" />
              </div>
              <div className="ref-portal-content">
                <h3>RINNGOS Clinic</h3>
                <p>
                  Find curated guidance on NGO operations and policy, or ask the Secretariat for support.
                </p>
              </div>
              <Link href="/clinic-ai" className="btn-portal-solid">
                <span>Ask RINNGOS Clinic</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            {/* Portal 3: Sweep Academy */}
            <div className="ref-portal-card">
              <div className="ref-portal-icon navy-cap">
                <GraduationCapIcon size={42} />
              </div>
              <div className="ref-portal-content">
                <h3>Sweep Academy</h3>
                <p>
                  Explore proposed learning tracks and register interest in training for NGOs, CSOs and development practitioners.
                </p>
              </div>
              <Link href="/sweep-academy" className="btn-portal-solid">
                <span>Explore Sweep Academy</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            {/* Portal 4: Partner With Us */}
            <div className="ref-portal-card">
              <div className="ref-portal-icon navy-hands">
                <HandshakeIcon size={40} />
              </div>
              <div className="ref-portal-content">
                <h3>Partner With Us</h3>
                <p>
                  Government, development partners, private sector, academia and individuals working together for a stronger Rivers State.
                </p>
              </div>
              <Link href="/partner-with-us" className="btn-portal-solid">
                <span>Partner With Us</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Three Information Cards: News, Webinars, Opportunities */}
      <section className="ref-section ref-info-section">
        <div className="container">
          <div className="ref-info-grid">
            {/* Column 1: Latest News & Rimpact */}
            <div className="ref-info-card">
              <span className="ref-info-kicker">Latest News & Rimpact</span>
              <div className="ref-news-body">
                <div className="ref-news-thumb-card">
                  <div className="rimpact-cover-mini">
                    <span className="cover-title">RINNGOS</span>
                    <span className="cover-sub">Rimpact</span>
                    <span className="cover-edition">Publication updates</span>
                  </div>
                </div>
                <div className="ref-news-details">
                  <h4>Rivers State and RINNGOS sign MoU</h4>
                  <p>
                    The agreement followed self-regulation training for civil society organisations in Port Harcourt.
                  </p>
                  <div className="ref-news-links">
                    <Link href={riversRinngosMou.href}>Read the story →</Link>
                    <Link href={unObservancesPath}>Weekly UN observances →</Link>
                    <Link href="/news" className="more-link">More News →</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Upcoming Webinars & Events */}
            <div className="ref-info-card">
              <span className="ref-info-kicker">Upcoming Webinars & Events</span>
              <UpcomingEvent />
            </div>

            {/* Column 3: Opportunities */}
            <div className="ref-info-card">
              <span className="ref-info-kicker">Learning & Support</span>
              <div className="ref-opp-body">
                <div className="ref-opp-icon">
                  <BriefcaseIcon size={34} />
                </div>
                <div className="ref-opp-details">
                  <ul className="ref-opp-list">
                    <li>Governance guidance</li>
                    <li>Membership support</li>
                    <li>Community planning</li>
                    <li>Training Opportunities</li>
                    <li>Partnership enquiries</li>
                  </ul>
                  <Link href="/resources" className="ref-text-link">
                    <span>Find Learning Resources</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ref-section ref-impact-section" id="impact"><div className="container"><h2 className="ref-section-title">Our Impact Approach</h2><p>RINNGOS works towards stronger organisations, inclusive community planning and collective advocacy. Verified results, reporting periods and supporting publications will be added after Secretariat review.</p><div className="grid-3"><article className="card"><h3>Stronger Organisations</h3><p>Governance, learning and practical support for NGO teams.</p><Link href="/membership">Explore membership →</Link></article><article className="card"><h3>Community Participation</h3><p>A proposed participatory planning framework for all 23 Rivers State LGAs.</p><Link href="/community-plans">Explore the framework →</Link></article><article className="card"><h3>Shared Accountability</h3><p>Policy dialogue, peer learning and feedback channels.</p><Link href="/feedback">Share feedback →</Link></article></div></div></section>
      <section className="ref-section ref-partners-section"><div className="container"><h2 className="ref-section-title">Build Partnerships With RINNGOS</h2><p>Work with the network on capacity building, community planning, research and advocacy.</p><Link href="/partner-with-us" className="btn btn-green">Discuss a Partnership →</Link></div></section>
    </main>
  );
}
