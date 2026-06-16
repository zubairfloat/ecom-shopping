
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export const PRODUCT_CATALOG: Product[] = [
  {
    id: "nx-001",
    name: "Neural Core V4",
    description: "The ultimate processing engine for distributed AI workloads. Features 256TB of on-chip memory and sub-millisecond latency.",
    price: 12999.00,
    category: "Hardware",
    image: "https://picsum.photos/seed/neural/800/800",
    stats: [
      { label: "Throughput", value: "2.5 Petaflops" },
      { label: "Efficiency", value: "98.4%" }
    ]
  },
  {
    id: "nx-002",
    name: "Quantum Link Module",
    description: "Secure, instantaneous communication via quantum entanglement. Enterprise-grade encryption that defies traditional decryption methods.",
    price: 4500.00,
    category: "Connectivity",
    image: "https://picsum.photos/seed/quantum/800/800",
    stats: [
      { label: "Bandwidth", value: "Unlimited" },
      { label: "Latency", value: "0.00ms" }
    ]
  },
  {
    id: "nx-003",
    name: "Holo-Matrix Display",
    description: "A 16K holographic display with 240Hz refresh rate. Perfect for deep-space visualization and complex system architecture monitoring.",
    price: 3200.00,
    category: "Displays",
    image: "https://picsum.photos/seed/holo/800/800",
    stats: [
      { label: "Res", value: "16K Native" },
      { label: "Gamut", value: "120% NTSC" }
    ]
  },
  {
    id: "nx-004",
    name: "Zenith Edge Gateway",
    description: "Multi-protocol edge gateway for massive IoT deployments. Connect up to 1 million concurrent devices with ease.",
    price: 899.00,
    category: "IoT",
    image: "https://picsum.photos/seed/storage/800/800",
    stats: [
      { label: "Capacity", value: "1M Devices" },
      { label: "Security", value: "Zero-Trust" }
    ]
  },
  {
    id: "nx-005",
    name: "Cyber-Sentinel S1",
    description: "Autonomous hardware firewall with real-time threat neutralization and behavioral analysis. Protects the most sensitive data.",
    price: 5800.00,
    category: "Security",
    image: "https://picsum.photos/seed/tech/800/800",
    stats: [
      { label: "Threat Detection", value: "99.999%" },
      { label: "Response", value: "Real-time" }
    ]
  },
  {
    id: "nx-006",
    name: "Prism Storage Array",
    description: "Atomic-scale storage solution. Fit your entire enterprise archive into a single rack-mounted module.",
    price: 24000.00,
    category: "Storage",
    image: "https://picsum.photos/seed/optic/800/800",
    stats: [
      { label: "Capacity", value: "10 Exabytes" },
      { label: "IOPS", value: "100 Million" }
    ]
  }
];
