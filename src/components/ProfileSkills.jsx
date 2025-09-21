import React from "react";
import { Github, FileText, Mail, MapPin } from "lucide-react";
import SkillTag from "./SkillTag.jsx";
import { PROFILE, SKILLS, EXPERIENCE } from "../data/content.js";

function ProfileSkills() {
  return (
    <section id="skills" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Profile & Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Profile Card */}
          <div className="project-card p-8">
            <div className="text-center mb-6">
              <img
                src=".\public\Profile.jpg"
                alt="Jaroenchart Saejang"
                className="w-48 h-48 rounded-full mx-auto mb-4 border-4 border-accent"
              />
              <h3 className="text-2xl font-bold text-foreground">
                "Jaroenchart Saejang"
              </h3>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-foreground">
                <Mail className="h-4 w-4 text-accent" />
                <a
                  href="jrcsjang@gmail.com"
                  className="hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                >
                  jrcsjang@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <MapPin className="h-4 w-4 text-accent" />
                <span>Bangkok, Thailand, Huai Khwang 10310</span>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer noopener"
                className="p-2 text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="p-2 text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                aria-label="CV"
              >
                <FileText className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Skills & Experience */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Skills</h3>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-accent mb-2">
                  Frontend
                </h4>
                <div>
                  {SKILLS.frontend.map((skill) => (
                    <SkillTag key={skill} skill={skill} />
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-accent mb-2">
                  Backend
                </h4>
                <div>
                  {SKILLS.backend.map((skill) => (
                    <SkillTag key={skill} skill={skill} />
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-accent mb-2">
                  Tools
                </h4>
                <div>
                  {SKILLS.tools.map((skill) => (
                    <SkillTag key={skill} skill={skill} />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">
                Experience
              </h3>
              <div className="space-y-4">
                {EXPERIENCE.map((exp, index) => (
                  <div key={index} className="border-l-4 border-accent pl-4">
                    <h4 className="font-semibold text-foreground">
                      {exp.role}
                    </h4>
                    <p className="text-accent font-medium">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mb-1">
                      {exp.period}
                    </p>
                    <p className="text-foreground">{exp.summary}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex gap-4 text-sm text-muted-foreground">
                <span className="font-semibold">
                  +{EXPERIENCE.length * 5} projects
                </span>
                <span className="font-semibold">
                  {Math.floor(EXPERIENCE.length / 2) + 1} years
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileSkills;
