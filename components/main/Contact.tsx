"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { InView } from "react-intersection-observer";
import {
    HiExternalLink,
    HiLocationMarker,
    HiMail,
    HiPhone,
    HiShieldCheck,
} from "react-icons/hi";
import { contactDetails } from "@/constants";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils/motion";

const Contact = () => {
    const formRef = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState("");
    const [isError, setIsError] = useState(false);

    const buildMessage = () => {
        const form = formRef.current;
        if (!form) return "";

        const formData = new FormData(form);
        return [
            `Name: ${String(formData.get("name") || "-")}`,
            `Email: ${String(formData.get("email") || "-")}`,
            `Project: ${String(formData.get("project") || "-")}`,
            `Message: ${String(formData.get("message") || "-")}`,
        ].join("\n");
    };

    const handleWhatsApp = () => {
        const message = encodeURIComponent(buildMessage());
        window.open(`https://wa.me/201287711694?text=${message}`, "_blank", "noopener,noreferrer");
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = formRef.current;
        if (!form) return;

        setStatus("Sending...");
        setIsError(false);

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json",
                },
            });

            if (!response.ok) {
                throw new Error("Form request failed");
            }

            form.reset();
            setStatus("Message sent successfully. I will get back to you soon.");
        } catch (error) {
            setStatus("Something went wrong. Please try again or use WhatsApp.");
            setIsError(true);
        }
    };

    const iconForLabel = (label: string) => {
        switch (label) {
            case "Email":
                return <HiMail className="text-xl text-[#b49bff]" />;
            case "Phone":
                return <HiPhone className="text-xl text-[#b49bff]" />;
            case "Location":
                return <HiLocationMarker className="text-xl text-[#b49bff]" />;
            default:
                return <HiExternalLink className="text-xl text-[#b49bff]" />;
        }
    };

    return (
        <section
            id="contact"
            className="relative flex flex-col items-center justify-center px-5 py-24"
        >
            <InView triggerOnce={false}>
                {({ inView, ref }) => (
                    <motion.div
                        ref={ref}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        variants={slideInFromTop}
                        className="mb-5 text-center text-[40px] font-medium text-gray-200 z-50"
                    >
                        Contact
                    </motion.div>
                )}
            </InView>

            <InView triggerOnce={false}>
                {({ inView, ref }) => (
                    <motion.p
                        ref={ref}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        variants={slideInFromTop}
                        className="max-w-2xl text-center text-base leading-7 text-gray-400"
                    >
                        Reach out for internships, junior SOC opportunities, security collaboration, or any project that
                        needs structured defensive thinking.
                    </motion.p>
                )}
            </InView>

            <div className="relative mt-12 grid w-full max-w-6xl grid-cols-1 gap-6 xl:grid-cols-[0.92fr_1.08fr]">
                <InView triggerOnce={false}>
                    {({ inView, ref }) => (
                        <motion.article
                            ref={ref}
                            initial="hidden"
                            animate={inView ? "visible" : "hidden"}
                            variants={slideInFromLeft(0.45)}
                            className="relative z-10 overflow-hidden rounded-[28px] border border-[#7042f88b] bg-[#050112cc] p-7 text-white shadow-[0_0_35px_rgba(112,66,248,0.16)]"
                        >
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(112,66,248,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.12),transparent_30%)]" />

                            <div className="relative z-10">
                                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7042f88b] bg-[#0b0322] px-4 py-2 text-sm text-gray-200">
                                    <HiShieldCheck className="text-[#b49bff]" />
                                    Secure contact channel
                                </div>

                                <h3 className="text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                                    Direct Line
                                </h3>
                                <p className="mt-4 max-w-md text-sm leading-7 text-gray-400">
                                    Fastest response is usually through email or WhatsApp. For internships and junior
                                    roles, include the role title and expected start date.
                                </p>

                                <div className="mt-8 space-y-4">
                                    {contactDetails.map((item) => (
                                        <div
                                            key={item.label}
                                            className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-4 transition duration-300 hover:border-[#7042f866] hover:bg-white/[0.05]"
                                        >
                                            <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#12042e]">
                                                {iconForLabel(item.label)}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs uppercase tracking-[0.28em] text-gray-500">
                                                    {item.label}
                                                </p>
                                                {item.href ? (
                                                    <a
                                                        href={item.href}
                                                        target={item.href.startsWith("http") ? "_blank" : undefined}
                                                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                                        className="mt-1 block break-words text-lg font-medium text-gray-100 transition hover:text-cyan-300"
                                                    >
                                                        {item.value}
                                                    </a>
                                                ) : (
                                                    <p className="mt-1 block text-lg font-medium text-gray-100">
                                                        {item.value}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    <div className="rounded-2xl border border-[#7042f855] bg-[#0b0322] px-4 py-4">
                                        <p className="text-xs uppercase tracking-[0.26em] text-gray-500">Response</p>
                                        <p className="mt-2 text-sm font-medium text-gray-100">Usually within 24 hours</p>
                                    </div>
                                    <div className="rounded-2xl border border-[#7042f855] bg-[#0b0322] px-4 py-4">
                                        <p className="text-xs uppercase tracking-[0.26em] text-gray-500">Focus</p>
                                        <p className="mt-2 text-sm font-medium text-gray-100">SOC / IR / Forensics</p>
                                    </div>
                                    <div className="rounded-2xl border border-[#7042f855] bg-[#0b0322] px-4 py-4">
                                        <p className="text-xs uppercase tracking-[0.26em] text-gray-500">Status</p>
                                        <p className="mt-2 text-sm font-medium text-gray-100">Available for work</p>
                                    </div>
                                </div>
                            </div>
                        </motion.article>
                    )}
                </InView>

                <InView triggerOnce={false}>
                    {({ inView, ref }) => (
                        <motion.div
                            ref={ref}
                            initial="hidden"
                            animate={inView ? "visible" : "hidden"}
                            variants={slideInFromRight(0.45)}
                            className="relative z-10 overflow-hidden rounded-[28px] border border-[#7042f88b] bg-[#070116e6] shadow-[0_0_35px_rgba(112,66,248,0.18)]"
                        >
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(112,66,248,0.24),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.12),transparent_28%)]" />
                            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />

                            <form
                                ref={formRef}
                                className="relative z-20 flex flex-col gap-5 p-7 pointer-events-auto"
                                id="contactForm"
                                action="https://formspree.io/f/mbdzajkn"
                                method="POST"
                                onSubmit={handleSubmit}
                            >
                                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <h3 className="text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                                            Send a Secure Message
                                        </h3>
                                        <p className="mt-2 max-w-xl text-sm leading-7 text-gray-400">
                                            Share the role, project type, or security problem clearly. The more context
                                            you include, the faster I can respond with something useful.
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-[#7042f866] bg-[#100326] px-4 py-3 text-sm text-gray-200">
                                        Preferred topics: Monitoring, IR, Forensics
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                    <label className="flex flex-col gap-2 text-gray-300">
                                        <span className="text-sm font-medium text-gray-200">Name</span>
                                        <input
                                            type="text"
                                            id="contactName"
                                            name="name"
                                            placeholder="Your full name"
                                            required
                                            className="rounded-2xl border border-[#7042f88b] bg-[#0a0220] px-5 py-4 text-white outline-none transition duration-300 placeholder:text-gray-500 focus:border-cyan-300 focus:shadow-[0_0_0_4px_rgba(34,211,238,0.10)] pointer-events-auto"
                                        />
                                    </label>

                                    <label className="flex flex-col gap-2 text-gray-300">
                                        <span className="text-sm font-medium text-gray-200">Email</span>
                                        <input
                                            type="email"
                                            id="contactEmail"
                                            name="email"
                                            placeholder="you@example.com"
                                            required
                                            className="rounded-2xl border border-[#7042f88b] bg-[#0a0220] px-5 py-4 text-white outline-none transition duration-300 placeholder:text-gray-500 focus:border-cyan-300 focus:shadow-[0_0_0_4px_rgba(34,211,238,0.10)] pointer-events-auto"
                                        />
                                    </label>
                                </div>

                                <label className="flex flex-col gap-2 text-gray-300">
                                    <span className="text-sm font-medium text-gray-200">Project Type</span>
                                    <input
                                        type="text"
                                        id="contactProject"
                                        name="project"
                                        placeholder="SOC, IR, Forensics, Consulting"
                                        required
                                        className="rounded-2xl border border-[#7042f88b] bg-[#0a0220] px-5 py-4 text-white outline-none transition duration-300 placeholder:text-gray-500 focus:border-cyan-300 focus:shadow-[0_0_0_4px_rgba(34,211,238,0.10)] pointer-events-auto"
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-gray-300">
                                    <span className="text-sm font-medium text-gray-200">Message</span>
                                    <textarea
                                        id="contactMessage"
                                        name="message"
                                        rows={6}
                                        placeholder="Describe your security need, current challenge, or role details..."
                                        required
                                        className="rounded-[24px] border border-[#7042f88b] bg-[#0a0220] px-5 py-4 text-white outline-none transition duration-300 placeholder:text-gray-500 focus:border-cyan-300 focus:shadow-[0_0_0_4px_rgba(34,211,238,0.10)] pointer-events-auto"
                                    ></textarea>
                                </label>

                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div className="flex flex-wrap gap-3">
                                        <button
                                            type="submit"
                                            className="rounded-2xl border border-[#7042f899] bg-gradient-to-r from-[#4f1db8] to-[#7f56ff] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_30px_rgba(95,55,210,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(95,55,210,0.36)]"
                                        >
                                            Send Securely
                                        </button>
                                        <button
                                            type="button"
                                            className="rounded-2xl border border-[#7042f88b] bg-white/[0.03] px-7 py-3.5 text-base font-semibold text-white transition duration-300 hover:border-cyan-300 hover:bg-white/[0.06]"
                                            onClick={handleWhatsApp}
                                        >
                                            WhatsApp
                                        </button>
                                    </div>

                                    <div
                                        className={`rounded-2xl border px-4 py-3 text-sm ${
                                            isError
                                                ? "border-red-400/40 bg-red-400/10 text-red-200"
                                                : "border-[#7042f855] bg-[#0a0220] text-gray-300"
                                        }`}
                                        id="formStatus"
                                        role="status"
                                        aria-live="polite"
                                    >
                                        {status || "Your message is sent securely to my inbox."}
                                    </div>
                                </div>
                            </form>
                        </motion.div>
                    )}
                </InView>
            </div>
        </section>
    );
};

export default Contact;
