import React from 'react';
import { X, Plus, Trash2, MessageSquare, Clock, Download } from 'lucide-react';
import type { ChatSession } from '../types';

interface ChatHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: ChatSession[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string) => void;
  onNewChat: () => void;
}

function formatSafeFilename(title: string): string {
  const slug = (title || 'solara-chat')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${slug || 'solara-chat'}.md`;
}

function exportSessionAsMarkdown(session: ChatSession): void {
  const lines: string[] = [];
  const title = session.title?.trim() || 'Untitled Chat';
  lines.push(`# ${title}`);
  lines.push('');
  lines.push(
    `_Updated: ${new Date(session.updatedAt).toLocaleString()} · ${session.messages.length} messages_`
  );
  lines.push('');
  lines.push('---');
  lines.push('');

  for (const m of session.messages) {
    const speaker = m.role === 'user' ? 'You' : 'Assistant';
    const metaParts: string[] = [];
    if (m.role !== 'user' && m.modelUsed) metaParts.push(m.modelUsed);
    if (m.timestamp) metaParts.push(new Date(m.timestamp).toLocaleString());
    const metaSuffix = metaParts.length > 0 ? ` _(${metaParts.join(' · ')})_` : '';

    lines.push(`## ${speaker}${metaSuffix}`);
    lines.push('');

    if (m.attachments && m.attachments.length > 0) {
      const attList = m.attachments
        .map((a) => `\`${a.name}\` (${Math.max(1, Math.round((a.size || 0) / 1024))} KB)`)
        .join(', ');
      lines.push(`> **Attachments:** ${attList}`);
      lines.push('');
    }

    if (m.role !== 'user' && m.thought?.trim()) {
      lines.push('<details>');
      lines.push('<summary>Thinking Process</summary>');
      lines.push('');
      lines.push(m.thought.trim());
      lines.push('');
      lines.push('</details>');
      lines.push('');
    }

    if (m.text) {
      lines.push(m.text);
      lines.push('');
    }

    if (m.role !== 'user' && m.sources && m.sources.length > 0) {
      lines.push('**Sources:**');
      for (const s of m.sources) {
        lines.push(`- [${s.id}] [${s.title}](${s.url})`);
      }
      lines.push('');
    }

    lines.push('---');
    lines.push('');
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = formatSafeFilename(title);
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const ChatHistoryDrawer: React.FC<ChatHistoryDrawerProps> = ({
  isOpen,
  onClose,
  sessions,
  activeChatId,
  onSelectChat,
  onDeleteChat,
  onNewChat,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-black/70 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-80 max-w-[85vw] h-full bg-[#09090b] border-r border-zinc-800 flex flex-col shadow-2xl text-zinc-100"
      >
        <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-zinc-100">Chat History</h3>
            <p className="text-[11px] text-zinc-500">
              Last {sessions.length}/10 chats saved in localStorage
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 border-b border-zinc-800/80">
          <button
            type="button"
            onClick={() => {
              onNewChat();
              onClose();
            }}
            className="w-full py-2 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-zinc-100 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 text-cyan-400" />
            <span>New Chat</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-thin">
          {sessions.length === 0 ? (
            <div className="py-10 text-center text-xs text-zinc-500 space-y-1">
              <MessageSquare className="w-6 h-6 mx-auto text-zinc-700 mb-2" />
              <p>No saved chats yet.</p>
              <p className="text-[11px] text-zinc-600">
                Start a conversation or click New Chat to save sessions here.
              </p>
            </div>
          ) : (
            sessions.map((s) => {
              const isActive = s.id === activeChatId;
              return (
                <div
                  key={s.id}
                  onClick={() => {
                    onSelectChat(s.id);
                    onClose();
                  }}
                  className={`group flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-zinc-900 border-cyan-500/60 text-zinc-100'
                      : 'bg-zinc-950/70 hover:bg-zinc-900 border-zinc-800/80 text-zinc-300'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold truncate">{s.title || 'Untitled Chat'}</p>
                    <div className="flex items-center gap-2 mt-1 text-[10px] text-zinc-500">
                      <span>{s.messages.length} msgs</span>
                      <span className="flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5" />
                        {new Date(s.updatedAt).toLocaleDateString([], {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        exportSessionAsMarkdown(s);
                      }}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-cyan-300 hover:bg-cyan-950/40 transition-colors cursor-pointer"
                      title="Download conversation as Markdown (.md)"
                      aria-label="Download conversation as Markdown"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteChat(s.id);
                      }}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer"
                      title="Delete chat"
                      aria-label="Delete chat"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
