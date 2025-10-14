import React, { useState } from "react";
import TextComp from "./components/TextComp";
import HeaderComp from "./components/HeaderComp";
import FooterComp from "./components/FooterComp";
import FilesUploadComp from "./components/FilesUploadComp";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { FaRegFolderOpen } from "react-icons/fa6";

export default function App() {
  const [Flip, setFlip] = useState(true);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 font-sans">
      <HeaderComp />

      <main className="flex flex-1 justify-center items-center p-6">
        <div className="w-full max-w-5xl backdrop-blur-md bg-white/70 border border-white/30 rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">

          <div className="bg-white/60 md:w-20 flex md:flex-col justify-around md:justify-start gap-6 p-4 border-r border-gray-300 shadow-inner">
            <button
              className={`p-3 rounded-full hover:bg-indigo-100 transition-all duration-200 ${
                Flip ? "bg-indigo-200 text-indigo-700" : "text-gray-500"
              }`}
              onClick={() => setFlip(true)}
              title="Text Share"
            >
              <HiOutlineMenuAlt2 className="text-2xl" />
            </button>
            <button
              className={`p-3 rounded-full hover:bg-indigo-100 transition-all duration-200 ${
                !Flip ? "bg-indigo-200 text-indigo-700" : "text-gray-500"
              }`}
              onClick={() => setFlip(false)}
              title="File Share"
            >
              <FaRegFolderOpen className="text-2xl" />
            </button>
          </div>

          <div className="flex-1 p-6">
            {Flip ? <TextComp /> : <FilesUploadComp />}
          </div>
        </div>
      </main>

      <FooterComp />
    </div>
  );
}
