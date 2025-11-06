"use client";
import * as React from "react";

import { Link } from "next-view-transitions";

import { useInView, useAnimation, motion } from "motion/react";
import {
  BASE_TRANSITION,
  revealAnimationVariants,
} from "@/src/utils/animation";

const HomeHero: React.FC = () => {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  React.useEffect(() => {
    if (isInView) {
      controls.start("visible").catch((err) => {
        console.log(err);
      });
    }
  }, [controls, isInView]);

  return (
    <section className="pt-[211px] pb-[170px] grid place-content-center">
      <div ref={ref} className="flex flex-col justify-center items-center">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={revealAnimationVariants}
          transition={{ delay: 0, ...BASE_TRANSITION }}
          className="flex items-center mb-[30px] bg-[#111111] rounded-full py-[2.5px] px-[3px]"
        >
          <span className="bg-[#2563EB1A] rounded-full font-mono text-xs leading-4 tracking-tight text-[#3E7BFF] py-1 px-2 mr-[5px]">
            NEW
          </span>
          <span className="font-mono text-xs leading-[18px] text-mono pr-2 py-[3px]">
            CHECKOUT&nbsp; OUR &nbsp;COURSES
          </span>
          <span className="pr-[9px]">
            <svg
              width="5"
              height="9"
              viewBox="0 0 5 9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0.5 1L3.5 4.5L0.5 8" stroke="#C6C6C6" />
            </svg>
          </span>
        </motion.div>
        <motion.h1
          initial="hidden"
          animate={controls}
          variants={revealAnimationVariants}
          transition={{ delay: 0.1, ...BASE_TRANSITION }}
          className="max-w-[700px] text-[40px] font-medium tracking-tight leading-12 text-center text-white mb-[19px]"
        >
          Become a Data Engineer.
          <br /> Learn by doing. Get hired. For real.
        </motion.h1>
        <motion.p
          initial="hidden"
          animate={controls}
          variants={revealAnimationVariants}
          transition={{ delay: 0.2, ...BASE_TRANSITION }}
          className="text-lg max-w-[440px] font-[350] leading-[28px] tracking-tight text-center text-[#cacaca] mb-7"
        >
          We help you start your data engineering career from 0 to 1 with
          courses and tools in one platform
        </motion.p>
        <motion.div
          initial="hidden"
          animate={controls}
          variants={revealAnimationVariants}
          transition={{ delay: 0.3, ...BASE_TRANSITION }}
          className="flex gap-3"
        >
          <Link
            href={""}
            className="flex text-white bg-primary transition-colors hover:bg-[#1C449A] focus:bg-[#1C449A] outline-hidden tracking-tight leading-5 px-4 py-2.5"
          >
            Explore course
          </Link>
          <Link
            href={""}
            className="flex text-white bg-background-secondary transition-colors hover:bg-[#333333] focus:bg-[#333333] outline-hidden tracking-tight leading-5 px-4 py-2.5"
          >
            Try platform
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeHero;
