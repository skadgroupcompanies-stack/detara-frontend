"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Icon from "@/components/ui/Icon";

export type JournalSection = {
  heading: string;
  paragraphs: string[];
};

export type JournalArticle = {
  number: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  sections: JournalSection[];
};

export default function JournalArticleList({ articles }: { articles: JournalArticle[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const visible =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div>
      {/* Filter bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setOpenIndex(0);
                }}
                className={`border px-4 py-2 text-xs uppercase tracking-[1.2px] transition-colors ${
                  active
                    ? "border-ink bg-ink text-cream"
                    : "border-line bg-white text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <p className="text-xs uppercase tracking-[1.4px] text-muted">
          {visible.length} {visible.length === 1 ? "Article" : "Articles"}
        </p>
      </div>

      {/* Editorial article rows matching CategoryCatalog & FAQ dividers */}
      <div className="border-t border-line">
        {visible.map((article, idx) => {
          const isOpen = openIndex === idx;
          return (
            <article key={article.number} className="border-b border-line py-7 sm:py-9">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[72px_190px_1fr_auto] lg:items-start lg:gap-8">
                <span aria-hidden="true" className="font-serif text-3xl text-muted">
                  {article.number}
                </span>

                <div className="text-[11px] uppercase leading-relaxed tracking-[1.4px] text-muted">
                  <p className="text-ink">{article.category}</p>
                  <p className="mt-0.5">{article.date}</p>
                  <p className="mt-0.5">{article.readTime}</p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-normal text-ink sm:text-[32px] sm:leading-tight">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-[1.8] text-muted">{article.summary}</p>
                </div>

                <div className="lg:pt-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="inline-flex h-11 items-center gap-2.5 border border-line bg-white px-5 text-xs uppercase tracking-[1.4px] text-ink transition-colors hover:border-ink"
                  >
                    <span>{isOpen ? "Close" : "Read Guide"}</span>
                    {isOpen ? (
                      <ChevronDown className="size-4 rotate-180" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Icon name="arrowRight" className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mt-6 border-t border-line/70 pt-6 lg:pl-[294px]">
                    {/* Editorial byline */}
                    <div className="mb-6 flex flex-wrap items-center gap-2.5 text-xs text-muted">
                      <span
                        aria-hidden="true"
                        className="flex size-7 items-center justify-center border border-line bg-white font-serif text-sm text-ink"
                      >
                        D
                      </span>
                      <span className="text-ink">{article.author}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{article.readTime}</span>
                    </div>

                    {/* Full structured article sections */}
                    <div className="max-w-2xl space-y-6">
                      {article.sections.map((section) => (
                        <div key={section.heading}>
                          <h3 className="font-serif text-xl font-normal text-ink sm:text-2xl">
                            {section.heading}
                          </h3>
                          <div className="mt-2.5 space-y-3 text-sm leading-[1.85] text-muted">
                            {section.paragraphs.map((p, pIdx) => (
                              <p key={pIdx}>{p}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
