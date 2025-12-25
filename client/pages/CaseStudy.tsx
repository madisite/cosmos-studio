import { Link, useParams } from "react-router-dom";
import projects from "@/data/projects";

export default function CaseStudy() {
  const { id } = useParams();
  const pid = Number(id);
  const project = projects.find((p) => p.id === pid);

  if (!project) {
    return (
      <div className="min-h-screen portfolio-bg text-foreground">
        <div className="container-tight py-20">
          <div className="text-slate-300">Project not found.</div>
          <div className="mt-4">
            <Link to="/work" className="btn btn-secondary">Back to work</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen portfolio-bg text-foreground">
      <div className="container-tight py-20">
        <header className="flex items-center justify-between mb-12">
          <div className="text-white font-bold">⟲</div>
          <nav className="flex gap-6 text-sm text-slate-300">
            <Link to="/" className="hover:text-white">Home</Link>
            <Link to="/work" className="hover:text-white">Work</Link>
          </nav>
        </header>

        <main>
          <h1 className="text-4xl font-extrabold neon-heading mb-6">{project.title}</h1>
          <p className="text-slate-300 max-w-2xl mb-6">{project.description}</p>

          <section className="neon-card p-6 mb-6">
            <h2 className="text-xl font-semibold text-white mb-3">Overview</h2>
            <p className="text-slate-300">This project is available at <a href={project.url} target="_blank" rel="noreferrer" className="underline">{project.url}</a>. Click to visit the live demo or repository.</p>
          </section>

          <section className="neon-card p-6 mb-6">
            <h2 className="text-xl font-semibold text-white mb-3">Design & Approach</h2>
            <p className="text-slate-300">High-level notes about research, UX, and implementation for this project.</p>
          </section>

          <section className="neon-card p-6">
            <h2 className="text-xl font-semibold text-white mb-3">Impact & Next Steps</h2>
            <p className="text-slate-300">Results, learnings, and recommended next steps for further improvements.</p>
          </section>

          <div className="mt-8 flex gap-4">
            <a href={project.url} target="_blank" rel="noreferrer" className="btn btn-primary">Visit live demo</a>
            <Link to="/work" className="btn btn-secondary">Back to work</Link>
          </div>
        </main>
      </div>
    </div>
  );
}
