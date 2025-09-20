import React, { useState, useEffect, useRef } from "react";
import {
  FaFolder,
  FaFile,
  FaPlus,
  FaTrash,
  FaEdit,
  FaSearch,
  FaArrowLeft,
  FaArrowRight,
  FaArrowUp,
  FaEllipsisH,
} from "react-icons/fa";
import { useFileSystem } from "../hooks/useFileSystem";
import Swal from "sweetalert2";

const DirectoryContent = ({ currentId, onNavigate }) => {
  const menuRef = useRef(null);
  const searchInputRef = useRef(null);
  const { getDirectoryById, createNode, deleteNode, renameNode } =
    useFileSystem();
  const [newItemName, setNewItemName] = useState("");
  const [isCreating, setIsCreating] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredChildren, setFilteredChildren] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentDirectory = getDirectoryById(currentId);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (currentDirectory && currentDirectory.children) {
      const filtered = currentDirectory.children.filter((child) =>
        child.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredChildren(filtered);
    }
  }, [searchQuery, currentDirectory]);

  if (!currentDirectory || currentDirectory.type !== "folder") {
    return (
      <div className="text-center text-gray-500">
        Select a folder to view its content.
      </div>
    );
  }

  const handleCreate = (type) => {
    if (!newItemName) {
      setError("Name cannot be empty.");
      return;
    }
    const result = createNode(currentId, newItemName, type);
    if (result === true) {
      setNewItemName("");
      setIsCreating(null);
      setError("");
      setIsMenuOpen(false);
    } else {
      setError(result);
    }
  };

  const handleDelete = (nodeId) => {
    Swal.fire({
      title: "Are you sure?",
      text: `"you want to delete this ${nodeId.type}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteNode(nodeId.id);
      }
    });
  };

  const handleRename = (nodeId) => {
    if (!editingName) {
      setError("Name cannot be empty.");
      return;
    }
    const result = renameNode(nodeId, editingName);
    if (result === true) {
      setEditingId(null);
      setError("");
    } else {
      setError(result);
    }
  };

  const handleViewFile = (file) => {
    Swal.fire({
      text: `Viewing file: ${file.name}`,
      icon: "info",
    });
  };

  const handleNavigateUp = () => {
    if (currentDirectory.parentId) {
      onNavigate(currentDirectory.parentId);
    }
  };

  const handleSearchClick = () => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center md:justify-between space-x-4 space-y-4 md:space-y-0 flex-wrap md:flex-nowrap mb-4 ]">
        <div className="flex flex-wrap space-x-2 text-gray-500 bg-white w-full min-h-[42px] rounded-[10px]">
          <button
            className="hover:bg-gray-200 p-2 rounded-md"
            type="button"
            onClick={handleNavigateUp}
            disabled={!currentDirectory.parentId}
          >
            <FaArrowLeft />
          </button>
          <button className="hover:bg-gray-200 p-2 rounded-md">
            <FaArrowRight />
          </button>
          <button
            className="hover:bg-gray-200 p-2 rounded-md"
            onClick={handleNavigateUp}
          >
            <FaArrowUp />
          </button>
          <button
            className="hover:bg-gray-200 p-2 rounded-md"
            type="button"
            onClick={handleSearchClick}
          >
            <FaSearch />
          </button>
          <div className="flex justify-center items-center">
            <span className="text-sm text-gray-600 truncate">
              {currentDirectory.name}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between bg-white h-[42px] rounded-[10px]">
          {/* Path and Search Bar */}
          <div className="relative ml-auto border rounded-[10px] border-[#ebebebcc]">
            <div className="flex items-center space-x-2 p-2 rounded-lg">
              <input
                type="text"
                ref={searchInputRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="bg-transparent outline-none flex-1"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center">
          {/* ... Menu and Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              className="bg-white hover:bg-gray-200 p-2.5 rounded-md "
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <FaEllipsisH />
            </button>
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <button
                  className="flex items-center w-full px-4 py-2 text-left hover:bg-gray-100"
                  onClick={() => {
                    setIsCreating("folder");
                    setError("");
                    setIsMenuOpen(false);
                  }}
                >
                  <FaPlus className="mr-2" /> New Folder
                </button>
                <button
                  className="flex items-center w-full px-4 py-2 text-left hover:bg-gray-100"
                  onClick={() => {
                    setIsCreating("file");
                    setError("");
                    setIsMenuOpen(false);
                  }}
                >
                  <FaPlus className="mr-2" /> New File
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {(isCreating === "folder" || isCreating === "file") && (
        <div className="flex items-center space-x-2 mb-4">
          <input
            type="text"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            placeholder={`Enter new ${isCreating} name`}
            className="border p-2 rounded-md w-1/3"
            autoFocus
          />
          <button
            className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-800"
            onClick={() => handleCreate(isCreating)}
          >
            Create
          </button>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
            onClick={() => {
              setIsCreating(null);
              setNewItemName("");
              setError("");
            }}
          >
            Cancel
          </button>
        </div>
      )}

      {filteredChildren.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredChildren.map((child) => (
            <div
              key={child.id}
              className="p-4 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer flex flex-col items-center group relative"
              onClick={() => {
                if (child.type === "folder") {
                  onNavigate(child.id);
                }
              }}
            >
              <div className="mb-2">
                {child.type === "folder" ? (
                  <FaFolder className="text-yellow-500 text-5xl" />
                ) : (
                  <FaFile className="text-gray-500 text-5xl" />
                )}
              </div>
              {editingId === child.id ? (
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleRename(child.id)}
                  onBlur={() => handleRename(child.id)}
                  className="text-center w-full bg-gray-100 border-b-2 border-blue-500"
                  autoFocus
                />
              ) : (
                <p
                  className="text-center truncate w-full"
                  onDoubleClick={() => {
                    if (child.type === "file") {
                      handleViewFile(child);
                    }
                  }}
                >
                  {child.name}
                </p>
              )}
              <div className="absolute top-2 right-2 space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => {
                    setEditingId(child.id);
                    setEditingName(child.name);
                    setError("");
                  }}
                >
                  <FaEdit className="text-blue-500 hover:text-blue-700" />
                </button>
                <button onClick={() => handleDelete(child)}>
                  <FaTrash className="text-red-500 hover:text-red-700" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center flex-1">
          <p className="text-gray-500 text-lg">No files or folders found.</p>
        </div>
      )}
    </div>
  );
};

export default DirectoryContent;
