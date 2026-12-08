/**
 * Fictional sample data for the hero's network automation case study (Playwright + Ubiquiti).
 * Devices, customers, addresses and readings are invented, and the panel labels them as sample data.
 */

export type ReadingKey = 'frequency' | 'signal' | 'snr' | 'rx' | 'tx' | 'latency'

export interface Reading {
  key: ReadingKey
  value: string
}

/** Browser 1: the Ubiquiti antenna interface that Playwright signs in to. */
export const SOURCE_DEVICE = {
  id: 'ANT-017',
  ip: '192.168.1.17',
  loginUrl: '192.168.1.17/login',
  statusUrl: '192.168.1.17/status',
  username: 'svc-monitor',
  password: '••••••••••',
  model: 'LiteBeam 5AC',
  readings: [
    { key: 'frequency', value: '5.4 GHz' },
    { key: 'signal', value: '-68 dBm' },
    { key: 'snr', value: '27 dB' },
    { key: 'rx', value: '142 Mbps' },
    { key: 'tx', value: '39 Mbps' },
    { key: 'latency', value: '14 ms' },
  ] as const satisfies readonly Reading[],
} as const

/** Background traffic the page polls while the automation waits for `config`. */
export const BACKGROUND_REQUESTS: readonly { path: string; status: number; time: string }[] = [
  { path: '/status', status: 200, time: '11 ms' },
  { path: '/stations', status: 200, time: '16 ms' },
]

export const TARGET_REQUEST = { method: 'GET', path: '/config', status: 200 } as const

export interface PayloadField {
  key: string
  value: string
  /** String values are tinted; numbers stay in plain ink. */
  isText: boolean
}

/** Illustrative payload: it shows what the parser reads, not the vendor's real schema. One entry per line. */
export const PAYLOAD_LINES: readonly (readonly PayloadField[])[] = [
  [{ key: 'device', value: '"ANT-017"', isText: true }],
  [
    { key: 'frequency', value: '5400', isText: false },
    { key: 'signal', value: '-68', isText: false },
  ],
  [
    { key: 'snr', value: '27', isText: false },
    { key: 'rx', value: '142', isText: false },
    { key: 'tx', value: '39', isText: false },
  ],
  [{ key: 'latency', value: '14', isText: false }],
]

export type MetricKey = 'customers' | 'devices' | 'signal' | 'pops'

/** The fields that travel from the inspector to the dashboard, each as its own labelled packet. */
export const TRANSFER_FIELDS: readonly { key: string; value: string }[] = [
  { key: 'signal', value: '-68' },
  { key: 'rx', value: '142' },
  { key: 'tx', value: '39' },
]

/** Browser 2: the custom operations dashboard. */
export const DASHBOARD_URL = 'noc.ultralink.local/dashboard'

export const DASHBOARD_METRICS: readonly { key: MetricKey; value: string }[] = [
  { key: 'customers', value: '1,248' },
  { key: 'devices', value: '1,530' },
  { key: 'signal', value: '-64 dBm' },
  { key: 'pops', value: '14' },
]

export type ConnectionStatus = 'online' | 'degraded'

export interface CustomerRecord {
  id: string
  name: string
  /** Street and number only: the address cell is the narrowest column of the table. */
  address: string
  pop: string
  model: string
  rx: string
  tx: string
  frequencyMhz: string
  status: ConnectionStatus
  /** Marks the row that mirrors the intercepted ANT-017 payload. */
  fromSource: boolean
}

export const CUSTOMER_RECORDS: readonly CustomerRecord[] = [
  {
    id: 'morales',
    name: 'R. Morales',
    address: 'Reforma 412',
    pop: 'NLD-01',
    model: 'LBE-5AC',
    rx: '142M',
    tx: '39M',
    frequencyMhz: '5400',
    status: 'online',
    fromSource: true,
  },
  {
    id: 'mendoza',
    name: 'C. Mendoza',
    address: 'Hidalgo 218',
    pop: 'NLD-01',
    model: 'PBE-5AC',
    rx: '184M',
    tx: '47M',
    frequencyMhz: '5800',
    status: 'online',
    fromSource: false,
  },
  {
    id: 'ramirez',
    name: 'L. Ramírez',
    address: 'Colosio 85',
    pop: 'NLD-02',
    model: 'NS-5AC',
    rx: '118M',
    tx: '31M',
    frequencyMhz: '5400',
    status: 'online',
    fromSource: false,
  },
  {
    id: 'castillo',
    name: 'D. Castillo',
    address: 'Victoria 604',
    pop: 'NLD-03',
    model: 'LBE-5AC',
    rx: '96M',
    tx: '24M',
    frequencyMhz: '5200',
    status: 'degraded',
    fromSource: false,
  },
  {
    id: 'navarro',
    name: 'A. Navarro',
    address: 'Guerrero 119',
    pop: 'NLD-02',
    model: 'PBE-5AC',
    rx: '210M',
    tx: '56M',
    frequencyMhz: '5800',
    status: 'online',
    fromSource: false,
  },
]
