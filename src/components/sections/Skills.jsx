import { technicalSkills } from "../AllSkills";
import { analyticalSkills } from "../AllSkills";

function Skills() {
  return (
    <section className="mt-20 md:mt-28 px-4 max-w-7xl mx-auto">
      <h1 className="font-bold text-4xl md:text-6xl mb-8 text-slate-100">
        Skills
      </h1>

      <div className="flex flex-col md:flex-row gap-32">
        <div>
          <h3 className="font-semibold text-2xl mb-2 md:mb-3 text-slate-100 ">
            Technical Skills
          </h3>
          {technicalSkills.map((skill, index) => (
            <div key={index} className="flex items-center gap-1.5 md:text-lg">
              <p className="my-2">{skill.icon}</p>
              <p className="text-slate-400">{skill.name}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="font-semibold text-2xl mb-2 md:mb-3 text-slate-100">
            Analytical Skills
          </h3>
          {analyticalSkills.map((skill, index) => (
            <div key={index} className="flex items-center gap-1.5 md:text-lg">
              <p className="my-2">{skill.icon}</p>
              <p className="text-slate-400">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
