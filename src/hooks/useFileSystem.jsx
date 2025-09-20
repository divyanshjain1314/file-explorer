import { useContext } from 'react';
import { FileSystemContext } from '../context/FileSystemContext';

const useFileSystem = () => useContext(FileSystemContext);

export { useFileSystem };