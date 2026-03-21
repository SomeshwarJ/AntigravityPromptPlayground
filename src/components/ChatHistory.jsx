import { useState } from 'react';
import {
  MessageSquare,
  Clock,
  ChevronRight,
  ChevronDown,
  Hash,
  Calendar,
  PanelRightClose,
  PanelRightOpen,
  Search,
  Plus,
} from 'lucide-react';

function formatDate(dateStr) {
  const d = new Date(dateStr);
  const today = new Date('2026-03-21');
  const diff = Math.floor((today - d) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return `${diff} days ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function ChatHistory({
  collapsed,
  onToggle,
  activeConvId,
  onSelectConv,
  openTabs,
  conversations,
  onNewChat,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedGroup, setExpandedGroup] = useState('recent');
  
  const [showNewModal, setShowNewModal] = useState(false);
  const [newChatTitle, setNewChatTitle] = useState('');

  const filtered = conversations.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (collapsed) {
    return (
      <div className="flex flex-col items-center gap-3 py-4 px-2 border-l border-surface-600 bg-surface-800 w-12 transition-all duration-300">
        <button
          onClick={onToggle}
          className="text-gray-400 hover:text-accent transition-colors p-1 rounded"
          title="Expand experiments"
        >
          <PanelRightOpen className="w-4 h-4" />
        </button>
        <MessageSquare className="w-4 h-4 text-gray-600" />
        <Clock className="w-4 h-4 text-gray-600" />
      </div>
    );
  }

  return (
    <div className="flex flex-col border-l border-surface-600 bg-surface-800 w-64 flex-shrink-0 transition-all duration-300">
      {/* Header */}
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
          <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest">
            Experiments
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowNewModal(true)}
            className="text-gray-400 hover:text-white transition-colors"
            title="New Experiment"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={onToggle}
            className="text-gray-500 hover:text-gray-300 transition-colors"
            title="Collapse experiments"
          >
            <PanelRightClose className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-3 py-2 border-b border-surface-600">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-600" />
          <input
            type="text"
            placeholder="Search experiments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-7 text-xs py-1.5"
          />
        </div>
      </div>

      {/* Tree */}
      <div className="flex-1 overflow-y-auto p-2">
        {/* Recent Group */}
        <div className="mb-2">
          <button
            className="flex items-center gap-1 text-xxs text-gray-500 font-semibold uppercase tracking-widest px-1 py-1 w-full hover:text-gray-400 transition-colors"
            onClick={() => setExpandedGroup((g) => (g === 'recent' ? '' : 'recent'))}
          >
            {expandedGroup === 'recent' ? (
              <ChevronDown className="w-3 h-3" />
            ) : (
              <ChevronRight className="w-3 h-3" />
            )}
            Recent
          </button>

          {expandedGroup === 'recent' && (
            <div className="mt-1 flex flex-col gap-0.5">
              {filtered.map((conv) => {
                const isActive = activeConvId === conv.id;
                const isOpen = openTabs.some((t) => t.id === conv.id);
                return (
                  <div
                    key={conv.id}
                    className={`vscode-tree-item group flex-col items-start gap-0 py-2 px-2.5 rounded-md ${
                      isActive ? 'active' : ''
                    }`}
                    onClick={() => onSelectConv(conv)}
                  >
                    <div className="flex items-center gap-2 w-full">
                      <span className="text-base leading-none">{conv.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <span
                            className={`text-xs font-medium truncate ${
                              isActive ? 'text-white' : 'text-gray-300'
                            }`}
                          >
                            {conv.title}
                          </span>
                          {isOpen && (
                            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                          )}
                        </div>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Calendar className="w-2.5 h-2.5 text-gray-600" />
                          <span className="text-xxs text-gray-600">
                            {formatDate(conv.date)} · {conv.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <p className="text-xs text-gray-600 text-center py-4">No experiments found</p>
              )}
            </div>
          )}
        </div>

        {/* Archived Group (decorative) */}
        <div>
          <button
            className="flex items-center gap-1 text-xxs text-gray-500 font-semibold uppercase tracking-widest px-1 py-1 w-full hover:text-gray-400 transition-colors"
            onClick={() => setExpandedGroup((g) => (g === 'archived' ? '' : 'archived'))}
          >
            {expandedGroup === 'archived' ? (
              <ChevronDown className="w-3 h-3" />
            ) : (
              <ChevronRight className="w-3 h-3" />
            )}
            Archived
          </button>
          {expandedGroup === 'archived' && (
            <p className="text-xxs text-gray-600 px-4 py-2">No archived experiments</p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-3 py-2 border-t border-surface-600 flex-shrink-0">
        <div className="flex items-center justify-between">
          <span className="text-xxs text-gray-600">{conversations.length} experiments</span>
          <div className="flex items-center gap-1">
            <Hash className="w-3 h-3 text-gray-600" />
            <span className="text-xxs text-gray-600">Playground v1.0</span>
          </div>
        </div>
      </div>

      {/* New Chat Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowNewModal(false)}
          />
          <div className="relative bg-surface-800 border border-surface-600 rounded-xl shadow-2xl w-full max-w-sm flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Create New Experiment</h3>
            <div className="mb-4">
              <label className="text-xxs font-semibold text-gray-500 uppercase tracking-widest px-1 block mb-1">
                Experiment Title
              </label>
              <input
                autoFocus
                type="text"
                placeholder="e.g. Brainstorming session"
                value={newChatTitle}
                onChange={(e) => setNewChatTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && newChatTitle.trim()) {
                    onNewChat(newChatTitle.trim());
                    setNewChatTitle('');
                    setShowNewModal(false);
                  }
                }}
                className="input-field"
              />
            </div>
            <div className="flex items-center justify-end gap-2">
              <button 
                className="btn-ghost"
                onClick={() => {
                  setNewChatTitle('');
                  setShowNewModal(false);
                }}
              >
                Cancel
              </button>
              <button 
                className="btn-primary"
                disabled={!newChatTitle.trim()}
                onClick={() => {
                  onNewChat(newChatTitle.trim());
                  setNewChatTitle('');
                  setShowNewModal(false);
                }}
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
