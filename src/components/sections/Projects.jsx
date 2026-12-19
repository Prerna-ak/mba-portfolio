import React from "react";
import ProjectCard from "../cards/ProjectCard";
import { BsArrowUpRightCircle } from "react-icons/bs";

function Projects() {
  return (
    <section className="mt-20 md:mt-28 px-4 max-w-7xl mx-auto">
      <h1 className="font-bold text-4xl md:text-6xl my-1.5">Projects</h1>

      {/* <PrepPilotAI />
      <ExpenseTracker /> */}
      <ProjectCard
        title="Anime Arc: Unbranded to Brand"
        description="Marketing project that took an unbranded product to a named brand. Created Anime Arc, a t-shirt line featuring anime characters, and generated 20K+ in revenue."
        tags={["Branding", "Marketing", "Product"]}
      />

      <ProjectCard
        title="Affiliate Marketing with Guppy Moms"
        description="Affiliate marketing project promoting Guppy Moms and driving referral sales through tracked partner links."
        tags={["Affiliate Marketing", "Digital Marketing"]}
      />

      <ProjectCard
        title="Research & Methedology : Global Healthcare Expenditure Dashboard (2020-2024)"
        description="A research project analusing world current health expenditure as a sharw of GDP using WHO and World Bank Data. It includes an interactive dashboard with editable data, a country comparison, a linear-trend forecast to 2027 benchmarked against a native baseline, and a documented methodology with limitations."
        tags={[
          "Data Visualization",
          "Forecasting",
          "Research Methodology",
          "Helthcare Economics",
        ]}
      />

      <ProjectCard
        title="Live Project : Operations Management Study at JMP Manufacturing"
        description="An on-site study of how JMP Manufacturing runs its operations, examining the production process workflow and capacity, quality control, inventory and supply chain, and where efficiency can be improved."
        tags={[
          "Operation Management",
          "Process Analysis",
          "Quality & Inventory",
          "Supply Chain",
        ]}
      />

        <ProjectCard
        title="Financial Ratio Analysis : Mankind Pharma and Cipla Ltd"
        description="Analysed three years of fininancial data for two pharmaceutical companies. Studied liquidity, profitability and solvency ratios, compared the performance of the two companies and interpreted the financial results"
        tags={[
          "Liquidity Ratios",
          "Profitability Ratios",
          "Solvency Ratios",
          "Peer Comparison",
        ]}
      />

      <ProjectCard
        title="Northwind HR - HR Management System"
        description="A full HRMS web app with three role-based view (HR Admin, Manager, Employee), analytics dashboard and an AI-powered HR chatbot. Built as a database-free demo with a shared mock dataset, a dark, futuristic dashboard UI and Vercel-ready serverless chat endpoint."
        tags={[
          "React",
          "Vite",
          "Tailwind CSS",
          "Redux Toolkit",
          "Recharts",
          "Gorq API",
        ]}
        icon={<BsArrowUpRightCircle></BsArrowUpRightCircle>}
        link="https://nothwind-hr.vercel.app/"
      />
    </section>
  );
}

export default Projects;
