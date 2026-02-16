import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Quote, Globe, Film, Trophy, Users } from "lucide-react";
import { festivals, testimonials } from "@/lib/mockData";
import FestivalSlider from "@/components/FestivalSlider";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { SignUpButton } from "@clerk/clerk-react";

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
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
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

        <div className="container relative z-10 py-24 md:py-36">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white">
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

      {/* ================= 3 FEATURES ================= */}
      <section className="container py-20">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold">
              Discover Amazing Festivals
            </h2>
            <p className="text-muted-foreground">
              Browse thousands of the world's top film festivals.
            </p>
            <Link
              to="/browse"
              className="inline-flex items-center text-accent font-semibold text-sm hover:underline"
            >
              Learn More <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold">
              Smart & Easy Submissions
            </h2>
            <p className="text-muted-foreground">
              Add your project then click to submit. Simple and fast.
            </p>

            {/* ✅ CLERK SIGNUP MODAL */}
            <SignUpButton mode="modal">
              <button className="inline-flex items-center text-accent font-semibold text-sm hover:underline">
                Start Submitting <ArrowRight className="ml-1 h-4 w-4" />
              </button>
            </SignUpButton>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold">
              Game Changing for Festivals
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

      {/* ================= FEATURED FESTIVALS ================= */}
      <section className="container py-20 space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl md:text-4xl font-display font-bold">
            Featured Festivals
          </h2>
          <p className="text-muted-foreground">
            Explore top festivals accepting submissions now
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredFestivals.map((festival) => (
            <Link key={festival.id} to={`/browse/${festival.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img
                    src={festival.image}
                    alt={festival.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-5 space-y-3">
                  <h3 className="font-semibold text-lg">{festival.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {festival.location}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="container relative z-10 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
            Ready to Share Your Story?
          </h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto">
            Join 500,000+ filmmakers submitting worldwide.
          </p>

          {/* ✅ CLERK SIGNUP MODAL */}
          <SignUpButton mode="modal">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg px-10 py-6"
            >
              Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </SignUpButton>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
