import React, { useState } from "react";
import { Tilt } from "react-tilt";
import { motion, AnimatePresence } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  subtitle,
  description,
  tags,
  image,
  source_code_link,
  live_link,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className='w-full sm:w-[350px] flex-shrink-0'
    >
      <Tilt
        options={{
          max: 25,
          scale: 1.02,
          speed: 400,
        }}
        className='bg-tertiary p-5 rounded-2xl w-full h-full flex flex-col justify-between border border-white/5 shadow-xl hover:shadow-[#915EFF]/20 transition-all duration-300'
      >
        <div>
          {/* Project Image & Floating Action Links */}
          <div className='relative w-full h-[220px] overflow-hidden rounded-2xl group'>
            <img
              src={image}
              alt={name}
              className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
            />

            {/* Subtle overlay gradient */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity' />

            {/* Quick action buttons in top-right corner */}
            <div className='absolute top-3 right-3 flex items-center gap-2 z-10'>
              {/* Live Demo Link Button */}
              {live_link && (
                <button
                  type='button'
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(live_link, "_blank");
                  }}
                  title='Open Live Demo'
                  className='bg-[#915EFF] hover:bg-[#804bee] text-white w-9 h-9 rounded-full flex justify-center items-center shadow-lg hover:scale-110 transition-all cursor-pointer'
                >
                  <i className='bx bx-link-external text-[18px]'></i>
                </button>
              )}

              {/* GitHub Source Code Link Button */}
              {source_code_link && (
                <button
                  type='button'
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(source_code_link, "_blank");
                  }}
                  title='View Source Code'
                  className='black-gradient hover:bg-black/90 w-9 h-9 rounded-full flex justify-center items-center shadow-lg hover:scale-110 transition-all cursor-pointer'
                >
                  <img
                    src={github}
                    alt='source code'
                    className='w-1/2 h-1/2 object-contain'
                  />
                </button>
              )}
            </div>

            {/* Live demo pill badge in bottom-left */}
            {live_link && (
              <a
                href={live_link}
                target='_blank'
                rel='noopener noreferrer'
                className='absolute bottom-3 left-3 bg-black/70 hover:bg-[#915EFF] backdrop-blur-sm px-3 py-1 rounded-full text-[12px] font-medium text-white flex items-center gap-1.5 transition-colors'
              >
                <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse' />
                Live Demo
              </a>
            )}
          </div>

          {/* Project Details */}
          <div className='mt-4'>
            <div className='flex items-baseline justify-between gap-2'>
              <h3
                onClick={() => live_link && window.open(live_link, "_blank")}
                className={`text-white font-bold text-[22px] tracking-wide hover:text-[#915EFF] transition-colors ${
                  live_link ? "cursor-pointer" : ""
                }`}
              >
                {name}
              </h3>
            </div>

            {subtitle && (
              <p className='text-xs font-semibold uppercase tracking-wider text-[#915EFF] mt-1'>
                {subtitle}
              </p>
            )}

            <p className='mt-2.5 text-secondary text-[13.5px] leading-relaxed line-clamp-4'>
              {description}
            </p>
          </div>
        </div>

        {/* Tech Tags */}
        <div className='mt-4 pt-3 border-t border-white/5 flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <span
              key={`${name}-${tag.name}`}
              className={`text-[12px] font-medium ${tag.color}`}
            >
              #{tag.name}
            </span>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerView = 3;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % projects.length);
  };

  // Generate the window of 3 projects to display
  const visibleProjects = Array.from({
    length: Math.min(itemsPerView, projects.length),
  }).map((_, i) => {
    const projectIndex = (startIndex + i) % projects.length;
    return {
      ...projects[projectIndex],
      carouselKey: `${projects[projectIndex].name}-${startIndex}-${i}`,
      index: i,
    };
  });

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Following projects showcase my skills and experience through
          real-world production examples. Each project includes direct live
          demo links and source code repositories, highlighting expertise in AI
          systems, RAG pipelines, full-stack architecture, and accessible design.
        </motion.p>
      </div>

      {/* Projects Slider Container with < > buttons on both sides */}
      <div className='mt-14 relative flex items-center justify-center w-full'>
        {/* Left "<" Button */}
        <button
          type='button'
          onClick={handlePrev}
          aria-label='Previous Projects'
          className='absolute -left-3 sm:-left-6 lg:-left-12 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-tertiary/90 hover:bg-[#915EFF] text-white border border-white/10 hover:border-[#915EFF] flex items-center justify-center shadow-xl hover:shadow-[#915EFF]/50 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer backdrop-blur-md'
        >
          <i className='bx bx-chevron-left text-[28px] sm:text-[34px] leading-none'></i>
        </button>

        {/* 3 Visible Cards Carousel Grid */}
        <div className='w-full flex justify-center items-stretch gap-6 overflow-hidden px-2 py-4'>
          <AnimatePresence mode='popLayout'>
            {visibleProjects.map((project) => (
              <ProjectCard key={project.carouselKey} {...project} />
            ))}
          </AnimatePresence>
        </div>

        {/* Right ">" Button */}
        <button
          type='button'
          onClick={handleNext}
          aria-label='Next Projects'
          className='absolute -right-3 sm:-right-6 lg:-right-12 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-tertiary/90 hover:bg-[#915EFF] text-white border border-white/10 hover:border-[#915EFF] flex items-center justify-center shadow-xl hover:shadow-[#915EFF]/50 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer backdrop-blur-md'
        >
          <i className='bx bx-chevron-right text-[28px] sm:text-[34px] leading-none'></i>
        </button>
      </div>

      {/* Pagination indicators and counter */}
      <div className='mt-8 flex flex-col items-center gap-3'>
        <div className='flex justify-center items-center gap-2'>
          {projects.map((proj, idx) => {
            const isActive = idx === startIndex;
            return (
              <button
                key={`dot-${proj.name}`}
                type='button'
                onClick={() => setStartIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  isActive
                    ? "w-8 h-2.5 bg-[#915EFF] shadow-md shadow-[#915EFF]/50"
                    : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            );
          })}
        </div>
        <p className='text-xs text-secondary font-mono tracking-wider'>
          Showing 3 at a time • {startIndex + 1} of {projects.length}
        </p>
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");
