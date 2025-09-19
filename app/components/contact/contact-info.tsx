import { MapPin, Phone, Mail, Clock, Calendar, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactInfo() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center lg:text-left">
        <h2 className="text-3xl font-black text-card-foreground mb-4 font-sans">Informations de Contact</h2>
        <p className="text-muted-foreground font-sans">
          Tout ce dont vous avez besoin pour nous joindre et visiter notre studio.
        </p>
      </div>

      {/* Contact Details */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-xl font-bold text-card-foreground mb-6 font-sans">Nous Contacter</h3>
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded-lg">
              <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground font-sans">Adresse</h4>
              <p className="text-muted-foreground font-sans">
                123 Rue du Bien-être
                <br />
                Paris, 75001
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-sans">
                Métro : Châtelet-Les Halles (1, 4, 7, 11, 14, A, B, D)
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Phone className="h-5 w-5 text-primary flex-shrink-0" />
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground font-sans">Téléphone</h4>
              <p className="text-muted-foreground font-sans">01 42 36 58 97</p>
              <p className="text-sm text-muted-foreground font-sans">Lun-Ven : 9h-19h | Sam : 9h-17h</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Mail className="h-5 w-5 text-primary flex-shrink-0" />
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground font-sans">Email</h4>
              <p className="text-muted-foreground font-sans">bonjour@studiopilates.fr</p>
              <p className="text-sm text-muted-foreground font-sans">Réponse sous 24 heures</p>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Hours */}
      <div className="bg-card rounded-lg p-6 border border-border">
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
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-xl font-bold text-card-foreground mb-6 font-sans">Actions Rapides</h3>
        <div className="space-y-3">
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground justify-start font-sans">
            <Calendar className="h-4 w-4 mr-2" />
            Réserver un Cours d'Essai Gratuit
          </Button>
          <Button
            variant="outline"
            className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground justify-start font-sans bg-transparent"
          >
            <Users className="h-4 w-4 mr-2" />
            Voir les Formules d'Abonnement
          </Button>
          <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground justify-start font-sans">
            <Phone className="h-4 w-4 mr-2" />
            Appeler Maintenant
          </Button>
        </div>
      </div>
    </div>
  )
}
