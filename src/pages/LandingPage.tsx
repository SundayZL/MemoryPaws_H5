import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

export default function LandingPage() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/setup');
  };

  return (
    <div className="landing-page">
      <div className="landing-background">
        <div className="light-spot light-spot-1"></div>
        <div className="light-spot light-spot-2"></div>
        <div className="light-spot light-spot-3"></div>
      </div>
      
      <div className="landing-content">
        <div className="floating-card">
          <div className="card-inner"></div>
        </div>
        
        <h1 className="landing-title">为它在云端安一个家</h1>
        
        <button 
          className="cta-button"
          onClick={handleStart}
        >
          为宝贝安家
        </button>
      </div>
    </div>
  );
}

