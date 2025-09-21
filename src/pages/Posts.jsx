import React from 'react';
import { POSTS } from '../data/content.js';

function Posts() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Posts
          </h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map((post) => (
            <article key={post.id} className="project-card p-6">
              <h2 className="text-xl font-bold text-foreground mb-3">
                {post.title}
              </h2>
              
              <p className="text-sm text-accent font-medium mb-3">
                {post.date}
              </p>
              
              <p className="text-foreground mb-6 leading-relaxed">
                {post.excerpt}
              </p>
              
              <a
                href={post.href}
                className="btn-primary inline-block text-center focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                Read More
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Posts;