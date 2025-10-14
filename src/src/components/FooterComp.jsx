import React from 'react';

function FooterComp() {
  return (
    <footer className="text-center text-gray-500 text-sm py-6 mt-auto backdrop-blur-md bg-white/60 border-t border-white/30">
      <p className="mb-1">© 2011–2025 <strong className="text-indigo-600">AirForShare.com</strong></p>
      <p className="mb-2">
        Made with <span className="text-red-500">❤</span> by{" "}
        <a href="https://birdscorp.com" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">
          BirdsCorp.com
        </a>
      </p>

      <div className="flex justify-center space-x-5 text-gray-400 text-xl mt-2">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 transition">
          <i className="fab fa-facebook-f" />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 transition">
          <i className="fab fa-twitter" />
        </a>
      </div>
    </footer>
  );
}

export default FooterComp;
