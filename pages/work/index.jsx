import { useState } from "react";
import { motion } from "framer-motion";

import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
import WorkSlider from "../../components/WorkSlider";
import FeaturedProject from "../../components/FeaturedProject";
import { fadeIn } from "../../variants";

const Work = () => {
  const [showFeatured, setShowFeatured] = useState(false);
  return (
    <div className="min-h-screen bg-primary/30 py-36 flex items-center overflow-y-auto scrollbar-thin scrollbar-thumb-accent scrollbar-track-white/10">
      <Circles />
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-x-8">
          {/* text */}
          <div className="text-center flex xl:w-[30vw] flex-col lg:text-left mb-4 xl:mb-0">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 xl:mt-12"
            >
              My work <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-4 max-w-[400px] mx-auto lg:mx-0 text-sm xl:text-base"
            >
              Here are some of the real-world solutions I've built, ranging from AI-driven predictive systems to full-stack platforms and gesture-controlled interfaces.
            </motion.p>
            <motion.button
              variants={fadeIn("up", 0.6)}
              initial="hidden"
              animate="show"
              exit="hidden"
              onClick={() => setShowFeatured(true)}
              className="w-max border border-accent rounded-full px-6 py-2 text-sm font-semibold text-accent hover:bg-accent hover:text-primary transition-all duration-300"
            >
              🚦 Research Details
            </motion.button>
          </div>

          {/* slider */}
          <motion.div
            variants={fadeIn("down", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full xl:max-w-[65%]"
          >
            <WorkSlider />
          </motion.div>
        </div>
        {/* Featured Project Modal */}
        <FeaturedProject isOpen={showFeatured} onClose={() => setShowFeatured(false)} />
      </div>
      <Bulb />
    </div>
  );
};

export default Work;
