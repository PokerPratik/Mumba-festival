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
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
    },
    [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
      }),
    ],
  );

  return (
    <section className="bg-background border-b py-14">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-2xl font-bold mb-10">
          Explore Top Film Festivals
        </h2>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {slides.map((title, index) => (
              <div key={index} className="flex-[0_0_320px] flex-shrink-0">
                <div className="px-4">
                  <div
                    className="
              h-[180px]
              flex flex-col justify-center items-center
              rounded-2xl
              bg-rose-100
              border border-border
              shadow-sm
              text-center
              transition-all duration-300
              hover:-translate-y-2
              hover:shadow-xl
            "
                  >
                    <p className="text-base font-semibold uppercase leading-tight px-4">
                      {title}
                    </p>

                    <span className="mt-4 text-sm text-muted-foreground hover:text-accent transition">
                      Submit Your Film →
                    </span>
                  </div>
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
