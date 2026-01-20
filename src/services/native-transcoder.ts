// Transcodificador RTSP Nativo - Sin dependencias externas
// src/services/native-transcoder.ts

import { spawn } from 'child_process';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import fs from 'fs';
import path from 'path';
import { getPubSubService } from './pubsub-service';
import { getChainOfCustody } from './chain-of-custody';
import { FrameExtractorFactory } from './frame-extractor';

interface CameraConfig {
  id: string;
  name: string;
  rtspUrl: string;
  location: string;
  tenantId: string;
}

interface StreamSession {
  id: string;
  cameraId: string;
  process: any;
  clients: Set<any>;
  isActive: boolean;
  extractor?: any;
  custodyRecord?: any;
}

class NativeTranscoder {
  private cameras: Map<string, CameraConfig> = new Map();
  private sessions: Map<string, StreamSession> = new Map();
  private wss: WebSocketServer | null = null;
  private httpServer: any = null;

  private pubsub: any;
  private custody: any;
  private frameExtractors: Map<string, any> = new Map();

  constructor() {
    this.pubsub = getPubSubService();
    this.custody = getChainOfCustody();
    this.initializeCameras();
    this.setupServers();
  }

  private async initializeCameras(): Promise<void> {
    // Configuración nativa de cámaras (sin YAML externo)
    const cameraConfigs: CameraConfig[] = [
      {
        id: 'camara_entrada',
        name: 'Cámara Entrada Principal',
        rtspUrl: 'rtsp://admin:Clave123@192.168.1.64:554/Streaming/Channels/101',
        location: 'Entrada Edificio A',
        tenantId: 'cliente-demo'
      },
      {
        id: 'camara_pasillo',
        name: 'Cámara Pasillo Piso 1',
        rtspUrl: 'rtsp://admin:Clave123@192.168.1.65:554/Streaming/Channels/101',
        location: 'Pasillo Principal Piso 1',
        tenantId: 'cliente-demo'
      },
      {
        id: 'camara_parking',
        name: 'Cámara Parking Subterráneo',
        rtspUrl: 'rtsp://admin:Clave123@192.168.1.66:554/Streaming/Channels/101',
        location: 'Parking Subterráneo Nivel -1',
        tenantId: 'cliente-demo'
      }
    ];

    for (const camera of cameraConfigs) {
      this.cameras.set(camera.id, camera);
      console.log(`🎯 Cámara registrada: ${camera.name} (${camera.id})`);
      
      // Crear extractor de frames para cada cámara
      try {
        const extractor = await FrameExtractorFactory.createExtractor({
          cameraId: camera.id,
          inputStream: camera.rtspUrl,
          extractionInterval: 1000, // 1 segundo
          quality: 80,
          maxWidth: 1280,
          maxHeight: 720,
          enableMotionDetection: true
        });
        
        this.frameExtractors.set(camera.id, extractor);
        console.log(`📷 Extractor de frames iniciado para: ${camera.id}`);
      } catch (error) {
        console.error(`❌ Error iniciando extractor para ${camera.id}:`, error);
      }
    }
  }

  private async setupServers(): Promise<void> {
    // Servidor HTTP para HLS
    this.httpServer = createServer((req, res) => {
      this.handleHttpRequest(req, res);
    });

    // WebSocket Server para WebRTC signaling
    this.wss = new WebSocketServer({ server: this.httpServer });

    this.wss.on('connection', (ws) => {
      this.handleWebSocketConnection(ws);
    });

    this.httpServer.listen(8888, () => {
      console.log('📡 SERVIDOR NATIVO INICIADO - Puerto 8888');
      console.log('📺 HLS: http://localhost:8888/hls/');
      console.log('🌐 WebSocket: ws://localhost:8888');
    });
  }

  private handleHttpRequest(req: any, res: any): void {
    const url = req.url || '';

    // Servir archivos HLS
    if (url.startsWith('/hls/')) {
      const filename = url.replace('/hls/', '');
      const filepath = path.join(process.cwd(), 'www', 'hls', filename);
      
      if (fs.existsSync(filepath)) {
        const stat = fs.statSync(filepath);
        res.writeHead(200, {
          'Content-Type': this.getMimeType(filename),
          'Content-Length': stat.size,
          'Access-Control-Allow-Origin': '*'
        });
        fs.createReadStream(filepath).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Archivo no encontrado');
      }
      return;
    }

    // Página de demostración
    if (url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Orbital Prime - Transcodificador Nativo</title>
          <style>
            body { 
              background: #0f172a; 
              color: #fff; 
              font-family: monospace;
              padding: 20px;
            }
            .camera-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
              gap: 20px;
              margin-top: 20px;
            }
            .camera-card {
              background: #1e293b;
              border: 1px solid #334155;
              border-radius: 8px;
              padding: 15px;
            }
            .status-indicator {
              display: inline-block;
              width: 10px;
              height: 10px;
              border-radius: 50%;
              margin-right: 8px;
            }
            .online { background: #10b981; }
            .offline { background: #ef4444; }
          </style>
        </head>
        <body>
          <h1>📡 TRANSCODIFICADOR ORBITAL PRIME</h1>
          <p>Sistema nativo sin dependencias externas</p>
          
          <div class="camera-grid">
            ${Array.from(this.cameras.values()).map(camera => `
              <div class="camera-card">
                <h3>${camera.name}</h3>
                <p><span class="status-indicator online"></span> Online</p>
                <p>Ubicación: ${camera.location}</p>
                <p>Tenant: ${camera.tenantId}</p>
                <button onclick="window.open('/hls/${camera.id}.m3u8', '_blank')">
                  📺 Ver Stream HLS
                </button>
              </div>
            `).join('')}
          </div>
        </body>
        </html>
      `);
      return;
    }

    res.writeHead(404);
    res.end('Ruta no encontrada');
  }

  private handleWebSocketConnection(ws: any): void {
    console.log('🔌 Nueva conexión WebSocket');

    ws.on('message', (message: string) => {
      try {
        const data = JSON.parse(message.toString());
        this.handleWebSocketMessage(ws, data);
      } catch (error) {
        console.error('Error procesando mensaje WebSocket:', error);
      }
    });

    ws.on('close', () => {
      console.log('🔌 Conexión WebSocket cerrada');
    });
  }

  private handleWebSocketMessage(ws: any, data: any): void {
    switch (data.type) {
      case 'start_stream':
        this.startStreamSession(data.cameraId, ws);
        break;
      case 'stop_stream':
        this.stopStreamSession(data.sessionId);
        break;
      case 'ping':
        ws.send(JSON.stringify({ type: 'pong', timestamp: Date.now() }));
        break;
    }
  }

  public async startStreamSession(cameraId: string, clientWs: any): Promise<string> {
    const camera = this.cameras.get(cameraId);
    if (!camera) {
      clientWs.send(JSON.stringify({ 
        type: 'error', 
        message: 'Cámara no encontrada' 
      }));
      return '';
    }

    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Crear proceso FFmpeg nativo
    const ffmpegProcess = spawn('ffmpeg', [
      '-i', camera.rtspUrl,
      '-c:v', 'libx264',
      '-preset', 'ultrafast',
      '-tune', 'zerolatency',
      '-profile:v', 'baseline',
      '-level', '3.0',
      '-b:v', '1000k',
      '-maxrate', '1000k',
      '-bufsize', '2000k',
      '-g', '60',
      '-keyint_min', '60',
      '-sc_threshold', '0',
      '-c:a', 'aac',
      '-b:a', '128k',
      '-f', 'hls',
      '-hls_time', '2',
      '-hls_list_size', '10',
      '-hls_flags', 'delete_segments',
      `-hls_segment_filename`, `www/hls/${cameraId}_%03d.ts`,
      `www/hls/${cameraId}.m3u8`
    ], {
      stdio: ['ignore', 'pipe', 'pipe']
    });

    // Crear registro de cadena de custodia
    const custodyRecord = await this.custody.addRecord(
      {
        sessionId,
        cameraId,
        startTime: Date.now(),
        streamUrl: camera.rtspUrl
      },
      'transcoder',
      'system',
      { type: 'stream_session', tenantId: camera.tenantId }
    );

    const session: StreamSession = {
      id: sessionId,
      cameraId,
      process: ffmpegProcess,
      clients: new Set([clientWs]),
      isActive: true,
      custodyRecord
    };

    this.sessions.set(sessionId, session);

    // Manejar salida del proceso
    ffmpegProcess.stdout.on('data', (data) => {
      console.log(`FFmpeg stdout (${cameraId}):`, data.toString());
    });

    ffmpegProcess.stderr.on('data', (data) => {
      console.log(`FFmpeg stderr (${cameraId}):`, data.toString());
    });

    ffmpegProcess.on('close', (code) => {
      console.log(`FFmpeg proceso terminado (${cameraId}):`, code);
      this.cleanupSession(sessionId);
    });

    // Notificar al cliente
    clientWs.send(JSON.stringify({
      type: 'stream_started',
      sessionId,
      cameraId,
      hlsUrl: `/hls/${cameraId}.m3u8`,
      webrtcUrl: `ws://localhost:8888/webrtc/${sessionId}`
    }));

    console.log(`🎬 Sesión iniciada: ${sessionId} para cámara ${cameraId}`);
    return sessionId;
  }

  public stopStreamSession(sessionId: string): void {
    const session = this.sessions.get(sessionId);
    if (session && session.process) {
      session.process.kill('SIGTERM');
      console.log(`⏹️ Sesión detenida: ${sessionId}`);
    }
  }

  private async cleanupSession(sessionId: string): Promise<void> {
    const session = this.sessions.get(sessionId);
    if (session) {
      // Agregar registro de finalización a la cadena de custodia
      if (session.custodyRecord) {
        await this.custody.addRecord(
          {
            sessionId,
            endTime: Date.now(),
            status: 'completed'
          },
          'transcoder',
          'system',
          { type: 'stream_session_end', previousRecord: session.custodyRecord.id }
        );
      }

      session.clients.forEach(client => {
        if (client.readyState === client.OPEN) {
          client.send(JSON.stringify({
            type: 'stream_ended',
            sessionId
          }));
        }
      });
      this.sessions.delete(sessionId);
    }
  }

  private getMimeType(filename: string): string {
    const ext = path.extname(filename).toLowerCase();
    const mimeTypes: Record<string, string> = {
      '.m3u8': 'application/vnd.apple.mpegurl',
      '.ts': 'video/mp2t',
      '.mp4': 'video/mp4',
      '.webm': 'video/webm'
    };
    return mimeTypes[ext] || 'application/octet-stream';
  }

  public getCameraStatus(cameraId: string): { online: boolean; sessions: number } {
    const camera = this.cameras.get(cameraId);
    if (!camera) return { online: false, sessions: 0 };

    const activeSessions = Array.from(this.sessions.values())
      .filter(session => session.cameraId === cameraId && session.isActive)
      .length;

    return {
      online: true,
      sessions: activeSessions
    };
  }

  public shutdown(): void {
    console.log('🛑 Apagando transcodificador nativo...');
    
    // Detener todas las sesiones
    this.sessions.forEach((session, sessionId) => {
      this.stopStreamSession(sessionId);
    });

    // Cerrar servidores
    if (this.wss) {
      this.wss.close();
    }
    
    if (this.httpServer) {
      this.httpServer.close();
    }

    console.log('✅ Transcodificador apagado');
  }
}

// Singleton para el transcodificador
let transcoderInstance: NativeTranscoder | null = null;

export function getNativeTranscoder(): NativeTranscoder {
  if (!transcoderInstance) {
    transcoderInstance = new NativeTranscoder();
  }
  return transcoderInstance;
}

// Para uso directo
if (require.main === module) {
  const transcoder = getNativeTranscoder();
  
  // Manejar cierre limpio
  process.on('SIGINT', () => {
    console.log('\n🛑 Recibida señal SIGINT');
    transcoder.shutdown();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\n🛑 Recibida señal SIGTERM');
    transcoder.shutdown();
    process.exit(0);
  });
}

export default NativeTranscoder;