import { Flame, Heart, Zap, Target, Users, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import classesImage from "@/assets/classes-hero.jpg";

const Classes = () => {
  const classes = [
    {
      icon: Flame,
      name: "HIIT Training",
      description: "High-intensity interval training for maximum calorie burn",
      duration: "45 min",
      intensity: "High",
      image: classesImage,
    },
    {
      icon: Heart,
      name: "Yoga Flow",
      description: "Build flexibility, balance, and inner peace",
      duration: "60 min",
      intensity: "Low",
      image: classesImage,
    },
    {
      icon: Zap,
      name: "Strength Training",
      description: "Build muscle and increase overall strength",
      duration: "50 min",
      intensity: "Medium",
      image: classesImage,
    },
    {
      icon: Target,
      name: "CrossFit",
      description: "Functional fitness for peak performance",
      duration: "55 min",
      intensity: "High",
      image: classesImage,
    },
    {
      icon: Users,
      name: "Group Cardio",
      description: "High-energy cardio sessions with motivating music",
      duration: "40 min",
      intensity: "Medium",
      image: classesImage,
    },
    {
      icon: Timer,
      name: "Boxing",
      description: "Combat training for fitness and self-defense",
      duration: "45 min",
      intensity: "High",
      image: classesImage,
    },
  ];

  return (
    <section id="classes" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <span className="text-primary font-semibold">Our Classes</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Choose Your
            <span className="text-gradient block">Challenge</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From beginners to athletes, we have the perfect class to match your fitness level and goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((classItem, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden card-shadow hover:elevated-shadow transition-all duration-500 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={classItem.image}
                  alt={classItem.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80"></div>
                <div className="absolute top-4 left-4 p-3 bg-primary/90 rounded-lg">
                  <classItem.icon className="h-6 w-6 text-white" />
                </div>
                <div className="absolute top-4 right-4 px-3 py-1 bg-background/90 rounded-full text-xs font-semibold">
                  {classItem.intensity}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {classItem.name}
                </h3>
                <p className="text-muted-foreground mb-4">{classItem.description}</p>
                
                <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Timer className="h-4 w-4 text-primary" />
                    <span>{classItem.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-primary" />
                    <span>Max 15</span>
                  </div>
                </div>

                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                  Book Class
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Classes;
