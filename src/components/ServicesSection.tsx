import React from 'react';
import { FadeIn } from './FadeIn';

interface SkillItem {
  number: string;
  category: string;
  techs: string;
}

export const ServicesSection: React.FC = () => {
  const skills: SkillItem[] = [
    {
      number: '01',
      category: 'Languages',
      techs: 'Python, JavaScript (ES6+), TypeScript, SQL, Bash',
    },
    {
      number: '02',
      category: 'Frameworks & Libraries',
      techs: 'Django, FastAPI, React.js, Next.js, Node.js, Tailwind CSS, REST APIs, WebSockets',
    },
    {
      number: '03',
      category: 'Databases, Cloud & Infrastructure',
      techs: 'PostgreSQL, MySQL, Redis, AWS (EC2, S3), Docker, Azure, Linux, CI/CD',
    },
    {
      number: '04',
      category: 'Tools & Practices',
      techs: 'Git, GitHub Actions, Postman, Selenium, JIRA, Unit & Integration Testing, Agile/Scrum',
    },
  ];

  return (
    <section
      id="skills"
      className="relative bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-20"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28 text-center">
          <h2
            className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Skills
          </h2>
        </FadeIn>

        {/* Staggered Vertical List */}
        <div className="border-t border-[#0C0C0C]/15">
          {skills.map((item, index) => (
            <FadeIn
              key={index}
              delay={index * 0.1}
              y={30}
              className="border-b border-[#0C0C0C]/15 py-8 sm:py-10 md:py-12 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-16 w-full"
            >
              {/* Left Column: Huge Number */}
              <div
                className="font-black text-[#0C0C0C] leading-none select-none min-w-[80px] sm:min-w-[120px] md:min-w-[160px]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {item.number}
              </div>

              {/* Right Column: Title + Tech Stack list */}
              <div className="flex flex-col text-left">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] mb-2 sm:mb-3"
                  style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.category}
                </h3>
                <p
                  className="font-light leading-relaxed text-[#0C0C0C]/80 max-w-2xl"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.techs}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
