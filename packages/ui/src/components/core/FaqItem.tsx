import type { ReactNode } from 'react';

export interface FaqItemProps {
  question: string;
  answer: ReactNode;
}

function FaqItem({ question, answer }: FaqItemProps) {
  return (
    <details className="FaqItem">
      <summary className="FaqQuestionHeader" aria-label={question}>
        <div className="FaqQuestion" aria-hidden="true">
          {question}
        </div>
        <div className="FaqChevron more" aria-hidden="true">
          expand_more
        </div>
        <div className="FaqChevron less" aria-hidden="true">
          expand_less
        </div>
      </summary>
      <div className="FaqAnswer">{answer}</div>
    </details>
  );
}

export default FaqItem;
