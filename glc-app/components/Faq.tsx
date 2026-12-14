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
    <div className={`faq px-12 py-4 mb-4 rounded-3xl transition-all duration-500 ${isOpen ? 'bg-white' : ''}`}>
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
      <div id={panelId} className={styles.faq__content} hidden={!isOpen}>
        <p className="text-lg">{content}{children}</p>
      </div>
    </div>
  );
};

export default Faq;
