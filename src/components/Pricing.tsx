import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "49",
      description: "Perfect for beginners",
      features: [
        "Access to gym facilities",
        "Standard equipment",
        "Locker room access",
        "Mobile app access",
      ],
      popular: false,
    },
    {
      name: "Premium",
      price: "99",
      description: "Most popular choice",
      features: [
        "All Basic features",
        "Unlimited group classes",
        "Personal trainer session (1/month)",
        "Nutrition consultation",
        "Priority booking",
        "Guest passes (2/month)",
      ],
      popular: true,
    },
    {
      name: "Elite",
      price: "149",
      description: "For serious athletes",
      features: [
        "All Premium features",
        "Personal trainer sessions (4/month)",
        "Advanced equipment access",
        "Recovery room access",
        "Meal planning",
        "Private locker",
        "Unlimited guest passes",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <span className="text-primary font-semibold">Membership Plans</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Choose Your
            <span className="text-gradient block">Perfect Plan</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible membership options designed to fit your lifestyle and fitness goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-2xl p-8 card-shadow hover:elevated-shadow transition-all duration-500 hover:-translate-y-2 animate-fade-in ${
                plan.popular ? "border-2 border-primary scale-105" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-pink-500 rounded-full flex items-center gap-1 animate-glow-pulse">
                  <Star className="h-4 w-4 fill-white text-white" />
                  <span className="text-sm font-bold text-white">Most Popular</span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-black text-gradient">${plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "hero" : "outline"}
                className="w-full"
                size="lg"
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12">
          All memberships include a 7-day money-back guarantee. No long-term commitment required.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
