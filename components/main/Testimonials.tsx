"use client";

import React from "react";
import { motion } from "framer-motion";
import { InView } from "react-intersection-observer";
import { testimonials } from "@/constants";
import { slideInFromTop } from "@/utils/motion";

const Testimonials = () => {
    return (
        <section
            id="testimonials"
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
                        Testimonials
                    </motion.div>
                )}
            </InView>

            <div className="w-full max-w-6xl mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {testimonials.map((testimonial) => (
                    <InView triggerOnce={false} key={testimonial.name}>
                        {({ inView, ref }) => (
                            <motion.article
                                ref={ref}
                                initial="hidden"
                                animate={inView ? "visible" : "hidden"}
                                variants={slideInFromTop}
                                className="rounded-md text-white py-[18px] px-[20px] border border-[#7042f88b] opacity-[0.95] bg-[#0300145e]"
                            >
                                <div className="text-4xl text-[#b49bff]">&quot;</div>
                                <p className="mt-4 text-gray-300 leading-7">
                                    {testimonial.quote}
                                </p>
                                <div className="mt-6 flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-black font-bold">
                                        {testimonial.initials}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">{testimonial.name}</h4>
                                        <span className="text-sm text-gray-400">
                                            {testimonial.role}
                                        </span>
                                    </div>
                                </div>
                            </motion.article>
                        )}
                    </InView>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
