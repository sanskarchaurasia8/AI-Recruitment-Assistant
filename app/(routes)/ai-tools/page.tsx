"use client";

import axios from "axios";
import { useState } from "react";

export default function RoadmapPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generateRoadmap = async () => {
    setLoading(true);

    const res = await axios.post("/api/ai-roadmap-agent", {
      userInput: "Create a Full Stack React Developer roadmap",
    });

    setData(res.data);
    setLoading(false);
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* LEFT */}
      <div className="border rounded-xl p-6">
        <h1 className="text-2xl font-bold">{data?.title}</h1>
        <p className="mt-2 text-gray-600">{data?.description}</p>
        <p className="mt-4 text-blue-600">
          Duration: {data?.duration}
        </p>

        <button
          onClick={generateRoadmap}
          className="mt-6 w-full bg-black text-white py-2 rounded-lg"
        >
          {loading ? "Generating..." : "Create Roadmap"}
        </button>
      </div>

      {/* RIGHT */}
      <div className="border rounded-xl p-6 space-y-4">
        {data?.steps?.map((step: any, i: number) => (
          <div
            key={i}
            className="bg-yellow-100 border rounded-lg p-4"
          >
            <h3 className="font-semibold">{step.title}</h3>
            <p className="text-sm mt-1">{step.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
