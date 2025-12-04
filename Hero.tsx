import Image from 'next/image'
import { FaLinkedin, FaEnvelope, FaPhone, FaCode } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-dark pt-16 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-light rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-medium rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8">
          <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-light shadow-2xl ring-4 ring-medium/20">
            <Image
              src="/profile-photo.png"
              alt="Ismael Sellmi"
              width={160}
              height={160}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <HiSparkles className="text-light text-2xl" />
            <h1 className="text-5xl md:text-6xl font-bold text-light mb-0">
              Ismael Sellmi
            </h1>
            <HiSparkles className="text-light text-2xl" />
          </div>
          <p className="text-xl md:text-2xl text-medium font-semibold mb-2 flex items-center justify-center gap-2">
            <FaCode className="text-medium" />
            Data Science Engineer
          </p>
          <p className="text-lg text-light/80 mb-8">
            Étudiant en 3ème année ingénieur en télécommunication spécialité Data Science
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a
            href="mailto:ismael.sellmi21@gmail.com"
            className="flex items-center gap-2 px-6 py-3 bg-light text-dark rounded-lg hover:bg-light/90 transition-all shadow-lg hover:shadow-xl hover:scale-105 font-medium"
          >
            <FaEnvelope />
            <span>Email</span>
          </a>
          <a
            href="https://linkedin.com/in/ismail-selmi21"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-medium text-dark rounded-lg hover:bg-medium/90 transition-all shadow-lg hover:shadow-xl hover:scale-105 font-medium"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
          </a>
          <a
            href="tel:+21658828668"
            className="flex items-center gap-2 px-6 py-3 bg-light/20 text-light border-2 border-light rounded-lg hover:bg-light/30 transition-all shadow-lg hover:shadow-xl hover:scale-105 font-medium"
          >
            <FaPhone />
            <span>+216 58 828 668</span>
          </a>
        </div>

        <div className="mt-12">
          <a
            href="#about"
            className="inline-block animate-bounce text-light hover:text-medium transition-colors"
          >
            <svg
              className="w-6 h-6 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

