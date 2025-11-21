import { useEffect, useState } from "react";
import { FaDiceFive } from "react-icons/fa6";

function App() {
  const [advice, setAdvice] = useState({});
  const [loading, setLoading] = useState(false);

  const getAdvice = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://api.adviceslip.com/advice");
      const data = await res.json();
      setAdvice(data.slip);
    } catch (error) {
      console.log("Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAdvice();
  }, []);

  return (
    <section className="flex flex-col justify-center items-center h-screen gap-6">
      <div className="bg-[#2f3542] sm:w-md h-auto flex flex-col items-center rounded-xl p-6 sm:p-8 gap-6 relative shadow-sm mx-4">
        <span className="text-green-300 font-semibold text-xs sm:text-sm tracking-[3px]">
          ADVICE #{advice.id}
        </span>

        <p className="text-[#c7e3ed] text-lg sm:text-2xl text-center font-semibold">
          {loading || !advice ? (
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#c7e3ed]"></div>
          ) : (
            `"${advice.advice}"`
          )}
        </p>

        <img
          src="/images/pattern-divider-desktop.svg"
          alt="divider"
          className="w-full py-6"
        />
      </div>

      <button
        onClick={getAdvice}
        className="p-2.5 sm:p-4.5 rounded-full bg-[#6ef28f] hover:bg-[#6ef28f] shadow-lg hover:shadow-[0_0_15px_4px_rgba(34,197,94,0.6)] transition-transform transform hover:scale-110 cursor-pointer -mt-13 sm:-mt-15 z-10"
      >
        <FaDiceFive className="text-3xl" />
      </button>
    </section>
  );
}

export default App;
