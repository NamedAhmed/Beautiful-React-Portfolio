import { useState } from "react";


const skills = [
  { name: "React", Level: 10, category: "Frontend" },
  { name: "Tailwind CSS", Level: 20, category: "Frontend" },
  { name: "Game Maker", Level: 45, category: "Game Development" },
  { name: "Python", Level: 30, category: "Language" },
  { name: "JavaScript", Level: 30, category: "Language" },
  { name: "HTML/CSS", Level: 50, category: "Language" },
  { name: "GitHub", Level: 25, category: "Tools" },
];

export const SkillsSection = () => {
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(skills.map((s) => s.category))];

  const filteredSkills =
    filter === "All" ? skills : skills.filter((s) => s.category === filter);

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? "bg-primary text-white shadow-md"
                  : "bg-secondary/40 text-muted-foreground hover:bg-secondary/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                  {skill.category}
                </span>
              </div>

              <div className="w-full bg-secondary/40 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-3 rounded-full transition-all duration-700"
                  style={{ width: `${skill.Level}%` }}
                />
              </div>

              <p className="mt-2 text-sm text-muted-foreground">
                Level: {skill.Level}%
              </p>
            </div>
          ))}
        </div>



      </div>
    </section>
  );
};
