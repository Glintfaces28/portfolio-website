import React from "react";

export default function Projects() {
  return (
    <div className="container my-5">
      <h2 className="mb-4 fw-bold">Projects</h2>

      <div className="row g-4">

        {/* Project 1 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Glowseeker AI – Product DB</h5>
              <p className="card-text">
                A skincare-tech database built with PostgreSQL. 
                I worked on data collection, schema design, 
                and ingredient transparency to support AI-driven skincare insights as part of the Glowseeker developer team.
              </p>
              <a
                href="https://github.com/glintfaces28/Glowseeker-Shared-InO"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary"
              >
                <i className="bi bi-box-arrow-up-right me-2"></i>
                View details
              </a>
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">React Product Table</h5>
              <p className="card-text">
                A clean React frontend for price and tax calculation.  
                Shows brutto, netto & steuer columns with Bootstrap styling 
                and validation logic that limits product quantity.
              </p>
              <a
                href="https://github.com/glintfaces28/html-portfolio"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary"
              >
                <i className="bi bi-box-arrow-up-right me-2"></i>
                View details
              </a>
            </div>
          </div>
        </div>

        {/* Project 3 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">FastAPI Service</h5>
              <p className="card-text">
                My first backend with FastAPI — includes CRUD endpoints, Docker support, 
                and PostgreSQL integration.  
                Designed for AI and data-driven skincare automation.
              </p>
              <a
                href="https://github.com/glintfaces28"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary"
              >
                <i className="bi bi-box-arrow-up-right me-2"></i>
                View details
              </a>
            </div>
          </div>
        </div>

        {/* Project 4 – Portfolio itself */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">My Portfolio Website</h5>
              <p className="card-text">
                A personal website built with React + Bootstrap 5.  
                It showcases my Glintfaces AI projects, skills, and growth as a CBW Hamburg trainee developer.
              </p>
              <a
                href="https://github.com/glintfaces28/html-portfolio"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary"
              >
                <i className="bi bi-box-arrow-up-right me-2"></i>
                View details
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
