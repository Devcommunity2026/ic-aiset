import React, { memo } from 'react';
import Footer from '../../components/layout/Footer/Footer';
import Nav from '../../components/layout/Navbar/Navbar';
import PageHeader from '../../components/common/PageHeader';
import '../../components/common/PageHeader.css';
import './Committee.css';
import CommitteeSection from '../../components/common/CommitteeSection';
import {
  committeeData,
  conferenceCommittees,
} from '../../data/data';

const ProgrameComitte = memo(() => {
  return (
    <>
      <Nav />

      <PageHeader
        eyebrow="Organizers & Leadership"
        title="Conference Committees & Organising Team"
        desc="Meet the university leadership, conference chairs, distinguished advisory committee, and organising team behind IC-AISET-2027."
      />

      <div className="page-body">
        <div className="page-container">

          {/* ── UNIVERSITY LEADERSHIP ── */}
          <CommitteeSection title="Chief Patron" members={committeeData.chiefPatron} />
          <CommitteeSection title="Patron" members={committeeData.patron} />

          {/* ── CONFERENCE LEADERSHIP ── */}
          <CommitteeSection
            title="Conference Leadership"
            members={committeeData.conferenceLeadership}
            fullWidth
          />

          {/* ── COMMITTEE CHAIRS ── */}
          <CommitteeSection
            title="Committee Chairs"
            members={committeeData.committeeChairs}
            fullWidth
          />

          {/* ── ADVISORY COMMITTEE ── */}
          <CommitteeSection
            title="Advisory Committee"
            members={committeeData.advisoryCommittee}
          />

          {/* ── CONFERENCE COMMITTEES & ORGANISING TEAM ── */}
          {conferenceCommittees && conferenceCommittees.length > 0 && (
            <section className="committee-teams-section">
              <div className="committee-teams-header">
                <span className="page-section-eyebrow">Organising Structure</span>
                <h2 className="page-section-heading bodyFont2">Conference Committees &amp; Organising Team</h2>
                <span className="page-section-bar" />
                <p className="committee-teams-subtitle">
                  Faculty members and coordinators leading the functional committees for IC-AISET 2027 at Faculty of Management Studies, Medi-Caps University.
                </p>
              </div>

              <div className="committee-teams-grid">
                {conferenceCommittees.map((group) => (
                  <div key={group.id} className="committee-team-card">
                    <div className="committee-team-card-header">
                      <div className="committee-team-icon">
                        <i className={`fa-solid ${group.icon}`} />
                      </div>
                      <h3 className="committee-team-title font-heading">{group.title}</h3>
                    </div>
                    <ul className="committee-team-members">
                      {group.members.map((memberName, idx) => (
                        <li key={idx} className="committee-team-member">
                          <i className="fa-solid fa-user-tie committee-member-icon" />
                          <span>{memberName}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ── DISTINGUISHED SPEAKER CATEGORIES ── */}
          <div className="my-12 p-8 bg-gradient-to-r from-slate-50 to-blue-50/40 rounded-2xl border border-blue-100 shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#016698]">Keynote Speakers</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1f5e] font-heading mt-1">Distinguished Speaker Categories</h2>
              <p className="text-sm text-gray-600 mt-2">IC-AISET-2027 brings together renowned keynote luminaries across 4 distinguished categories representing premier institutions across four continents.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: 'International Academic Leaders', icon: 'fa-globe', desc: 'From Globally Recognized Universities & Research Institutions' },
                { title: 'Premier National Academicians', icon: 'fa-landmark-dome', desc: 'From Leading Indian Higher Education Institutions (IITs, IIMs, Universities)' },
                { title: 'Industry Visionaries', icon: 'fa-lightbulb', desc: 'Driving Innovation, Technology, Business & Digital Transformation' },
                { title: 'Entrepreneurs & VCs', icon: 'fa-rocket', desc: 'Venture Capitalists, Research Leaders & Emerging Innovation Champions' },
              ].map((cat, idx) => (
                <div key={idx} className="p-5 bg-white rounded-xl border border-gray-200/80 shadow-sm flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-200">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-[#016698] flex items-center justify-center text-xl mb-3 shadow-inner">
                    <i className={`fa-solid ${cat.icon}`}></i>
                  </div>
                  <h4 className="text-sm font-bold text-[#1a1f5e] font-heading">{cat.title}</h4>
                  <p className="text-xs text-gray-500 mt-2 leading-relaxed">{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
});

ProgrameComitte.displayName = 'ProgrameComitte';

export default ProgrameComitte;
