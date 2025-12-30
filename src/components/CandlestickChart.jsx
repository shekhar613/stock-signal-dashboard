import { useEffect, useRef } from 'react';
import { createChart } from 'lightweight-charts';

function CandlestickChart() {
  const chartContainerRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Small delay to ensure container has proper dimensions on mobile
    const initChart = () => {
      if (!chartContainerRef.current) return;

      const container = chartContainerRef.current;
      const width = container.clientWidth || container.offsetWidth || 300;
      const height = container.clientHeight || container.offsetHeight || 300;

      // Create chart
      const chart = createChart(container, {
        width: width,
        height: height,
        layout: {
          background: { color: '#ffffff' },
          textColor: '#333',
        },
        grid: {
          vertLines: { color: '#f0f0f0' },
          horzLines: { color: '#f0f0f0' },
        },
      });

      chartRef.current = chart;

      // Add candlestick series
      const candlestickSeries = chart.addCandlestickSeries({
        upColor: '#26a69a',
        downColor: '#ef5350',
        borderVisible: false,
        wickUpColor: '#26a69a',
        wickDownColor: '#ef5350',
      });

      // Generate mock candlestick data
      const mockData = generateMockData();
      candlestickSeries.setData(mockData);
    };

    // Initialize chart with a small delay for mobile
    const timeoutId = setTimeout(initChart, 100);

    // Handle resize with debounce
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (chartContainerRef.current && chartRef.current) {
          const container = chartContainerRef.current;
          const width = container.clientWidth || container.offsetWidth;
          const height = container.clientHeight || container.offsetHeight;
          
          if (width > 0 && height > 0) {
            chartRef.current.applyOptions({
              width: width,
              height: height,
            });
          }
        }
      }, 150);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      if (chartRef.current) {
        chartRef.current.remove();
      }
    };
  }, []);

  // Generate mock candlestick data
  function generateMockData() {
    const data = [];
    const basePrice = 100;
    let currentPrice = basePrice;
    const now = Math.floor(Date.now() / 1000);
    const oneDay = 86400; // seconds in a day

    for (let i = 0; i < 30; i++) {
      const time = now - (30 - i) * oneDay;
      const open = currentPrice;
      const volatility = Math.random() * 5;
      const change = (Math.random() - 0.5) * 10;
      const close = open + change;
      const high = Math.max(open, close) + Math.random() * volatility;
      const low = Math.min(open, close) - Math.random() * volatility;

      data.push({
        time: time,
        open: parseFloat(open.toFixed(2)),
        high: parseFloat(high.toFixed(2)),
        low: parseFloat(low.toFixed(2)),
        close: parseFloat(close.toFixed(2)),
      });

      currentPrice = close;
    }

    return data;
  }

  return (
    <div className="candlestick-chart-container">
      <div ref={chartContainerRef} className="chart" />
    </div>
  );
}

export default CandlestickChart;

