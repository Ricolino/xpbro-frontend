interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage = ({
  message,
}: ErrorMessageProps) => {
  if (!message) {
    return null;
  }

  return (
    <div
      className="
        rounded-lg
        border
        border-rose-500/30
        bg-rose-500/10
        p-3
        text-sm
        text-rose-300
      "
      role="alert"
    >
      {message}
    </div>
  );
};
