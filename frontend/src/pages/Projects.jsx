import { motion } from 'framer-motion'
import { Code, Users, Calendar, ExternalLink } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Project Blocks',
      period: 'May 2022 – Present',
      description: 'Webpage Creation Simplified: Developed a tool using Vue.js (TypeScript), Node.js, and MongoDB that streamlines webpage creation by integrating predefined fields.',
      highlights: [
        'Team Collaboration: Collaborated within a 5-member team to implement three major features',
        'Enhanced draft functionality for efficient API calls',
        'Vue.js (TypeScript) frontend with Node.js backend',
        'MongoDB database integration'
      ],
      tech: ['Vue.js', 'TypeScript', 'Node.js', 'MongoDB']
    },
    {
      title: 'Project Fractal LXP',
      period: 'Dec 2021 – Apr 2022',
      description: 'Dynamic E-Learning Platform: Built an engaging platform with React.js (client) and Angular.js (admin panel) for seamless access to learning bundles.',
      highlights: [
        'Legacy Code Revamp: Successfully re-engineered the quiz module in legacy PHP code',
        'Earned recognition for improved user experience',
        'React.js client application',
        'Angular.js admin panel'
      ],
      tech: ['React.js', 'Angular.js', 'PHP', 'MySQL']
    },
    {
      title: 'ChatGenie',
      period: 'Personal Project',
      description: 'AI Chatbot Innovation: Designed and developed an advanced chatbot leveraging ChatGPT, integrating audio translation and image generation.',
      highlights: [
        'Advanced AI chatbot with ChatGPT integration',
        'Audio translation capabilities',
        'Image generation features',
        'Full-stack implementation with React.js, Node.js, and MongoDB'
      ],
      tech: ['React.js', 'Node.js', 'MongoDB', 'ChatGPT API']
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Selected Projects</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="card group hover:border-blue-600 dark:hover:border-blue-400 border-2 border-transparent transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <Code className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Calendar size={16} />
                  <span>{project.period}</span>
                </div>
              </div>

              <h2 className="text-2xl font-bold mb-3">{project.title}</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-4">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Users size={16} />
                  Key Highlights:
                </h3>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Projects

