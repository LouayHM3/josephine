"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Checkbox } from "../ui/checkbox"

export function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    experience: "",
    message: "",
    newsletter: false,
    terms: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData({
      ...formData,
      [name]: checked,
    })
  }

  return (
    <div className="bg-gradient-to-r from-[#b8a9c8]/12 via-[#b8a9c8]/8 to-[#b8a9c8]/12 rounded-lg p-8 border border-border ">
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-black text-card-foreground mb-4 font-sans">Envoyez-nous un Message</h2>
        <p className="text-muted-foreground text-lg font-sans">
          Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="block text-lg font-semibold text-card-foreground mb-2 font-sans">
              Prénom *
            </label>
            <Input
              id="firstName"
              name="firstName"
              type="text"
              required
              value={formData.firstName}
              onChange={handleChange}
              className="w-full text-lg font-sans"
              placeholder="Votre prénom"
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-lg font-semibold text-card-foreground mb-2 font-sans">
              Nom *
            </label>
            <Input
              id="lastName"
              name="lastName"
              type="text"
              required
              value={formData.lastName}
              onChange={handleChange}
              className="w-full text-lg font-sans"
              placeholder="Votre nom"
            />
          </div>
        </div>

        {/* Email and Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="block text-lg font-semibold text-card-foreground mb-2 font-sans">
              Email *
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full text-lg font-sans"
              placeholder="votre@email"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-lg font-semibold text-card-foreground mb-2 font-sans">
              Téléphone
            </label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className="w-full text-lg font-sans"
              placeholder="+216 99 923 222"
            />
          </div>
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject" className="block text-lg font-semibold text-card-foreground mb-2 font-sans">
            Sujet *
          </label>
          <Select onValueChange={(value) => handleSelectChange("subject", value)}>
            <SelectTrigger className="w-full text-lg font-sans">
              <SelectValue placeholder="Choisissez un sujet" />
            </SelectTrigger>
            <SelectContent className="text-lg">
              <SelectItem value="trial" className="text-lg">Cours d'Essai Gratuit</SelectItem>
              <SelectItem value="membership" className="text-lg">Abonnement</SelectItem>
              <SelectItem value="private" className="text-lg">Séances Privées</SelectItem>
              <SelectItem value="events" className="text-lg">Événements et Ateliers</SelectItem>
              <SelectItem value="info" className="text-lg">Informations Générales</SelectItem>
              <SelectItem value="other" className="text-lg">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Experience */}
        <div>
          <label htmlFor="experience" className="block text-lg font-semibold text-card-foreground mb-2 font-sans">
            Votre Expérience en Pilates
          </label>
          <Select onValueChange={(value) => handleSelectChange("experience", value)}>
            <SelectTrigger className="w-full text-lg font-sans">
              <SelectValue placeholder="Sélectionnez votre niveau" />
            </SelectTrigger>
            <SelectContent className="text-lg">
              <SelectItem value="beginner" className="text-lg">Débutant - Jamais pratiqué</SelectItem>
              <SelectItem value="some" className="text-lg">Quelques cours - Moins de 6 mois</SelectItem>
              <SelectItem value="regular" className="text-lg">Pratique régulière - 6 mois à 2 ans</SelectItem>
              <SelectItem value="experienced" className="text-lg">Expérimenté - Plus de 2 ans</SelectItem>
              <SelectItem value="instructor" className="text-lg">Instructeur</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-lg font-semibold text-card-foreground mb-2 font-sans">
            Message *
          </label>
          <Textarea
            id="message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            className="w-full text-lg font-sans placeholder:text-lg"
            placeholder="Parlez-nous de vos objectifs, questions ou besoins spécifiques..."
          />
        </div>

        {/* Checkboxes */}
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="newsletter"
              checked={formData.newsletter}
              onCheckedChange={(checked) => handleCheckboxChange("newsletter", checked as boolean)}
            />
            <label htmlFor="newsletter" className="text-lg text-muted-foreground leading-relaxed font-sans">
              Je souhaite recevoir la newsletter avec les actualités du studio, les nouveaux cours et les événements
              spéciaux
            </label>
          </div>
          <div className="flex items-start space-x-3">
            <Checkbox
              id="terms"
              checked={formData.terms}
              onCheckedChange={(checked) => handleCheckboxChange("terms", checked as boolean)}
              required
            />
            <label htmlFor="terms" className="text-lg text-muted-foreground leading-relaxed font-sans">
              J'accepte les conditions d'utilisation et la politique de confidentialité *
            </label>
          </div>
        </div>

        <Button type="submit" className="w-full py-3 text-2xl font-sans" disabled={!formData.terms}>
          Envoyer le Message
        </Button>
      </form>

      <div className="mt-8 p-4 bg-muted rounded-lg">
        <p className="text-l text-muted-foreground text-center font-sans">
          <strong>Délai de Réponse :</strong> Nous nous engageons à répondre sous 24 heures en semaine. Pour une
          assistance immédiate, n'hésitez pas à nous appeler au +216 99 923 222.
        </p>
      </div>
    </div>
  )
}
