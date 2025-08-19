import React from 'react';
import { Tooltip } from 'react-tooltip';

const ReactTooltipComponent = () => {
  return (
    <Tooltip
      id="custom-tooltip"  // ID for the tooltip
      effect="solid"  // Solid background style for tooltip
      place="top"  // Position the tooltip above the target element
      delayHide={100}  // Delay before hiding the tooltip (in ms)
      delayShow={100}  // Delay before showing the tooltip (in ms)
      className="bg-red-900 text-white text-sm py-2 px-4 rounded-lg shadow-md"  // Tailwind classes for the tooltip
      arrowColor="transparent"  // Set color of arrow, or make it invisible
      multiLine={true}  // Allow tooltip to be multi-line
    />
  );
};

export default ReactTooltipComponent;
