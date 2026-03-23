"use client";

import React from "react";
import { motion } from "framer-motion";
import { InView } from "react-intersection-observer";
import { services } from "@/constants";
import { slideInFromRight, slideInFromTop } from "@/utils/motion";
import { HiOutlineShieldCheck } from "react-icons/hi";

const Services = () => {
    return (
        <section
            id="services"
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
                        Services
                    </motion.div>
                )}
            </InView>

            <div className="w-full max-w-6xl mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {services.map((service, index) => (
                    <InView triggerOnce={false} key={service}>
                        {({ inView, ref }) => (
                            <motion.article
                                ref={ref}
                                initial="hidden"
                                animate={inView ? "visible" : "hidden"}
                                variants={slideInFromRight(0.3 + index * 0.08)}
                                className="rounded-md text-white py-[18px] px-[20px] border border-[#7042f88b] opacity-[0.95] bg-[#0300145e]"
                            >
                                <HiOutlineShieldCheck className="text-3xl text-[#b49bff]" />
                                <h3 className="text-xl font-semibold mt-4">{service}</h3>
                                <p className="text-gray-300 mt-3">
                                    Practical defensive support focused on visibility, analysis, and structured security execution.
                                </p>
                            </motion.article>
                        )}
                    </InView>
                ))}
            </div>
        </section>
    );
};

export default Services;
