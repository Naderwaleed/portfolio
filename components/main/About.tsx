"use client";
import React from "react";
import { aboutParagraphs, aboutQuote } from "@/constants";
import Image from "next/image";

import { motion } from "framer-motion";
import { slideInFromBottom, slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils/motion";
import { InView } from "react-intersection-observer";

const About = () => {
    return (
        <section
            id="about"
            className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-24"
        >
            <div className="relative z-[25] mb-14 w-auto h-auto">
                <InView triggerOnce={false}>
                    {({ inView, ref }) => (
                        <motion.div
                            ref={ref}
                            initial="hidden"
                            animate={inView ? "visible" : "hidden"}
                            variants={slideInFromTop}
                            className="text-center text-[40px] font-medium text-gray-200 z-50"
                        >
                            About
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                                {" "}
                                Me{" "}
                            </span>
                        </motion.div>
                    )}
                </InView>
            </div>

            <div className="relative z-[20] flex w-full max-w-5xl flex-col items-center justify-start">
                <InView triggerOnce={false}>
                    {({ inView, ref }) => (
                        <motion.div
                            ref={ref}
                            initial="hidden"
                            animate={inView ? "visible" : "hidden"}
                            variants={slideInFromLeft(0.5)}
                            className="flex flex-col items-center w-auto h-auto rounded-full overflow-hidden border-[6px] border-[#7042f88b] bg-gradient-to-r from-purple-500 to-cyan-500"
                        >
                            <Image
                                src="/photo.png"
                                alt="profile"
                                width={250}
                                height={250}
                                className="h-[250px] w-[250px] object-cover"
                            />
                        </motion.div>
                    )}
                </InView>

                <InView triggerOnce={false}>
                    {({ inView, ref }) => (
                        <motion.div
                            ref={ref}
                            initial="hidden"
                            animate={inView ? "visible" : "hidden"}
                            variants={slideInFromRight(0.5)}
                            className="Welcome-box px-[15px] py-[8px] z-[20] brder my-[20px] border-[#7042f88b] opacity-[0.9]"
                        >
                            <h1 className="Welcome-text text-[20px] font-bold">
                                Nader Waleed Mohamed
                            </h1>
                        </motion.div>
                    )}
                </InView>

                {aboutParagraphs.map((paragraph) => (
                    <InView triggerOnce={false} key={paragraph}>
                        {({ inView, ref }) => (
                            <motion.div
                                ref={ref}
                                initial="hidden"
                                animate={inView ? "visible" : "hidden"}
                            variants={slideInFromBottom}
                            className="Welcome-box px-[15px] w-[90%] md:w-3/4 py-[8px] z-[20] brder mb-[20px] border-[#7042f88b] opacity-[0.9]"
                            >
                                <h1 className="Welcome-text text-[16px] w-full text-justify leading-8">
                                    {paragraph}
                                </h1>
                            </motion.div>
                        )}
                    </InView>
                ))}
            </div>
            <div className="relative z-[20] mt-6 px-[5px]">
                <div className="cursive text-[20px] font-medium text-center text-gray-300">
                    {aboutQuote}
                </div>
            </div>

            <div className="pointer-events-none absolute top-[70px] hidden w-full items-start justify-center md:flex">
                <video
                    loop
                    muted
                    autoPlay
                    playsInline
                    preload="false"
                    className="h-full"
                    src="/encryption.webm/"
                />
            </div>
        </section>
    );
};

export default About;
