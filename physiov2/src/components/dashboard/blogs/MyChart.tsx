"use client";

import React from "react";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function MyChart() {
  const data = {
    series: [
      {
        name: "Flash card",
        data: [31, 40, 28, 51, 42, 109, 100],
      },
      {
        name: "Quiz",
        data: [11, 32, 45, 32, 34, 52, 41],
      },
    ],
    options: {
      chart: {
        id: "apexchart-example",
      },
      colors: ["#4CDBC8", "#7240FD"],
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: [
          "2018-09-19",
          "2018-09-19",
          "2018-09-19",
          "2018-09-19",
          "2018-09-19",
          "2018-09-19",
          "2018-09-19",
        ],
      },
      tooltip: {
        x: {
          format: "dd/MM/yy HH:mm",
        },
      },
    },
  };

  return (
    <Chart
      options={data.options}
      series={data.series}
      type="area"
      width={"100%"}
      height={350}
    />
  );
}
