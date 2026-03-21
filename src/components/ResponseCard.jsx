import { MODELS } from '../data';
import { Bot, Copy, ThumbsUp, ThumbsDown, MoreHorizontal, CheckCircle, Clock } from 'lucide-react';
import { useState } from 'react';

function parseMarkdown(text) {
  // Simple markdown rendering for bold and code
  const lines = text.split('\n');
  return lines.map((line, i) => {
    // Bold
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    const rendered = parts.map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={j} className="text-white font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={j} className="font-mono text-xs bg-surface-600 text-amber-300 px-1 py-0.5 rounded">
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
    return (
      <span key={i} className="block leading-relaxed">
        {rendered}
      </span>
    );
  });
}

export default function ResponseCard({ modelId, response }) {
  const model = MODELS.find((m) => m.id === modelId);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(null);

  if (!model) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(response).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="response-card shadow-card flex flex-col">
      {/* Card header */}
      <div
        className="flex items-center justify-between px-3 py-2.5 border-b border-surface-600 flex-shrink-0"
        style={{ background: `linear-gradient(90deg, ${model.color}15 0%, transparent 70%)` }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{
              backgroundColor: `${model.color}20`,
              border: `1.5px solid ${model.color}60`,
              color: model.color,
            }}
          >
            {model.label.charAt(0)}
          </div>
          <div>
            <p className="text-xs font-semibold text-white">{model.label}</p>
            <p className="text-xxs text-gray-500">{model.provider}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopy}
            className="p-1 text-gray-600 hover:text-gray-300 transition-colors"
            title="Copy response"
          >
            {copied ? (
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
          <button className="p-1 text-gray-600 hover:text-gray-300 transition-colors">
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Response */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <div className="text-sm text-gray-300 space-y-0.5 leading-relaxed">
          {parseMarkdown(response)}
        </div>
      </div>

      {/* Footer actions */}
      <div className="px-3 py-2 border-t border-surface-700 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLiked(true)}
            className={`p-1 rounded transition-colors ${
              liked === true ? 'text-emerald-400' : 'text-gray-600 hover:text-gray-400'
            }`}
          >
            <ThumbsUp className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setLiked(false)}
            className={`p-1 rounded transition-colors ${
              liked === false ? 'text-red-400' : 'text-gray-600 hover:text-gray-400'
            }`}
          >
            <ThumbsDown className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xxs text-gray-400 font-mono">
            <Clock className="w-3 h-3 opacity-70" />
            {(Math.random() * 2 + 0.5).toFixed(2)}s
          </div>
          <div
            className="text-xxs px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: `${model.color}15`,
              color: model.color,
              border: `1px solid ${model.color}40`,
            }}
          >
            {Math.floor(Math.random() * 500 + 200)} tokens
          </div>
        </div>
      </div>
    </div>
  );
}
