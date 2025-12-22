import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-9xl  px-4 sm:px-6 lg:px-35 pt-16 pb-12">
        {/* Grille : studio plus large sur grand écran */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10">
          {/* Studio Info - Colonne plus large */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img
                src="/LOGO_Josephine_pilates_noir.png"
                alt="Josephine Pilates Academy Logo"
                className="h-16 w-16 object-contain"
              />
              <span className="font-bold text-3xl">Josephine Pilates Academy</span>
            </div>
            <p className="text-gray-300 text-base text-lg leading-relaxed max-w-lg">
              Votre studio de Pilates dédié au bien-être et à l&apos;harmonie du corps et de l&apos;esprit. Découvrez nos cours
              adaptés à tous les niveaux.
            </p>
            <div className="flex space-x-5">
              <Link 
                href="https://www.instagram.com/josephine.academy/?hl=en" 
                className="text-gray-300 hover:text-[#9181BC] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-10 w-10" />
              </Link>
              <Link 
                href="https://www.facebook.com/josephine.pilatesfitness/" 
                className="text-gray-300 hover:text-[#9181BC] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-10 w-10" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-5 lg:px-35">
            <h3 className="font-semibold text-xl text-[#9181BC]">Navigation</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-300 hover:text-white transition-colors text-base">Accueil</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors text-base">À Propos</Link></li>
              <li><Link href="/courses" className="text-gray-300 hover:text-white transition-colors text-base">Cours</Link></li>
              <li><Link href="/events" className="text-gray-300 hover:text-white transition-colors text-base">Événements</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-base">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-5">
            <h3 className="font-semibold text-xl text-[#9181BC]">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#9181BC] mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-base">Ennasr 2, Ariana</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#9181BC] flex-shrink-0" />
                <a href="tel:+21699923222" className="text-gray-300 text-base hover:text-white transition">
                  +216 99 923 222
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#9181BC] flex-shrink-0" />
                <a href="mailto:Josophinepilates@gmail.com" className="text-gray-300 text-base hover:text-white transition">
                  Josophinepilates@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Horaires */}
          <div className="space-y-5">
            <h3 className="font-semibold text-xl text-[#9181BC]">Horaires d&apos;ouverture</h3>
            <div className="space-y-2 text-gray-300 text-base">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-[#9181BC] flex-shrink-0" />
                <div>
                  <p>Lundi - Vendredi : 7h00 - 21h00</p>
                  <p>Samedi : 8h00 - 18h00</p>
                  <p>Dimanche : 9h00 - 17h00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Josephine Pilates Academy. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
