import { Buttons } from "../components/buttons/Buttons1";
import { MetaData } from "../components/meta/MetaData";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container py-5">
      <MetaData
        title="Home – Oghale Eni"
        description="Portfolio of Oghale Eni: React • FastAPI • SQL • Docker."
        canonical="http://localhost:5173/"
        og_type="website"
        og_site_name="Oghale Eni – Portfolio"
        og_locale="de_DE"
      />

      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <h1 className="display-5 fw-bold">Hi, I’m Oghale 👋</h1>
          <p className="lead text-secondary">
            Fachinformatikerin – Anwendungsentwicklung. I build clean, useful web apps
            with React, APIs, and PostgreSQL.
          </p>

          <div className="d-flex gap-2 mt-3">
            <Buttons
              class="btn-primary btn-lg"
              text="See Projects"
              icon={<i className="bi bi-kanban"></i>}
              event={() => navigate("/projects")}
            />
            <Buttons
              class="btn-outline-secondary btn-lg"
              text="Contact Me"
              icon={<i className="bi bi-envelope"></i>}
              event={() => navigate("/contact")}
            />
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Quick Facts</h5>
              <ul className="mb-0">
                <li>Hamburg, Germany</li>
                <li>React • FastAPI • SQL • Docker</li>
                <li>Building Glintfaces AI Skincare apps</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
