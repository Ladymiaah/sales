import Image from "next/image";

export default function Testimonial () {
    return (
        <div id="customer" className="mt-10  py-8  px-10 sm:px-20 ">
            <button className="  text-sm text-[#606060] border border-[#9b9a9b] font-semibold py-1 px-4 rounded-full  "> 
                // What Peple Say About Us? //
            </button>
            <h1 className="text-[#111111] text-2xl sm:text-5xl mt-3 ">Don't take our word for it.</h1>
            <p className="text-sm  mt-5 sm:mt-10  pb-5 border-b border-[#f0f0f0] ">9677 
                <span className="text-[#ababab]  "> VISITORS ENGAGED</span> 
            </p>
            <h1 className="text-7xl sm:text-[15rem] pt-5 text-center ">26,900,789</h1>
            <p className="text-sm  mt-5 sm:mt-10 mb-5 pb-5 border-b border-[#f0f0f0] ">9677 
                <span className="text-[#ababab]  "> VISITORS ENGAGED</span> 
            </p>

            <Image src="/img4.png" alt="testimonial image" width={1600} height={300} className="mx-auto" />
        </div>
    )
}