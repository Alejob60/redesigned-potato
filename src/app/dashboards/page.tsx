'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Heart, 
  FileText, 
  Shield, 
  Satellite,
  Play,
  Phone,
  Calendar,
  CheckCircle
} from 'lucide-react';
import GlassCard from '@/components/ui/glass-card';
import { Button } from '@/components/ui/Button';

interface DashboardCard {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  benefits: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  color: string;
}

const DashboardCardsPage = () => {
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactData, setContactData] = useState({
    phone: '',
    agreeTerms: false,
    interestedInPurchase: false
  });

  const dashboardCards: DashboardCard[] = [
    {
      id: 'vision',
      title: 'Orbital Vision',
      icon: <Eye className="w-8 h-8" />,
      description: 'Sistema de monitoreo inteligente con IA para 450 cámaras HD. Detección automatizada de amenazas y reconocimiento facial biométrico.',
      benefits: [
        'Detección de objetos sospechosos en tiempo real',
        'Reconocimiento facial con 99.7% de precisión',
        'Integración con sistemas de emergencia',
        'Reportes automáticos de incidentes'
      ],
      metrics: [
        { label: 'Cámaras', value: '450+' },
        { label: 'Precisión IA', value: '99.7%' },
        { label: 'Tiempo respuesta', value: '<1s' }
      ],
      color: 'cyan'
    },
    {
      id: 'health',
      title: 'Health Sentinel',
      icon: <Heart className="w-8 h-8" />,
      description: 'Monitoreo biométrico avanzado para personal de seguridad. Detección temprana de fatiga, estrés y condiciones médicas críticas.',
      benefits: [
        'Monitoreo cardíaco continuo',
        'Detección de fatiga operatoria',
        'Alertas médicas automatizadas',
        'Historial de salud en tiempo real'
      ],
      metrics: [
        { label: 'Sensores', value: '15+' },
        { label: 'Precisión médica', value: '98.5%' },
        { label: 'Alertas enviadas', value: '24/7' }
      ],
      color: 'red'
    },
    {
      id: 'audit',
      title: 'Audit Documents',
      icon: <FileText className="w-8 h-8" />,
      description: 'Sistema de auditoría digital para documentos clasificados. Blockchain para cadena de custodia y firma electrónica biométrica.',
      benefits: [
        'Cadena de custodia inmutable',
        'Firma biométrica multifactor',
        'Auditorías automatizadas',
        'Cumplimiento normativo garantizado'
      ],
      metrics: [
        { label: 'Documentos/mes', value: '10K+' },
        { label: 'Integridad', value: '100%' },
        { label: 'Tiempo auditoría', value: '-85%' }
      ],
      color: 'purple'
    },
    {
      id: 'security',
      title: 'Security Activity',
      icon: <Shield className="w-8 h-8" />,
      description: 'Plataforma integral de análisis de amenazas cibernéticas. Inteligencia artificial predictiva y respuesta automatizada a incidentes.',
      benefits: [
        'Detección de amenazas avanzadas',
        'Respuesta automatizada en segundos',
        'Análisis forense en tiempo real',
        'Integración con firewalls empresariales'
      ],
      metrics: [
        { label: 'Amenazas/día', value: '50K+' },
        { label: 'Tiempo respuesta', value: '<30s' },
        { label: 'Precisión detección', value: '99.2%' }
      ],
      color: 'orange'
    },
    {
      id: 'sentinel',
      title: 'Orbital Sentinel',
      icon: <Satellite className="w-8 h-8" />,
      description: 'Inteligencia de datos avanzada con scraping ético y análisis predictivo. Extracción de información estratégica de fuentes públicas.',
      benefits: [
        'Inteligencia competitiva automatizada',
        'Análisis predictivo de tendencias',
        'Extracción de datos estructurados',
        'Reportes ejecutivos personalizados'
      ],
      metrics: [
        { label: 'Fuentes monitor', value: '500+' },
        { label: 'Datos procesados', value: '1TB/día' },
        { label: 'Precisión análisis', value: '97.8%' }
      ],
      color: 'green'
    }
  ];

  const handleWatchDemo = (dashboardId: string) => {
    setSelectedDemo(dashboardId);
    setShowContactForm(true);
  };

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactData.phone && contactData.agreeTerms) {
      console.log('Contacto capturado:', contactData);
      setShowContactForm(false);
      // Aquí iría la integración con WhatsApp API
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-4">
          Orbital Prime Command Center
        </h1>
        <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
          Plataforma integral de inteligencia y seguridad para fuerzas del orden. 
          Sistema de misión crítica con IA avanzada y análisis predictivo.
        </p>
      </motion.div>

      {/* Dashboard Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {dashboardCards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard 
              className={`border-l-4 border-${card.color}-500 hover:border-${card.color}-400 transition-all duration-300`}
              hoverEffect={true}
              borderGlow={true}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-lg bg-${card.color}-500/20`}>
                  {React.cloneElement(card.icon as React.ReactElement, {
                    className: `w-8 h-8 text-${card.color}-400`
                  })}
                </div>
                <h2 className="text-2xl font-bold text-white">{card.title}</h2>
              </div>

              <p className="text-zinc-300 mb-6 leading-relaxed">
                {card.description}
              </p>

              <div className="space-y-3 mb-6">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">
                  Beneficios Clave
                </h3>
                <ul className="space-y-2">
                  {card.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-zinc-300">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {card.metrics.map((metric, idx) => (
                  <div key={idx} className="text-center p-3 bg-zinc-800/50 rounded-lg">
                    <div className={`text-lg font-bold text-${card.color}-400`}>
                      {metric.value}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => handleWatchDemo(card.id)}
                className={`w-full bg-gradient-to-r from-${card.color}-600 to-${card.color}-700 hover:from-${card.color}-500 hover:to-${card.color}-600 text-white font-semibold py-3 transition-all duration-300 group`}
                size="lg"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Contact Modal */}
      {showContactForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setShowContactForm(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-zinc-900 border border-zinc-700 rounded-2xl p-8 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold text-white mb-2">
              Acceso al Demo {selectedDemo ? dashboardCards.find(c => c.id === selectedDemo)?.title : ''}
            </h3>
            <p className="text-zinc-400 mb-6">
              Ingrese su información para acceder al demostrativo exclusivo
            </p>

            <form onSubmit={handleSubmitContact} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  WhatsApp Business
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
                  <input
                    type="tel"
                    value={contactData.phone}
                    onChange={(e) => setContactData({...contactData, phone: e.target.value})}
                    placeholder="+57 300 123 4567"
                    className="w-full pl-10 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={contactData.agreeTerms}
                  onChange={(e) => setContactData({...contactData, agreeTerms: e.target.checked})}
                  className="mt-1 w-4 h-4 text-cyan-600 bg-zinc-800 border-zinc-700 rounded focus:ring-cyan-500"
                  required
                />
                <label htmlFor="agreeTerms" className="text-sm text-zinc-300">
                  <span className="font-semibold">CONFIDENCIAL:</span> Entiendo que esta información es exclusiva para fuerzas del orden y autoridades competentes. Autorizo el contacto para demostraciones y cotizaciones.
                </label>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="interestedInPurchase"
                  checked={contactData.interestedInPurchase}
                  onChange={(e) => setContactData({...contactData, interestedInPurchase: e.target.checked})}
                  className="mt-1 w-4 h-4 text-green-600 bg-zinc-800 border-zinc-700 rounded focus:ring-green-500"
                />
                <label htmlFor="interestedInPurchase" className="text-sm text-zinc-300">
                  Deseo ser contactado para discutir oportunidades de adquisición del sistema
                </label>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-semibold py-3 mt-4"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Acceder al Demo Exclusivo
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default DashboardCardsPage;