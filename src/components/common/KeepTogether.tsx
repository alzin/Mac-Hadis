import { Fragment } from "react";

interface IKeepTogetherProps {
  text: string;
  phrases: string[];
}

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Renders `text` with every occurrence of `phrases` wrapped in a no-wrap span,
 * so Japanese copy never breaks inside them (e.g. "ハディズ" / "へ") on narrow screens.
 */
const KeepTogether = ({ text, phrases }: IKeepTogetherProps) => {
  if (!phrases.length) return <>{text}</>;
  const pattern = new RegExp(`(${phrases.map(escapeRegExp).join("|")})`);
  return (
    <>
      {text.split(pattern).map((part, index) =>
        phrases.includes(part) ? (
          <span key={index} className="inline-block whitespace-nowrap">
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        )
      )}
    </>
  );
};

export default KeepTogether;
