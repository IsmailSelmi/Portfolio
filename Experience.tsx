import { FaBriefcase, FaCalendarAlt, FaBuilding } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

export default function Experience() {
  const experiences = [
    {
      title: 'Stage Développeur IA – Reconnaissance Automatique de la Parole',
      company: 'Get Wireless',
      period: 'Juin 2025 – Juillet 2025',
      keywords: ['ASR', 'Whisper', 'NLP', 'Deep Learning', 'Traitement audio', 'Diarisation', 'LLM', 'AraT5'],
      details: [
        'Data prep: segmentation audio, nettoyage, alignement texte-audio et Data augmentation.',
        'Pipeline ASR dialecte tunisien pour réunions: Whisper, diarisation.',
        'Post-traitement: traduction en anglais (AraT5 fine-tuned), correction linguistique et auto génération de PV (LLM).',
      ],
    },
    {
      title: 'Stage Développeur Full Stack',
      company: 'Double Trade Tunisie',
      period: 'Juillet 2024 – Août 2024',
      keywords: ['Angular', 'Flask', 'Oracle DB', 'MVC', 'Full Stack', 'API REST', 'Visualisation'],
      details: [
        'Conception et développement d\'une plateforme web full-stack pour la gestion hiérarchique des données géographiques.',
        'Implémentation du modèle MVC avec Angular, Flask et Oracle DB pour centraliser et fiabiliser les informations.',
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 bg-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 mb-12">
          <FaBriefcase className="text-medium text-2xl" />
          <h2 className="text-4xl font-bold text-light text-center">
            Experience
          </h2>
        </div>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-light/5 border border-medium/20 rounded-lg p-6 hover:bg-light/10 hover:border-medium/40 transition-all shadow-lg"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <HiSparkles className="text-medium" />
                    <h3 className="text-2xl font-semibold text-light">
                      {exp.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <FaBuilding className="text-medium" />
                    <p className="text-xl text-medium font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-medium/80" />
                    <p className="text-light/80">{exp.period}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {exp.keywords.map((keyword, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-medium/20 text-light rounded-full text-sm font-medium border border-medium/30"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
              <ul className="list-disc list-inside space-y-2 text-light/90 ml-2">
                {exp.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

