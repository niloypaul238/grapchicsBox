import Lottie from 'lottie-react';
import React from 'react';
import Developer1 from '../../public/ani.json'
import Develop from '../../public/Developer.json'


const Home = () => {
    return (
        <div className=''>
           <div className='bg-[url(https://i.ibb.co.com/99Jb9QvL/578-5782721-technology-background-white-png-tech-background-image-for.png)] w-full  flex flex-col justify-center items-center text-black'>
                <div className=' bg-[#fffffff5] h-full w-full flex leading-12 justify-center items-center relative flex-col'>
                    <div className='h-50 w-50 left-0 top-0 absolute bg-amber-500/50 z-10 rounded-full blur-3xl'></div>
                    <p className='text-black  text-[90px] font-uniquifier  relative'><span className='tracking-[4px]'>GRAPHICS </span><span className='absolute top-6 text-sm leading-3.5 text-[#fd6e0a]'>BOX</span></p>
                    <p className='text-gray-600  '>Create fast & powerful websites for Protfolio !</p>
                    <div >
                        <Lottie style={{height:"250px"}} animationData={Develop}></Lottie>
                    </div>
                </div>
                
           </div>

           <div className='w-10/12 mx-auto '>
                <div className='sm:grid grid-cols-3 gap-x-10'>
                    <div className='flex flex-col gap-y-1.5 justify-center items-center'>
                        <img src="admin.svg" className='mb-2' alt="" />
                        <p className='text-5xl font-uniquifier'>424</p>
                        <p className='text-gray-400 text-center text-lg'>Client testimonials received in the year 2021</p>
                    </div>
                    <div className='flex flex-col gap-y-1.5 justify-center items-center'>
                        <img src="public/star.svg" className='mb-2' alt="" />
                        <p className='text-5xl font-uniquifier'>2145</p>
                        <p className='text-gray-400 text-center text-lg'>Out of 5 stars from 3896 reviews on Google platform</p>
                    </div>
                    <div className='flex flex-col gap-y-1.5 justify-center items-center'>
                        <img src="public/bag.svg" className='mb-2' alt="" />
                        <p className='text-5xl font-uniquifier'>45M+</p>
                        <p className='text-gray-400 text-center text-lg'>Revenue generated through new projects & marketing</p>
                    </div>
                </div>
           </div>

           <div className='sm:grid w-10/12 mx-auto grid-cols-2 mt-50 items-center justify-between '>
                <div>
                    <p className='text-5xl'>Build amazing websites and landing pages with ease</p>
                    <button className='btnDsing mt-6'>Learn More ...</button>
                </div>
                {/* <img src="hero-app_development_02.svg" className='h-70 w-full' alt="" /> */}
                <Lottie animationData={Developer1}></Lottie>
           </div>
        </div>
    );
};

export default Home;