/** One antenna's readings. The values are sample data for the hero demonstration, not real measurements. */
export interface AntennaTelemetry {
  id: string
  ip: string
  frequency: number
  signal: number
  snr: number
  download: number
  upload: number
  latency: number
  throughput: number
}

export const ANTENNAS: AntennaTelemetry[] = [
  {
    id: 'ANT-042',
    ip: '192.168.1.42',
    frequency: 5.8,
    signal: -62,
    snr: 29,
    download: 184,
    upload: 47,
    throughput: 231,
    latency: 11,
  },
  {
    id: 'ANT-017',
    ip: '192.168.1.17',
    frequency: 5.4,
    signal: -68,
    snr: 27,
    download: 142,
    upload: 39,
    throughput: 181,
    latency: 14,
  },
  {
    id: 'ANT-091',
    ip: '192.168.1.91',
    frequency: 6.1,
    signal: -57,
    snr: 31,
    download: 221,
    upload: 61,
    throughput: 282,
    latency: 9,
  },
  {
    id: 'ANT-025',
    ip: '192.168.1.25',
    frequency: 5.2,
    signal: -74,
    snr: 24,
    download: 98,
    upload: 28,
    throughput: 126,
    latency: 19,
  },
]

/** The four stages a reading goes through, in order. */
export type PipelineStep = 'extract' | 'process' | 'store' | 'display'

export type TelemetryField = 'frequency' | 'signal' | 'snr' | 'download' | 'upload' | 'latency'

/** Fields listed on the device side of the panel. */
export const DEVICE_FIELDS: readonly TelemetryField[] = [
  'frequency',
  'signal',
  'snr',
  'download',
  'upload',
  'latency',
]

/** Fields that travel to the dashboard, in travel order. */
export const TRAVELING_FIELDS = ['signal', 'download', 'latency'] as const satisfies readonly TelemetryField[]
