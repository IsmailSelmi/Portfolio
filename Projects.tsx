import { FaProjectDiagram, FaCalendarAlt, FaCodeBranch } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

export default function Projects() {
  const projects = [
    {
      title: 'Génération d\'images medicale PET',
      date: 'Août 2025',
      keywords: ['Python', 'U-Net', 'Pix2Pix', 'GAN', 'Prétraitement', 'IA Médicale', 'Deep Learning', 'Medical Imaging'],
      details: [
        'Mise en place d\'un pipeline de prétraitement (normalisation, redimensionnement, augmentation).',
        'Génération d\'images PET depuis CT avec U-Net et Pix2Pix.',
      ],
    },
    {
      title: 'HR Assistant Bot',
      date: 'Juillet 2025',
      keywords: ['RAG', 'NLP', 'Automation', 'Webhooks', 'OAuth2', 'Sentence-BERT', 'Reporting'],
      details: [
        'Orchestration de workflows RH (REST/webhooks, OAuth2, logs): congés, facturation, approbations.',
        'Module FAQ RH automatisé (RAG + embeddings Sentence-BERT) avec rappels automatiques, prise en charge des questions fréquentes.',
        'Reporting & intégrations: rapports csv/pdf + intégration email/WhatsApp.',
      ],
    },
    {
      title: 'Intrusion Detection System (Projet de Fin d\'Année)',
      date: 'Jan 2025 – Mai 2025',
      keywords: ['IDS', 'Machine Learning', 'SVM', 'Random Forest', 'Réseau', 'Cybersécurité', 'Streamlit', 'Docker'],
      details: [
        'Conception d\'un IDS temps réel basé sur l\'apprentissage automatique pour la détection-prévention d\'attaques réseau.',
        'Développement d\'une interface d\'analyse en Streamlit (visualisation des flux, alertes, filtres).',
        'Industrialisation: conteneurisation Docker et CI/CD GitHub Actions (build, tests, déploiement, MàJ des modèles).',
      ],
    },
    {
      title: 'Prédiction de la Demande de Transport Urbain',
      date: 'Oct 2024 – Nov 2024',
      keywords: ['Random Forest', 'XGBoost', 'Régression', 'Data Engineering'],
      details: [
        'Développement d\'un système de prévision.',
        'Exploitation de données temporelles et météorologiques.',
      ],
    },
  ]

  return (
    <section id="projects" className="py-20 bg-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 mb-12">
          <FaProjectDiagram className="text-medium text-2xl" />
          <h2 className="text-4xl font-bold text-light text-center">
            Projects
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-light/5 border border-medium/20 rounded-lg p-6 hover:bg-light/10 hover:border-medium/40 transition-all shadow-lg hover:shadow-xl"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2 flex-1">
                  <FaCodeBranch className="text-medium flex-shrink-0" />
                  <h3 className="text-xl font-semibold text-light">
                    {project.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1 ml-2">
                  <FaCalendarAlt className="text-medium/80 text-xs" />
                  <span className="text-sm text-medium whitespace-nowrap">
                    {project.date}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.keywords.map((keyword, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-medium/20 text-light rounded text-xs font-medium border border-medium/30"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
              <ul className="list-disc list-inside space-y-1 text-sm text-light/90 ml-2">
                {project.details.map((detail, i) => (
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

