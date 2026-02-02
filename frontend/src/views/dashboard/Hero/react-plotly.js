import React from 'react';
import Plot from 'react-plotly.js';

const MyPlot = () => {
  // Data for your plot
  const data = [
    {
      x: [1, 2, 3, 4],
      y: [10, 11, 12, 13],
      type: 'scatter',
      mode: 'lines+points',
      marker: { color: 'red' },
    },
    {
      x: [2, 3, 4, 5],
      y: [12, 13, 14, 15],
      type: 'bar',
      name: 'Bar Chart',
    },
  ];

  return (
    <div>
      <h3>My Plot</h3>
      <Plot
        data={data}
        layout={{
          width: 600,
          height: 400,
          title: 'My Plot',
          xaxis: { title: 'X Axis' },
          yaxis: { title: 'Y Axis' },
        }}
      />
    </div>
  );
};

export default MyPlot;
