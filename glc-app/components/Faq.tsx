'use client'
import { useId, useState } from 'react';
import styles from './Faq.module.css';

interface FaqProps {
  title: string;
  content?: string;
  children?: React.ReactNode;
}

const Faq = ({ title, content, children }: FaqProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div className={`faq px-12 py-4 mb-4 rounded-3xl transition-colors duration-500 motion-reduce:transition-none ${isOpen ? 'bg-white' : ''}`}>
      <h3 className="text-2xl md:text-3xl mb-4">
        <button
          type="button"
          className={`${styles.faq__title} block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4`}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen(open => !open)}
        >
          {title}
        </button>
      </h3>
      <div
        id={panelId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'} ${styles.faq__content}`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="text-lg">{content}{children}</p>
        </div>
      </div>
    </div>
  );
};

export default Faq;
