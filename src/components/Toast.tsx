import { createContext, useContext, useState, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

const ToastContext = createContext<{ showToast: (message: string) => void } | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");

  const showToast = (next: string) => {
    setMessage(next);
    window.setTimeout(() => setMessage(""), 2800);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div className="fixed bottom-24 left-1/5 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/5 items-center gap-3 rounded-2xl border border-turquoise/50 bg-white/95 p-4 text-sm font-medium text-navy shadow-soft backdrop-blur md:bottom-6">
          <CheckCircle2 className="h-5 w-5 text-turquoise" />
          {message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}
