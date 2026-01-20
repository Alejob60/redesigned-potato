'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, MicOff, Bot, User, AlertTriangle, Shield, Zap } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  action?: string;
  confidence?: number;
}

interface TacticalAIProps {
  onCameraCommand: (command: string, target: string) => void;
  onAlertTrigger: (alert: string) => void;
  onResourceRequest: (resource: string) => void;
}

const TacticalAIAssistant: React.FC<TacticalAIProps> = ({ 
  onCameraCommand, 
  onAlertTrigger,
  onResourceRequest 
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      role: 'system',
      content: '📡 ORBITAL_AI_ACTIVATE: Sistema táctico listo. ¿En qué puedo ayudarte hoy?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'es-ES';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addMessage = (role: Message['role'], content: string, action?: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      role,
      content,
      timestamp: new Date(),
      action,
      confidence: role === 'ai' ? Math.random() * 0.3 + 0.7 : undefined // 70-100% confidence
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const processCommand = async (command: string) => {
    setIsTyping(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    const lowerCommand = command.toLowerCase();
    
    // Camera control commands
    if (lowerCommand.includes('cámara') || lowerCommand.includes('camera')) {
      const cameraMatch = lowerCommand.match(/(?:cámara|camera)\s+(\d+|[a-z]+)/i);
      if (cameraMatch) {
        const cameraId = cameraMatch[1];
        let action = 'view';
        
        if (lowerCommand.includes('zoom') || lowerCommand.includes('acercar')) {
          action = 'zoom_in';
        } else if (lowerCommand.includes('alejar')) {
          action = 'zoom_out';
        } else if (lowerCommand.includes('pan') || lowerCommand.includes('mover')) {
          action = 'pan';
        } else if (lowerCommand.includes('grabar') || lowerCommand.includes('record')) {
          action = 'record';
        }
        
        onCameraCommand(action, cameraId);
        addMessage('ai', `📡 ORDEN_RECIBIDA: Controlando cámara ${cameraId}. Acción: ${action.toUpperCase()}`, action);
      }
    }
    
    // Alert commands
    else if (lowerCommand.includes('alerta') || lowerCommand.includes('emergencia')) {
      const alertTypes = ['intrusión', 'movimiento', 'persona', 'vehículo'];
      const detectedAlert = alertTypes.find(type => lowerCommand.includes(type)) || 'general';
      onAlertTrigger(detectedAlert);
      addMessage('ai', `🚨 ALERTA_ACTIVADA: ${detectedAlert.toUpperCase()}. Protocolo de seguridad iniciado.`, 'alert');
    }
    
    // Resource requests
    else if (lowerCommand.includes('recurso') || lowerCommand.includes('necesito')) {
      const resources = ['patrulla', 'ambulancia', 'bomberos', 'refuerzos'];
      const requestedResource = resources.find(res => lowerCommand.includes(res)) || 'apoyo';
      onResourceRequest(requestedResource);
      addMessage('ai', `📦 RECURSO_SOLICITADO: ${requestedResource.toUpperCase()}. Despacho en curso.`, 'resource');
    }
    
    // System status
    else if (lowerCommand.includes('estado') || lowerCommand.includes('status')) {
      addMessage('ai', `📊 ESTADO_DEL_SISTEMA:
📡 Cámaras online: 4/5
🔒 Conexiones VPN: 3/3 activas
🛡️ Ledger seguro: ✓
⚡ CPU uso: 23%
💾 Memoria: 45%
⏱️ Uptime: 14 días`, 'status');
    }
    
    // Help command
    else if (lowerCommand.includes('ayuda') || lowerCommand.includes('help')) {
      addMessage('ai', `📘 COMANDOS_DISPONIBLES:
🎥 Control de cámaras: "ver cámara 1", "zoom cámara 2"
🚨 Alertas: "alerta intrusión", "emergencia movimiento"
📦 Recursos: "necesito patrulla", "solicitar refuerzos"
📊 Sistema: "estado del sistema", "qué cámaras están activas"
🎙️ Voz: Usa el botón de micrófono para comandos de voz`, 'help');
    }
    
    // Default response
    else {
      addMessage('ai', `🧠 PROCESANDO: "${command}"
No entendí completamente tu solicitud. ¿Podrías reformularla o usar uno de mis comandos disponibles?`, 'unknown');
    }
    
    setIsTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addMessage('user', inputValue);
      processCommand(inputValue);
      setInputValue('');
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const quickCommands = [
    { label: 'Ver Cámara 1', command: 'ver cámara 1' },
    { label: 'Zoom Cámara 2', command: 'zoom cámara 2' },
    { label: 'Alerta Intrusión', command: 'alerta intrusión' },
    { label: 'Estado Sistema', command: 'estado del sistema' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full h-full bg-slate-900/95 backdrop-blur-xl border-l border-cyan-500/30 flex flex-col"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-cyan-400 font-mono text-sm font-bold">ORBITAL_AI</h2>
              <p className="text-xs text-slate-400">Asistente Táctico</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isListening ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
            <span className="text-xs text-slate-400">ONLINE</span>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.role === 'user' 
                  ? 'bg-cyan-600 text-white' 
                  : message.role === 'ai'
                    ? 'bg-slate-800 text-slate-100 border border-slate-700'
                    : 'bg-purple-600/20 text-purple-300 border border-purple-500/30'
              }`}>
                <div className="flex items-start space-x-2">
                  {message.role !== 'user' && (
                    <div className="mt-1">
                      {message.role === 'ai' ? (
                        <Bot className="w-4 h-4 text-cyan-400" />
                      ) : (
                        <Shield className="w-4 h-4 text-purple-400" />
                      )}
                    </div>
                  )}
                  <div>
                    <div className="text-sm">{message.content}</div>
                    {message.action && (
                      <div className="mt-1 flex items-center space-x-1 text-xs text-slate-400">
                        <Zap className="w-3 h-3" />
                        <span>Acción: {message.action.toUpperCase()}</span>
                      </div>
                    )}
                    {message.confidence && (
                      <div className="mt-1 text-xs text-emerald-400">
                        Confianza: {(message.confidence * 100).toFixed(0)}%
                      </div>
                    )}
                  </div>
                  {message.role === 'user' && (
                    <div className="mt-1">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <div className="text-xs text-slate-400 mt-1 text-right">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-lg">
              <div className="flex items-center space-x-2">
                <Bot className="w-4 h-4 text-cyan-400" />
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <span className="text-sm text-slate-300">Procesando...</span>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Commands */}
      <div className="px-4 py-2 border-t border-slate-700/50">
        <div className="flex flex-wrap gap-2">
          {quickCommands.map((cmd, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setInputValue(cmd.command);
                processCommand(cmd.command);
              }}
              className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 rounded border border-slate-600"
            >
              {cmd.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-700/50">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribe tu comando táctico..."
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            {inputValue && (
              <div className="absolute right-2 top-2">
                <span className="text-xs text-slate-500">
                  {inputValue.length}/200
                </span>
              </div>
            )}
          </div>
          
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleVoiceInput}
            className={`p-2 rounded-lg ${
              isListening 
                ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </motion.button>
          
          <motion.button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 text-white rounded-lg"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </form>
        
        <div className="mt-2 text-center text-xs text-slate-500">
          🎙️ Comandos de voz disponibles | 🤖 IA táctica activa 24/7
        </div>
      </div>
    </motion.div>
  );
};

export default TacticalAIAssistant;