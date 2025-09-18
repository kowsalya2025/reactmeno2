import { useState, useCallback } from "react";
import IncrementButton from "./IncrementButton";

export default function App() {
  const [count, setCount] = useState(0);

  // ✅ useCallback to memoize the increment function
  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">🔢 Counter App</h1>

      <p className="text-5xl font-extrabold">{count}</p>

      {/* Memoized Button */}
      <IncrementButton onIncrement={handleIncrement} />

      {/* Extra button to test re-render */}
      <button
        onClick={() => console.log("Another action triggered")}
        className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm"
      >
        Test Re-render
      </button>
    </div>
  );
}

