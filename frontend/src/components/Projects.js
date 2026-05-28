import React from "react";

function Projects() {
  const projects = [
    {
      title: "Fashion MNIST Classification",
      description:
        "CNN model for classifying fashion accessories using deep learning.",
    },
    {
      title: "Disaster Tweet Classification",
      description:
        "Machine learning NLP project for disaster tweet prediction.",
    },
    {
      title: "Customer Churn Prediction",
      description:
        "ANN model for predicting customer churn using neural networks.",
    },
  ];

  return (
    <section id="projects">
      <div className="container">
        <h2>Projects</h2>

        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;