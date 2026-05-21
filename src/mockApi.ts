
// src/mockApi.ts

export interface GoldPriceData {
  date: string;
  price: number;
}

const today = new Date();
const mockData: GoldPriceData[] = [];

for (let i = 30; i >= 0; i--) {
  const date = new Date(today);
  date.setDate(today.getDate() - i);
  const price = 2300 + Math.random() * 100 - 50 + i * 2;
  mockData.push({
    date: date.toISOString().split("T")[0],
    price: parseFloat(price.toFixed(2)),
  });
}

export const fetchGoldPriceData = (): Promise<GoldPriceData[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData);
    }, 500);
  });
};
