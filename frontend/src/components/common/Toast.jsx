import { useApp } from "../../context/AppContext";

const Toast = () => {
  const { toast } = useApp();

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <div
        className={`rounded-2xl px-4 py-3 text-sm font-medium shadow-xl ${
          toast.type === "error"
            ? "bg-rose-500 text-white"
            : "bg-emerald-500 text-slate-950"
        }`}
      >
        {toast.message}
      </div>
    </div>
  );
};

export default Toast;
