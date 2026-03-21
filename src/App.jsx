import { useState } from 'react';
import SidebarUpload from './components/SidebarUpload';
import ChatWindow from './components/ChatWindow';
import ChatHistory from './components/ChatHistory';
import ModelPane from './components/ModelPane';
import { CONVERSATIONS as initialConversations, CHAT_MESSAGES as initialMessages, MODELS, DEFAULT_MODEL_CONFIG } from './data';

const DEFAULT_SELECTED_MODELS = ['gpt4', 'claude', 'gemini'];

function getDefaultConfigs() {
  const c = {};
  MODELS.forEach((m) => {
    c[m.id] = { ...DEFAULT_MODEL_CONFIG };
  });
  return c;
}

export default function App() {
  // Sidebar collapse states
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);

  // Model pane
  const [modelPaneOpen, setModelPaneOpen] = useState(false);
  const [activeConfigModelId, setActiveConfigModelId] = useState(null);
  // Model bindings per conversation
  const [convModels, setConvModels] = useState(() => {
    const initialMap = {};
    initialConversations.forEach((c) => {
      initialMap[c.id] = {
        ids: DEFAULT_SELECTED_MODELS,
        configs: getDefaultConfigs(),
        fileIds: []
      };
    });
    return initialMap;
  });

  // Tabs and active conversation
  const [conversations, setConversations] = useState(initialConversations);
  const [openTabs, setOpenTabs] = useState([initialConversations[0]]);
  const [activeTabId, setActiveTabId] = useState(initialConversations[0].id);

  // Messages
  const [messages, setMessages] = useState(initialMessages);

  const handleSendMessage = (systemPrompt, userPrompt) => {
    if (!activeTabId) return;
    const currentModelIds = convModels[activeTabId]?.ids || [];
    
    // Create mock responses for the selected models
    const mockResponses = {};
    currentModelIds.forEach(id => {
      mockResponses[id] = `This is a simulated response from the ${id} model based on your prompt:\n\n> ${userPrompt}\n\n*Note: This is an unsaved experiment run.*`;
    });

    const newMsg = {
      id: `msg-${Date.now()}`,
      conversationId: activeTabId,
      systemPrompt,
      userPrompt,
      responses: mockResponses,
    };
    
    setMessages((prev) => [...prev, newMsg]);
  };

  // Save Modal
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [saveExperimentName, setSaveExperimentName] = useState('');

  const handleSaveExperiment = () => {
    const activeTab = openTabs.find(t => t.id === activeTabId);
    setSaveExperimentName(activeTab ? activeTab.title : '');
    setSaveModalOpen(true);
  };

  const confirmSaveExperiment = () => {
    if (saveExperimentName.trim() && activeTabId) {
      const newTitle = saveExperimentName.trim();
      setOpenTabs(prev => prev.map(t => t.id === activeTabId ? { ...t, title: newTitle } : t));
      setConversations(prev => prev.map(c => c.id === activeTabId ? { ...c, title: newTitle } : c));
    }
    setSaveModalOpen(false);
  };

  const handleNewChat = (title) => {
    const newConv = {
      id: `conv-${Date.now()}`,
      title,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      icon: '💬',
    };
    setConversations((prev) => [newConv, ...prev]);
    setConvModels(prev => ({
      ...prev,
      [newConv.id]: { ids: DEFAULT_SELECTED_MODELS, configs: getDefaultConfigs(), fileIds: [] }
    }));
    // Automatically open the new chat as a tab and select it
    setOpenTabs((prev) => [...prev, newConv]);
    setActiveTabId(newConv.id);
  };

  const handleSelectConversation = (conv) => {
    // Add tab if not already open
    if (!openTabs.find((t) => t.id === conv.id)) {
      setOpenTabs((prev) => [...prev, conv]);
    }
    setActiveTabId(conv.id);
  };

  const handleSelectTab = (id) => {
    setActiveTabId(id);
  };

  const [closeConfirmTabId, setCloseConfirmTabId] = useState(null);

  const handleCloseTabRequest = (id) => {
    // Prevent closing if it's the very last open tab
    if (openTabs.length === 1 && openTabs[0].id === id) {
      alert("You must always have at least one chat conversation open.");
      return;
    }
    setCloseConfirmTabId(id);
  };

  const confirmCloseTab = (saveData) => {
    const id = closeConfirmTabId;
    setCloseConfirmTabId(null);
    if (!id) return;

    if (saveData) {
      console.log(`Saved model config for conversation: ${id}`);
    }

    setOpenTabs((prev) => {
      const remaining = prev.filter((t) => t.id !== id);
      if (activeTabId === id) {
        setActiveTabId(remaining.length > 0 ? remaining[remaining.length - 1].id : null);
      }
      return remaining;
    });
  };

  const currentModels = convModels[activeTabId] || { ids: [], configs: {} };

  const handleModelsChange = (newIds) => {
    if (!activeTabId) return;
    setConvModels(prev => ({
      ...prev,
      [activeTabId]: { ...prev[activeTabId], ids: newIds }
    }));
  };

  const handleReorderTabs = (draggedId, targetId) => {
    if (draggedId === targetId) return;
    
    setOpenTabs((prev) => {
      const draggedIndex = prev.findIndex(t => t.id === draggedId);
      const targetIndex = prev.findIndex(t => t.id === targetId);
      if (draggedIndex === -1 || targetIndex === -1) return prev;
      
      const newTabs = [...prev];
      const [draggedTab] = newTabs.splice(draggedIndex, 1);
      newTabs.splice(targetIndex, 0, draggedTab);
      return newTabs;
    });
  };

  const handleToggleFileSelection = (fileId) => {
    if (!activeTabId) return;
    setConvModels(prev => {
      const current = prev[activeTabId];
      if (!current) return prev;
      const fileIds = current.fileIds || [];
      const newFileIds = fileIds.includes(fileId) 
        ? fileIds.filter(id => id !== fileId)
        : [...fileIds, fileId];
      
      return {
        ...prev,
        [activeTabId]: { ...current, fileIds: newFileIds }
      };
    });
  };

  const handleToggleFolderSelection = (folderFiles) => {
    if (!activeTabId) return;
    setConvModels(prev => {
      const current = prev[activeTabId];
      if (!current) return prev;
      const fileIds = current.fileIds || [];
      const allIncluded = folderFiles.every(f => fileIds.includes(f.id));
      
      let newFileIds;
      if (allIncluded) {
        // Deselect all
        const folderIdSet = new Set(folderFiles.map(f => f.id));
        newFileIds = fileIds.filter(id => !folderIdSet.has(id));
      } else {
        // Select all
        const existingSet = new Set(fileIds);
        folderFiles.forEach(f => existingSet.add(f.id));
        newFileIds = Array.from(existingSet);
      }

      return {
        ...prev,
        [activeTabId]: { ...current, fileIds: newFileIds }
      };
    });
  };

  const handleConfigChange = (modelId, field, value) => {
    if (!activeTabId) return;
    setConvModels(prev => ({
      ...prev,
      [activeTabId]: {
        ...prev[activeTabId],
        configs: {
          ...prev[activeTabId].configs,
          [modelId]: { ...prev[activeTabId].configs[modelId], [field]: value }
        }
      }
    }));
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-surface-900">
      {/* Top header bar */}
      <header className="flex items-center justify-between px-5 py-2.5 border-b border-surface-600 bg-surface-800 flex-shrink-0 z-10">
        {/* Logo mark */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center shadow-glow">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth={2.5}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-sm font-bold gradient-text">Prompt Playground</span>
        </div>
      </header>

      {/* Main layout row */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar */}
        <SidebarUpload
          collapsed={leftCollapsed}
          onToggle={() => setLeftCollapsed((v) => !v)}
          selectedFileIds={currentModels.fileIds || []}
          onToggleFileSelection={handleToggleFileSelection}
          onToggleFolderSelection={handleToggleFolderSelection}
        />

        {/* Center chat */}
        <ChatWindow
          tabs={openTabs}
          activeTabId={activeTabId}
          onSelectTab={handleSelectTab}
          onCloseTab={handleCloseTabRequest}
          onReorderTabs={handleReorderTabs}
          selectedModelIds={currentModels.ids}
          selectedFileIds={currentModels.fileIds || []}
          onAddModels={() => {
            setActiveConfigModelId(null);
            setModelPaneOpen(true);
          }}
          onRemoveModel={(mId) => handleModelsChange(currentModels.ids.filter(id => id !== mId))}
          onModelClick={(mId) => {
            setActiveConfigModelId(mId);
            setModelPaneOpen(true);
          }}
          messages={messages}
          onSendPrompt={handleSendMessage}
          onSaveExperiment={handleSaveExperiment}
        />

        {/* Right sidebar */}
        <ChatHistory
          collapsed={rightCollapsed}
          onToggle={() => setRightCollapsed((v) => !v)}
          activeConvId={activeTabId}
          onSelectConv={handleSelectConversation}
          openTabs={openTabs}
          conversations={conversations}
          onNewChat={handleNewChat}
        />
      </div>

      <ModelPane
        open={modelPaneOpen}
        onClose={() => setModelPaneOpen(false)}
        selectedModelIds={currentModels.ids}
        onModelsChange={handleModelsChange}
        configs={currentModels.configs}
        onConfigChange={handleConfigChange}
        activeConfigModelId={activeConfigModelId}
        onSetActiveConfigModelId={setActiveConfigModelId}
      />

      {/* Save Experiment Modal overlay */}
      {saveModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-800 border border-surface-600 rounded-xl shadow-2xl w-full max-w-sm flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Save Experiment</h3>
            <div className="mb-4">
              <label className="text-xxs font-semibold text-gray-500 uppercase tracking-widest px-1 block mb-1">
                Experiment Name
              </label>
              <input
                autoFocus
                type="text"
                placeholder="e.g. Code Review Prompt Test"
                value={saveExperimentName}
                onChange={(e) => setSaveExperimentName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') confirmSaveExperiment();
                  if (e.key === 'Escape') setSaveModalOpen(false);
                }}
                className="input-field w-full text-xs"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSaveModalOpen(false)}
                className="btn-ghost px-3 py-1.5 text-xs text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={confirmSaveExperiment}
                disabled={!saveExperimentName.trim()}
                className="btn-primary px-4 py-1.5 text-xs disabled:opacity-50"
              >
                Confirm Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Close Confirm Modal overlay */}
      {closeConfirmTabId && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-800 border border-surface-600 rounded-xl shadow-2xl w-full max-w-sm flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 p-5 cursor-default">
            <h3 className="text-sm font-semibold text-white mb-3">Close Experiment</h3>
            <p className="text-xs text-gray-400 mb-5 leading-relaxed">
              Do you want to save model settings before closing this conversation?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setCloseConfirmTabId(null)}
                className="btn-ghost px-3 py-1.5 text-xs text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => confirmCloseTab(false)}
                className="btn-ghost px-3 py-1.5 text-xs text-red-400 hover:text-red-300 border border-surface-600"
              >
                No
              </button>
              <button
                onClick={() => confirmCloseTab(true)}
                className="btn-primary px-4 py-1.5 text-xs"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
