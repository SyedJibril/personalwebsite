import React, { useMemo } from 'react';
import cloud1 from '../assets/Cloud 1.webp';
import cloud2 from '../assets/Cloud 2.webp';
import cloud3 from '../assets/Cloud 3.webp';

const Cloud = ({ size = 200, style, animationDuration = '30s', delay = '0s', direction = 'left', design }) => {
  const cloudImages = [cloud1, cloud2, cloud3];
  
  // Use specified design or randomly select one (memo ensures it doesn't change on re-render)
  const selectedCloud = useMemo(() => {
    if (design && design >= 1 && design <= 3) {
      return cloudImages[design - 1];
    }
    return cloudImages[Math.floor(Math.random() * cloudImages.length)];
  }, [design]);

  return (
    <img
      src={selectedCloud}
      alt="cloud"
      style={{
        width: size,
        height: 'auto',
        ...style,
        animation: `${direction === 'left' ? 'drift' : 'driftReverse'} ${animationDuration} linear infinite`,
        animationDelay: delay,
      }}
    />
  );
};

export default Cloud;

