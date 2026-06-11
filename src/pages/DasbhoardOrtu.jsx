import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  getChildById,
} from "../_services/child";

import {
  getGrowthHistory,
} from "../_services/growth";

import {
    getNutritionByChild,
  } from "../_services/nutrition";

import {
  Weight,
  Ruler,
  ShieldCheck,
  TrendingUp
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function DasbhoardOrtu() {
  const { childId } = useParams();

  const [child, setChild] =
    useState(null);

  const [chartType, setChartType] =
  useState("weight");

  const [growthHistory,
    setGrowthHistory] = useState([]);

  const [nutritionHistory,
    setNutritionHistory] = useState([]);

  const [loading,
    setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [childId]);

  const loadData = async () => {
    try {
      setLoading(true);

      const [
        childData,
        growthData,
        nutritionData,
      ] = await Promise.all([
        getChildById(childId),
        getGrowthHistory(childId),
        getNutritionByChild(childId)
      ]);
      console.log("growthData", growthData);
      setChild(childData.data);
      setGrowthHistory(
        growthData?.data || []
      );
      setNutritionHistory(
        nutritionData?.data || []
      );

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <div>Loading...</div>;

  const latestGrowth =
    growthHistory[0];

  const latestNutrition =
    nutritionHistory[0];

const chartData =
  [...growthHistory]
    .reverse()
    .map((item) => ({
      age: item.age_month,

      weight: Number(item.weight),

      height: Number(item.height),

      // sementara dummy WHO
      whoWeight:
        Number(item.weight) + 0.5,

      whoHeight:
        Number(item.height) + 2,
    }));

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div>
        <h1 className="text-3xl font-bold">
          Progress Pertumbuhan
        </h1>

        <p className="text-gray-500 mt-1">
          Pantau perkembangan anak
          {` ${child?.name}`}
        </p>
      </div>

      {/* CARD */}

{/* CARD */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

  {/* BERAT BADAN */}
  <div className="
    bg-white
    border
    rounded-3xl
    p-6
    shadow-sm
  ">
    <div className="flex justify-between items-start">

      <div className="
        w-8 h-8
        rounded-lg
        bg-cyan-100
        flex items-center justify-center
      ">
        <Weight
          size={16}
          className="text-cyan-600"
        />
      </div>

      <div className="
        flex items-center gap-1
        bg-green-100
        text-green-700
        px-3 py-1
        rounded-full
        text-sm
        font-semibold
      ">
        <TrendingUp size={14} />
        +0.2kg
      </div>

    </div>

    <p className="
      text-gray-500
      mt-4
      text-lg
    ">
      Berat Badan
    </p>

    <h2 className="
      text-5xl
      font-bold
      mt-2
      text-gray-900
    ">
      {latestGrowth?.weight}
      <span className="
        text-2xl
        text-gray-400
        ml-2
      ">
        kg
      </span>
    </h2>

    <p className="
      text-gray-400
      mt-3
      text-sm
    ">
      Update terakhir
    </p>

    <p className="text-sm text-gray-500">
      {latestGrowth?.created_at
        ? new Date(
            latestGrowth.created_at
          ).toLocaleDateString()
        : "-"
      }
    </p>
  </div>

  {/* TINGGI BADAN */}
  <div className="
    bg-white
    border
    rounded-3xl
    p-6
    shadow-sm
  ">
    <div className="flex justify-between items-start">

      <div className="
        w-8 h-8
        rounded-lg
        bg-cyan-100
        flex items-center justify-center
      ">
        <Ruler
          size={16}
          className="text-cyan-600"
        />
      </div>

      <div className="
        flex items-center gap-1
        bg-green-100
        text-green-700
        px-3 py-1
        rounded-full
        text-sm
        font-semibold
      ">
        <TrendingUp size={14} />
        +5cm
      </div>

    </div>

    <p className="
      text-gray-500
      mt-4
      text-lg
    ">
      Tinggi Badan
    </p>

    <h2 className="
      text-5xl
      font-bold
      mt-2
      text-gray-900
    ">
      {latestGrowth?.height}
      <span className="
        text-2xl
        text-gray-400
        ml-2
      ">
        cm
      </span>
    </h2>

    <p className="
      text-gray-400
      mt-3
      text-sm
    ">
      Update terakhir
    </p>

    <p className="text-sm text-gray-500">
      {latestGrowth?.created_at
        ? new Date(
            latestGrowth.created_at
          ).toLocaleDateString()
        : "-"
      }
    </p>
  </div>

  {/* STATUS GIZI */}
  <div className="
    bg-white
    border
    rounded-3xl
    p-6
    shadow-sm
  ">
    <div className="
      w-8 h-8
      rounded-lg
      bg-cyan-100
      flex items-center justify-center
    ">
      <ShieldCheck
        size={16}
        className="text-cyan-600"
      />
    </div>

    <p className="
      text-gray-500
      mt-4
      text-lg
    ">
      Status Gizi
    </p>

    <div className="
      flex items-center gap-4
      mt-5
    ">
      <span className="
        bg-green-500
        text-white
        px-5 py-2
        rounded-xl
        font-bold
        text-lg
      ">
        {latestNutrition?.nutrition_status ||
          "-"}
      </span>

      <div>
        <p className="
          text-green-600
          font-medium
        ">
          Sesuai Standard
        </p>

        <p className="
          text-xs
          text-gray-400
        ">
          Berdasarkan WHO
        </p>
      </div>
    </div>

    <p className="
      mt-5
      text-sm
      text-gray-500
    ">
      Status Stunting:
      <span className="
        ml-2
        font-medium
      ">
        {latestNutrition?.stunting_status ||
          "-"}
      </span>
    </p>
  </div>

</div>

      {/* GRAFIK */}

<div
  className="
  bg-white
  border
  rounded-3xl
  p-8
  shadow-sm
"
>
  {/* HEADER */}

  <div className="
    flex
    justify-between
    items-start
    mb-8
  ">

    <div>

      <h2 className="
        text-3xl
        font-bold
      ">
        Grafik
        <br />
        Pertumbuhan
      </h2>

      <span
        className="
        inline-block
        mt-3
        px-3 py-1
        rounded-lg
        bg-gray-100
        text-gray-400
        text-sm
      "
      >
        WHO Standard
      </span>

    </div>

    {/* SWITCH */}

    <div
      className="
      flex
      bg-gray-100
      rounded-xl
      p-1
    "
    >
      <button
        onClick={() =>
          setChartType("weight")
        }
        className={`
          px-5 py-2
          rounded-lg
          text-sm
          font-medium
          ${
            chartType === "weight"
              ? "bg-white text-cyan-600 shadow"
              : "text-gray-500"
          }
        `}
      >
        Berat/Umur
      </button>

      <button
        onClick={() =>
          setChartType("height")
        }
        className={`
          px-5 py-2
          rounded-lg
          text-sm
          font-medium
          ${
            chartType === "height"
              ? "bg-white text-cyan-600 shadow"
              : "text-gray-500"
          }
        `}
      >
        Tinggi/Umur
      </button>
    </div>

  </div>

<div
  className="
  flex
  justify-end
  gap-6
  mb-4
  text-sm
"
>
  <div className="flex items-center gap-2">
    <div
      className="
      w-3 h-3
      rounded-full
      bg-cyan-500
    "
    />
    Anak Anda
  </div>

  <div className="flex items-center gap-2">
    <div
      className="
      w-5
      border-t-2
      border-dashed
      border-gray-400
    "
    />
    Median WHO
  </div>
</div>

<div
  style={{
    width: "100%",
    height: 450,
  }}
>
  <ResponsiveContainer width="100%" height="100%">

    <LineChart data={chartData}>

      <CartesianGrid
        vertical={false}
        stroke="#E5E7EB"
      />

      <XAxis
        dataKey="age"
      />

      <YAxis />

      <Tooltip />

      <Line
        type="monotone"
        dataKey={
          chartType === "weight"
            ? "whoWeight"
            : "whoHeight"
        }
        stroke="#CBD5E1"
        strokeDasharray="5 5"
        strokeWidth={2}
        dot={false}
      />

      <Line
        type="monotone"
        dataKey={
          chartType === "weight"
            ? "weight"
            : "height"
        }
        stroke="#2E97BD"
        strokeWidth={3}
      />

    </LineChart>

  </ResponsiveContainer>
</div>

</div>

      {/* RIWAYAT */}

      <div className="
        bg-white
        rounded-2xl
        p-6
        shadow-sm
        border
      ">
        <h2 className="
          text-xl
          font-bold
          mb-5
        ">
          Riwayat Pertumbuhan
        </h2>

        <div className="space-y-3">

          {growthHistory.map(
            (item) => (
              <div
                key={item.id}
                className="
                  border
                  rounded-xl
                  p-4
                  flex
                  justify-between
                "
              >
                <div>
                  <p className="font-medium">
                    Usia
                    {" "}
                    {item.age_month}
                    {" "}
                    bulan
                  </p>

                  <p className="
                    text-sm
                    text-gray-500
                  ">
                    {
                      new Date(
                        item.created_at
                      )
                      .toLocaleDateString()
                    }
                  </p>
                </div>

                <div className="
                  text-right
                ">
                  <p>
                    BB:
                    {" "}
                    {item.weight}
                    kg
                  </p>

                  <p>
                    TB:
                    {" "}
                    {item.height}
                    cm
                  </p>
                </div>
              </div>
            )
          )}

        </div>
      </div>

    </div>
  );
}