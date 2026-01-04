"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black text-white overflow-x-hidden">
      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-indigo-500/20 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-pink-500/20 blur-[120px]" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight"
        >
          Himanshu Mishra
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-xl md:text-2xl text-neutral-300"
        >
          Frontend Developer • React • Next.js
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 max-w-3xl text-neutral-400 text-lg leading-relaxed"
        >
          Frontend React Developer with 4+ years of experience building scalable,
          high-performance web applications with strong focus on clean UI,
          performance optimization, and real-world business impact.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="https://www.linkedin.com/in/himanshu-mishra-5759a1142"
            target="_blank"
            className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:bg-neutral-200 transition"
          >
            LinkedIn
          </a>
          <a
            href="mailto:mishrahimanshu559@gmail.com"
            className="px-8 py-4 rounded-2xl border border-neutral-600 hover:border-white transition"
          >
            Contact Me
          </a>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[{ k: "4+", v: "Years Experience" }, { k: "20%+", v: "UX Improvement" }, { k: "40%", v: "Bug Reduction" }, { k: "10+", v: "Major Modules" }].map(
          (item) => (
            <div
              key={item.v}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 text-center"
            >
              <p className="text-3xl font-bold">{item.k}</p>
              <p className="text-neutral-400 mt-2">{item.v}</p>
            </div>
          )
        )}
      </section>

      {/* SKILLS */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-12">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["React.js", "Next.js", "JavaScript", "TypeScript", "Redux", "REST APIs", "GraphQL","HTML & CSS"].map(
            (skill) => (
              <div
                key={skill}
                className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 text-center hover:border-white hover:-translate-y-1 transition"
              >
                {skill}
              </div>
            )
          )}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-neutral-950 px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["B2B Marketplace", "Analytics Dashboard", "Enterprise UI Platform"].map(
              (project) => (
                <div
                  key={project}
                  className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 hover:border-white transition"
                >
                  <h3 className="text-xl font-semibold mb-3">{project}</h3>
                  <p className="text-neutral-400 text-sm">
                    Production-grade frontend system built with React, Next.js,
                    scalable architecture, and performance-focused UI.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Experience</h2>
          <div className="space-y-12">

            <div className="border-l-2 border-neutral-700 pl-6">
              <h3 className="text-xl font-semibold">Frontend Developer — PaceVirtual</h3>
              <p className="text-neutral-400">Feb 2025 – Nov 2025</p>
              <p className="mt-2 text-neutral-300">
                Built a scalable B2B construction marketplace using React and Next.js,
                focusing on authentication flows, bidding systems, dashboards,
                and performance optimization.
              </p>
            </div>

            <div className="border-l-2 border-neutral-700 pl-6">
              <h3 className="text-xl font-semibold">SDE-1 — Think9 Consumer Technologies</h3>
              <p className="text-neutral-400">Jun 2023 – Jan 2025</p>
              <p className="mt-2 text-neutral-300">
                Developed reusable React components and analytics dashboards,
                improved UI consistency using Storybook, and collaborated with
                global teams to deliver features at scale.
              </p>
            </div>

            <div className="border-l-2 border-neutral-700 pl-6">
              <h3 className="text-xl font-semibold">React Developer — CodersBrain</h3>
              <p className="text-neutral-400">Jul 2021 – Feb 2023</p>
              <p className="mt-2 text-neutral-300">
                Worked on enterprise projects for clients like Fidelity International
                and US Bank, building modular React components, optimizing
                performance, and ensuring reliability under high user concurrency.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-neutral-500 text-sm">
        <p>
          © {new Date().getFullYear()} Himanshu Mishra · Frontend Developer
        </p>
        <p className="mt-2">
          📧 mishrahimanshu559@gmail.com · 📞 +91 83699 93254
        </p>
      </footer>

    </main>
  );
}
