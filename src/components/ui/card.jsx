import React from "react";

export function Card({ children }) {
  return (
    <div className="p-6 max-w-sm bg-white rounded-2xl shadow-md border border-gray-200">
      {children}
    </div>
  );
}