import { EDUCATION } from "../constants";
import { motion } from "framer-motion";

const Education = () => {
 
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
      staggerChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, x: -100 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="pb-4">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="mt-20 mb-12 text-center text-4xl"
      >
        Education
      </motion.h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {EDUCATION.map((edu, index) => (
          <motion.div
            key={index}
            variants={item}
            className="mb-8 flex flex-wrap lg:justify-center"
          >
            <div className="w-full max-w-xl lg:w-3/4">
              <h3 className="mb-2 font-semibold text-2xl">{edu.degree}</h3>
              <p className="text-lg font-medium text-stone-300">
                {edu.institution} |{" "}
                <span className="text-stone-400">{edu.year}</span>
              </p>
              <p className="mb-4 text-stone-400">{edu.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Education;
