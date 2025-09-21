import React from 'react';
import { Palette, Gamepad2, Book, ExternalLink, Heart, Star } from 'lucide-react';

function PassionsPage() {
  const passions = [
    {
      icon: <Gamepad2 className="w-12 h-12" />,
      title: "Gaming",
      description: "Gaming has been a huge part of my life, from exploring vast open worlds to mastering competitive gameplay. I love how games combine storytelling, art, and technology.",
      details: [
        "Favorite Genres: RPGs, Adventure, Indie Games",
        "Current Playing: Various titles across different platforms",
        "Love both single-player narratives and multiplayer experiences",
        "Appreciate innovative game mechanics and unique art styles"
      ],
      image: "/api/placeholder/600/400",
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Digital Art",
      description: "Creating digital art allows me to express creativity and experiment with different styles. It's my way of bringing imagination to life through colors and forms.",
      details: [
        "Tools: Digital drawing tablets and various art software",
        "Styles: Character design, landscapes, abstract art",
        "Always learning new techniques and improving skills",
        "Love experimenting with color palettes and compositions"
      ],
      image: "/api/placeholder/600/400",
      color: "from-pink-500 to-orange-500"
    },
    {
      icon: <Book className="w-12 h-12" />,
      title: "Reading",
      description: "Books open doors to different worlds and perspectives. Whether it's fiction that sparks imagination or technical books that expand knowledge, reading is essential to my growth.",
      details: [
        "Genres: Fantasy, Sci-Fi, Technical Documentation, Self-improvement",
        "Love both physical books and digital reading",
        "Always have multiple books in progress",
        "Enjoy discussing books and sharing recommendations"
      ],
      image: "/api/placeholder/600/400",
      color: "from-green-500 to-teal-600"
    }
  ];

  const stats = [
    { icon: <Heart className="w-6 h-6" />, label: "Years of Gaming", value: "10+" },
    { icon: <Palette className="w-6 h-6" />, label: "Artworks Created", value: "50+" },
    { icon: <Book className="w-6 h-6" />, label: "Books Read", value: "100+" },
    { icon: <Star className="w-6 h-6" />, label: "Creative Projects", value: "25+" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-accent/10 to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-foreground mb-6">
              My Passions
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Beyond coding and technology, these are the creative pursuits and hobbies that inspire me, 
              fuel my imagination, and keep me balanced in life.
            </p>
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full text-accent mb-2 mx-auto">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Passions */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {passions.map((passion, index) => (
              <div key={index} className={`${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} lg:flex lg:items-center lg:gap-16`}>
                <div className="lg:w-1/2 mb-8 lg:mb-0">
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${passion.color} rounded-2xl blur-2xl opacity-20`}></div>
                    <img
                      src={passion.image}
                      alt={passion.title}
                      className="relative w-full h-80 object-cover rounded-2xl border border-border"
                    />
                  </div>
                </div>
                
                <div className="lg:w-1/2">
                  <div className="flex items-center mb-6">
                    <div className={`p-4 bg-gradient-to-r ${passion.color} rounded-2xl text-white mr-4`}>
                      {passion.icon}
                    </div>
                    <h2 className="text-3xl font-bold text-foreground">
                      {passion.title}
                    </h2>
                  </div>
                  
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {passion.description}
                  </p>
                  
                  <div className="space-y-3">
                    {passion.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <p className="text-foreground">{detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-card">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Let's Connect Over Shared Interests
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Do you share any of these passions? I'd love to hear about your creative projects, 
            favorite games, or book recommendations!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center justify-center">
              Get In Touch
              <ExternalLink className="w-4 h-4 ml-2" />
            </button>
            <button className="px-8 py-3 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors">
              View My Work
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PassionsPage;