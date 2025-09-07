import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white text-center">
    
      <div className="py-20 grid gap-8 px-8 md:px-16 lg:px-24 lg:grid-cols-3">
     
        <div>
          <h2 className="text-xl font-bold mb-2">LOCATION</h2>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-4">AROUND THE WEB</h2>
          <div className="flex justify-center gap-4">
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-slate-700 rounded-full hover:bg-slate-600 transition">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-slate-700 rounded-full hover:bg-slate-600 transition">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-slate-700 rounded-full hover:bg-slate-600 transition">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-slate-700 rounded-full hover:bg-slate-600 transition">
              <i className="fa-brands fa-dribbble"></i>
            </a>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2">ABOUT FREELANCER</h2>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
      </div>

      <div className="bg-slate-900 py-4 text-sm">
        <p>© Your Website 2025</p>
      </div>

    </footer>
  );
}
