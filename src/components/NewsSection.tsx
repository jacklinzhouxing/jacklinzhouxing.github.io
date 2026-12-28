import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, Newspaper } from "lucide-react";
import React, { useRef, useState } from "react";

interface NewsEntry {
  date: string;
  content: React.ReactNode;
}

const newsItems: NewsEntry[] = [
  {
    date: "December 25, 2026",
    content: (
      <>
        Interviewed by 余美霞 in the <em>BBC News 中文</em> (BBC News Chinese) article:{" "}
        <a href="https://www.bbc.com/zhongwen/articles/c623385myrrxo/trad" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          上海取締無牌網約車：整治行動下誰得益？誰承擔變革成本？
        </a>{" "}
        (Shanghai's crackdown on unlicensed ride-hailing: Who benefits, and who bears the cost of change?).
      </>
    ),
  },
  {
    date: "December 8, 2026",
    content: (
      <>
        Gave an invited talk "Riding with the State: Didi and Precarious Symbiosis between State and Platforms in China" in the Entrepreneurship &amp; Innovation in the Global China Series at Xi'an Jiaotong-Liverpool University (online).
      </>
    ),
  },
  {
    date: "November 12, 2026",
    content: (
      <>
        Gave an invited talk "The Evolution of Labor Skills in the Service Sector in the Era of Digital Automation: A Process-Based Analytical Framework and Its Policy Implications" at the School of Public Policy, Central South University.
      </>
    ),
  },
  {
    date: "October 10, 2026",
    content: (
      <>
        Organized the panel series "Theorizing STS from China and beyond: Disciplinary development, epistemological exploration, and sociopolitical positioning" at the Society for Social Studies of Science (4S) Annual Meeting in Toronto.
      </>
    ),
  },
  {
    date: "October 8, 2026",
    content: (
      <>
        New article with J. Huang published in <em>Social Science Computer Review</em>:{" "}
        <a href="https://journals.sagepub.com/doi/10.1177/08944393261497164" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          Surveillance path dependence: Technological and institutional lock-in of digital surveillance infrastructures in China
        </a>
        .
      </>
    ),
  },
  {
    date: "August 2026",
    content: (
      <>
        Joined the Division of Public Policy at the Hong Kong University of Science and Technology as an Assistant Professor.
      </>
    ),
  },
  {
    date: "August 12, 2026",
    content: (
      <>
        Interviewed by Will Langley in <em>The Financial Times</em> article:{" "}
        <a href="https://as.ft.com/r/ba98c720-9c73-4482-a101-8d7329b55809" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          China's great jobs squeeze
        </a>
        .
      </>
    ),
  },
  {
    date: "June 28, 2026",
    content: (
      <>
        Interviewed by Will Langley in <em>The Financial Times</em> article:{" "}
        <a href="https://www.ft.com/content/b1445598-e5e3-4530-9e82-e0155c44106b?accessToken=zwAAAZ9jkqcQkdOxRFWY5eNFMNOeguAVXEQQaw.MEUCIQCJaMZjWnuNimCe_VkdsLoMZd0fcQJc8GsM-gEqL-7KqAIgBNIrFb1f9aW9I5trHPhZgo4dkJF2KaYfTuQ7K7iiY8k&segmentId=e95a9ae7-622c-6235-5f87-51e412b47e97&shareId=897ddab0-608c-4d81-8312-c08dfcb78854&shareType=enterprise&syn-25a6b1a6=1" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          Chinese tech hub's shift into robotaxis leaves drivers by the wayside
        </a>
        .
      </>
    ),
  },
  {
    date: "June 7, 2026",
    content: (
      <>
        Interviewed by Rachel Cheung in <em>The Wire China</em> article:{" "}
        <a href="https://www.thewirechina.com/2026/06/07/balancing-ai-pains-and-gains/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          Balancing AI Pains and Gains
        </a>
        .
      </>
    ),
  },
  {
    date: "May 8, 2026",
    content: (
      <>
        Chaired the <em>Digital Statecraft and Political Economy in China</em> conference at
        University of California, Berkeley.
      </>
    ),
  },
  {
    date: "May 1, 2026",
    content: (
      <>
        Presented at the Fairbank Center for Chinese Studies/Asia Society Center on U.S.-China Policy Symposium, Harvard University.
      </>
    ),
  },
  {
    date: "April 29, 2026",
    content: (
      <>
        Presented "Ride or die: Deadline infrastructure and overwork in platform economies" at the{" "}
        <a href="https://indl-na.sciencesconf.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          International Network of Digital Labor- North America Symposium on Labor and Artificial Intelligence
        </a>
        , Yale University.
      </>
    ),
  },
  {
    date: "April 3, 2026",
    content: (
      <>
        Co-authored paper "Mediated Platform Governance: The Transformative Role of Labor Mediators in the Platform Economy" was honored as a <strong>Best Paper</strong> for the 86th Annual Meeting of the Academy of Management (AOM).
      </>
    ),
  },
  {
    date: "March 20, 2026",
    content: (
      <>
        Organized the panel series "Theorizing STS from China and beyond: Disciplinary development, epistemological exploration, and sociopolitical positioning" for the{" "}
        <a href="https://www.4sonline.org/meeting.php" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          Society for Social Studies of Science (4S) Annual Meeting 2026
        </a>{" "}
        in Toronto. See the{" "}
        <a href="https://docs.google.com/document/d/1pipYgSPOuNoQflyb-iwbPTNPMRLnit3n/edit?usp=sharing&ouid=100719509504817851767&rtpof=true&sd=true" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          CFP
        </a>
        .
      </>
    ),
  },
  {
    date: "March 19, 2026",
    content: (
      <>
        Interviewed by Kinling Lo in the <em>Rest of World</em> article:{" "}
        <a href="https://restofworld.org/2026/china-ai-anxiety-openclaw-jobs-redundancy/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          'It feels like Squid Game': China's workers scramble to keep up in the AI race
        </a>
        .
      </>
    ),
  },
  {
    date: "March 13, 2026",
    content: (
      <>
        Organized the{" "}
        <a href="https://fairbank.fas.harvard.edu/events/technology-and-society-in-through-global-china-new-reflections-new-visions/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 underline underline-offset-2">
          'Technology and Society in/through Global China' Workshop
        </a>{" "}
        at Harvard University.
      </>
    ),
  },
  {
    date: "March 4, 2026",
    content: (
      <>
        Gave a guest lecture titled "How to build a platform in China?" for the course "Contemporary Chinese Society" at Harvard University.
      </>
    ),
  },
  {
    date: "January 23, 2026",
    content: (
      <>
        Gave an invited talk "Riding with the State: Didi and the Precarious Symbiosis between State and Platforms in China" at the 2026 Southeastern Conference for Association for Asian Studies (AAS).
      </>
    ),
  },
  {
    date: "November 13, 2025",
    content: (
      <>
        Gave a guest lecture titled "Three principles of studying platforms elsewhere" for the course "Theorizing digital capitalism" at Harvard University.
      </>
    ),
  },
  {
    date: "October 1, 2025",
    content: (
      <>
        Gave a guest lecture titled "The platform economy and future of work" for the course "Technology and Society" at Northeastern University.
      </>
    ),
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

// How many items show before "Show more". Newest items go at the top of newsItems.
const VISIBLE_COUNT = 10;

const NewsSection = () => {
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const hiddenCount = Math.max(newsItems.length - VISIBLE_COUNT, 0);
  const shown = expanded ? newsItems : newsItems.slice(0, VISIBLE_COUNT);

  const toggle = () => {
    const collapsing = expanded;
    setExpanded(!expanded);
    // After collapsing, keep the button in view instead of leaving the reader far below the list.
    if (collapsing) {
      requestAnimationFrame(() => toggleRef.current?.scrollIntoView({ block: "center" }));
    }
  };

  return (
    <section id="news" className="py-20 border-t border-border">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div {...fadeUp}>
          <h2 className="text-2xl md:text-3xl font-serif-display font-semibold text-foreground mb-2">
            News
          </h2>
          <div className="w-12 h-px bg-primary/40 mb-10" />
        </motion.div>
        <ul id="news-list" className="space-y-6">
          {shown.map((item, i) => (
            <motion.li
              key={`${item.date}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1] as const,
                delay: (i < VISIBLE_COUNT ? i : i - VISIBLE_COUNT) * 0.06,
              }}
              className="flex gap-4 items-start"
            >
              <Newspaper size={16} className="text-primary shrink-0 mt-1" />
              <div>
                <span className="text-xs font-mono-data font-bold text-foreground">{item.date}</span>
                <p className="text-[15px] text-foreground/80 leading-relaxed mt-0.5">{item.content}</p>
              </div>
            </motion.li>
          ))}
        </ul>
        {hiddenCount > 0 && (
          <button
            ref={toggleRef}
            type="button"
            onClick={toggle}
            aria-expanded={expanded}
            aria-controls="news-list"
            className="mt-8 ml-8 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-primary/30 text-sm font-medium text-primary hover:bg-primary/5 hover:border-primary/60 transition-colors"
          >
            {expanded ? (
              <>
                <ChevronUp size={15} />
                Show fewer
              </>
            ) : (
              <>
                <ChevronDown size={15} />
                Show {hiddenCount} earlier {hiddenCount === 1 ? "item" : "items"}
              </>
            )}
          </button>
        )}
      </div>
    </section>
  );
};

export default NewsSection;
