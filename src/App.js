import { useState, useEffect, useRef } from "react";
import { createClient } from "@supabase/supabase-js";

const CLAUDE_JOB_QUEUE = [
{ id:1700000001000, title:"Academic Program Specialist", org:"Hunter College (CUNY)", location:"New York, NY — in-person", salary:"$86,741–$94,909", postedDate:"", appliedDate:"2026-01-20", status:"Ghosted", linkType:"unverified", deadlineType:"not_published", url:"https://cuny.jobs/search/?q=31381&campus=hunter-college", requirements:"Manage day-to-day admin of alternative certification and teacher prep programs.\n\nRequired: Bachelor's + 4 years related experience.\nPreferred: nonprofit/higher ed experience, project management, Excel/data analysis.", notes:"Job ID 31381. Review began 12/08/2025. Applied 1/20. No response as of 4/21.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:9, enjoyment:5, school:5, location:7, mph:4, mission:7 }, scoreRationale:{ qualification:"Exceeds all requirements — program ops, admin, records management, compliance reporting, and stakeholder coordination all map directly.", enjoyment:"Admin-heavy which is good, but includes participant-facing work and implicit supervisory language that cut against what she wants.", school:"Hunter College is almost certainly in-person; daily presence would be demanding alongside an evening MPH schedule.", location:"Ridgewood to Hunter (68th & Lex) is ~40 min on the M/E — workable but daily in-person commute adds up.", mph:"Teacher prep program admin is education equity work but doesn't build directly toward public health policy or evaluation.", mission:"CUNY serves underrepresented urban communities and teacher prep for underserved schools is genuinely equity-aligned." } },
{ id:1700000002000, title:"Administrative Specialist — CHASM", org:"CUNY School of Medicine", location:"New York, NY — City College, Harlem", salary:"$70,815–$86,741", postedDate:"", appliedDate:"2026-01-20", status:"Ghosted", linkType:"unverified", deadlineType:"not_published", url:"https://cuny.jobs/search/?q=30601", requirements:"Report to Chair of CHASM. Invoice processing, fiscal recordkeeping, scheduling, accreditation support, faculty dossiers.\n\nRequired: Bachelor's + 4 years relevant experience.", notes:"Job ID 30601. Review began October 13, 2025. Applied 1/20. No response as of 4/21.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:9, enjoyment:8, school:6, location:7, mph:9, mission:9 }, scoreRationale:{ qualification:"Admin support, fiscal records, faculty dossiers, data collection, scheduling, and vendor coordination all map directly to her background.", enjoyment:"Almost entirely back-end with no client-facing work or direct reports — supporting a research/academic department chair is close to ideal.", school:"City College (Harlem) is likely in-person but academic departments often offer more schedule flexibility than nonprofits.", location:"Harlem is ~35 min from Ridgewood on the A/C — very workable for a daily commute.", mph:"CHASM's research focus — health disparities, community health, epidemiology, health policy — is exactly the pipeline she's building toward at CUNY SPH.", mission:"The department's entire mission is health equity and underserved communities; as aligned as it gets." } },
{ id:1700000003000, title:"Academic ASAP Student Advisor", org:"Borough of Manhattan CC (CUNY)", location:"New York, NY — downtown Manhattan", salary:"$68,364–$74,490", postedDate:"", appliedDate:"2026-01-20", status:"Ghosted", linkType:"unverified", deadlineType:"not_published", url:"https://cuny.jobs/search/?q=31617", requirements:"Holistic academic advising and mentoring to a caseload of 150 students.\n\nRequired: Bachelor's (Master's preferred) + 4 years related experience.", notes:"Job ID 31617. Closed January 30, 2026. Applied 1/20. No response.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:7, enjoyment:2, school:4, location:8, mph:4, mission:7 }, scoreRationale:{ qualification:"Her background in caseload coordination and records management transfers, but she has no direct student advising experience.", enjoyment:"Caseload of 150 students, direct mentoring, workshops, recruitment outreach — essentially direct service, the opposite of what she wants.", school:"Structured mandatory hours including required late nights or Saturdays — least flexible option for an MPH student.", location:"BMCC is in downtown Manhattan — easy commute from Ridgewood.", mph:"Academic advising at a community college doesn't build toward public health policy or research pipelines.", mission:"ASAP serves first-gen, low-income students — strong equity alignment even if the role itself isn't a fit." } },
{ id:1700000004000, title:"Administrative Coordinator — Social Work", org:"Lehman College (CUNY)", location:"Bronx, NY — Bedford Park (in-person)", salary:"$68,668–$77,269", postedDate:"", appliedDate:"2026-01-20", status:"Ghosted", linkType:"unverified", deadlineType:"not_published", url:"https://cuny.jobs/search/?q=31476", requirements:"Chair's office admin support for the Department of Social Work.\n\nFull-time, 35 hrs/week, on-campus 9am–5pm.", notes:"Job ID 31476. Closed February 11, 2026. Applied 1/20. No response.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:9, enjoyment:8, school:6, location:4, mph:6, mission:8 }, scoreRationale:{ qualification:"Chair's office admin, records, event planning, faculty coordination, compliance tracking — maps cleanly onto her entire nonprofit ops background.", enjoyment:"Pure back-end admin with no direct caseload — supporting a department chair in a collaborative academic environment is close to ideal.", school:"On-campus 9–5 with limited remote; academic departments can offer informal flexibility but nothing guaranteed.", location:"Lehman is in Bedford Park, Bronx — roughly 60–70 min from Ridgewood, longest commute in the batch.", mph:"Social Work dept in a Health Sciences school with a health equity institute — more MPH-adjacent than most.", mission:"Social Work dept serving the Bronx with a health equity focus; strong mission alignment." } },
{ id:1700000005000, title:"Administrative Coordinator — Libraries", org:"City College of New York (CUNY)", location:"New York, NY — Harlem (in-person)", salary:"$66,154–$77,269", postedDate:"", appliedDate:"2026-01-20", status:"Ghosted", linkType:"unverified", deadlineType:"not_published", url:"https://cuny.jobs/search/?q=31588", requirements:"Report to Associate Dean and Chief Librarian. Administrative support to all divisional libraries. Budget management, personnel records, hiring coordination.\n\nRequired: Bachelor's degree.", notes:"Job ID 31588. Closed March 14, 2026. Applied 1/20. No response.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:9, enjoyment:8, school:6, location:7, mph:4, mission:6 }, scoreRationale:{ qualification:"Budget admin, accounts payable, purchasing, personnel records, hiring coordination — all directly parallel to her ops and admin background.", enjoyment:"Quietly back-end: no caseload, no student-facing work, no direct reports — clean administrative ops supporting a library system.", school:"City College (Harlem) is in-person but academic admin roles can be more flexible than they appear.", location:"Harlem is ~35 min from Ridgewood on the A/C.", mph:"Library admin doesn't connect to public health pipelines.", mission:"CUNY's public education mission is equity-aligned but library admin is several steps removed from community health work." } },
{ id:1700000006000, title:"Enrollment Registrar Specialist", org:"Hunter College — School of Social Work (CUNY)", location:"New York, NY — Upper East Side", salary:"$82,663–$94,909", postedDate:"", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"open_until_filled", url:"https://cuny.jobs/new-york-ny/enrollment-registrar-specialist-school-of-social-work/3597B721EA9742A4A9B0E65431043B4C/job/", closeDate:"", requirements:"Maintain and update course and student data. Coordinate class schedules aligned with practicum requirements. Oversee LMSW and LCSW licensure certification processes. Manage and complete all Degree Audits. Serve as school liaison with Registrar's Office. Manage data related to field practicum and workshop requirements.\n\nRequired: Bachelor's + 4 years related experience.\nPreferred: Graduate degree, 2+ years supervisory, Excel/Access proficiency.", notes:"Job ID 32095. ⏰ SELF-IMPOSED TARGET DATE — actual posting is open until filled, no real deadline. First review wave began May 10, 2026, so she's past the initial cutoff but applications still accepted on a rolling basis. VERIFIED 2026-08-13: OPEN UNTIL FILLED — still in CUNY's current jobs index, review continues until filled. Stored 2026-07-07 cleared. CLEANUP 2026-08-14: OPEN UNTIL FILLED. Initial review began May 10, 2026. No fixed employer closing date.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:8, enjoyment:7, school:6, location:7, mph:5, mission:7 }, scoreRationale:{ qualification:"Strong match on data management, records, scheduling, and liaison work; preferred grad degree is a mild gap but her experience compensates.", enjoyment:"Mostly systems/data/process work rather than direct advising — managing schedules, degree audits, certification tracking is solidly back-end.", school:"Hunter is in-person but School of Social Work academic admin often has more schedule flexibility than student-facing roles.", location:"Hunter (68th & Lex) is ~40 min from Ridgewood on the M/E.", mph:"Social Work school context is health/equity adjacent; licensure and enrollment operations don't directly build public health skills.", mission:"School of Social Work serving urban populations is genuinely mission-aligned." } },
{ id:1700000007000, title:"Administrative Coordinator — OIACER", org:"City College of New York (CUNY)", location:"New York, NY — Harlem (in-person)", salary:"$72,236–$77,269", postedDate:"", appliedDate:"", status:"Withdrawn", linkType:"aggregator", deadlineType:"date", url:"https://www.idealist.org/en/job/4ac36fb804a84d48a0a4a8858b12666b-administrative-coordinator-aheo-city-college-of-new-york-new-york", closeDate:"2026-04-27", requirements:"Manage AED's calendar, scheduling, work plans. Admin support for fundraising operations. Co-manage general email and voicemail inboxes. Event planning logistics. Data entry and reporting.\n\nRequired: Bachelor's degree.", notes:"Job ID 32005. CLOSES APRIL 27, 2026.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:8, enjoyment:7, school:6, location:7, mph:3, mission:6 }, scoreRationale:{ qualification:"Calendar management, donor comms, event logistics, CRM/database work, vendor coordination — her ops and Salesforce background maps well.", enjoyment:"Clean back-end ops supporting senior leadership with no direct reports; fundraising context is neutral but the work itself suits her style.", school:"CCNY Harlem campus — likely in-person but a known and manageable situation.", location:"Harlem is ~35 min from Ridgewood on the A/C.", mph:"Institutional advancement/fundraising has almost no connection to public health policy or research pipelines.", mission:"CUNY's mission to serve underrepresented students is real, but fundraising operations are several steps removed from direct community impact." } },
{ id:1700000008000, title:"Lead Data Coordinator/Analyst — Property Mgmt", org:"NYC Dept of Housing Preservation & Development", location:"New York, NY — All Boros", salary:"$62,868–$72,298", postedDate:"2026-04-15", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/lead-data-coordinator-analyst-for-the-division-of-property-management-in-nyc-all-boros-jid-42757", closeDate:"2026-04-27", requirements:"Support the Division of Property Management in compliance with federal lead safety laws. Manage vendor and inspector work assignments. Review vendor documentation. Track compliance processes, generate reports.\n\nRequired: Bachelor's + 2 years experience. No exam required.", notes:"Job ID 42757. Posted April 15, 2026.", tuitionNote:"", scores:{ qualification:7, enjoyment:7, school:6, location:6, mph:6, mission:8 }, scoreRationale:{ qualification:"Vendor coordination, compliance documentation, records management, tracking and reporting all map well; the lead regulatory specifics are learnable.", enjoyment:"Entirely back-end: document review, compliance tracking, vendor assignment, report generation — no direct service caseload.", school:"All Boros location likely means a Manhattan office; hybrid possible but not guaranteed.", location:"Likely downtown Manhattan (100 Gold St is HPD HQ) — reasonable commute from Ridgewood.", mph:"Lead safety is a real public health issue; working in regulatory compliance at HPD is a legitimate entry point to the housing/public health policy world.", mission:"HPD's mission around affordable housing preservation and tenant protection is strongly aligned with her values." } },
{ id:1700000010000, title:"Community Initiatives Coordinator", org:"NYC Service / Office of the Mayor", location:"New York, NY — 253 Broadway, Manhattan", salary:"$64,000", postedDate:"2026-03-25", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/community-initiatives-coordinator-in-manhattan-jid-42093", closeDate:"2026-05-23", requirements:"Lead volunteer capacity building for CBOs citywide. Manage funding portfolio. Analyze survey data. Facilitate training series. Weekend/evening availability required.\n\nRequired: Bachelor's + 3 years experience.", notes:"Job ID 42093. Posted March 25, 2026. Open until May 23. PSLF eligible. Mixed fit — funding/data work good, outreach and weekend availability concerns.", tuitionNote:"", scores:{ qualification:8, enjoyment:5, school:7, location:8, mph:5, mission:7 }, scoreRationale:{ qualification:"3+ years admin/coordination, Salesforce, Excel, data analysis, stakeholder management — maps cleanly to her background.", enjoyment:"Funding management and data tracking are solid back-end work, but outreach attendance and weekend/evening availability cut against what she wants.", school:"Mayor's Office culture tends toward flexibility; PSLF eligible. Weekend requirement is a real scheduling conflict.", location:"253 Broadway is downtown Manhattan — very easy commute from Ridgewood.", mph:"Volunteerism/civic engagement doesn't build directly toward public health policy, but grant oversight and CBO data evaluation have some transferability.", mission:"Mayor's Office civic mission is genuine; CBO/community-facing work is values-aligned." } },
{ id:1700000011000, title:"Assistant Project Manager — Compliance & Enforcement", org:"NYC Dept of Housing Preservation & Development", location:"New York, NY — All Boros (hybrid 2d remote)", salary:"$62,868–$72,298", postedDate:"2026-04-22", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/assistant-project-manager-for-the-division-of-compliance-and-enforcement-in-nyc-all-boros-jid-42982", closeDate:"2026-05-21", requirements:"Manage portfolio of buildings through Housing Incentives compliance enforcement (421-a, J-51, 485-x, 467-m, Inclusionary Housing). Investigate non-compliance, draft revocation notices and reinstatement agreements. Track milestones. Coordinate with HPD units, city agencies, property owners, and tenants.\n\nRequired: Bachelor's + 2 years experience. No exam required.", notes:"Posted April 22, 2026. Closes May 21. Hybrid — up to 2 days remote. HIGHEST SCORE IN TRACKER (77%). APPLY.", tuitionNote:"", scores:{ qualification:8, enjoyment:8, school:7, location:6, mph:7, mission:9 }, scoreRationale:{ qualification:"Project portfolio management, compliance tracking, stakeholder coordination, written reports and correspondence, Excel — maps directly. Housing experience at Brilliant Corners and UWKC is a genuine asset.", enjoyment:"Almost entirely back-end: managing a building portfolio through a defined enforcement process, drafting correspondence, tracking milestones. No direct service caseload.", school:"Hybrid up to 2 days remote — better than most city roles for MPH schedule flexibility.", location:"All Boros — likely HPD HQ at 100 Gold St, downtown Manhattan. Reasonable from Ridgewood.", mph:"421-a, J-51, rent stabilization, affordability enforcement — housing policy at the regulatory level. Directly adjacent to the housing/health nexus.", mission:"Enforcement of affordable housing benefits to protect rent-stabilized tenants. As close to direct housing equity work as you get without being a case manager." } },
{ id:1700000012000, title:"Project Coordinator II — Sociomedical Sciences", org:"Columbia University Mailman School of Public Health", location:"New York, NY — Washington Heights", salary:"$72,000–$78,300", postedDate:"2026-04-08", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"not_published", url:"https://opportunities.columbia.edu/jobs/project-coordinator-columbia-university-medical-center-new-york-united-states-80518182-19b9-4846-85de-3fa03670027e", closeDate:"", requirements:"Support coordination, data analysis, and report writing for the Community Advisory Project — HIV cohort study in collaboration with NYC DOHMH and NYS DOH. Develop analytical datasets (40%). Coordinate staff and collaborators (30%). Manage budget and personnel (10%).\n\nRequired: Bachelor's + 3 years. Preferred: Master's, Stata/R/Python.", notes:"Posted April 8, 2026. Posting has closed. Skip: 40% statistical analysis is a hard gap. Strong mission/MPH alignment — watch for coordinator-only roles in similar HIV/public health units.", tuitionNote:"", scores:{ qualification:4, enjoyment:7, school:7, location:6, mph:9, mission:9 }, scoreRationale:{ qualification:"Project coordination side maps well, but 40% of role is statistical analysis in Stata/R/Python — a hard gap. Also requires supervising staff.", enjoyment:"The coordination, budget, and stakeholder communication components are genuinely back-end, but data analysis load and supervisory duties undercut fit.", school:"Columbia academic environment likely offers schedule flexibility.", location:"Washington Heights is ~45 min from Ridgewood — manageable.", mph:"HIV health equity, social determinants, NYC DOHMH collaboration — exactly the work she'd be doing after the MPH.", mission:"HIV/AIDS health equity and service planning for underserved NYC communities. Extremely aligned." } },
{ id:1700000013000, title:"Project Manager — Family Self-Sufficiency Program", org:"NYC Housing Authority (NYCHA) — REES", location:"Brooklyn, NY", salary:"$62,868–$85,000", postedDate:"2026-04-21", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/project-manager-family-self-sufficiency-fss-program-in-brooklyn-jid-42912", closeDate:"2026-06-19", requirements:"Manage FSS program (HUD-funded, Section 8 voucher holders). Provide case management, develop individualized service plans, quarterly assessments. Data tracking and HUD reporting. Manage 80+ CBO partnerships.\n\nRequired: Bachelor's + 2 years. TEMPORARY — expires Dec 31, 2026.", notes:"Posted April 21, 2026. TEMPORARY — grant-funded, expires December 31, 2026. Direct service caseload + expiration 4 months into MPH = double dealbreaker. Posting closed June 19, 2026 without application — moved to Withdrawn.", tuitionNote:"", scores:{ qualification:8, enjoyment:3, school:3, location:5, mph:7, mission:9 }, scoreRationale:{ qualification:"Project management, HUD compliance, data tracking, partner coordination, Section 8 context — maps well.", enjoyment:"Caseload of FSS participants with individualized service plans, quarterly assessments, referrals — case management dressed up as project management.", school:"Temporary through December 31, 2026 — expires four months into MPH start. Case management hours would conflict badly.", location:"Brooklyn — doable from Ridgewood but not the easiest commute.", mph:"Economic mobility, housing stability, Section 8 policy, HUD programming — legitimately on the housing/public health pipeline.", mission:"NYCHA Section 8 residents building financial self-sufficiency. Strongly values-aligned." } },
{ id:1700000014000, title:"Administrative Coordinator — Student Services, Social Work", org:"Hunter College — School of Social Work (CUNY)", location:"New York, NY — Upper East Side", salary:"$63,003–$72,236", postedDate:"2026-06-06", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"open_until_filled", url:"https://cuny.jobs/new-york-ny/administrative-coordinator-student-services-school-of-social-work/3937A8A0EAD44A8D8733A3C9BAD119FF/job/", closeDate:"", requirements:"Reporting to Director of Student Services. Maintains and updates files and records. Schedules interviews and appointments for academic advisors. Manages graduate form submission process. Updates and posts semester schedules on departmental website. Drafts and sends correspondence to students and faculty. Assists with planning and logistics of special events, commencement. Supervises college assistants. Assists Dean's office with ad hoc coverage.\n\nRequired: Bachelor's degree.\nPreferred: Two years experience in academic setting.", notes:"Job ID 32303. Posted June 2026. ⏰ SELF-IMPOSED TARGET DATE — actual posting is open until filled, no real deadline. Review began June 15, applications still accepted on rolling basis. Explicitly 'highly student-facing' — concern for enjoyment score. Hunter SSW campus. VERIFIED 2026-08-13: OPEN UNTIL FILLED. June 15 was the start of application review, not a closing date. Stored 2026-07-08 cleared. CLEANUP 2026-08-14: OPEN UNTIL FILLED. Initial review began June 15, 2026. No fixed employer closing date.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:8, enjoyment:4, school:6, location:7, mph:5, mission:7 }, scoreRationale:{ qualification:"Records management, scheduling, correspondence, event logistics, website updates, presentation prep — maps cleanly to her background.", enjoyment:"'Highly student-facing' explicitly called out. Scheduling advisor appointments, student correspondence, supervising college assistants, commencement logistics — more student services than back-end admin.", school:"Hunter in-person but academic departments tend to have schedule flexibility. Review starts June 15.", location:"Hunter Upper East Side — ~40 min from Ridgewood on the M/E.", mph:"School of Social Work context is health/equity adjacent but student services work doesn't build directly toward public health.", mission:"Social Work school serving urban populations, strong values alignment." } },
{ id:1700000015000, title:"Administrative Coordinator — Business Office", org:"Hunter College (CUNY)", location:"New York, NY — Upper East Side", salary:"$84,815–$94,409", postedDate:"2026-06-06", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"open_until_filled", track:"permanent", url:"https://cuny.jobs/new-york-ny/administrative-coordinator-business-office/DFAAC9CB94324820B0058D6A5855AF13/job/", closeDate:"", requirements:"Reporting to Administrative Executive Assistant. Manage system access process for staff (form completion, ticket creation, follow-up). Assist with non-tax levy appointments process. Enter and maintain employee timesheet records. Process and submit expense and purchasing requests. Coordinate P-card, T-card, NET Card administration. Create and enter requisitions. Train new staff on CUNYBuy and business systems. Distribute non-tax levy allocation reports. Update and maintain departmental budget and expense spreadsheets. Maintain confidential records.\n\nRequired: Bachelor's degree.\nPreferred: Two years higher ed and/or fiscal admin. Microsoft Office. PeopleSoft/CUNYFirst experience.", notes:"Job ID 32304. Posted June 2026. ⏰ SELF-IMPOSED TARGET DATE Jul 14 — actual posting is open until filled. Review began June 15, applications still accepted on rolling basis. Highest-scoring new role — pure back-end fiscal ops, no student-facing work, strong salary. APPLY. VERIFIED 2026-08-13: OPEN UNTIL FILLED — CUNY states the search remains open until the position is filled. Stored 2026-07-14 self-imposed date cleared. STILL APPLICABLE. CLEANUP 2026-08-14: OPEN UNTIL FILLED. Initial review began June 15, 2026. No fixed employer closing date.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:9, enjoyment:9, school:7, location:7, mph:4, mission:6 }, scoreRationale:{ qualification:"Expense processing, budget spreadsheets, requisitions, system access management, timesheet records, P-card admin — directly parallels her ops and fiscal coordination background. CUNYBuy is learnable.", enjoyment:"Pure back-end fiscal ops. No student-facing work, no caseload, no events. Reporting to an Executive Assistant. Cleanest back-end role in the tracker.", school:"Hunter in-person but business office roles often have more schedule flexibility than academic affairs. Review begins June 15.", location:"Hunter Upper East Side — ~40 min from Ridgewood on the M/E.", mph:"Business office ops doesn't build toward public health directly, but CUNY tuition waiver is the pipeline to the MPH.", mission:"CUNY mission is genuine even if this role is operationally removed from it." } },
{ id:1700000016000, title:"Public Housing Outreach & Advocacy Coordinator", org:"NYC Mayor's Office to Protect Tenants (MOPT)", location:"New York, NY — 253 Broadway, Manhattan", salary:"$100,000–$105,000", postedDate:"2026-05-30", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/public-housing-outreach-and-advocacy-coordinator-in-manhattan-jid-44098", closeDate:"2026-09-25", requirements:"Support NYCHA tenant organizing efforts including resident associations and citywide coalitions. Build relationships with residents, tenant leaders, and advocacy orgs. Facilitate listening sessions, town halls, and working groups. Serve as MOPT's liaison to NYCHA on tenant protection and resident engagement. Bring NYCHA tenant perspectives into MOPT policy development. Prepare briefings, memos, and reports for MOPT leadership. Represent MOPT at community meetings and public hearings.\n\nRequired: Bachelor's + 2 years housing policy/government experience.\nPreferred: Direct NYCHA experience, multilingual (Spanish), familiarity with NYC government operations.", notes:"Posted May 30, 2026. Closes July 28. Mayor's Office to Protect Tenants — NYCHA tenant protection and housing justice. High mission/MPH alignment, good salary. Concern: community-facing facilitation work rather than back-end ops. PSLF eligible. VERIFIED 2026-08-13: STILL OPEN through 2026-09-25 — the official CityJobs page currently has an active Apply button, so this was wrongly grouped as deadline-passed. ID CORRECTION: actual Job ID is 782233; 44098 is the URL JID.", tuitionNote:"NYC agency, likely DC37-represented — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:7, enjoyment:4, school:6, location:8, mph:8, mission:10 }, scoreRationale:{ qualification:"Housing policy context, stakeholder coordination, written communications, and interagency liaison work all map from her background. The organizing/advocacy framing is a stretch but not disqualifying.", enjoyment:"Facilitating town halls, building tenant coalitions, representing MOPT at community convenings — more external-facing than she wants, though not a direct caseload.", school:"Mayor's Office fast-paced culture; no schedule details but role has some flexibility implied. PSLF eligible.", location:"253 Broadway is downtown Manhattan — very easy commute from Ridgewood.", mph:"NYCHA tenant protection, housing justice, interagency housing policy — directly adjacent to the housing/public health nexus she's building toward.", mission:"Protecting NYCHA tenants from displacement, centering resident voices in city policy. As mission-aligned as anything in the tracker." } },
{ id:1700000017000, title:"Housing Assistant — NYCHA Brooklyn", org:"NYC Housing Authority (NYCHA)", location:"Brooklyn, NY — Nostrand Houses", salary:"$45,435–$73,638", postedDate:"2026-06-05", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/housing-assistant-in-brooklyn-jid-42996", closeDate:"2026-06-25", requirements:"Support management of Nostrand Houses under the Trust and Project-Based Section 8 program. Process annual/interim recertifications. Interview residents; investigate and verify information. Serve as liaison to tenants for open tenancy issues. Respond to resident complaints. Conduct field visits for rent collection, home visits, surveys. Manage unsubsidized/unauthorized households. Attend administrative hearings and court appearances. Maintain accurate records in NYCHA systems.\n\nRequired: Bachelor's or associate's + 1 year housing management experience. Competitive civil service title — exam may be required.", notes:"Posted June 5, 2026. ❌ Posting closed June 25 without application. Competitive civil service title — exam may be required. Direct tenant-facing work including home visits, hearings, complaint resolution. Salary floor low ($45k).", tuitionNote:"NYC agency, likely competitive civil service/DC37 — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:7, enjoyment:3, school:4, location:5, mph:6, mission:9 }, scoreRationale:{ qualification:"Section 8/public housing context maps from Brilliant Corners; records, compliance, HUD familiarity all transfer. Civil service exam may be a barrier.", enjoyment:"Tenant interviews, home visits, complaint resolution, court appearances, recertifications — directly client-facing by definition.", school:"Competitive civil service title and Brooklyn location add friction. Closes June 25 — limited runway.", location:"Nostrand Houses, Brooklyn — doable from Ridgewood but not convenient.", mph:"Public housing operations, HUD Section 8, tenant rights — adjacent to housing/health equity pipeline.", mission:"NYCHA residents and housing preservation. Strongly values-aligned." } },
{ id:1700000018000, title:"HOPWA Program Analyst", org:"NYC Dept of Health & Mental Hygiene — BHHS", location:"Queens, NY — Long Island City (42-09 28th St)", salary:"$62,868–$72,298", postedDate:"2026-05-19", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/hopwa-program-analyst-bureau-of-hepatitis-hiv-and-sti-in-queens-jid-43806", closeDate:"2026-07-18", requirements:"Manage portfolio of HOPWA-funded housing vendors for HIV Care and Treatment Program. Annual programmatic site visits and apartment habitability inspections. Monitor contract performance in eCOMPAS system. Prepare site visit findings, identify gaps, conduct housing violation searches. Quarterly compliance meetings. Technical assistance and capacity building trainings for housing providers. Support annual HOPWA grant application.\n\nRequired: Bachelor's + 2 years community work experience. No exam required.\nPreferred: Knowledge of HOPWA/HUD reporting, HIV housing policy, experience with homelessness/HIV populations.", notes:"Job ID 43806 (seat 1 of 2 — near-identical posting also at JID 43826). Posted May 19, 2026. Closes July 18. PSLF eligible. Highest qualification match in entire tracker — FHSP vendor monitoring, HUD compliance, housing provider oversight maps directly from Brilliant Corners. Field site visits are the main enjoyment concern. ⚠️ Commute revised: Dec 2025 M/F service swap means M no longer stops at Queens Plaza/Court Sq on weekdays — likely needs a transfer, not a direct ride. Worth confirming actual route. VERIFIED 2026-08-13: CLOSED — close 2026-07-18; official page explicitly reads expired. ID CORRECTION: actual Job ID is 781368; 43806 is the CityJobs URL JID, not the Job ID. Status set to Withdrawn 2026-08-14: verified deadline passed before 2026-08-13.", tuitionNote:"NYC agency (DOHMH), likely DC37-represented — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:9, enjoyment:6, school:5, location:5, mph:8, mission:9 }, scoreRationale:{ qualification:"She literally does this job right now — FHSP vendor portfolio, HUD compliance, housing provider monitoring, compliance reporting, site visit coordination all translate directly. Highest qualification score in the tracker.", enjoyment:"Core work is vendor portfolio management, compliance tracking, and contract performance monitoring — genuinely back-end. Field site visits and apartment inspections pull it slightly off pure back-end, but this isn't a caseload role.", school:"Up to 2 days WFH mentioned, helps offset commute uncertainty.", location:"42-09 28th St, Long Island City. Revised down from initial estimate — Dec 2025 M/F weekday swap means the M no longer serves Queens Plaza/Court Sq on weekdays, so this likely requires a transfer, not a single-seat ride.", mph:"Ryan White Part A, HOPWA, HIV housing policy, HUD programming — directly adjacent to the housing/public health nexus she's building toward at CUNY SPH.", mission:"Housing stability for people living with HIV experiencing homelessness. Intersection of the two most values-aligned issue areas in the tracker." } },
{ id:1700000019000, title:"HOPWA Program Analyst (Seat 2)", org:"NYC Dept of Health & Mental Hygiene — BHHS", location:"Queens, NY — Long Island City (42-09 28th St)", salary:"$62,868–$72,298", postedDate:"2026-05-19", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/hopwa-program-analyst-bureau-of-hepatitis-hiv-and-sti-in-queens-jid-43826", closeDate:"2026-07-18", requirements:"Manage portfolio of HOPWA-funded housing vendors. Annual programmatic site visits and apartment habitability inspections. Monitor monthly contract performance in eCOMPAS. Quarterly compliance meetings. Technical assistance and capacity building for housing providers. Support annual HOPWA grant application.\n\nRequired: Bachelor's + 2 years community work experience. No exam required.\nPreferred: HOPWA/HUD reporting knowledge, HIV housing policy, populations affected by homelessness and HIV.", notes:"Job ID 43826 (seat 2 — near-identical to JID 43806). Same role, two open positions. Closes July 18. PSLF eligible. Apply to both. VERIFIED 2026-08-13: CLOSED — close 2026-07-18; official page explicitly reads expired. ID CORRECTION: actual Job ID is 781570; 43826 is the CityJobs URL JID, not the Job ID. Status set to Withdrawn 2026-08-14: verified deadline passed before 2026-08-13.", tuitionNote:"NYC agency (DOHMH), likely DC37-represented — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:9, enjoyment:6, school:5, location:5, mph:8, mission:9 }, scoreRationale:{ qualification:"Same as seat 1 — direct translation from FHSP vendor portfolio management, HUD compliance, and housing provider monitoring at Brilliant Corners.", enjoyment:"Same as seat 1 — back-end compliance/portfolio work with field site visit component.", school:"Same as seat 1 — up to 2 days WFH helps offset commute uncertainty.", location:"42-09 28th St LIC — same building as seat 1. Revised down — Dec 2025 M/F weekday swap means the M no longer serves Queens Plaza/Court Sq on weekdays.", mph:"Ryan White, HOPWA, HIV housing policy — same strong pipeline alignment.", mission:"Same as seat 1 — HIV housing stability is the housing/health equity intersection at its most direct." } },
{ id:1700000020000, title:"Project Manager", org:"Mayor's Office of Contract Services (MOCS)", location:"New York, NY — 255 Greenwich St, downtown Manhattan", salary:"$70,000–$80,000", postedDate:"2026-05-28", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/project-manager-in-manhattan-jid-44024", closeDate:"2026-07-18", requirements:"Support MOCS Executive Team. Manage Director's calendar in partnership with Executive Assistant. Track external engagements and ensure briefing materials delivered on time. Draft briefing memos and background documents. Track follow-up actions and deliverables. Prepare agendas and minutes. Plan staff engagement events. Triage issues escalated to Executive Team. Special projects as assigned.\n\nRequired: Bachelor's degree (or associate's + 2 years, or HS + 4 years admin experience). No exam required.\nPreferred: Executive-level calendar management, high-volume deliverable tracking, strong written/verbal communication, comfort with ambiguity.", notes:"Job ID 44024 / Job ID 781172. Posted May 28, 2026. Closes July 26. PSLF eligible. Mayor's Office of Contract Services — citywide procurement oversight. Executive office coordinator role despite 'Project Manager' title. Fast-paced, entrepreneurial culture language is a mild concern. VERIFIED 2026-08-13: CLOSED — actual close was 2026-07-18, NOT the stored 2026-07-26; official CityJobs page explicitly reads expired. ID CORRECTION: actual Job ID is 781172; 44024 is the URL JID. Status set to Withdrawn 2026-08-14: verified deadline passed before 2026-08-13.", tuitionNote:"NYC agency (MOCS), likely DC37-represented — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:7, enjoyment:6, school:6, location:8, mph:3, mission:5 }, scoreRationale:{ qualification:"Calendar/deliverable management, briefing memos, stakeholder coordination, meeting logistics all map from her ops background. 'Entrepreneurial' framing and fast executive pace is a slight stretch from nonprofit program ops.", enjoyment:"Largely back-end executive support — briefings, tracking, agendas. Mild concern around event planning duties (field day, staff appreciation) and fast-paced ambiguity culture.", school:"Mayor's office — no explicit hybrid policy, but city exec offices often have flexibility. PSLF eligible.", location:"255 Greenwich is downtown Manhattan — very easy commute from Ridgewood, among the best in the tracker.", mph:"Procurement oversight has essentially no public health pipeline.", mission:"City government transparency and procurement efficiency — real civic value but not values-core." } },
{ id:1700000021000, title:"Operations Analyst", org:"NYC Dept of Youth & Community Development (DYCD)", location:"New York, NY — 2 Lafayette St, downtown Manhattan", salary:"$62,868–$97,593", postedDate:"2026-02-07", appliedDate:"2026-07-02", status:"Applied", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/operations-analyst-in-manhattan-jid-40434", closeDate:"2026-09-05", requirements:"Build and enhance data-driven operational tools, processes, and workflows for DYCD Youth Services. Collect, format, and analyze complex data to identify trends. Communicate with contractors on policy, requirements, and technical assistance. Review contract/performance documents, ensure provider compliance. Complete performance reports and data requests. Identify deficiencies and document recommendations. Monitor program submission of documentation and data entry.\n\nRequired: Bachelor's + 2 years experience. No exam required.\nPreferred: MS 365/Excel proficiency, data collection survey platforms, Power Automate, large dataset management, project management.", notes:"Job ID 766438. Posted February 7, 2026. Closes July 3. PSLF eligible. Back-end data and ops role at DYCD. Youth afterschool programs — not MPH-aligned but the work itself is genuinely back-end. Salary ceiling is strong at $97k. Same office as Operations Systems Specialist (JID 40432). VERIFIED 2026-08-13: posting now shows as expired on CityJobs, but its recorded Posted-until value is 2026-09-05, not the stored 2026-07-03 — closeDate updated to the verified value. Application record retained; status stays Applied pending a response.", tuitionNote:"NYC agency (DYCD), likely DC37-represented — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:8, enjoyment:7, school:6, location:8, mph:4, mission:6 }, scoreRationale:{ qualification:"Data systems, compliance tracking, contractor communications, performance reporting, documentation review — maps cleanly to her ops and data background at Brilliant Corners.", enjoyment:"Back-end data and ops with contractor technical assistance as the most external element — genuinely low-caseload, systems-focused work.", school:"Downtown Manhattan city agency — no explicit hybrid info but city agency standard. PSLF eligible.", location:"2 Lafayette St is downtown Manhattan — very easy commute from Ridgewood, among the best in the tracker.", mph:"Youth afterschool programming doesn't connect to public health pipelines, but the ops/data skills are transferable.", mission:"DYCD youth community development is equity-aligned even if not housing/health core." } },
{ id:1700000023000, title:"Contract Manager — Population Health Data Science", org:"NYC Dept of Health & Mental Hygiene — CPHDS", location:"Queens, NY — Long Island City (30-30 47th Ave)", salary:"$68,214–$110,000", postedDate:"2026-05-13", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/contract-manager-center-for-population-health-data-science-administration-in-queens-jid-43606", closeDate:"2026-07-11", requirements:"Manage full lifecycle procurement and contract administration for the Center for Population Health Data Science. RFPs, sole source procurements, intergovernmental agreements, contract amendments, scopes of work, vendor engagement. Coordinate with ACCO, General Counsel, Finance, and IT. Monitor contract expenditures and deliverables in PASSPort. Develop procurement tracking systems and dashboards. Provide managerial guidance to program and admin staff.\n\nRequired: Bachelor's + 5 years experience including 2 years managerial/executive capacity (Administrative Business Promoter title — exam may be required).\nPreferred: Graduate study may substitute for general experience year-for-year.", notes:"Job ID 780780 / JID 43606. Posted May 13, 2026. Closes July 11. PSLF eligible. CPHDS is DOHMH's health equity data modernization arm — five priority areas include Data for Equity & Social Justice and Advanced Epidemiology & Analytics. ⚠️ Exam may be required (Competitive-1: Administrative Business Promoter 1000C). Min quals require 2 years managerial/executive experience — her current Program Supervisor role at Brilliant Corners is the argument. Address in cover letter. ⚠️ Commute revised: Dec 2025 M/F service swap means the M no longer stops at Queens Plaza/Court Sq on weekdays — likely needs a transfer, not a direct ride. VERIFIED 2026-08-13: CLOSED — close 2026-07-11; official CityJobs page explicitly reads expired. Status set to Withdrawn 2026-08-14: verified deadline passed before 2026-08-13.", tuitionNote:"NYC agency (DOHMH), Administrative Business Promoter title (Competitive-1) — likely DC37-represented. DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:6, enjoyment:8, school:5, location:5, mph:8, mission:9 }, scoreRationale:{ qualification:"Full lifecycle contract/procurement maps directly from BC ops background. Gap is the explicit 2-year managerial/executive requirement and competitive civil service title — her Program Supervisor role is the argument, but it's a stretch vs. a contract-specific management track.", enjoyment:"Procurement planning, vendor management, scope drafting, budget monitoring, PASSPort tracking — genuinely back-end contract ops with no caseload. One of the cleanest work profiles in the tracker.", school:"DOHMH standard up to 2 days WFH, helps offset commute uncertainty.", location:"30-30 47th Ave, LIC. Revised down from initial estimate — Dec 2025 M/F weekday swap means the M no longer serves Queens Plaza/Court Sq on weekdays, so this likely requires a transfer.", mph:"CPHDS mandate is explicitly health equity data infrastructure — supporting that through procurement is directly adjacent to post-MPH public health work.", mission:"Center for Population Health Data Science: data systems for equity, social justice, and equitable health outcomes across NYC. As mission-aligned as anything in the tracker for an admin/ops role." } },
{ id:1700000024000, title:"Project Manager — Division of Tenant & Owner Resources", org:"NYC Dept of Housing Preservation & Development (HPD)", location:"New York, NY — 100 Gold St, downtown Manhattan", salary:"$62,868–$72,298", postedDate:"2026-05-20", appliedDate:"2026-07-02", status:"Applied", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/project-manager-for-the-division-of-tenant-and-owner-resources-in-nyc-all-boros-jid-43869", closeDate:"2026-07-19", requirements:"Maintain and prepare reports and statistical analyses on unit operations, performance, compliance, and projects for the Director's review. Assist with creation/design/implementation of reports in HPD's Business Intelligence systems. Represent the unit in internal and external meetings. Review internal and federal policy changes with the Director, assist training staff on changes. Propose, coordinate, and implement projects to maximize compliance and performance. Draft notices, procedure documents, letters, meeting materials, correspondence. Respond to inquiries from owners, HPD divisions, and stakeholders. Coordinate with HAS units and HPD divisions on tenant transfers, case assignments, reasonable accommodation requests.\n\nRequired: Bachelor's + 2 years community work experience (Community Coordinator title, Non-Competitive-5). No exam required.\nPreferred: Strong Excel/Access, BI systems experience, analytical/detail-oriented, ability to work with minimal supervision.", notes:"Job ID 781574. Posted May 20, 2026. Closes July 19. PSLF eligible. Non-Competitive-5 title — no exam required, unlike many other HPD/DOHMH roles. Sibling posting to the DTOR Coordinator role but without staff supervision or evening/weekend language — cleaner back-end fit. 100 Gold St is HPD HQ, same building as several other saves. One of the highest-scoring roles in the tracker. VERIFIED 2026-08-13: close 2026-07-19 confirmed and the CityJobs page explicitly reads expired. Application record retained; status stays Applied pending a response.", tuitionNote:"NYC agency (HPD), likely DC37-represented (Community Coordinator title) — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:8, enjoyment:8, school:6, location:8, mph:7, mission:8 }, scoreRationale:{ qualification:"Reports/statistical analysis, BI dashboard design, policy documentation, drafting correspondence, cross-division coordination map cleanly to her ops and compliance background. No staff supervision required, unlike the sibling Coordinator posting.", enjoyment:"Almost entirely back-end: reports, BI systems, policy documentation, inquiry response, cross-division coordination. Occasional meeting representation but no caseload — notably cleaner than the Coordinator version of this role.", school:"No evening/weekend language in this posting, unlike the Coordinator role. Standard city agency hours implied.", location:"100 Gold St is HPD HQ, downtown Manhattan — easy commute from Ridgewood, same building as several other tracked roles.", mph:"Section 8/HCV program analytics and HUD policy work — same housing/health nexus as other HPD and HOPWA roles in the tracker.", mission:"HPD's affordable housing mission, direct support of low-income families via rental subsidies. Strong values alignment." } },
{ id:1700000025000, title:"Tenant Organizer — Queens/Brooklyn", org:"Communities Resist (CoRe)", location:"Brooklyn/Queens — hybrid, fieldwork-heavy", salary:"$64,137–$107,931", postedDate:"", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"rolling", url:"https://communitiesresist.org/job/tenant-organizer-queens-brooklyn/", closeDate:"", requirements:"Tenant organizing combating gentrification, displacement, and structural injustice, primarily in Brooklyn and Queens. Develop tenant associations; partner with staff attorneys to combat landlord harassment; protect tenants facing eviction; organize Know-Your-Rights workshops; conduct door-to-door outreach and canvassing; manage high caseload with case data tracking and grant reporting.\n\nRequired: 2+ years housing rights advocacy/organizing. Fluency in Spanish, Mandarin, Korean, Bengali, Arabic, or another language common in Brooklyn/Queens. Frequent evening/weekend availability. Ability to walk multiple flights of stairs, lift up to 20lbs, canvass outdoors.\nUnion position (UAW Local 2325), CBA step schedule, salary not negotiable. Rolling applications.", notes:"⏰ SELF-IMPOSED TARGET DATE — actual process is rolling applications by design, no real deadline. Direct community organizing role, not back-end ops. Mission is extremely aligned (anti-displacement work in her future neighborhood) but the role structure is the opposite of what she's optimizing for. Logged for completeness — low overall fit. VERIFIED 2026-08-13: ROLLING BASIS — listed as a current opening and the posting states applications are considered on a rolling basis. Stored 2026-07-16 cleared.", tuitionNote:"Nonprofit, UAW Local 2325-represented — no tuition benefit information available. Not a CUNY, NYC agency, or H+H employer, so the usual benchmarks don't apply. Unknown.", scores:{ qualification:3, enjoyment:1, school:1, location:6, mph:7, mission:10 }, scoreRationale:{ qualification:"No language fluency in the required list, no direct tenant-organizing/litigation-support experience, though housing system knowledge (HPD, rent stabilization, HCR) transfers from her FHSP background.", enjoyment:"Door-knocking, canvassing, lifting 20lbs, high caseload management — about as far from the back-end ops profile she's targeting as a role gets.", school:"Frequent evening and weekend tenant meetings are explicit and structural to the job, not occasional — direct conflict with MPH coursework.", location:"Hybrid with fieldwork concentrated in Brooklyn/Queens — plausible commute from Ridgewood depending on specific buildings/neighborhoods assigned.", mph:"Tenant displacement and housing rights work sits on the social determinants of health pipeline she's building toward, even though the role itself isn't back-end.", mission:"Anti-displacement and anti-gentrification organizing in her own future neighborhood. As mission-aligned as anything in the tracker." } },
{ id:1700000026000, title:"Housing Specialist", org:"Urban Pathways", location:"New York, NY — 9th Avenue, Manhattan — hybrid (4 days office/1 remote)", salary:"$27.39–$36.98/hr (~$57k–$77k)", postedDate:"", appliedDate:"", status:"Saved", linkType:"employer_portal", deadlineType:"not_published", url:"https://urbanpathways.org/careers/", closeDate:"", requirements:"Provide clinical case management and housing placement support for clients experiencing homelessness. Review and complete housing applications (HRA 2010e, LINC, HPD, etc). Manage and track housing packages submitted to DHS, OMH, HPD. Liaise with landlords/rental agents. Escort clients to housing interviews. Provide comprehensive case management: entitlements, employment, medical/mental health/substance use services. Crisis intervention, daily living skills support, conflict resolution. Conduct field work including home visits and outreach. Facilitate client groups and staff training.\n\nRequired: Bachelor's degree. Experience with NYC housing subsidies/programs required. Master's in social work preferred. Flexible schedule including weekends, holidays, evenings required. Lift up to 25lbs.", notes:"Posted ~3 days before pull, requisition ID 1397, no close date listed. ⏰ SELF-IMPOSED TARGET DATE — no actual close date known. Clinical case management role for individuals experiencing homelessness, serious mental illness, and substance use disorder. Mandatory weekend/holiday/evening schedule and direct caseload — same dealbreaker pattern as Tenant Organizer. Logged for completeness — low overall fit. VERIFIED 2026-08-13: no fixed deadline found; role still advertised at the matching hourly range and the careers page is active. Stored 2026-07-14 cleared. CLEANUP 2026-08-14: Link is the generic Urban Pathways careers page; a requisition-specific page is still needed.", tuitionNote:"Nonprofit — posting mentions generic 'professional development opportunities' with no specific tuition dollar amount. Not a CUNY, NYC agency, or H+H employer. Unknown — would need to ask HR directly.", scores:{ qualification:6, enjoyment:2, school:1, location:7, mph:6, mission:8 }, scoreRationale:{ qualification:"Housing subsidy applications (HRA 2010e, LINC, HPD), client database tracking, landlord liaison, and placement reporting transfer from her FHSP background. Clinical case management and counseling components (crisis intervention, substance use/mental health support) are outside her direct experience.", enjoyment:"Clinical case management for individuals experiencing homelessness, serious mental illness, and substance use disorder. Home visits, client escorting, group facilitation, crisis intervention — direct service caseload work, the opposite of her target profile.", school:"Explicit requirement to work a flexible schedule including weekends, holidays, and evenings — same hard conflict pattern as other direct-service roles in the tracker.", location:"9th Ave Manhattan, hybrid 4 days office/1 remote — reasonable commute from Ridgewood.", mph:"Direct social determinants of health work — homelessness, housing-as-healthcare, behavioral health integration — genuinely relevant to public health practice even though the role is clinical/direct service rather than policy or analytics.", mission:"Serving people experiencing homelessness and mental illness toward permanent housing. Strongly values-aligned." } },
{ id:1700000027000, title:"Housing Equity Associate", org:"NYC Office of the Public Advocate", location:"New York, NY — 1 Centre St, Manhattan", salary:"$63,916 (flat)", postedDate:"2026-06-15", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/housing-equity-associate-in-manhattan-jid-44498", closeDate:"2026-07-15", requirements:"Support the Deputy Public Advocate for Housing Equity on organizing strategies, policy research, stakeholder engagement, and rapid response. Build relationships with CBOs, advocacy groups, tenant associations. Represent the Office at community meetings, hearings, forums, including evenings and weekends. Staff the Public Advocate at public/community events. Monitor media, legislative developments, and agency actions on housing policy. Draft briefings, memoranda, issue summaries, fact sheets. Coordinate rapid response during housing emergencies.\n\nRequired: Bachelor's degree or equivalent experience in public policy, urban studies, political science, social sciences, or related field. No exam required (Unclassified Service-6).\nPreferred: Community engagement/organizing/advocacy experience, housing policy knowledge, NYC/NYS govt familiarity, bilingual, NYS driver's license, evening/weekend availability, five-borough travel.", notes:"Job ID 783358. Posted June 15, 2026. Closes July 15. PSLF eligible. ⚠️ Direct link couldn't be verified via search — linked to cityjobs search instead, search 'Housing Equity Associate' to find the live posting. Evening/weekend attendance named twice in posting as core duty, not occasional. Flat salary with no range — low for the policy-research scope implied. Strongest MPH alignment of the recent batch (housing policy + equity research) but the stakeholder/representation core function and schedule conflict pull it down significantly. VERIFIED 2026-08-13: CLOSED — close 2026-07-15; official CityJobs page explicitly reads expired. Direct URL recorded in place of the previous search link. Status set to Withdrawn 2026-08-14: verified deadline passed before 2026-08-13.", tuitionNote:"NYC agency (Public Advocate), Unclassified Service-6 title — likely DC37 or non-union exempt; benefit unclear. If DC37, capped at ~$1,500/year via the Municipal Employees Education Fund. Not individually confirmed.", scores:{ qualification:6, enjoyment:3, school:2, location:8, mph:8, mission:9 }, scoreRationale:{ qualification:"Policy research, briefing memos, fact sheets, and legislative tracking map to her writing/research skills, but the core function is stakeholder relations and organizing strategy support, not analysis — she has no direct policy advocacy or government relations experience.", enjoyment:"Representing the office at community meetings, hearings, and convenings 'including evenings and weekends' is named twice as a core duty. Staffing the Public Advocate at public events and five-borough travel. Relationship/representation work, not back-end research.", school:"Evening/weekend attendance explicit and repeated in the posting — direct structural conflict with MPH coursework.", location:"1 Centre St is downtown Manhattan, easy commute from Ridgewood.", mph:"Housing policy research, equity advocacy, and systemic inequity analysis sit squarely on the public health policy pipeline — probably the strongest MPH alignment in the recent batch of pulls.", mission:"Citywide housing equity advocacy at one of the most direct civic levels short of legislation itself." } },
{ id:1700000028000, title:"Housing Quality Enforcement Specialist — Division of Budget & Program Operations", org:"NYC Dept of Housing Preservation & Development (HPD)", location:"New York, NY — 100 Gold St, downtown Manhattan", salary:"$44,545–$51,227", postedDate:"2026-05-26", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/housing-quality-enforcement-specialist-for-the-division-of-budget-and-program-operations-in-nyc-all-boros-jid-44014", closeDate:"2026-07-25", requirements:"Case management functions to assist and expedite Section 8 vouchers. Performs research, maintains records, generates reports. Works with field staff to ensure apartment inspections are complete and data accurate. Coordinates with tenants for inspection access. Reviews and assigns field inspection routes, communicates with inspectors. Works with HPD Info and Section 8 Elite Programs. Answers/routes incoming calls. May assist drafting written responses to tenant/landlord/management agency inquiries. Coordinates mailings, files, electronic folders.\n\nRequired: HS diploma + 3 years community work experience (Community Associate title, Non-Competitive-5, entry-level). No exam required.\nPreferred: Strong communication and customer service skills, bilingual a plus, Section 8/rental subsidy experience a plus. May be required to work evenings and weekends.", notes:"Job ID 781987. Posted May 26, 2026. Closes July 25. PSLF eligible. ⚠️ Direct link couldn't be verified — this title reposts frequently and search only surfaces expired older versions; linked to HPD job search instead, search 'Housing Quality Enforcement Specialist' to find the live posting. Entry-Level title (Community Associate) — a step down in seniority from her current role, and salary ($44.5–51k) is well below her other saves. Coordination of inspections rather than fieldwork herself — more back-end than Tenant Organizer/Housing Specialist, but conditional evening/weekend language and phone-routing/customer-service duties pull it down. Same building (100 Gold St) as DTOR Project Manager (~75%), which is the stronger sibling role to prioritize. VERIFIED 2026-08-13: CLOSED — close 2026-07-25; official CityJobs page explicitly reads expired. Direct URL recorded in place of the previous search link. Status set to Withdrawn 2026-08-14: verified deadline passed before 2026-08-13.", tuitionNote:"NYC agency (HPD), Community Associate title — likely DC37-represented. DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:7, enjoyment:6, school:4, location:8, mph:6, mission:8 }, scoreRationale:{ qualification:"Records management, report generation, inspection route coordination, Elite Section 8 systems work, and tenant/landlord correspondence drafting map well to her ops background. Entry-level (Community Associate) title is a step down from her current seniority.", enjoyment:"She coordinates inspections rather than conducting them herself — scheduling tenant access, assigning inspector routes, maintaining records. More back-end than direct fieldwork roles, though phone-routing and customer service duties add a service layer.", school:"Conditional 'may be required to work evenings and weekends' language — present but less certain than in sibling DTOR Coordinator or Public Advocate postings.", location:"100 Gold St is HPD HQ, same building as the DTOR Project Manager and several other tracked roles — easy commute from Ridgewood.", mph:"Housing Quality Standards inspections are directly about habitability and health-relevant living conditions — genuine housing/health nexus relevance.", mission:"Direct support of HUD-subsidized housing quality and tenant access to safe housing. Strong values alignment." } },
{ id:1700000029000, title:"Assistant Coordinating Manager — Managed Care Finance", org:"NYC Health + Hospitals — Elmhurst Hospital Center", location:"Queens, NY — Elmhurst", salary:"$55,105–$63,371", postedDate:"", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"not_published", url:"https://careers.nychhc.org/psc/hrtam/EMPLOYEE/HRMS/c/HRS_HRAM_FL.HRS_CG_SEARCH_FL.GBL?Action=U&FOCUS=Applicant&JobOpeningId=131550&Page=HRS_APP_JBPST_FL&PostingSeq=1&SiteId=1", closeDate:"", requirements:"Assists in planning, organizing, controlling, and coordinating administrative and office operations integrating business/management support systems with health care and patient support systems. Conducts studies on departmental operations, makes recommendations. Assists in budgetary planning, reviews operating costs, prepares department budgets. Serves as liaison between department divisions and Central Office. Evaluates office production, revises procedures. Establishes correspondence procedures. Formulates records retention/disposal procedures. Supervises office administration and recordkeeping. Assigns/schedules staff. May represent departmental administrator in external contacts with community organizations.\n\nRequired: Bachelor's in Business Admin, Community Health, Psychology, or related discipline + 1 year supervisory/administrative experience in business management or health care/patient systems administration. Non-Competitive title — no exam required.", notes:"Job ID 131550. Elmhurst Hospital Center, Managed Care Finance department. ⏰ SELF-IMPOSED TARGET DATE — no actual close date known for this posting. Fixed 8am-4pm, 35-hour week — no evening/weekend language, one of the cleanest schedules in the tracker. Strong qualification match to her FHSP background. Elmhurst is a cross-borough commute from Ridgewood without a direct line, the main drawback. VERIFIED 2026-08-13: live in the H+H careers system with no public closing date. Stored 2026-07-05 was not an employer deadline and has been cleared.", tuitionNote:"H+H — may qualify for managerial tuition reimbursement (up to $5,000/year) or 1199SEIU tuition assistance depending on title classification — verify eligibility for this specific Non-Competitive managerial title before counting on it.", scores:{ qualification:9, enjoyment:8, school:8, location:5, mph:5, mission:7 }, scoreRationale:{ qualification:"Office/admin systems coordination, budget planning and cost studies, records management, liaison between department and Central Office, and staff supervision map directly onto her FHSP program supervision work. Only 1 year of supervisory/admin experience required, well within her background.", enjoyment:"Almost entirely back-end systems and admin work — budget review, procedure manuals, records retention, liaison duties. The external community-contact duty is minor and occasional, not core to the role.", school:"Fixed 8am-4pm, 35-hour week, no evening/weekend language at all — one of the cleanest schedules in her tracker.", location:"Elmhurst is central Queens — a real cross-borough commute from Ridgewood without a direct train line, likely 45-60 minutes depending on route.", mph:"Managed Care Finance at a public hospital touches Medicaid/insurance operations with real public health system relevance, though more finance-administration than policy or community health.", mission:"Elmhurst is one of NYC's safety-net hospitals serving a heavily immigrant, working-class Queens population — genuine public mission alignment." } },
{ id:1700000030000, title:"Labor Relations Specialist", org:"NYC Health + Hospitals — Woodhull", location:"Brooklyn, NY — Woodhull", salary:"$108,000–$111,000", postedDate:"", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"date", url:"https://careers.nychhc.org/psc/hrtam/EMPLOYEE/HRMS/c/HRS_HRAM_FL.HRS_CG_SEARCH_FL.GBL?Action=U&FOCUS=Applicant&JobOpeningId=134598&Page=HRS_APP_JBPST_FL&PostingSeq=1&SiteId=1", closeDate:"2026-10-19", requirements:"Participates in administration of Labor Relations programs. Prepares progress reports, analyzes union request impacts, prepares management rebuttals/strategies. Investigates and processes employee grievances, prepares recommendations. Serves as Hearing Officer for grievances; represents the Corporation at City Office of Labor Relations appeals and arbitration hearings. Maintains liaison with union representatives. Conducts labor relations research for program development.\n\nRequired: Bachelor's in Personnel, Public/Business Administration, Economics, Management, Law, or related discipline + 3 years progressively responsible experience in labor relations, including negotiation and administration of agreements. Managerial title.", notes:"Job ID 134598. Woodhull (Williamsburg/Bushwick) — genuinely close to Ridgewood, one of her shortest potential commutes. ⏰ SELF-IMPOSED TARGET DATE — no actual close date known. Fixed 9am-5pm schedule. Highest salary in the entire tracker ($108-111k) but real qualification gap: labor relations/grievance/arbitration experience is a distinct specialization she doesn't have on paper. Long-shot given the salary upside, but not a strong fit on paper. VERIFIED 2026-08-13: live in the H+H careers system with no public closing date. Stored 2026-07-12 cleared. CLEANUP 2026-08-14: Official H+H closing date verified as 2026-10-19.", tuitionNote:"H+H — confirmed Managerial classification, the same Group 11-equivalent track as the Onboarding Specialist and Labor Relations Associate. Likely eligible for the $5,000/year managerial tuition reimbursement program.", scores:{ qualification:3, enjoyment:5, school:7, location:7, mph:2, mission:5 }, scoreRationale:{ qualification:"Grievance investigation, hearing officer duties, arbitration representation, and union contract negotiation/administration require specialized labor relations experience she doesn't have — program supervision and vendor management don't substitute for negotiation/arbitration background. A genuine credential gap, not just a stretch.", enjoyment:"No caseload or fieldwork, standard day shift — but adversarial, quasi-legal work representing the Corporation at arbitration is meaningfully different in character from the back-end compliance/ops work she's targeted elsewhere.", school:"Standard 9am-5pm, no evening/weekend language — one of the better schedules in the batch.", location:"Woodhull is in Williamsburg/Bushwick — genuinely close to Ridgewood, likely one of her shortest commutes if it came through.", mph:"Labor relations has essentially no connection to the housing/public health pipeline she's building toward.", mission:"Supporting NYC's public hospital system has indirect value, but this specific role is internal HR/labor administration, not patient- or community-facing impact." } },
{ id:1700000031000, title:"Onboarding Specialist", org:"NYC Health + Hospitals — Harlem Hospital", location:"Manhattan, NY — Harlem", salary:"$60,000–$65,000", postedDate:"", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"date", url:"https://careers.nychhc.org/psc/hrtam/EMPLOYEE/HRMS/c/HRS_HRAM_FL.HRS_CG_SEARCH_FL.GBL?Action=U&FOCUS=Applicant&JobOpeningId=133683&Page=HRS_APP_JBPST_FL&PostingSeq=1&SiteId=1", closeDate:"2026-09-25", requirements:"Ensures successful completion of onboarding activities; confirms new hires/rehires/transfers meet minimum quals. Prepares offer letters, onboarding packages via HCM system. Coordinates confidential onboarding activities including scheduling, Occupational Health appointments, new employee orientation enrollment. Serves as point of contact for new hires. Reviews onboarding documentation for completeness/accuracy/compliance. Communicates with hiring managers on progress. Enters candidate data into HCM system, updates trackers. Reviews Form I-9, assists with E-Verify audits. Conducts primary source verification of licensures/certifications. Captures digital fingerprints. May attend job fairs.\n\nRequired: Bachelor's in HR Management, Business Admin, Public Relations, Healthcare Admin, Psychology, Communications, or related discipline — no specific years of experience required under this option. OR Associate's + 2 years HR experience (1 year onboarding). Civil Service Classification: Managerial.", notes:"Job ID 133683. Harlem Hospital, HR Onboarding Services. ⏰ SELF-IMPOSED TARGET DATE — no actual close date known. Confirmed Managerial classification — genuine Group 11-equivalent track, makes the $5,000 tuition reimbursement program plausible. Fixed 9am-5pm, no evening/weekend language. Cleanest back-end profile in the H+H batch. VERIFIED 2026-08-13: live in the H+H careers system with no public closing date. Stored 2026-07-10 cleared. CLEANUP 2026-08-14: Official H+H closing date verified as 2026-09-25.", tuitionNote:"H+H — confirmed Managerial classification, the more reliable path to the $5,000/year managerial tuition reimbursement program (vs. the ambiguous Non-Competitive ACM titles).", scores:{ qualification:7, enjoyment:8, school:8, location:7, mph:2, mission:4 }, scoreRationale:{ qualification:"Process compliance, documentation review and tracking, HCM data entry, scheduling, background/credential verification map onto her admin background. Option 1 requires only a relevant Bachelor's with no specific years of experience — a notably low bar relative to her other saves.", enjoyment:"Almost entirely back-end: scheduling, document review, data entry, tracking metrics, I-9/background checks. No caseload, no crisis work, no public-facing service delivery — one of the cleanest back-end profiles in the entire tracker.", school:"Fixed 9am-5pm, no evening/weekend language at all.", location:"Harlem Hospital — same general commute as her other Harlem-based CUNY saves, ~35 min from Ridgewood on the A/C.", mph:"HR onboarding administration has no meaningful connection to public health or housing policy — the clearest tradeoff in this role.", mission:"Indirect support of H+H's broader mission by keeping the workforce staffed, but not community- or patient-facing." } },
{ id:1700000032000, title:"Labor Relations Associate", org:"NYC Health + Hospitals — Central Office", location:"Bronx, NY", salary:"$68,000 (flat)", postedDate:"2026-03-04", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"date", track:"permanent", url:"https://careers.nychhc.org/psc/hrtam/EMPLOYEE/HRMS/c/HRS_HRAM_FL.HRS_CG_SEARCH_FL.GBL?Action=U&FOCUS=Applicant&JobOpeningId=132883&Page=HRS_APP_JBPST_FL&PostingSeq=1&SiteId=1", closeDate:"2026-08-30", requirements:"Coordinates and implements labor relations functions. Assists in collective bargaining negotiations, arbitration, mediation by collecting/preparing supporting documentation. Participates in processing/investigating employee grievances, assists with resolution recommendations. Coordinates and tracks grievance procedural steps and deadlines; tracks Executive Order 75 union releases. Resolves/redirects employee relations inquiries. Serves as liaison for data needs including LR TEAAM application. Maintains labor relations records/databases. Prepares reports/presentations. Maintains liaison with union partners, Mayor's OLR and OCB. Assists scheduling/coordinating trainings, meetings, hearings. May manage Labor Relations calendar, facilitate invoice/billing, assist procurement.\n\nRequired: Bachelor's in HR Management, Labor Relations, Business Admin, Public Relations, Healthcare Admin, Law, Business Law, Political Science, Sociology, Industrial Labor Relations, or related discipline — no specific years of experience required under this option. Civil Service Classification: Managerial.", notes:"Job ID 132883. Posted March 4, 2026, closes August 30. Confirmed Managerial classification — genuine $5,000 tuition reimbursement candidate. Entry-level sibling to the Labor Relations Specialist (134598) — option 1 min quals require only a relevant Bachelor's, no labor relations experience, unlike the Specialist role's 3-year requirement. Coordination/documentation/tracking work rather than negotiation or arbitration representation — much closer to her actual background. Bronx commute from Ridgewood is the main drawback, likely 60+ minutes. CLEANUP 2026-08-14: Official H+H closing date verified as 2026-08-30.", tuitionNote:"H+H — confirmed Managerial classification, strong candidate for the $5,000/year managerial tuition reimbursement program.", scores:{ qualification:8, enjoyment:7, school:8, location:4, mph:2, mission:5 }, scoreRationale:{ qualification:"No years of labor relations experience required under option 1 — just a relevant Bachelor's. The work itself (collecting/preparing grievance documentation, tracking deadlines and procedural steps, maintaining databases, liaising with OLR/OCB, scheduling hearings) is coordination and documentation support, not negotiation or arbitration representation — maps onto her FHSP compliance-tracking and stakeholder-liaison background well.", enjoyment:"Mostly back-end: data tracking, records maintenance, report prep, scheduling. Some liaison work with union partners and employees over grievances has a mild adversarial edge, but she's supporting the process rather than representing the Corporation at hearings herself.", school:"Fixed 9am-5pm, no evening/weekend language.", location:"Bronx is a genuine cross-borough haul from Ridgewood, likely 60+ minutes depending on facility and route — one of the longer commutes in her tracker.", mph:"Labor relations still has no real connection to housing/public health policy.", mission:"Same indirect H+H mission support as the other internal HR/labor roles." } },
{ id:1700000033000, title:"Confidential Executive Associate", org:"CUNY — University Human Resources, Central Office", location:"New York, NY — Manhattan", salary:"$98,995–$109,898", postedDate:"", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"open_until_filled", url:"https://cuny.jobs/new-york-ny/confidential-executive-associate/29C057E228B94BD9882E7A8A5B8C31DF/job/", closeDate:"", requirements:"Provides high-level administrative, operational, and strategic support to UHR Chief of Staff and Vice Chancellor's leadership team. Manages Vice Chancellor's calendar, coordinates meetings/events across Chancellery, union leadership, service partners. Oversees logistics for executive meetings/speeches/appearances: venues, vendor relationships/payments, agendas, IT coordination. Supports procurement: credit card reconciliation, invoices, compliance with CUNY financial policies. Manages communications on behalf of Vice Chancellor and UHR. Maintains office records/retention.\n\nRequired: Bachelor's + 6 years relevant experience. Higher Education Associate title, Exempt, excluded from union representation. Hybrid eligible.", notes:"Job ID 32407. ⏰ SELF-IMPOSED TARGET DATE — actual posting is open until filled, no real deadline. Highest CUNY salary in the tracker by far — nearly $30k above the next-best Hunter role. Explicitly hybrid eligible (not just 'may be eligible'). Full tuition waiver stacks on top. Real question mark: 6 years relevant experience required, the steepest bar among her CUNY saves — worth a gut-check on whether her FHSP/BC tenure clears it, but likely does given total years in nonprofit ops. VERIFIED 2026-08-13: OPEN UNTIL FILLED. The stored 2026-07-03 was not an employer deadline and has been cleared. Still live. CLEANUP 2026-08-14: OPEN UNTIL FILLED. No fixed employer closing date.", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:7, enjoyment:7, school:7, location:8, mph:3, mission:5 }, scoreRationale:{ qualification:"Calendar/workflow management, event/meeting logistics, vendor management, procurement/credit card reconciliation, record retention map closely to the MOCS PM and DTOR PM work already scoring well. The 6-year experience minimum is meaningfully higher than most of her other saves — likely cleared given her total nonprofit ops tenure, but worth confirming before applying.", enjoyment:"Almost entirely back-end executive support: calendar, procurement, vendor relationships, records, communications. Coordinating with union leadership and the Chancellery on convenings is occasional, not core.", school:"Explicitly hybrid eligible — rare and valuable for evening MPH coursework, though noted as subject to change.", location:"Central Office, Manhattan — generally one of CUNY's most consistently good-commute locations from Ridgewood.", mph:"HR executive support has no real public health/housing pipeline relevance.", mission:"CUNY's broader public education mission is real, but supporting a Vice Chancellor's HR office is operationally distant from direct student or community impact." } },
{ id:1700000034000, title:"Administrative Specialist — Provost's Office", org:"CUNY — Graduate Center", location:"New York, NY — Manhattan", salary:"$79,598–$98,995 (rising to $82,384–$102,460 on 9/1/26)", postedDate:"", appliedDate:"", status:"Withdrawn", linkType:"aggregator", deadlineType:"date", url:"https://careers.insidehighered.com/job/3520860/administrative-specialist-provost-s-office-/", closeDate:"2026-07-09", requirements:"Reports to Director for Academic Operations. Budgetary oversight of Centers and Institutes — tax-levy and non-tax-levy funds, endowment spending planning, drafting distribution letters/memoranda. Budget administration including credit card reconciliation, audits. Provides reports to Provost for data-driven decisions. Coordinates flights/hotels for external visitors, reviewers, guest speakers, faculty candidates. Manages inquiries from faculty/Business Office/programs. Manages office databases/files. Enters requisitions in CUNYBuy, handles GC Foundation payments/reimbursements, vendor communications. Ad hoc projects: research, event coordination, training sessions.\n\nRequired: Bachelor's + 4 years relevant experience. Higher Education Assistant title, Non-exempt. Hybrid (4 days office/1 remote).", notes:"Job ID 32312. Closes July 9 — URGENT. One of the highest scores in the entire tracker, tied with the DTOR Project Manager. Real hybrid schedule (4/1, not just 'eligible'). Duty list — budget oversight, credit card reconciliation, requisitions, vendor comms, reporting — is close to a one-to-one match with her FHSP work. Lower experience bar (4 years) than the Confidential Executive Associate role. Full tuition waiver applies. VERIFIED 2026-08-13: CLOSED — fixed close date 2026-07-09 corroborated. Stored date was correct. Status set to Withdrawn 2026-08-14: verified deadline passed before 2026-08-13. Posting link recorded from the verified source (Inside Higher Ed listing; the CUNY GC page itself was not captured).", tuitionNote:"CUNY — full tuition waiver for graduate study (covers MPH at CUNY SPH)", scores:{ qualification:9, enjoyment:8, school:7, location:8, mph:3, mission:5 }, scoreRationale:{ qualification:"Budget oversight across tax-levy/non-tax-levy funds, credit card reconciliation, audits, CUNYBuy requisitions, vendor communications, and data reports for leadership decisions are essentially the same skill cluster as her FHSP vendor/budget/compliance work, almost duty-for-duty. Only 4 years required, comfortably cleared.", enjoyment:"Pure back-end fiscal/admin operations: budgets, reconciliation, requisitions, reports, database management. The only outward-facing piece is coordinating travel/lodging for visiting faculty and reviewers — logistics, not service delivery.", school:"Explicit hybrid, 4 days office/1 remote — concrete and reliable, not just possible.", location:"Graduate Center is on 5th Ave near 34th St, Manhattan — one of the better Manhattan commutes from Ridgewood.", mph:"Academic budget administration has no real public health/housing tie, same tradeoff as her other strong CUNY admin roles.", mission:"CUNY's broader public education mission, but this role is operationally distant from direct student impact — similar to the Hunter Business Office role already flagged as a top pick." } },
{ id:1700000022000, title:"Executive Assistant to the Deputy Commissioner", org:"NYC Dept of Health & Mental Hygiene", location:"Queens, NY — Long Island City (42-09 28th St)", salary:"$68,209–$78,440", postedDate:"2026-05-02", appliedDate:"", status:"Withdrawn", linkType:"direct_employer", deadlineType:"date", url:"https://cityjobs.nyc.gov/job/executive-assistant-to-the-deputy-commissioner-in-queens-jid-43300", closeDate:"2026-06-28", requirements:"Manage all aspects of Deputy Commissioner's calendar (Family & Child Health division). Correspondence Tracking System liaison for Mayor's Management Report. Arrange transportation and travel logistics. Compile daily meeting binders. Coordinate document review/approvals in TEAMS. Respond to incoming correspondence. Assist with office management — supplies, mail, IT tickets. Handle travel reimbursements.\n\nRequired: Bachelor's + 3 years admin experience including 1 year supervisory/administrative capacity. ⚠️ Exam may be required (Competitive-1 title: Principal Administrative Associate).\nPreferred: Executive-level admin experience in government, complex calendar management, MS Office Suite, document tracking systems.", notes:"Job ID 778980. Posted May 2, 2026. ❌ Posting closed June 28 without application. PSLF eligible. DOHMH Deputy Commissioner of Family & Child Health. EXAM FLAG: Competitive-1 civil service title. Same building as HOPWA roles. ⚠️ Commute revised: Dec 2025 M/F service swap means the M no longer stops at Queens Plaza/Court Sq on weekdays — likely needs a transfer.", tuitionNote:"NYC agency (DOHMH), Principal Administrative Associate title (Competitive-1) — likely DC37-represented. DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:8, enjoyment:8, school:5, location:5, mph:6, mission:8 }, scoreRationale:{ qualification:"Calendar management, correspondence tracking, meeting coordination, document approval workflows, stakeholder liaison — maps directly to her admin and ops background. One year supervisory requirement met via current role.", enjoyment:"Genuinely back-end executive support — no caseload, no events beyond logistics. Supporting a Deputy Commissioner in a public health agency is close to ideal work structure.", school:"Up to 2 days WFH possible at DOHMH, helps offset commute uncertainty.", location:"42-09 28th St LIC — same building as HOPWA roles. Revised down from initial estimate — Dec 2025 M/F weekday swap means the M no longer serves Queens Plaza/Court Sq on weekdays, so this likely requires a transfer.", mph:"DOHMH Family & Child Health division — maternal health, child development, early intervention. Legitimately adjacent to public health practice and policy.", mission:"NYC DOHMH mission is population health for all New Yorkers — strong alignment even in a support role." } },
{ id:1700000036000, title:"Owner Services Project Manager, DTOR", org:"NYC Dept of Housing Preservation & Development (HPD)", location:"100 Gold Street, Manhattan", salary:"$62,868–$72,298", postedDate:"2026-06-26", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"date", track:"permanent", url:"https://cityjobs.nyc.gov/job/owner-services-project-manager-for-the-division-of-tenant-and-owner-resources-in-nyc-all-boros-jid-44812", closeDate:"2026-08-25", requirements:"Track workload and project completion for a Project Assistant team administering Section 8/HCV rent subsidies. Build reports in HPD's Oracle Business Intelligence. Draft notices and procedure documents. Respond to owner, tenant, and elected-official inquiries. Coordinate across HPD divisions on tenant transfers, case assignments, and reasonable accommodation requests.\n\nTitle: Community Coordinator (56058), Non-Competitive-5. No exam required.", notes:"Job ID 784075. NOT a duplicate of id 1700000024000 (Job ID 781574, applied 2026-07-02) — different req, different jid, same division. Either a second seat or a repost. No staff supervision and no evening/weekend language in the posting. VERIFIED 2026-08-13: close 2026-08-25 confirmed against the official CityJobs page; stored date, Job ID and URL all correct.", tuitionNote:"NYC agency, likely DC37-represented — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:8, enjoyment:8, school:6, location:8, mph:7, mission:8 }, scoreRationale:{ qualification:"Workload tracking, reporting, notice drafting, and cross-division coordination map directly onto the FHSP work. Community Coordinator sits at a lower experience bar than the analyst titles.", enjoyment:"Back-end project tracking and reporting rather than a direct caseload; owner and tenant inquiry response is the only outward-facing piece.", school:"Standard weekday schedule with no evening or weekend language, which leaves an evening MPH intact.", location:"100 Gold Street is downtown Manhattan — direct commute, green tier.", mph:"Section 8/HCV rent subsidy administration is housing-as-a-health-determinant work; adjacent to public health without being policy analysis.", mission:"Division of Tenant and Owner Resources exists to keep subsidized households housed." } },
{ id:1700000037000, title:"Contract Manager — HIV Care & Treatment", org:"Public Health Solutions (PHS)", location:"New York, NY — hybrid", salary:"$72,000", postedDate:"2026-07-24", appliedDate:"", status:"Saved", linkType:"employer_portal", deadlineType:"not_published", track:"permanent", url:"https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=e5810a62-8d6a-4747-aaff-ac836102619c&ccId=19000101_000001&type=JS&lang=en_US&rb=LinkedIn&selectedMenuKey=CurrentOpenings&jobId=null", closeDate:"", requirements:"Full contract lifecycle — advise on solicitations, negotiate scopes and budgets, execute contracts and amendments, monitor spend-down, verify expenditure reports against 2 CFR 200 (allowable/allocable/reasonable), review progress reports against milestones, facilitate site visits, provide technical assistance and corrective action plans, run closeout. Reports to a Portfolio Manager. Funding streams include HRSA Ryan White Part A.\n\nRequired: Bachelor's or equivalent + 3 years program or contract monitoring. Cleared.", notes:"Requisition 1668. Apply via the ADP WorkforceNow portal — no per-job URL, search by req ID. HIGHEST SCORE IN TRACKER. 501(c)(3), PSLF-eligible. No exam and no civil service title. Posted date is approximate (~20 days before 2026-08-13). No end date stated in the posting, unlike sibling PHS reqs — CONFIRM whether the role is term-limited. VERIFIED 2026-08-13: no employer-published deadline found; live on job-board feeds at the matching employer, title and salary. The PHS employer page itself was not indexed, so this is lower confidence than the official-employer confirmations — do not substitute an aggregator close date. LINK CAVEAT: this is the aggregator search from the verification source, not a PHS posting permalink - the PHS employer page was never indexed. Apply through ADP WorkforceNow by requisition 1668. LINK UPDATED 2026-08-14: replaced the aggregator search with the real PHS ADP recruitment portal from the consolidated apply list. CLEANUP 2026-08-14: Link is the PHS ADP portal, not a requisition-specific page; search requisition 1668 there. Employer publishes no deadline.", tuitionNote:"Nonprofit 501(c)(3), PSLF-eligible. Not a CUNY, NYC agency, or H+H employer, so the usual tuition benchmarks don't apply. Unknown — would need to ask HR directly.", scores:{ qualification:9, enjoyment:9, school:8, location:8, mph:8, mission:9 }, scoreRationale:{ qualification:"Contract monitoring, expenditure verification, and corrective action plans are the closest match in the tracker to the FHSP arrears and vendor reconciliation work. Minimum quals cleared outright.", enjoyment:"Pure back-end contract and compliance work — no caseload, no supervision, no clinical duties.", school:"Hybrid schedule and a nonprofit calendar; no evening or weekend requirement stated.", location:"Manhattan with a hybrid arrangement, so in-office days are both central and reduced.", mph:"Ryan White Part A administration is direct public health program funding — strong MPH alignment through the financing and compliance side.", mission:"HIV care and treatment access for a safety-net population, at a mission-driven 501(c)(3)." } },
{ id:1700000038000, title:"Strategic Policy and Program Analyst", org:"Public Health Solutions (PHS) — work supervised by NYC DOHMH", location:"DOH LIC, Long Island City — hybrid", salary:"$87,000", postedDate:"2026-08-04", appliedDate:"", status:"Saved", linkType:"employer_portal", deadlineType:"not_published", track:"permanent", url:"https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=e5810a62-8d6a-4747-aaff-ac836102619c&ccId=19000101_000001&type=JS&lang=en_US&rb=LinkedIn&selectedMenuKey=CurrentOpenings&jobId=null", closeDate:"", requirements:"Monitor public health policy trends, bills, and regulations. Research to support new policy, legislative, and regulatory initiatives. Prepare briefing materials and presentations. Compile and reconcile policy positions across divisions. Coordinate project workplans and track deliverables. Maintain the policy proposal repository. Reports to the Executive Director for Strategic Policy Initiatives, Office of External Affairs.\n\nRequired: 3+ years health or social services policy; undergraduate degree in public health, government, political science, or economics. Preferred: 5+ years and a graduate degree.", notes:"Requisition 1676. Highest MPH alignment of anything applicable right now. Qualification gap is policy ANALYSIS vs. policy IMPLEMENTATION — frame FHSP as implementation with compliance outcomes. Grant-funded, ends November 2027, which clears the June 2027 cutoff. Expected to work non-business hours during emergencies. LIC commute carries the same M/F weekday swap issue as the HOPWA roles. Posted date is approximate (~9 days before 2026-08-13). VERIFIED 2026-08-13: no employer-published deadline found; listings show it live at $87,000 in Long Island City. The PHS employer page itself was not indexed — do not substitute an aggregator close date. Posting link recorded from the verified source. This is the LinkedIn listing, not the PHS employer page - apply via ADP WorkforceNow by requisition 1676. CLEANUP 2026-08-14: LinkedIn mirror replaced with the PHS ADP portal; search requisition 1676 there. Requisition-specific URL still needed. Employer publishes no deadline.", tuitionNote:"Nonprofit 501(c)(3), PSLF-eligible. Not a CUNY, NYC agency, or H+H employer, so the usual tuition benchmarks don't apply. Unknown — would need to ask HR directly.", scores:{ qualification:6, enjoyment:8, school:6, location:5, mph:9, mission:8 }, scoreRationale:{ qualification:"Meets the 3-year policy bar only if FHSP is framed as implementation with compliance outcomes; the posting wants analysis experience, and preferred quals ask for 5+ years plus a graduate degree.", enjoyment:"Research, briefing, and workplan tracking with no caseload — the analytical end of the work she wants.", school:"Hybrid helps, but emergency non-business-hours expectations could collide with a fixed evening class schedule.", location:"Long Island City rather than Manhattan; the M/F weekday routing issue applies.", mph:"Direct public health policy and legislative work under DOHMH supervision — the strongest MPH build in the batch.", mission:"Citywide public health policy at the agency level, through a mission-driven nonprofit intermediary." } },
{ id:1700000039000, title:"Program Analyst, Contract Development Unit", org:"NYC Dept of Youth & Community Development (DYCD)", location:"123 William Street, Manhattan", salary:"$62,868–$97,593", postedDate:"2026-06-16", appliedDate:"2026-08-14", status:"Applied", linkType:"direct_employer", deadlineType:"date", track:"permanent", url:"https://cityjobs.nyc.gov/job/program-analyst-in-nyc-all-boros-jid-39106", closeDate:"2026-08-15", requirements:"Support oversight of compliance, performance, and risk analysis for CDU operations. Financial and contractual management support — merging contract documents, managing the contract change process, maintaining the contract change chart. Analytical support to the Contract Development and Operations & Staff Support Units. Staff training and resource materials. Project management support.\n\nTitle: Community Coordinator (56058), Non-Competitive-5. No exam required.", notes:"Job ID 761397. CLOSES 8/15 — shortest clock on the board. Separate req from id 1700000021000 (Operations Analyst, Job ID 766438, 2 Lafayette St, applied 2026-07-02) — different unit, same agency. Unusually wide salary band for a Community Coordinator title ($35k spread) — ask about placement. VERIFIED 2026-08-13: close 2026-08-15 confirmed against the official CityJobs page; stored date and Job ID correct. Page live and accepting applications.", tuitionNote:"NYC agency, likely DC37-represented — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:8, enjoyment:8, school:6, location:8, mph:4, mission:6 }, scoreRationale:{ qualification:"Contract document management, change control, and compliance oversight line up closely with the FHSP contract and vendor work; Community Coordinator is a reachable title.", enjoyment:"Back-office contract operations with no client contact and no supervisory load.", school:"Standard weekday agency schedule; nothing in the posting conflicts with evening classes.", location:"123 William Street is downtown Manhattan — direct commute, green tier.", mph:"Youth and community development contracting is social services administration rather than public health; weakest MPH build of the Tier 1 group.", mission:"DYCD funds youth and community programs, but the role sits at the contracting layer rather than the service layer." } },
{ id:1700000040000, title:"Research Analyst, Bureau of Mental Health", org:"NYC DOHMH", location:"42-09 28th Street, Long Island City", salary:"$87,743–$100,904", postedDate:"", appliedDate:"", status:"Saved", verificationStatus:"needs_direct_posting", linkType:"unverified", deadlineType:"unverified", url:"https://cityjobs.nyc.gov/jobs?q=790232", closeDate:"", requirements:"Title: City Research Scientist (21744), Non-Competitive-5. No exam required.\n\nRequired: Master's degree is a hard minimum with no substitution path. Assignment Level II requires master's + 3 years research experience. Preferred: 3–5 years SAS/R/SQL on large administrative datasets.", notes:"Job ID 790232. BLOCKED — the master's requirement has no substitution path, so this is not applicable until the MPH is in hand. Log as a POST-MPH TEMPLATE. Tier 2: log, do not apply. VERIFIED 2026-08-13: close 2026-10-04 confirmed against NYC official job data; Job ID confirmed. LINK CAVEAT: CityJobs search keyed to the verified Job ID 790232, not a posting permalink - the verification source for this role was an RDF data export rather than a job page. Same search-by-ID pattern as the older CUNY entries. CLEANUP 2026-08-14: Job ID 790232 and the 2026-10-04 deadline require re-verification against a direct official CityJobs posting before being treated as confirmed. Stored URL is a search-by-ID, not a permalink.", tuitionNote:"NYC agency, likely DC37-represented — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:2, enjoyment:6, school:5, location:5, mph:9, mission:8 }, scoreRationale:{ qualification:"Hard blocked — master's is a stated minimum with no substitution, and the preferred SAS/R/SQL depth on administrative datasets is not there yet.", enjoyment:"Research and analysis suit the preference, but the work is more quantitative than the operations roles she has enjoyed.", school:"Standard schedule, though the analytic workload is heavier to carry alongside coursework.", location:"Long Island City rather than Manhattan; the M/F weekday routing issue applies.", mph:"Mental health research at DOHMH is squarely the post-MPH target — the reason to log it as a template.", mission:"Bureau of Mental Health serves the city's highest-need populations." } },
{ id:1700000041000, title:"Associate Health Planner", org:"NYS Department of Health", location:"New York County, NY (Manhattan)", salary:"$86,681–$109,650 + $4,000 location pay", postedDate:"2026-08-10", appliedDate:"", status:"Saved", linkType:"employer_portal", deadlineType:"unverified", track:"permanent", url:"https://statejobs.ny.gov/employees/vacancyTable.cfm?AgID=127&JurisClassID=&Keywords=&SalMin=&employmentType=&grade=&maxDate=&minDate=&searchResults=Yes&title=", closeDate:"", requirements:"Required: 7 years of experience in 2 of 5 narrow activity areas — health services research, Certificate of Need review, statewide policy analysis, and related. A bachelor's degree substitutes for only 4 years.\n\nPart of NYS HELPS, so no exam is required. May require overnight travel statewide.", notes:"Vacancy ID 221546. BLOCKED on the 7-year experience bar. The posting states that omissions \"cannot be interpreted in the candidate's favor,\" so a thin application is not worth filing. Location not captured on the posting — likely Albany, VERIFY before spending any time on it. Tier 2: log, do not apply. VERIFIED 2026-08-13: RECORD CORRECTED. Vacancy ID 221546 is NOT Health Systems Research Analyst — it is Associate Health Planner (NY HELPS), item 51072, located in New York County, not Albany. Close 2026-08-24 confirmed. The requirements text and all six axis scores below were derived from the WRONG posting and must be re-derived from the real one — the 7-year experience bar, the Albany commute penalty (location scored 3), and the overnight-travel note all belong to the other title. DO NOT rely on this entry's score until re-scored. Posting link recorded from the verified source: the official NYS vacancy table filtered to agency 127. Not a per-vacancy permalink - find item 51072 / vacancy 221546 in the table. RE-DERIVED 2026-08-14. Title corrected from a fabricated 'Health Systems Research Analyst' — the source was a StateJobsNY Review Vacancy page carrying duties, minimum quals and vacancy ID but no title and no location tab, and the title was inferred and presented as fact. Location is New York County, not Albany. Axes re-derived on the corrected facts: 58.9%, up from 52%, the entire gain from location (3 to 8). Qualification stays at 2 — the seven-years-in-two-of-five gate is unchanged. NY HELPS, no exam required. Posting warns omissions cannot be interpreted in the candidate's favor, meaning mechanical screening against the five activities. May require statewide travel including overnights. CLEANUP 2026-08-14: Vacancy ID, title, location and deadline require re-verification against the exact official StateJobs vacancy page. Do not rely on the previously stored 2026-08-24 date until that page is produced.", tuitionNote:"NYS employee — verify state tuition benefits; PSLF-qualifying, state pension.", scores:{ qualification:2, enjoyment:6, school:5, location:8, mph:9, mission:8 }, scoreRationale:{ qualification:"Minimum quals require seven years performing two of five narrowly defined activities — health services research, demographic projection of facility need, usage pattern analysis, statewide health policy analysis, or CON application review — and a bachelor's substitutes only four; none of her FHSP or UWKC experience maps to any of the five.", enjoyment:"Research, analysis and program modernization with no client contact, though heavily quantitative.", school:"Full-time with statewide travel including overnights explicitly possible.", location:"New York County — Manhattan, not Albany as previously guessed.", mph:"Hospital closure risk analysis, health care market impact assessment and Article 45-A material transaction review is core health policy work.", mission:"Statewide health system oversight and access protection." } },
{ id:1700000042000, title:"Compliance Specialist, Lead Based Paint and Healthy Homes", org:"NYC HPD", location:"100 Gold Street, Manhattan", salary:"$87,743–$100,904", postedDate:"", appliedDate:"", status:"Saved", verificationStatus:"needs_direct_posting", linkType:"direct_employer", deadlineType:"unverified", url:"https://cityjobs.nyc.gov/job/compliance-specialist-lead-based-paint-and-healthy-homes-in-nyc-all-boros-jid-46395", closeDate:"", requirements:"Cross-agency regulatory compliance monitoring under Local Law 1, 31, 111, 122, 123, and 24 CFR Part 35. Corrective action plans. Translating law into operational guidance.\n\nTitle: City Research Scientist (21744), Non-Competitive-5. No exam required. Master's degree required. The posting explicitly encourages public health backgrounds.", notes:"Job ID 791834. BLOCKED on the same 21744 master's gate as id 1700000040000. Duties are an excellent fit otherwise. POST-MPH TEMPLATE — this is the single best argument for finishing the degree. Tier 2: log, do not apply. VERIFIED 2026-08-13: close 2026-09-11 confirmed against the official CityJobs page; stored date and Job ID correct. CLEANUP 2026-08-14: Job ID 791834 and the 2026-09-11 date are not treated as verified until the direct official CityJobs posting is produced and matched.", tuitionNote:"NYC agency, likely DC37-represented — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. Not individually confirmed for this title.", scores:{ qualification:3, enjoyment:8, school:6, location:8, mph:7, mission:8 }, scoreRationale:{ qualification:"Blocked on the 21744 master's gate, though the compliance monitoring and corrective action work itself is a near-exact match for current duties.", enjoyment:"Regulatory compliance and translating law into operational guidance is the most enjoyable duty set in the Tier 2 group.", school:"Standard weekday agency schedule with no evening or weekend language.", location:"100 Gold Street is downtown Manhattan — direct commute, green tier.", mph:"Lead paint and healthy homes is classic environmental public health, and the posting explicitly encourages public health backgrounds.", mission:"Childhood lead exposure prevention in substandard housing — direct health equity work." } },
{ id:1700000035000, title:"Senior Administrative Coordinator (Confidential)", org:"Alphabet Workers Union", location:"Fully remote", salary:"$93,533–$114,042", postedDate:"2026-08-06", appliedDate:"", status:"Saved", linkType:"authorized_external_listing", deadlineType:"not_published", track:"permanent", url:"https://www.unionjobs.com/listing.php?id=31202", closeDate:"", requirements:"Executive Board support, recruitment scheduling, and operations backup coverage. Reports to a Director of Operations.\n\nNamed requirement: union organizing comprehension.", notes:"No close date published; unionjobs has no expiry field. Apply by email. Highest salary floor of any applicable role. Added 2026-08-14 after being listed as 'already added' twice without ever reaching main. CLEANUP 2026-08-14: UnionJobs is retained as an authorized external listing, not a direct employer posting; replace if AWU hosts its own.", tuitionNote:"Labor union (501(c)(5)) — no tuition benefit, and unions are a named non-qualifying PSLF employer category.", scores:{ qualification:6, enjoyment:9, school:9, location:10, mph:2, mission:6 }, scoreRationale:{ qualification:"Executive Board support, recruitment scheduling and operations backup coverage map onto FHSP supervision, but union organizing comprehension is a named requirement she has no exposure to and Senior at a $93k floor implies a level above her current role.", enjoyment:"Confidential ops support to a Director of Operations with no caseload, no client contact and no evening or weekend language — the cleanest back-end profile on the board.", school:"Fully remote with no stated in-office requirement, the best possible schedule compatibility for evening coursework.", location:"Remote — the only role where location is a non-issue.", mph:"Tech worker organizing has no connection to the housing or public health pipeline.", mission:"Worker power at a company with outsized influence over AI and the internet; values-adjacent labor work but not housing or health equity." } },
{ id:1700000043000, title:"Project Manager, Health Systems South", org:"Public Health Solutions — NYC Treat to Quit", location:"Brooklyn and Queens catchment; statewide travel required", salary:"$73,500", postedDate:"", appliedDate:"", status:"Saved", linkType:"employer_portal", deadlineType:"not_published", track:"permanent", url:"https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=e5810a62-8d6a-4747-aaff-ac836102619c&ccId=19000101_000001&type=JS&lang=en_US&rb=LinkedIn&selectedMenuKey=CurrentOpenings&jobId=null", closeDate:"", requirements:"Clinical systems change — training providers on tobacco cessation protocols, optimizing EHR prompts and workflows, clinical coaching.\n\nRequired: 3 years integrating public health into healthcare and behavioral health systems, plus structured training delivery rooted in adult learning principles. Evening and weekend availability required, plus five mandatory state meetings per year.", notes:"Requisition 1641; apply through the PHS ADP portal. Logged for completeness, not recommended. Grant-funded through 2031-04-30 — the best job security of the PHS reqs — but the schedule and qualification gaps are disqualifying. CLEANUP 2026-08-14: Link is the PHS ADP portal, not requisition-specific; search requisition 1641 there.", tuitionNote:"Unknown — would need to ask HR directly. 501(c)(3), so PSLF-qualifying.", scores:{ qualification:4, enjoyment:3, school:2, location:6, mph:6, mission:7 }, scoreRationale:{ qualification:"Requires 3 years integrating public health into healthcare and behavioral health systems plus structured training delivery rooted in adult learning principles — clinical systems change experience she does not have.", enjoyment:"Provider training, clinical coaching and EHR workflow optimization is hands-on external engagement, the opposite of the back-end profile.", school:"The posting explicitly requires availability during evenings and weekends plus five mandatory state meetings a year — a direct conflict with coursework.", location:"Brooklyn and Queens catchment with statewide travel required.", mph:"Tobacco control and health systems change is genuine public health content.", mission:"Reducing tobacco-related health disparities." } },
{ id:1700000044000, title:"Administrative Coordinator, Supportive Housing", org:"Urban Resource Institute", location:"New York, NY — WORKSITE UNVERIFIED: Manhattan vs. East New York", salary:"$65,000–$70,000", postedDate:"2026-08-10", appliedDate:"", status:"Saved", linkType:"aggregator", deadlineType:"not_published", track:"permanent", url:"https://www.ziprecruiter.com/c/URI/Job/Administrative-Coordinator-Supportive-Housing/-in-New-York%2CNY?jid=91d3e6b0f9ae02c4", closeDate:"", requirements:"Audit-ready compliance records. CAPS and HMIS data entry and quality review. ESSHI, OTDA, HRA and DOHMH reporting. Compliance calendars, training logs, staff onboarding documentation, property management liaison. Some resident administrative assistance with housing, benefits, forms and appointments.", notes:"Posted 2026-08-10 as a repost. Worksite unverified — aggregators say Manhattan, the Innovative Urban Village program is in East New York, and those are materially different commutes from Ridgewood. An older LinkedIn mirror says closed; the current ZipRecruiter posting is live. Verify how much resident assistance is a caseload before applying. CLEANUP 2026-08-14: LINK NEEDS REPLACEMENT: ZipRecruiter, not a URI employer posting. Verify the actual worksite before adjusting the location score.", tuitionNote:"Unknown — would need to ask HR directly. 501(c)(3), so PSLF-qualifying.", scores:{ qualification:9, enjoyment:8, school:6, location:6, mph:6, mission:9 }, scoreRationale:{ qualification:"Audit-ready compliance records, CAPS and HMIS data entry with quality review, and ESSHI/OTDA/HRA/DOHMH reporting are the same functions as her FHSP work with state funders substituted for HUD; HMIS is already on her resume.", enjoyment:"Primarily back-end compliance and data work, discounted from a 9 because resident administrative assistance with housing, benefits, forms and appointments implies some direct contact.", school:"Full-time on-site with no schedule stated in the posting.", location:"Held at 6 pending resolution — aggregators say Manhattan, the Innovative Urban Village program is in East New York, and those are materially different commutes from Ridgewood.", mph:"Supportive housing and homelessness services sit adjacent to public health without being a direct policy or health pipeline.", mission:"Supportive housing for formerly homeless New Yorkers, squarely in her sector." } },
{ id:1700000045000, title:"Program Coordinator — CUNY SPS / ACS Workforce Institute", org:"RFCUNY", location:"110 William Street, Manhattan — hybrid", salary:"$55,000–$65,000", postedDate:"", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"not_published", track:"permanent", url:"https://rfcuny.wd108.myworkdayjobs.com/en-US/RFCUNY/job/Program-Coordinator_JR151", closeDate:"", requirements:"Training logistics, LMS closeout, attendance rosters, operational reporting, purchasing records, vendor communication, staff onboarding. Travel to all five boroughs.\n\nRequisition JR151. Sources disagree on years required (2–3 vs 3+); Workday is authoritative.", notes:"closeDate cleared — the 2026-10-11 date previously supplied was mirror-sourced, not employer-published. Two source files disagree on posting date (2026-08-06 vs 30+ days old) and years required; Workday is authoritative. Lifting up to 35 lbs noted in some versions.", tuitionNote:"Unknown — RFCUNY is a separate 501(c)(3) and its employees are likely not CUNY employees; needs HR confirmation. PSLF-qualifying regardless.", scores:{ qualification:8, enjoyment:7, school:7, location:8, mph:5, mission:7 }, scoreRationale:{ qualification:"Training logistics, LMS closeout, attendance rosters, purchasing records, vendor communication and staff onboarding are all functions she performs now, at a lower level of responsibility than her current role.", enjoyment:"Operational and administrative with no caseload, though training-site setup and five-borough travel make it more logistical than analytical.", school:"Hybrid downtown with standard business hours implied, though borough travel adds unpredictability.", location:"110 William Street, downtown Manhattan, straightforward from Ridgewood.", mph:"Child welfare and juvenile justice workforce training is human services adjacent, not a health policy pipeline.", mission:"Professional development for ACS child welfare staff — public sector, service-oriented." } },
{ id:1700000046000, title:"Administrative Assistant, Nursing Administration", org:"Hospital for Special Surgery", location:"Manhattan — M–F 9–5, 4 days onsite", salary:"$30.77–$46.84/hr", postedDate:"2026-07-29", appliedDate:"", status:"Saved", linkType:"aggregator", deadlineType:"not_published", track:"permanent", url:"https://lensa.com/job-v1/hospital-for-special-surgery/new-york-ny/administrative-assistant/435276ff9d954621f0c269d09983ab8d", closeDate:"", requirements:"Executive calendar management, invoice reconciliation, timekeeping for assigned cost centers, meeting preparation, supply management. Non-clinical.", notes:"$16/hr band spread — ask where an offer falls before investing. Competitive employer. CLEANUP 2026-08-14: LINK NEEDS REPLACEMENT: Lensa mirror, not the HSS careers posting.", tuitionNote:"Unknown — would need to ask HR directly. 501(c)(3), PSLF-qualifying.", scores:{ qualification:8, enjoyment:6, school:7, location:7, mph:4, mission:6 }, scoreRationale:{ qualification:"Executive calendar management, invoice reconciliation, timekeeping for assigned cost centers and meeting preparation are all within reach, though the role is administrative support rather than program operations.", enjoyment:"Competent back-end work, but calendar and supply management is a narrower brief than the contract and compliance roles scoring higher.", school:"Stated M–F 9–5 with four days onsite and one remote — predictable and protective of evening coursework.", location:"Manhattan, unspecified within the posting.", mph:"A hospital employer, but Nursing Administration support has no public health content.", mission:"Orthopedic specialty hospital — health care, but not population health or equity work." } },
{ id:1700000047000, title:"Program Assistant", org:"The Partnership To End Homelessness", location:"New York, NY — on-site", salary:"$74,000", postedDate:"2026-08-04", appliedDate:"2026-08-14", status:"Applied", linkType:"direct_employer", deadlineType:"not_published", track:"permanent", url:"https://the-partnership-to-end-homelessness.hiringthing.com/job/1037806/program-assistant", closeDate:"", requirements:"Electronic client records, document review, case file preparation, staff onboarding support, vendor coordination. Initial client pre-screens and first point of contact for people in crisis. Occasional evenings and weekends.\n\nSpanish strongly preferred.", notes:"Highest nonprofit salary found. Triggers two stated exclusions — crisis contact and evenings/weekends — so logged for a deliberate decision rather than a default apply.", tuitionNote:"Unknown — would need to ask HR directly. 501(c)(3), so PSLF-qualifying.", scores:{ qualification:8, enjoyment:4, school:5, location:7, mph:6, mission:9 }, scoreRationale:{ qualification:"Electronic client records, document review, case file preparation, staff onboarding support and vendor coordination are well within her experience; Spanish is strongly preferred and she has not indicated it.", enjoyment:"Scored low deliberately — initial client pre-screens and serving as first point of contact for people in crisis is the direct-service exposure she has consistently excluded.", school:"Occasional evenings and weekends are named in the posting, which is a direct conflict with fall coursework.", location:"New York, NY, on-site; specific site not stated.", mph:"Homelessness prevention connects to social determinants work without being a health policy role.", mission:"Homelessness prevention — the strongest mission alignment of any nonprofit role surfaced." } },
{ id:1700000048000, title:"Program Coordinator — Lifelong Skills and Opportunity Center", org:"Greenwich House", location:"20 Washington Square North, Manhattan", salary:"$49.45/hr, 21 hrs/week", postedDate:"2026-07-22", appliedDate:"", status:"Saved", linkType:"aggregator", deadlineType:"not_published", track:"bridge", url:"https://www.ziprecruiter.com/c/Greenwich-House/Job/Program-Coordinator/-in-New-York%2CNY?jid=9c66129922530d58", closeDate:"", requirements:"Program logistics, participant records, program data and reporting, grant documentation, compliance, expense tracking, participant engagement and outreach.\n\nRequired: 3 years program coordination. Master's preferred.", notes:"~$1,040/week. Verify the hourly rate — $49.45/hr is roughly double the going rate for a part-time nonprofit program coordinator and may be an aggregator estimate. Small nonprofit, so hiring can move in weeks. CLEANUP 2026-08-14: LINK NEEDS REPLACEMENT: ZipRecruiter, not the Greenwich House posting. Verify the $49.45/hr figure against the employer page before treating it as confirmed.", tuitionNote:"Unknown — would need to ask HR directly. 501(c)(3), so PSLF-qualifying.", scores:{ qualification:8, enjoyment:7, school:9, location:8, mph:5, mission:7 }, scoreRationale:{ qualification:"Program logistics, participant records, program data and reporting, grant documentation, compliance and expense tracking are all current responsibilities; the posting asks for 3 years of program coordination and prefers a master's, both of which she meets or exceeds.", enjoyment:"Operational coordination with participant engagement and outreach mixed in — more public-facing than a pure back-end role.", school:"21 hours a week is the single best schedule fit of anything surfaced, leaving room for both coursework and a continued job search.", location:"Washington Square, straightforward from Ridgewood.", mph:"Aging services and workforce transitions for older adults touches social determinants without being health policy.", mission:"Older adults navigating employment, education and financial stability." } },
{ id:1700000049000, title:"Administrative Assistant (Daycare)", org:"Fort Greene Council — Young Minds", location:"966 Fulton Street, Brooklyn (Clinton Hill)", salary:"$31.25/hr, full-time", postedDate:"", appliedDate:"", status:"Saved", linkType:"aggregator", deadlineType:"unverified", track:"bridge", url:"https://www.indeed.com/viewjob?jk=7ec69c8ed7ecbbca", closeDate:"", requirements:"Reports and correspondence, supply ordering, enrollment support, agency documentation delivery, database entry. Regular parent and guardian contact.\n\nRequired: HS diploma.", notes:"Fingerprinting, background check and SCR clearance required, adding 2–4 weeks before start — which partly defeats the bridge purpose. Posting was 30+ days old on 2026-08-14; confirm still live. Link is an Indeed aggregator page, not the employer's own. CLEANUP 2026-08-14: LINK NEEDS REPLACEMENT: Indeed, not an employer-hosted posting. If none exists, leave link verification unresolved rather than treating Indeed as direct.", tuitionNote:"Unknown — would need to ask HR directly.", scores:{ qualification:7, enjoyment:5, school:6, location:9, mph:3, mission:6 }, scoreRationale:{ qualification:"Reports and correspondence, supply ordering, enrollment support, agency documentation delivery and database entry are all transferable, at a lower level than her current role.", enjoyment:"General office administration with regular parent and guardian contact — routine work well below her current scope.", school:"Full-time on-site with standard childcare-center hours.", location:"966 Fulton Street in Clinton Hill — the shortest commute of anything on the board.", mph:"Childcare center administration has essentially no public health or policy content.", mission:"Community childcare in Brooklyn." } },
{ id:1700000050000, title:"Program Coordinator — Academic & Student Operations", org:"Experis / ManpowerGroup (NYU-area client)", location:"New York, NY 10003 — on-site", salary:"$30–$40/hr W-2", postedDate:"2026-08-14", appliedDate:"2026-08-14", status:"Applied", linkType:"direct_employer", deadlineType:"not_published", track:"bridge", url:"https://www.experis.com/sk/job/400838/program-coordinator-academic-student-operations", closeDate:"", requirements:"Digests, mailing lists, forms, spreadsheets, front-office coverage. Mailchimp and email-marketing tooling.\n\nRequired: 2 years administrative or student services experience. 3-month W-2 contract, ASAP start.", notes:"Fastest start of anything on the board — staffing firms move in days and the posting says ASAP. No benefits continuity; 3-month horizon with possible extension.", tuitionNote:"None — for-profit staffing agency, not PSLF-qualifying.", scores:{ qualification:7, enjoyment:6, school:6, location:8, mph:2, mission:4 }, scoreRationale:{ qualification:"Two years of administrative or student services experience is the bar and she exceeds it, though Mailchimp and email-marketing tooling are unfamiliar specifics.", enjoyment:"Digests, mailing lists, forms, spreadsheets and front-office coverage — administrative support rather than program operations.", school:"On-site full-time for three months with standard academic office hours.", location:"Washington Square area, easy from Ridgewood.", mph:"A museum studies department has no public health connection.", mission:"University department administration for a for-profit staffing intermediary." } },
{ id:1700000052000, title:"Shelter Support Coordinator", org:"NYC HRA/DSS — Housing Services Administration", location:"Manhattan — M–F 9–5", salary:"$62,868–$72,298", postedDate:"2026-07-23", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"date", track:"permanent", url:"https://cityjobs.nyc.gov/job/shelter-support-coordinator-in-manhattan-jid-45653", closeDate:"2026-09-21", requirements:"Train shelter providers on rental packets, assessments and rehousing requirements. Site visits and operational assessments. Performance data, reports and scorecards. Troubleshoot subsidy, income-verification and placement barriers.\n\nTitle: Community Coordinator, no exam required. Min quals: bachelor's + 2 years community work, or HS + 6 years.", notes:"SALARY CONFLICT — the NYC Jobs header lists $62,868–$97,593 while the job description lists $62,868–$72,298; the description range is stored, ask which governs. Highest-scoring city role found. Provider support, not case management. CLEANUP 2026-08-14: Official CityJobs closing date verified as 2026-09-21.", tuitionNote:"NYC agency — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. PSLF-qualifying, city pension.", scores:{ qualification:9, enjoyment:8, school:7, location:8, mph:6, mission:9 }, scoreRationale:{ qualification:"Troubleshooting subsidy, income-verification and placement barriers, training providers on rental packets and rehousing requirements, and building performance scorecards is a near-exact description of her FHSP unit-matching and coordinator-supervision work.", enjoyment:"Provider support and performance management rather than case management — the distinction that disqualified nearly every other HRA and DHS posting — with site visits as a periodic rather than daily activity.", school:"Explicit Monday–Friday 9:00–5:00 with no evening or weekend language, unusually protective for a DSS role.", location:"Manhattan, straightforward from Ridgewood.", mph:"Homelessness and housing systems work is adjacent to population health without being a health policy role.", mission:"Improving rehousing outcomes across the shelter system — her sector and her stated purpose." } },
{ id:1700000053000, title:"Policy Analyst — Emergency Preparedness", org:"Public Health Solutions / NYC DOHMH", location:"Long Island City — hybrid", salary:"$85,000", postedDate:"2026-08-02", appliedDate:"", status:"Saved", linkType:"employer_portal", deadlineType:"not_published", track:"permanent", url:"https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=e5810a62-8d6a-4747-aaff-ac836102619c&ccId=19000101_000001&type=JS&lang=en_US&rb=LinkedIn&selectedMenuKey=CurrentOpenings&jobId=null", closeDate:"", requirements:"Research federal, state and local law and regulation. Track legislative and regulatory change. Draft summaries, position statements and briefings. Support stakeholder workgroups.", notes:"Posted date approximate. Near-twin of req 1676 (1700000038000) at $2k less — apply to both, same unit family, different reqs. Term status unknown; ask whether the req is grant-limited. CLEANUP 2026-08-14: PAC mirror replaced with the PHS ADP portal. Requisition-specific URL still needed. Employer publishes no deadline.", tuitionNote:"Unknown — would need to ask HR directly. 501(c)(3), so PSLF-qualifying.", scores:{ qualification:6, enjoyment:8, school:7, location:6, mph:9, mission:8 }, scoreRationale:{ qualification:"Tracking legislative and regulatory change and drafting summaries and briefings is a plausible extension of her compliance work, but the posting wants policy analysis experience and hers is policy implementation.", enjoyment:"Research, drafting and stakeholder workgroups with no client contact and no fieldwork.", school:"Hybrid at a DOHMH-supervised site with standard hours; emergency preparedness work carries some activation risk.", location:"Long Island City — the same M/F weekday routing question as the HOPWA roles.", mph:"Researching public health law and regulation and drafting position statements is Health Policy and Management coursework as a job description.", mission:"Public health emergency preparedness for NYC." } },
{ id:1700000054000, title:"Program Analyst — Correctional Health Services", org:"NYC Health + Hospitals", location:"Queens, NY — Central Operations", salary:"$80,000–$90,000", postedDate:"2026-07-31", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"date", track:"permanent", url:"https://careers.nychhc.org/psc/hrtam/EMPLOYEE/HRMS/c/HRS_HRAM_FL.HRS_CG_SEARCH_FL.GBL?Action=U&FOCUS=Applicant&JobOpeningId=134129&Page=HRS_APP_JBPST_FL&PostingSeq=1&SiteId=1", closeDate:"2026-10-05", requirements:"QI committee data and reporting, monthly QI reports, performance-improvement monitoring, QAPI support, operational workflow analysis, administrative cross-coverage for Operations leadership. Reports to the Chief of Operations.\n\nMin quals: master's + 1 year OR bachelor's + 2 years. Preferred: QAPI and statistical software familiarity.", notes:"Posted date approximate. WORKSITE UNVERIFIED — CHS is largely Rikers-based; confirm Central Office vs. Rikers before applying. Check Managerial classification for the $5,000 tuition reimbursement. CLEANUP 2026-08-14: Official H+H posting verified. Job ID 134129. Queens Central Operations. Closes 2026-10-05. Replaced the LinkedIn mirror with the direct H+H posting, which also resolves the Central Office vs. Rikers question.", tuitionNote:"H+H — verify Managerial classification for the $5,000 tuition reimbursement; not confirmed for this title.", scores:{ qualification:7, enjoyment:7, school:6, location:7, mph:7, mission:8 }, scoreRationale:{ qualification:"She clears the bachelor's-plus-two-years path outright, and QI reporting, operational workflow analysis and interdepartmental coordination transfer well, though QAPI and statistical software familiarity are preferred and unfamiliar.", enjoyment:"Data, reporting and quality committee work with administrative cross-coverage for Operations leadership — back-end, though the cross-coverage adds unpredictability.", school:"Full-time with no schedule stated; a Rikers-based assignment would carry access and travel overhead that a Central Office role would not.", location:"Held at 7 pending resolution of Central Office vs. Rikers Island.", mph:"Correctional health is a recognized public health subfield and QI methodology overlaps directly with program evaluation coursework.", mission:"Health care for an incarcerated population — health equity work by definition." } },
{ id:1700000055000, title:"Workforce Data Specialist", org:"RFCUNY / LaGuardia Community College", location:"Long Island City", salary:"$70,000–$85,000", postedDate:"2026-07-22", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"not_published", track:"permanent", url:"https://rfcuny.wd108.myworkdayjobs.com/en-US/RFCUNY/job/Workforce-Data-Specialist_JR2699", closeDate:"", requirements:"Data systems tracking enrollment, participation and outcomes for workforce programs including Workforce Pell. Reporting, data quality, cross-program collection.\n\nRequisition JR2699.", notes:"Posted date approximate. Highest RFCUNY salary found. Unresolved: whether RFCUNY confers CUNY tuition remission.", tuitionNote:"Unknown — RFCUNY is a separate 501(c)(3) and its employees are likely not CUNY employees; needs HR confirmation. PSLF-qualifying regardless.", scores:{ qualification:7, enjoyment:7, school:7, location:8, mph:5, mission:7 }, scoreRationale:{ qualification:"Managing systems that track enrollment, participation and outcomes transfers from HMIS and Salesforce work, but this is a data specialist title and her strength is program operations that use data rather than data systems ownership.", enjoyment:"Reporting, data quality and cross-program collection — entirely back-end.", school:"Full-time at a community college with standard academic-year business hours.", location:"LaGuardia CC in Long Island City, close to Ridgewood.", mph:"Workforce and education outcomes data is analytically adjacent to health data without being public health.", mission:"Adult and continuing education access, including Workforce Pell." } },
{ id:1700000056000, title:"Open Data Governance Coordinator", org:"Public Health Solutions / NYC DOHMH", location:"Long Island City — hybrid", salary:"$92,700", postedDate:"2026-07-23", appliedDate:"", status:"Saved", linkType:"employer_portal", deadlineType:"not_published", track:"permanent", url:"https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=e5810a62-8d6a-4747-aaff-ac836102619c&ccId=19000101_000001&type=JS&lang=en_US&rb=LinkedIn&selectedMenuKey=CurrentOpenings&jobId=null", closeDate:"", requirements:"Track agency obligations under the Open Data law, coordinate data-use agreements, document governance processes, support Enterprise Data Platform governance and dataset publication, data anonymization review.", notes:"closeDate cleared — the ~2026-08-24 date is from a job-board mirror, not the employer, and is not stored as verified. Treat as time-sensitive in practice. Highest PHS salary found. Link is an Indeed page, not the PHS employer portal. CLEANUP 2026-08-14: Indeed mirror replaced with the PHS ADP portal. Requisition-specific URL still needed. The mirror-sourced 2026-08-24 date is NOT restored — employer has not published one.", tuitionNote:"Unknown — would need to ask HR directly. 501(c)(3), so PSLF-qualifying.", scores:{ qualification:6, enjoyment:8, school:7, location:6, mph:6, mission:7 }, scoreRationale:{ qualification:"Tracking agency obligations, coordinating data-use agreements and documenting governance processes is compliance work she can do, but Enterprise Data Platform governance and data anonymization involve technical fluency she has not demonstrated.", enjoyment:"Process, compliance and documentation with no client contact — a compliance role wearing a data title.", school:"Hybrid at a DOHMH site with standard hours.", location:"Long Island City, same routing question as the other DOHMH-supervised roles.", mph:"Public health data governance and dataset publication is health informatics adjacent to her coursework.", mission:"Open Data law compliance and public access to public health datasets." } },
{ id:1700000057000, title:"CUNY Cultural Corps Program Coordinator", org:"RFCUNY", location:"New York, NY — hybrid, part-time", salary:"$29/hr", postedDate:"2026-08-08", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"not_published", track:"bridge", url:"https://rfcuny.wd108.myworkdayjobs.com/en-US/RFCUNY/job/CUNY-Cultural-Corps-Program-Coordinator_JR3773", closeDate:"", requirements:"Student engagement, workshop facilitation, program logistics, records and tracking, employer and partner relationship management, placement logistics.\n\nRequisition JR3773.", notes:"Posted date approximate. Unresolved: RFCUNY and part-time tuition remission eligibility.", tuitionNote:"Unknown — RFCUNY, likely not CUNY employment; part-time hourly titles rarely qualify regardless. Needs HR confirmation. PSLF-qualifying.", scores:{ qualification:7, enjoyment:7, school:9, location:7, mph:3, mission:6 }, scoreRationale:{ qualification:"Student engagement, workshop facilitation, program logistics, records and tracking, and employer relationship management are all within her experience.", enjoyment:"Coordination and logistics with substantial student-facing workshop delivery.", school:"Part-time and hybrid — very strong compatibility with coursework.", location:"NYC-based hybrid, specific site not stated.", mph:"Arts and cultural sector placement has no public health content.", mission:"Paid work experience for CUNY students in the arts." } },
{ id:1700000058000, title:"Procurement Analyst", org:"RFCUNY / CUNY Capital Procurement Services", location:"Manhattan — CUNY central offices", salary:"$55,000–$63,000", postedDate:"", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"not_published", track:"permanent", url:"https://rfcuny.wd108.myworkdayjobs.com/en-US/RFCUNY/job/Procurement-Analyst_JR189", closeDate:"", requirements:"Manage procurement through contract award. Support contract registration and compliance. RFPs for architectural and engineering services.\n\nRequisition JR189. Preferred: NYCFMS, OGS/GSA contracting, construction sourcing.", notes:"closeDate cleared — the 2026-09-09 date is mirror-sourced, not employer-published.", tuitionNote:"Unknown — RFCUNY is a separate 501(c)(3) and its employees are likely not CUNY employees; needs HR confirmation. PSLF-qualifying regardless.", scores:{ qualification:6, enjoyment:7, school:7, location:8, mph:3, mission:6 }, scoreRationale:{ qualification:"Managing procurement through contract award and supporting registration and compliance overlaps genuinely with her contract work, but RFPs for architectural and engineering services and preferred experience in NYCFMS, OGS/GSA contracting and construction sourcing are unfamiliar domains.", enjoyment:"Document-driven contract administration with no client contact.", school:"Full-time with standard business hours implied.", location:"CUNY central offices in Manhattan.", mph:"Facilities and construction procurement has no public health content at all.", mission:"Internal university capital operations — institutionally useful, not mission-driven." } },
{ id:1700000059000, title:"Executive Secretary", org:"NYC Health + Hospitals — Harlem Hospital Center", location:"Manhattan — Harlem; shifts 8–4, 8:30–4:30 or 9–5", salary:"$60,000–$100,000", postedDate:"2026-07-23", appliedDate:"", status:"Saved", linkType:"aggregator", deadlineType:"unverified", track:"permanent", url:"https://www.ziprecruiter.com/c/NYC-Health-Hospitals/Job/Executive-Secretary/-in-New-York%2CNY?jid=ed21a78fd49f3c04", closeDate:"", requirements:"Calendar management, confidential correspondence, meeting packets, executive office administration, high-volume phone and mail traffic.", notes:"Posted date approximate; listed as a repost. $40k band spread is very wide — ask where an offer falls before investing. Correction from an earlier search: Harlem, not Jacobi. CLEANUP 2026-08-14: LINK NEEDS REPLACEMENT: ZipRecruiter. Find the H+H JobOpeningId and swap in the careers.nychhc.org URL.", tuitionNote:"H+H — verify Managerial classification for $5,000 tuition reimbursement; Executive Secretary is unlikely to qualify.", scores:{ qualification:8, enjoyment:6, school:7, location:6, mph:3, mission:6 }, scoreRationale:{ qualification:"Calendar management, confidential correspondence, meeting packets and executive office administration are squarely within her experience, arguably below her current level.", enjoyment:"Executive support rather than program operations — competent but narrow, with high-volume phone and mail traffic.", school:"Listed shifts are 8–4, 8:30–4:30 or 9–5 with no evening requirement.", location:"Harlem — a longer and less convenient commute from Ridgewood than LIC or downtown.", mph:"Executive administrative support in a hospital carries no public health content.", mission:"Public hospital system serving underserved New Yorkers, though the role itself is internal administration." } },
{ id:1700000060000, title:"Policy Analyst — Office of the Mayor", org:"NYC Office of the Mayor — Chief of Staff / Policy and Planning", location:"Manhattan", salary:"$110,000–$120,000", postedDate:"2026-07-16", appliedDate:"", status:"Saved", linkType:"direct_employer", deadlineType:"date", track:"permanent", url:"https://cityjobs.nyc.gov/job/policy-analyst-in-manhattan-jid-45432", closeDate:"2026-09-14", requirements:"Research, synthesis, executive briefings and interagency coordination on citywide policy.\n\nNo exam required.", notes:"REACH. Highest salary on the board; low probability but cheap to apply. Qualification honestly scored 4 — City Hall recruits from government policy shops. CLEANUP 2026-08-14: Official CityJobs closing date verified as 2026-09-14.", tuitionNote:"NYC agency — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. PSLF-qualifying, city pension.", scores:{ qualification:4, enjoyment:8, school:5, location:8, mph:7, mission:8 }, scoreRationale:{ qualification:"Honest read at 4 — City Hall policy roles recruit from government policy shops, campaigns and consultancies, and she has program operations rather than policy staff experience.", enjoyment:"Research, synthesis, executive briefings and interagency coordination with no client contact.", school:"City Hall roles carry long and unpredictable hours that would compete directly with evening coursework.", location:"Manhattan, central.", mph:"Policy synthesis across City agencies overlaps substantially with Health Policy and Management study.", mission:"Citywide policy at the highest level of municipal government." } },
{ id:1700000064000, title:"Graduate Medical Education Program Specialist", org:"NYC DOHMH — Office of Chief Medical Examiner", location:"Manhattan — part-time", salary:"$47.52–$51.25/hr", postedDate:"2026-08-12", appliedDate:"", status:"Saved", linkType:"aggregator", deadlineType:"unverified", track:"bridge", url:"https://to.indeed.com/aabbm862wbj7", closeDate:"", requirements:"Administrative and programmatic support for graduate medical education. Non-clinical.\n\nNo exam required.", notes:"Best bridge option found: public sector, public health, part-time, high hourly rate, posted 2 days before compilation. Link is a to.indeed.com shortlink, not the employer page — confirm it resolves to a live posting. Was screened out on 2026-08-13 only because the search was permanent-roles-only at the time. CLEANUP 2026-08-14: LINK NEEDS REPLACEMENT: to.indeed.com shortlink. Replace with the direct CityJobs posting before treating the deadline as known.", tuitionNote:"NYC agency — DC37 Municipal Employees Education Fund caps graduate tuition reimbursement at ~$1,500/year. PSLF-qualifying, city pension.", scores:{ qualification:7, enjoyment:7, school:9, location:8, mph:7, mission:7 }, scoreRationale:{ qualification:"Administrative and programmatic support for graduate medical education is within reach, but the posting detail available is thin and OCME-specific requirements are unknown.", enjoyment:"Administrative and programmatic rather than clinical, with no caseload indicated.", school:"Part-time at a city agency with no exam requirement — high schedule compatibility.", location:"Manhattan.", mph:"A DOHMH agency role supporting medical education is the strongest public health content of any bridge option.", mission:"Public health agency work supporting physician training." } },
{ id:1700000065000, title:"College Access for Working Adults Program Specialist (Non-Teaching Adjunct)", org:"CUNY", location:"New York, NY — campus unspecified", salary:"$51.94–$56.21/hr", postedDate:"", appliedDate:"", status:"Saved", linkType:"aggregator", deadlineType:"open_until_filled", track:"bridge", url:"https://to.indeed.com/aaqqlqsd9ypq", closeDate:"", requirements:"Complex administrative and program work supporting college access for working adults. Temporary Non-Teaching Adjunct appointment.", notes:"Highest NTA rate found. Direct CUNY employment, not RFCUNY. Source file carried no post date or deadline and the link is a to.indeed.com shortlink — confirm live before investing. CLEANUP 2026-08-14: Open until filled / rolling review. LINK NEEDS REPLACEMENT: to.indeed.com shortlink; direct CUNY posting required.", tuitionNote:"POTENTIALLY SIGNIFICANT — NTAs are PSC-represented and the PSC-CUNY contract carries tuition fee waivers at certain service thresholds. If NTAs qualify, this solves cash and tuition simultaneously. UNVERIFIED — confirm with CUNY HR before relying on it.", scores:{ qualification:7, enjoyment:7, school:9, location:7, mph:5, mission:7 }, scoreRationale:{ qualification:"Complex administrative and program work supporting college access for working adults matches her program supervision background, though the posting text available is thin.", enjoyment:"Non-teaching project and program work with no caseload.", school:"Temporary part-time adjunct structure is highly compatible with coursework.", location:"New York, NY; specific campus not stated.", mph:"Adult college access is educational equity, adjacent to social determinants without being health.", mission:"Expanding college access for working adults." } },
{ id:1700000066000, title:"Human Resources Coordinator — Adjunct Services", org:"CUNY", location:"Queens — campus unspecified, part-time", salary:"$56,720–$66,154", postedDate:"", appliedDate:"", status:"Saved", linkType:"aggregator", deadlineType:"unverified", track:"bridge", url:"https://to.indeed.com/aak9ygp6s8yt", closeDate:"", requirements:"HR coordination covering recruitment, benefits and classification for adjunct services.", notes:"Direct CUNY employment, not RFCUNY. Onboarding/HR Specialist is on the target title list. Source file carried no post date or deadline; link is a to.indeed.com shortlink. Confirm live. CLEANUP 2026-08-14: LINK NEEDS REPLACEMENT: to.indeed.com shortlink. Replace with the direct CUNY posting to establish whether this has a date or is open until filled.", tuitionNote:"Direct CUNY employment — verify whether this part-time title carries the tuition waiver; full-time CUNY staff do.", scores:{ qualification:7, enjoyment:7, school:8, location:7, mph:3, mission:6 }, scoreRationale:{ qualification:"HR coordination covering recruitment, benefits and classification maps to the onboarding and HR specialist titles on her own target list, though she has not held a dedicated HR role.", enjoyment:"Back-end administrative and HR operations with no caseload.", school:"Part-time with standard business hours implied.", location:"Queens campus, unspecified.", mph:"University HR administration has no public health content.", mission:"Internal university employee services." } },
];

const STORAGE_KEY = "eloisa-jobs-v4";
const LOCAL_UPDATED_KEY = "eloisa-job-tracker-local-updated-at";
const SYNC_REPO = "eloisa246/job-tracker";
const SYNC_PATH = "data/jobs-sync.json";
const SYNC_RAW_URL = `https://raw.githubusercontent.com/${SYNC_REPO}/main/${SYNC_PATH}`;

// Cloud sync (email sign-in). The publishable key is safe in the browser:
// row-level security limits every account to its own rows.
const SUPABASE_URL = "https://ramkolonfpmoatbuuzpj.supabase.co";
const SUPABASE_KEY = "sb_publishable_O3kGerbQmAkxhekb1nWaSA_WccrjqCk";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const PENDING_KEY = "eloisa-job-tracker-pending";
const MIGRATED_KEY = "eloisa-job-tracker-cloud-migrated";
const EMAIL_KEY = "eloisa-job-tracker-email";
const PROGRESS = {Saved:0,Expired:0,Applied:1,Ghosted:2,Rejected:2,Withdrawn:2,Interviewing:3,Offer:4};

const emptySync = () => ({ version:1, updatedAt:null, jobs:{}, deletedIds:[] });

const normalizeSync = value => ({
  version: 1,
  updatedAt: value?.updatedAt || null,
  jobs: value?.jobs && typeof value.jobs === "object" ? value.jobs : {},
  deletedIds: Array.isArray(value?.deletedIds) ? value.deletedIds : [],
});

const mergeJobSources = (seed, stored, remote, remoteWins=false) => {
  const byId = new Map(seed.map(job => [String(job.id), {...job}]));
  for(const [key,job] of Object.entries(remote.jobs||{})){
    byId.set(key,{...(byId.get(key)||{}),...job});
  }
  // The browser is the user's live source of truth. Code and shared-file
  // updates may fill missing fields, but they must never reset local edits.
  for(const job of stored){
    const key=String(job.id);
    if(!byId.has(key) && job.title && job.org){
      const normalize = value => String(value||"")
        .toLowerCase()
        .replace(/&/g,"and")
        .replace(/[^a-z0-9]+/g," ")
        .trim();
      const duplicate=[...byId.entries()].find(([,candidate]) =>
        normalize(candidate.title)===normalize(job.title) &&
        normalize(candidate.org)===normalize(job.org)
      );
      if(duplicate){
        const [existingKey,existingJob]=duplicate;
        byId.set(existingKey,{...existingJob,...job,id:existingJob.id});
        continue;
      }
    }
    byId.set(key,{...(byId.get(key)||{}),...job});
  }
  // A newer shared snapshot should win once on this device. This repairs stale
  // browser copies without making bundled code authoritative over later edits.
  if(remoteWins){
    for(const [key,job] of Object.entries(remote.jobs||{})){
      byId.set(key,{...(byId.get(key)||{}),...job});
    }
  }
  for(const id of remote.deletedIds||[]) byId.delete(String(id));
  return [...byId.values()];
};

const loadRemoteSync = async () => {
  const response = await fetch(`${SYNC_RAW_URL}?t=${Date.now()}`,{cache:"no-store"});
  if(!response.ok) throw new Error(`Sync read failed (${response.status})`);
  return normalizeSync(await response.json());
};

const readPending = () => {
  try{ const v=JSON.parse(localStorage.getItem(PENDING_KEY)||"{}"); return v&&typeof v==="object"&&!Array.isArray(v)?v:{}; }
  catch{ return {}; }
};
const writePending = value => { try{ localStorage.setItem(PENDING_KEY,JSON.stringify(value)); }catch{} };
const cacheJobs = list => { try{ localStorage.setItem(STORAGE_KEY,JSON.stringify(list)); }catch{} };
const sameValue = (a,b) => JSON.stringify(a??null)===JSON.stringify(b??null);

// Brings the cloud copy up to date and returns the jobs to show.
// - Edits made on this device while offline/signed out are uploaded first.
// - The first time a device signs in, its local jobs are added, and its
//   status wins where it is further along than the cloud copy.
// - data/jobs-sync.json stays an inbox for new roles and assistant edits:
//   only fields that changed in that file since the last import are applied,
//   so it never undoes edits made in the app.
const reconcileCloud = async (localJobs, remote, userId) => {
  const {data:rows,error}=await supabase.from("jobs").select("id,data,source,deleted");
  if(error) throw error;
  const cloud=new Map(rows.map(row=>[row.id,row]));
  const inbox=new Map();
  if(remote){
    for(const job of CLAUDE_JOB_QUEUE) inbox.set(String(job.id),{...job});
    for(const [key,job] of Object.entries(remote.jobs||{})) inbox.set(key,{...(inbox.get(key)||{}),...job});
  }
  const inboxDeleted=new Set(remote?(remote.deletedIds||[]).map(String):[]);
  const pending=readPending();
  let migrated=false;
  try{ migrated=localStorage.getItem(MIGRATED_KEY)===userId; }catch{}
  const changes=new Map();
  const put=(id,patch)=>{
    const current=cloud.get(id)||{id,data:null,source:inbox.get(id)||null,deleted:false};
    const next={...current,...patch};
    cloud.set(id,next);
    changes.set(id,next);
  };

  for(const job of localJobs){
    const id=String(job.id);
    const row=cloud.get(id);
    if(pending[id]==="save"){ put(id,{data:job,deleted:false}); continue; }
    if(migrated || !remote) continue;
    if(!row){ if(!inboxDeleted.has(id)) put(id,{data:job}); continue; }
    if(row.deleted || !row.data) continue;
    const ahead=(PROGRESS[job.status]??0)>(PROGRESS[row.data.status]??0) ||
      (job.appliedDate && !row.data.appliedDate);
    if(ahead) put(id,{data:{...row.data,...job}});
  }
  for(const [id,kind] of Object.entries(pending)){
    if(kind==="delete" && cloud.get(id)?.data) put(id,{deleted:true});
  }
  for(const [id,job] of inbox){
    const row=cloud.get(id);
    if(!row){ if(!inboxDeleted.has(id)) put(id,{data:job,source:job}); continue; }
    if(row.deleted || !row.data) continue;
    if(!row.source){ put(id,{source:job}); continue; }
    const changed={};
    for(const key of Object.keys(job)){
      if(key!=="id" && !sameValue(job[key],row.source[key]) && !sameValue(job[key],row.data[key])) changed[key]=job[key];
    }
    if(Object.keys(changed).length) put(id,{data:{...row.data,...changed},source:job});
    else if(!sameValue(row.source,job)) put(id,{source:job});
  }
  for(const id of inboxDeleted){
    const row=cloud.get(id);
    if(row && !row.deleted && row.data) put(id,{deleted:true});
  }

  const payload=[...changes.values()].filter(row=>row.data).map(row=>({
    user_id:userId,id:row.id,data:row.data,source:row.source??null,deleted:!!row.deleted,
  }));
  for(let i=0;i<payload.length;i+=100){
    const {error:saveError}=await supabase.from("jobs").upsert(payload.slice(i,i+100),{onConflict:"user_id,id"});
    if(saveError) throw saveError;
  }
  writePending({});
  if(remote){ try{ localStorage.setItem(MIGRATED_KEY,userId); }catch{} }
  return [...cloud.values()].filter(row=>!row.deleted && row.data).map(row=>row.data);
};

const SignInModal = ({onClose}) => {
  const [email,setEmail]=useState(()=>{ try{ return localStorage.getItem(EMAIL_KEY)||""; }catch{ return ""; } });
  const [code,setCode]=useState("");
  const [step,setStep]=useState("email");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");

  const sendCode=async()=>{
    const address=email.trim();
    if(!address) return;
    setBusy(true); setMessage("");
    const {error}=await supabase.auth.signInWithOtp({email:address,options:{emailRedirectTo:window.location.origin}});
    setBusy(false);
    if(error){ setMessage(error.message); return; }
    try{ localStorage.setItem(EMAIL_KEY,address); }catch{}
    setStep("code");
  };
  const verify=async()=>{
    const token=code.replace(/\s+/g,"");
    if(!token) return;
    setBusy(true); setMessage("");
    const {error}=await supabase.auth.verifyOtp({email:email.trim(),token,type:"email"});
    setBusy(false);
    if(error){ setMessage(error.message); return; }
    onClose();
  };

  const input={background:"#0d1525",border:"1px solid rgba(255,255,255,0.12)",borderRadius:12,color:"#e2e8f0",
    padding:"12px 14px",fontSize:15,width:"100%",outline:"none",fontFamily:"inherit"};
  const button={background:"linear-gradient(135deg,#1a4a8a,#2a6aaa)",border:"1px solid rgba(75,158,255,0.3)",
    color:"#dbeafe",borderRadius:12,padding:"12px 16px",cursor:busy?"wait":"pointer",fontSize:14,fontWeight:700,width:"100%"};

  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:100,
      display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#0b1324",border:"1px solid rgba(255,255,255,0.1)",
        borderRadius:18,padding:22,width:"100%",maxWidth:380,display:"flex",flexDirection:"column",gap:12}}>
        <div style={{fontSize:18,fontWeight:700}}>☁ Sync across devices</div>
        {step==="email" ? <>
          <div style={{fontSize:13,color:"#94a3b8"}}>Enter your email. We'll send you a sign-in link.</div>
          <input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&sendCode()} placeholder="you@example.com" style={input}/>
          <button disabled={busy} onClick={sendCode} style={button}>{busy?"Sending…":"Email me a sign-in link"}</button>
        </> : <>
          <div style={{fontSize:13,color:"#94a3b8"}}>Check {email.trim()} and tap the sign-in link on this device. If the email shows a code instead, type it here.</div>
          <input inputMode="numeric" autoComplete="one-time-code" value={code} onChange={e=>setCode(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&verify()} placeholder="Code" style={{...input,letterSpacing:"0.3em",fontFamily:"'DM Mono',monospace"}}/>
          <button disabled={busy} onClick={verify} style={button}>{busy?"Checking…":"Sign in"}</button>
          <button onClick={()=>{ setStep("email"); setCode(""); setMessage(""); }} style={{background:"none",border:"none",
            color:"#64748b",fontSize:12,cursor:"pointer"}}>Use a different email</button>
        </>}
        {message && <div style={{fontSize:12,color:"#FF7B72"}}>{message}</div>}
      </div>
    </div>
  );
};

const STATUSES = ["Saved","Applied","Interviewing","Offer","Ghosted","Rejected","Withdrawn","Expired"];

const STATUS_CONFIG = {
  Saved:        { color:"#4B9EFF", bg:"#1a2d4a", border:"#2a4a7a", label:"Saved",        emoji:"📌" },
  Applied:      { color:"#36C9A7", bg:"#0f2e27", border:"#1a5a47", label:"Applied",       emoji:"✉️" },
  Interviewing: { color:"#F9B233", bg:"#2d220a", border:"#5a4010", label:"Interviewing",  emoji:"💬" },
  Offer:        { color:"#FF6B9D", bg:"#2d0f1e", border:"#5a1a35", label:"Offer",         emoji:"🎉" },
  Ghosted:      { color:"#A78BFA", bg:"#1e1535", border:"#3a2560", label:"Ghosted",       emoji:"👻" },
  Rejected:     { color:"#FF7B72", bg:"#2d1010", border:"#5a1a1a", label:"Rejected",      emoji:"✕"  },
  Withdrawn:    { color:"#94A3B8", bg:"#1a2030", border:"#2a3050", label:"Withdrawn",     emoji:"↩️" },
  Expired:      { color:"#6B7280", bg:"#16181d", border:"#2a2e38", label:"Expired",       emoji:"⌛" },
};

const SORT_OPTIONS = [
  { key:"closeDate",   label:"Due Date",  icon:"⏰" },
  { key:"followUp",    label:"Follow-up", icon:"↗" },
  { key:"score",       label:"Score",     icon:"★" },
  { key:"salary",      label:"Salary",    icon:"$" },
  { key:"appliedDate", label:"Applied",   icon:"✉" },
  { key:"status",      label:"Status",    icon:"●" },
];

const STATUS_ORDER = {Saved:0,Applied:1,Interviewing:2,Offer:3,Ghosted:4,Rejected:5,Withdrawn:6,Expired:7};

// A blank closeDate is ambiguous on its own, so deadlineType carries the reason.
// Only "date" may have a closeDate; every other value requires closeDate:"".
const DEADLINE_LABEL = {
  open_until_filled: { icon:"♾️", text:"Open until filled",     color:"#36C9A7" },
  rolling:           { icon:"🔄", text:"Rolling",               color:"#36C9A7" },
  not_published:     { icon:"○",  text:"No deadline published", color:"#64748b" },
  unverified:        { icon:"⚠️", text:"Deadline unverified",   color:"#F9B233" },
};

// Links that are not the employer's own posting get a warning badge.
const LINK_WARN = {
  aggregator: { text:"Aggregator link",  color:"#F9B233" },
  unverified: { text:"Link unverified",  color:"#F9B233" },
};

const DEADLINE_TYPES = ["date","open_until_filled","rolling","not_published","unverified"];

// Sort key for the Due Date ordering: anything without a verified employer date goes last.
const dueSort = j =>
  j.deadlineType==="date" && j.closeDate ? new Date(j.closeDate).getTime() : Infinity;

const COMMUTE = {
  1700000001000: { label:"Upper East Side",    tier:"yellow" },
  1700000002000: { label:"Harlem",             tier:"green"  },
  1700000003000: { label:"Downtown Manhattan", tier:"green"  },
  1700000004000: { label:"Bronx",              tier:"red"    },
  1700000005000: { label:"Harlem",             tier:"green"  },
  1700000006000: { label:"Upper East Side",    tier:"yellow" },
  1700000007000: { label:"Harlem",             tier:"green"  },
  1700000008000: { label:"Downtown Manhattan", tier:"green"  },
  1700000010000: { label:"Downtown Manhattan", tier:"green"  },
  1700000011000: { label:"Downtown Manhattan", tier:"green"  },
  1700000012000: { label:"Washington Heights", tier:"yellow" },
  1700000013000: { label:"Brooklyn",           tier:"yellow" },
  1700000014000: { label:"Upper East Side",    tier:"yellow" },
  1700000015000: { label:"Upper East Side",    tier:"yellow" },
  1700000016000: { label:"Downtown Manhattan", tier:"green"  },
  1700000017000: { label:"Brooklyn",           tier:"yellow" },
  1700000018000: { label:"Long Island City",   tier:"yellow" },
  1700000019000: { label:"Long Island City",   tier:"yellow" },
  1700000020000: { label:"Downtown Manhattan", tier:"green"  },
  1700000021000: { label:"Downtown Manhattan", tier:"green"  },
  1700000022000: { label:"Long Island City",   tier:"yellow" },
  1700000023000: { label:"Long Island City",   tier:"yellow" },
  1700000024000: { label:"Downtown Manhattan", tier:"green"  },
  1700000027000: { label:"Downtown Manhattan", tier:"green"  },
  1700000028000: { label:"Downtown Manhattan", tier:"green"  },
  1700000029000: { label:"Elmhurst, Queens",   tier:"yellow" },
  1700000030000: { label:"Woodhull, Brooklyn", tier:"green"  },
  1700000031000: { label:"Harlem",             tier:"green"  },
  1700000032000: { label:"Bronx (Central)",    tier:"red"    },
  1700000033000: { label:"Manhattan",          tier:"green"  },
  1700000034000: { label:"Manhattan",          tier:"green"  },
  1700000036000: { label:"Downtown Manhattan", tier:"green" },
  1700000037000: { label:"Manhattan (hybrid)", tier:"green" },
  1700000038000: { label:"Long Island City", tier:"green" },
  1700000039000: { label:"Downtown Manhattan", tier:"green" },
  1700000040000: { label:"Long Island City", tier:"green" },
  1700000041000: { label:"Manhattan (verify)", tier:"green" },
  1700000042000: { label:"Downtown Manhattan", tier:"green" },
};

const COMMUTE_STYLE = {
  green:  { color:"#36C9A7", bg:"rgba(54,201,167,0.1)",  border:"rgba(54,201,167,0.25)"  },
  yellow: { color:"#F9B233", bg:"rgba(249,178,51,0.1)",  border:"rgba(249,178,51,0.25)"  },
  red:    { color:"#FF7B72", bg:"rgba(255,123,114,0.1)", border:"rgba(255,123,114,0.25)" },
};

const DIMS = [
  {key:"qualification", label:"Qualification",  w:2.0, icon:"🎯"},
  {key:"enjoyment",     label:"Enjoyment",      w:2.0, icon:"✨"},
  {key:"school",        label:"School Compat",  w:1.5, icon:"🎓"},
  {key:"location",      label:"Location",       w:1.0, icon:"📍"},
  {key:"mph",           label:"MPH Alignment",  w:1.5, icon:"🏥"},
  {key:"mission",       label:"Mission Fit",    w:1.0, icon:"💙"},
];

const scoreColor = v => v==null?"#64748b":v>=7.5?"#36C9A7":v>=5?"#F9B233":"#FF7B72";
const scoreBg    = v => v==null?"#1e2535":v>=7.5?"#0f2e27":v>=5?"#2d220a":"#2d1010";
const salaryNum  = s => { if(!s)return null; const n=s.match(/\d[\d,]*/g); if(!n)return null; return n.map(x=>parseInt(x.replace(/,/g,""))).reduce((a,b)=>a+b,0)/n.length; };
const salaryColor= s => { const a=salaryNum(s); return !a?"#64748b":a>=80000?"#36C9A7":a>=60000?"#F9B233":"#FF7B72"; };
const salaryBadge= s => { const a=salaryNum(s); return !a?null:a>=80000?"strong":a>=60000?"good":"low"; };

const overall = scores => {
  if(!scores) return null;
  let t=0, w=0;
  DIMS.forEach(({key,w:wt})=>{ const v=scores[key]; if(v!=null){t+=(v/10)*wt; w+=wt;} });
  return w ? Math.round((t/w)*100) : null;
};
const overallColor = p => !p?"#64748b":p>=70?"#36C9A7":p>=45?"#F9B233":"#FF7B72";
const overallBg    = p => !p?"#1e2535":p>=70?"#0f2e27":p>=45?"#2d220a":"#2d1010";

const fmtDate   = d => { if(!d) return null; const[,m,day]=d.split("-"); return `${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m-1]} ${+day}`; };
const daysUntil = d => { if(!d) return null; return Math.ceil((new Date(d)-new Date())/(1000*60*60*24)); };
const externalUrl = value => !value?"":/^https?:\/\//i.test(value)?value:`https://${value.replace(/^\/+/,"")}`;
const daysSince = d => {
  if(!d) return null;
  const [year,month,day] = d.split("-").map(Number);
  if(!year||!month||!day) return null;
  const now = new Date();
  const today = Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
  return Math.max(0,Math.floor((today-Date.UTC(year,month-1,day))/(1000*60*60*24)));
};

// Follow-up ordering: explicitly flagged first, then oldest uncontacted applications,
// then applications with no date, completed outreach, and finally non-applied jobs.
const followUpSort = job => {
  if(job.status!=="Applied") return 400000;
  const age = daysSince(job.appliedDate);
  if(job.followUpStatus==="needed") return -300000-(age||0);
  if(job.followUpStatus==="sent") return 200000-(age||0);
  if(age==null) return 100000;
  return -age;
};

const EMPTY = {id:null,title:"",org:"",location:"",salary:"",postedDate:"",appliedDate:"",closeDate:"",status:"Saved",deadlineType:"not_published",linkType:"unverified",url:"",requirements:"",notes:"",tuitionNote:"",recruiterName:"",recruiterTitle:"",recruiterEmail:"",recruiterLinkedIn:"",recruiterNote:"",hiringManagerName:"",hiringManagerTitle:"",hiringManagerEmail:"",hiringManagerLinkedIn:"",hiringManagerNote:"",scores:null,scoreRationale:null};

// Publicly verified outreach contacts for applied roles. Kept separate from the
// synced job data so phone-side status and application edits are never replaced.
const OUTREACH_CONTACTS = {
  "1700000021000": {
    hiringManagerName:"Tracey Thorne",
    hiringManagerTitle:"Director of Runaway and Homeless Youth Programs, DYCD",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/traceythorne",
    hiringManagerNote:"Named DYCD program leader from our earlier research; not confirmed as the direct supervisor for this Operations Analyst opening.",
  },
  "1700000024000": {
    hiringManagerName:"Andrea Foley-Murphy",
    hiringManagerTitle:"Director of Client and Owner Services, HPD Section 8",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/andrea-foley-murphy-673062227",
    hiringManagerNote:"Owner Services leader identified in our earlier research; useful routing contact, but not confirmed as the direct supervisor for this opening.",
  },
  "1700000032000": {
    recruiterName:"Lina Hurston",
    recruiterTitle:"Deputy Director, Talent Acquisition",
    recruiterEmail:"hurstona@nychhc.org",
    recruiterLinkedIn:"https://www.linkedin.com/in/lina-hurston-mshrm-phr",
    recruiterNote:"Talent Acquisition routing contact; not confirmed as the recruiter assigned to this opening.",
  },
  "1700000036000": {
    hiringManagerName:"Andrea Foley-Murphy",
    hiringManagerTitle:"Director of Client and Owner Services, HPD Section 8",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/andrea-foley-murphy-673062227",
    hiringManagerNote:"Owner Services leader identified in our earlier research; useful routing contact for the under-review application, but not confirmed as the direct supervisor.",
  },
  "1700000039000": {
    hiringManagerName:"Allison Hirschhorn",
    hiringManagerTitle:"Administrative Contract Specialist, DYCD",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/allison-hirschhorn",
    hiringManagerNote:"DYCD contracts leader who has publicly recruited for agency analyst roles; relevant routing contact for the Contract Development Unit, but not confirmed as this opening's supervisor.",
  },
  "1700000037000": {
    recruiterName:"Georvhari Fletcher",
    recruiterTitle:"Human Resources Personnel Manager, Public Health Solutions / NYC DOHMH",
    recruiterLinkedIn:"https://www.linkedin.com/in/georvhari-fletcher-72587565",
    recruiterNote:"PHS/DOHMH human-resources routing contact; not confirmed as the recruiter assigned to requisition 1668.",
    hiringManagerTitle:"Portfolio Manager",
    hiringManagerNote:"The posting says this role reports to a Portfolio Manager. The current person has not been verified yet.",
  },
  "1700000047000": {
    hiringManagerName:"Luna Bajak",
    hiringManagerTitle:"Senior Director of Programs",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/luna-malachowski-bajak-lcsw-351114285",
    hiringManagerNote:"Exact match: the posting says the Program Assistant reports to the Senior Director of Programs.",
  },
  "1700000050000": {
    recruiterName:"Amit Kaushish",
    recruiterTitle:"Senior Recruitment Consultant, Experis",
    recruiterLinkedIn:"https://ca.linkedin.com/in/amit-kaushish-63446871",
    recruiterNote:"Experis recruiter handling U.S. and Canadian contract roles; not confirmed as the recruiter assigned to this opening, but able to route a follow-up.",
  },
  "1700000067000": {
    recruiterName:"Lauren Siegel",
    recruiterTitle:"Lead Recruiter",
    recruiterLinkedIn:"https://www.linkedin.com/in/laurensiegel23",
    recruiterNote:"HCZ Talent Acquisition routing contact; not confirmed as the recruiter assigned to this opening.",
    hiringManagerName:"Damond Stubbs",
    hiringManagerTitle:"Director of Financial Education or Assistant Director of Financial Inclusion and Family Empowerment",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/damondstubbs",
    hiringManagerNote:"Damond was the HCZ program contact found in our earlier research. The posting names the Director of Financial Education or Assistant Director of Financial Inclusion and Family Empowerment as the supervisor, so his exact relationship to this opening is not confirmed.",
  },
  "1700000064000": {
    hiringManagerName:"Dr. Terra A. Cederroth",
    hiringManagerTitle:"Deputy Chief Medical Examiner; former Associate Program Director",
    hiringManagerNote:"OCME fellowship leader found in our earlier research. The posting says this role reports to the Designated Institutional Official; Dr. Cederroth's current DIO status is not confirmed.",
  },
  "1700000065000": {
    recruiterName:"Violet Bube",
    recruiterTitle:"Human Resources Manager, CUNY SLU",
    recruiterEmail:"violet.bube@slu.cuny.edu",
    recruiterLinkedIn:"https://www.linkedin.com/in/violet-bube-msilr-sphr",
    recruiterNote:"SLU Human Resources routing contact; not confirmed as the recruiter assigned to this opening.",
    hiringManagerName:"Joanne Mason",
    hiringManagerTitle:"Associate Director of Worker Education and Workforce Development",
    hiringManagerEmail:"joanne.mason@slu.cuny.edu",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/joanne-mason-1879058b",
    hiringManagerNote:"Exact match: the posting says this role reports to the Associate Director of Worker Education and Workforce Development.",
  },
  "1700000052000": {
    recruiterName:"Tisha E.",
    recruiterTitle:"Recruiter, NYC Human Resources Administration",
    recruiterLinkedIn:"https://www.linkedin.com/in/tishae12",
    recruiterNote:"Current HRA recruiter and practical routing contact; not confirmed as the recruiter assigned to job ID 786098.",
    hiringManagerTitle:"Shelter Support / Rehousing Support program supervisor",
    hiringManagerNote:"The posting did not name the supervisor. Keep this as the role to search for before sending a targeted follow-up.",
  },
  "1700000057000": {
    recruiterName:"DeJimon Brooks",
    recruiterTitle:"Human Resources and Program Coordinator, CUNY Cultural Corps",
    recruiterNote:"Named Cultural Corps HR and program contact; useful for routing a follow-up about the coordinator application.",
    hiringManagerName:"Kimberlee Rios",
    hiringManagerTitle:"Senior Program Manager, CUNY Cultural Corps",
    hiringManagerNote:"Current senior program lead listed by CUNY Cultural Corps; likely program-side contact, though the posting did not explicitly confirm the reporting line.",
  },
  "1700000060000": {
    hiringManagerName:"Annie Gurvis",
    hiringManagerTitle:"Special Advisor for Policy and Planning, NYC Office of the Mayor",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/agurvis",
    hiringManagerNote:"Exact role match: the posting says the Policy Analyst reports to the Special Advisor for Policy and Planning. Annie Gurvis publicly announced that she currently holds that title.",
  },
  "1700000069000": {
    hiringManagerName:"Rachel Zeig-Owens",
    hiringManagerTitle:"Director of Epidemiology",
    hiringManagerEmail:"rachel.zeig-owens@fdny.nyc.gov",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/rachel-zeig-owens-4bb72a9",
    hiringManagerNote:"Named in the posting as the person to receive the resume and cover letter.",
  },
  "1700000071000": {
    recruiterName:"Marla Trugerman",
    recruiterTitle:"Director, Human Resources",
    recruiterLinkedIn:"https://www.linkedin.com/in/marla-trugerman",
    recruiterNote:"Citymeals HR routing contact; not confirmed as the recruiter assigned to this internship.",
    hiringManagerName:"Emma Bessire",
    hiringManagerTitle:"Senior Associate, Policy and Advocacy",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/emma-lentz-bessire-445768129",
    hiringManagerNote:"Exact match: the posting says the intern reports to the Senior Associate, Policy and Advocacy.",
  },
  "1700000072000": {
    recruiterName:"Ebonie Mikhaiel",
    recruiterTitle:"Program Assistant, Special Projects Fund",
    recruiterEmail:"mikhaiel@nyhealthfoundation.org",
    recruiterLinkedIn:"https://www.linkedin.com/in/ebonie-mikhaiel-3b66011a2",
    recruiterNote:"Special Projects Fund team contact from our earlier research; not a recruiter, but well positioned to route a concise follow-up.",
    hiringManagerName:"Sophia Silao",
    hiringManagerTitle:"Program Officer, Special Projects Fund",
    hiringManagerEmail:"silao@nyhealthfoundation.org",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/sophia-silao",
    hiringManagerNote:"The posting says the intern works closely with the program officer; Sophia currently manages the Special Projects Fund.",
  },
  "1700000073000": {
    hiringManagerName:"Dr. Oni Blackstock",
    hiringManagerTitle:"Founder and Executive Director, Health Justice",
    hiringManagerEmail:"oniblackstock@healthjustice.co",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/oni-blackstock",
    hiringManagerNote:"Health Justice founder and LIFHE contact identified in our earlier research; likely project lead, though the posting did not confirm the direct-report relationship.",
  },
  "1700000079000": {
    hiringManagerName:"Michael Agnew",
    hiringManagerTitle:"Director of Emergency Preparedness",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/magnew",
    hiringManagerNote:"Exact team lead: he publicly described this opening as a role joining his team.",
  },
  "1700000084000": {
    hiringManagerName:"Sunny Velez",
    hiringManagerTitle:"Director of Small Homes Stabilization Programs",
    hiringManagerEmail:"velezsu@hpd.nyc.gov",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/sunnyvelez",
    hiringManagerNote:"Exact match to the direct-report title named in the posting.",
  },
  "1700000088000": {
    recruiterName:"LaQuanya D. Goodman",
    recruiterTitle:"Talent Acquisition Leader, NYCHA",
    recruiterLinkedIn:"https://www.linkedin.com/in/laquanya-d-goodman-mpa",
    recruiterNote:"NYCHA Talent Acquisition routing contact; not confirmed as the recruiter assigned to this opening.",
    hiringManagerName:"Lillian Harris",
    hiringManagerTitle:"Senior Vice President for Leased Housing",
    hiringManagerNote:"The role sits in the Office of the SVP for Leased Housing. Lillian is the office leader identified in our earlier research, but the day-to-day supervisor was not confirmed.",
  },
  "1700000089000": {
    recruiterName:"LaQuanya D. Goodman",
    recruiterTitle:"Talent Acquisition Leader, NYCHA",
    recruiterLinkedIn:"https://www.linkedin.com/in/laquanya-d-goodman-mpa",
    recruiterNote:"NYCHA Talent Acquisition routing contact; not confirmed as the recruiter assigned to this opening.",
    hiringManagerName:"Ismael (Tony) Maldonado",
    hiringManagerTitle:"Senior Vice President of Supply Chain Management",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/ismael-tony-maldonado-70353951",
    hiringManagerNote:"NYCHA procurement and supply-chain leader identified in our earlier research; relevant routing contact, but not confirmed as the direct supervisor.",
  },
  "1700000090000": {
    recruiterName:"Arthur McHugh",
    recruiterTitle:"Director of Human Resources, CUNY SPH",
    recruiterEmail:"arthur.mchugh@sph.cuny.edu",
    recruiterLinkedIn:"https://www.linkedin.com/in/arthur-mchugh-596b2a195",
    recruiterNote:"CUNY SPH Human Resources routing contact; not confirmed as the recruiter assigned to this opening.",
    hiringManagerName:"Delphine Yaghmaian",
    hiringManagerTitle:"Research Program Director",
    hiringManagerEmail:"delphine.yaghmaian@sph.cuny.edu",
    hiringManagerNote:"Exact match: the posting says this role reports to the Research Program Director.",
  },
  "1700000091000": {
    recruiterName:"Arthur McHugh",
    recruiterTitle:"Director of Human Resources, CUNY SPH",
    recruiterEmail:"arthur.mchugh@sph.cuny.edu",
    recruiterLinkedIn:"https://www.linkedin.com/in/arthur-mchugh-596b2a195",
    recruiterNote:"CUNY SPH Human Resources routing contact; not confirmed as the recruiter assigned to this opening.",
    hiringManagerName:"Dr. Nasim Sabounchi",
    hiringManagerTitle:"Associate Professor, Health Policy and Management",
    hiringManagerEmail:"nasim.sabounchi@sph.cuny.edu",
    hiringManagerLinkedIn:"https://www.linkedin.com/in/nasim-sabounchi-44647714",
    hiringManagerNote:"Named in the posting as the application recipient and research-team contact.",
  },
};

const CONTACT_FIELDS = ["recruiterName","recruiterTitle","recruiterEmail","recruiterLinkedIn","recruiterNote","hiringManagerName","hiringManagerTitle","hiringManagerEmail","hiringManagerLinkedIn","hiringManagerNote"];
const outreachContactsFor = job => {
  const verified = OUTREACH_CONTACTS[String(job?.id)]||{};
  return Object.fromEntries(CONTACT_FIELDS.map(key=>[key,job?.[key]||verified[key]||""]));
};

const MASTER_RESUME = `ELOISA MELENDEZ
Relocating to New York, NY | eloisam6@comcast.net | linkedin.com/in/eloisamelendez

EDUCATION
CUNY School of Public Health — MPH, beginning August 2026
Seattle University — B.S. Biology, Minor in Film Studies
The Grantsmanship Center — Certificate, Basic Grant Writing Skills

PROFESSIONAL EXPERIENCE

Brilliant Corners, Los Angeles, CA
Program Supervisor, Flexible Housing Subsidy Pool (FHSP) | Aug 2024 – Present
- Provide administrative support and office operations for a multi-site public program serving 300+ clients with complex medical/mental health needs; supervise a 5-person team and manage deadline-driven workflows
- Coordinate with LA County agencies, property managers, and intensive case management (ICMS) providers to stabilize housing placements and resolve crises
- Lead reconciliation of arrears, landlord disputes, and lease violations to preserve housing placements; route documentation for timely processing including invoice follow-up, vendor coordination, and purchasing logistics
- Maintain and standardize confidential records, files, trackers, and compliance documentation; improve audit readiness through structured records management
- Track data in Excel and program databases; generate reports and presentations for management to support decision-making and process improvement
- Initiated and led a cross-team process improvement effort to rebuild relocations workflows under new county prioritization guidelines
- Coach team on documentation quality, time management, and follow-through

United Way of King County, Seattle, WA / Remote
Program Partnerships Supervisor / Rental Assistance and Housing Stability Partnerships Coordinator | Mar 2023 – Jul 2024
- Managed program operations and partnerships across 6 CBOs and 45 case managers implementing emergency housing services
- Maintained partner files, confidential records, department archives, and data quality standards; conducted database research and systems queries to support management decisions
- Produced proposals, reports, and presentations for government stakeholders; coordinated reporting on program metrics including spend, geographic distribution, and equity outcomes
- Built training and technical assistance infrastructure (job aids, office hours, troubleshooting) to improve data quality, consistency, and partner documentation
- Overhauled the program-wide grievance process for tenant appeals, creating clear workflow steps, documentation standards, and timely resolution pathways
- Aligned service delivery with federal compliance and equity benchmarks in post-COVID relief programs

Team Lead, Housing Stability Specialists | Aug 2022 – Mar 2023
- Led a 10-person team implementing a $15M emergency rental assistance rollout; managed workflow triage, deadlines, and quality control
- Coordinated 15+ large-scale community intake events including supply procurement, vendor logistics, and outreach communications, supporting pipeline movement from outreach to application to documentation to eligibility to payment
- Prepared analytical tracking for volume, turnaround, and bottlenecks; used findings to adjust staffing and streamline intake

Rental Assistance / Housing Stability Specialist | Aug 2021 – Aug 2022
- Processed 20+ applications/week for eviction prevention assistance; single-handedly processed $8M+ in applications; named one of the top 3 most efficient caseworkers in King County
- Ensured accurate records and compliance with federal guidelines; navigated high-emotion tenant/landlord conflicts with clear written communication
- Supported backend data QA and partner user training during database transitions (GrantCare rollout)

AmeriCorps / HungerCorps VISTA, Seattle, WA
Food Access Site Supervisor (YMCA) & SFSP HungerCorps Associate (Seattle Parks) | 2020 – 2021
- Coordinated USDA meal site operations; maintained organized records and produced federal compliance reports
- Partnered with nonprofits and mutual aid groups to expand food access for families impacted by COVID-19

CORE SKILLS
Program operations & implementation | Project management | Stakeholder/partner liaison | Records management & compliance (federal/state/local) | Training & technical assistance | Process improvement | Analytical/statistical reporting | Budget administration & vendor coordination | Grant compliance | Written communications (memos, reports, presentations)
Tools: Excel (advanced), Word, PowerPoint, Outlook, Teams, Google Workspace
Data systems: CHAMP, HMIS, Salesforce, Apricot, GrantCare`;

// ── RESUME GENERATOR ─────────────────────────────────────────────────────────
const ResumeGenerator = ({job, onClose}) => {
  const [baseResume, setBaseResume] = useState(MASTER_RESUME);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [output, setOutput] = useState(null);
  const [copied, setCopied] = useState("");

  const [apiKey, setApiKey] = useState(() => localStorage.getItem("anthropic_key") || "");
  const [showKeyInput, setShowKeyInput] = useState(false);

  const saveKey = (k) => { localStorage.setItem("anthropic_key", k); setApiKey(k); setShowKeyInput(false); };

  const generate = async () => {
    setLoading(true); setError(null); setOutput(null);
    try {
      const prompt = `You are helping a real job applicant tailor her resume materials for a specific position. Below is her master resume (covering her full work history) and the job posting she's applying to.

JOB TITLE: ${job.title}
ORGANIZATION: ${job.org}
JOB REQUIREMENTS:
${job.requirements}

HER MASTER RESUME:
${baseResume}

Produce three things, clearly separated with the exact headers below:

### SUMMARY
A 2-3 sentence professional summary tailored to this specific role, written in her voice (first-person implied, no "I" statements — resume style).

### TAILORED BULLETS
Pick the 2-3 most relevant jobs from her history. For each, list 3-4 bullets rewritten/reordered to emphasize the skills and language that match this posting. Use her real accomplishments only — do not invent metrics or duties she hasn't done. Mirror keywords from the job posting where her actual experience genuinely supports it. Keep bullets concise, one line each where possible.

### COVER LETTER
A complete 3-paragraph cover letter, each paragraph 3-4 sentences: opening paragraph naming the role and a one-line hook connecting her background to the mission, middle paragraph with 2 concrete examples from her experience mapped to the posting's specific requirements, closing paragraph expressing interest and availability. Professional but warm tone, no generic filler phrases like "I am excited to apply."

Keep the entire response concise enough to fit comfortably in 1000 tokens total. Do not include any preamble before ### SUMMARY or any text after the cover letter ends.`;

      if(!apiKey){ setError("Please add your Anthropic API key first."); setLoading(false); return; }
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const raw = await response.text();
      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        console.error("Non-JSON response from API:", raw.slice(0,500));
        throw new Error(`Unexpected response (not JSON). Status ${response.status}: ${raw.slice(0,150)||"empty body"}`);
      }
      if(!response.ok){
        const msg = data?.error?.message || `Request failed (${response.status})`;
        throw new Error(msg);
      }
      if(!Array.isArray(data?.content)){
        console.error("Unexpected response shape:", data);
        throw new Error("Response didn't include the expected content array.");
      }
      const text = data.content.filter(b=>b?.type==="text").map(b=>b.text).join("\n");
      if(!text) throw new Error("Model returned no text content.");
      setOutput(text);
    } catch(e) {
      console.error("Resume generation error:", e);
      setError(e?.message || "Something went wrong generating your materials. Try again.");
    }
    setLoading(false);
  };

  const copySection = (label, text) => {
    navigator.clipboard?.writeText(text);
    setCopied(label);
    setTimeout(()=>setCopied(""), 1800);
  };

  const sections = output ? {
    summary: (output.split("### SUMMARY")[1]||"").split("### TAILORED BULLETS")[0]?.trim(),
    bullets: (output.split("### TAILORED BULLETS")[1]||"").split("### COVER LETTER")[0]?.trim(),
    cover: (output.split("### COVER LETTER")[1]||"").trim(),
  } : null;

  return (
    <div style={{position:"fixed",inset:0,zIndex:300,display:"flex",alignItems:"flex-end"}}
      onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div style={{position:"absolute",inset:0,background:"rgba(5,8,18,0.88)",backdropFilter:"blur(8px)"}} onClick={onClose}/>
      <div style={{position:"relative",background:"#0d1525",borderRadius:"24px 24px 0 0",width:"100%",maxHeight:"92vh",
        overflowY:"auto",WebkitOverflowScrolling:"touch",boxShadow:"0 -32px 80px rgba(0,0,0,0.9)",
        border:"1px solid rgba(255,255,255,0.06)",borderBottom:"none"}}>
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 0"}}>
          <div style={{width:36,height:4,background:"rgba(255,255,255,0.15)",borderRadius:2}}/>
        </div>
        <div style={{padding:"14px 20px 0",display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
          <div>
            <h2 style={{margin:"0 0 3px",fontSize:18,color:"#f1f5f9",fontFamily:"'Fraunces',serif",fontWeight:700}}>✨ Resume Generator</h2>
            <p style={{margin:0,fontSize:12,color:"#64748b"}}>{job.title} · {job.org}</p>
          </div>
          <button onClick={onClose} style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",
            color:"#94a3b8",fontSize:18,cursor:"pointer",lineHeight:1,padding:"6px 10px",borderRadius:8,flexShrink:0}}>✕</button>
        </div>

        <div style={{padding:"0 20px 48px"}}>
          {!output && !loading && (
            <>
              <div style={{background:"#0a1020",borderRadius:12,padding:"12px 14px",marginBottom:14,border:"1px solid rgba(255,255,255,0.05)"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <span style={{fontSize:11,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:700}}>API Key</span>
                  <button onClick={()=>setShowKeyInput(k=>!k)} style={{background:"none",border:"none",color:"#4B9EFF",fontSize:12,cursor:"pointer",fontWeight:600}}>
                    {apiKey ? "Change" : "Add Key"}
                  </button>
                </div>
                {showKeyInput || !apiKey ? (
                  <div style={{display:"flex",gap:8}}>
                    <input placeholder="sk-ant-..." defaultValue={apiKey}
                      onBlur={e=>saveKey(e.target.value.trim())}
                      style={{flex:1,background:"#070d1a",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,
                        color:"#cbd5e1",fontSize:11,fontFamily:"'DM Mono',monospace",padding:"8px 10px",outline:"none"}}/>
                  </div>
                ) : (
                  <p style={{margin:0,fontSize:11,color:"#36C9A7",lineHeight:1.6}}>✓ Key saved to this device</p>
                )}
              </div>
              <div style={{background:"#0a1020",borderRadius:12,padding:"12px 14px",marginBottom:14,border:"1px solid rgba(255,255,255,0.05)"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <span style={{fontSize:11,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:700}}>Base Resume</span>
                  <button onClick={()=>setEditing(e=>!e)} style={{background:"none",border:"none",color:"#4B9EFF",fontSize:12,cursor:"pointer",fontWeight:600}}>
                    {editing ? "Done editing" : "Edit"}
                  </button>
                </div>
                {editing ? (
                  <textarea value={baseResume} onChange={e=>setBaseResume(e.target.value)}
                    style={{width:"100%",minHeight:240,background:"#070d1a",border:"1px solid rgba(255,255,255,0.1)",
                      borderRadius:8,color:"#cbd5e1",fontSize:11,fontFamily:"'DM Mono',monospace",padding:10,
                      boxSizing:"border-box",resize:"vertical",lineHeight:1.6}}/>
                ) : (
                  <p style={{margin:0,fontSize:11,color:"#64748b",lineHeight:1.6}}>
                    Using your saved master resume (all roles, full history). Tap Edit to adjust before generating.
                  </p>
                )}
              </div>

              <button onClick={generate} style={{
                background:"linear-gradient(135deg,#1a4a8a,#2a6aaa)",border:"1px solid rgba(75,158,255,0.4)",
                color:"#93c5fd",borderRadius:12,padding:"15px",cursor:"pointer",fontSize:14,fontWeight:700,
                width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                ✨ Generate Tailored Resume &amp; Cover Letter
              </button>
              <p style={{margin:"10px 0 0",fontSize:11,color:"#475569",textAlign:"center",lineHeight:1.5}}>
                Pulls this job's requirements automatically. Generates a tailored summary, reordered bullets, and a draft cover letter — review before sending, nothing is invented beyond your real history.
              </p>
            </>
          )}

          {loading && (
            <div style={{textAlign:"center",padding:"50px 0",color:"#64748b"}}>
              <div style={{fontSize:13,fontFamily:"'DM Mono',monospace"}}>Generating tailored materials…</div>
            </div>
          )}

          {error && (
            <div style={{background:"rgba(255,123,114,0.08)",border:"1px solid rgba(255,123,114,0.25)",borderRadius:10,
              padding:"12px 14px",color:"#FF7B72",fontSize:12,marginBottom:14}}>{error}</div>
          )}

          {sections && (
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {[
                {key:"summary", label:"Summary", icon:"📝", text:sections.summary},
                {key:"bullets", label:"Tailored Bullets", icon:"🎯", text:sections.bullets},
                {key:"cover", label:"Cover Letter", icon:"✉️", text:sections.cover},
              ].map(({key,label,icon,text})=>(
                <div key={key} style={{background:"#0a1020",borderRadius:12,padding:14,border:"1px solid rgba(255,255,255,0.05)"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                    <span style={{fontSize:11,color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:700,display:"flex",alignItems:"center",gap:5}}>
                      <span>{icon}</span>{label}
                    </span>
                    <button onClick={()=>copySection(key,text)} style={{
                      background:copied===key?"rgba(54,201,167,0.15)":"rgba(75,158,255,0.1)",
                      border:`1px solid ${copied===key?"rgba(54,201,167,0.3)":"rgba(75,158,255,0.25)"}`,
                      color:copied===key?"#36C9A7":"#4B9EFF",borderRadius:8,padding:"4px 10px",
                      fontSize:11,fontWeight:600,cursor:"pointer"}}>
                      {copied===key ? "✓ Copied" : "Copy"}
                    </button>
                  </div>
                  <p style={{margin:0,fontSize:12,color:"#cbd5e1",lineHeight:1.7,whiteSpace:"pre-wrap"}}>{text}</p>
                </div>
              ))}
              <button onClick={()=>{setOutput(null);setError(null);}} style={{
                background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#94a3b8",
                borderRadius:10,padding:"12px",fontSize:12,fontWeight:600,cursor:"pointer"}}>
                ↺ Regenerate
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ── SCORE ARC ────────────────────────────────────────────────────────────────
const Arc = ({pct, size=54}) => {
  const c=overallColor(pct), bg=overallBg(pct), r=(size/2)-6, circ=2*Math.PI*r, dash=pct!=null?(pct/100)*circ:0;
  return (
    <div style={{position:"relative",width:size,height:size,flexShrink:0,background:bg,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <svg width={size} height={size} style={{position:"absolute",top:0,left:0}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={4}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={c} strokeWidth={4}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" strokeDashoffset={circ*0.25}
          style={{transition:"stroke-dasharray 0.7s cubic-bezier(0.34,1.56,0.64,1)"}}/>
      </svg>
      <span style={{fontSize:11,fontWeight:800,color:c,fontFamily:"'DM Mono',monospace",letterSpacing:"-0.5px",zIndex:1}}>{pct!=null?pct:"—"}</span>
    </div>
  );
};

// ── DIM BAR ──────────────────────────────────────────────────────────────────
const DimBar = ({label, icon, val, rationale}) => {
  const c=scoreColor(val), bg=scoreBg(val);
  return (
    <div style={{marginBottom:12,background:bg,borderRadius:10,padding:"10px 12px",border:`1px solid ${c}22`}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
        <span style={{fontSize:12,color:"#cbd5e1",fontWeight:600,display:"flex",alignItems:"center",gap:5}}>
          <span>{icon}</span>{label}
        </span>
        <span style={{fontSize:14,fontWeight:800,color:c,fontFamily:"'DM Mono',monospace"}}>{val??'—'}<span style={{fontSize:10,color:"#64748b",fontWeight:400}}>/10</span></span>
      </div>
      <div style={{height:6,background:"rgba(255,255,255,0.06)",borderRadius:3,overflow:"hidden",marginBottom:rationale?6:0}}>
        <div style={{width:`${val?(val/10)*100:0}%`,height:"100%",background:c,borderRadius:3,transition:"width 0.6s cubic-bezier(0.34,1.56,0.64,1)"}}/>
      </div>
      {rationale && <p style={{margin:0,fontSize:11,color:"#94a3b8",lineHeight:1.6}}>{rationale}</p>}
    </div>
  );
};

const ContactCard = ({role,name,title,email,linkedin,note}) => {
  const hasContact = name||title||email||linkedin;
  return (
    <div style={{background:"#0a1020",borderRadius:14,padding:"14px",border:"1px solid rgba(255,255,255,0.07)"}}>
      <div style={{fontSize:10,color:"#4B9EFF",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:800,marginBottom:5}}>{role}</div>
      <div style={{fontSize:15,color:hasContact?"#e2e8f0":"#64748b",fontWeight:700,marginBottom:title?2:10}}>{name||"Person not verified"}</div>
      {title && <div style={{fontSize:12,color:"#94a3b8",fontWeight:600,lineHeight:1.45,marginBottom:10}}>{title}</div>}
      <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
        {email
          ? <a href={`mailto:${email}`} style={{background:"rgba(54,201,167,0.09)",border:"1px solid rgba(54,201,167,0.25)",color:"#36C9A7",borderRadius:9,padding:"7px 10px",fontSize:12,fontWeight:700,textDecoration:"none"}}>✉ Email</a>
          : <span style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.06)",color:"#475569",borderRadius:9,padding:"7px 10px",fontSize:12}}>No email</span>}
        {linkedin
          ? <a href={externalUrl(linkedin)} target="_blank" rel="noreferrer" style={{background:"rgba(75,158,255,0.09)",border:"1px solid rgba(75,158,255,0.25)",color:"#4B9EFF",borderRadius:9,padding:"7px 10px",fontSize:12,fontWeight:700,textDecoration:"none"}}>in LinkedIn</a>
          : <span style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.06)",color:"#475569",borderRadius:9,padding:"7px 10px",fontSize:12}}>No LinkedIn</span>}
      </div>
      {note && <p style={{fontSize:11,color:"#64748b",lineHeight:1.5,margin:"10px 0 0"}}>{note}</p>}
    </div>
  );
};

// ── SHEET ────────────────────────────────────────────────────────────────────
const Sheet = ({job, onEdit, onClose, onResume}) => {
  const [tab, setTab] = useState("overview");
  const ov = overall(job.scores);
  const sc = STATUS_CONFIG[job.status];
  const days = daysUntil(job.closeDate);
  const contacts = outreachContactsFor(job);

  return (
    <div style={{position:"fixed",inset:0,zIndex:100,display:"flex",flexDirection:"column",justifyContent:"flex-end"}}
      onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div style={{position:"absolute",inset:0,background:"rgba(5,8,18,0.8)",backdropFilter:"blur(8px)"}} onClick={onClose}/>
      <div style={{position:"relative",background:"#0d1525",borderRadius:"24px 24px 0 0",maxHeight:"90vh",display:"flex",flexDirection:"column",
        boxShadow:"0 -32px 80px rgba(0,0,0,0.8)",border:"1px solid rgba(255,255,255,0.06)",borderBottom:"none"}}>

        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 0"}}>
          <div style={{width:36,height:4,background:"rgba(255,255,255,0.15)",borderRadius:2}}/>
        </div>

        <div style={{padding:"14px 20px 0",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div style={{flex:1,minWidth:0,paddingRight:12}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:7,flexWrap:"wrap"}}>
              <span style={{fontSize:11,color:sc.color,fontWeight:700,letterSpacing:"0.05em",background:sc.bg,
                border:`1px solid ${sc.border}`,borderRadius:20,padding:"3px 10px",display:"flex",alignItems:"center",gap:4}}>
                <span>{sc.emoji}</span>{job.status.toUpperCase()}
              </span>
              {days!=null&&days>=0&&(
                <span style={{fontSize:10,fontWeight:700,color:days<=3?"#FF7B72":days<=7?"#F9B233":"#94a3b8",
                  background:days<=3?"rgba(255,123,114,0.12)":days<=7?"rgba(249,178,51,0.12)":"rgba(148,163,184,0.08)",
                  border:`1px solid ${days<=3?"rgba(255,123,114,0.3)":days<=7?"rgba(249,178,51,0.3)":"rgba(148,163,184,0.15)"}`,
                  borderRadius:20,padding:"3px 10px"}}>
                  {days===0?"DUE TODAY":days===1?"1 DAY LEFT":`${days} DAYS`}
                </span>
              )}
            </div>
            <h2 style={{margin:"0 0 4px",fontSize:20,color:"#f1f5f9",fontFamily:"'Fraunces',serif",fontWeight:700,lineHeight:1.2}}>{job.title}</h2>
            <p style={{margin:0,fontSize:13,color:"#64748b",fontWeight:500}}>{job.org}</p>
          </div>
          <div style={{display:"flex",gap:8,flexShrink:0}}>
            <button onClick={()=>onResume(job)} style={{background:"linear-gradient(135deg,#1a4a8a,#2a6aaa)",border:"1px solid rgba(75,158,255,0.4)",color:"#93c5fd",
              borderRadius:10,padding:"8px 14px",cursor:"pointer",fontSize:12,fontWeight:700,whiteSpace:"nowrap"}}>✨ Resume</button>
            <button onClick={()=>onEdit(job)} style={{background:"#1a2d4a",border:"1px solid #2a4a7a",color:"#4B9EFF",
              borderRadius:10,padding:"8px 14px",cursor:"pointer",fontSize:12,fontWeight:700,flexShrink:0}}>Edit</button>
          </div>
        </div>

        <div style={{display:"flex",padding:"14px 20px 0",gap:4,borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
          {["overview","outreach","scores","notes"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{background:tab===t?"rgba(75,158,255,0.12)":"transparent",
              border:`1px solid ${tab===t?"rgba(75,158,255,0.3)":"transparent"}`,
              color:tab===t?"#4B9EFF":"#64748b",padding:"7px 14px 8px",cursor:"pointer",fontSize:13,
              fontWeight:tab===t?700:500,borderRadius:"8px 8px 0 0",transition:"all 0.15s"}}>
              {t[0].toUpperCase()+t.slice(1)}
            </button>
          ))}
        </div>

        <div style={{overflowY:"auto",padding:"16px 20px 40px",flex:1,WebkitOverflowScrolling:"touch"}}>

          {tab==="overview"&&<div>
            <div style={{display:"flex",gap:10,marginBottom:12}}>
              {ov!=null&&(
                <div style={{flex:1,background:overallBg(ov),borderRadius:14,padding:"14px 16px",
                  border:`1px solid ${overallColor(ov)}33`,display:"flex",alignItems:"center",gap:12}}>
                  <Arc pct={ov} size={54}/>
                  <div>
                    <div style={{fontSize:10,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:700,marginBottom:2}}>Overall</div>
                    <div style={{fontSize:24,fontWeight:800,color:overallColor(ov),fontFamily:"'DM Mono',monospace",letterSpacing:"-1px"}}>{ov}%</div>
                  </div>
                </div>
              )}
              {job.salary&&(
                <div style={{flex:1,background:"#0d1a2d",borderRadius:14,padding:"14px 16px",border:"1px solid rgba(255,255,255,0.06)"}}>
                  <div style={{fontSize:10,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:700,marginBottom:4}}>Salary</div>
                  <div style={{fontSize:15,fontWeight:800,color:salaryColor(job.salary),fontFamily:"'DM Mono',monospace"}}>{job.salary}</div>
                  {salaryBadge(job.salary)&&(
                    <div style={{fontSize:10,color:salaryColor(job.salary),marginTop:3,fontWeight:600}}>
                      {salaryBadge(job.salary)==="strong"?"⚡ Top range":salaryBadge(job.salary)==="good"?"✓ Good range":"⚠ Below target"}
                    </div>
                  )}
                </div>
              )}
            </div>

            {job.tuitionNote&&(
              <div style={{background:"#1a1500",border:"1px solid rgba(249,178,51,0.25)",borderRadius:12,
                padding:"12px 14px",marginBottom:12,display:"flex",alignItems:"flex-start",gap:10}}>
                <span style={{fontSize:20,lineHeight:1,flexShrink:0}}>🎓</span>
                <span style={{fontSize:12,color:"#F9B233",lineHeight:1.6,fontWeight:500}}>{job.tuitionNote}</span>
              </div>
            )}

            <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:14}}>
              {job.location&&(
                <div style={{background:"#131c2e",borderRadius:20,padding:"6px 12px",fontSize:12,color:"#94a3b8",
                  border:"1px solid rgba(255,255,255,0.07)",display:"flex",alignItems:"center",gap:5}}>
                  <span>📍</span>{job.location}
                </div>
              )}
              {job.deadlineType==="date"&&fmtDate(job.closeDate)&&(
                <div style={{background:"#131c2e",borderRadius:20,padding:"6px 12px",fontSize:12,
                  color:days!=null&&days<=7?"#F9B233":"#94a3b8",border:`1px solid ${days!=null&&days<=7?"rgba(249,178,51,0.25)":"rgba(255,255,255,0.07)"}`,
                  display:"flex",alignItems:"center",gap:5}}>
                  <span>⏰</span>Closes {fmtDate(job.closeDate)}
                </div>
              )}
              {job.deadlineType&&job.deadlineType!=="date"&&DEADLINE_LABEL[job.deadlineType]&&(()=>{
                const d=DEADLINE_LABEL[job.deadlineType]; return (
                <div style={{background:"#131c2e",borderRadius:20,padding:"6px 12px",fontSize:12,color:d.color,
                  border:"1px solid rgba(255,255,255,0.07)",display:"flex",alignItems:"center",gap:5}}>
                  <span>{d.icon}</span>{d.text}
                </div>
              );})()}
              {LINK_WARN[job.linkType]&&(
                <div style={{background:"#131c2e",borderRadius:20,padding:"6px 12px",fontSize:12,
                  color:LINK_WARN[job.linkType].color,border:"1px solid rgba(249,178,51,0.25)",
                  display:"flex",alignItems:"center",gap:5}}>
                  <span>🔗</span>{LINK_WARN[job.linkType].text}
                </div>
              )}
              {fmtDate(job.appliedDate)&&(
                <div style={{background:"#131c2e",borderRadius:20,padding:"6px 12px",fontSize:12,color:"#36C9A7",
                  border:"1px solid rgba(54,201,167,0.2)",display:"flex",alignItems:"center",gap:5}}>
                  <span>✉️</span>Applied {fmtDate(job.appliedDate)}
                </div>
              )}
            </div>

            {job.url&&(
              <a href={job.url} target="_blank" rel="noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",
                gap:6,background:"#131c2e",border:"1px solid rgba(75,158,255,0.2)",color:"#4B9EFF",borderRadius:12,
                padding:"12px",fontSize:13,fontWeight:600,textDecoration:"none",marginBottom:14}}>
                View Job Posting <span style={{fontSize:16}}>→</span>
              </a>
            )}

            {job.requirements&&(
              <div style={{background:"#0a1020",borderRadius:12,padding:"14px",border:"1px solid rgba(255,255,255,0.05)"}}>
                <div style={{fontSize:10,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:700,marginBottom:8}}>Requirements</div>
                <p style={{margin:0,fontSize:12,color:"#94a3b8",lineHeight:1.8,whiteSpace:"pre-wrap"}}>{job.requirements}</p>
              </div>
            )}
          </div>}

          {tab==="outreach"&&<div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,marginBottom:12}}>
              <div>
                <div style={{fontSize:11,color:"#e2e8f0",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:800}}>Outreach Contacts</div>
                <p style={{fontSize:12,color:"#64748b",lineHeight:1.5,margin:"5px 0 0"}}>Use Edit to add or update contact details for this application.</p>
              </div>
              <span style={{fontSize:20}}>🤝</span>
            </div>
            <div style={{display:"grid",gap:10}}>
              <ContactCard role="Recruiting / Talent Acquisition" name={contacts.recruiterName} title={contacts.recruiterTitle} email={contacts.recruiterEmail} linkedin={contacts.recruiterLinkedIn} note={contacts.recruiterNote}/>
              <ContactCard role="Direct report / role contact" name={contacts.hiringManagerName} title={contacts.hiringManagerTitle} email={contacts.hiringManagerEmail} linkedin={contacts.hiringManagerLinkedIn} note={contacts.hiringManagerNote}/>
            </div>
          </div>}

          {tab==="scores"&&<div>
            {job.scores
              ? DIMS.map(({key,label,icon})=><DimBar key={key} label={label} icon={icon} val={job.scores[key]} rationale={job.scoreRationale?.[key]}/>)
              : <p style={{color:"#64748b",fontSize:13,textAlign:"center",marginTop:30}}>No scores yet.</p>}
          </div>}

          {tab==="notes"&&<div>
            {job.notes
              ? <div style={{background:"#0a1020",borderRadius:12,padding:"14px",border:"1px solid rgba(255,255,255,0.05)"}}>
                  <p style={{margin:0,fontSize:13,color:"#94a3b8",lineHeight:1.9,whiteSpace:"pre-wrap"}}>{job.notes}</p>
                </div>
              : <p style={{color:"#64748b",fontSize:13,textAlign:"center",marginTop:30}}>No notes. Tap Edit to add some.</p>}
          </div>}
        </div>
      </div>
    </div>
  );
};

// ── EDIT MODAL ───────────────────────────────────────────────────────────────
const FOLLOW_UP = {
  none: {label:"Not marked", icon:"○", color:"#94a3b8", bg:"rgba(148,163,184,0.08)"},
  needed: {label:"Need to reach out", icon:"↗", color:"#F9B233", bg:"rgba(249,178,51,0.10)"},
  sent: {label:"Reached out", icon:"✓", color:"#36C9A7", bg:"rgba(54,201,167,0.10)"},
};

const applicationUrgency = appliedDate => {
  const age = daysSince(appliedDate);
  if(age==null) return {label:"Set follow-up", icon:"○", color:"#94a3b8", bg:"rgba(148,163,184,0.08)", age};
  if(age<=3) return {label:`Follow-up later · ${age}d`, icon:"○", color:"#7DD3FC", bg:"rgba(125,211,252,0.10)", age};
  if(age<=7) return {label:`Follow-up soon · ${age}d`, icon:"◷", color:"#F9B233", bg:"rgba(249,178,51,0.10)", age};
  if(age<=14) return {label:`Follow-up due · ${age}d`, icon:"↗", color:"#FB923C", bg:"rgba(251,146,60,0.11)", age};
  return {label:`Follow-up overdue · ${age}d`, icon:"!", color:"#FF7B72", bg:"rgba(255,123,114,0.11)", age};
};

const EditModal = ({job, onClose, onSave, onDelete}) => {
  const [form, setForm] = useState(()=>({...job,...outreachContactsFor(job)}));
  const isNew = !job.id;
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const inp = {background:"#0a1020",border:"1px solid rgba(255,255,255,0.1)",borderRadius:10,color:"#e2e8f0",
    padding:"11px 14px",fontSize:13,width:"100%",boxSizing:"border-box",fontFamily:"inherit",outline:"none"};
  const lbl = {fontSize:11,color:"#94a3b8",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:6,display:"block",fontWeight:700};

  return (
    <div style={{position:"fixed",inset:0,zIndex:200,display:"flex",alignItems:"flex-end"}}
      onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div style={{position:"absolute",inset:0,background:"rgba(5,8,18,0.85)",backdropFilter:"blur(8px)"}} onClick={onClose}/>
      <div style={{position:"relative",background:"#0d1525",borderRadius:"24px 24px 0 0",width:"100%",maxHeight:"92vh",
        overflowY:"auto",WebkitOverflowScrolling:"touch",boxShadow:"0 -32px 80px rgba(0,0,0,0.9)",
        border:"1px solid rgba(255,255,255,0.06)",borderBottom:"none"}}>
        <div style={{display:"flex",justifyContent:"center",padding:"12px 0 0"}}>
          <div style={{width:36,height:4,background:"rgba(255,255,255,0.15)",borderRadius:2}}/>
        </div>
        <div style={{padding:"12px 20px 0",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
          <h2 style={{margin:0,fontSize:18,color:"#f1f5f9",fontFamily:"'Fraunces',serif",fontWeight:700}}>{isNew?"New Position":"Edit Position"}</h2>
          <button onClick={onClose} style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",
            color:"#94a3b8",fontSize:18,cursor:"pointer",lineHeight:1,padding:"6px 10px",borderRadius:8}}>✕</button>
        </div>
        <div style={{padding:"0 20px 48px",display:"flex",flexDirection:"column",gap:14}}>
          <div><label style={lbl}>Job Title *</label><input style={inp} value={form.title} onChange={e=>set("title",e.target.value)}/></div>
          <div><label style={lbl}>Organization *</label><input style={inp} value={form.org} onChange={e=>set("org",e.target.value)}/></div>
          <div>
            <label style={lbl}>Status</label>
            <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
              {STATUSES.map(s=>{
                const sc=STATUS_CONFIG[s];
                return <button key={s} onClick={()=>set("status",s)} style={{
                  background:form.status===s?sc.bg:"rgba(255,255,255,0.04)",
                  border:`1px solid ${form.status===s?sc.border:"rgba(255,255,255,0.08)"}`,
                  color:form.status===s?sc.color:"#64748b",borderRadius:20,padding:"7px 13px",
                  cursor:"pointer",fontSize:12,fontWeight:form.status===s?700:500,
                  display:"flex",alignItems:"center",gap:4}}>
                  <span>{sc.emoji}</span>{s}
                </button>;
              })}
            </div>
          </div>
          {form.status==="Applied"&&<div>
            <label style={lbl}>Follow-up</label>
            <div role="group" aria-label="Follow-up status" style={{display:"flex",flexWrap:"wrap",gap:8}}>
              {Object.entries(FOLLOW_UP).map(([value,option])=><button key={value} type="button"
                aria-pressed={(form.followUpStatus||"none")===value}
                onClick={()=>set("followUpStatus",value)} style={{
                  minHeight:44,padding:"10px 13px",borderRadius:20,fontFamily:"inherit",fontSize:12,
                  cursor:"pointer",fontWeight:600,color:option.color,
                  background:(form.followUpStatus||"none")===value?option.bg:"transparent",
                  border:`1px solid ${(form.followUpStatus||"none")===value?option.color:"rgba(255,255,255,0.10)"}`}}>
                {option.icon} {option.label}
              </button>)}
            </div>
            <p style={{fontSize:12,color:"#94a3b8",margin:"8px 0 0"}}>Keep track of your next conversation. Save Changes to update the badge.</p>
          </div>}
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <label style={{...lbl,marginBottom:0}}>Outreach Contacts</label>
              <span style={{fontSize:11,color:"#475569"}}>Optional</span>
            </div>
            <div style={{display:"grid",gap:10}}>
              <div style={{background:"#0a1020",border:"1px solid rgba(255,255,255,0.07)",borderRadius:12,padding:12}}>
                <div style={{fontSize:11,color:"#4B9EFF",fontWeight:800,marginBottom:9}}>Recruiting / Talent Acquisition</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
                  <input aria-label="Recruiter name" placeholder="Name" style={inp} value={form.recruiterName||""} onChange={e=>set("recruiterName",e.target.value)}/>
                  <input aria-label="Recruiter title" placeholder="Current title" style={inp} value={form.recruiterTitle||""} onChange={e=>set("recruiterTitle",e.target.value)}/>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
                  <input aria-label="Recruiter email" placeholder="Email" type="email" style={inp} value={form.recruiterEmail||""} onChange={e=>set("recruiterEmail",e.target.value)}/>
                  <input aria-label="Recruiter LinkedIn" placeholder="LinkedIn profile URL" type="url" style={inp} value={form.recruiterLinkedIn||""} onChange={e=>set("recruiterLinkedIn",e.target.value)}/>
                </div>
                <input aria-label="Recruiter verification note" placeholder="Why this is the right recruiting contact" style={inp} value={form.recruiterNote||""} onChange={e=>set("recruiterNote",e.target.value)}/>
              </div>
              <div style={{background:"#0a1020",border:"1px solid rgba(255,255,255,0.07)",borderRadius:12,padding:12}}>
                <div style={{fontSize:11,color:"#4B9EFF",fontWeight:800,marginBottom:9}}>Direct report / role contact</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
                  <input aria-label="Hiring manager name" placeholder="Name" style={inp} value={form.hiringManagerName||""} onChange={e=>set("hiringManagerName",e.target.value)}/>
                  <input aria-label="Hiring manager title" placeholder="Title named in posting" style={inp} value={form.hiringManagerTitle||""} onChange={e=>set("hiringManagerTitle",e.target.value)}/>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
                  <input aria-label="Hiring manager email" placeholder="Email" type="email" style={inp} value={form.hiringManagerEmail||""} onChange={e=>set("hiringManagerEmail",e.target.value)}/>
                  <input aria-label="Hiring manager LinkedIn" placeholder="LinkedIn profile URL" type="url" style={inp} value={form.hiringManagerLinkedIn||""} onChange={e=>set("hiringManagerLinkedIn",e.target.value)}/>
                </div>
                <input aria-label="Hiring manager verification note" placeholder="How the posting identifies this contact" style={inp} value={form.hiringManagerNote||""} onChange={e=>set("hiringManagerNote",e.target.value)}/>
              </div>
            </div>
          </div>
          <div><label style={lbl}>Location</label><input style={inp} value={form.location} onChange={e=>set("location",e.target.value)}/></div>
          <div><label style={lbl}>Salary</label><input style={inp} value={form.salary} onChange={e=>set("salary",e.target.value)}/></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div><label style={lbl}>Date Posted</label><input style={inp} type="date" value={form.postedDate} onChange={e=>set("postedDate",e.target.value)}/></div>
            <div><label style={lbl}>Date Applied</label><input style={inp} type="date" value={form.appliedDate} onChange={e=>set("appliedDate",e.target.value)}/></div>
          </div>
          <div><label style={lbl}>Deadline Type</label>
            <select style={inp} value={form.deadlineType||"not_published"}
              onChange={e=>{ const v=e.target.value; set("deadlineType",v); if(v!=="date") set("closeDate",""); }}>
              {DEADLINE_TYPES.map(t=><option key={t} value={t}>{t==="date"?"Employer date":DEADLINE_LABEL[t].text}</option>)}
            </select></div>
          {form.deadlineType==="date"&&(
            <div><label style={lbl}>Closing Date</label><input style={inp} type="date" value={form.closeDate||""} onChange={e=>set("closeDate",e.target.value)}/></div>
          )}
          <div><label style={lbl}>Job URL</label><input style={inp} value={form.url} onChange={e=>set("url",e.target.value)}/></div>
          <div><label style={lbl}>Requirements / JD</label><textarea style={{...inp,minHeight:80,resize:"vertical"}} value={form.requirements} onChange={e=>set("requirements",e.target.value)}/></div>
          <div><label style={lbl}>Tuition Note</label><input style={inp} value={form.tuitionNote||""} onChange={e=>set("tuitionNote",e.target.value)}/></div>
          <div><label style={lbl}>Notes</label><textarea style={{...inp,minHeight:80,resize:"vertical"}} value={form.notes} onChange={e=>set("notes",e.target.value)}/></div>
          {form.scores&&<>
            <div style={{fontSize:11,color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.06em",fontWeight:700,paddingTop:4}}>Score Overrides</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {DIMS.map(({key,label,icon})=>(
                <div key={key}><label style={lbl}>{icon} {label}</label>
                <input type="number" min={1} max={10} style={inp} value={form.scores[key]??""} onChange={e=>setForm(f=>({...f,scores:{...f.scores,[key]:e.target.value===""?null:+e.target.value}}))}/></div>
              ))}
            </div>
          </>}
          <button onClick={()=>onSave(form)} disabled={!form.title||!form.org} style={{
            background:form.title&&form.org?"linear-gradient(135deg,#1a4a8a,#2a6aaa)":"rgba(255,255,255,0.04)",
            border:`1px solid ${form.title&&form.org?"rgba(75,158,255,0.4)":"rgba(255,255,255,0.08)"}`,
            color:form.title&&form.org?"#93c5fd":"#374151",borderRadius:12,padding:"15px",
            cursor:form.title&&form.org?"pointer":"default",fontSize:14,fontWeight:700,width:"100%",marginTop:4}}>
            {isNew?"Add Position":"Save Changes"}
          </button>
          {!isNew&&<button onClick={()=>{ if(window.confirm("Delete this job?")) onDelete(form.id); }} style={{
            background:"rgba(255,123,114,0.07)",border:"1px solid rgba(255,123,114,0.2)",color:"#FF7B72",
            borderRadius:12,padding:"13px",cursor:"pointer",fontSize:13,fontWeight:600,width:"100%"}}>
            Delete Position
          </button>}
        </div>
      </div>
    </div>
  );
};

// ── CARD ─────────────────────────────────────────────────────────────────────
const Card = ({job, onTap, onFollowUp}) => {
  const ov = overall(job.scores);
  const sc = STATUS_CONFIG[job.status];
  const days = daysUntil(job.closeDate);
  const urgent   = days!=null&&days<=7 &&days>=0&&(job.status==="Saved"||job.status==="Applied");
  const critical = days!=null&&days<=3 &&days>=0&&(job.status==="Saved"||job.status==="Applied");

  return (
    <div onClick={onTap} style={{
      background:"#0d1525",borderRadius:16,padding:"0",
      border:`1px solid ${critical?"rgba(255,123,114,0.4)":urgent?"rgba(249,178,51,0.3)":sc.border}`,
      cursor:"pointer",WebkitTapHighlightColor:"transparent",overflow:"hidden",
      boxShadow:critical?"0 0 20px rgba(255,123,114,0.1)":urgent?"0 0 20px rgba(249,178,51,0.08)":"none",
      transition:"transform 0.15s,box-shadow 0.15s"}}
      onTouchStart={e=>{ e.currentTarget.style.transform="scale(0.98)"; e.currentTarget.style.opacity="0.9"; }}
      onTouchEnd={e=>{ e.currentTarget.style.transform="scale(1)"; e.currentTarget.style.opacity="1"; }}>

      <div style={{height:3,background:sc.color,opacity:0.7}}/>

      <div style={{padding:"14px 16px"}}>
        <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:8,flexWrap:"wrap"}}>
          <span style={{fontSize:11,color:sc.color,fontWeight:700,letterSpacing:"0.05em",
            background:sc.bg,border:`1px solid ${sc.border}`,borderRadius:20,padding:"2px 9px",
            display:"flex",alignItems:"center",gap:4}}>
            <span style={{fontSize:10}}>{sc.emoji}</span>{job.status.toUpperCase()}
          </span>
          {job.status==="Applied"&&(()=>{
            const automatic=applicationUrgency(job.appliedDate);
            const followUp=job.followUpStatus&&job.followUpStatus!=="none"?FOLLOW_UP[job.followUpStatus]:automatic;
            return <button type="button" onClick={e=>{e.stopPropagation();onFollowUp();}}
              aria-label={`Edit follow-up for ${job.title}: ${followUp.label}`}
              title={automatic.age==null?"Set a follow-up status":`${automatic.age} day${automatic.age===1?"":"s"} since applying`}
              style={{fontFamily:"inherit",fontSize:10,fontWeight:700,color:followUp.color,
                background:followUp.bg,border:`1px solid ${followUp.color}55`,borderRadius:20,
                minHeight:24,padding:"2px 9px",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:4,
                letterSpacing:"0.02em",lineHeight:1.2,whiteSpace:"nowrap"}}>
              <span aria-hidden="true" style={{fontSize:10}}>{followUp.icon}</span>{followUp.label}
            </button>;
          })()}
          {urgent&&(
            <span style={{fontSize:10,fontWeight:700,
              color:critical?"#FF7B72":"#F9B233",
              background:critical?"rgba(255,123,114,0.12)":"rgba(249,178,51,0.12)",
              border:`1px solid ${critical?"rgba(255,123,114,0.3)":"rgba(249,178,51,0.3)"}`,
              borderRadius:20,padding:"2px 9px",animation:critical?"pulse 1.5s infinite":"none"}}>
              {days===0?"TODAY":days===1?"1 DAY":`${days} DAYS`}
            </span>
          )}
          {job.tuitionNote&&<span style={{fontSize:11,background:"rgba(249,178,51,0.1)",borderRadius:20,padding:"2px 8px",border:"1px solid rgba(249,178,51,0.2)"}}>🎓</span>}
        </div>

        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,marginBottom:10}}>
          <div style={{flex:1,minWidth:0}}>
            <h3 style={{margin:"0 0 3px",fontSize:16,fontWeight:700,color:"#e2e8f0",lineHeight:1.3,fontFamily:"'Fraunces',serif",
              overflow:"hidden",textOverflow:"ellipsis",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{job.title}</h3>
            <p style={{margin:0,fontSize:12,color:"#64748b",fontWeight:500}}>{job.org}</p>
          </div>
          {ov!=null&&<Arc pct={ov} size={50}/>}
        </div>

        <div style={{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",paddingTop:8,borderTop:"1px solid rgba(255,255,255,0.05)"}}>
          {job.salary&&(
            <span style={{fontSize:13,fontWeight:700,color:salaryColor(job.salary),fontFamily:"'DM Mono',monospace"}}>{job.salary}</span>
          )}
          {job.deadlineType==="date"&&job.closeDate&&(job.status==="Saved"||job.status==="Applied")&&(
            <span style={{fontSize:11,color:urgent?critical?"#FF7B72":"#F9B233":"#64748b",background:"rgba(255,255,255,0.04)",
              borderRadius:8,padding:"3px 8px",fontWeight:500}}>⏰ {fmtDate(job.closeDate)}</span>
          )}
          {job.deadlineType&&job.deadlineType!=="date"&&DEADLINE_LABEL[job.deadlineType]&&(job.status==="Saved"||job.status==="Applied")&&(
            <span style={{fontSize:11,color:DEADLINE_LABEL[job.deadlineType].color,background:"rgba(255,255,255,0.04)",
              borderRadius:8,padding:"3px 8px",fontWeight:500}}>
              {DEADLINE_LABEL[job.deadlineType].icon} {DEADLINE_LABEL[job.deadlineType].text}
            </span>
          )}
          {LINK_WARN[job.linkType]&&(job.status==="Saved"||job.status==="Applied")&&(
            <span style={{fontSize:11,color:LINK_WARN[job.linkType].color,background:"rgba(249,178,51,0.08)",
              border:"1px solid rgba(249,178,51,0.25)",borderRadius:8,padding:"3px 8px",fontWeight:500}}>🔗</span>
          )}
          {(()=>{ const c=COMMUTE[job.id]; if(!c) return null; const cs=COMMUTE_STYLE[c.tier]; return (
            <span style={{fontSize:11,fontWeight:600,color:cs.color,background:cs.bg,
              border:`1px solid ${cs.border}`,borderRadius:8,padding:"3px 8px",
              display:"flex",alignItems:"center",gap:3}}>
              <span style={{fontSize:9}}>●</span>{c.label}
            </span>
          ); })()}
          {fmtDate(job.appliedDate)&&(
            <span style={{fontSize:11,color:"#36C9A7",background:"rgba(54,201,167,0.08)",borderRadius:8,padding:"3px 8px",
              marginLeft:"auto",fontWeight:500,border:"1px solid rgba(54,201,167,0.15)"}}>✉ {fmtDate(job.appliedDate)}</span>
          )}
        </div>
      </div>
    </div>
  );
};

// ── APP ───────────────────────────────────────────────────────────────────────
// A deadline remains open throughout its date in New York. Only unsubmitted,
// saved jobs with an actual employer closing date can expire automatically.
function trackerToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone:"America/New_York", year:"numeric", month:"2-digit", day:"2-digit",
  }).formatToParts(now);
  const value = type => parts.find(part => part.type === type).value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

function expireSavedJobs(jobs, today) {
  return jobs.map(job => {
    const deadline = job.closeDate;
    if(job.status !== "Saved" || job.appliedDate || job.deadlineType !== "date" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(deadline || "")) return job;
    const parsed = new Date(`${deadline}T00:00:00Z`);
    if(!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0,10) !== deadline ||
      deadline >= today) return job;
    return {...job,status:"Expired"};
  });
}

export default function App() {
  const [storedJobs, setJobs]     = useState([]);
  const [today, setToday]         = useState(trackerToday);
  const jobs = expireSavedJobs(storedJobs, today);
  const [loading, setLoading]     = useState(true);
  const [sheet, setSheet]         = useState(null);
  const [editModal, setEditModal] = useState(null);
  const [resumeModal, setResumeModal] = useState(null);
  const [filter, setFilter]       = useState("All");
  const [search, setSearch]       = useState("");
  const [sortKey, setSortKey]     = useState("closeDate");
  const [sortDir, setSortDir]     = useState("asc");
  const [session, setSession]     = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [syncState, setSyncState] = useState("loading");
  const jobsRef = useRef([]);
  const syncingRef = useRef(false);
  const lastSyncRef = useRef(0);
  const userId = session?.user?.id || null;
  jobsRef.current = storedJobs;

  useEffect(()=>{
    if(loading) return;
    const expired = expireSavedJobs(storedJobs,today);
    if(!expired.some((job,index)=>job !== storedJobs[index])) return;
    setJobs(expired);
    // Date-based housekeeping stays on this device; every device derives it.
    cacheJobs(expired);
  },[storedJobs,today,loading]);

  useEffect(()=>{
    const refreshDate = () => setToday(trackerToday());
    const timer = window.setInterval(refreshDate,60000);
    window.addEventListener("focus",refreshDate);
    document.addEventListener("visibilitychange",refreshDate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus",refreshDate);
      document.removeEventListener("visibilitychange",refreshDate);
    };
  },[]);

  useEffect(()=>{
    supabase.auth.getSession().then(({data})=>{ setSession(data.session); setAuthReady(true); });
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,next)=>{ setSession(next); setAuthReady(true); });
    return () => subscription.unsubscribe();
  },[]);

  useEffect(()=>{
    (async()=>{
      let stored=[];
      try {
        try{ const r=localStorage.getItem(STORAGE_KEY); if(r) stored=JSON.parse(r); }catch{}
        const remote=await loadRemoteSync();
        let localUpdatedAt="";
        try{ localUpdatedAt=localStorage.getItem(LOCAL_UPDATED_KEY)||""; }catch{}
        const remoteTime=remote.updatedAt ? Date.parse(remote.updatedAt) : 0;
        const localTime=localUpdatedAt ? Date.parse(localUpdatedAt) : 0;
        const remoteWins=remoteTime>localTime;
        const merged=mergeJobSources(CLAUDE_JOB_QUEUE,stored,remote,remoteWins);
        setJobs(merged);
        cacheJobs(merged);
        if(remoteWins && remote.updatedAt) localStorage.setItem(LOCAL_UPDATED_KEY,remote.updatedAt);
      } catch(e){
        console.error(e);
        const merged=mergeJobSources(CLAUDE_JOB_QUEUE,stored,emptySync());
        setJobs(merged);
        cacheJobs(merged);
      }
      setLoading(false);
    })();
  },[]);

  const syncCloud = async () => {
    if(!userId || syncingRef.current) return;
    syncingRef.current=true;
    lastSyncRef.current=Date.now();
    setSyncState(state=>state==="synced"?state:"loading");
    try{
      let remote=null;
      try{ remote=await loadRemoteSync(); }catch(e){ console.error(e); }
      const cloudJobs=await reconcileCloud(jobsRef.current,remote,userId);
      setJobs(cloudJobs);
      cacheJobs(cloudJobs);
      setSyncState("synced");
    }catch(error){
      console.error(error);
      setSyncState(navigator.onLine===false?"offline":"error");
    }finally{
      syncingRef.current=false;
    }
  };
  const syncCloudRef = useRef(syncCloud);
  syncCloudRef.current = syncCloud;

  useEffect(()=>{
    if(loading || !authReady) return;
    if(!userId){ setSyncState("signedout"); return; }
    syncCloudRef.current();
    const channel=supabase.channel(`jobs-${userId}`)
      .on("postgres_changes",{event:"*",schema:"public",table:"jobs",filter:`user_id=eq.${userId}`},payload=>{
        const row=payload.new;
        if(!row?.id || !row.data) return;
        setJobs(prev=>{
          const index=prev.findIndex(job=>String(job.id)===row.id);
          let next;
          if(row.deleted) next=index<0?prev:prev.filter((_,i)=>i!==index);
          else if(index<0) next=[row.data,...prev];
          else next=prev.map((job,i)=>i===index?row.data:job);
          cacheJobs(next);
          return next;
        });
      })
      .subscribe();
    const onVisible=()=>{
      if(document.visibilityState==="visible" && Date.now()-lastSyncRef.current>15000) syncCloudRef.current();
    };
    document.addEventListener("visibilitychange",onVisible);
    window.addEventListener("online",onVisible);
    return () => {
      supabase.removeChannel(channel);
      document.removeEventListener("visibilitychange",onVisible);
      window.removeEventListener("online",onVisible);
    };
  },[loading,authReady,userId]);

  // changes: [{id, job, deleted}]
  const persist = async (nextJobs,changes) => {
    cacheJobs(nextJobs);
    try{ localStorage.setItem(LOCAL_UPDATED_KEY,new Date().toISOString()); }catch{}
    const markPending=()=>{
      const pending=readPending();
      for(const change of changes) pending[String(change.id)]=change.deleted?"delete":"save";
      writePending(pending);
    };
    if(!userId){ markPending(); setSyncState("signedout"); return; }
    setSyncState("saving");
    const rows=changes.filter(change=>change.job).map(change=>({
      user_id:userId,id:String(change.id),data:change.job,deleted:!!change.deleted,
    }));
    const {error}=await supabase.from("jobs").upsert(rows,{onConflict:"user_id,id"});
    if(error){ console.error(error); markPending(); setSyncState(navigator.onLine===false?"offline":"error"); }
    else setSyncState("synced");
  };

  const syncButton = async () => {
    if(!userId){ setSignInOpen(true); return; }
    if(syncState!=="synced"){ await syncCloud(); return; }
    if(window.confirm(`Synced as ${session.user.email}.\n\nSign out on this device?`)){
      await supabase.auth.signOut();
    }
  };

  const handleSave = async form => {
    let u, saved;
    if(!form.id){ saved={...form,id:Date.now()}; u=[saved,...jobs]; }
    else{ saved=form; u=jobs.map(j=>j.id===form.id?form:j); if(sheet?.id===form.id) setSheet(form); }
    setJobs(u); setEditModal(null); await persist(u,[{id:saved.id,job:saved}]);
  };

  const handleDelete = async id => {
    const job=jobs.find(j=>j.id===id);
    const u=jobs.filter(j=>j.id!==id);
    setJobs(u); setEditModal(null); setSheet(null);
    await persist(u,[{id,job,deleted:true}]);
  };

  const handleSort = key => {
    if(sortKey===key) setSortDir(d=>d==="asc"?"desc":"asc");
    else{ setSortKey(key); setSortDir("asc"); }
  };

  const sortJobs = list => [...list].sort((a,b)=>{
    let av, bv;
    if(sortKey==="score")       { av=overall(a.scores)??-1;                                  bv=overall(b.scores)??-1; }
    else if(sortKey==="salary") { av=salaryNum(a.salary)??-1;                                bv=salaryNum(b.salary)??-1; }
    else if(sortKey==="status") { av=STATUS_ORDER[a.status]??99;                             bv=STATUS_ORDER[b.status]??99; }
    else if(sortKey==="followUp") { av=followUpSort(a);                                      bv=followUpSort(b); }
    // Only a verified employer date sorts as a deadline; every other state sorts last.
    else if(sortKey==="closeDate")   { av=dueSort(a);                                            bv=dueSort(b); }
    else if(sortKey==="appliedDate") { av=a.appliedDate?new Date(a.appliedDate).getTime():Infinity; bv=b.appliedDate?new Date(b.appliedDate).getTime():Infinity; }
    else { av=0; bv=0; }
    return sortDir==="asc" ? av-bv : bv-av;
  });

  const counts      = STATUSES.reduce((a,s)=>({...a,[s]:jobs.filter(j=>j.status===s).length}),{});
  const activeCount = jobs.filter(j=>["Saved","Applied","Interviewing"].includes(j.status)).length;

  const filtered = sortJobs(jobs.filter(j=>{
    const ms = filter==="All" || j.status===filter;
    const q  = search.toLowerCase();
    return ms && (!q || [j.title,j.org,j.location].some(f=>(f||"").toLowerCase().includes(q)));
  }));

  const syncLabel={
    loading:"Syncing",
    synced:"Synced",
    saving:"Saving",
    signedout:"Sign in to sync",
    offline:"Offline",
    error:"Sync error",
  }[syncState]||"Sync";

  return (
    <div style={{minHeight:"100vh",background:"#070d1a",fontFamily:"'DM Sans','Helvetica Neue',sans-serif",color:"#e2e8f0",maxWidth:600,margin:"0 auto",paddingBottom:48}}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700;1,800&family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,800;1,9..144,600&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@500;600&display=swap" rel="stylesheet"/>
      <style>{`*{box-sizing:border-box;-webkit-font-smoothing:antialiased;} body{margin:0;background:#070d1a;} ::-webkit-scrollbar{display:none;} input[type=date]::-webkit-calendar-picker-indicator{filter:invert(0.5);} @keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.6;}}`}</style>

      {/* ── HEADER ── */}
      <div style={{padding:"28px 20px 16px",position:"sticky",top:0,background:"#070d1a",zIndex:40,
        borderBottom:"1px solid rgba(255,255,255,0.06)"}}>

        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div>
            <h1 style={{margin:0,fontSize:34,fontFamily:"'Playfair Display',serif",fontWeight:700,
              fontStyle:"italic",color:"#FF7B72",letterSpacing:"-0.5px",lineHeight:1,
              textShadow:"0 0 40px rgba(255,123,114,0.25)"}}>
              Job Tracker
            </h1>
            <p style={{margin:"4px 0 0",fontSize:11,color:"#475569",fontWeight:500,fontFamily:"'DM Mono',monospace"}}>
              {jobs.length} tracked · <span style={{color:"#4B9EFF"}}>{activeCount} active</span>
            </p>
          </div>
          <div style={{display:"flex",gap:7,alignItems:"center"}}>
            <button onClick={syncButton} title={userId?`Synced as ${session.user.email}`:"Sign in with email to sync across devices"} style={{
              background:syncState==="synced"?"rgba(54,201,167,0.10)":"rgba(255,255,255,0.05)",
              border:`1px solid ${syncState==="synced"?"rgba(54,201,167,0.28)":"rgba(255,255,255,0.10)"}`,
              color:syncState==="synced"?"#36C9A7":syncState==="error"?"#FF7B72":"#94a3b8",
              borderRadius:12,padding:"10px 12px",cursor:"pointer",fontSize:11,fontWeight:700,
              whiteSpace:"nowrap"}}>
              ☁ {syncLabel}
            </button>
            <button onClick={()=>setEditModal({...EMPTY})} style={{
              background:"linear-gradient(135deg,#1a4a8a,#2a6aaa)",
              border:"1px solid rgba(75,158,255,0.3)",color:"#93c5fd",borderRadius:12,
              padding:"10px 18px",cursor:"pointer",fontSize:13,fontWeight:700,
              display:"flex",alignItems:"center",gap:6,boxShadow:"0 4px 16px rgba(75,158,255,0.15)"}}>
              <span style={{fontSize:16,lineHeight:1}}>＋</span> Add
            </button>
          </div>
        </div>

        <div style={{display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none",WebkitOverflowScrolling:"touch",paddingBottom:2}}>
          {["All",...STATUSES].map(s=>{
            const sc  = STATUS_CONFIG[s];
            const cnt = s==="All" ? jobs.length : (counts[s]||0);
            const isActive = filter===s;
            return (
              <button key={s} onClick={()=>setFilter(s)} style={{
                background:isActive?(s==="All"?"rgba(75,158,255,0.12)":sc.bg):"rgba(255,255,255,0.04)",
                border:`1px solid ${isActive?(s==="All"?"rgba(75,158,255,0.35)":sc.border):"rgba(255,255,255,0.08)"}`,
                color:isActive?(s==="All"?"#4B9EFF":sc.color):"#94a3b8",
                borderRadius:20,padding:"7px 13px",cursor:"pointer",fontSize:12,
                fontWeight:isActive?700:500,whiteSpace:"nowrap",flexShrink:0,
                display:"flex",alignItems:"center",gap:5,transition:"all 0.15s"}}>
                {s!=="All"&&<span style={{fontSize:11}}>{sc.emoji}</span>}
                {s}{cnt>0&&<span style={{fontSize:11,opacity:isActive?0.8:0.5,fontFamily:"'DM Mono',monospace"}}>{cnt}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── SORT + SEARCH ── */}
      <div style={{padding:"12px 20px 4px"}}>
        <div style={{display:"flex",gap:5,overflowX:"auto",scrollbarWidth:"none",WebkitOverflowScrolling:"touch",marginBottom:10,alignItems:"center"}}>
          <span style={{fontSize:10,color:"#475569",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",flexShrink:0,fontFamily:"'DM Mono',monospace"}}>Sort</span>
          {SORT_OPTIONS.map(({key,label,icon})=>{
            const active = sortKey===key;
            return (
              <button key={key} onClick={()=>handleSort(key)} style={{
                background:active?"rgba(75,158,255,0.12)":"rgba(255,255,255,0.04)",
                border:`1px solid ${active?"rgba(75,158,255,0.3)":"rgba(255,255,255,0.08)"}`,
                color:active?"#4B9EFF":"#94a3b8",
                borderRadius:20,padding:"6px 12px",cursor:"pointer",fontSize:12,
                fontWeight:active?700:500,whiteSpace:"nowrap",flexShrink:0,
                display:"flex",alignItems:"center",gap:4,transition:"all 0.15s"}}>
                <span style={{fontSize:11}}>{icon}</span>{label}
                {active&&<span style={{fontSize:10,fontFamily:"'DM Mono',monospace"}}>{sortDir==="asc"?"↑":"↓"}</span>}
              </button>
            );
          })}
        </div>

        <div style={{position:"relative"}}>
          <span style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",color:"#475569",fontSize:14,pointerEvents:"none"}}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search positions, orgs, locations..."
            style={{background:"#0d1525",border:"1px solid rgba(255,255,255,0.08)",borderRadius:12,
              color:"#e2e8f0",padding:"11px 14px 11px 40px",fontSize:13,width:"100%",outline:"none",fontFamily:"inherit"}}/>
        </div>
      </div>

      {/* ── CARDS ── */}
      <div style={{padding:"8px 20px 0",display:"flex",flexDirection:"column",gap:10}}>
        {loading
          ? <div style={{textAlign:"center",padding:60,color:"#475569",fontFamily:"'DM Mono',monospace",fontSize:12}}>Loading...</div>
          : filtered.length===0
            ? <div style={{textAlign:"center",padding:70}}>
                <div style={{fontSize:36,marginBottom:12,opacity:0.2}}>🗂</div>
                <p style={{color:"#475569",fontSize:13,margin:0}}>{jobs.length===0?"Drop a job posting in chat — I'll add it here":"No matches found"}</p>
              </div>
            : filtered.map(job=><Card key={job.id} job={job} onTap={()=>setSheet(job)} onFollowUp={()=>setEditModal({...job,...outreachContactsFor(job)})}/>)
        }
      </div>

      {sheet     && <Sheet     job={sheet}     onEdit={j=>{ setSheet(null); setEditModal({...j,...outreachContactsFor(j)}); }} onClose={()=>setSheet(null)} onResume={j=>setResumeModal(j)}/>}
      {editModal && <EditModal job={editModal} onClose={()=>setEditModal(null)} onSave={handleSave} onDelete={handleDelete}/>}
      {signInOpen && <SignInModal onClose={()=>setSignInOpen(false)}/>}
      {resumeModal && <ResumeGenerator job={resumeModal} onClose={()=>setResumeModal(null)}/>}
    </div>
  );
}

