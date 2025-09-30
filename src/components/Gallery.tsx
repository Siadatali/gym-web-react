import heroImage from "@/assets/hero-gym.jpg";
import classesImage from "@/assets/classes-hero.jpg";
import trainerImage from "@/assets/trainer.jpg";

const Gallery = () => {
  const images = [
    { src: heroImage, title: "State-of-the-art Equipment" },
    { src: classesImage, title: "Group Training Sessions" },
    { src: trainerImage, title: "Personal Training" },
    { src: heroImage, title: "Modern Facilities" },
    { src: classesImage, title: "Dynamic Classes" },
    { src: trainerImage, title: "Expert Guidance" },
  ];

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <span className="text-primary font-semibold">Gallery</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Experience
            <span className="text-gradient block">FitCore</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Take a look at our world-class facilities and vibrant community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl card-shadow hover:elevated-shadow transition-all duration-500 aspect-square animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-xl font-bold text-white">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
