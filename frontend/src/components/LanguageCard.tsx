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
        flex
        flex-col
        items-center
        justify-center
        p-2
        sm:p-3
        md:p-5
        rounded-2xl
        border
        transition-all
        shadow-sm
        min-h-[72px]
        sm:min-h-[85px]
        md:min-h-[120px]

        ${
          selected
            ? `
              border-blue-500
              bg-blue-50
              scale-105
            `
            : `
              border-gray-200
              bg-white
              hover:shadow-md
              hover:border-blue-300
            `
        }

        ${
          disabled
            ? "opacity-50 cursor-not-allowed"
            : ""
        }
      `}
    >
      <img
        src={icon}
        alt={name}
        className="
          w-7
          h-7
          sm:w-8
          sm:h-8
          md:w-12
          md:h-12
          object-contain
          mb-1
          sm:mb-2
          md:mb-3
        "
      />

      <span
        className="
          text-[11px]
          sm:text-xs
          md:text-sm
          font-medium
          text-center
          leading-tight
        "
      >
        {name}
      </span>
    </button>
  );
};