import { FaLinkedin, FaEnvelope, FaPhone, FaGlobe } from 'react-icons/fa'
import { HiMail, HiPhone } from 'react-icons/hi'

export default function Contact() {
  const languages = [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Courant' },
    { name: 'Français', level: 'Courant' },
  ]

  return (
    <section id="contact" className="py-20 bg-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 mb-12">
          <HiMail className="text-medium text-2xl" />
          <h2 className="text-4xl font-bold text-light text-center">
            Contact & Languages
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-light/5 border border-medium/20 rounded-lg shadow-lg p-6 hover:bg-light/10 hover:border-medium/40 transition-all">
            <h3 className="text-2xl font-semibold text-light mb-6 flex items-center gap-2">
              <HiMail className="text-medium" />
              Get in Touch
            </h3>
            <div className="space-y-4">
              <a
                href="mailto:ismael.sellmi21@gmail.com"
                className="flex items-center gap-3 text-light hover:text-medium transition-colors group"
              >
                <FaEnvelope className="text-medium group-hover:scale-110 transition-transform" />
                <span>ismael.sellmi21@gmail.com</span>
              </a>
              <a
                href="tel:+21658828668"
                className="flex items-center gap-3 text-light hover:text-medium transition-colors group"
              >
                <HiPhone className="text-medium group-hover:scale-110 transition-transform" />
                <span>+216 58 828 668</span>
              </a>
              <a
                href="https://linkedin.com/in/ismail-selmi21"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-light hover:text-medium transition-colors group"
              >
                <FaLinkedin className="text-medium group-hover:scale-110 transition-transform" />
                <span>linkedin.com/in/ismail-selmi21</span>
              </a>
            </div>
          </div>

          <div className="bg-light/5 border border-medium/20 rounded-lg shadow-lg p-6 hover:bg-light/10 hover:border-medium/40 transition-all">
            <h3 className="text-2xl font-semibold text-light mb-6 flex items-center gap-2">
              <FaGlobe className="text-medium" />
              Languages
            </h3>
            <div className="space-y-3">
              {languages.map((lang, index) => (
                <div key={index} className="flex justify-between items-center p-2 rounded hover:bg-light/5 transition-colors">
                  <span className="text-light font-medium">{lang.name}</span>
                  <span className="text-medium text-sm">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center text-medium/80 border-t border-medium/20 pt-8">
          <p>© {new Date().getFullYear()} Ismael Sellmi. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}

