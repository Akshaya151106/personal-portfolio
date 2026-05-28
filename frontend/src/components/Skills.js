import React, { useState } from "react";

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState("");

  const skills = [
    {
      name: "React JS",
      description: "React.js, commonly known as React, is a popular open-source JavaScript library for building user interfaces, primarily for web applications. Developed and maintained by Facebook, React is widely used due to its efficiency and flexibility in creating dynamic, interactive web pages.",
    },
    {
      name: "Node JS",
      description: "Node.js is a free, open-source, cross-platform JavaScript runtime environment that allows you to run JavaScript code outside of a web browser. It is widely used for building server-side applications, APIs, command-line tools, and even desktop apps.",
    },
    {
      name: "MongoDB",
      description: "NoSQL database integration and CRUD operations and data modeling.",
    },
    {
      name: "Python",
      description: "Python is a high-level, interpreted, and general-purpose programming language that emphasizes readability and simplicity. It is widely used for web development, data analysis, artificial intelligence, scientific computing, automation, and more. Python is known for its clear syntax, dynamic typing, and extensive standard library",
    },
    {
      name: "Machine Learning",
      description: "Machine Learning (ML) is a subfield of Artificial Intelligence (AI) that enables systems to learn from data and improve their performance on tasks without explicit programming. It uses algorithms to identify patterns, make predictions, and automate decision-making processes.",
    },
    {
      name: "Data Science",
      description: "Data science combines statistics, computer science, and domain knowledge to analyze and interpret complex datasets, transforming raw data into actionable insights. It involves designing experiments, collecting and cleaning data, applying machine learning algorithms, and visualizing results for decision-making in business, healthcare, finance, and other domains..",
    },
  ];

  return (
    <section id="skills">
      <div className="container">
        <h2>Skills</h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="skill-card"
              onClick={() => setSelectedSkill(skill.description)}
            >
              {skill.name}
            </div>
          ))}
        </div>

        {selectedSkill && (
          <div className="skill-description">
            <p>{selectedSkill}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Skills;