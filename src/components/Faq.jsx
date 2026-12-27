import { faqs } from '../data/pixiephone.ts';

export default function Faq() {
  return (
    <section className="section section-white" id="faq">
      <div className="wrap">
        <h2>Questions fréquentes</h2>
        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
