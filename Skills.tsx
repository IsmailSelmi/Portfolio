import { FaCode, FaLaptopCode, FaBrain, FaDatabase, FaCogs, FaRobot } from 'react-icons/fa'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: FaCode,
      skills: ['Python', 'C', 'Java', 'SQL'],
    },
    {
      title: 'Web Development',
      icon: FaLaptopCode,
      skills: ['Angular', 'Streamlit'],
    },
    {
      title: 'AI Libraries',
      icon: FaBrain,
      skills: ['TensorFlow', 'Keras', 'PyTorch', 'Ollama'],
    },
    {
      title: 'Databases',
      icon: FaDatabase,
      skills: ['MySQL', 'MongoDB', 'Oracle'],
    },
    {
      title: 'MLOps/Automation',
      icon: FaCogs,
      skills: ['Git', 'GitHub', 'Docker', 'n8n'],
    },
    {
      title: 'AI Domains',
      icon: FaRobot,
      skills: ['ML', 'DL', 'NLP', 'LLMs', 'RAG', 'GenAI'],
    },
  ]

  return (
    <section id="skills" className="py-20 bg-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 mb-12">
          <FaCode className="text-medium text-2xl" />
          <h2 className="text-4xl font-bold text-light text-center">
            Skills
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <div
                key={index}
                className="bg-light/5 border border-medium/20 rounded-lg p-6 hover:bg-light/10 hover:border-medium/40 transition-all shadow-lg"
              >
                <div className="flex items-center gap-3 mb-4">
                  <IconComponent className="text-medium text-xl" />
                  <h3 className="text-xl font-semibold text-light">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-medium/20 text-light rounded-full text-sm font-medium border border-medium/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

