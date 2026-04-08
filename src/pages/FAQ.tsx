import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export default function FAQ() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      id: '1',
      question: t('faq.question1'),
      answer: t('faq.answer1')
    },
    {
      id: '2',
      question: t('faq.question2'),
      answer: t('faq.answer2')
    },
    {
      id: '3',
      question: t('faq.question3'),
      answer: t('faq.answer3')
    },
    {
      id: '4',
      question: t('faq.question4'),
      answer: t('faq.answer4')
    },
    {
      id: '5',
      question: t('faq.question5'),
      answer: t('faq.answer5')
    },
    {
      id: '6',
      question: t('faq.question6'),
      answer: t('faq.answer6')
    },
    {
      id: '7',
      question: t('faq.question7'),
      answer: t('faq.answer7')
    },
    {
      id: '8',
      question: t('faq.question8'),
      answer: t('faq.answer8')
    }
  ];

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (<div style={{
      width: '100%',
      minHeight: 'calc(100vh - 80px)',
      background: '#FFFFFF',
      marginTop: '80px',
      padding: '40px 80px'
    }}><div style={{
        maxWidth: '800px',
        margin: '0 auto'
      }}><h2 style={{
          fontSize: '28px',
          fontWeight: '600',
          color: '#1D2129',
          marginBottom: '40px',
          textAlign: 'center'
        }}>{t('navigation.faq')}</h2><div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '15px'
        }}>{faqItems.map((item, index) => (<div
            key={item.id}
            style={{
              background: '#F5F7FA',
              borderRadius: '8px',
              overflow: 'hidden'
            }}
          ><button
              onClick={() => toggleItem(index)}
              style={{
                width: '100%',
                padding: '20px',
                background: 'none',
                border: 'none',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: '600',
                color: '#1D2129',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'background 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#E6F7FF'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            ><span>{item.question}</span><span style={{
                fontSize: '20px',
                transition: 'transform 0.3s',
                transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)'
              }}>▼</span></button>{openIndex === index && (<div style={{
                padding: '0 20px 20px 20px',
                fontSize: '14px',
                color: '#666666',
                lineHeight: '1.6'
              }}>{item.answer}</div>)}</div>))}</div></div></div>);
}