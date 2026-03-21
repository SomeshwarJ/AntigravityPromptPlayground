import { useState, useRef, useEffect } from 'react';
import {
  Plus,
  Send,
  Save,
  ChevronLeft,
  ChevronRight,
  Settings2,
  Sparkles,
  RotateCcw,
  Cpu,
  X,
  Bot,
  Wand2,
  FileText,
} from 'lucide-react';
import ResponseCard from './ResponseCard';
import PromptLibraryModal from './PromptLibraryModal';
import { MODELS, UPLOADED_FILES } from '../data';

// ── Tabs bar ──────────────────────────────────────────────────────────────────
function TabsBar({ tabs, activeTabId, onSelectTab, onCloseTab, onReorderTabs }) {
  const [dragOverTabId, setDragOverTabId] = useState(null);

  return (
    <div className="flex items-center border-b border-surface-600 bg-surface-800 overflow-x-auto flex-shrink-0">
      <div className="flex items-center">
        {tabs.length === 0 ? (
          <div className="flex items-center gap-2 px-4 py-2">
            <Bot className="w-3.5 h-3.5 text-gray-600" />
            <span className="text-xs text-gray-600 italic">No conversation open</span>
          </div>
        ) : (
          tabs.map((tab) => (
            <div
              key={tab.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', tab.id);
                e.dataTransfer.effectAllowed = 'move';
              }}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                if (dragOverTabId !== tab.id) setDragOverTabId(tab.id);
              }}
              onDragLeave={() => {
                if (dragOverTabId === tab.id) setDragOverTabId(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverTabId(null);
                const draggedTabId = e.dataTransfer.getData('text/plain');
                if (draggedTabId && draggedTabId !== tab.id && onReorderTabs) {
                  onReorderTabs(draggedTabId, tab.id);
                }
              }}
              className={`tab-item ${activeTabId === tab.id ? 'active' : ''} ${dragOverTabId === tab.id ? 'bg-surface-700 border-l border-l-accent border-opacity-50' : ''} cursor-grab active:cursor-grabbing`}
              onClick={() => onSelectTab(tab.id)}
            >
              <span className="text-sm flex-shrink-0">{tab.icon}</span>
              <span className="truncate max-w-[120px]">{tab.title}</span>
              <button
                className="ml-1 text-gray-600 hover:text-gray-300 transition-colors opacity-60 hover:opacity-100 flex-shrink-0 p-0.5"
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseTab(tab.id);
                }}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ── Model badges strip ─────────────────────────────────────────────────────────
function ModelStrip({ selectedModelIds, onAddModels, onRemoveModel, onModelClick }) {
  const selectedModels = MODELS.filter((m) => selectedModelIds.includes(m.id));
  return (
    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-surface-600 bg-surface-800/80 flex-shrink-0 z-10">
      <span className="text-xs text-gray-500 font-medium">Selected Models:</span>
      <div className="flex items-center gap-1.5 flex-wrap flex-1">
        {selectedModels.length === 0 ? (
          <span className="text-xs text-gray-600 italic">None</span>
        ) : (
          selectedModels.map((m) => (
            <span
              key={m.id}
              onClick={() => onModelClick(m.id)}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border cursor-pointer hover:brightness-110 transition-all select-none group"
              style={{
                backgroundColor: `${m.color}15`,
                borderColor: `${m.color}40`,
                color: m.color,
              }}
              title="Click to configure"
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: m.color }}
              />
              {m.label}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveModel(m.id);
                }}
                className="opacity-60 hover:opacity-100 transition-opacity ml-0.5 p-0.5"
                title="Remove model"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))
        )}
      </div>
      <button
        id="add-models-btn"
        className="btn-primary text-xs py-1"
        onClick={onAddModels}
      >
        <Plus className="w-3.5 h-3.5" />
        Add Models
      </button>
    </div>
  );
}

// ── Carousel ──────────────────────────────────────────────────────────────────
function Carousel({ message, selectedModelIds }) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const modelsToShow = selectedModelIds.filter((id) => message.responses[id]);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) el.addEventListener('scroll', checkScroll, { passive: true });
    return () => el?.removeEventListener('scroll', checkScroll);
  }, [modelsToShow.length]);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  if (modelsToShow.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-600">
        <div className="text-center">
          <Cpu className="w-10 h-10 mx-auto mb-2 opacity-30" />
          <p className="text-sm">Add models to see responses</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 relative flex items-stretch min-h-0 overflow-hidden">
      {canScrollLeft && (
        <button
          onClick={() => scroll(-1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-surface-600 border border-surface-500 flex items-center justify-center text-gray-400 hover:text-white hover:bg-surface-500 transition-all shadow-card"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}

      <div
        ref={scrollRef}
        className="flex gap-3 px-4 py-4 overflow-x-auto flex-1"
        style={{ scrollbarWidth: 'none' }}
      >
        {modelsToShow.map((modelId) => (
          <ResponseCard
            key={modelId}
            modelId={modelId}
            response={message.responses[modelId]}
          />
        ))}
      </div>

      {canScrollRight && (
        <button
          onClick={() => scroll(1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-surface-600 border border-surface-500 flex items-center justify-center text-gray-400 hover:text-white hover:bg-surface-500 transition-all shadow-card"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

// ── Prompt Input Area ─────────────────────────────────────────────────────────
function PromptInputArea({ systemPrompt, userPrompt, onSystemChange, onUserChange, onSend, onClear, onOpenLibrary }) {
  return (
    <div className="border-t border-surface-600 p-3 bg-surface-800/80 flex-shrink-0">
      <div className="flex flex-col gap-2">
        {/* System prompt */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label className="text-xxs font-semibold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-1">
              <Settings2 className="w-3 h-3" />
              System Prompt
            </label>
            <button
              onClick={onOpenLibrary}
              className="flex items-center gap-1 text-xxs text-accent hover:text-white px-2 py-0.5 rounded-md hover:bg-accent/20 transition-colors"
              title="Open Prompt Library"
            >
              <Wand2 className="w-3 h-3" />
              Templates
            </button>
          </div>
          <textarea
            id="system-prompt-input"
            value={systemPrompt}
            onChange={(e) => onSystemChange(e.target.value)}
            rows={2}
            placeholder="You are a helpful AI assistant..."
            className="input-field text-xs resize-none leading-relaxed font-mono"
          />
        </div>

        {/* User prompt */}
        <div className="flex gap-2 items-end">
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-xxs font-semibold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-accent" />
              User Prompt
            </label>
            <textarea
              id="user-prompt-input"
              value={userPrompt}
              onChange={(e) => onUserChange(e.target.value)}
              rows={2}
              placeholder="Ask anything..."
              className="input-field text-xs resize-none leading-relaxed"
            />
          </div>

          <div className="flex flex-col gap-2 flex-shrink-0">
            <button
              id="send-prompt-btn"
              onClick={onSend}
              className="btn-primary px-4 py-2"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
            <button
              onClick={onClear}
              className="btn-ghost px-4 py-2 border border-surface-500"
            >
              <RotateCcw className="w-4 h-4" />
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main ChatWindow ────────────────────────────────────────────────────────────
export default function ChatWindow({
  tabs,
  activeTabId,
  onSelectTab,
  onCloseTab,
  onReorderTabs,
  selectedModelIds,
  onAddModels,
  onRemoveModel,
  onModelClick,
  selectedFileIds = [],
  messages,
  onSendPrompt,
  onSaveExperiment,
}) {
  const activeMessages = messages.filter((m) => m.conversationId === activeTabId);
  const activeConversation = activeMessages.length > 0 ? activeMessages[0] : null;
  const activeTab = tabs.find((t) => t.id === activeTabId);
  const selectedFiles = UPLOADED_FILES.filter(f => selectedFileIds.includes(f.id));

  const [systemPrompt, setSystemPrompt] = useState(
    activeConversation?.systemPrompt ||
      'You are a helpful, creative, and knowledgeable AI assistant.'
  );
  const [userPrompt, setUserPrompt] = useState(
    activeConversation?.userPrompt || ''
  );
  
  const [libraryOpen, setLibraryOpen] = useState(false);

  const handleSend = () => {
    if (!systemPrompt || (!userPrompt && activeMessages.length > 0)) return;
    onSendPrompt(systemPrompt, userPrompt);
    setUserPrompt('');
  };

  const handleClear = () => {
    setSystemPrompt('');
    setUserPrompt('');
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-surface-900">
      {/* Tabs */}
      <TabsBar
        tabs={tabs}
        activeTabId={activeTabId}
        onSelectTab={onSelectTab}
        onCloseTab={onCloseTab}
        onReorderTabs={onReorderTabs}
      />

      <ModelStrip 
        selectedModelIds={selectedModelIds} 
        onAddModels={onAddModels} 
        onRemoveModel={onRemoveModel}
        onModelClick={onModelClick}
      />

      {/* Main content */}
      {activeConversation ? (
        <>
          {/* Conversation info */}
          <div className="px-4 py-2.5 border-b border-surface-700 bg-surface-800/40 flex items-center gap-2 flex-shrink-0">
            <span className="text-base">{activeTab?.icon}</span>
            <div>
              <h2 className="text-sm font-semibold text-white">{activeTab?.title}</h2>
              <p className="text-xxs text-gray-600">
                {selectedModelIds.length} model{selectedModelIds.length !== 1 ? 's' : ''} · {activeTab?.date} at {activeTab?.time}
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button 
                onClick={onSaveExperiment}
                className="btn-ghost text-xs border border-surface-500 py-1 px-2.5"
              >
                <Save className="w-3.5 h-3.5" />
                Save Experiment
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col">
            {activeMessages.map((msg, index) => (
              <div key={msg.id} className="border-b border-surface-700 last:border-0 pb-8 pt-6 px-6 relative group animate-in fade-in slide-in-from-bottom-4 duration-300">
                {/* Prompts Side by Side */}
                <div className="mb-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                  {/* System & Context configuration for this turn */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-surface-700 border border-surface-600 flex items-center justify-center flex-shrink-0 shadow-sm mt-1">
                      <Settings2 className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="flex-1 bg-surface-800/80 rounded-xl rounded-tl-sm border border-surface-600 p-4 relative shadow-sm min-w-0">
                      <span className="absolute -top-2.5 left-4 bg-surface-900 border border-surface-600 rounded-md px-2 py-0.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest shadow-sm">
                        System Instructions
                      </span>
                      <p className="text-sm text-gray-300 leading-relaxed font-mono whitespace-pre-wrap mt-0.5">{msg.systemPrompt}</p>
                    </div>
                  </div>

                  {/* User message */}
                  <div className="flex gap-4 justify-end">
                    <div className="flex-1 min-w-0">
                      <div className="bg-accent/15 border border-accent/30 rounded-2xl rounded-tr-sm p-4 ml-auto text-sm text-white leading-relaxed shadow-sm whitespace-pre-wrap">
                        {msg.userPrompt}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-accent flex items-center justify-center text-xs font-bold text-white flex-shrink-0 shadow-md mt-1">
                      U
                    </div>
                  </div>
                </div>

                {/* Responses (Carousel) */}
                <div className="pl-12">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-surface-700 border border-surface-600 flex items-center justify-center shadow-sm">
                      <Sparkles className="w-3 h-3 text-accent" />
                    </div>
                    <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Model Responses
                    </span>
                  </div>
                  {/* Carousel (constrained height to prevent infinite stretch) */}
                  <div style={{ height: '400px' }} className="w-full flex bg-surface-800/30 rounded-xl border border-surface-600/50 overflow-hidden shadow-inner">
                    <Carousel message={msg} selectedModelIds={selectedModelIds} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* Empty state */
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-xs">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-accent opacity-70" />
            </div>
            <h3 className="text-lg font-semibold gradient-text mb-2">Prompt Playground</h3>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">
              Compare AI model responses side-by-side. Select an experiment from the sidebar or start a new prompt.
            </p>
            <div className="flex flex-col gap-2">
              <p className="text-xs text-gray-600">
                ← Select an experiment from the sidebar
              </p>
              <p className="text-xs text-gray-600">or enter prompts below ↓</p>
            </div>
          </div>
        </div>
      )}

      {/* Attached Files Strip */}
      {selectedFiles.length > 0 && (
        <div className="px-4 py-2 flex gap-2 items-center overflow-x-auto bg-surface-800 flex-shrink-0 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <span className="text-xxs text-gray-500 font-semibold uppercase tracking-wider flex-shrink-0">
            Attached Context:
          </span>
          <div className="flex gap-2">
            {selectedFiles.map(f => (
              <div key={f.id} className="flex items-center gap-1.5 px-2 py-1 bg-surface-700/50 border border-surface-600 rounded text-xs text-gray-300 whitespace-nowrap shadow-sm">
                <FileText className="w-3.5 h-3.5 text-accent" />
                {f.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Prompt input */}
      <PromptInputArea
        systemPrompt={systemPrompt}
        userPrompt={userPrompt}
        onSystemChange={setSystemPrompt}
        onUserChange={setUserPrompt}
        onSend={handleSend}
        onClear={handleClear}
        onOpenLibrary={() => setLibraryOpen(true)}
      />

      {/* Prompt Library Modal */}
      {libraryOpen && (
        <PromptLibraryModal
          open={libraryOpen}
          onClose={() => setLibraryOpen(false)}
          onSelect={(sys, user) => {
            setSystemPrompt(sys);
            if (user) setUserPrompt(user);
          }}
        />
      )}
    </div>
  );
}
