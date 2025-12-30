import CandlestickChart from './CandlestickChart';

function ThreeColumnLayout() {
  return (
    <div className="three-column-layout">
      <div className="panel left-panel">
        {/* Left panel placeholder */}
      </div>
      <div className="panel center-panel">
        <CandlestickChart />
      </div>
      <div className="panel right-panel">
        {/* Right panel placeholder */}
      </div>
    </div>
  );
}

export default ThreeColumnLayout;

