import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { Allcontext } from "../common/Context";


function ProjectInfo() {
 const { id } = useParams();
  const { ProjectData } = useContext(Allcontext);

  const project = Array.isArray(ProjectData)
    ? ProjectData.find((item) => item.id == id)
    : undefined;

    if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white px-4">
        <h2 className="text-3xl font-bold mb-4">Project Not Found.</h2>
        <Link
          to="/"
          className="px-5 py-2.5 bg-m hover:bg-m rounded-lg font-medium transition"
        >
          ← Go Back
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 text-slate-100 py-12 px-3 sm:px-8">
      <div className="">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-8 transition"
        >
          <span>←</span> Back to Home
        </Link>

        {/* Big Project Image */}
        <div className="w-full h-full overflow-hidden rounded-2xl border border-slate-800 shadow-2xl mb-8 bg-slate-900">
          <img
            src={project.image}
            alt={project.title}
            className="w-full lg:h-full sm:h-[420px] object-cover transition-transform duration-500"
          />
        </div>

        {/* Project Title & Action Buttons */}

        {/* Short Description */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="text-4xl md:text-[7vw]  text-white">
            {project.title}
          </h1>

          <div className="flex items-center gap-3">
            {/* View Live Button */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-m hover:bg-black text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/25 transition"
            >
              View Live <span>↗</span>
            </a>

           
          </div>
        </div>

        {/* Tech Stack / Tags */}
        <div className="mb-8">
          <h3 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-3">
            Technologies Used
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {project.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3.5 py-1.5 text-lg font-medium bg-m text-white border border-indigo-500/25 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
          <h3 className="text-2xl mt-10  text-white mb-2">
            About the Project
          </h3>
          <p className="md:text-lg text-sm mt-5 text-slate-300 max-w-2xl">{project.longDescription}</p>
        </div>
      </div>
    </section>
  );
}

export default ProjectInfo;