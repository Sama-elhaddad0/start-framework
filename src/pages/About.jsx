import React from 'react';

export default function About() {
  return (
    <div className='text-white flex items-center justify-center min-h-screen px-8 md:px-16 lg:px-24 py-10 x'>
      <div className='text-center max-w-4xl'>
        <h1 className='text-3xl font-bold mb-6'>ABOUT COMPONENT</h1>
        
        <div className='flex flex-col md:flex-row gap-6 text-justify md:text-left'>
          <p className='flex-1'>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
          </p>
          <p className='flex-1'>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
          </p>
        </div>
      </div>
    </div>
  );
}

