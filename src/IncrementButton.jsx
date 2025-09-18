import React from "react";

const IncrementButton = React.memo(function IncrementButton({ onIncrement }) {
  console.log("🔄 Button rendered");
  return (
    <button
      onClick={onIncrement}
      className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl shadow-md transition"
    >
      ➕ Increment
    </button>
  );
});

export default IncrementButton;
