import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpenText,
  FileText,
  ImagePlus,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import type { SubjectId } from '../types';
import { SUBJECTS } from '../data/subjects';

export interface StudyAiSource {
  id: string;
  kind: 'mcq' | 'written' | 'board2024' | 'subject';
  subjectId: SubjectId;
  subjectName: string;
  title: string;
  yearTag: string;
}

export interface StudyAiMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: number;
  modelUsed?: string;
  sources?: StudyAiSource[];
  hasImage?: boolean;
  /** Session-only data URL preview (not persisted to localStorage) */
  imagePreview?: string;
}

interface PendingImage {
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  data: string;
  previewUrl: string;
  name: string;
}

type StudyAiMode = 'balanced' | 'fast';

const STORAGE_KEY = 'dakhil_study_ai_history_v1';

const WELCOME_MESSAGE: StudyAiMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'আসসালামু আলাইকুম! আমি **Study Ai** — আপনার দাখিল ও SSC পরীক্ষার ব্যক্তিগত সহায়ক।\n\nযেকোনো প্রশ্ন লিখে জিজ্ঞাসা করতে পারেন অথবা **গণিত/বইয়ের প্রশ্নের ছবি আপলোড** করলে আমি ধাপে ধাপে সমাধান করে দেব।',
  createdAt: 0,
};

const STARTER_PROMPTS = [
  'কুরআন মাজীদে মাদ্দে আসলী কত আলিফ ও উদাহরণ দাও',
  'হাদিসে কুদসী ও হাদিসে নববীর পার্থক্য কী?',
  'গণিত: x + 1/x = 4 হলে x³ + 1/x³ এর মান কত?',
  '২০২৪ সালের বাংলা ১ম পত্রের মূল ধারা কী?',
];

function loadChatHistory(): StudyAiMessage[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [WELCOME_MESSAGE];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0) return [WELCOME_MESSAGE];
    const valid = parsed
      .filter(
        (m): m is StudyAiMessage =>
          Boolean(m) &&
          typeof m === 'object' &&
          ((m as StudyAiMessage).role === 'user' || (m as StudyAiMessage).role === 'assistant') &&
          typeof (m as StudyAiMessage).text === 'string'
      )
      .map((m) => ({
        ...m,
        modelUsed: m.modelUsed
          ? m.modelUsed.replace(/\s*\([^)]*\)/g, '').trim() === 'দ্রুত'
            ? 'দ্রুত উত্তর'
            : 'বিস্তারিত উত্তর'
          : undefined,
      }));
    return valid.length > 0 ? valid.slice(-40) : [WELCOME_MESSAGE];
  } catch {
    return [WELCOME_MESSAGE];
  }
}

function saveChatHistory(messages: StudyAiMessage[]) {
  try {
    // Strip large session-only imagePreview before saving to localStorage
    const light = messages.slice(-40).map(({ imagePreview: _preview, ...rest }) => rest);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(light));
  } catch {
    // ignore storage quota errors
  }
}

/** Compress uploaded photo client-side (max 1280px, JPEG 0.82) for fast mobile uploads */
function compressImageFile(file: File): Promise<PendingImage> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('শুধু ছবির ফাইল (JPG, PNG, WebP) নির্বাচন করুন।'));
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      reject(new Error('ছবিটি ১২ MB এর বেশি। অনুগ্রহ করে ছোট ছবি নির্বাচন করুন।'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('ছবিটি পড়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।'));
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) {
        reject(new Error('ছবিটি পড়া যায়নি।'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('ছবিটি লোড করা যায়নি। JPG/PNG/WebP ব্যবহার করুন।'));
      img.onload = () => {
        const maxDim = 1280;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('ছবিটি প্রস্তুত করা যায়নি।'));
          return;
        }
        // White background handles transparent PNGs cleanly when exporting JPEG
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const mimeType: PendingImage['mimeType'] = 'image/jpeg';
        const outputDataUrl = canvas.toDataURL(mimeType, 0.82);
        const base64 = outputDataUrl.split(',')[1] ?? '';
        if (!base64) {
          reject(new Error('ছবিটি প্রক্রিয়াকরণে সমস্যা হয়েছে।'));
          return;
        }

        resolve({
          mimeType,
          data: base64,
          previewUrl: outputDataUrl,
          name: file.name || 'প্রশ্নের ছবি',
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

// Safe inline markdown renderer (bold **text** and inline `code`, zero raw HTML)
function renderInline(line: string, keyPrefix: string) {
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${i}`} className="font-semibold text-[#14241D]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={`${keyPrefix}-c-${i}`}
          className="rounded bg-[#EFF2ED] px-1.5 py-0.5 font-mono text-[13px] text-[#0F6B4D]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={`${keyPrefix}-t-${i}`}>{part}</span>;
  });
}

function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n');
  const hasArabic = /[\u0600-\u06FF]/.test(text);

  return (
    <div
      className={`space-y-1.5 text-sm leading-relaxed sm:text-[15px] ${
        hasArabic ? 'break-words' : ''
      }`}
    >
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (line.startsWith('### ') || line.startsWith('## ')) {
          const clean = line.replace(/^#{2,3}\s+/, '');
          return (
            <p key={idx} className="pt-1 text-sm font-bold text-[#0F6B4D]">
              {renderInline(clean, `h-${idx}`)}
            </p>
          );
        }

        if (/^[-*•]\s+/.test(line)) {
          const clean = line.replace(/^[-*•]\s+/, '');
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B4D]" />
              <p className="flex-1">{renderInline(clean, `li-${idx}`)}</p>
            </div>
          );
        }

        const numMatch = line.match(/^([০-৯\d]+[.)])\s+(.*)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="font-num shrink-0 font-semibold text-[#0F6B4D]">
                {numMatch[1]}
              </span>
              <p className="flex-1">{renderInline(numMatch[2], `n-${idx}`)}</p>
            </div>
          );
        }

        return <p key={idx}>{renderInline(line, `p-${idx}`)}</p>;
      })}
    </div>
  );
}

interface StudyAiChatProps {
  compact?: boolean;
  onStartQuiz: (subjectId: SubjectId) => void;
  onOpenWritten: (subjectId: SubjectId) => void;
  onOpenBoard2024: (subjectId: SubjectId) => void;
  onCloseDrawer?: () => void;
}

export function StudyAiChat({
  compact = false,
  onStartQuiz,
  onOpenWritten,
  onOpenBoard2024,
  onCloseDrawer,
}: StudyAiChatProps) {
  const [messages, setMessages] = useState<StudyAiMessage[]>(() => loadChatHistory());
  const [input, setInput] = useState('');
  const [pendingImage, setPendingImage] = useState<PendingImage | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [mode, setMode] = useState<StudyAiMode>('balanced');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveChatHistory(messages);
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const handleImageFile = async (file: File | undefined | null) => {
    if (!file) return;
    setError(null);
    try {
      const compressed = await compressImageFile(file);
      setPendingImage(compressed);
      inputRef.current?.focus();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ছবিটি আপলোড করা যায়নি।');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    void handleImageFile(file);
    e.target.value = '';
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        const file = items[i].getAsFile();
        if (file) {
          e.preventDefault();
          void handleImageFile(file);
          break;
        }
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      void handleImageFile(file);
    }
  };

  const handleClear = () => {
    setMessages([WELCOME_MESSAGE]);
    setPendingImage(null);
    setError(null);
    saveChatHistory([WELCOME_MESSAGE]);
    inputRef.current?.focus();
  };

  const handleSend = async (customText?: string) => {
    const trimmed = (customText ?? input).trim();
    const attached = customText ? null : pendingImage;

    if ((!trimmed && !attached) || sending) return;

    const displayText =
      trimmed || 'এই ছবির প্রশ্ন/অংকটি ধাপে ধাপে সমাধান করে দাও।';

    const userMsg: StudyAiMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: displayText,
      createdAt: Date.now(),
      hasImage: Boolean(attached),
      imagePreview: attached?.previewUrl,
    };

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-12)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) {
      setInput('');
      setPendingImage(null);
    }
    setSending(true);
    setError(null);

    try {
      const response = await fetch('/api/study-ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          subjectId: subjectFilter,
          mode,
          history: historyForApi,
          ...(attached
            ? { image: { mimeType: attached.mimeType, data: attached.data } }
            : {}),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        modelUsed?: string;
        sources?: StudyAiSource[];
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || 'দুঃখিত, এই মুহূর্তে Study Ai থেকে উত্তর পাওয়া যায়নি।');
      }

      const aiMsg: StudyAiMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply || 'দুঃখিত, কোনো উত্তর তৈরি হয়নি।',
        createdAt: Date.now(),
        modelUsed: data.modelUsed,
        sources: Array.isArray(data.sources) ? data.sources : [],
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'ইন্টারনেট বা সার্ভার সংযোগে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।';
      setError(msg);
    } finally {
      setSending(false);
    }
  };

  const handleOpenSource = (src: StudyAiSource) => {
    onCloseDrawer?.();
    if (src.kind === 'board2024') {
      onOpenBoard2024(src.subjectId);
    } else if (src.kind === 'written') {
      onOpenWritten(src.subjectId);
    } else {
      onStartQuiz(src.subjectId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  const onlyWelcome = messages.length <= 1;

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`relative flex flex-col overflow-hidden bg-white ${
        compact
          ? 'h-full'
          : 'h-[calc(100dvh-165px)] min-h-[520px] rounded-2xl border border-[#E2E6DF]'
      }`}
    >
      {isDragging && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#EBF5F0]/90 text-center">
          <ImagePlus className="h-10 w-10 text-[#0F6B4D]" />
          <p className="mt-2 text-sm font-bold text-[#0F6B4D]">
            প্রশ্ন বা অংকের ছবিটি এখানে ছেড়ে দিন
          </p>
        </div>
      )}

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6DF] bg-[#F7F8F5] px-3.5 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="বিষয় নির্বাচন"
            className="min-h-[34px] max-w-[160px] truncate rounded-lg border border-[#CBD3C8] bg-white px-2.5 text-xs font-medium text-[#14241D] focus:border-[#0F6B4D] focus:outline-none sm:max-w-[210px]"
          >
            <option value="all">সব বিষয় (১৩টি)</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <div
            className="inline-flex rounded-lg border border-[#E2E6DF] bg-[#EFF2ED] p-0.5"
            role="group"
            aria-label="Study Ai উত্তর মোড"
          >
            <button
              type="button"
              onClick={() => setMode('balanced')}
              className={`inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-semibold transition-colors ${
                mode === 'balanced'
                  ? 'bg-white text-[#0F6B4D] shadow-xs'
                  : 'text-[#52635B] hover:text-[#14241D]'
              }`}
              title="বিস্তারিত উত্তর মোড"
            >
              <Sparkles className="h-3 w-3" />
              বিস্তারিত
            </button>
            <button
              type="button"
              onClick={() => setMode('fast')}
              className={`inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-semibold transition-colors ${
                mode === 'fast'
                  ? 'bg-white text-[#B07D2B] shadow-xs'
                  : 'text-[#52635B] hover:text-[#14241D]'
              }`}
              title="দ্রুত উত্তর মোড"
            >
              <Zap className="h-3 w-3" />
              দ্রুত
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleClear}
          title="চ্যাট ইতিহাস মুছুন"
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-transparent px-2 text-xs font-medium text-[#6E7E75] transition-colors hover:border-[#E2E6DF] hover:bg-white hover:text-[#C9333A]"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">নতুন চ্যাট</span>
        </button>
      </div>

      {/* Scrollable Message Thread */}
      <div className="flex-1 space-y-4 overflow-y-auto px-3.5 py-4 sm:px-5 sm:py-5">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 sm:max-w-[82%] ${
                  isUser
                    ? 'rounded-br-md bg-[#0F6B4D] text-white'
                    : 'rounded-bl-md border border-[#E2E6DF] bg-[#F7F8F5] text-[#14241D]'
                }`}
              >
                {!isUser && (
                  <div className="mb-1.5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F6B4D]">
                      <Sparkles className="h-3.5 w-3.5 text-[#B07D2B]" />
                      Study Ai
                    </span>
                    {msg.modelUsed && (
                      <span className="text-[11px] text-[#6E7E75]">{msg.modelUsed}</span>
                    )}
                  </div>
                )}

                {isUser && msg.imagePreview && (
                  <img
                    src={msg.imagePreview}
                    alt="আপলোড করা প্রশ্নের ছবি"
                    className="mb-2 max-h-56 w-full rounded-xl border border-white/25 object-contain bg-white"
                  />
                )}
                {isUser && !msg.imagePreview && msg.hasImage && (
                  <p className="mb-1.5 inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 text-[11px] text-white/95">
                    <ImagePlus className="h-3 w-3" />
                    ছবিসহ প্রশ্ন পাঠানো হয়েছিল
                  </p>
                )}

                {isUser ? (
                  <p className="whitespace-pre-wrap text-sm leading-relaxed sm:text-[15px]">
                    {msg.text}
                  </p>
                ) : (
                  <FormattedMessage text={msg.text} />
                )}

                {!isUser && msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 space-y-1.5 border-t border-[#E2E6DF] pt-2.5">
                    <p className="text-[11px] font-semibold text-[#6E7E75]">
                      সাইট থেকে প্রাসঙ্গিক রেফারেন্স:
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {msg.sources.map((src) => (
                        <button
                          key={src.id}
                          type="button"
                          onClick={() => handleOpenSource(src)}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-[#E2E6DF] bg-white px-2.5 py-2 text-left text-xs transition-colors hover:border-[#0F6B4D]/50 hover:bg-[#EBF5F0]/60"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            {src.kind === 'board2024' ? (
                              <FileText className="h-3.5 w-3.5 shrink-0 text-[#B07D2B]" />
                            ) : (
                              <BookOpenText className="h-3.5 w-3.5 shrink-0 text-[#0F6B4D]" />
                            )}
                            <span className="truncate text-[#14241D]">
                              <strong>{src.subjectName}:</strong> {src.title}
                            </span>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0F6B4D]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Starter Prompts when fresh */}
        {onlyWelcome && !sending && (
          <div className="pt-2">
            <p className="mb-2 text-xs font-medium text-[#6E7E75]">নমুনা প্রশ্ন চেষ্টা করুন:</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void handleSend(prompt)}
                  className="cursor-pointer rounded-xl border border-[#E2E6DF] bg-white px-3 py-2.5 text-left text-xs leading-snug text-[#14241D] transition-colors hover:border-[#0F6B4D]/50 hover:bg-[#EBF5F0]/60"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {sending && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md border border-[#E2E6DF] bg-[#F7F8F5] px-4 py-3 text-sm text-[#52635B]">
              <Loader2 className="h-4 w-4 animate-spin text-[#0F6B4D]" />
              Study Ai বিশ্লেষণ করে উত্তর লিখছে...
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-[#DF4B52]/40 bg-[#FDEEEF] px-4 py-3 text-xs leading-relaxed text-[#A1242A] sm:text-sm"
          >
            {error}
          </div>
        )}

        <div ref={scrollEndRef} />
      </div>

      {/* Input Area */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void handleSend();
        }}
        className="border-t border-[#E2E6DF] bg-white p-3 sm:p-3.5"
      >
        {/* Attached Image Preview */}
        {pendingImage && (
          <div className="mb-2.5 flex items-center gap-3 rounded-xl border border-[#0F6B4D]/30 bg-[#EBF5F0]/60 p-2">
            <img
              src={pendingImage.previewUrl}
              alt="নির্বাচিত প্রশ্ন"
              className="h-14 w-14 shrink-0 rounded-lg border border-[#E2E6DF] bg-white object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[#14241D]">
                {pendingImage.name}
              </p>
              <p className="text-[11px] text-[#52635B]">
                ছবি সংযুক্ত হয়েছে — চাইলে প্রশ্ন লিখুন অথবা সরাসরি পাঠান
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPendingImage(null)}
              aria-label="ছবি সরান"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#52635B] hover:bg-white hover:text-[#C9333A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="flex items-end gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            disabled={sending}
            onClick={() => fileInputRef.current?.click()}
            title="গণিত বা প্রশ্নের ছবি আপলোড করুন"
            aria-label="প্রশ্নের ছবি আপলোড করুন"
            className="inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#CBD3C8] bg-[#F7F8F5] text-[#0F6B4D] transition-colors hover:border-[#0F6B4D] hover:bg-[#EBF5F0] disabled:opacity-45"
          >
            <ImagePlus className="h-5 w-5" />
          </button>

          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder="প্রশ্ন লিখুন বা অংকের ছবি আপলোড করুন..."
            disabled={sending}
            className="max-h-28 min-h-[44px] flex-1 resize-none rounded-xl border border-[#CBD3C8] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#14241D] placeholder:text-[#6E7E75] focus:border-[#0F6B4D] focus:bg-white focus:outline-none disabled:opacity-60"
          />

          <button
            type="submit"
            disabled={sending || (!input.trim() && !pendingImage)}
            aria-label="প্রশ্ন পাঠান"
            className="inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#0F6B4D] text-white transition-colors hover:bg-[#0C583F] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </div>

        <p className="mt-1.5 text-[11px] text-[#6E7E75]">
          ছবি বাটন চেপে গণিত/বইয়ের ছবি দিন (JPG, PNG, WebP)। Study Ai শুধু পড়াশোনা ও এই সাইটের
          তথ্যে উত্তর দেয়।
        </p>
      </form>
    </div>
  );
}
