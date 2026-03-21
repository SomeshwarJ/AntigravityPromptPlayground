import { useState, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  File,
  FolderOpen,
  Plus,
  ChevronRight,
  ChevronDown,
  Image,
  FileCode,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  CheckSquare,
  Square,
} from 'lucide-react';
import { UPLOADED_FILES } from '../data';

const FileIcon = ({ type }) => {
  const iconMap = {
    pdf: <File className="w-3.5 h-3.5 text-red-400" />,
    txt: <FileText className="w-3.5 h-3.5 text-gray-400" />,
    doc: <FileCode className="w-3.5 h-3.5 text-blue-400" />,
    png: <Image className="w-3.5 h-3.5 text-green-400" />,
  };
  return iconMap[type] || <File className="w-3.5 h-3.5 text-gray-400" />;
};

export default function SidebarUpload({ 
  collapsed, 
  onToggle,
  selectedFileIds = [],
  onToggleFileSelection,
  onToggleFolderSelection
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [folders, setFolders] = useState(['Documents']);
  const [openFolders, setOpenFolders] = useState({ 'Documents': true });
  const [files, setFiles] = useState(UPLOADED_FILES);
  const fileInputRef = useRef(null);

  const [showFolderModal, setShowFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [uploadTargetFolder, setUploadTargetFolder] = useState('Documents');

  const handleFileUpload = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (!selectedFiles.length) return;

    const newFiles = selectedFiles.map(f => {
      let type = 'txt';
      const name = f.name.toLowerCase();
      if (name.endsWith('.pdf')) type = 'pdf';
      else if (name.endsWith('.png') || name.endsWith('.jpg') || name.endsWith('.jpeg')) type = 'png';
      else if (name.endsWith('.doc') || name.endsWith('.docx')) type = 'doc';

      return {
        id: Math.random().toString(36).substring(2, 9),
        name: f.name,
        type,
        size: (f.size / 1024 < 1024) ? (f.size / 1024).toFixed(1) + ' KB' : (f.size / 1048576).toFixed(1) + ' MB',
        folder: uploadTargetFolder || 'Documents'
      };
    });

    setFiles(prev => [...prev, ...newFiles]);
    if (uploadTargetFolder) {
      setOpenFolders(prev => ({ ...prev, [uploadTargetFolder]: true }));
    }
    
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCreateFolderClick = () => {
    setNewFolderName('');
    setShowFolderModal(true);
  };

  const confirmCreateFolder = () => {
    if (newFolderName.trim()) {
      const folderName = newFolderName.trim();
      if (!folders.includes(folderName)) {
        setFolders(prev => [...prev, folderName]);
        setOpenFolders(prev => ({ ...prev, [folderName]: true }));
      }
    }
    setShowFolderModal(false);
  };

  const toggleFolder = (folderName) => {
    setOpenFolders(prev => ({ ...prev, [folderName]: !prev[folderName] }));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  if (collapsed) {
    return (
      <div className="flex flex-col items-center gap-3 py-4 px-2 border-r border-surface-600 bg-surface-800 w-12 transition-all duration-300">
        <button
          onClick={onToggle}
          className="text-gray-400 hover:text-accent transition-colors p-1 rounded"
          title="Expand sidebar"
        >
          <PanelLeftOpen className="w-4 h-4" />
        </button>
        <UploadCloud className="w-4 h-4 text-gray-600" />
        <FileText className="w-4 h-4 text-gray-600" />
      </div>
    );
  }

  return (
    <div className="flex flex-col border-r border-surface-600 bg-surface-800 transition-all duration-300 w-64 flex-shrink-0">
      {/* Header */}
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-slow" />
          <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest">
            Documents
          </span>
        </div>
        <button
          onClick={onToggle}
          className="text-gray-500 hover:text-gray-300 transition-colors"
          title="Collapse sidebar"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-col gap-3 p-3 overflow-y-auto flex-1">
        {/* Drop Zone */}
        <div
          className={`drag-zone ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDrag}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => {
            setUploadTargetFolder('Documents');
            fileInputRef.current?.click();
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            multiple
            accept=".png,.pdf,.txt,.doc,.docx"
            onChange={handleFileUpload}
          />
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center">
              <UploadCloud className="w-4 h-4 text-accent" />
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Drop files here or{' '}
              <span className="text-accent font-medium">click to upload</span>
            </p>
            <div className="flex flex-wrap gap-1 justify-center">
              {['PNG', 'PDF', 'TXT', 'DOC'].map((t) => (
                <span
                  key={t}
                  className="text-xxs bg-surface-600 text-gray-500 px-1.5 py-0.5 rounded font-mono"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Upload Stats */}
        <div className="flex items-center justify-between text-xs text-gray-500 px-1">
          <span className="flex items-center gap-1">
            <FileText className="w-3 h-3" />
            {files.length} files uploaded
          </span>
          <span className="text-accent font-medium">{files.length}/10</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            className="btn-primary flex-1 justify-center text-xs py-1.5"
            onClick={() => {
              setUploadTargetFolder('Documents');
              fileInputRef.current?.click();
            }}
          >
            <UploadCloud className="w-3.5 h-3.5" />
            Upload Files
          </button>
          <button 
            onClick={handleCreateFolderClick}
            className="btn-ghost text-xs px-2.5 py-1.5 border border-surface-500"
          >
            <Plus className="w-3.5 h-3.5" />
            Folder
          </button>
        </div>

        {/* File Explorer */}
        <div className="mt-1 flex flex-col gap-2">
          {folders.map(folderName => {
            const folderFiles = files.filter(f => f.folder === folderName);
            const isFolderOpen = openFolders[folderName];

            return (
              <div key={folderName}>
                <div className="flex items-center justify-between mb-1 w-full group pr-1">
                  <button
                    className="flex items-center gap-1 text-xs text-gray-400 font-semibold uppercase tracking-wider px-1 hover:text-gray-300 transition-colors"
                    onClick={() => toggleFolder(folderName)}
                  >
                    {isFolderOpen ? (
                      <ChevronDown className="w-3 h-3" />
                    ) : (
                      <ChevronRight className="w-3 h-3" />
                    )}
                    <FolderOpen className="w-3.5 h-3.5 text-yellow-500" />
                    {folderName}
                  </button>
                  <div className="flex items-center gap-0.5">
                    <button
                      className="text-gray-500 hover:text-accent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-0.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadTargetFolder(folderName);
                        fileInputRef.current?.click();
                      }}
                      title="Upload to folder"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      className="text-gray-500 hover:text-accent opacity-40 group-hover:opacity-100 transition-opacity flex items-center justify-center p-0.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (folderFiles.length > 0) {
                          onToggleFolderSelection?.(folderFiles);
                        }
                      }}
                      title="Select all files in folder"
                    >
                      {folderFiles.length > 0 && folderFiles.every(f => selectedFileIds.includes(f.id)) ? (
                        <CheckSquare className="w-3.5 h-3.5 text-accent" />
                      ) : (
                        <Square className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {isFolderOpen && (
                  <div className="pl-4 flex flex-col gap-0.5">
                    {folderFiles.length === 0 ? (
                      <p className="text-gray-600 text-xxs italic px-2 py-1">Empty folder</p>
                    ) : (
                      folderFiles.map((file) => (
                        <div
                          key={file.id}
                          className={`vscode-tree-item group justify-between cursor-pointer ${selectedFileIds.includes(file.id) ? 'bg-surface-600/50 text-white' : ''}`}
                          onClick={() => onToggleFileSelection?.(file.id)}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="text-gray-500 flex-shrink-0">
                              {selectedFileIds.includes(file.id) ? (
                                <CheckSquare className="w-3.5 h-3.5 text-accent" />
                              ) : (
                                <Square className="w-3.5 h-3.5 group-hover:text-gray-400 transition-colors" />
                              )}
                            </div>
                            <FileIcon type={file.type} />
                            <span className="truncate text-xs">{file.name}</span>
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-xxs text-gray-600">{file.size}</span>
                            <button
                              className="p-0.5 hover:text-red-400 transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                setFiles((f) => f.filter((x) => x.id !== file.id));
                              }}
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Folder Name Modal overlay */}
      {showFolderModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-800 border border-surface-600 rounded-xl shadow-2xl w-full max-w-sm flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Create New Folder</h3>
            <div className="mb-4">
              <label className="text-xxs font-semibold text-gray-500 uppercase tracking-widest px-1 block mb-1">
                Folder Name
              </label>
              <input
                autoFocus
                type="text"
                placeholder="e.g. Design Assets"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') confirmCreateFolder();
                  if (e.key === 'Escape') setShowFolderModal(false);
                }}
                className="input-field w-full text-xs"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowFolderModal(false)}
                className="btn-ghost px-3 py-1.5 text-xs text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={confirmCreateFolder}
                disabled={!newFolderName.trim()}
                className="btn-primary px-4 py-1.5 text-xs disabled:opacity-50"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
