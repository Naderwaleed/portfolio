import About from "@/components/main/About";
import Achievements from "@/components/main/Achievements";
import Contact from "@/components/main/Contact";
import Education from "@/components/main/Education";
import Experience from "@/components/main/Experience";
import Hero from "@/components/main/Hero";
import Projects from "@/components/main/Projects";
import Services from "@/components/main/Services";
import Skills from "@/components/main/Skills";
import Testimonials from "@/components/main/Testimonials";

export default function Home() {
    return (
        <main className="h-full w-full">
			<div className="flex flex-col gap-20">
				<Hero />
				<About />
                <Education />
				<Skills />
                <Experience />
                <Services />
				<Projects />
                <Achievements />
                <Testimonials />
                <Contact />
			</div>
        </main>
    );
}  
