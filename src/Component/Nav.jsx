import React from 'react';
import { Link } from 'react-router';

const Nav = () => {
    return (
        <div className='fixed w-full z-200 bg-white/90 top-0'>
            
        <nav class="bg-neutral-primary  relative  w-full top-0 start-0 ">
           
            <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-2">
                <Link to={"/"} href="" class="flex items-center space-x-3 rtl:space-x-reverse">
                    <img src="https://i.ibb.co.com/fdcWGgWv/348495330-283561640759688-9100644232326295430-n.jpg" class="h-15 w-15  rounded-full object-cover overflow-hidden border border-[#fd6e0a] p-1" alt="Logo" />
                    <span class="self-center flex flex-col text-[20px] text-heading font-semibold whitespace-nowrap"><span className='font-uniquifier text-[#fd6e0a]'>Graphics</span><span className='font-typo1 text-sm'>Box</span></span>
                </Link>
                {/* <button data-collapse-toggle="navbar-default" type="button" class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded="false">
                    <span class="sr-only">Open main menu</span>
                    <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h14"/></svg>
                </button> */}
                <div class="hidden w-full md:block md:w-auto" id="navbar-default">
                <ul class="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-15  md:mt-0 md:border-0 md:bg-neutral-primary">
                    <Link to={'/'} className='text-lg '>Home</Link>
                    <Link to={'/service'} className='text-lg '>Services</Link>
                    <Link to={'/contuct'} className='text-lg '>Contuct</Link>
                    <Link to={'/projects'} className='text-lg '>Projects</Link>
                    <Link to={''} className='text-lg '>About</Link>
                    
                </ul>
                </div>
                <Link className="btnDsing">Hire Me </Link>
            </div>
        </nav>

        </div>
    );
};

export default Nav;