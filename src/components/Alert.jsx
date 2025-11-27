import React from "react";

const Alert = ({ type = "success", message, onClose  }) => {
  const baseClasses =
    "px-3 py-4  rounded-xl relative flex items-start space-x-3";
  const typeClasses = {
    success: "bg-green-200   border-green-400 text-green-500 ",
    info: "bg-blue-400   border-blue-200 text-white ",
    warning: "bg-yellow-400   border-yellow-200 text-white ",
    error: "bg-red-400   border-red-200 text-white ",
  };
  const classes = `${baseClasses} ${typeClasses[type] || typeClasses.info}`;
  return (
    <div className={classes}>
      <div className="flex-1">{message}</div>

      <button
        className="text-xl leading-none focus:outline-none"
        onClick={onClose}
      >
        x
      </button>
    </div>
  );
};

export default Alert;
