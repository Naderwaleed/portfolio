"use client";

import React from "react";
import { motion } from "framer-motion";
import { InView } from "react-intersection-observer";
import { education } from "@/constants";
import { slideInFromLeft, slideInFromTop } from "@/utils/motion";

const Education = () => {
    return (
        <section
            id="education"
            className="flex flex-col items-center justify-center relative py-20 px-5"
        >
            <InView triggerOnce={false}>
                {({ inView, ref }) => (
                    <motion.div
                        ref={ref}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        variants={slideInFromTop}
                        className="text-[40px] pt-[5rem] pb-3 md:p-0 font-medium text-center text-gray-200 z-50"
                    >
                        Education
                    </motion.div>
                )}
            </InView>

            <InView triggerOnce={false}>
                {({ inView, ref }) => (
                    <motion.div
                        ref={ref}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        variants={slideInFromLeft(0.5)}
                        className="mt-10 w-full max-w-4xl rounded-md text-white py-[18px] px-[20px] border border-[#7042f88b] opacity-[0.95] bg-[#0300145e]"
                    >
                        <h2 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                            {education.degree} - {education.department}
                        </h2>
                        <p className="text-gray-300 mt-3">
                            {education.school} - {education.period}
                        </p>
                        <div className="flex flex-wrap gap-3 mt-6">
                            {education.focusAreas.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full border border-[#7042f88b] px-4 py-2 text-sm text-gray-200"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}
            </InView>
        </section>
    );
};

export default Education;
