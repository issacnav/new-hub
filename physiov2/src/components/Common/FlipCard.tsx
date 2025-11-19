import { useState } from "react";

export const FlipCard = ({
  front,
  back,
  isFlippedInit,
  onFlip,
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  isFlippedInit: boolean;
  onFlip: (isFlipped: boolean) => void;
}) => {
  const [isFlipped, setIsFlipped] = useState(isFlippedInit);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    onFlip(!isFlipped);
  };

  return (
    <div className="perspective h-[700px] min-h-[700px] w-full">
      {/* .flip-card-inner */}
      <div
        className={`preserve-3d relative h-full transition-transform duration-700 ${isFlipped ? "flipped" : ""}`}
      >
        {/* .flip-card-front */}
        <div className="hide-back absolute h-full w-full">{front}</div>
        {/* .flip-card-back */}
        <div className="hide-back flipped absolute h-full w-full">{back}</div>
      </div>
    </div>
  );
};
