import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages & Frameworks',
      skills: [
        'HTML', 'CSS', 'JavaScript', 'jQuery', 'PHP',
        'React.js', 'Angular.js', 'Vue.js', 'TypeScript',
        'Node.js', 'Express.js', 'Nest.js'
      ]
    },
    {
      title: 'UI Libraries',
      skills: [
        'Bootstrap', 'Tailwind CSS', 'Vite', 'Vuex', 'Pinia'
      ]
    },
    {
      title: 'Databases',
      skills: [
        'MongoDB', 'MariaDB'
      ]
    },
    {
      title: 'DevOps & Cloud',
      skills: [
        'AWS (deployment, file uploads, translation/transcription)',
        'Docker', 'CI/CD'
      ]
    },
    {
      title: 'Version Control',
      skills: [
        'Git', 'GitHub'
      ]
    },
    {
      title: 'Operating Systems',
      skills: [
        'Linux', 'Windows'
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Technical Skills</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card"
            >
              <h2 className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">
                {category.title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium"
                  >
                    {skill}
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

export default Skills

