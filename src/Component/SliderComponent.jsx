import React, { useState, useEffect } from 'react';
import img1 from './Image/img1.webp';
import img2 from './Image/img2.webp';
import img3 from './Image/img3.webp';
import img4 from './Image/img5.webp';
import img5 from './Image/img6.webp';

const imgArr = [img1, img2, img3, img4, img5];

const SliderImage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
console.log(currentIndex);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % imgArr.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sliderImages">
        <div className='sliderImgContainer'>
   {imgArr.map((img, index) => (
        <img
          key={index}
          src={img} 
          alt={`slide-${index}`}
          className={index === currentIndex ? 'sliderImage activeImg' : `sliderImage hideImg ${index-1==currentIndex?'prevImg':""}`}
        />
      ))}
        </div>
    </div>
  );
};

export default SliderImage;
