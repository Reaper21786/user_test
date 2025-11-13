import { useState, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import Spline from '@splinetool/react-spline';

function LoadingBackground() {
  return (
    <div className="absolute inset-0 bg-black flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white" />
    </div>
  );
}

export function LandingPage() {
  const [splineError, setSplineError] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Spline Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<LoadingBackground />}>
          {!splineError ? (
            <Spline 
              scene="https://prod.spline.design/Osh0Mt4mOONQWhut/scene.splinecode"
              onError={() => setSplineError(true)}
              style={{ width: '100%', height: '100%', opacity: 0.6 }}
            />
          ) : (
            <div className="absolute inset-0 bg-black" />
          )}
        </Suspense>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Logo */}
        <div className="flex justify-center cursor-pointer" style={{ paddingTop: '8vh' }}>
          <div 
            onClick={() => navigate('/login')}
            className="relative group"
          >
            <img 
              src="/Logo.png" 
              alt="Edgeup Logo" 
              className="h-24 md:h-32 object-contain relative transform group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}