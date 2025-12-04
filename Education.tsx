import { FaGraduationCap, FaCertificate, FaUniversity, FaCalendarAlt } from 'react-icons/fa'
import { HiAcademicCap } from 'react-icons/hi'

export default function Education() {
  const education = [
    {
      institution: 'ENET\'Com – Sfax',
      degree: 'Cycle d\'ingénieur en génie de télécommunications, spécialité Data Science',
      period: '2023 – Présent',
    },
    {
      institution: 'IPEIEM – El Manar',
      degree: 'Cycle préparatoire aux études d\'ingénieur',
      period: '2021 – 2023',
    },
  ]

  const certifications = [
    'CCNA: Introduction to Networks (Cisco)',
    'Microsoft AI Fundamentals (AI-900)',
    'Hackathons: TSYP12 x Orange – AI Hackathon: Build the future of Conversational AI',
  ]

  return (
    <section id="education" className="py-20 bg-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 mb-12">
          <HiAcademicCap className="text-medium text-2xl" />
          <h2 className="text-4xl font-bold text-light text-center">
            Education & Certifications
          </h2>
        </div>
        
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <FaGraduationCap className="text-medium" />
            <h3 className="text-2xl font-semibold text-light">Education</h3>
          </div>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-light/5 border border-medium/20 rounded-lg p-6 hover:bg-light/10 hover:border-medium/40 transition-all shadow-lg"
              >
                <div className="flex items-center gap-2 mb-2">
                  <FaUniversity className="text-medium" />
                  <h4 className="text-xl font-semibold text-medium">
                    {edu.institution}
                  </h4>
                </div>
                <p className="text-light mb-2">{edu.degree}</p>
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-medium/80 text-sm" />
                  <p className="text-light/80 text-sm">{edu.period}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-6">
            <FaCertificate className="text-medium" />
            <h3 className="text-2xl font-semibold text-light">Certifications</h3>
          </div>
          <div className="space-y-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-light/5 border border-medium/20 rounded-lg p-4 hover:bg-light/10 hover:border-medium/40 transition-all shadow-lg"
              >
                <p className="text-light">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

