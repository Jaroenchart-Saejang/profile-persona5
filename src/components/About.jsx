import React from 'react';
import { FileText } from 'lucide-react';
import { PROFILE } from '../data/content.js';

function About() {
  return (
    <section id="about" className="py-20 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            About Me
          </h2>
          <div className="mt-6 mx-auto max-w-3xl">
            <p className="text-lg text-foreground leading-relaxed mb-6">
              I'm a passionate developer based in {PROFILE.location}, currently working as a {PROFILE.role}. 
              I love creating digital experiences that make a difference, combining creativity with technical expertise 
              to build solutions that users actually want to use.
            </p>
            <p className="text-lg text-foreground leading-relaxed mb-6">
              When I'm not coding, you'll find me exploring new technologies, contributing to open source projects, 
              or sharing knowledge with the developer community. I believe in writing clean, maintainable code and 
              always strive to learn something new every day.
            </p>
            <p className="text-lg text-foreground leading-relaxed mb-8">
              I'm always excited to work on challenging projects that push the boundaries of what's possible on the web.
            </p>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-primary inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <FileText className="h-5 w-5" />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;