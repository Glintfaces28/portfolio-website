import { MetaData } from "../components/meta/MetaData";

export default function Contact() {
  return (
    <div className="container py-4">
      <MetaData
        title="Contact – Oghale Eni"
        description="Get in touch for collaboration or internship opportunities."
        canonical="http://localhost:5173/contact"
        og_type="website"
        og_site_name="Oghale Eni – Portfolio"
        og_locale="de_DE"
      />

      <h2 className="mb-3">Contact</h2>
      <p className="text-secondary">I’m open to collaboration and internships.</p>

      <form className="row g-3" onSubmit={(e) => e.preventDefault()}>
        <div className="col-md-6">
          <label className="form-label">Name</label>
          <input type="text" className="form-control" placeholder="Your name" required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" placeholder="you@example.com" required />
        </div>
        <div className="col-12">
          <label className="form-label">Message</label>
          <textarea className="form-control" rows="4" placeholder="How can I help?" required></textarea>
        </div>
        <div className="col-12">
          <button className="btn btn-primary" type="submit">
            <i className="bi bi-send"></i> Send
          </button>
        </div>
      </form>
    </div>
  );
}
