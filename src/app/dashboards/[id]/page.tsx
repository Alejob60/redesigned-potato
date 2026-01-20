'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Calendar,
  ArrowLeft,
  Eye,
  Heart,
  FileText,
  Shield,
  Satellite
} from 'lucide-react';
import GlassCard from '@/components/ui/glass-card';
import { Button } from '@/components/ui/Button';

const DashboardDemoPage = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(180); // 3 minutos de demo

  const dashboardInfo = {
    vision: {
      title: 'Orbital Vision Demo',
      icon: <Eye className="w-8 h-8" />,
      color: 'cyan',
      description: 'Sistema de monitoreo inteligente con IA para 450 cámaras HD',
      videoUrl: '/videos/vision-demo.mp4',
      features: [
        'Detección de amenazas en tiempo real',
        'Reconocimiento facial biométrico',
        'Alertas automatizadas',
        'Integración con emergencias'
      ]
    },
    health: {
      title: 'Health Sentinel Demo',
      icon: <Heart className="w-8 h-8" />,
      color: 'red',
      description: 'Monitoreo biométrico avanzado para personal de seguridad',
      videoUrl: '/videos/health-demo.mp4',
      features: [
        'Monitoreo cardíaco continuo',
        'Detección de fatiga operatoria',
        'Alertas médicas automatizadas',
        'Historial de salud en tiempo real'
      ]
    },
    audit: {
      title: 'Audit Documents Demo',
      icon: <FileText className="w-8 h-8" />,
      color: 'purple',
      description: 'Sistema de auditoría digital con blockchain',
      videoUrl: '/videos/audit-demo.mp4',
      features: [
        'Cadena de custodia inmutable',
        'Firma biométrica multifactor',
        'Auditorías automatizadas',
        'Cumplimiento normativo'
      ]
    },
    security: {
      title: 'Security Activity Demo',
      icon: <Shield className="w-8 h-8" />,
      color: 'orange',
      description: 'Plataforma de análisis de amenazas cibernéticas',
      videoUrl: '/videos/security-demo.mp4',
      features: [
        'Detección de amenazas avanzadas',
        'Respuesta automatizada',
        'Análisis forense en tiempo real',
        'Integración con firewalls'
      ]
    },
    sentinel: {
      title: 'Orbital Sentinel Demo',
      icon: <Satellite className="w-8 h-8" />,
      color: 'green',
      description: 'Inteligencia de datos avanzada con scraping ético',
      videoUrl: '/videos/sentinel-demo.mp4',
      features: [
        'Inteligencia competitiva',
        'Análisis predictivo',
        'Extracción de datos estructurados',
        'Reportes ejecutivos personalizados'
      ]
    }
  };

  const currentDashboard = dashboardInfo[params.id as keyof typeof dashboardInfo];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentTime < duration) {
      interval = setInterval(() => {
        setCurrentTime(prev => Math.min(prev + 1, duration));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, duration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = (currentTime / duration) * 100;

  if (!currentDashboard) {
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">Dashboard no encontrado</h1>
          <Button onClick={() => router.push('/dashboards')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a Dashboards
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-950 to-black">
      {/* Header */}
      <div className="p-6 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button 
            onClick={() => router.push('/dashboards')}
            variant="ghost"
            className="text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver a Dashboards
          </Button>
          
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-lg bg-${currentDashboard.color}-500/20`}>
              {React.cloneElement(currentDashboard.icon as React.ReactElement, {
                className: `w-8 h-8 text-${currentDashboard.color}-400`
              })}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{currentDashboard.title}</h1>
              <p className="text-zinc-400">{currentDashboard.description}</p>
            </div>
          </div>

          <Button
            onClick={() => router.push('/schedule')}
            className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Agendar Cita
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player Section */}
          <div className="lg:col-span-2">
            <GlassCard className="overflow-hidden">
              {/* Video Container */}
              <div className="relative bg-black aspect-video rounded-lg overflow-hidden mb-6">
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
                  <div className="text-center">
                    <div className={`p-6 rounded-full bg-${currentDashboard.color}-500/20 mb-4`}>
                      {React.cloneElement(currentDashboard.icon as React.ReactElement, {
                        className: `w-16 h-16 text-${currentDashboard.color}-400`
                      })}
                    </div>
                    <p className="text-zinc-400 mb-4">Demostración del sistema</p>
                    {!isPlaying && (
                      <Button
                        onClick={() => setIsPlaying(true)}
                        className={`bg-gradient-to-r from-${currentDashboard.color}-600 to-${currentDashboard.color}-700 hover:from-${currentDashboard.color}-500 hover:to-${currentDashboard.color}-600`}
                      >
                        <Play className="w-6 h-6 mr-2" />
                        Iniciar Demo
                      </Button>
                    )}
                  </div>
                </div>

                {/* Video Controls */}
                {isPlaying && (
                  <>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <div className="flex items-center gap-4">
                        <Button
                          onClick={() => setIsPlaying(!isPlaying)}
                          size="icon"
                          className="bg-white/20 hover:bg-white/30"
                        >
                          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                        </Button>
                        
                        <div className="flex-1">
                          <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-${currentDashboard.color}-500 transition-all duration-300`}
                              style={{ width: `${progressPercentage}%` }}
                            />
                          </div>
                        </div>
                        
                        <span className="text-white text-sm font-mono">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                        
                        <Button
                          onClick={() => {
                            setCurrentTime(0);
                            setIsPlaying(false);
                          }}
                          size="icon"
                          variant="ghost"
                          className="text-white hover:text-zinc-300"
                        >
                          <RotateCcw className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Features List */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Características Principales</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentDashboard.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                      <div className={`w-2 h-2 rounded-full bg-${currentDashboard.color}-500`}></div>
                      <span className="text-zinc-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Metrics Card */}
            <GlassCard>
              <h3 className="text-lg font-semibold text-white mb-4">Métricas del Sistema</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-zinc-800/50 rounded-lg">
                  <span className="text-zinc-300">Precisión IA</span>
                  <span className="text-xl font-bold text-green-400">99.7%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-zinc-800/50 rounded-lg">
                  <span className="text-zinc-300">Tiempo respuesta</span>
                  <span className="text-xl font-bold text-cyan-400">&lt;1s</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-zinc-800/50 rounded-lg">
                  <span className="text-zinc-300">Disponibilidad</span>
                  <span className="text-xl font-bold text-purple-400">99.9%</span>
                </div>
              </div>
            </GlassCard>

            {/* Schedule CTA */}
            <GlassCard className="text-center">
              <div className={`p-4 rounded-full bg-${currentDashboard.color}-500/20 mb-4 inline-block`}>
                <Calendar className={`w-12 h-12 text-${currentDashboard.color}-400`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">¿Listo para implementar?</h3>
              <p className="text-zinc-400 mb-6">
                Agende una reunión con nuestro equipo para discutir su solución personalizada
              </p>
              <Button
                onClick={() => router.push('/schedule')}
                className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 py-3"
              >
                Agendar Consulta Gratuita
              </Button>
            </GlassCard>

            {/* Technical Specs */}
            <GlassCard>
              <h3 className="text-lg font-semibold text-white mb-4">Especificaciones Técnicas</h3>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  Arquitectura cloud-native
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  Escalabilidad horizontal
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  API RESTful + GraphQL
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  Integración con sistemas existentes
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  Soporte 24/7 especializado
                </li>
              </ul>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardDemoPage;