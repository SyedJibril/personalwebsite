import React from 'react';
import { FaFolderOpen, FaBriefcase, FaQuestionCircle, FaEnvelope } from 'react-icons/fa';

const HomeContent = ({ openWindow }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full">
      <h1 className="font-sans text-5xl m-0 font-normal text-[#333]">
        hi! <span className="text-[#b56edc] font-bold">i'm Jibril</span>
      </h1>
      <p className="font-mono text-base text-[#555] mt-2.5 mb-10">
        Entusiast Software Engineer
      </p>
      
      {/* Navigation Icons */}
      <div className="flex gap-7 justify-center">
        <div 
          className="flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-1" 
          onClick={() => openWindow('about')}
        >
          <div className="w-10 h-10 border-2 border-[#333] rounded-md flex items-center justify-center text-xl">
            i
          </div>
          <span className="text-xs font-bold">about</span>
        </div>
        <div 
          className="flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-1" 
          onClick={() => openWindow('projects')}
        >
          <div className="w-10 h-10 border-2 border-[#333] rounded-md flex items-center justify-center text-xl">
            <FaFolderOpen />
          </div>
          <span className="text-xs font-bold">projects</span>
        </div>
        <div 
          className="flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-1" 
          onClick={() => openWindow('work')}
        >
          <div className="w-10 h-10 border-2 border-[#333] rounded-md flex items-center justify-center text-xl">
            <FaBriefcase />
          </div>
          <span className="text-xs font-bold">work</span>
        </div>
        <div 
          className="flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-1" 
          onClick={() => openWindow('faq')}
        >
          <div className="w-10 h-10 border-2 border-[#333] rounded-md flex items-center justify-center text-xl">
            <FaQuestionCircle />
          </div>
          <span className="text-xs font-bold">faq</span>
        </div>
        <div 
          className="flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-1" 
          onClick={() => openWindow('contact')}
        >
          <div className="w-10 h-10 border-2 border-[#333] rounded-md flex items-center justify-center text-xl">
            <FaEnvelope />
          </div>
          <span className="text-xs font-bold">contact</span>
        </div>
      </div>
    </div>
  );
};

export default HomeContent;

