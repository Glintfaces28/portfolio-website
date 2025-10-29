export default function Footer() {
  return (
    <footer className="text-center py-4 mt-5 border-top">
      <p>© 2025 Oghale Eni. All rights reserved.</p>

      <div className="d-flex justify-content-center gap-4 mt-3">
        {/* GitHub */}
        <a
          href="https://github.com/glintfaces28"
          target="_blank"
          rel="noopener noreferrer"
          title="Visit my GitHub Profile"
        >
          <i className="bi bi-github fs-3 text-dark hover-opacity"></i>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/oghale-eni/"
          target="_blank"
          rel="noopener noreferrer"
          title="Connect with me on LinkedIn"
        >
          <i className="bi bi-linkedin fs-3 text-primary hover-opacity"></i>
        </a>

        {/* YouTube */}
        <a
          href="https://www.youtube.com/@GlintTechTV"
          target="_blank"
          rel="noopener noreferrer"
          title="Watch my videos on YouTube"
        >
          <i className="bi bi-youtube fs-3 text-danger hover-opacity"></i>
        </a>
      </div>
    </footer>
  );
}
