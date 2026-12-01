import { useEffect, useState } from "react";
import { getCurrentDate } from "../../utils/dateUtils";

const Greetings = () => {
  const [currentDate, setCurrentDate] = useState(getCurrentDate());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDate(getCurrentDate());
    }, 60_000);

    return () => clearInterval(intervalId);
  }, []);
  
  return (
    <div>
      <div className="greetings flex flex-col gap-4">
        <span className="text-sm font-medium text-primary">{currentDate}</span>
        <div className="flex flex-col gap-3">
          <h1 className="text-5xl font-bold">Good Morning, Mohib Khan</h1>
          <p className="font-light text-gray-400">
            Here’s what’s happening with your team today.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Greetings;
