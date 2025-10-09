import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGithub,
  SiPostman,
  SiNetlify
} from "react-icons/si";
import { BiLogoVisualStudio } from "react-icons/bi";
import { FaNodeJs } from "react-icons/fa";

const skills = [
  // Frontend
  { name: "HTML", icon: <SiHtml5 size={48} color="#E34F26" />, category: "frontend" },
  { name: "CSS", icon: <SiCss3 size={48} color="#1572B6" />, category: "frontend" },
  { name: "JavaScript", icon: <SiJavascript size={48} color="#F7DF1E" />, category: "frontend" },
  { name: "React", icon: <SiReact size={48} color="#61DAFB" />, category: "frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={48} color="#38BDF8" />, category: "frontend" },

  // Backend
  { name: "Node.js", icon: <FaNodeJs size={48} color="#339933" />, category: "backend" },
  { name: "Express", icon: <SiExpress size={48} color="blue" />, category: "backend" },
  { name: "MongoDB", icon: <SiMongodb size={48} color="#47A248" />, category: "backend" },
  { name: "MySQL", icon: <SiMysql size={50} color="#4479A1" />, category: "backend" },

  // Tools
  { name: "GitHub", icon: <SiGithub size={48} />, category: "tools" },
  { name: "Postman", icon: <SiPostman size={48} color="#FF6C37" />, category: "tools" },
  { name: "Netlify", icon: <SiNetlify size={48} color="#FF6C37" />, category: "tools" },
  { name: "VS Code", icon: <BiLogoVisualStudio size={48} color="#007ACC" />, category: "tools" },
];

const categories = ["all", "frontend", "backend", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        {/* <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A collection of technologies I use to design, build, and deploy modern full-stack web applications.
        </p> */}

        {/* Category buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary/90"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skill cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card/40 backdrop-blur-md border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center shadow-md transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/30"
            >
              <div className="mb-3 transition-transform duration-300 hover:scale-110 hover:drop-shadow-[0_0_12px_rgba(155,180,248,0.7)]">
                {skill.icon}
              </div>
              <p className="text-sm font-medium text-center">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
