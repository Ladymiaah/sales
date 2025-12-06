import Image from "next/image";

export default function About () {
    return(
        
      <div id="resources" className="mt-10  py-8  px-10 sm:px-20 ">
        <button className="bg-[#febefa] italic py-1 px-3 text-xs mb-5 mt-5 text-[#5f5f5f] ">
            # About us #
        </button>
        <h1 className="text-[#b7adab] ">
            Reel up is a shoppable video platform built for modern <br className="hidden sm:block"/>
            D2C brands. We turn Tiktoks, Reels,  
             <span className="text-[#765653] ">
                and UGC into <br className="hidden sm:block"/> 
            Interactive storefronts-letting customers browse.<br className="hidden sm:block"/>
            select, and buy products directly iside videos on <br className="hidden sm:block"/>
            site, app or emails. 
            </span>
        </h1>
        <div className="flex flex-col sm:flex-row justify-between mt-10 sm:mt-20 gap-5">
            <Image src="/img3.png" alt="product img" width={200} height={100}/>
            <div className="">
                <h1 className="text-[#d0c3c1] text-3xl sm:text-5xl mb-5 ">8000+ Brands</h1>
            <p className="text-[#937573] text-sm">with fast setup, deep shopify integration, and AI- <br className="hidden sm:block"/>
            powered optimization. ReelUp helps brands boost <br className="hidden sm:block"/>
            conversion, engagement.</p>
            <button className="bg-[#fefefe] text-[#363434] font-semibold mt-5 rounded-full py-2 px-4">Get Started - For Free!</button>
            </div>
            
        </div>
        
      </div>
    )
}