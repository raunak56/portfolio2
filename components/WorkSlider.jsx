import Image from "next/image";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const workSlides = {
  slides: [
    {
      images: [
        {
          title: "AI for Bharat",
          tag: "🚀 AI-Based Project",
          path: "/thumb1.jpg",
          link: "https://github.com/",
        },
        {
          title: "Smart Traffic System",
          tag: "🧠 Computer Vision",
          path: "/thumb2.jpg",
          link: "https://github.com/raunak56/traffic-ai.git",
        },
        {
          title: "VisuIndia",
          tag: "📊 Data Science",
          path: "/thumb3.jpg",
          link: "https://visuindia.netlify.app",
        },
        {
          title: "Alloc8AI",
          tag: "🏆 Hackathon Project",
          path: "/thumb4.jpg",
          link: "https://alloc8ai.netlify.app",
        },
      ],
    },
    {
      images: [
        {
          title: "Clinic Management",
          path: "/thumb4.jpg",
          link: "https://github.com/",
        },
        {
          title: "Portfolio",
          path: "/thumb1.jpg",
          link: "https://github.com/",
        },
        {
          title: "AI Dashboard",
          path: "/thumb2.jpg",
          link: "https://github.com/",
        },
        {
          title: "Other Project",
          path: "/thumb3.jpg",
          link: "https://github.com/",
        },
      ],
    },
  ],
};

const WorkSlider = () => {
  return (
    <Swiper
      spaceBetween={10}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination]}
      className="h-[280px] sm:h-[480px]"
    >
      {workSlides.slides.map((slide, i) => (
        <SwiperSlide key={i}>
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            {slide.images.map((image, imageI) => (
              <div
                className="relative rounded-lg overflow-hidden flex items-center justify-center group"
                key={imageI}
              >
                <div className="flex items-center justify-center relative overflow-hidden group">
                  {/* image */}
                  <Image
                    src={image.path}
                    alt={image.title}
                    width={500}
                    height={300}
                  />

                  {/* overlay gradient */}
                  <div
                    className="absolute inset-0 bg-gradient-to-l from-transparent via-[#e838cc] to-[#4a22bd] opacity-0 group-hover:opacity-80 transition-all duration-700"
                    aria-hidden
                  />

                  {/* title */}
                  <div className="absolute bottom-0 translate-y-full group-hover:-translate-y-10 group-hover:xl:-translate-y-20 transition-all duration-300 flex flex-col items-center">
                    {image.tag && (
                      <div className="text-[10px] sm:text-[12px] font-medium tracking-wide mb-1 text-accent bg-black/70 px-2 py-1 rounded-full uppercase text-center w-max">{image.tag}</div>
                    )}
                    <div className="text-[14px] font-bold tracking-wider mb-2 text-white bg-black/50 px-2 py-1 rounded text-center">{image.title}</div>
                    <Link
                      href={image.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center gap-x-2 text-[13px] tracking-[0.2em]"
                    >
                      {/* title part 1 */}
                      <div className="delay-100">VIEW</div>
                      {/* title part 2 */}
                      <div className="translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-150">
                        PROJECT
                      </div>
                      {/* icon */}
                      <div className="text-xl translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-150">
                        <BsArrowRight aria-hidden />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default WorkSlider;
