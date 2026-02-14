import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const slides = [
  "Sundance Film Festival",
  "Cannes Film Festival",
  "Toronto International Film Festival",
  "Berlin International Film Festival",
  "Venice Film Festival",
  "Mumba International Film Festival",
];

const FestivalSlider: React.FC = () => {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 2500, stopOnInteraction: false }),
  ]);

  return (
    <section className="bg-background border-b py-14">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h2 className="text-center text-2xl font-bold mb-10">
          Explore Top Film Festivals
        </h2>

        {/* Slider */}
        <div className="overflow-hidden" ref={emblaRef}>
          {/* IMPORTANT: negative margin for proper spacing */}
          <div className="flex -ml-8">
            {slides.map((title, index) => (
              <div
                key={index}
                className="
                  flex-[0_0_300px]
                  ml-8
                  rounded-2xl
                  p-8
                  bg-rose-100
                  border border-border
                  text-center
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:shadow-xl
                  hover:border-accent
                "
              >
                <p className="text-base font-semibold tracking-wide uppercase">
                  {title}
                </p>

                <div className="mt-4 text-sm text-muted-foreground hover:text-accent transition">
                  Submit Your Film →
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FestivalSlider;
