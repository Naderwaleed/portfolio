import Image from "next/image";
import React from "react";

interface Props {
    src: string;
    logoSrc?: string;
    title: string;
    description: string;
}

const ProjectCard = ({ src, logoSrc, title, description }: Props) => {
    const hasLogoBackground = Boolean(logoSrc);
    const backgroundLogo = logoSrc ?? src;

    return (
        <div className="group relative overflow-hidden rounded-2xl shadow-lg border border-[#2A0E61] bg-[#09031d]/80 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-[#7042f833] via-transparent to-[#22d3ee1a] opacity-0 transition duration-300 group-hover:opacity-100" />
            {hasLogoBackground ? (
                <>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(167,139,250,0.26),transparent_34%),radial-gradient(circle_at_86%_48%,_rgba(34,211,238,0.18),transparent_30%),linear-gradient(180deg,rgba(9,3,29,0.22),rgba(9,3,29,0.9))]" />
                    <div className="absolute -right-10 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#7042f8]/25 blur-3xl transition duration-500 group-hover:scale-110 group-hover:bg-[#22d3ee]/20" />
                    <div className="absolute inset-y-0 right-0 w-full opacity-20 transition duration-500 group-hover:opacity-30">
                        <Image
                            src={backgroundLogo}
                            alt={`${title} background logo`}
                            fill
                            className="object-contain p-8 mix-blend-screen"
                        />
                    </div>

                    <div className="relative flex min-h-[320px] flex-col justify-end p-7 md:p-10">
                        <span className="mb-4 inline-flex w-fit rounded-full border border-[#7042f866] bg-[#140b31]/75 px-4 py-1 text-xs font-medium uppercase tracking-[0.24em] text-[#c9b8ff]">
                            Featured Project
                        </span>
                        <h1 className="max-w-full text-2xl font-semibold leading-tight text-white md:max-w-[68%] md:text-4xl">
                            {title}
                        </h1>
                        <p className="mt-5 max-w-full text-base leading-8 text-gray-300 md:max-w-[70%] md:text-lg">
                            {description}
                        </p>
                    </div>
                </>
            ) : (
                <>
                    <Image
                        src={src}
                        alt={title}
                        width={1000}
                        height={1000}
                        className="w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                    />

                    <div className="relative p-5">
                        <h1 className="text-2xl font-semibold text-white">{title}</h1>
                        <p className="mt-2 text-gray-300">{description}</p>
                    </div>
                </>
            )}
        </div>
    );
};

export default ProjectCard;
