import React from "react";
import { Palette, Gamepad2, Music, Camera, Book, Coffee } from "lucide-react";

function Passions() {
  const passions = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Digital Art & Drawing",
      description:
        "Creating illustrations and digital artwork in my free time. Love experimenting with different styles and techniques.",
      image: "/api/placeholder/300/200",
    },
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "Gaming",
      description:
        "Passionate about indie games, RPGs, and puzzle games. Currently playing through some amazing titles.",
      image: "/api/placeholder/300/200",
    },
    {
      icon: <Book className="w-8 h-8" />,
      title: "Reading",
      description:
        "Enjoy sci-fi novels and technical books. Always learning something new through reading.",
      image: "/api/placeholder/300/200",
    },
  ];

  return (
    <section id="passions" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            My Passions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Beyond coding, here are the things that fuel my creativity and keep
            me inspired
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {passions.map((passion, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent mr-4">
                  {passion.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {passion.title}
                </h3>
              </div>

              <div className="mb-4">
                <img
                  src={passion.image}
                  alt={passion.title}
                  className="w-full h-48 object-cover rounded-md bg-muted"
                />
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {passion.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-6">
            Want to see more of my creative work or chat about shared interests?
          </p>
          <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors">
            Let's Connect
          </button>
        </div>
      </div>
    </section>
  );
}

export default Passions;
