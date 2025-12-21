import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">
          Who we are
        </p>

        <AnimatedTitle
          title="We create events that <b>reshape</b> industries into <b>inspired</b> communities"
          containerClass="mt-5 !text-black text-center"
        />
        <AnimatedTitle
          title="one <b>immersive</b> experience at a time."
          containerClass="mt-5 !text-black text-center"
        />
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="img/about.webp"
            alt="event attendees in casual summer attire chatting in the shallow end of a pool"
            className="absolute left-0 top-0 size-full object-cover"
            draggable="false"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
