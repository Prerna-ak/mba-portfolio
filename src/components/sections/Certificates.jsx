import React from "react";
import c1 from "../../assets/certificates/c1.jpg";
import c2 from "../../assets/certificates/c2.jpg";
import c3 from "../../assets/certificates/c3.jpg";
import c4 from "../../assets/certificates/c4.jpg";
import c5 from "../../assets/certificates/c5.jpg";
import c6 from "../../assets/certificates/c6.jpg";
import c7 from "../../assets/certificates/c7.jpg";
import c8 from "../../assets/certificates/c8.jpg";
import c9 from "../../assets/certificates/c9.jpg";
import c10 from "../../assets/certificates/c10.jpg";
import c11 from "../../assets/certificates/c11.jpg";
import c12 from "../../assets/certificates/c12.jpg";
import c13 from "../../assets/certificates/c13.jpg";

function Certificates() {
  const certificates = [
    {
      id: "1",
      title: "Exploratory Data Analysis",
      by: "Futureskills Prime",
      file: c1,
    },

    {
      id: "2",
      title: "Al Literacy Essentials eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c2,
    },

    {
      id: "3",
      title: "Al Powered Cybersecurity eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c3,
    },

    {
      id: "4",
      title: "Al In Spreadsheets eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c4,
    },

    {
      id: "5",
      title: "Prompt Engineering for Study and Work eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c5,
    },

    {
      id: "6",
      title: "Information & Media Literacy eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c6,
    },

    {
      id: "7",
      title: "Al for Career Readiness eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c7,
    },

    {
      id: "8",
      title: "Design Thinking & UX/UI Fundamentals eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c8,
    },

    {
      id: "9",
      title: "Entrepreneurship & Innovation eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c9,
    },

    {
      id: "10",
      title: "Al In Creativity eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c10,
    },

    {
      id: "11",
      title: "Al for Productivity eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c11,
    },

    {
      id: "12",
      title: "Responsible Al & Ethics eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c12,
    },

    {
      id: "13",
      title: "Agentic Al eLearning program",
      by: "Ernst & Young Associates LLP",
      file: c13,
    },
  ];
  return (
    <section className="mt-20 md:mt-28 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-6xl font-bold text-slate-100">
        Certificates
      </h2>
      {/* <div className="mt-4 md:text-lg space-y-3 text-slate-400">
        <p>
          JavaScript – <span className="text-violet-400">Procodrr</span>
        </p>
        <p>
          React.js – <span className="text-violet-400">Scaler</span>
        </p>
        <p>
          Backend Development Fundamentals –{" "}
          <span className="text-violet-400">Scaler</span>
        </p>
      </div> */}
      <div className="my-8 space-y-3">
        {certificates.map((cert) => (
          <div key={cert.id} className="md:text-lg space-y-3 text-slate-400">
            <a href={cert.file} target="_blank" rel="noopener noreferrer">
              {cert.title} - <span className="text-violet-400">{cert.by}</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
