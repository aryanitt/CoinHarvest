export interface Holding {
  id: string;
  coinName: string;
  symbol: string;
  quantity: number;
  avgBuyPrice: number;
  currentPrice: number;
  logo: string;
}

export const mockHoldings: Holding[] = [
  {
    id: "1",
    coinName: "Bitcoin",
    symbol: "BTC",
    quantity: 0.5,
    avgBuyPrice: 45000,
    currentPrice: 62000,
    logo: "https://cryptologos.cc/logos/bitcoin-btc-logo.svg?v=029",
  },
  {
    id: "2",
    coinName: "Ethereum",
    symbol: "ETH",
    quantity: 4.2,
    avgBuyPrice: 3200,
    currentPrice: 2800,
    logo: "https://cryptologos.cc/logos/ethereum-eth-logo.svg?v=029",
  },
  {
    id: "3",
    coinName: "Solana",
    symbol: "SOL",
    quantity: 150,
    avgBuyPrice: 180,
    currentPrice: 145,
    logo: "https://cryptologos.cc/logos/solana-sol-logo.svg?v=029",
  },
  {
    id: "4",
    coinName: "XRP",
    symbol: "XRP",
    quantity: 5000,
    avgBuyPrice: 0.75,
    currentPrice: 0.55,
    logo: "https://cryptologos.cc/logos/xrp-xrp-logo.svg?v=029",
  },
  {
    id: "5",
    coinName: "Dogecoin",
    symbol: "DOGE",
    quantity: 25000,
    avgBuyPrice: 0.08,
    currentPrice: 0.15,
    logo: "https://cryptologos.cc/logos/dogecoin-doge-logo.svg?v=029",
  },
  {
    id: "6",
    coinName: "Cardano",
    symbol: "ADA",
    quantity: 10000,
    avgBuyPrice: 1.20,
    currentPrice: 0.45,
    logo: "https://cryptologos.cc/logos/cardano-ada-logo.svg?v=029",
  },
];

export const performanceData = [
  { name: "Jan", value: 40000 },
  { name: "Feb", value: 45000 },
  { name: "Mar", value: 42000 },
  { name: "Apr", value: 50000 },
  { name: "May", value: 48000 },
  { name: "Jun", value: 55000 },
  { name: "Jul", value: 53000 },
  { name: "Aug", value: 60000 },
];

export const allocationData = [
  { name: "Bitcoin", value: 45, color: "#f7931a" },
  { name: "Ethereum", value: 25, color: "#627eea" },
  { name: "Solana", value: 15, color: "#14f195" },
  { name: "Others", value: 15, color: "#8884d8" },
];
