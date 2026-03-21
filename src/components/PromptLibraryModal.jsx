import { useState } from 'react';
import { X, Plus, BookOpen, Wand2 } from 'lucide-react';
import { PROMPT_LIBRARY } from '../data';

export default function PromptLibraryModal({ open, onClose, onSelect }) {
  const [activeTab, setActiveTab] = useState('public');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const [privateLibrary, setPrivateLibrary] = useState(() => {
    try {
      const saved = window.localStorage.getItem('privatePrompts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [addingNew, setAddingNew] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSys, setNewSys] = useState('');
  const [newUser, setNewUser] = useState('');

  if (!open) return null;

  const handleSave = () => {
    if (!newTitle || !newSys) return;
    const newItem = {
      id: `custom-${Date.now()}`,
      title: newTitle,
      systemPrompt: newSys,
      userPrompt: newUser,
    };
    const updated = [newItem, ...privateLibrary];
    setPrivateLibrary(updated);
    window.localStorage.setItem('privatePrompts', JSON.stringify(updated));
    setAddingNew(false);
    setNewTitle('');
    setNewSys('');
    setNewUser('');
    setActiveTab('private');
    setCurrentPage(1);
  };

  const displayedItems = activeTab === 'public' ? PROMPT_LIBRARY : privateLibrary;
  const totalPages = Math.max(1, Math.ceil(displayedItems.length / itemsPerPage));
  const currentItems = displayedItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setAddingNew(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Box */}
      <div className="relative bg-surface-800 border border-surface-600 rounded-xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-5 py-3 border-b border-surface-600 bg-surface-900 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/30 flex items-center justify-center">
              <Wand2 className="w-4 h-4 text-accent" />
            </div>
            <h2 className="text-white font-semibold">Prompt Library</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-white p-1 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {!addingNew ? (
            <div className="flex flex-col h-full min-h-[300px]">
              {/* Tabs Bar */}
              <div className="flex items-center gap-6 mb-4 border-b border-surface-600">
                <button
                  onClick={() => switchTab('public')}
                  className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${activeTab === 'public' ? 'text-white border-accent' : 'text-gray-500 border-transparent hover:text-gray-300'}`}
                >
                  Public Prompts
                </button>
                <button
                  onClick={() => switchTab('private')}
                  className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${activeTab === 'private' ? 'text-white border-accent' : 'text-gray-500 border-transparent hover:text-gray-300'}`}
                >
                  Private Prompts ({privateLibrary.length})
                </button>
                <div className="ml-auto mb-2">
                  <button
                    onClick={() => setAddingNew(true)}
                    className="btn-ghost py-1 px-2.5 text-xs text-accent border border-accent/20 hover:bg-accent/10"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    New Prompt
                  </button>
                </div>
              </div>

              {/* Grid Content */}
              <div className="flex-1">
                {currentItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-48 text-center text-gray-500 bg-surface-800/50 rounded-lg border border-surface-600 border-dashed">
                    <BookOpen className="w-8 h-8 mb-3 opacity-20" />
                    <p className="text-sm">No prompts found in this section.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {currentItems.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => {
                          onSelect(item.systemPrompt, item.userPrompt);
                          onClose();
                        }}
                        className="p-3 bg-surface-700/50 border border-surface-600 hover:border-accent/50 rounded-lg cursor-pointer transition-colors group flex flex-col h-[110px]"
                      >
                        <div className="flex items-center gap-2 mb-2 flex-shrink-0">
                          <BookOpen className="w-4 h-4 text-gray-500 group-hover:text-accent flex-shrink-0" />
                          <h3 className="text-sm font-semibold text-gray-200 group-hover:text-white truncate">{item.title}</h3>
                        </div>
                        <p className="text-xs text-gray-400 line-clamp-2 md:line-clamp-2 mb-1.5 flex-1 min-h-0 text-ellipsis break-words">
                          <span className="font-semibold text-gray-500">Sys:</span> {item.systemPrompt}
                        </p>
                        {item.userPrompt && (
                          <p className="text-xs text-gray-500 line-clamp-1 flex-shrink-0 text-ellipsis break-words">
                            <span className="font-semibold text-gray-600">User:</span> {item.userPrompt}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pagination Footer */}
              <div className="flex items-center justify-between mt-4 border-t border-surface-600 pt-3">
                <span className="text-xs text-gray-500 font-medium">
                  Page {currentPage} of {totalPages}
                </span>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(p => p - 1)}
                    className="px-2.5 py-1 bg-surface-700 text-xs font-semibold text-gray-300 rounded border border-surface-500 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-surface-600 transition-colors"
                  >
                    Prev
                  </button>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(p => p + 1)}
                    className="px-2.5 py-1 bg-surface-700 text-xs font-semibold text-gray-300 rounded border border-surface-500 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-surface-600 transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex justify-between items-center">
                <p className="text-sm font-semibold text-gray-200">Create New Prompt</p>
                <button 
                  onClick={() => setAddingNew(false)}
                  className="text-xs text-gray-500 hover:text-white"
                >
                  Cancel
                </button>
              </div>
              <div>
                <label className="text-xxs font-semibold text-gray-500 uppercase tracking-widest px-1 block mb-1">Title</label>
                <input 
                  type="text" 
                  value={newTitle} 
                  onChange={e => setNewTitle(e.target.value)} 
                  className="input-field" 
                  placeholder="e.g. JSON Validator" 
                />
              </div>
              <div>
                <label className="text-xxs font-semibold text-gray-500 uppercase tracking-widest px-1 block mb-1">System Prompt</label>
                <textarea 
                  value={newSys} 
                  onChange={e => setNewSys(e.target.value)} 
                  className="input-field min-h-[80px]" 
                  placeholder="You are a meticulous JSON validator..." 
                />
              </div>
              <div>
                <label className="text-xxs font-semibold text-gray-500 uppercase tracking-widest px-1 block mb-1">User Prompt (Optional)</label>
                <textarea 
                  value={newUser} 
                  onChange={e => setNewUser(e.target.value)} 
                  className="input-field min-h-[60px]" 
                  placeholder="Validate this JSON:\n```json\n\n```" 
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button onClick={() => setAddingNew(false)} className="btn-ghost">Discard</button>
                <button onClick={handleSave} className="btn-primary" disabled={!newTitle || !newSys}>Save Prompt</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
