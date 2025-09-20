import React, { useState } from "react";
import {
  FaFolder,
  FaFolderOpen,
  FaChevronRight,
  FaChevronDown,
  FaFile,
} from "react-icons/fa";
import { useFileSystem } from "../hooks/useFileSystem";

const DirectoryTree = ({ node, onSelect, currentId, setIsOpen }) => {
  const { moveNode } = useFileSystem();
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const isSelected = node.id === currentId;
  const isFolder = node.type === "folder";

  const handleToggle = (e) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const handleSelect = () => {
    if (isFolder) {
      onSelect(node.id);
      setIsOpen(false);
    }
  };

  const handleDragStart = (e) => {
    e.stopPropagation();
    e.dataTransfer.setData("nodeId", node.id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFolder) {
      setIsDraggingOver(true);
    }
  };

  const handleDragLeave = (e) => {
    e.stopPropagation();
    setIsDraggingOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);

    const sourceId = e.dataTransfer.getData("nodeId");
    const destinationId = node.id;

    if (sourceId !== destinationId) {
      moveNode(sourceId, destinationId);
    }
  };

  return (
    <div
      className="my-1"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div
        className={`flex items-center cursor-pointer p-1 rounded-md transition-all ${
          isSelected ? "bg-blue-100 text-blue-800" : "hover:bg-gray-200"
        } ${isDraggingOver ? "bg-green-200" : ""}`}
        onClick={async (e) => {
          handleSelect();
          handleToggle(e);
        }}
        draggable
        onDragStart={handleDragStart}
      >
        {isFolder && (
          <span className="mr-2 text-gray-500">
            {isExpanded ? <FaChevronDown /> : <FaChevronRight />}
          </span>
        )}
        {isFolder ? (
          isExpanded ? (
            <FaFolderOpen className="text-yellow-500 mr-2" />
          ) : (
            <FaFolder className="text-yellow-500 mr-2" />
          )
        ) : (
          <FaFile className="text-gray-500 mr-2" />
        )}
        <span className="truncate">{node.name}</span>
      </div>
      {isExpanded && isFolder && (
        <div className="pl-6">
          {node.children.map((child) => (
            <DirectoryTree
              key={child.id}
              node={child}
              onSelect={onSelect}
              currentId={currentId}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DirectoryTree;
