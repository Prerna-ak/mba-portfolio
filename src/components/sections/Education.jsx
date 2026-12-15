import React from "react";
import EducationCard from "../cards/EducationCard";

function Education() {
  return (
    <>
      <section className="mt-20 md:mt-28 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-slate-100">
          Education
        </h2>

        <div className="my-8">
          <div className="flex flex-col gap-4">
            <EducationCard
              course=" MBA, Business Analytics"
              university="Mittal School of Business, Lovely Professional University"
            />

            <EducationCard
              course="Frontend Development"
              university="React, JavaScript, HTML, CSS, Tailwind CSS"
            />

            <EducationCard
              course="B.E., Electronics & Telecommunication Engineering"
              university="Analytical and technical foundation"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Education;
