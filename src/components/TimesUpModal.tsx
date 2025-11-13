import { Clock, X } from "lucide-react";
import { useEffect, useState } from "react";

const TimesUpModal = ({ handleClose, afterSuccess }: { handleClose: () => void; afterSuccess: () => void }) => {
  const [countdown, setCountdown] = useState(2); // 2 seconds countdown

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Auto-submit when countdown reaches 0
          clearInterval(timer);
          handleClose();
          afterSuccess();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Cleanup interval on unmount
    return () => clearInterval(timer);
  }, []); // Empty dependency array to run only once

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative mx-4 w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <Clock className="h-6 w-6 text-red-600" />
          </div>
        </div>

        <div className="text-center">
          <h3 className="mb-2 text-lg font-medium text-gray-900">Time's Up!</h3>

          <p className="mb-4 text-sm text-gray-500">Your exam time has ended. Your answers will be automatically submitted.</p>

          <p className="mb-6 text-sm text-red-600">Auto-submitting in {countdown} seconds...</p>

          <button
            onClick={() => {
              handleClose();
              afterSuccess();
            }}
            className="inline-flex w-full justify-center rounded-lg border border-transparent bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:w-auto sm:text-sm"
          >
            Submit Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimesUpModal;
