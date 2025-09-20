import React, { useState, useRef, useEffect } from "react";
import DirectoryTree from "./DirectoryTree";
import { useFileSystem } from "../hooks/useFileSystem";
import DirectoryContent from "./DirectoryContent";
import { FaFolder } from "react-icons/fa";

const FileExplorer = () => {
  const { fileSystem } = useFileSystem();
  const [currentDirectoryId, setCurrentDirectoryId] = useState("root");
  const [isResizing, setIsResizing] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(300);
  const sidebarRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  const startResizing = (e) => {
    setIsResizing(true);
    e.preventDefault();
  };

  const stopResizing = () => {
    setIsResizing(false);
  };

  const resize = (e) => {
    if (isResizing) {
      const newWidth =
        e.clientX - sidebarRef.current.getBoundingClientRect().left;
      if (newWidth > 200 && newWidth < 600) {
        setSidebarWidth(newWidth);
      }
    }
  };

  useEffect(() => {
    if (isResizing) {
      document.addEventListener("mousemove", resize);
      document.addEventListener("mouseup", stopResizing);
    } else {
      document.removeEventListener("mousemove", resize);
      document.removeEventListener("mouseup", stopResizing);
    }

    return () => {
      document.removeEventListener("mousemove", resize);
      document.removeEventListener("mouseup", stopResizing);
    };
  }, [isResizing]);

  return (
    <>
      <div className="w-full md:hidden">
        {/* add expend iccon */}
        <button
          className="md:hidden m-4 p-2 rounded-md bg-white"
          onClick={() => setIsOpen(true)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
      <div
        className="flex h-screen bg-gray-100 font-sans select-none"
        onMouseLeave={stopResizing}
      >
        {/* Sidebar */}
        <div
          ref={sidebarRef}
          className={`fixed top-0 left-0 bottom-0 right-[20%] z-10 md:relative p-4 bg-white shadow-lg overflow-y-auto border-r border-gray-200 ${
            isOpen ? "block" : "hidden"
          } md:block`}
          style={{ width: sidebarWidth }}
        >
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800 flex items-center">
              <FaFolder className="mr-2 text-blue-500" />
              File Explorer
            </h2>
            {/* close  */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-200"
              onClick={() => setIsOpen(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <DirectoryTree
            node={fileSystem}
            onSelect={setCurrentDirectoryId}
            currentId={currentDirectoryId}
            setIsOpen={setIsOpen}
          />
          <div
            className="absolute top-0 right-0 w-2 h-full cursor-col-resize z-10"
            onMouseDown={startResizing}
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto">
          <DirectoryContent
            currentId={currentDirectoryId}
            onNavigate={setCurrentDirectoryId}
          />
        </div>
      </div>
    </>
  );
};

export default FileExplorer;
