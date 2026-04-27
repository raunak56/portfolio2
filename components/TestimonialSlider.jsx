import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonialData = [
  {
    image: "/nexgrid-logo.png",
    name: "Nexgrid Electrical",
    position: "Client",
    link: "https://www.nexgridelectrical.com",
    message:
      "Raunak delivered a clean, modern, and highly responsive website that perfectly represents our business. The user interface is intuitive, and the overall experience exceeded our expectations. He also handled SEO optimization and set up our Google Business presence, which has significantly improved our online visibility. Highly recommended for professional web development and digital solutions.",
    highlights: [
      "📈 Improved search visibility",
      "🌍 Increased online reach",
      "⚡ Fast-loading optimized website",
    ],
  },
];

const TestimonialSlider = () => {
  return (
    <Swiper
      navigation
      pagination={{
        clickable: true,
      }}
      modules={[Navigation, Pagination]}
      className="h-[400px]"
    >
      {testimonialData.map((person, i) => (
        <SwiperSlide key={i}>
          <div className="flex flex-col items-center md:flex-row gap-x-8 h-full px-16">
            {/* avatar, name, position */}
            <div className="w-full max-w-[300px] flex flex-col xl:justify-center items-center relative mx-auto xl:mx-0">
              <div className="flex flex-col justify-center text-center">
                {/* avatar */}
                <div className="mb-2 mx-auto">
                  <Image
                    src={person.image}
                    width={100}
                    height={100}
                    alt={person.name}
                  />
                </div>

                {/* name */}
                <div className="text-lg">{person.name}</div>

                {/* position */}
                <div className="text-[12px] uppercase font-extralight tracking-widest">
                  {person.position}
                  {person.link && (
                    <span>
                      {" - "}
                      <a href={person.link} target="_blank" rel="noopener noreferrer" className="lowercase hover:text-accent transition-all duration-300">
                        {person.link.replace("https://", "")}
                      </a>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* quote & message */}
            <div className="flex-1 flex flex-col justify-center before:w-[1px] xl:before:bg-white/20 xl:before:absolute xl:before:left-0 xl:before:h-[200px] relative xl:pl-20">
              {/* quote icon */}
              <div className="mb-4">
                <FaQuoteLeft
                  className="text-4xl xl:text-6xl text-white/20 mx-auto md:mx-0"
                  aria-aria-hidden
                />
              </div>

              {/* message */}
              <div className="xl:text-lg text-center md:text-left">
                {person.message}
                {person.highlights && (
                  <div className="mt-6 flex flex-col md:flex-row gap-x-6 gap-y-2 text-sm xl:text-base font-medium text-accent justify-center md:justify-start">
                    {person.highlights.map((highlight, index) => (
                      <span key={index}>{highlight}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TestimonialSlider;
