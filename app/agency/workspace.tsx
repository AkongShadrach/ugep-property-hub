"use client";

import { useMemo, useState } from "react";
import { signOutAction } from "./actions";

type Property = { ref: string; title: string; type: string; status: string; area: string; price: string; owner: string; phone: string };
const initial: Property[] = [
  { ref: "UPH-LAND-0001", title: "Residential land opportunity", type: "Land", status: "Pending review", area: "Ugep area", price: "₦2,800,000", owner: "Sample owner record", phone: "Private" },
  { ref: "UPH-HOME-0002", title: "Family home opportunity", type: "House", status: "Approved", area: "Ugep area", price: "₦18,000,000", owner: "Sample owner record", phone: "Private" },
  { ref: "UPH-RENT-0003", title: "Two-bedroom rental", type: "Rental", status: "Inspection requested", area: "Ugep area", price: "₦450,000 / year", owner: "Sample landlord record", phone: "Private" },
];

const tabs = ["Overview", "Properties", "Enquiries", "Inspections", "Borehole jobs"] as const;
type Tab = typeof tabs[number];

export default function AgencyWorkspacePage({ staffName, staffRole }: { staffName: string; staffRole: string }) {
  const [tab, setTab] = useState<Tab>("Overview");
  const [filter, setFilter] = useState("All");
  const [properties, setProperties] = useState(initial);
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => properties.filter(p => (filter === "All" || p.status === filter) && (p.title + p.ref + p.type).toLowerCase().includes(query.toLowerCase())), [properties, filter, query]);
  function update(ref: string, status: string) {
    setProperties(items => items.map(item => item.ref === ref ? { ...item, status } : item));
    setNotice(ref + " marked " + status.toLowerCase() + ". Demo change only; it is not saved to a database.");
  }

  return <main className="agencyShell">
    <aside className="agencySide">
      <a className="agencyBrand" href="/">UPH<span>●</span><small>AGENCY WORKSPACE</small></a>
      <div className="agencySideLabel">WORKSPACE</div>
      {tabs.map(item => <button key={item} className={tab === item ? "agencyNav active" : "agencyNav"} onClick={() => { setTab(item); setNotice(""); }}>{item}</button>)}
      <div className="agencySideFoot"><span className="agencyAvatar">{staffName.slice(0,1).toUpperCase()}</span><div><b>{staffName}</b><small>{staffRole.replaceAll("_"," ")}</small></div></div>
    </aside>
    <section className="agencyMain">
      <header className="agencyTop"><div><span className="agencyEyebrow">UGEP PROPERTY HUB / OPERATIONS</span><h1>{tab}</h1></div><div className="agencyHeaderActions"><a href="/" className="agencyBack">View public website ↗</a><form action={signOutAction}><button className="agencySignOut" type="submit">Sign out</button></form></div></header>
      <div className="agencyNotice"><b>Prototype workspace only.</b> This page has no authentication or database connection. All records below are fictional examples. Do not enter real owner, customer or payment information here.</div>
      {notice && <div className="agencyToast">{notice}</div>}
      {tab === "Overview" && <>
        <div className="agencyStats">
          <article><span>Property records</span><b>03</b><small>Illustrative records</small></article>
          <article><span>New enquiries</span><b>08</b><small>Illustrative count</small></article>
          <article><span>Inspections</span><b>04</b><small>Illustrative schedule</small></article>
          <article><span>Borehole requests</span><b>02</b><small>Illustrative requests</small></article>
        </div>
        <div className="agencyPanel"><div className="agencyPanelHead"><div><span className="agencyEyebrow">WORKFLOW</span><h2>Property approval pipeline</h2></div><button onClick={() => setTab("Properties")}>Manage properties →</button></div>
          <div className="agencyPipeline"><div><b>01</b><strong>Submitted</strong><small>Owner details received privately</small></div><div><b>02</b><strong>Verification</strong><small>Documents and site review</small></div><div><b>03</b><strong>Approved</strong><small>Agency mandate confirmed</small></div><div><b>04</b><strong>Published</strong><small>Public-safe listing only</small></div></div>
        </div>
        <div className="agencyPanel"><span className="agencyEyebrow">OPERATING RULE</span><h2>Agency-managed inspections</h2><p>Every viewing is requested through the agency, assigned to an authorised representative and recorded with an outcome. Exact addresses and owner contact details remain restricted to authorised staff.</p><button className="agencyPrimary" onClick={() => setTab("Inspections")}>Open inspection schedule</button></div>
      </>}
      {tab === "Properties" && <div className="agencyPanel">
        <div className="agencyPanelHead"><div><span className="agencyEyebrow">PRIVATE INVENTORY</span><h2>Property submissions and approvals</h2></div><span className="agencyPill">Internal records</span></div>
        <div className="agencyTools"><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search title, reference or type"/><select value={filter} onChange={e => setFilter(e.target.value)}><option>All</option><option>Pending review</option><option>Approved</option><option>Inspection requested</option><option>Rejected</option></select></div>
        <div className="agencyTableWrap"><table className="agencyTable"><thead><tr><th>Reference / property</th><th>Type</th><th>Public area</th><th>Asking price</th><th>Status</th><th>Action</th></tr></thead><tbody>{filtered.map(p => <tr key={p.ref}><td><b>{p.ref}</b><span>{p.title}</span><small>{p.owner} · Contact: {p.phone}</small></td><td>{p.type}</td><td>{p.area}</td><td>{p.price}</td><td><span className="agencyPill">{p.status}</span></td><td><select aria-label={"Update status for "+p.ref} value={p.status} onChange={e => update(p.ref,e.target.value)}><option>Pending review</option><option>Approved</option><option>Inspection requested</option><option>Rejected</option></select></td></tr>)}</tbody></table></div>
        <p className="agencyHint">Approval should only follow identity checks, document review, physical inspection and a signed agency mandate. This demo does not perform those checks.</p>
      </div>}
      {tab === "Enquiries" && <div className="agencyPanel"><span className="agencyEyebrow">CUSTOMER RELATIONSHIP MANAGEMENT</span><h2>Enquiry handling</h2><p>Production workflow will capture each enquiry, link it to a property reference, assign an agency representative and track follow-up without exposing owner contact details.</p><div className="agencyEmpty">No live enquiries connected. Database integration is the next implementation stage.</div></div>}
      {tab === "Inspections" && <div className="agencyPanel"><span className="agencyEyebrow">FIELD OPERATIONS</span><h2>Inspection coordination</h2><p>All inspections must be confirmed with the owner and assigned to an agency representative. The customer should not receive the owner's direct contact or exact location before the agency coordinates the viewing.</p><div className="agencyEmpty">No live inspection schedule connected.</div></div>}
      {tab === "Borehole jobs" && <div className="agencyPanel"><span className="agencyEyebrow">BOREHOLE SERVICES</span><h2>Service requests and job tracking</h2><p>Track site assessment, customer quotation, equipment hire, contractor assignment, drilling progress, completion and customer sign-off.</p><div className="agencyEmpty">No live borehole jobs connected.</div></div>}
    </section>
  </main>;
}
