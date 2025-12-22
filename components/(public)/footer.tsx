import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-2 sm:px-3 lg:px-4 pt-16 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8">
          {/* Studio Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
               <img
               src="/LOGO_Josephine_pilates_noir.png"
               alt="Josephine Pilates Academy Logo"
               className="w-25 h-25 object-contain"/>
              <span className="font-semibold text-3xl">Josephine Pilates Academy</span>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed">
              Votre studio de Pilates dédié au bien-être et à l&apos;harmonie du corps et de l&apos;esprit. Découvrez nos cours
              adaptés à tous les niveaux.
            </p>
            <div className="flex space-x-4">
              <Link href="https://www.instagram.com/josephine.academy/?hl=en" className="text-gray-300 hover:text-[#9181BC] transition-colors">
                <Instagram className="h-6 w-6" />
              </Link>
              <Link href="https://www.facebook.com/josephine.pilatesfitness/" className="text-gray-300 hover:text-[#9181BC] transition-colors">
                <Facebook className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-3xl">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors text-lg">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors text-lg">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-gray-300 hover:text-white transition-colors text-lg">
                  Cours
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-white transition-colors text-lg">
                  Événements
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-lg">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-3xl">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#9181BC] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-base">
                 
                  Ennasr 2, Ariana 
                  
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#9181BC] flex-shrink-0" />
                <span className="text-gray-300 text-base">+216 99 923 222</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#9181BC] flex-shrink-0" />
                <span className="text-gray-300 text-base">Josophinepilates@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="font-semibold text-3xl">Horaires</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-[#9181BC] flex-shrink-0" />
                <div className="text-lg">
                  <div className="text-gray-300">Lun - Ven: 7h00 - 21h00</div>
                  <div className="text-gray-300">Sam: 8h00 - 18h00</div>
                  <div className="text-gray-300">Dim: 9h00 - 17h00</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-lg">© 2025 Josephine Pilates Studio. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
