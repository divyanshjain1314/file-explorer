import { createContext, useState } from "react";
import { nanoid } from "nanoid";
import initialData from "../data/mockFileSystem.json";

const FileSystemContext = createContext();

const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

export const FileSystemProvider = ({ children }) => {
  const [fileSystem, setFileSystem] = useState(initialData);

  const findNodeRecursive = (nodeId, currentNode) => {
    if (!currentNode) return null;
    if (currentNode.id === nodeId) {
      return currentNode;
    }
    if (currentNode.children) {
      for (const child of currentNode.children) {
        const found = findNodeRecursive(nodeId, child);
        if (found) return found;
      }
    }
    return null;
  };

  const getDirectoryById = (nodeId) => {
    return findNodeRecursive(nodeId, fileSystem);
  };

  const createNode = (parentId, name, type) => {
    const parentNode = findNodeRecursive(parentId, fileSystem);
    if (!parentNode || parentNode.type !== "folder") return false;
    if (parentNode.children.some((child) => child.name === name)) {
      return "Item with this name already exists.";
    }

    const newTree = deepClone(fileSystem);
    const parent = findNodeRecursive(parentId, newTree);
    parent.children.push({
      id: nanoid(),
      name,
      type,
      children: type === "folder" ? [] : undefined,
    });
    setFileSystem(newTree);
    return true;
  };

  const deleteNode = (nodeId) => {
    const newTree = deepClone(fileSystem);
    const deleteFromTree = (node) => {
      if (node.children) {
        node.children = node.children.filter((child) => child.id !== nodeId);
        node.children.forEach(deleteFromTree);
      }
    };
    deleteFromTree(newTree);
    setFileSystem(newTree);
  };

  const renameNode = (nodeId, newName) => {
    const node = findNodeRecursive(nodeId, fileSystem);
    if (!node) return false;
    if (node.name === newName) return true;

    const parentNode = findNodeRecursive(nodeId, fileSystem);
    if (parentNode.children.some((child) => child.name === newName)) {
      return "Item with this name already exists.";
    }

    const updateTree = (nodeId, updates, currentNode) => {
      if (currentNode.id === nodeId) {
        return { ...currentNode, ...updates };
      }
      if (currentNode.children) {
        return {
          ...currentNode,
          children: currentNode.children.map((child) =>
            updateTree(nodeId, updates, child)
          ),
        };
      }
      return currentNode;
    };
    setFileSystem((prev) => updateTree(nodeId, { name: newName }, prev));
    return true;
  };

  // Drag and drop
  const moveNode = (sourceId, destinationId) => {
    const newTree = deepClone(fileSystem);
    let sourceNode = null;
    let destinationNode = null;

    // First, find the nodes to be moved and the destination
    const findAndRemove = (node) => {
      if (node.children) {
        const index = node.children.findIndex((child) => child.id === sourceId);
        if (index !== -1) {
          sourceNode = node.children.splice(index, 1)[0];
          return true;
        }
        for (const child of node.children) {
          if (findAndRemove(child)) return true;
        }
      }
      return false;
    };
    findAndRemove(newTree);

    // Find the destination node to add the source node
    const findDestination = (node) => {
      if (node.id === destinationId) {
        destinationNode = node;
        return true;
      }
      if (node.children) {
        for (const child of node.children) {
          if (findDestination(child)) return true;
        }
      }
      return false;
    };
    findDestination(newTree);

    // Perform validation and move
    if (sourceNode && destinationNode && destinationNode.type === "folder") {
      // Prevent dropping a folder into itself or its children
      const isSelfOrChild = (targetNode, checkId) => {
        if (targetNode.id === checkId) return true;
        if (targetNode.children) {
          return targetNode.children.some((child) =>
            isSelfOrChild(child, checkId)
          );
        }
        return false;
      };

      if (isSelfOrChild(sourceNode, destinationId)) {
        console.error("Cannot move folder into itself or its sub-folder.");
        return;
      }

      destinationNode.children.push(sourceNode);
      setFileSystem(newTree);
    }
  };

  return (
    <FileSystemContext.Provider
      value={{
        fileSystem,
        createNode,
        deleteNode,
        renameNode,
        getDirectoryById,
        moveNode,
      }}
    >
      {children}
    </FileSystemContext.Provider>
  );
};

export { FileSystemContext };
