import { Moon, Sun } from "lucide-react";
import OrdersPage from "./app/orders/pages/OrdersPage";
import logo from "./assets/logo.png";
import { useTheme } from "./theme/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <div className="w-full h-dvh bg-zinc-100 dark:bg-zinc-900 flex justify-center font-outfit">
        <div className="w-full max-w-7xl p-4">
          <div className="text-3xl font-bold mb-6 text-zinc-800 dark:text-zinc-200 flex justify-between items-center">
            <img src={logo} alt="OlaClick Logo" className="h-8" />
            <button
              onClick={toggleTheme}
              className="h-10 w-10 cursor-pointer rounded-lg border-2 border-zinc-400 dark:border-zinc-600 flex justify-center items-center hover:bg-zinc-100 dark:hover:bg-zinc-700 transition"
            >
              {theme === "dark" ? (
                <Sun className="dark:text-zinc-300" strokeWidth={2} size={20} />
              ) : (
                <Moon
                  className="dark:text-zinc-300 text-zinc-500"
                  strokeWidth={2}
                  size={20}
                />
              )}
            </button>
          </div>
          <OrdersPage />
        </div>
      </div>
    </>
  );
}

export default App;
