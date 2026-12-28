import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { content } from '../../content';
import { labels } from '../../labels';
import { reducedMotion } from '../../lib/motion';
import { STAGES } from '../../lib/stages';
import { FoldedPaper, type FoldedPaperHandle } from '../FoldedPaper/FoldedPaper';
import styles from './Letter.module.css';
import { LetterPaper } from './LetterPaper';
import { useFlight } from './useFlight';

/** Gmail answers with an error page when the address is longer than about 8000 characters. Then the mailto link is shown. */
const GMAIL_LIMIT = 7000;

export function Letter() {
  const { write, profile } = content;
  const [step, setStep] = useState<'write' | 'fold' | 'sent'>('write');
  const [message, setMessage] = useState('');
  const [from, setFrom] = useState('');

  const box = useRef<HTMLDivElement>(null);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const gmailLink = useRef<HTMLAnchorElement>(null);
  const emailLink = useRef<HTMLAnchorElement>(null);
  const flying = useRef<HTMLDivElement>(null);
  const paper = useRef<FoldedPaperHandle>(null);
  const fly = useFlight(flying, paper, () => setStep('sent'));

  const onSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      messageField.current?.focus();
      return;
    }
    if (reducedMotion.matches) {
      setStep('sent');
      return;
    }
    setStep('fold');
    fly();
  };

  // The button that was pressed is gone by now. Carry on from the next one, unless focus has moved elsewhere.
  useEffect(() => {
    const focused = document.activeElement;
    if (step === 'sent' && (focused === document.body || box.current?.contains(focused))) {
      // The Gmail link is hidden on phones
      const link = gmailLink.current?.offsetParent ? gmailLink.current : emailLink.current;
      link?.focus({ preventScroll: true });
    }
  }, [step]);

  const writeAnother = () => {
    const byKeyboard = document.activeElement?.matches(':focus-visible');
    setStep('write');
    if (byKeyboard) requestAnimationFrame(() => messageField.current?.focus({ preventScroll: true }));
  };

  const subject = encodeURIComponent(labels.mailSubject(from.trim()));
  const body = encodeURIComponent(`${write.greeting}\n\n${message}\n\n${from}`);
  const to = encodeURIComponent(profile.email);
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;

  return (
    <div ref={box} className={styles.letter} data-step={step}>
      <div className={styles.write}>
        <LetterPaper />
        <form className={styles.form} onSubmit={onSubmit}>
          <label htmlFor="msg" className={styles.greeting}>
            {write.greeting}
          </label>
          <textarea
            ref={messageField}
            id="msg"
            name="message"
            className={`${styles.field} ${styles.message}`}
            placeholder={write.messagePlaceholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div>
            <label htmlFor="from" className={styles.fromLabel}>
              {write.fromLabel}
            </label>
            <input
              id="from"
              name="name"
              type="text"
              autoComplete="name"
              className={styles.field}
              placeholder={write.fromPlaceholder}
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>
          <button type="submit" className={styles.send}>
            {write.send}
          </button>
        </form>
      </div>
      <div ref={flying} className={styles.flying}>
        <FoldedPaper ref={paper} id="flight-shadow" stage={STAGES.flat} viewBox="0 0 600 600" />
      </div>
      <div role="status" className={styles.sent}>
        <p className={styles.doneHeading}>{write.doneHeading}</p>
        <p className={styles.doneText}>{write.doneText}</p>
        <div className={styles.actions}>
          {gmail.length <= GMAIL_LIMIT && (
            <a
              ref={gmailLink}
              className={`${styles.openEmail} ${styles.openGmail}`}
              href={gmail}
              target="_blank"
              rel="noopener noreferrer"
            >
              {write.openGmail}
            </a>
          )}
          <a ref={emailLink} className={styles.openEmail} href={`mailto:${profile.email}?subject=${subject}&body=${body}`}>
            {write.openEmail}
          </a>
          <button type="button" className={styles.again} onClick={writeAnother}>
            {write.again}
          </button>
        </div>
      </div>
    </div>
  );
}
