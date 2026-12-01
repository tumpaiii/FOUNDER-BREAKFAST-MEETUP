import type { ReactNode } from 'react';
import Button from './Button';

type AccordionProps = {
  index: number;
  question: string;
  children: ReactNode;
};

export default function Accordion({ index, question, children }: AccordionProps) {
  const questionId = `faq-question-${index}`;
  const answerId = `faq-answer-${index}`;
  const open = index === 0;

  return (
    <article className={open ? 'faq-pill is-open' : 'faq-pill'}>
      <h3>
        <Button aria-expanded={open} aria-controls={answerId} id={questionId}>
          <span>{question}</span>{' '}<span className="faq-circle" aria-hidden="true">+</span>
        </Button>
      </h3>
      <div className="faq-answer" id={answerId} role="region" aria-labelledby={questionId}>
        <div>{children}</div>
      </div>
    </article>
  );
}
