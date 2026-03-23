"use client";

import React from "react";
import { motion } from "framer-motion";
import { InView } from "react-intersection-observer";
import { experiences } from "@/constants";
import { slideInFromLeft, slideInFromTop } from "@/utils/motion";

const Experience = () => {
    return (
        <section
            id="experience"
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
                        Experience
                    </motion.div>
                )}
            </InView>

            <div className="w-full max-w-5xl mt-10 grid gap-5">
                {experiences.map((experience, index) => (
                    <InView triggerOnce={false} key={experience.organization}>
                        {({ inView, ref }) => (
                            <motion.article
                                ref={ref}
                                initial="hidden"
                                animate={inView ? "visible" : "hidden"}
                                variants={slideInFromLeft(0.4 + index * 0.1)}
                                className="rounded-md text-white py-[18px] px-[20px] border border-[#7042f88b] opacity-[0.95] bg-[#0300145e]"
                            >
                                <h3 className="text-2xl font-semibold text-white">
                                    {experience.title}
                                </h3>
                                <p className="text-gray-300 mt-2">
                                    {experience.organization}
                                </p>
                                <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-300">
                                    {experience.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            </motion.article>
                        )}
                    </InView>
                ))}
            </div>
        </section>
    );
};

export default Experience;
