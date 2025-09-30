import { Calendar, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-gym.jpg";

const Blog = () => {
  const posts = [
    {
      title: "10 Essential Tips for Building Muscle Mass",
      excerpt: "Discover the proven strategies that will help you pack on lean muscle and transform your physique.",
      author: "Mike Thompson",
      date: "Mar 15, 2024",
      image: heroImage,
      category: "Training",
    },
    {
      title: "The Ultimate Guide to Nutrition for Athletes",
      excerpt: "Learn how to fuel your body properly for peak performance and optimal recovery.",
      author: "Sarah Johnson",
      date: "Mar 12, 2024",
      image: heroImage,
      category: "Nutrition",
    },
    {
      title: "Recovery Techniques Every Athlete Should Know",
      excerpt: "Master the art of recovery and maximize your training results with these expert tips.",
      author: "Alex Rodriguez",
      date: "Mar 10, 2024",
      image: heroImage,
      category: "Recovery",
    },
  ];

  return (
    <section id="blog" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <span className="text-primary font-semibold">Blog & Tips</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Latest
            <span className="text-gradient block">Fitness Insights</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert advice, training tips, and nutrition guides to help you reach your goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {posts.map((post, index) => (
            <article
              key={index}
              className="group bg-card rounded-2xl overflow-hidden card-shadow hover:elevated-shadow transition-all duration-500 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-primary rounded-full text-xs font-bold text-white">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{post.date}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">{post.excerpt}</p>

                <Button variant="ghost" className="p-0 h-auto group-hover:text-primary">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
