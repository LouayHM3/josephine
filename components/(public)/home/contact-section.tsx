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
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-2xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="wavy-card p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-light text-[#9181BC] font-serif">Contactez-nous</h2>
          </div>

          <div className="flex flex-col gap-6">
            {/* Contact Info */}
            <div className="flex items-center justify-center space-x-4">
              <MapPin className="h-6 w-6 text-[#9181BC] flex-shrink-0" />
              <div>
                <p className="text-gray-800 text-sm font-light">Ennasr 2, Ariana</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4">
              <Phone className="h-6 w-6 text-[#9181BC] flex-shrink-0" />
              <div>
                <p className="text-gray-800 text-sm font-light">+216 99 923 222</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4">
              <Mail className="h-6 w-6 text-[#9181BC] flex-shrink-0" />
              <p className="text-gray-800 text-sm font-light">Josophinepilates@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
