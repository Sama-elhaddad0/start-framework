import React from 'react';
import avatar from '../assets/avatar.svg';

export default function Home() {
  return (
    <div className='text-white flex flex-col md:flex-row items-center justify-center min-h-screen gap-10 md:gap-20 py-10 x'>
      <div className='w-1/3 max-w-xs '>
        <img src={avatar} alt="Avatar" />
      </div>
      <div className='text-center md:text-left space-y-4'>
        <h1 className='text-3xl font-bold'>START FRAMEWORK</h1>
        <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>

    </div>
  );
}

