import { useState, useRef, useEffect } from 'react';
import {
  X,
  ChevronDown,
  ChevronUp,
  Sliders,
  Zap,
  Check,
  Plus,
  Cpu,
} from 'lucide-react';
import { MODELS, REASONING_EFFORTS, DEFAULT_MODEL_CONFIG } from '../data';

function ModelConfigCard({ model, config, onChange, onRemove }) {
  // Render full config card
  return (
    <div className="rounded-xl border border-surface-500 overflow-hidden mb-3 animate-in fade-in slide-in-from-top-2 duration-200">
      {/* Model header */}
      <div
        className="flex items-center justify-between px-3 py-2.5"
        style={{ background: `linear-gradient(90deg, ${model.color}18 0%, transparent 100%)` }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: model.color, boxShadow: `0 0 6px ${model.color}80` }}
          />
          <div>
            <p className="text-sm font-semibold text-white">{model.label}</p>
            <p className="text-xxs text-gray-500">{model.provider}</p>
          </div>
        </div>
      </div>

      {/* Config sliders */}
      <div className="px-3 py-3 space-y-3 bg-surface-700/50">
        {/* Temperature */}
        <div>
          <div className="flex justify-between mb-1.5">
            <label className="text-xs text-gray-400 font-medium flex items-center gap-1">
              <Zap className="w-3 h-3 text-yellow-500" />
              Temperature
            </label>
            <span className="text-xs font-mono text-accent">{config.temperature.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="2"
            step="0.01"
            value={config.temperature}
            onChange={(e) => onChange(model.id, 'temperature', parseFloat(e.target.value))}
            className="slider-track w-full"
            style={{
              background: `linear-gradient(to right, #6d6bfa ${(config.temperature / 2) * 100}%, #2a3045 ${(config.temperature / 2) * 100}%)`,
            }}
          />
          <div className="flex justify-between text-xxs text-gray-600 mt-1">
            <span>Precise</span>
            <span>Creative</span>
          </div>
        </div>

        {/* Top P */}
        <div>
          <div className="flex justify-between mb-1.5">
            <label className="text-xs text-gray-400 font-medium flex items-center gap-1">
              <Sliders className="w-3 h-3 text-blue-400" />
              Top_p
            </label>
            <span className="text-xs font-mono text-accent">{config.topP.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={config.topP}
            onChange={(e) => onChange(model.id, 'topP', parseFloat(e.target.value))}
            className="slider-track w-full"
            style={{
              background: `linear-gradient(to right, #6d6bfa ${config.topP * 100}%, #2a3045 ${config.topP * 100}%)`,
            }}
          />
          <div className="flex justify-between text-xxs text-gray-600 mt-1">
            <span>Focused</span>
            <span>Diverse</span>
          </div>
        </div>

        {/* Reasoning Effort */}
        <div>
          <label className="text-xs text-gray-400 font-medium flex items-center gap-1 mb-1.5">
            <Cpu className="w-3 h-3 text-purple-400" />
            Reasoning Effort
          </label>
          <select
            value={config.reasoningEffort}
            onChange={(e) => onChange(model.id, 'reasoningEffort', e.target.value)}
            className="input-field text-xs"
          >
            {REASONING_EFFORTS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default function ModelPane({ 
  open, 
  onClose, 
  selectedModelIds, 
  onModelsChange, 
  configs, 
  onConfigChange,
  activeConfigModelId,
  onSetActiveConfigModelId
}) {
  const [pickerValue, setPickerValue] = useState('');

  const selectedModels = MODELS.filter((m) => selectedModelIds.includes(m.id));
  const availableToAdd = MODELS.filter((m) => !selectedModelIds.includes(m.id));

  const handleAdd = (val) => {
    const targetVal = val || pickerValue;
    const model = MODELS.find(
      (m) => m.label.toLowerCase().includes(targetVal.toLowerCase()) || m.id === targetVal
    );
    if (model && !selectedModelIds.includes(model.id)) {
      onModelsChange([...selectedModelIds, model.id]);
      onSetActiveConfigModelId(model.id);
      setPickerValue('');
    }
  };

  const handleRemove = (id) => {
    onModelsChange(selectedModelIds.filter((m) => m !== id));
    if (activeConfigModelId === id) {
      onSetActiveConfigModelId(null);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/20 z-10"
          onClick={onClose}
        />
      )}

      {/* Slide-in pane */}
      <div
        className={`fixed top-0 right-0 h-full z-20 bg-surface-800 border-l border-surface-500 flex flex-col transition-all duration-300 ease-in-out ${
          open ? 'w-80 opacity-100' : 'w-0 opacity-0 pointer-events-none'
        }`}
        style={{ overflow: 'hidden' }}
      >
        <div className="flex flex-col h-full min-w-80">
          {/* Header */}
          <div className="panel-header flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-accent/20 border border-accent/30 flex items-center justify-center">
                <Cpu className="w-3.5 h-3.5 text-accent" />
              </div>
              <span className="text-sm font-semibold text-white">Model Configuration</span>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-300 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Add model section */}
          <div className="px-4 py-3 border-b border-surface-600 flex-shrink-0">
            <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">Add Model</p>
            <div className="flex gap-2">
              <select
                value={pickerValue}
                onChange={(e) => {
                  setPickerValue(e.target.value);
                  if (e.target.value) handleAdd(e.target.value);
                }}
                className="input-field text-xs flex-1"
              >
                <option value="">Select model...</option>
                {availableToAdd.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label} ({m.provider})
                  </option>
                ))}
              </select>
              <button
                onClick={handleAdd}
                disabled={!pickerValue}
                className="btn-primary px-3 py-1.5 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Selected models */}
          <div className="flex-1 overflow-y-auto p-4">
            {selectedModels.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <Cpu className="w-8 h-8 text-gray-600 mb-2" />
                <p className="text-sm text-gray-500">No models selected</p>
                <p className="text-xs text-gray-600 mt-1">Add a model above to configure it</p>
              </div>
            ) : (
              <div>
                <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">
                  Active Models ({selectedModels.length})
                </p>
                
                {/* Clickable model badges to load config */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedModels.map((m) => {
                    const isActive = activeConfigModelId === m.id;
                    return (
                      <span
                        key={m.id}
                        onClick={() => onSetActiveConfigModelId(m.id)}
                        className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-semibold border cursor-pointer transition-all ${
                          isActive 
                            ? 'shadow-md scale-105' 
                            : 'opacity-70 hover:opacity-100 hover:scale-105'
                        }`}
                        style={{
                          backgroundColor: `${m.color}${isActive ? '30' : '15'}`,
                          borderColor: `${m.color}${isActive ? '80' : '40'}`,
                          color: m.color,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: m.color }} />
                        {m.label}
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemove(m.id);
                          }}
                          className="opacity-50 hover:opacity-100 hover:text-red-400 transition-colors ml-0.5 p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>

                {/* Render single active model's config card */}
                {(() => {
                  const activeModel = selectedModels.find((m) => m.id === activeConfigModelId);
                  if (activeModel) {
                    return (
                      <div className="border-t border-surface-600 pt-5">
                        <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">Configuration parameters</p>
                        <ModelConfigCard
                          model={activeModel}
                          config={configs?.[activeModel.id] || DEFAULT_MODEL_CONFIG}
                          onChange={onConfigChange}
                          onRemove={handleRemove}
                        />
                      </div>
                    );
                  }
                  return (
                    <div className="border-t border-surface-600 pt-10 text-center">
                      <Sliders className="w-8 h-8 text-gray-600 mx-auto mb-2 opacity-30" />
                      <p className="text-xs text-gray-500">Select a model badge above to <br/>view and edit its configuration</p>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Apply button */}
          {selectedModels.length > 0 && (
            <div className="px-4 py-3 border-t border-surface-600 flex-shrink-0">
              <button className="btn-primary w-full justify-center py-2" onClick={onClose}>
                <Check className="w-4 h-4" />
                Apply Configuration
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
