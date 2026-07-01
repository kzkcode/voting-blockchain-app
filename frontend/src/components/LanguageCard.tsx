type Props = {
  name: string;
  icon: string;
  selected: boolean;
  disabled: boolean;
  onClick: () => void;
};

export const LanguageCard = ({
  name,
  icon,
  selected,
  disabled,
  onClick,
}: Props) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex flex-col items-center
        p-5
        rounded-2xl
        border
        transition-all
        shadow-sm

        ${
          selected
            ? "border-blue-500 bg-blue-50 scale-105"
            : "border-gray-200 bg-white hover:shadow-md hover:border-blue-300"
        }

        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
    >
      <img
        src={icon}
        alt={name}
        className="w-12 h-12 object-contain mb-3"
      />

      <span className="font-medium">
        {name}
      </span>
    </button>
  );
};