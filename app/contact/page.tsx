import ContactForm from "@/components/ContactForm";
export const metadata = { title: "Contact Us | ShoeMate Orthotic Clinic" };

export default function ContactPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="section-label">Get In Touch</p>
          <h1 className="section-title section-title-white" style={{ marginBottom:"0.75rem" }}>Contact Us</h1>
          <div className="red-bar-center" />
          <p className="section-subtitle" style={{ maxWidth:"560px", margin:"0 auto", color:"rgba(255,255,255,0.75)" }}>Call Lance directly or send a message. Free foot and back assessment — no obligations, no time limits.</p>
        </div>
      </div>

      <section className="section" style={{ backgroundColor:"#F5F7FC" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems:"start", gap:"2.5rem" }}>
            <div>
              <h2 className="section-title" style={{ fontSize:"clamp(1.4rem,3vw,1.9rem)" }}>Let&apos;s Talk</h2>
              <div className="red-bar" />
              <p style={{ color:"#4B5563", lineHeight:1.8, marginBottom:"1.75rem", fontSize:"0.95rem" }}>The best way to get started is to call Lance directly. He&apos;ll answer your questions, discuss your needs, and schedule your free assessment.</p>

              <div style={{ display:"flex", flexDirection:"column", gap:"1rem", marginBottom:"2rem" }}>
                <a href="tel:+14032592474" style={{ display:"flex", gap:"1rem", alignItems:"center", textDecoration:"none", padding:"1rem 1.1rem", background:"#fff", borderRadius:"10px", border:"1px solid #DDE3F0" }}>
                  <div style={{ width:"46px", height:"46px", borderRadius:"50%", backgroundColor:"#1B2A6B", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <PhoneIcon />
                  </div>
                  <div>
                    <div style={{ fontWeight:700, color:"#1B2A6B", marginBottom:"2px", fontSize:"0.9rem" }}>Phone (Preferred)</div>
                    <div style={{ color:"#4B5563" }}>+1 403 259 2474</div>
                  </div>
                </a>
                <a href="mailto:cbcfoot@live.ca" style={{ display:"flex", gap:"1rem", alignItems:"center", textDecoration:"none", padding:"1rem 1.1rem", background:"#fff", borderRadius:"10px", border:"1px solid #DDE3F0" }}>
                  <div style={{ width:"46px", height:"46px", borderRadius:"50%", backgroundColor:"#E63329", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <MailIcon />
                  </div>
                  <div>
                    <div style={{ fontWeight:700, color:"#1B2A6B", marginBottom:"2px", fontSize:"0.9rem" }}>Email</div>
                    <div style={{ color:"#4B5563" }}>cbcfoot@live.ca</div>
                  </div>
                </a>
                <div style={{ display:"flex", gap:"1rem", alignItems:"center", padding:"1rem 1.1rem", background:"#fff", borderRadius:"10px", border:"1px solid #DDE3F0" }}>
                  <div style={{ width:"46px", height:"46px", borderRadius:"50%", backgroundColor:"#EDF0F8", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <LocationIcon />
                  </div>
                  <div>
                    <div style={{ fontWeight:700, color:"#1B2A6B", marginBottom:"2px", fontSize:"0.9rem" }}>Location</div>
                    <div style={{ color:"#4B5563" }}>Calgary, Alberta, Canada</div>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor:"#1B2A6B", borderRadius:"12px", padding:"1.5rem" }}>
                <h3 style={{ fontFamily:"var(--font-playfair)", color:"#fff", fontSize:"1.1rem", marginBottom:"1rem" }}>What to Expect</h3>
                {["Free foot & back assessment","Standing and walking analysis","Full explanation — no jargon","No time limits on sessions","Custom orthotics ready in ~30 min","Free long shoe horn with orthotics","Lifetime warranty on product & service"].map(item=>(
                  <div key={item} style={{ display:"flex", alignItems:"center", gap:"9px", padding:"0.45rem 0", color:"rgba(255,255,255,0.85)", fontSize:"0.88rem", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
                    <CheckIcon /> {item}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ backgroundColor:"#fff", borderRadius:"16px", padding:"clamp(1.5rem,4vw,2.5rem)", border:"1px solid #DDE3F0", boxShadow:"0 4px 24px rgba(27,42,107,0.07)" }}>
              <h3 style={{ fontFamily:"var(--font-playfair)", color:"#1B2A6B", fontSize:"1.35rem", marginBottom:"0.4rem" }}>Send Us a Message</h3>
              <p style={{ color:"#6B7280", fontSize:"0.88rem", marginBottom:"1.75rem" }}>We&apos;ll get back to you as soon as possible.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function PhoneIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.63 4.9 2 2 0 0 1 3.6 2.7h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l1.36-1.36a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>; }
function MailIcon()  { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>; }
function LocationIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B2A6B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>; }
function CheckIcon() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#E63329" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}><polyline points="20 6 9 17 4 12"/></svg>; }