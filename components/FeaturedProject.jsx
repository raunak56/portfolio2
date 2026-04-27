import { motion, AnimatePresence } from "framer-motion";
import { fadeIn } from "../variants";
import { RxCross2 } from "react-icons/rx";

const FeaturedProject = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 xl:p-8">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative w-full max-w-5xl bg-[#1e1442] rounded-2xl overflow-y-auto max-h-[90vh] border border-white/20 shadow-2xl scrollbar-thin scrollbar-thumb-accent"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-3xl text-white/50 hover:text-accent transition-all duration-300 z-10"
            >
              <RxCross2 />
            </button>

            <div className="p-8 xl:p-12 flex flex-col gap-y-8">
              <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-y-4">
                <h3 className="text-3xl xl:text-4xl font-bold text-accent">
                  🚦 Smart Traffic Management System
                </h3>
                <div className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-medium border border-orange-500/30">
                  🟡 Status: In Development | Seeking Funding
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                {/* Left Column */}
                <div className="flex flex-col gap-y-8">
                  <div>
                    <h4 className="text-xl font-semibold mb-3 text-white flex items-center gap-2">
                      <span className="text-accent text-lg">🔸</span> Problem Statement
                    </h4>
                    <p className="text-white/70 leading-relaxed text-lg">
                      Urban traffic congestion leads to time loss, fuel wastage, and increased pollution. Current traffic systems lack real-time adaptability and predictive intelligence.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-3 text-white flex items-center gap-2">
                      <span className="text-accent text-lg">🔸</span> Your Solution
                    </h4>
                    <p className="text-white/70 leading-relaxed text-lg">
                      Designing an AI-powered smart traffic management system that uses real-time data and predictive analytics to dynamically optimize traffic flow and reduce congestion.
                    </p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-y-8">
                  <div>
                    <h4 className="text-xl font-semibold mb-3 text-white flex items-center gap-2">
                      <span className="text-accent text-lg">🔸</span> Key Features
                    </h4>
                    <ul className="list-none space-y-3 text-white/70 text-lg">
                      <li className="flex items-center gap-3">🚥 Adaptive traffic signal control</li>
                      <li className="flex items-center gap-3">📊 Traffic prediction models</li>
                      <li className="flex items-center gap-3">📡 IoT & CCTV integration</li>
                      <li className="flex items-center gap-3">🚗 Emergency vehicle priority</li>
                      <li className="flex items-center gap-3">🌍 Smart city scalability</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-3 text-white flex items-center gap-2">
                      <span className="text-accent text-lg">🔸</span> Tech Stack
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-white/70">
                      <div>
                        <p className="text-accent font-medium text-sm uppercase mb-1">AI & Vision</p>
                        <p>Python, TensorFlow, OpenCV</p>
                      </div>
                      <div>
                        <p className="text-accent font-medium text-sm uppercase mb-1">Backend</p>
                        <p>FastAPI, Node.js</p>
                      </div>
                      <div>
                        <p className="text-accent font-medium text-sm uppercase mb-1">Database</p>
                        <p>Firebase, MongoDB</p>
                      </div>
                      <div>
                        <p className="text-accent font-medium text-sm uppercase mb-1">Cloud</p>
                        <p>AWS / GCP</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-8 mt-4">
                <h4 className="text-xl font-semibold mb-4 text-white">🔸 Current Progress</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/20 text-center">
                    <p className="text-green-400 font-bold">✔ Research</p>
                    <p className="text-xs text-white/50">Completed</p>
                  </div>
                  <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/20 text-center">
                    <p className="text-green-400 font-bold">✔ Architecture</p>
                    <p className="text-xs text-white/50">Designed</p>
                  </div>
                  <div className="bg-orange-500/10 p-4 rounded-xl border border-orange-500/20 text-center animate-pulse">
                    <p className="text-orange-400 font-bold">🟡 Prototype</p>
                    <p className="text-xs text-white/50">In Progress</p>
                  </div>
                  <div className="bg-blue-500/10 p-4 rounded-xl border border-blue-500/20 text-center">
                    <p className="text-blue-400 font-bold">🔜 Funding</p>
                    <p className="text-xs text-white/50">Future Phase</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default FeaturedProject;
