import cx from "classnames";

/**
 * CommonBtn is a reusable button component with customizable styles.
 * 
 * @param {Object} props - Properties passed to the component
 * @param {string} props.label - The text to display on the button
 * @param {function} props.onClick - Callback function to handle button click
 * @param {string} props.variant - Button style variant ('primary' or 'secondary')
 * @param {string} props.className - Additional class names to be applied
 * 
 * @example
 * <CommonBtn onClick={handleClick} label="Click Me" variant="secondary" className="extra-class" />
 */
const CommonBtn = ({ label, onClick, variant = "primary", className,loading=false }) => {
  return (
    <button
      onClick={onClick}
      className={cx(
        "w-full rounded-[75px] py-2 text-[14px] md:text-[16px] font-medium border",
        {
          "bg-[#141414] text-white border-[#141414]": variant === "primary",
          "bg-transparent text-[#141414] border-[#141414]": variant === "secondary",
        },
        className  // Ensure custom class names are applied correctly
      )}
    >
      {loading ? "Processing.." : label}
    </button>
  );
};

export default CommonBtn;

