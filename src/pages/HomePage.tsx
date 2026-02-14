import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Quote, Globe, Film, Trophy, Users } from "lucide-react";
import { festivals, testimonials } from "@/lib/mockData";
import heroBg from "@/assets/hero-bg.jpg";
import FestivalSlider from "@/components/FestivalSlider";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import hero1 from "@/assets/hero-bg.jpg";
import hero2 from "@/assets/m-1.jpg";
import hero3 from "@/assets/m-3.jpg";

const HomePage = () => {
  const featuredFestivals = festivals.filter((f) => f.featured);

  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);

  const heroImages = [hero1, hero2, hero3];

  return (
    <div>
      {/* Full-bleed Hero with background image */}
      {/* <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <img
          src={heroBg}
          alt="Cinematic hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="container relative z-10 py-24 md:py-36">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight text-white">
              Easy Submitting
            </h1>
            <p className="text-xl md:text-2xl text-white/80">
              The world's #1 way to enter film festivals and screenplay contests
            </p>
            <Link to="/browse">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg px-10 py-6 rounded-md"
              >
                Browse Festivals
              </Button>
            </Link>
          </div>
        </div>
      </section> */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Slider */}
        <div ref={emblaRef} className="absolute inset-0 overflow-hidden">
          <div className="flex h-full">
            {heroImages.map((img, index) => (
              <div key={index} className="flex-[0_0_100%] relative">
                <img
                  src={img}
                  alt="Hero Slide"
                  className="w-full h-[85vh] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
              </div>
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 py-24 md:py-36">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight text-white">
              Mumba Festival 2026
            </h1>
            <p className="text-xl md:text-2xl text-white/80">
              The world's #1 way to enter film festivals and screenplay contests
            </p>
            <Link to="/browse">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg px-10 py-6 rounded-md"
              >
                Browse Festivals
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <FestivalSlider />

      {/* Festival Logos / Trust Banner */}
      <section className="border-b bg-background">
        <div className="container py-6">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 opacity-60">
            {festivals.slice(0, 6).map((f) => (
              <span
                key={f.id}
                className="text-xs md:text-sm font-semibold tracking-widest uppercase text-foreground whitespace-nowrap"
              >
                {f.name}
              </span>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4 font-medium">
            Home of the Industry's Top Festivals and Filmmakers
          </p>
        </div>
      </section>

      {/* 3-Column Feature Cards */}
      <section className="container py-20">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground leading-tight">
              Discover Amazing
              <br />
              Festivals
            </h2>
            <p className="text-muted-foreground">
              Browse thousands of the world's top film festivals and contests.
            </p>
            <Link
              to="/browse"
              className="inline-flex items-center text-accent font-semibold text-sm hover:underline"
            >
              Learn More <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground leading-tight">
              The Smart and Easy
              <br />
              Way to Submit
            </h2>
            <p className="text-muted-foreground">
              Add your project then click to submit. Simple and fast.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center text-accent font-semibold text-sm hover:underline"
            >
              Start Submitting <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground leading-tight">
              Game Changing for
              <br />
              Festivals & Contests
            </h2>
            <p className="text-muted-foreground">
              Receive entries, sell tickets, promote and manage your event.
            </p>
            <Link
              to="/how-it-works"
              className="inline-flex items-center text-accent font-semibold text-sm hover:underline"
            >
              Why Mumba Festival <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials with background */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="container relative z-10 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
              Happy Filmmakers,
              <br />
              Happy Festivals
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card
                key={i}
                className="bg-primary-foreground/10 border-primary-foreground/20 backdrop-blur-sm p-6 space-y-4"
              >
                <Quote className="h-5 w-5 text-accent" />
                <p className="text-sm text-primary-foreground/90 italic leading-relaxed">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-primary-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-primary-foreground/70">
                      {t.role}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-background border-b">
        <div className="container py-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: Globe, stat: "12,000+", label: "Festivals" },
            { icon: Film, stat: "500K+", label: "Filmmakers" },
            { icon: Trophy, stat: "1M+", label: "Submissions" },
            { icon: Users, stat: "150+", label: "Countries" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-2">
              <item.icon className="h-6 w-6 text-accent" />
              <span className="text-3xl md:text-4xl font-bold font-display text-foreground">
                {item.stat}
              </span>
              <span className="text-sm text-muted-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Festivals */}
      <section className="container py-20 space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Featured Festivals
          </h2>
          <p className="text-muted-foreground">
            Explore top film festivals accepting submissions now
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredFestivals.map((festival) => (
            <Link key={festival.id} to={`/browse/${festival.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                <div className="h-48 overflow-hidden">
                  <img
                    src={festival.image}
                    alt={festival.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5 space-y-3">
                  <h3 className="font-display font-semibold text-lg text-foreground">
                    {festival.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {festival.location}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Deadline:{" "}
                      {new Date(festival.deadline).toLocaleDateString()}
                    </span>
                    <span className="text-xs font-semibold text-accent">
                      {festival.fee}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="text-center pt-4">
          <Link to="/browse">
            <Button variant="outline" size="lg">
              View All Festivals <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="container relative z-10 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
            Ready to Share Your Story?
          </h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto">
            Join 500,000+ filmmakers submitting to festivals worldwide.
          </p>
          <Link to="/signup">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg px-10 py-6"
            >
              Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
