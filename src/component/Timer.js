import { useEffect } from "react";

export default function Timer({ time, dispatch }) {
  const mins = Math.floor(time / 60);
  const seconds = time % 60;
  useEffect(
    function () {
      const id = setInterval(() => {
        dispatch({ type: "clockTest" });
      }, 1000);
      return () => clearInterval(id);
    },

    [dispatch]
  );
  return (
    <div className="timer">
      {mins < 10 && "0"}
      {mins}:{seconds < 10 && "0"}
      {seconds}
    </div>
  );
}
