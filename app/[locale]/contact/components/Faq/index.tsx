'use client';

import { FAQ } from '@/app/lib/types';
import styles from './Faq.module.css';

const SECTION_TITLE = 'FAQS FOR HOTEL INDIGO BALI SEMINYAK BEACH';

export default function Faq({
  faqs,
  title = SECTION_TITLE,
}: {
  faqs: FAQ[];
  title?: string;
}) {
  return (
    <section className="py-[3rem] bg-[#f4f4f1]">
      <div className="container mx-auto">
        <h2 className="uppercase text-center text-primary text-[1.5rem] sm:text-[2.2rem] mb-[20px]">
          {title}
        </h2>

        <div className="space-y-0">
          {faqs.map((faq, index) => {
            const isFirst = index === 0;
            const accordionId = `accordion-${faq.id}`;

            return (
              <div
                key={faq.id}
                className="bg-base-200 rounded-none font-primary text-[.9rem]"
              >
                <input
                  type="radio"
                  name="faq-accordion"
                  id={accordionId}
                  className="hidden peer"
                  defaultChecked={isFirst}
                />
                <label
                  htmlFor={accordionId}
                  className={`
                    cursor-pointer border-b border-primary py-6 px-4 sm:px-6
                    flex justify-between items-center transition-colors
                    ${isFirst ? 'bg-primary text-white' : 'peer-checked:bg-primary peer-checked:text-white hover:bg-gray-100'}
                  `}
                >
                  <span className="flex-1">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 ml-4 transition-transform ${styles.arrow}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </label>
                <div className={`${styles.content} border-b border-primary`}>
                  <div className="p-6">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
