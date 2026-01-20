'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Phone,
  Mail,
  User,
  Building,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';
import GlassCard from '@/components/ui/glass-card';
import { Button } from '@/components/ui/Button';

const SchedulePage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    role: '',
    preferredDate: '',
    preferredTime: '',
    requirements: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Agendamiento solicitado:', formData);
    setIsSubmitted(true);
    
    // Simular envío a CRM/WhatsApp
    setTimeout(() => {
      router.push('/confirmation');
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-950 to-black flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <div className="p-6 rounded-full bg-green-500/20 inline-block mb-6">
            <CheckCircle className="w-16 h-6 text-green-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">¡Solicitud Recibida!</h1>
          <p className="text-zinc-300 mb-8">
            Nuestro equipo comercial se pondrá en contacto contigo en las próximas 24 horas 
            para confirmar tu cita y preparar la demostración personalizada.
          </p>
          <Button
            onClick={() => router.push('/dashboards')}
            className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver a Dashboards
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-950 to-black">
      {/* Header */}
      <div className="p-6 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <Button 
            onClick={() => router.push('/dashboards')}
            variant="ghost"
            className="text-zinc-300 hover:text-white mb-6"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver a Dashboards
          </Button>
          
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-4">
              Agendar Consulta Técnica
            </h1>
            <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
              Coordina una reunión con nuestro equipo de expertos para una demostración 
              personalizada del sistema Orbital Prime
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulario */}
          <GlassCard>
            <h2 className="text-2xl font-bold text-white mb-6">Información de Contacto</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="Juan Pérez"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    <Building className="w-4 h-4 inline mr-2" />
                    Organización
                  </label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({...formData, organization: e.target.value})}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="Nombre de la institución"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email Corporativo
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="juan@organizacion.gov.co"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Teléfono WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="+57 300 123 4567"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Cargo/Rol
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                >
                  <option value="">Seleccione su rol</option>
                  <option value="director">Director/Directora</option>
                  <option value="coordinador">Coordinador(a) de Seguridad</option>
                  <option value="analista">Analista de Sistemas</option>
                  <option value="tecnico">Técnico IT</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Fecha Preferida
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Hora Preferida
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({...formData, preferredTime: e.target.value})}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                  >
                    <option value="">Seleccione horario</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Requerimientos Específicos
                </label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => setFormData({...formData, requirements: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="Detalles específicos de su necesidad o preguntas técnicas..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 py-3 text-lg font-semibold"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Agendar Consulta Técnica
              </Button>
            </form>
          </GlassCard>

          {/* Información Adicional */}
          <div className="space-y-6">
            {/* Benefits Card */}
            <GlassCard>
              <h3 className="text-xl font-bold text-white mb-4">Qué Incluye la Consulta</h3>
              <ul className="space-y-3 text-zinc-300">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Demostración personalizada del sistema</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Análisis de requerimientos específicos</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Cotización detallada sin compromiso</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Plan de implementación personalizado</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Soporte técnico especializado</span>
                </li>
              </ul>
            </GlassCard>

            {/* Contact Info */}
            <GlassCard>
              <h3 className="text-xl font-bold text-white mb-4">Información de Contacto</h3>
              <div className="space-y-4 text-zinc-300">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan-400" />
                  <span>+57 300 123 4567 (WhatsApp Business)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  <span>ventas@orbitalprime.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  <span>Bogotá, Colombia</span>
                </div>
              </div>
            </GlassCard>

            {/* Timeline */}
            <GlassCard>
              <h3 className="text-xl font-bold text-white mb-4">Proceso de Implementación</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-cyan-400 font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Consulta Técnica</h4>
                    <p className="text-sm text-zinc-400">30-60 minutos</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-400 font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Propuesta Técnica</h4>
                    <p className="text-sm text-zinc-400">24-48 horas</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-400 font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Implementación</h4>
                    <p className="text-sm text-zinc-400">2-4 semanas</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;