import { FaUser, FaBrain, FaRocket } from 'react-icons/fa'

export default function About() {
  return (
    <section id="about" className="py-20 bg-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 mb-8">
          <FaUser className="text-medium text-2xl" />
          <h2 className="text-4xl font-bold text-light text-center">
            About Me
          </h2>
        </div>
        <div className="prose prose-lg max-w-none">
          <div className="bg-light/5 border border-medium/20 rounded-lg p-6 mb-4">
            <div className="flex items-start gap-3 mb-3">
              <FaBrain className="text-medium text-xl mt-1 flex-shrink-0" />
              <p className="text-light leading-relaxed text-lg mb-0">
                Élève ingénieur 3ème année en génie des télécommunications, spécialité Data Science, 
                je conçois des modèles ML de bout en bout. Maîtrise Python, TensorFlow/PyTorch, SQL 
                et MLOps. Je cherche un stage PFE en IA et Data Science pour industrialiser des 
                modèles et livrer des résultats mesurables.
              </p>
            </div>
          </div>
          <div className="bg-light/5 border border-medium/20 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <FaRocket className="text-medium text-xl mt-1 flex-shrink-0" />
              <p className="text-light leading-relaxed text-lg mb-0">
                As a 3rd-year engineering student in telecommunications, specializing in Data Science, 
                I design end-to-end ML models. Proficient in Python, TensorFlow/PyTorch, SQL, and MLOps. 
                I am looking for a PFE internship in AI and Data Science to industrialize models and 
                deliver measurable results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

