import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext.jsx';
import { getQuickQuestions, sendMessage } from '../services/chatService.js';
import './ChatWidget.css';

let nextId = 0;
const uid = (prefix) => `${prefix}-${(nextId += 1)}`;

function welcomeMessage(t, lang) {
  return { id: 'welcome', from: 'bot', text: t('chat.welcome'), suggestions: getQuickQuestions(lang) };
}

function ChatWidget({ open, onOpenChange }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { addItem, totalItems } = useCart();
  const navigate = useNavigate();

  const [messages, setMessages] = useState(() => [welcomeMessage(t, lang)]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // défile vers le dernier message (et l'indicateur « en train d'écrire »)
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, sending, open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  // Changement de langue : on traduit l'accueil tant que la conversation n'a pas commencé.
  useEffect(() => {
    setMessages((current) => (current.length === 1 ? [welcomeMessage(t, lang)] : current));
  }, [lang, t]);

  const submitText = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    setMessages((current) => [...current, { id: uid('user'), from: 'user', text: trimmed }]);
    setDraft('');
    setSending(true);

    try {
      const reply = await sendMessage(trimmed, lang, { cartCount: totalItems });
      setMessages((current) => [...current, { id: uid('bot'), from: 'bot', ...reply }]);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitText(draft);
  };

  const restart = () => {
    setMessages([welcomeMessage(t, lang)]);
    setDraft('');
    inputRef.current?.focus();
  };

  const runAction = (action) => {
    if (action.type === 'addToCart') {
      addItem(action.product);
      onOpenChange(false);
      navigate('/panier');
    }
  };

  // Sur mobile, la fenêtre couvre la page : on la ferme quand on suit un lien.
  const onLinkClick = () => {
    if (window.matchMedia('(max-width: 576px)').matches) onOpenChange(false);
  };

  const lastBot = [...messages].reverse().find((m) => m.from === 'bot');

  return (
    <>
      <button
        type="button"
        className={`chat-toggle${open ? ' is-open' : ''}`}
        onClick={() => onOpenChange(!open)}
        aria-label={open ? t('chat.toggleClose') : t('chat.toggleOpen')}
        aria-expanded={open}
      >
        <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-comment-dots'}`} aria-hidden="true"></i>
      </button>

      {open && (
        <div className="chat-window" role="dialog" aria-label={t('chat.windowLabel')}>
          <div className="chat-header">
            <span className="chat-avatar" aria-hidden="true">
              <i className="fa-solid fa-headset"></i>
            </span>
            <div className="chat-header-text">
              <strong>{t('chat.header')}</strong>
              <span>
                <i className="chat-online" aria-hidden="true"></i>
                {t('chat.subtitle')}
              </span>
            </div>
            <button type="button" className="chat-header-btn" onClick={restart} aria-label={t('chat.restart')} title={t('chat.restart')}>
              <i className="fa-solid fa-rotate-right" aria-hidden="true"></i>
            </button>
            <button type="button" className="chat-header-btn" onClick={() => onOpenChange(false)} aria-label={t('chat.toggleClose')}>
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>

          <div className="chat-messages" ref={listRef} aria-live="polite">
            {messages.map((m) => (
              <div className={`chat-row chat-row-${m.from}`} key={m.id}>
                <div className={`chat-bubble chat-bubble-${m.from}`}>
                  <span className="sr-only">{m.from === 'bot' ? t('chat.bot') : t('chat.you')} : </span>
                  {m.text}
                </div>

                {m.from === 'bot' && (m.actions?.length > 0 || m.links?.length > 0) && (
                  <div className="chat-links">
                    {m.actions?.map((a) => (
                      <button type="button" key={a.label + a.product?.id} className="chat-action" onClick={() => runAction(a)}>
                        <i className="fa-solid fa-cart-plus" aria-hidden="true"></i>
                        {a.label}
                      </button>
                    ))}
                    {m.links?.map((l) => (
                      <Link key={l.to + l.label} to={l.to} className="chat-link" onClick={onLinkClick}>
                        {l.label}
                        <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {sending && (
              <div className="chat-row chat-row-bot">
                <div className="chat-bubble chat-bubble-bot chat-typing" aria-label={t('chat.typing')}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            {!sending && lastBot?.suggestions?.length > 0 && lastBot === messages[messages.length - 1] && (
              <div className="chat-suggestions">
                {lastBot.suggestions.map((q) => (
                  <button type="button" key={q} onClick={() => submitText(q)}>
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="chat-input-row" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t('chat.placeholder')}
              aria-label={t('chat.inputLabel')}
              maxLength={500}
            />
            <button type="submit" aria-label={t('chat.send')} disabled={sending || !draft.trim()}>
              <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default ChatWidget;
