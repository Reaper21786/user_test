import { memo, useState } from "react";
import { Suspense } from "react";
import Spline from "@splinetool/react-spline";

function LoadingBackground() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white" />
    </div>
  );
}

const SplineBackground = memo(() => {
  const [splineError, setSplineError] = useState(false);

  return (
    <div className="absolute inset-0 z-0">
      <Suspense fallback={<LoadingBackground />}>
        {!splineError ? (
          <Spline
            scene="https://prod.spline.design/tTZamMdAg0Olzas5/scene.splinecode"
            onError={() => setSplineError(true)}
            style={{ width: "100%", height: "100%" }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#094d88] to-[#10ac8b]" />
        )}
      </Suspense>
    </div>
  );
});

SplineBackground.displayName = "SplineBackground";

export default SplineBackground;
