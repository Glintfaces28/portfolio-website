import { Buttons } from "./buttons/Buttons1";
import { MetaData } from "./meta/MetaData";
import { useNavigate } from "react-router-dom";

export default function Api() {
  const navigate = useNavigate();

  return (
    <div className="container py-5 text-center">
      <MetaData
        title="API Page"
        description="Demo page using MetaData and a reusable Button."
        keywords="api, react, bootstrap, seo"
        author="Oghale Eni"
        canonical="http://localhost:5173/api"
        og_image="https://via.placeholder.com/400x200"
        og_type="website"
        og_site_name="Projekt API Demo"
        og_locale="de_DE"
      />

      <h1 className="display-3 fw-semibold mb-4">API Page</h1>
      <Buttons
        class="btn-success btn-lg"
        text="Go Home"
        icon={<i className="bi bi-house"></i>}
        event={() => navigate("/")}
      />
    </div>
  );
}
