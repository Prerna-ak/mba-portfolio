import React from "react";

function ProjectCard({ title, description, tags, icon, link }) {
  return (
    <>
      <div className="space-y-4 w-full bg-slate-900 border border-slate-800 p-5 rounded-2xl mt-10">
        <div>
          <h2 className="font-bold text-2xl mt-2 md:text-3xl">{title}</h2>
        </div>

        <p className="text-slate-400 md:text-lg">{description}</p>

        <div className="flex gap-2 flex-wrap">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="bg-slate-950 border border-slate-800 text-white font-bold w-fit flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs md:text-sm"
            >
              <span>{tag}</span>
            </div>
          ))}
        </div>

        {icon && link && (
          <a
            href={link}
            target="_blank"
            className="font-semibold flex justify-end items-center gap-2.5 md:text-xl cursor-pointer transition-all duration-300 ease-in-out text-slate-100 hover:text-violet-700"
          >
            Live Demo
            <span>{icon}</span>
          </a>
        )}
      </div>
    </>
  );
}

export default ProjectCard;
