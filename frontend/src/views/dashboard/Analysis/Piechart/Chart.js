import React, { useState, useEffect } from "react";

const Chart = ({ total, count }) => {
  const [canvasSize, setCanvasSize] = useState(350);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setCanvasSize(300);
      } else {
        setCanvasSize(350);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const radius = canvasSize / 2;
  const centerX = radius;
  const centerY = radius;

  const data = [
    { label: "Positive", value: count && count.Positive, color: "#388E3C" },
    { label: "Negative", value: count && count.Negative, color: "#B30000" },
    { label: "Neutral", value: count && count.Neutral, color: "#B0BEC5" },
  ];

  const totalValue = data.reduce((acc, item) => acc + item.value, 0);

  // Initialize startAngle and endAngle to 0
  let startAngle = 0;
  let endAngle = 0;

  return (
    <svg
      width={canvasSize}
      height={canvasSize}
      style={{ backgroundColor: "transparent" }}
    >
      {data.map((item, index) => {
        // Calculate the percentage based on item.value and totalValue
        const percentage = (item.value / totalValue) * 100;

        // Calculate endAngle based on percentage
        endAngle = startAngle + (percentage / 100) * 360;

        // If the endAngle exceeds 360, adjust it
        if (endAngle > 360) {
          endAngle -= 360;
        }

        // Calculate the coordinates for the text label outside the segment
        const labelAngle = (startAngle + endAngle) / 2;
        const labelX =
          centerX + radius * 0.6 * Math.cos((labelAngle * Math.PI) / 180); // Adjust the radius multiplier
        const labelY =
          centerY + radius * 0.6 * Math.sin((labelAngle * Math.PI) / 180); // Adjust the radius multiplier

        // Create a path element for the segment
        const pathData = `
          M ${centerX} ${centerY}
          L ${centerX + radius * Math.cos((startAngle * Math.PI) / 180)} ${
          centerY + radius * Math.sin((startAngle * Math.PI) / 180)
        }
          A ${radius} ${radius} 0 ${endAngle - startAngle > 180 ? 1 : 0} 1 ${
          centerX + radius * Math.cos((endAngle * Math.PI) / 180)
        } ${centerY + radius * Math.sin((endAngle * Math.PI) / 180)}
          Z
        `;

        // Increment the start angle for the next segment
        startAngle = endAngle;

        return (
          <g key={index}>
            <path d={pathData} fill={item.color} />
            {/* Display the percentage value outside the segment */}
            <text
              x={labelX}
              y={labelY}
              fontSize="16"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="black"
            >
              {`${percentage.toFixed(2)}%`}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export default Chart;
