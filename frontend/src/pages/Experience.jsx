import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      company: 'ELB Learning India Pvt. Ltd., Chennai',
      subtitle: '(USA Division of ELB Learning)',
      position: 'Software Development Engineer',
      period: 'Sep 2025 – Present',
      location: 'Chennai',
      achievements: [
        'Enhanced Application Functionality: Developed and optimized client-side features using JavaScript and modern frameworks to boost user experience.',
        'Secure Backend & API Development: Engineered robust database connectivity and implemented JWT-based authentication, ensuring secure and efficient data flow.',
        'Cloud & Containerization: Utilized Docker and AWS for scalable deployments; reworked API calls to reduce latency and improve performance.',
        'Agile Collaboration & Mentorship: Drove agile development practices, collaborated with cross-functional teams, and mentored new joiners in best coding practices.'
      ]
    },
    {
      company: 'ELB Learning India Pvt. Ltd., Chennai',
      subtitle: '(USA Division of ELB Learning)',
      position: 'Associate Software Development Engineer',
      period: 'May 2023 – Aug 2025',
      location: 'Chennai',
      achievements: [
        'Enhanced Application Functionality: Developed and optimized client-side features using JavaScript and modern frameworks to boost user experience.',
        'Secure Backend & API Development: Engineered robust database connectivity and implemented JWT-based authentication, ensuring secure and efficient data flow.',
        'Cloud & Containerization: Utilized Docker and AWS for scalable deployments; reworked API calls to reduce latency and improve performance.',
        'Agile Collaboration & Mentorship: Drove agile development practices, collaborated with cross-functional teams, and mentored new joiners in best coding practices.'
      ]
    },
    {
      company: 'ELB Learning India Pvt. Ltd., Chennai',
      subtitle: '(USA Division of ELB Learning)',
      position: 'Trainee – Programmer',
      period: 'Dec 2021 – Apr 2023',
      location: 'Chennai',
      achievements: [
        'Enhanced Application Functionality: Developed and optimized client-side features using JavaScript and modern frameworks to boost user experience.',
        'Secure Backend & API Development: Engineered robust database connectivity and implemented JWT-based authentication, ensuring secure and efficient data flow.',
        'Cloud & Containerization: Utilized Docker and AWS for scalable deployments; reworked API calls to reduce latency and improve performance.',
        'Agile Collaboration & Mentorship: Drove agile development practices, collaborated with cross-functional teams, and mentored new joiners in best coding practices.'
      ]
    },
    {
      company: "Byju's",
      position: 'Business Development Executive',
      period: 'Aug 2021 – Dec 2021',
      location: 'Remote',
      achievements: [
        'Lead Generation & Client Engagement: Generated high-quality business leads and delivered compelling product demos, contributing to a 15% increase in customer acquisition.',
        'Relationship Management: Built and maintained strong client relationships to ensure sustained customer satisfaction.'
      ]
    }
  ]

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <div className="pt-24">
      <section className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Work Experience</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="card relative pl-8 border-l-4 border-blue-600"
            >
              <div className="absolute -left-3 top-6 w-6 h-6 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900"></div>
              
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold mb-1">{exp.company}</h2>
                  {exp.subtitle && (
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{exp.subtitle}</p>
                  )}
                  <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    {exp.position}
                  </h3>
                </div>
                <div className="flex flex-col md:items-end gap-2 mb-4 md:mb-0">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Calendar size={18} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <MapPin size={18} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-3 mt-4">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">{achievement}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Experience

