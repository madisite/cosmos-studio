import { Link } from "react-router-dom";
import projects from "@/data/projects";

export default function Work() {
  return (
    <div className="min-h-screen portfolio-bg text-foreground">
      <div className="container-tight py-20">
        <header className="flex items-center justify-between mb-12">
          <div className="text-white font-bold">⟲</div>
          <nav className="flex gap-6 text-sm text-slate-300">
            <Link to="/" className="hover:text-white">Home</Link>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </header>

        <main>
          <h1 className="text-4xl font-extrabold neon-heading mb-6">My Work</h1>
          <p className="text-slate-300 max-w-2xl mb-8">A curated selection of projects, case studies and design work. Click any project to learn more.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <article key={p.id} className="neon-card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white">✨</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                    <p className="text-slate-300 text-sm mt-1">{p.description}</p>
                    <div className="mt-4">
                      <Link to={`/work/${p.id}`} className="btn btn-secondary btn-sm">View case study</Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
