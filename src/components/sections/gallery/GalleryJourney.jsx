import {galleryImages} from "./gallery.js";
import TextReveal from "../../animations/TextReveal.jsx";
import SchedulePicture from "../schedule/SchedulePicture.jsx";

export default function GalleryJourney() {

    const secondImage = galleryImages[1];
    const thirdImage = galleryImages[2];
    const fourthImage = galleryImages[3];
    const fifthImage = galleryImages[4];
    const sixthImage = galleryImages[5];
    const seventhImage = galleryImages[6]
    const eightImage = galleryImages[7];
    const ninthImage = galleryImages[8];

    return (
        <>
            <section className="grid grid-cols-12  gap-x-4 px-page-gutter">
                {/* step by step training journey */}
                <div className="col-span-12 py-10 -mx-page-gutter">
                    <div className="relative overflow-hidden h-[750px]">
                        {/* Image */}
                        <img
                            src={secondImage.src}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 z-0 h-full w-full object-cover object-[center_40%]"
                        />

                        {/* Dark filter */}
                        <div className="absolute inset-0 z-10 bg-black/50"/>

                        {/* Text */}
                        <h3 className="absolute top-10 left-page-gutter z-20 text-white text-[clamp(2rem,6vw,10rem)] leading-[1] font-semibold uppercase">
                            Our
                            <br/>
                            Step-by-Step
                            <br/>
                            Training Journey
                        </h3>
                        <p className="absolute bottom-5 left-page-gutter z-20 text-[clamp(0.65rem,1vw,0.75rem)] tracking-wider font-medium uppercase text-white">
                            Powerkicks
                        </p>


                        <p className="absolute bottom-5 right-page-gutter z-20 text-[clamp(0.65rem,1vw,0.75rem)] tracking-wider font-medium uppercase text-white">
                            2026
                        </p>

                    </div>
                </div>

                {/* 2nd row */}
                <div className="col-span-4 pt-[4rem]">
                    {/* sub header */}
                    <TextReveal
                        as="h3"
                        type="words"
                        className="text-[clamp(0.90rem,1.25vw,1.25rem)] leading-[0.9] font-bold uppercase"
                        duration={1.6}
                        delay={1}
                        stagger={0.07}
                    >
                        Training Journey
                    </TextReveal>
                </div>
                <div className="col-span-8 py-[4rem]">
                    {/* paragraph */}
                    <TextReveal
                        as="p"
                        type="words"
                        triggerOnScroll
                        scrollStart="top 85%"
                        className="font-semibold max-w-full tracking-[0.025rem] text-[clamp(1.15rem,2.50vw,3rem)]"
                        duration={1.2}
                        stagger={0.025}
                    >
                        From the first class to advanced training, every student follows a path built on
                        <span className="text-[#7F7F7F]"> discipline, consistency, confidence, and growth.</span>
                    </TextReveal>
                </div>

                {/* 3rd row */}
                <div className="col-span-12 phone:col-span-6">
                    {/* picture */}
                    <SchedulePicture
                        src={thirdImage.src}
                        alt={thirdImage.alt}
                        className="h-[500px] w-full py-2"
                        centerPercentage={thirdImage.centerPercentage}
                    />
                </div>
                <div className="col-span-12 phone:col-span-6">
                    {/* picture */}
                    <SchedulePicture
                        src={fourthImage.src}
                        alt={fourthImage.alt}
                        delay={0.25}
                        className="h-[500px] w-full py-2"
                        centerPercentage={fourthImage.centerPercentage}
                    />
                </div>

                {/* 4th row */}
                <div className="col-span-12">
                    {/* picture */}
                    <SchedulePicture
                        src={fifthImage.src}
                        alt={fifthImage.alt}
                        className="h-[650px] w-full py-2"
                        centerPercentage={fifthImage.centerPercentage}
                    />
                </div>

                {/* 5th row */}
                <div className="col-span-12 phone:col-span-6">
                    {/* picture */}
                    <SchedulePicture
                        src={sixthImage.src}
                        alt={sixthImage.alt}
                        className="h-[650px] w-full py-2"
                        centerPercentage={sixthImage.centerPercentage}
                    />
                </div>
                <div className="col-span-12 row-span-1 phone:col-span-6 phone:row-span-2">
                    {/* picture */}
                    <SchedulePicture
                        src={seventhImage.src}
                        alt={seventhImage.alt}
                        className="h-[1300px] w-full py-2"
                        centerPercentage={seventhImage.centerPercentage}
                    />
                </div>

                <div className="col-span-12 phone:col-span-6">
                    {/* picture */}
                    <SchedulePicture
                        src={eightImage.src}
                        alt={eightImage.alt}
                        className="h-[650px] w-full py-2"
                        centerPercentage={eightImage.centerPercentage}
                    />
                </div>

                {/* 6th row */}
                <div className="col-span-12">
                    {/* picture */}
                    <SchedulePicture
                        src={ninthImage.src}
                        alt={ninthImage.alt}
                        className="h-[650px] w-full py-2"
                        centerPercentage={ninthImage.centerPercentage}
                    />
                </div>

                {/* 7th row */}
                <div className="col-span-4 pt-[3rem]">
                    {/* sub header */}
                    <TextReveal
                        as="h3"
                        type="words"
                        className="text-[clamp(0.90rem,1.25vw,1.25rem)] leading-[0.9] font-bold uppercase"
                        duration={1.6}
                        delay={1}
                        stagger={0.07}
                    >
                        Our Vision
                    </TextReveal>
                </div>
                <div className="col-span-8 pt-[3rem] pb-[6rem]">
                    {/* paragraph */}
                    <TextReveal
                        as="p"
                        type="words"
                        className=""
                        triggerOnScroll
                        duration={1.2}
                        stagger={0.025}
                    >
                        Our vision is to become a leading Taekwondo community that develops not only skilled martial
                        artists but also confident, disciplined, and responsible individuals who inspire others and make
                        a positive impact in society.
                    </TextReveal>
                </div>

            </section>
        </>
    );
}