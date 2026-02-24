import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#1f1633] text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brand */}
          <div className="space-y-5 max-w-md">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#f3e7da] flex items-center justify-center overflow-hidden">
                <Image
                  src="/LOGO_Josephine_pilates.png"
                  alt="Josephine Pilates"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-[#d6c8ff]">Josephine Studio</p>
                <p className="font-serif text-2xl font-semibold tracking-tight">
                  Pilates ℰ bien-etre
                </p>
              </div>
            </div>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Un studio intimiste à Ennasr dédié au mouvement conscient, à la posture et à la sérénité du corps et de
              l&apos;esprit.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="https://www.instagram.com/josephine.academy/?hl=en"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 text-gray-200 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.facebook.com/josephine.pilatesfitness/"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 text-gray-200 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Links + contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm sm:text-base">
            <div>
              <h3 className="font-semibold text-[#f3e7da] mb-4">Navigation</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    À Propos
                  </Link>
                </li>
                <li>
                  <Link href="/courses" className="hover:text-white transition-colors">
                    Cours
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-white transition-colors">
                    Événements
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[#f3e7da] mb-4">Contact</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#b8a9c8] mt-1" />
                  <p>Ennasr 2, Ariana</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#b8a9c8]" />
                  <a href="tel:+21699923222" className="hover:text-white transition-colors">
                    +216 99 923 222
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#b8a9c8]" />
                  <a href="mailto:Josophinepilates@gmail.com" className="hover:text-white transition-colors">
                    Josophinepilates@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs sm:text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Josephine Studio. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
