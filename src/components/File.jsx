import React from 'react';
import { FaFile } from 'react-icons/fa';

const File = ({ node }) => {
  return (
    <div className="flex items-center my-1 p-1 hover:bg-gray-200 rounded-md">
      <FaFile className="text-gray-500" />
      <span className="ml-2">{node.name}</span>
    </div>
  );
};

export default File;