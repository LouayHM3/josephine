import { MapPin, Phone, Mail, Clock, Calendar, Users } from "lucide-react"
import { Button } from "../ui/button"

export function ContactInfo() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center lg:text-left">
        <h2 className="text-3xl font-black text-card-foreground mb-4 font-sans">Informations de Contact</h2>
        <p className="text-muted-foreground text-lg font-sans">
          Une question sur nos cours ? Envie de réserver une séance d'essai ? N'hésitez pas à nous contacter.
        </p>
      </div>

      {/* Contact Details */}
      <div className=" bg-[#b8a9c8]/8 rounded-lg p-6 border border-border">
        <h3 className="text-xl font-bold text-card-foreground mb-6 font-sans">Nous Contacter</h3>
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded-lg">
              <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
            </div>
            <div>
              <h4 className="font-semibold text-lg text-card-foreground font-sans">Adresse</h4>
              <p className="text-muted-foreground font-sans">
               Ennasr 2, Ariana 
              </p>
              
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Phone className="h-5 w-5 text-primary flex-shrink-0" />
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground font-sans">Téléphone</h4>
              <p className="text-muted-foreground font-sans">+216 99 923 222</p>
              <p className="text-sm text-muted-foreground font-sans">Lun-Ven : 9h-19h | Sam : 9h-17h</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Mail className="h-5 w-5 text-primary flex-shrink-0" />
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground font-sans">Email</h4>
              <p className="text-muted-foreground font-sans">Josophinepilates@gmail.com</p>
              <p className="text-sm text-muted-foreground font-sans">Réponse sous 24 heures</p>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Hours */}
      <div className="bg-[#b8a9c8]/8 rounded-lg p-6 border border-border">
        <h3 className="text-xl font-bold text-card-foreground mb-6 flex items-center font-sans">
          <div className="bg-primary/10 p-2 rounded-lg mr-3">
            <Clock className="h-5 w-5 text-primary" />
          </div>
          Horaires du Studio
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-border">
            <span className="text-muted-foreground font-sans">Lundi - Vendredi</span>
            <span className="font-semibold text-card-foreground font-sans">7h00 - 21h00</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-border">
            <span className="text-muted-foreground font-sans">Samedi</span>
            <span className="font-semibold text-card-foreground font-sans">8h00 - 18h00</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-muted-foreground font-sans">Dimanche</span>
            <span className="font-semibold text-card-foreground font-sans">9h00 - 17h00</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-[#b8a9c8]/8 rounded-lg p-6 border border-border">
        <h3 className="text-xl font-bold text-card-foreground mb-6 font-sans">Actions Rapides</h3>
        <div className="space-y-3">
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground justify-start font-sans">
            <Calendar className="h-4 w-4 mr-2" />
            Réserver un Cours d'Essai 
          </Button>
          <Button
            variant="outline"
            className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground justify-start font-sans bg-transparent"
          >
            <Users className="h-4 w-4 mr-2" />
            Voir les Formules d'Abonnement
          </Button>
          
        </div>
      </div>
    </div>
  )
}
