
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './App.css';
import { fetchGoldPriceData, GoldPriceData } from './mockApi';

const App: React.FC = () => {
  const [data, setData] = useState<GoldPriceData[]>([]);
  const [latestPrice, setLatestPrice] = useState<number | null>(null);
  const [priceChange, setPriceChange] = useState<number | null>(null);

  useEffect(() => {
    fetchGoldPriceData().then(data => {
      setData(data);
      if (data.length > 0) {
        const latest = data[data.length - 1].price;
        const previous = data[data.length - 2].price;
        setLatestPrice(latest);
        setPriceChange(((latest - previous) / previous) * 100);
      }
    });
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Gold Price Tracker</h1>
      </header>
      <main className="app-main">
        <div className="price-container">
          <h2 className="current-price">{latestPrice ? `$${latestPrice.toFixed(2)}` : 'Loading...'}</h2>
          {priceChange !== null && (
            <p className={`price-change ${priceChange >= 0 ? 'positive' : 'negative'}`}>
              {priceChange.toFixed(2)}%
            </p>
          )}
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="date" stroke="#ccc" />
              <YAxis stroke="#ccc" domain={['dataMin - 50', 'dataMax + 50']} />
              <Tooltip contentStyle={{ backgroundColor: '#333', borderColor: '#555' }} />
              <Legend />
              <Line type="monotone" dataKey="price" stroke="#f0c400" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
};

export default App;
