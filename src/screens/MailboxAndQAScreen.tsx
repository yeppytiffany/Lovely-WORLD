import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { ExpertQuestionItem, MailboxLetter } from '../types';

interface MailboxAndQAScreenProps {
  letters: MailboxLetter[];
  onSubmitLetter: (alias: string, durationLabel: string, content: string) => void;
  onAddLetterReply: (letterId: string, text: string) => void;
  expertQAs: ExpertQuestionItem[];
  onToggleHelpful: (qaId: string) => void;
  onSubmitExpertQuestion: (expertName: string, question: string) => void;
}

export const MailboxAndQAScreen: React.FC<MailboxAndQAScreenProps> = ({
  letters,
  onSubmitLetter,
  onAddLetterReply,
  expertQAs,
  onToggleHelpful,
  onSubmitExpertQuestion,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'mailbox' | 'qa'>('mailbox');

  // Mailbox compose modal
  const [showLetterModal, setShowLetterModal] = useState(false);
  const [letterAlias, setLetterAlias] = useState('');
  const [letterDuration, setLetterDuration] = useState('交往 2 年');
  const [letterBody, setLetterBody] = useState('');

  // Reply to a letter
  const [expandedLetterId, setExpandedLetterId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  // Ask expert modal
  const [askTargetExpert, setAskTargetExpert] = useState<string | null>(null);
  const [expertQuestionDraft, setExpertQuestionDraft] = useState('');

  const handlePublishLetter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!letterBody.trim()) return;
    onSubmitLetter(
      letterAlias.trim() || '微光旅人',
      letterDuration.trim() || '交往中',
      letterBody.trim()
    );
    setLetterAlias('');
    setLetterBody('');
    setShowLetterModal(false);
  };

  const handlePublishReply = (letterId: string) => {
    if (!replyDraft.trim()) return;
    onAddLetterReply(letterId, replyDraft.trim());
    setReplyDraft('');
  };

  const handlePublishExpertQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!askTargetExpert || !expertQuestionDraft.trim()) return;
    onSubmitExpertQuestion(askTargetExpert, expertQuestionDraft.trim());
    setExpertQuestionDraft('');
    setAskTargetExpert(null);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Page Header */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
          解憂信箱與專家 Q&amp;A
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          把說不出口的困惑交給信箱，或看看心理師怎麼解讀
        </p>
      </section>

      {/* Segmented Tab Switcher */}
      <div
        role="tablist"
        aria-label="功能切換"
        className="grid grid-cols-2 sm:max-w-sm gap-gutter-xs p-1 rounded-full bg-light-surface-container-low border border-light-outline-variant"
      >
        <button
          id="tab-mailbox"
          role="tab"
          aria-selected={activeSubTab === 'mailbox'}
          type="button"
          onClick={() => setActiveSubTab('mailbox')}
          className={`min-h-[40px] py-2 rounded-full font-label text-label-lg transition-colors whitespace-nowrap ${
            activeSubTab === 'mailbox'
              ? 'bg-light-surface-container-lowest text-light-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          解憂信箱
        </button>
        <button
          id="tab-qa"
          role="tab"
          aria-selected={activeSubTab === 'qa'}
          type="button"
          onClick={() => setActiveSubTab('qa')}
          className={`min-h-[40px] py-2 rounded-full font-label text-label-lg transition-colors whitespace-nowrap ${
            activeSubTab === 'qa'
              ? 'bg-light-surface-container-lowest text-light-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          專家 Q&amp;A
        </button>
      </div>

      {/* Panel 1: 解憂信箱 */}
      {activeSubTab === 'mailbox' && (
        <section role="tabpanel" aria-labelledby="tab-mailbox" className="flex flex-col gap-gutter-md">
          {/* Anonymous Compose Callout Card */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-light-on-surface">
                匿名寫下你的煩惱
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                全程隱藏個人資訊，由認證心理師與暖心伴侶社群為你回信。
              </p>
            </div>
            <footer className="shrink-0">
              <button
                type="button"
                onClick={() => setShowLetterModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg min-h-[44px] py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors hover:bg-light-primary-container whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
                <span>匿名投遞煩惱</span>
              </button>
            </footer>
          </article>

          <h2 className="font-headline text-headline-sm text-light-on-surface pt-gutter-xs">
            近期暖心回信
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md items-start">
            {letters.map((letter) => {
              const isExpanded = expandedLetterId === letter.id;
              return (
                <article
                  key={letter.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md"
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <div
                        role="img"
                        aria-label="匿名投遞者"
                        className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary flex items-center justify-center shrink-0"
                      >
                        <span className="font-label text-label-sm">匿</span>
                      </div>
                      <div className="flex flex-col">
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {letter.alias} · {letter.durationLabel}
                        </h3>
                        <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                          已收到 {letter.replyCount + letter.communityReplies.length - 1 >= 0 ? letter.replyCount : letter.communityReplies.length} 封回信
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
                      {letter.timeAgo}
                    </span>
                  </header>

                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {letter.content}
                  </p>

                  {letter.featuredReply && (
                    <div className="p-gutter-md rounded-md bg-light-surface-container-low flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-tertiary">
                        {letter.featuredReply.author}
                      </span>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {letter.featuredReply.text}
                      </p>
                    </div>
                  )}

                  {isExpanded && (
                    <div className="p-gutter-md rounded-md bg-light-surface-container-low/70 border border-light-outline-variant flex flex-col gap-gutter-sm">
                      {letter.communityReplies.map((cr) => (
                        <div key={cr.id} className="flex flex-col gap-0.5">
                          <span className="font-label text-label-sm text-light-on-surface">
                            {cr.author}
                          </span>
                          <p className="font-body text-body-md text-light-on-surface-variant">
                            {cr.text}
                          </p>
                        </div>
                      ))}
                      <div className="flex items-center gap-gutter-sm pt-1">
                        <input
                          type="text"
                          value={replyDraft}
                          onChange={(e) => setReplyDraft(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handlePublishReply(letter.id);
                          }}
                          placeholder="寫一封溫暖的鼓勵回信⋯⋯"
                          className="flex-1 min-h-[40px] rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handlePublishReply(letter.id)}
                          className="px-gutter-md min-h-[40px] rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shrink-0"
                        >
                          回信
                        </button>
                      </div>
                    </div>
                  )}

                  <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedLetterId((prev) => (prev === letter.id ? null : letter.id));
                        setReplyDraft('');
                      }}
                      className="inline-flex items-center gap-gutter-xs min-h-[36px] text-light-primary font-label text-label-sm hover:underline"
                    >
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        mark_email_read
                      </span>
                      <span>{isExpanded ? '收起社群回信' : '查看與寫下暖心回信'}</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Panel 2: 專家 Q&A */}
      {activeSubTab === 'qa' && (
        <section role="tabpanel" aria-labelledby="tab-qa" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md items-start">
          {expertQAs.map((qa) => (
            <article
              key={qa.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md"
            >
              <header className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-light-surface-container border border-light-outline-variant shrink-0">
                    <ResilientImage
                      src={qa.avatarUrl}
                      alt={qa.expertName}
                      className="w-full h-full object-cover"
                      isAvatar
                      fallbackIcon="psychology"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h2 className="font-title text-title-md text-light-on-surface">
                      {qa.expertName}
                    </h2>
                    <span className="inline-flex items-center gap-gutter-xs text-light-tertiary font-label text-label-sm">
                      <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
                        verified
                      </span>
                      <span>{qa.specialty}</span>
                    </span>
                  </div>
                </div>
              </header>

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">{qa.question}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {qa.answer}
                </p>
              </div>

              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onToggleHelpful(qa.id)}
                  className={`inline-flex items-center gap-gutter-xs min-h-[40px] font-mono text-mono-sm tabular-nums transition-colors ${
                    qa.helpfulVoted
                      ? 'text-light-tertiary font-semibold'
                      : 'text-light-on-surface-variant hover:text-light-tertiary'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-title-md ${
                      qa.helpfulVoted ? 'material-symbols-filled' : ''
                    }`}
                    aria-hidden="true"
                  >
                    thumb_up
                  </span>
                  <span>{qa.helpfulCount} 人覺得有幫助</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAskTargetExpert(qa.expertName)}
                  className="px-gutter-md min-h-[40px] py-2 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
                >
                  向專家提問
                </button>
              </footer>
            </article>
          ))}
        </section>
      )}

      {/* Modal: 匿名投遞煩惱 */}
      {showLetterModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[2px] p-0 sm:p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compose-letter-title"
          onClick={() => setShowLetterModal(false)}
        >
          <form
            onSubmit={handlePublishLetter}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-t-xl sm:rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
          >
            <header className="flex items-center justify-between">
              <h2 id="compose-letter-title" className="font-headline text-headline-sm text-light-on-surface">
                匿名投遞解憂信
              </h2>
              <button
                type="button"
                onClick={() => setShowLetterModal(false)}
                aria-label="關閉視窗"
                className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </header>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="letter-alias" className="font-label text-label-sm text-light-on-surface">
                  匿名暱稱
                </label>
                <input
                  id="letter-alias"
                  type="text"
                  value={letterAlias}
                  onChange={(e) => setLetterAlias(e.target.value)}
                  placeholder="例如：海鹽檸檬"
                  className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="letter-duration" className="font-label text-label-sm text-light-on-surface">
                  關係狀態
                </label>
                <input
                  id="letter-duration"
                  type="text"
                  value={letterDuration}
                  onChange={(e) => setLetterDuration(e.target.value)}
                  placeholder="例如：交往 2 年"
                  className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="letter-body" className="font-label text-label-sm text-light-on-surface">
                想對信箱說的困擾
              </label>
              <textarea
                id="letter-body"
                rows={4}
                required
                value={letterBody}
                onChange={(e) => setLetterBody(e.target.value)}
                placeholder="放心寫下你的委屈、卡關或猶豫，這裡不會顯示任何真實帳號⋯⋯"
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setShowLetterModal(false)}
                className="px-gutter-md min-h-[44px] rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-lg"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-gutter-lg min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                投遞信件
              </button>
            </footer>
          </form>
        </div>
      )}

      {/* Modal: 向專家提問 */}
      {askTargetExpert && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[2px] p-0 sm:p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ask-expert-title"
          onClick={() => setAskTargetExpert(null)}
        >
          <form
            onSubmit={handlePublishExpertQuestion}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-t-xl sm:rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
          >
            <header className="flex items-center justify-between">
              <div className="flex flex-col">
                <h2 id="ask-expert-title" className="font-headline text-headline-sm text-light-on-surface">
                  向專家匿名提問
                </h2>
                <span className="font-label text-label-sm text-light-tertiary">
                  指定駐站老師：{askTargetExpert}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAskTargetExpert(null)}
                aria-label="關閉視窗"
                className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </header>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="expert-q-input" className="font-label text-label-sm text-light-on-surface">
                你的關係疑問
              </label>
              <textarea
                id="expert-q-input"
                rows={4}
                required
                value={expertQuestionDraft}
                onChange={(e) => setExpertQuestionDraft(e.target.value)}
                placeholder="簡述你們發生的情境與你的感受，心理師會以溫柔客觀的角度回應⋯⋯"
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setAskTargetExpert(null)}
                className="px-gutter-md min-h-[44px] rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-lg"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-gutter-lg min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                送出提問
              </button>
            </footer>
          </form>
        </div>
      )}
    </div>
  );
};
