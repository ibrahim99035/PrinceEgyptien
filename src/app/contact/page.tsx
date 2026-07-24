import React from 'react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import TextReveal from '@/components/interactive/TextReveal';
import ContactForm from './ContactForm';
import { MapPin, Phone, Mail, Clock, ChevronRight } from 'lucide-react';
import { siteContent } from '@/lib/queries/site';

export const metadata = {
  title: 'Contact | Prince Egyptien',
  description: 'Contactez Prince Egyptien pour vos projets de construction. Demandez un devis gratuit et personnalisé.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <Container className="relative z-10">
          <Badge variant="accent" className="mb-6">Contactez-nous</Badge>
          <TextReveal as="h1" className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl">
            Parlons de votre projet
          </TextReveal>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            Que vous ayez un projet précis ou simplement une question, notre équipe est là pour vous répondre.
          </p>
        </Container>
      </section>

      <section className="py-24 bg-slate-50">
        <Container>
          <div className="grid lg:grid-cols-5 gap-16">
            <div className="lg:col-span-3">
              <h2 className="text-3xl font-heading font-extrabold text-slate-900 mb-8">Envoyez-nous un message</h2>
              <ContactForm />
            </div>

            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-3xl font-heading font-extrabold text-slate-900 mb-8">Nos Agences</h2>

              {siteContent.offices.map((office) => (
                <div
                  key={office.city}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-bold text-slate-900 text-lg mb-4">{office.city}</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3 text-slate-600">
                      <MapPin className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                      <span>{office.address}</span>
                    </div>
                    <a href={`tel:${office.phone}`} className="flex items-center gap-3 text-slate-600 hover:text-orange-500 transition-colors">
                      <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                      <span>{office.phone}</span>
                    </a>
                    <a href={`mailto:${office.email}`} className="flex items-center gap-3 text-slate-600 hover:text-orange-500 transition-colors">
                      <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                      <span>{office.email}</span>
                    </a>
                    <div className="flex items-start gap-3 text-slate-600">
                      <Clock className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                      <span>{office.hours}</span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-6 rounded-2xl text-white">
                <h3 className="font-bold text-lg mb-2">Urgence chantier ?</h3>
                <p className="text-sm text-white/90 mb-4">
                  Notre équipe d&apos;intervention est disponible 7j/7 pour vos besoins urgents.
                </p>
                <a href="tel:+33123456789" className="inline-flex items-center gap-2 font-bold text-white hover:underline">
                  +33 1 23 45 67 89 <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
