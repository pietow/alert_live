import { useState, type ReactNode } from "react";


type Props = {
  type?: string;
  heading: string;
  children: ReactNode;
  closable?: boolean;
  onClose?: () => void;
};

export function Alert({
  type = "information",
  heading,
  children,
  closable,
  onClose,
}: Props) {
  const [visible, setVisible] = useState(true);
  if (!visible) {
    return null;
  }
  function handleCloseClick() {
    setVisible(false);
    if (onClose) {
      onClose();
    }
  }
  return (
    <div className={`inline-flex felx-col text-left p-3 rounded-md border border-transparent ${type === "warning" ?"text-amber-900" : "text-teal-900"}`}>
      <div className="mb-1 flex items-center">
        <span className="w-7"
          role="img"
          aria-label={type === "warning" ? "Warning" : "Information"}
        >
          {type === "warning" ? "⚠" : "ℹ️"}
        </span>
        <span className="font-bold">{heading}</span>
        {closable && (
          <button className="ml-auto flex h-6 w-6 cursor-pointer items-center justify-center border-none bg-transparent p-0" aria-label="Close" onClick={handleCloseClick}>
            <span role="img" aria-label="Close">
              ❌
            </span>
          </button>
        )}
      </div>
      <div className="ml-7 pr-5 text-black">{children}</div>
    </div>
  );
}

