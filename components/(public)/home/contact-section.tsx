"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { MapPin, Phone, Mail } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section className="py-20 bg-[#F3E7DA]/8">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-semibold text-[#9181BC] mb-6">Contactez-nous</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Prêt à commencer votre parcours Pilates ? Contactez-nous pour obtenir plus d&apos;informations ou pour réserver votre
            cours
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Informations de contact</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-[#9181BC] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-lg text-gray-900">Adresse</h4>
                    <p className="text-gray-600">
                      Ennasr 2, Ariana 
                     
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-[#9181BC] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-lg text-gray-900">Téléphone</h4>
                    <p className="text-gray-600">+216 99 923 222</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-[#9181BC] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-lg text-gray-900">Email</h4>
                    <p className="text-gray-600">Josophinepilates@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-lg text-gray-900 mb-3">Horaires d&apos;ouverture</h4>
              <div className="space-y-1 text-gray-600">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span>7h00 - 21h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span>8h00 - 18h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span>9h00 - 17h00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Envoyez-nous un message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-lg font-medium text-gray-700 mb-2">
                    Nom complet
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border text-lg border-gray-300 focus:border-[#9181BC] focus:ring-2 focus:ring-[#9181BC]/20 bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-lg font-medium text-gray-700 mb-2">
                    Téléphone
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border text-lg border-gray-300 focus:border-[#9181BC] focus:ring-2 focus:ring-[#9181BC]/20 bg-white"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-lg font-medium text-gray-700 mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border text-lg border-gray-300 focus:border-[#9181BC] focus:ring-2 focus:ring-[#9181BC]/20 bg-white"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-lg font-medium text-gray-700 mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full border text-lg border-gray-300 focus:border-[#9181BC] focus:ring-2 focus:ring-[#9181BC]/20 bg-white"
                  placeholder="Parlez-nous de vos objectifs et de votre expérience avec le Pilates..."
                />
              </div>
              <Button type="submit" className="w-full bg-[#9181BC] hover:bg-[#7a6ba8] text-lg text-white">
                Envoyer le message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
