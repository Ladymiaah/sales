import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Features() {
  return (
    <section  className="px-10 sm:px-20 mb-10">
      <div id="pricing" className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">

        {/* Card 1 */}
        <div className="bg-[#f6f9f6] rounded-xl w-full p-12 flex flex-col h-full">
          <h1 className="text-7xl text-center">80%</h1>
          <p className="text-[#a1a3a0] text-center text-sm pt-3">REDUCTION IN MANUAL COMMUNICATION</p>
        </div>

        {/* Card 2 */}
        <div className="bg-[#f6f9f6] rounded-xl w-full p-12 flex flex-col h-full">
          <h1 className="text-7xl text-center">2-4x</h1>
          <p className="text-[#a1a3a0] text-center text-sm pt-3">HIGHER ENGAGEMENT THAN COMPETITORS</p>
        </div>

        {/* Card 3 */}
        <div className="bg-[#f6f9f6] rounded-xl w-full p-12 flex flex-col h-full sm:col-span-2 md:col-span-2 lg:col-span-1 justify-self-center">
          <h1 className="text-7xl text-center">40%</h1>
          <p className="text-[#a1a3a0] text-center text-sm pt-3">
            INCREASE IN CUSTOMER <br /> ENGAGEMENT
          </p>
        </div>

      </div>

      <div className="mt-10 sm:mt-20 ">
        <h1 className="text-3xl sm:text-5xl text-center font-semibold">AdGPT Workflows</h1>
        <p className="pt-5 text-[#696767] text-center mb-10 sm:mb-20 font-semibold">Crafts ad creatives (static and video) at any level of completion <br/> 
        - from scratch to 99%</p>

        {/* first section */}
        <div className="flex flex-col sm:flex-row items-center bg-[#f6f9f6] pb-8 py-8 px-10 sm:px-20 rounded-3xl sm:gap-6 ">
            {/* left section */}
            <div className="">
                <button className="bg-[#ffa78a] py-1 px-3 text-sm mb-5 ">Interactive Videos</button>
                <h1 className="text-3xl sm:text-5xl mb-5">Interactive and <br/> Quiz Videos</h1>
                <p className="text-[#6e716d] mb-5">
                    Work better together, ship faster and avoid <br className="hidden sm:block"/>  
                    unauthorized changes with advanced roles and <br className="hidden sm:block" /> 
                    permissions, page branching and more
                </p>
                <button className="flex justify-center shadow-xl gap-1 mt-10">Learn More 
                    <ArrowRight/>
                </button>
            </div>


            {/* right section */}
            <Image src="/img6.png" alt="hero-image" width={600} height={200} className=""/>
        
        </div>

        {/* second section */}

<div id="products" className="flex flex-col sm:flex-row items-center bg-[#f6f9f6] mt-10  py-8  px-10 sm:px-20 rounded-3xl sm:gap-32 ">
            {/* left section */}
            <Image src="/img2.png" alt="hero-image" width={500} height={200} />

            {/* right section */}
            <div >
                <button className="bg-[#accbf9] py-1 px-3 text-sm mb-5 mt-5 text-[#344757] ">Live-Stream Ecommerce</button>
                <h1 className="text-3xl sm:text-5xl mb-5">Live-Stream <br/> Shopping</h1>
                <p className="text-[#6e716d] mb-5">
                    Work better together, ship faster and avoid <br className="hidden sm:block"/>  
                    unauthorized changes with advanced roles and <br className="hidden sm:block" /> 
                    permissions, page branching and more
                </p>
                <button className="flex justify-center shadow-xl gap-1 mt-10">Learn More 
                    <ArrowRight/>
                </button>
            </div>
        
</div>
      </div>


    </section>
  );
}
