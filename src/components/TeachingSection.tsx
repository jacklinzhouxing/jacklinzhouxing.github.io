import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const TeachingSection = () => (
  <section id="teaching" className="py-20 border-t border-border bg-muted/30">
    <div className="max-w-3xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-serif-display font-semibold text-foreground mb-2">
          Teaching
        </h2>
        <div className="w-12 h-px bg-primary/40 mb-10" />

        {/* Teaching Interests */}
        <div className="mb-10">
          <h3 className="font-serif-display text-lg font-semibold text-foreground mb-4">Teaching Interests</h3>
          <p className="text-muted-foreground leading-relaxed">
            Sociology of Technology and Work; Science, Technology, and Society (STS); Innovation Policy; Digital Governance; and Chinese Society.
          </p>
        </div>

        {/* Instructor */}
        <div className="mb-8">
          <h3 className="font-serif-display text-lg font-semibold text-foreground mb-6">Instructor</h3>
          <ul className="space-y-6 text-muted-foreground">
            {[
              {
                course: "Public Management for Technology Innovation",
                code: "PPOL 5310",
                school: "PG, Hong Kong University of Science and Technology, Fall 2026",
                description:
                  "A core course of the Master of Public Management program on how governments and organizations nurture and manage innovation: innovation management, collaboration, systems of innovation, science and technology policy, and the policy instruments available to public managers.",
                syllabus: { href: "/teaching/PPOL5310_Fall2026_Syllabus.pdf", label: "Syllabus (PDF)" },
              },
              {
                course: "Introduction to Science, Technology, and Society",
                school: "UG, X-Academy, 2022; co-taught with Wanheng Hu",
                description:
                  "An introduction to the core perspectives of STS, from Kuhn's paradigms, the strong programme, and the social construction of technology to large technical systems, actor-network theory, and expertise and civic epistemologies, each paired with an empirical case.",
                syllabus: { href: "/teaching/STS_XAcademy_2022_Syllabus.pdf", label: "Syllabus (PDF, in Chinese)" },
              },
            ].map((item) => (
              <li key={item.course} className="pl-5 border-l-2 border-primary/20">
                <span className="font-serif-display font-semibold text-foreground">{item.course}</span>
                {item.code && <span className="text-sm text-muted-foreground ml-1.5">{item.code}</span>}
                <span className="text-sm ml-1">({item.school})</span>
                <p className="text-sm leading-relaxed mt-1.5">{item.description}</p>
                <a
                  href={item.syllabus.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2.5 px-3 py-1 rounded-sm border border-primary/30 text-sm font-medium text-primary hover:bg-primary/5 hover:border-primary/60 transition-colors"
                >
                  <FileText size={14} />
                  {item.syllabus.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Guest Lecturer */}
        <div className="mb-8">
          <h3 className="font-serif-display text-lg font-semibold text-foreground mb-6">Guest Lecturer</h3>
          <ul className="space-y-4 text-muted-foreground">
            {[
              { course: "Contemporary Chinese Society", school: "Harvard University, 2026", lecture: "How to build a platform in China?" },
              { course: "Theorizing Digital Capitalism", school: "Harvard University, 2025", lecture: "Three principles of studying platforms elsewhere" },
              { course: "Understanding Society, Economy, and Governance in the Digital Era", school: "HKUST, 2025", lecture: "Speed, time, and infrastructure in the digital era" },
              { course: "Technology and Society", school: "Northeastern University, 2025", lecture: "The platform economy and future of work" },
              { course: "Urban Development and Sustainable Cities", school: "PG, City University of Hong Kong, 2024", lecture: "The platform economy and automation" },
              { course: "Traditions of Inquiry in Social Sciences", school: "City University of Hong Kong, 2024", lecture: "Sociological thoughts on science and technology" },
              { course: "Introduction to Sociology", school: "Georgia Institute of Technology, 2022–2023", lecture: "Testing the promise of the gig economy\" & \"Technology and future of work" },
            ].map((item, i) => (
              <li key={i} className="pl-5 border-l-2 border-primary/20">
                <span className="font-serif-display font-semibold text-foreground">{item.course}</span>
                <span className="text-sm text-muted-foreground ml-1">({item.school})</span>
                <br />
                <span className="text-sm italic text-muted-foreground/80">Lecture: "{item.lecture}"</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Teaching Assistant */}
        <div className="mb-8">
          <h3 className="font-serif-display text-lg font-semibold text-foreground mb-6">Teaching Assistant</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="pl-5 border-l-2 border-primary/20">
              <span className="font-serif-display font-semibold text-foreground">Introduction to Sociology</span>
              <span className="text-sm ml-1">(Georgia Institute of Technology, 2022–2023)</span>
            </li>
            <li className="pl-5 border-l-2 border-primary/20">
              <span className="font-serif-display font-semibold text-foreground">Science, Technology, Medicine and Race</span>
              <span className="text-sm ml-1">(Georgia Institute of Technology, 2021)</span>
            </li>
          </ul>
        </div>

        {/* Tutorial Instructor */}
        <div>
          <h3 className="font-serif-display text-lg font-semibold text-foreground mb-6">Tutorial Instructor</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="pl-5 border-l-2 border-primary/20">
              <span className="font-serif-display font-semibold text-foreground">Technology, Power and Culture in the Global Age</span>
              <span className="text-sm ml-1">(The University of Hong Kong, 2018)</span>
            </li>
          </ul>
        </div>
      </motion.div>
    </div>
  </section>
);

export default TeachingSection;
