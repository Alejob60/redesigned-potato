// Sistema de Hash para Cadena de Custodia - Chain of Custody
// src/services/chain-of-custody.ts

import crypto from 'crypto';
import { EventEmitter } from 'events';

interface CustodyRecord {
  id: string;
  hash: string;
  previousHash: string;
  timestamp: number;
  data: any;
  source: string;
  operatorId: string;
  metadata: Record<string, any>;
  signature: string;
  verified: boolean;
}

interface ChainOfCustodyOptions {
  algorithm?: string;
  salt?: string;
  signingKey?: string;
  verificationKey?: string;
}

class ChainOfCustody extends EventEmitter {
  private records: Map<string, CustodyRecord> = new Map();
  private currentHash: string = '';
  private algorithm: string;
  private salt: string;
  private signingKey: string;
  private verificationKey: string;
  private isInitialized: boolean = false;

  constructor(options: ChainOfCustodyOptions = {}) {
    super();
    this.algorithm = options.algorithm || 'sha256';
    this.salt = options.salt || this.generateSalt();
    this.signingKey = options.signingKey || this.generateSigningKey();
    this.verificationKey = options.verificationKey || this.signingKey;
  }

  /**
   * Inicializar la cadena de custodia
   */
  public async initialize(): Promise<void> {
    if (this.isInitialized) {
      throw new Error('Cadena de custodia ya inicializada');
    }

    // Crear registro inicial (genesis record)
    const genesisRecord: CustodyRecord = {
      id: 'genesis',
      hash: '0000000000000000000000000000000000000000000000000000000000000000',
      previousHash: '0000000000000000000000000000000000000000000000000000000000000000',
      timestamp: Date.now(),
      data: { type: 'genesis', message: 'Inicio de cadena de custodia' },
      source: 'system',
      operatorId: 'system',
      metadata: { chainId: 'orbital-prime-custody-chain' },
      signature: this.signData('genesis'),
      verified: true
    };

    this.records.set('genesis', genesisRecord);
    this.currentHash = genesisRecord.hash;
    this.isInitialized = true;

    this.emit('initialized', { timestamp: Date.now() });
    console.log('🔐 Cadena de custodia inicializada');
  }

  /**
   * Agregar nuevo registro a la cadena
   */
  public async addRecord(
    data: any,
    source: string,
    operatorId: string,
    metadata: Record<string, any> = {}
  ): Promise<CustodyRecord> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const recordId = this.generateRecordId();
    const previousHash = this.currentHash;
    const timestamp = Date.now();

    // Crear el objeto de datos para hashing
    const dataForHashing = {
      id: recordId,
      previousHash,
      timestamp,
      data,
      source,
      operatorId,
      metadata
    };

    const hash = this.computeHash(dataForHashing);
    const signature = this.signData(JSON.stringify(dataForHashing));

    const record: CustodyRecord = {
      id: recordId,
      hash,
      previousHash,
      timestamp,
      data,
      source,
      operatorId,
      metadata,
      signature,
      verified: true
    };

    this.records.set(recordId, record);
    this.currentHash = hash;

    this.emit('record_added', { recordId, hash, timestamp });
    console.log(`🔗 Registro añadido: ${recordId} (${hash.substring(0, 8)})`);

    return record;
  }

  /**
   * Verificar integridad de la cadena
   */
  public async verifyChain(): Promise<{ valid: boolean; errors: string[] }> {
    const errors: string[] = [];
    const recordsArray = Array.from(this.records.values()).sort((a, b) => a.timestamp - b.timestamp);

    for (let i = 1; i < recordsArray.length; i++) {
      const current = recordsArray[i];
      const previous = recordsArray[i - 1];

      // Verificar que el previousHash coincida
      if (current.previousHash !== previous.hash) {
        errors.push(`Hash inválido en registro ${current.id}: no coincide con hash anterior`);
      }

      // Recalcular hash para verificación
      const dataForHashing = {
        id: current.id,
        previousHash: current.previousHash,
        timestamp: current.timestamp,
        data: current.data,
        source: current.source,
        operatorId: current.operatorId,
        metadata: current.metadata
      };

      const recalculatedHash = this.computeHash(dataForHashing);
      if (current.hash !== recalculatedHash) {
        errors.push(`Hash inválido en registro ${current.id}: no coincide con datos`);
      }

      // Verificar firma
      if (!this.verifySignature(JSON.stringify(dataForHashing), current.signature)) {
        errors.push(`Firma inválida en registro ${current.id}`);
      }
    }

    const isValid = errors.length === 0;
    this.emit('chain_verified', { valid: isValid, errors, timestamp: Date.now() });

    return { valid: isValid, errors };
  }

  /**
   * Verificar un registro específico
   */
  public async verifyRecord(recordId: string): Promise<boolean> {
    const record = this.records.get(recordId);
    if (!record) {
      return false;
    }

    // Verificar firma
    const dataForVerification = {
      id: record.id,
      previousHash: record.previousHash,
      timestamp: record.timestamp,
      data: record.data,
      source: record.source,
      operatorId: record.operatorId,
      metadata: record.metadata
    };

    const recalculatedHash = this.computeHash(dataForVerification);
    const signatureValid = this.verifySignature(JSON.stringify(dataForVerification), record.signature);

    return recalculatedHash === record.hash && signatureValid;
  }

  /**
   * Obtener un registro específico
   */
  public getRecord(recordId: string): CustodyRecord | undefined {
    return this.records.get(recordId);
  }

  /**
   * Buscar registros por criterios
   */
  public findRecords(criteria: {
    source?: string;
    operatorId?: string;
    after?: number;
    before?: number;
    limit?: number;
  }): CustodyRecord[] {
    let records = Array.from(this.records.values());

    if (criteria.source) {
      records = records.filter(r => r.source === criteria.source);
    }
    if (criteria.operatorId) {
      records = records.filter(r => r.operatorId === criteria.operatorId);
    }
    if (criteria.after) {
      records = records.filter(r => r.timestamp > criteria.after);
    }
    if (criteria.before) {
      records = records.filter(r => r.timestamp < criteria.before);
    }

    records.sort((a, b) => b.timestamp - a.timestamp); // Orden descendente

    if (criteria.limit) {
      records = records.slice(0, criteria.limit);
    }

    return records;
  }

  /**
   * Obtener estadísticas de la cadena
   */
  public getStats(): {
    totalRecords: number;
    chainValid: boolean;
    oldestRecord: number;
    newestRecord: number;
    sources: string[];
    operators: string[];
  } {
    const records = Array.from(this.records.values());
    const timestamps = records.map(r => r.timestamp);

    return {
      totalRecords: records.length,
      chainValid: this.verifyChain().then(result => result.valid),
      oldestRecord: Math.min(...timestamps),
      newestRecord: Math.max(...timestamps),
      sources: [...new Set(records.map(r => r.source))],
      operators: [...new Set(records.map(r => r.operatorId))]
    } as any; // TypeScript hack para el then
  }

  /**
   * Exportar cadena como JSON
   */
  public async exportChain(): Promise<string> {
    const records = Array.from(this.records.values());
    return JSON.stringify({
      chainId: 'orbital-prime-custody-chain',
      timestamp: Date.now(),
      totalRecords: records.length,
      records: records.map(r => ({
        ...r,
        // Omitir firma para reducir tamaño si no es necesaria
        signature: r.signature.substring(0, 16) + '...' // Solo fragmento para vista previa
      }))
    }, null, 2);
  }

  /**
   * Importar cadena desde JSON
   */
  public async importChain(jsonString: string): Promise<void> {
    try {
      const imported = JSON.parse(jsonString);
      this.records.clear();

      for (const recordData of imported.records) {
        const record: CustodyRecord = {
          ...recordData,
          verified: await this.verifyRecord(recordData.id)
        };
        this.records.set(recordData.id, record);
      }

      this.currentHash = imported.records[imported.records.length - 1].hash;
      this.emit('chain_imported', { importedRecords: imported.totalRecords });

      console.log(`📥 Cadena importada: ${imported.totalRecords} registros`);
    } catch (error) {
      throw new Error(`Error importando cadena: ${(error as Error).message}`);
    }
  }

  /**
   * Generar ID único para registro
   */
  private generateRecordId(): string {
    return `custody_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Generar salt aleatorio
   */
  private generateSalt(): string {
    return crypto.randomBytes(32).toString('hex');
  }

  /**
   * Generar clave de firma
   */
  private generateSigningKey(): string {
    return crypto.randomBytes(64).toString('hex');
  }

  /**
   * Calcular hash de datos
   */
  private computeHash(data: any): string {
    const dataString = JSON.stringify(data) + this.salt;
    return crypto.createHash(this.algorithm).update(dataString).digest('hex');
  }

  /**
   * Firmar datos
   */
  private signData(data: string): string {
    const hmac = crypto.createHmac(this.algorithm, this.signingKey);
    return hmac.update(data).digest('hex');
  }

  /**
   * Verificar firma
   */
  private verifySignature(data: string, signature: string): boolean {
    const expectedSignature = this.signData(data);
    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );
  }

  /**
   * Limpiar registros antiguos
   */
  public cleanupOldRecords(maxAgeDays: number = 365): number {
    const cutoffTime = Date.now() - (maxAgeDays * 24 * 60 * 60 * 1000);
    let cleanedCount = 0;

    this.records.forEach((record, id) => {
      if (record.timestamp < cutoffTime && record.id !== 'genesis') {
        this.records.delete(id);
        cleanedCount++;
      }
    });

    if (cleanedCount > 0) {
      console.log(`🧹 ${cleanedCount} registros antiguos eliminados`);
    }

    return cleanedCount;
  }
}

// Singleton para el servicio
let custodyInstance: ChainOfCustody | null = null;

export function getChainOfCustody(options: ChainOfCustodyOptions = {}): ChainOfCustody {
  if (!custodyInstance) {
    custodyInstance = new ChainOfCustody(options);
  }
  return custodyInstance;
}

// Para testing
if (require.main === module) {
  (async () => {
    const custody = getChainOfCustody();
    
    await custody.initialize();
    
    // Agregar algunos registros de prueba
    await custody.addRecord(
      { type: 'video_frame', cameraId: 'cam_001', frameNumber: 1 },
      'frame_extractor',
      'operator_001',
      { processingStage: 'extraction' }
    );
    
    await custody.addRecord(
      { type: 'detection_result', objects: ['person'], confidence: 0.95 },
      'analytics_engine',
      'system',
      { processingStage: 'analysis' }
    );
    
    // Verificar cadena
    const verification = await custody.verifyChain();
    console.log('Verificación de cadena:', verification);
    
    // Mostrar estadísticas
    console.log('Estadísticas:', await custody.getStats());
  })();
}

export default ChainOfCustody;