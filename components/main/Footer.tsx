import React from "react";

const Footer = () => {
    return (
        <div className="w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px] ">
            <div className="w-full flex flex-col items-center justify-center m-auto">
                <div className="w-full h-full flex flex-row items-center justify-around flex-wrap">
                    <div className="min-w-[200px] h-auto flex flex-col items-center justify-start">
                        <div className="font-bold text-[16px]">Navigation</div>
                        <a href="#about" className="flex flex-row items-center my-[15px] cursor-pointer">
                            <span className="text-[15px] ml-[6px]">About me</span>
                        </a>
                        <a href="#skills" className="flex flex-row items-center my-[15px] cursor-pointer">
                            <span className="text-[15px] ml-[6px]">Skills</span>
                        </a>
                        <a href="#projects" className="flex flex-row items-center my-[15px] cursor-pointer">
                            <span className="text-[15px] ml-[6px]">Projects</span>
                        </a>
                    </div>
                    <div className="min-w-[200px] h-auto flex flex-col items-center justify-start">
                        <div className="font-bold text-[16px]">Profiles</div>
                        <a
                            href="https://linkedin.com/in/nader-waleed"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-row items-center my-[15px] cursor-pointer"
                        >
                            <span className="text-[15px] ml-[6px]">LinkedIn</span>
                        </a>
                        <a
                            href="https://github.com/Naderwaleed"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-row items-center my-[15px] cursor-pointer"
                        >
                            <span className="text-[15px] ml-[6px]">GitHub</span>
                        </a>
                        <a
                            href="https://tryhackme.com/p/naderwaleed"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-row items-center my-[15px] cursor-pointer"
                        >
                            <span className="text-[15px] ml-[6px]">TryHackMe</span>
                        </a>
                    </div>
                    <div className="min-w-[200px] h-auto flex flex-col items-center justify-start">
                        <div className="font-bold text-[16px]">Contact</div>
                        <p className="flex flex-row items-center my-[15px] cursor-pointer">
                            <span className="text-[15px] ml-[6px]">
                                naderwleed111@gmail.com
                            </span>
                        </p>
                        <p className="flex flex-row items-center my-[15px] cursor-pointer">
                            <span className="text-[15px] ml-[6px]">
                                +20 128 771 1694
                            </span>
                        </p>
                        <p className="flex flex-row items-center my-[15px] cursor-pointer">
                            <span className="text-[15px] ml-[6px]">
                                Cairo, Egypt
                            </span>
                        </p>
                    </div>
                </div>

                <div className="mb-[20px] text-[15px] text-center">
                    &copy; Nader Waleed Mohamed. All rights reserved
                </div>
            </div>
        </div>
    );
};

export default Footer;
