import { useEffect, useState } from "react";
import { getCurrentDate } from "../../utils/dateUtils";

const Greetings = ({
  greetingsHeading,
  greetingsDescription,
  showDate = true,
}) => {
  const [currentDate, setCurrentDate] = useState(() =>
    showDate ? getCurrentDate() : ""
  );

  useEffect(() => {
    if (!showDate) return;

    setCurrentDate(getCurrentDate());
    const intervalId = setInterval(() => {
      setCurrentDate(getCurrentDate());
    }, 60_000);

    return () => clearInterval(intervalId);
  }, [showDate]);

  return (
    <div>
      <div className="greetings flex flex-col gap-4">
        <span
          aria-hidden={!showDate}
          className={`text-sm font-medium text-primary ${
            showDate ? "" : "invisible select-none"
          }`}
        >
          {showDate ? currentDate : "\u00A0"}
        </span>

        {(greetingsHeading || greetingsDescription) && (
          <div className="flex flex-col gap-3">
            {greetingsHeading && (
              <h1 className="text-5xl font-bold">{greetingsHeading}</h1>
            )}
            {greetingsDescription && (
              <p className="font-light text-gray-400">
                {greetingsDescription}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Greetings;