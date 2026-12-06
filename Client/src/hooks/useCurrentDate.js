import { useEffect, useState } from "react";
import { getCurrentDate } from "../utils/dateUtils";

const useCurrentDate = (enabled = true) => {
  const [currentDate, setCurrentDate] = useState(getCurrentDate);

  useEffect(() => {
    if (!enabled) return;

    const intervalId = setInterval(() => {
      setCurrentDate(getCurrentDate());
    }, 60_000);

    return () => clearInterval(intervalId);
  }, [enabled]);

  return currentDate;
};

export default useCurrentDate;
