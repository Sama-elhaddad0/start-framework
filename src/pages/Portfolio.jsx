import React from 'react';
import photo1 from '../assets/poert1.png';
import photo2 from '../assets/port2.png';
import photo3 from '../assets/port3.png';

export default function Portfolio() {
  const images = [photo1, photo2, photo3, photo1, photo2, photo3]; 

  return (
    <>
      <div className='text-center p-10'>
        <h1 className='text-3xl font-bold mb-10'>PORTFOLIO COMPONENT</h1>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-8 py-10 lg:px-20'>
        {
          images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`portfolio-${index}`}
              className="w-full rounded-md shadow-lg hover:scale-105 transition-transform duration-300"
            />
          ))
        }
      </div>
    </>
  );
}

