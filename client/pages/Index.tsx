import { DemoResponse } from "@shared/api";
import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";

export default function Index() {
  const [exampleFromServer, setExampleFromServer] = useState("");
  const heroRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const rotatorRef = useRef<HTMLDivElement | null>(null);
  useHero3D(heroRef, innerRef, rotatorRef);

  useEffect(() => {
    fetchDemo();
  }, []);

  const fetchDemo = async () => {
    try {
      const response = await fetch("/api/demo");
      const data = (await response.json()) as DemoResponse;
      setExampleFromServer(data.message);
    } catch (error) {
      console.error("Error fetching demo:", error);
    }
  };

  return (
    <div className="min-h-screen portfolio-bg text-foreground">
      <div className="container-tight py-20">
        {/* Header / Nav */}
        <header className="flex items-center justify-between mb-12">
          <div className="text-white font-bold">⟲</div>
          <nav className="flex gap-6 text-sm text-slate-300">
            <a href="#" className="hover:text-white">Home</a>
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </header>

        {/* Hero */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">
          <div>
            <p className="text-sm text-slate-300 mb-3">Hello! I am Madi Site</p>
            <h1 className="text-4xl md:text-5xl font-extrabold neon-heading">
              Judges a book by its <span className="neon-underline">cover...</span>
            </h1>
            <p className="mt-6 text-slate-300 max-w-xl">
              A self-taught UI/UX designer and software engineer building
              meaningful, delightful digital products that sit at the
              intersection of user needs and business goals.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Link to="/work" className="btn btn-primary">See my work</Link>
              <a className="text-sm text-slate-300 hover:underline" href="#contact">Get in touch</a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div ref={heroRef} className="hero-glow hero-3d">
              <div ref={innerRef} className="hero-inner">
                <div ref={rotatorRef} className="hero-rotator">
                  <img
                    src="/images/avatar.svg"
                    alt="avatar"
                    className="w-44 h-44 md:w-56 md:h-56 rounded-full overflow-hidden"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work Experience */}
        <section id="work" className="mb-20">
          <h2 className="text-2xl font-semibold text-white mb-8">Work Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <article key={i} className="neon-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white">✨</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">CIB on the Mobile</h3>
                    <p className="text-slate-300 text-sm mt-1">Designing delightful cross-platform experiences for mobile banking.</p>
                    <div className="mt-4">
                      <button className="btn btn-secondary btn-sm">Learn More</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold text-white mb-8">Featured Project</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="neon-card">
              <h3 className="text-lg font-semibold text-white">Example Project</h3>
              <p className="text-slate-300 mt-3">A web app for visualizing personalized Spotify data. View your top artists, tracks and more.</p>
            </div>
            <div className="neon-card flex items-center justify-center h-48 bg-gradient-to-br from-slate-900 to-slate-800">
              <img src="/images/project-mockup.svg" alt="project mockup" className="max-h-40 object-contain" />
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <footer id="contact" className="py-12 text-slate-300">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Get in touch</h3>
              <p className="max-w-md">I'm currently looking to join a cross-functional team that values improving people's lives through accessible design.</p>
              <p className="mt-4 text-sm">Email: <a href="mailto:unggarmadiii@gmail.com" className="text-slate-200 hover:underline">madisite@gmail.com</a></p>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-medium text-white">Navigation</h4>
              <nav className="flex flex-col text-sm text-slate-300">
                <a className="py-1 hover:text-white" href="#">Home</a>
                <a className="py-1 hover:text-white" href="#work">Work</a>
                <a className="py-1 hover:text-white" href="#contact">Contact</a>
              </nav>
            </div>

            <div>
              <h4 className="text-sm font-medium text-white mb-3">Follow</h4>
              <div className="flex items-center gap-4">
                <a href="https://github.com/madisite" aria-label="GitHub" className="text-slate-300 hover:text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.263.82-.583 0-.288-.01-1.05-.015-2.06-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.73.082-.73 1.205.086 1.84 1.238 1.84 1.238 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.304.76-1.605-2.665-.305-5.466-1.332-5.466-5.93 0-1.31.468-2.381 1.236-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23A11.52 11.52 0 0112 5.8c1.02.004 2.045.138 3.003.404 2.29-1.552 3.296-1.23 3.296-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.804 5.624-5.476 5.92.43.37.814 1.096.814 2.21 0 1.595-.015 2.878-.015 3.27 0 .322.216.7.825.58C20.565 21.796 24 17.296 24 12c0-6.63-5.37-12-12-12z"/></svg>
                </a>
                <a href="#" aria-label="LinkedIn" className="text-slate-300 hover:text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.025-3.037-1.852-3.037-1.853 0-2.135 1.445-2.135 2.94v5.666H9.352V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.604 0 4.271 2.372 4.271 5.456v6.285zM5.337 7.433a2.07 2.07 0 110-4.139 2.07 2.07 0 010 4.139zM6.818 20.452H3.858V9h2.96v11.452z"/></svg>
                </a>
                <a href="#" aria-label="Twitter" className="text-slate-300 hover:text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M24 4.557a9.83 9.83 0 01-2.828.775 4.932 4.932 0 002.165-2.724 9.864 9.864 0 01-3.127 1.195 4.916 4.916 0 00-8.38 4.482A13.944 13.944 0 011.671 3.149 4.916 4.916 0 003.195 9.723 4.897 4.897 0 01.964 9.1v.062a4.915 4.915 0 003.946 4.816 4.902 4.902 0 01-2.212.084 4.918 4.918 0 004.588 3.417A9.867 9.867 0 010 21.543a13.94 13.94 0 007.548 2.212c9.058 0 14.01-7.513 14.01-14.01 0-.213-.004-.425-.013-.636A10.025 10.025 0 0024 4.557z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800 text-sm text-slate-500">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
              <div>© {new Date().getFullYear()} Madi Site. All rights reserved.</div>
              <div className="text-xs">Built with ❤️ using the Fusion starter.</div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

// 3D pointer movement effect: attach handlers after mount
function useHero3D(heroRef: any, innerRef: any, rotatorRef?: any) {
  useEffect(() => {
    const el: HTMLDivElement | null = heroRef.current;
    const inner: HTMLDivElement | null = innerRef.current;
    const rotator: HTMLDivElement | null = rotatorRef?.current ?? null;
    if (!el || !inner) return;

    let raf = 0;
    let px = 0;
    let py = 0;

    const maxTilt = 12; // degrees
    const maxTranslateZ = 18; // px

    const apply = () => {
      const rx = (-py) * maxTilt;
      const ry = px * maxTilt;
      const dist = Math.min(1, Math.hypot(px, py));
      const tz = maxTranslateZ * (1 - dist * 0.6);

      inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(${tz}px)`;
      inner.style.boxShadow = `${-ry * 1.5}px ${rx * 1.1}px 60px rgba(124,58,237,0.18)`;

      // If rotator exists, apply a smaller rotation + depth to it so it 'turns'
      if (rotator) {
        const rotY = ry * 1.2; // amplify a touch for turning
        const imgZ = tz * 0.7;
        const scale = 1 + Math.abs(dist) * 0.03;
        rotator.style.transform = `rotateY(${rotY}deg) translateZ(${imgZ}px) scale(${scale})`;
      } else {
        const img = inner.querySelector('img') as HTMLElement | null;
        if (img) {
          const imgZ = tz * 0.7;
          const scale = 1 + Math.abs(dist) * 0.03;
          img.style.transform = `translateZ(${imgZ}px) scale(${scale})`;
        }
      }

      raf = 0;
    };

    const onPointer = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      px = (x - r.width / 2) / (r.width / 2);
      py = (y - r.height / 2) / (r.height / 2);
      // mark interacting so CSS idle animation pauses
      el.classList.add('is-interacting');
      if (inner) inner.style.transition = '';
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      px = 0; py = 0;
      // remove interacting flag so idle animation resumes
      el.classList.remove('is-interacting');
      if (inner) {
        inner.style.transition = 'transform 420ms cubic-bezier(.2,.9,.2,1), box-shadow 420ms ease';
        inner.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
        inner.style.boxShadow = '0 24px 90px rgba(124,58,237,0.20)';
        // reset rotator or img so idle rotation can resume
        if (rotator) {
          rotator.style.transition = 'transform 480ms cubic-bezier(.2,.9,.2,1)';
          rotator.style.transform = '';
          setTimeout(() => { if (rotator) rotator.style.transition = ''; }, 520);
        } else {
          const img = inner.querySelector('img') as HTMLElement | null;
          if (img) img.style.transform = '';
        }
        setTimeout(() => { if (inner) inner.style.transition = ''; }, 480);
      }
    };

    el.addEventListener('pointermove', onPointer);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('touchmove', (ev: any) => {
      const t = ev.touches && ev.touches[0];
      if (t) onPointer(t);
    }, { passive: true });
    el.addEventListener('touchend', onLeave);

    return () => {
      el.removeEventListener('pointermove', onPointer);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('touchend', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [heroRef, innerRef]);
}

// Hook is defined below and invoked inside the component above.
