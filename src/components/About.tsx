import { useEffect, useState } from "react";
import { Award, Users, Dumbbell, Heart } from "lucide-react";
import trainerImage from "@/assets/trainer.jpg";

const About = () => {
  const [counters, setCounters] = useState({
    years: 0,
    trainers: 0,
    members: 0,
    classes: 0,
  });

  useEffect(() => {
    const duration = 2000;
    const targets = { years: 15, trainers: 50, members: 10000, classes: 100 };
    const increment = 50;
    
    const timer = setInterval(() => {
      setCounters((prev) => {
        const newCounters = { ...prev };
        let allComplete = true;

        Object.keys(targets).forEach((key) => {
          const target = targets[key as keyof typeof targets];
          const current = prev[key as keyof typeof prev];
          if (current < target) {
            allComplete = false;
            const step = Math.ceil(target / (duration / increment));
            newCounters[key as keyof typeof newCounters] = Math.min(current + step, target);
          }
        });

        if (allComplete) {
          clearInterval(timer);
        }
        return newCounters;
      });
    }, increment);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    { icon: Award, label: "Years of Excellence", value: counters.years, suffix: "+" },
    { icon: Users, label: "Expert Trainers", value: counters.trainers, suffix: "+" },
    { icon: Dumbbell, label: "Active Members", value: counters.members.toLocaleString(), suffix: "+" },
    { icon: Heart, label: "Group Classes", value: counters.classes, suffix: "+" },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden card-shadow">
              <img
                src={trainerImage}
                alt="Professional trainer"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-primary/20 rounded-full blur-3xl -z-10"></div>
          </div>

          {/* Content Side */}
          <div className="animate-fade-in-up">
            <div className="inline-block mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
              <span className="text-primary font-semibold">About FitCore</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Building Stronger
              <span className="text-gradient block">Communities</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6">
              For over 15 years, FitCore has been at the forefront of fitness innovation, 
              helping thousands transform their lives through expert training and state-of-the-art facilities.
            </p>

            <p className="text-lg text-muted-foreground mb-8">
              Our mission is simple: provide world-class fitness experiences that inspire, 
              challenge, and support every member on their unique journey to better health.
            </p>

            {/* Animated Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl card-shadow hover:elevated-shadow transition-all duration-300 hover:-translate-y-1 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <stat.icon className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-3xl font-black text-gradient mb-1">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
