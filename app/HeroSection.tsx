import { Star } from "lucide-react";
import Image from "next/image";
import Features from "./Features";

export default function HeroSection() {

    return (
        <section>
            <div className="flex flex-col lg:flex-row items-center justify-between px-10 sm:px-20 py-5 gap-6 ">

                {/*left side  */}
                <div >
                    <div className="flex  items-center gap-2 mb-3 ">
                        <Star size={38} className="text-[#309c78] bg-[#fcffff] rounded-xl p-1 border border-[#8eb7a9] "/>
                        <p className="text-xl text-[#646464] font-semibold ">4.7</p>
                        <p className="text-[#8c8c8c] text-xl ">On TrustPilot</p>
                    </div>
                    <h1 className="text-3xl sm:text-7xl mt-2 text-center lg:text-start ">
                        Boost Your <br className="hidden sm:block"/> Conversions <br/> Instantly
                    </h1>
                    <p className=" text-[#ababab] text-sm sm:text-lg text-center lg:text-start mt-4">Packed with lightning-fast Shoppable videos <br/>
                    interactive video quizzes, Live-stream shopping & <br/>
                    more - All 3x faster than Youtube  </p>

                    <div className="flex gap-6 mt-6 justify-center lg:justify-start ">
                        <button className="bg-[#111111] text-[#cfcfcf] rounded-full py-3 px-4 text-sm sm:text-lg ">Get Started - For Free</button>
                        <button className="border border-[#969696] px-4  rounded-full text-sm sm:text-lg ">Book A Demo</button>
                    </div>
                </div>
                 {/* right side */}
                    <div>
                        <Image src="/hero-img.png" alt="hero-image" width={600} height={400} className="mt-10"/>
                    </div>
            </div>
            <Image src="/img1.png" alt="hero-image" width={1200} height={400} className="mt-10 mx-auto"/>
            <Features/>
        </section>
    );
} 