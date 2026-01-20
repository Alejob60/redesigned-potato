// Servicio de Mensajería Pub/Sub Nativo - Reemplazo de Google Cloud Pub/Sub
// src/services/pubsub-service.ts

'use strict';

import { EventEmitter } from 'events';
import crypto from 'crypto';

interface Message {
  id: string;
  data: any;
  attributes: Record<string, string>;
  publishTime: string;
  ackId?: string;
}

interface Topic {
  name: string;
  messages: Message[];
  subscriptions: Set<string>;
}

interface Subscription {
  name: string;
  topic: string;
  ackDeadlineSeconds: number;
  messages: Message[];
}

class PubSubService extends EventEmitter {
  private topics: Map<string, Topic> = new Map();
  private subscriptions: Map<string, Subscription> = new Map();
  private messageCounter: number = 0;
  private isRunning: boolean = false;

  constructor() {
    super();
    this.initializeDefaultTopics();
  }

  private initializeDefaultTopics(): void {
    // Crear topics por defecto del sistema
    const defaultTopics = [
      'video-analysis-topic',
      'frame-extraction-topic', 
      'analytics-results-topic',
      'system-events-topic'
    ];

    defaultTopics.forEach(topicName => {
      this.createTopic(topicName);
    });

    console.log('📬 Topics Pub/Sub inicializados:', Array.from(this.topics.keys()));
  }

  /**
   * Crear un nuevo topic
   */
  public createTopic(topicName: string): { name: string } {
    if (this.topics.has(topicName)) {
      throw new Error(`Topic ${topicName} ya existe`);
    }

    const topic: Topic = {
      name: topicName,
      messages: [],
      subscriptions: new Set()
    };

    this.topics.set(topicName, topic);
    
    this.emit('topic_created', { topic: topicName });
    console.log(`✅ Topic creado: ${topicName}`);
    
    return { name: `projects/demo-project/topics/${topicName}` };
  }

  /**
   * Publicar mensaje en un topic
   */
  public async publish(topicName: string, data: Buffer, attributes: Record<string, string> = {}): Promise<string> {
    const topic = this.topics.get(topicName);
    if (!topic) {
      throw new Error(`Topic ${topicName} no encontrado`);
    }

    const messageId = `msg_${++this.messageCounter}_${Date.now()}`;
    const message: Message = {
      id: messageId,
      data: JSON.parse(data.toString()),
      attributes: {
        ...attributes,
        timestamp: new Date().toISOString(),
        messageId: messageId
      },
      publishTime: new Date().toISOString()
    };

    topic.messages.push(message);
    
    // Distribuir a todas las subscripciones
    topic.subscriptions.forEach(subName => {
      const subscription = this.subscriptions.get(subName);
      if (subscription) {
        subscription.messages.push({ ...message });
        this.emit('message_received', { 
          subscription: subName, 
          message: message 
        });
      }
    });

    this.emit('message_published', { 
      topic: topicName, 
      messageId: messageId,
      message: message
    });

    console.log(`📤 Mensaje publicado en ${topicName}: ${messageId}`);
    return messageId;
  }

  /**
   * Crear subscripción a un topic
   */
  public createSubscription(subscriptionName: string, topicName: string, options: any = {}): { name: string } {
    const topic = this.topics.get(topicName);
    if (!topic) {
      throw new Error(`Topic ${topicName} no encontrado`);
    }

    if (this.subscriptions.has(subscriptionName)) {
      throw new Error(`Subscripción ${subscriptionName} ya existe`);
    }

    const subscription: Subscription = {
      name: subscriptionName,
      topic: topicName,
      ackDeadlineSeconds: options.ackDeadlineSeconds || 10,
      messages: []
    };

    this.subscriptions.set(subscriptionName, subscription);
    topic.subscriptions.add(subscriptionName);
    
    this.emit('subscription_created', { 
      subscription: subscriptionName, 
      topic: topicName 
    });
    
    console.log(`✅ Subscripción creada: ${subscriptionName} -> ${topicName}`);
    
    return { name: `projects/demo-project/subscriptions/${subscriptionName}` };
  }

  /**
   * Pull de mensajes de una subscripción
   */
  public async pull(subscriptionName: string, maxMessages: number = 10): Promise<{ receivedMessages: Array<{ 
    ackId: string; 
    message: Message 
  }> }> {
    const subscription = this.subscriptions.get(subscriptionName);
    if (!subscription) {
      throw new Error(`Subscripción ${subscriptionName} no encontrada`);
    }

    const messagesToReturn = subscription.messages.splice(0, maxMessages);
    const receivedMessages = messagesToReturn.map(message => ({
      ackId: this.generateAckId(message.id),
      message: {
        ...message,
        ackId: this.generateAckId(message.id)
      }
    }));

    this.emit('messages_pulled', { 
      subscription: subscriptionName, 
      count: receivedMessages.length 
    });

    return { receivedMessages };
  }

  /**
   * Acknowledge de mensajes
   */
  public async acknowledge(subscriptionName: string, ackIds: string[]): Promise<void> {
    // En implementación real, removería mensajes de la subscripción
    // Aquí solo registramos el acknowledge
    this.emit('messages_acknowledged', { 
      subscription: subscriptionName, 
      ackIds: ackIds 
    });
    
    console.log(`✅ ${ackIds.length} mensajes acknowledged en ${subscriptionName}`);
  }

  /**
   * Generar ACK ID único
   */
  private generateAckId(messageId: string): string {
    return crypto
      .createHash('sha256')
      .update(`${messageId}-${Date.now()}`)
      .digest('hex');
  }

  /**
   * Obtener estadísticas del sistema
   */
  public getStats(): {
    topics: number;
    subscriptions: number;
    totalMessages: number;
    messagesPerTopic: Record<string, number>;
  } {
    const messagesPerTopic: Record<string, number> = {};
    
    this.topics.forEach((topic, name) => {
      messagesPerTopic[name] = topic.messages.length;
    });

    const totalMessages = Object.values(messagesPerTopic).reduce((sum, count) => sum + count, 0);

    return {
      topics: this.topics.size,
      subscriptions: this.subscriptions.size,
      totalMessages,
      messagesPerTopic
    };
  }

  /**
   * Limpiar mensajes antiguos
   */
  public cleanupOldMessages(maxAgeMinutes: number = 60): number {
    const cutoffTime = Date.now() - (maxAgeMinutes * 60 * 1000);
    let cleanedCount = 0;

    this.topics.forEach(topic => {
      const initialLength = topic.messages.length;
      topic.messages = topic.messages.filter(msg => {
        const msgTime = new Date(msg.publishTime).getTime();
        return msgTime > cutoffTime;
      });
      cleanedCount += initialLength - topic.messages.length;
    });

    this.subscriptions.forEach(subscription => {
      const initialLength = subscription.messages.length;
      subscription.messages = subscription.messages.filter(msg => {
        const msgTime = new Date(msg.publishTime).getTime();
        return msgTime > cutoffTime;
      });
      cleanedCount += initialLength - subscription.messages.length;
    });

    if (cleanedCount > 0) {
      console.log(`🧹 ${cleanedCount} mensajes antiguos eliminados`);
    }

    return cleanedCount;
  }

  /**
   * Iniciar servicio
   */
  public start(): void {
    if (this.isRunning) return;
    
    this.isRunning = true;
    
    // Limpiar mensajes antiguos cada 10 minutos
    setInterval(() => {
      this.cleanupOldMessages(60);
    }, 10 * 60 * 1000);

    this.emit('service_started');
    console.log('🚀 Servicio Pub/Sub nativo iniciado');
  }

  /**
   * Detener servicio
   */
  public stop(): void {
    this.isRunning = false;
    this.emit('service_stopped');
    console.log('🛑 Servicio Pub/Sub nativo detenido');
  }

  /**
   * Obtener lista de topics
   */
  public listTopics(): string[] {
    return Array.from(this.topics.keys());
  }

  /**
   * Obtener subscripciones de un topic
   */
  public getTopicSubscriptions(topicName: string): string[] {
    const topic = this.topics.get(topicName);
    return topic ? Array.from(topic.subscriptions) : [];
  }
}

// Singleton para el servicio
let pubSubInstance: PubSubService | null = null;

export function getPubSubService(): PubSubService {
  if (!pubSubInstance) {
    pubSubInstance = new PubSubService();
    pubSubInstance.start();
  }
  return pubSubInstance;
}

// Para uso directo/testing
if (require.main === module) {
  const pubsub = getPubSubService();
  
  // Demo de uso
  pubsub.on('message_published', (data) => {
    console.log('📧 Nuevo mensaje:', data.messageId);
  });

  pubsub.on('messages_pulled', (data) => {
    console.log('📥 Mensajes recibidos:', data.count);
  });

  // Publicar mensaje de prueba
  setTimeout(async () => {
    const messageId = await pubsub.publish('video-analysis-topic', 
      Buffer.from(JSON.stringify({
        frameId: 'frame_123',
        timestamp: Date.now(),
        cameraId: 'cam_001'
      })),
      { source: 'camera_processor' }
    );
    
    console.log('Mensaje publicado:', messageId);
    
    // Ver estadísticas
    console.log('Estadísticas:', pubsub.getStats());
  }, 1000);
}

export default PubSubService;