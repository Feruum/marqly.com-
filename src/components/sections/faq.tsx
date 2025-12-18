"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * FAQ section for Marqly landing page.
 * Features a badge, centered heading, accordion-style questions,
 * and a contact prompt.
 */

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem = ({ question, answer, isOpen, onClick }: FAQItemProps) => {
  return (
    <div
      className="w-full border-b border-[#E5E5E5] transition-all duration-300 overflow-hidden"
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-[32px] text-left focus:outline-none group cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="text-[20px] font-semibold text-black leading-[1.4] transition-colors group-hover:text-[#2096ED]">
          {question}
        </span>
        <div className="flex-shrink-0 ml-4">
          <div
            className={cn(
              "w-8 h-8 rounded-full border border-[#E5E5E5] flex items-center justify-center transition-all duration-300",
              isOpen ? "bg-black border-black" : "bg-transparent"
            )}
          >
            {isOpen ? (
              <Minus className="w-5 h-5 text-white" strokeWidth={2.5} />
            ) : (
              <Plus className="w-5 h-5 text-black" strokeWidth={2.5} />
            )}
          </div>
        </div>
      </button>

      <div
        className={cn(
          "transition-all duration-300 ease-in-out",
          isOpen ? "max-h-[500px] pb-[32px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <p className="text-[16px] leading-[1.6] text-[#666666]">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "Can I use Marqly for free?",
      answer: "Yes, you can use Marqly for free with our Free Plan, which includes up to 50 bookmarks, basic search, and access across unlimited devices.",
    },
    {
      question: "How is the Pro plan different from the Free?",
      answer: "The Pro plan offers unlimited bookmarks, super-fast search, fast web previews, boards/collections, highlights & notes, read mode, smart sorting, and priority email support.",
    },
    {
      question: "Do you have monthly and yearly billing options?",
      answer: "Yes, we offer both monthly and annually billing options. Choosing the annually billing option allows you to save 20% compared to monthly billing.",
    },
    {
      question: "How is the payment being processed? Can I pay with Paypal?",
      answer: "We use secure industry-standard payment processors. Currently, we support all major credit cards and are working on integrating additional methods like PayPal.",
    },
    {
      question: "Purchase cancellation or refunds?",
      answer: "You can cancel your subscription at any time. For refund requests, please contact our support team within 14 days of your purchase.",
    },
  ];

  return (
    <section className="bg-white py-[100px] px-6 md:px-[30px]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col items-center text-center mb-[64px]">
          {/* Badge */}
          <div className="inline-flex items-center px-[20px] py-[10px] rounded-full border border-[#E5E5E5] mb-[24px]">
            <span className="text-[14px] font-medium text-black">FAQ</span>
          </div>

          {/* Heading */}
          <h2 className="text-[48px] md:text-[56px] font-bold text-black tracking-[-0.01em] leading-[1.1] max-w-[800px]">
            Do you have any<br />questions for Marqly?
          </h2>
        </div>

        {/* Accordion List */}
        <div className="max-w-[800px] mx-auto w-full">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() => toggleAccordion(index)}
            />
          ))}
        </div>

        {/* Contact Prompt */}
        <div className="mt-[80px] text-center">
          <p className="text-[20px] text-[#666666] mb-[24px]">
            Still have a question?
            <br />
            <span className="text-black font-semibold">
              Get in touch — we&rsquo;re happy to help!
            </span>
          </p>
          <a
            href="mailto:support@marqly.com"
            className="inline-flex items-center justify-center px-[32px] py-[14px] bg-[#2096ED] text-white text-[16px] font-semibold rounded-[40px] transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
          >
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;