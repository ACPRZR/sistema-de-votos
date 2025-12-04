-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: elecciones
CREATE TABLE IF NOT EXISTS elecciones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre_cargo TEXT NOT NULL,
    estado TEXT NOT NULL CHECK (estado IN ('EN_CURSO', 'FINALIZADA')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: candidatos
CREATE TABLE IF NOT EXISTS candidatos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre TEXT NOT NULL,
    foto_url TEXT,
    distrito_origen TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: rondas
CREATE TABLE IF NOT EXISTS rondas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    eleccion_id UUID REFERENCES elecciones(id),
    numero_ronda INTEGER NOT NULL,
    estado TEXT NOT NULL CHECK (estado IN ('ABIERTA', 'CERRADA', 'PAUSADA')),
    regla_filtro TEXT NOT NULL CHECK (regla_filtro IN ('TODOS', 'TOP_10', 'TOP_5', 'TOP_3')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: candidatos_ronda (Pivot)
CREATE TABLE IF NOT EXISTS candidatos_ronda (
    ronda_id UUID REFERENCES rondas(id),
    candidato_id UUID REFERENCES candidatos(id),
    PRIMARY KEY (ronda_id, candidato_id)
);

-- Table: padron_electoral
CREATE TABLE IF NOT EXISTS padron_electoral (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    token_hash TEXT UNIQUE NOT NULL,
    dispositivo_fingerprint TEXT,
    ha_ingresado BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: votos (Ledger)
CREATE TABLE IF NOT EXISTS votos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ronda_id UUID REFERENCES rondas(id),
    candidato_id UUID REFERENCES candidatos(id),
    usuario_id UUID REFERENCES padron_electoral(id),
    hash_auditoria TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT unique_voto_ronda UNIQUE (usuario_id, ronda_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_votos_ronda_id ON votos(ronda_id);
CREATE INDEX IF NOT EXISTS idx_padron_token_hash ON padron_electoral(token_hash);
