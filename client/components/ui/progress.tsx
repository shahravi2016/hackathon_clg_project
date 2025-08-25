import React from "react";

export const Progress: React.FC<{ value?: number; className?: string }> = ({ value = 0, className = "" }) => {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={`w-full bg-gray-200 h-2 rounded ${className}`}> {/* ensure full width */}
      <div className="bg-indigo-600 h-2 rounded" style={{ width: `${pct}%` }} />
    </div>
  );
};

export default Progress;
