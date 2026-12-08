import {
  IconBriefcase,
  IconSchool,
} from '@tabler/icons-react';

import '../styles/Experience.css';

const experience = [
  {
    icon: IconBriefcase,
    type: 'Professional Experience',
    title: 'Frontend Developer Intern',
    organization: 'Crane Cloud',
    period: '2 Months',
    description:
      'Gained practical experience in frontend development, working with web technologies to build and improve user interfaces.',
  },
];

const education = [
  {
    icon: IconSchool,
    type: 'Education',
    title: 'Bachelor’s Degree',
    organization: 'Nkumba University',
    period: 'Ongoing',
    description:
      'Currently pursuing undergraduate studies to strengthen my knowledge and skills in computing and technology.',
  },
  {
    icon: IconSchool,
    type: 'Education',
    title: 'Diploma in Computer Science',
    organization: 'University of East Africa',
    period: 'Completed',
    description:
      'Built a foundation in computer science, programming, software development and information technology.',
  },
];

function TimelineItem({ item }) {
  const Icon = item.icon;

  return (
    <article className="timeline-item">
      <div className="timeline-icon">
        <Icon size={20} stroke={1.8} />
      </div>

      <div className="timeline-content">
        <span className="timeline-type">{item.type}</span>
        <h3>{item.title}</h3>
        <h4>{item.organization}</h4>
        <span className="timeline-period">{item.period}</span>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-heading">
        <span className="section-label">MY BACKGROUND</span>
        <h2>Experience & <span>Education</span></h2>
        <p>
          My professional journey and academic foundation
          in technology and development.
        </p>
      </div>

      <div className="experience-grid">
        <div className="timeline-column">
          <h3 className="timeline-heading">Professional Experience</h3>

          <div className="timeline">
            {experience.map((item) => (
              <TimelineItem key={item.title} item={item} />
            ))}
          </div>
        </div>

        <div className="timeline-column">
          <h3 className="timeline-heading">Education</h3>

          <div className="timeline">
            {education.map((item) => (
              <TimelineItem key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
