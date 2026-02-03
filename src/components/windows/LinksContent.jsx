import React from 'react';

const LinksContent = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4 text-[#333]">Links</h2>
      <div className="space-y-3">
        <a href="#" className="block text-blue-600 hover:underline">🔗 My Portfolio</a>
        <a href="#" className="block text-blue-600 hover:underline">🔗 GitHub</a>
        <a href="#" className="block text-blue-600 hover:underline">🔗 LinkedIn</a>
      </div>
    </div>
  );
};

export default LinksContent;

