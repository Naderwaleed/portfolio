"use client";

import React from "react";
import { motion } from "framer-motion";
import { InView } from "react-intersection-observer";
import { achievements, certifications } from "@/constants";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils/motion";

const Achievements = () => {
    return (
        <section
            id="achievements"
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
                        Achievements & Certifications
                    </motion.div>
                )}
            </InView>

            <div className="w-full max-w-6xl mt-10 grid grid-cols-1 xl:grid-cols-2 gap-5">
                <InView triggerOnce={false}>
                    {({ inView, ref }) => (
                        <motion.article
                            ref={ref}
                            initial="hidden"
                            animate={inView ? "visible" : "hidden"}
                            variants={slideInFromLeft(0.5)}
                            className="rounded-md text-white py-[18px] px-[20px] border border-[#7042f88b] opacity-[0.95] bg-[#0300145e]"
                        >
                            <h3 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                                Achievements
                            </h3>
                            <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-300">
                                {achievements.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </motion.article>
                    )}
                </InView>

                <InView triggerOnce={false}>
                    {({ inView, ref }) => (
                        <motion.article
                            ref={ref}
                            initial="hidden"
                            animate={inView ? "visible" : "hidden"}
                            variants={slideInFromRight(0.5)}
                            className="rounded-md text-white py-[18px] px-[20px] border border-[#7042f88b] opacity-[0.95] bg-[#0300145e]"
                        >
                            <h3 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                                Certifications
                            </h3>
                            <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-300">
                                {certifications.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </motion.article>
                    )}
                </InView>
            </div>
        </section>
    );
};

export default Achievements;
