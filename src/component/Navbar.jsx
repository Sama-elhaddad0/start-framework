import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom';


export default function Navbar() {
  const [open,Setopen]=useState(false);
  return (
    <div className='px-8 md:px-16 lg:px-24 bg-slate-800 text-white py-4 lg:flex lg:justify-between lg:items-center'>
      <div className="flex justify-between items-center">
        <h1 className='text-3xl font-bold uppercase'>Start Framework</h1>
        <FontAwesomeIcon icon={faBars} className="text-3xl lg:invisible" onClick={()=>Setopen((prev)=>!prev)} />
      </div>
      <ul className={`${open?'h-30':'h-0'} overflow-hidden lg:h-auto duration-300 lg:flex lg:justify-between lg:items-center`}>
        <li>
          <NavLink className='nav-link px-4 py-2 rounded-xl block w-fit' to={'/about'}>About</NavLink>
        </li>
        <li>
          <NavLink className='nav-link px-4 py-2 rounded-xl block w-fit' to={'/portfolio'}>Portfolio</NavLink>
        </li>
        <li >
          <NavLink className='nav-link px-4 py-2 rounded-xl block w-fit' to={'/contact'}>Contact</NavLink>
        </li>
      </ul>
    </div>
  )
}
