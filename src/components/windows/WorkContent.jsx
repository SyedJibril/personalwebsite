import React from 'react';

const WorkContent = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4 text-[#333]">My Work</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-[#ffaa00] pl-4">
          <h3 className="font-bold text-lg">Project 1</h3>
          <p className="text-sm text-[#555]">Description of an amazing project</p>
        </div>
        <div className="border-l-4 border-[#ffaa00] pl-4">
          <h3 className="font-bold text-lg">Project 2</h3>
          <p className="text-sm text-[#555]">Another cool project</p>
        </div>
      </div>
    </div>
  );
};

export default WorkContent;

