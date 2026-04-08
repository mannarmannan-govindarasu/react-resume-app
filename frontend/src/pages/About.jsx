import { motion } from 'framer-motion'
import { Code, Users, Target, Award } from 'lucide-react'

const About = () => {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Me</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="card"
          >
            <h2 className="text-2xl font-bold mb-4">Professional Summary</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Full-stack Software Developer with 4+ years of hands-on experience designing scalable,
              secure, and high-performance applications. Skilled in modern JavaScript frameworks (React,
              Vue.js), backend development (Node.js, Express.js, Nest.js), and cloud deployments (AWS,
              Docker).
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Known for agile collaboration, creative problem-solving, and mentoring new talent.
              Ready to drive innovation and deliver measurable results.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="card"
          >
            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="font-semibold">Phone:</span>
                <a href="tel:+918072477684" className="text-blue-600 dark:text-blue-400 hover:underline">
                  +91 8072477684
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold">Email:</span>
                <a href="mailto:mannar4290@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                  mannar4290@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold">Address:</span>
                <span className="text-gray-700 dark:text-gray-300">
                  899, South Natham, Vadakkur, Orathanadu,<br />
                  Thanjavur, Tamilnadu – 614902
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-12">What I Do</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center">
              <Code className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold mb-2">Full-Stack Development</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Building end-to-end applications with modern frameworks
              </p>
            </div>
            <div className="card text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold mb-2">Team Collaboration</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Agile development and mentoring new talent
              </p>
            </div>
            <div className="card text-center">
              <Target className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold mb-2">Cloud Deployment</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Scalable deployments with AWS and Docker
              </p>
            </div>
            <div className="card text-center">
              <Award className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold mb-2">Problem Solving</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Creative solutions for complex challenges
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="text-2xl font-bold mb-4">Education</h2>
          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="text-xl font-semibold mb-2">Bachelor of Engineering</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-1">
              Computer Science & Engineering
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-1">
              St. Joseph's College of Engineering and Technology, Thanjavur
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              CGPA: 7.03
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

export default About

