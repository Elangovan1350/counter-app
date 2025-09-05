import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {
  gsap.registerPlugin(useGSAP);

  const [count, setCount] = useState(0);
  const container = useRef();
  const { contextSafe } = useGSAP(() => {}, {
    scope: container,
    dependencies: [count],
  });

  const increaseCount = contextSafe(() => {
    const tl = gsap.timeline();
    tl.to("#countNumber", {
      yPercent: 100,
      opacity: 0.5,
      duration: 0.1,
      onComplete: () => {
        setCount(count + 1);
      },
    });

    tl.set("#countNumber", { yPercent: -100, opacity: 0.5 });
    tl.to("#countNumber", {
      yPercent: 0,
      opacity: 1,
      duration: 0.1,
    });
  });
  const resetCount = contextSafe(() => {
    const tl = gsap.timeline();

    tl.to("#countNumber", {
      yPercent: 100,
      opacity: 0.5,
      duration: 0.1,
      onComplete: () => {
        setCount(0);
      },
    });

    tl.set("#countNumber", { yPercent: -100, opacity: 0.5 });
    tl.to(
      "#countNumber",
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.1,
      },
      "<"
    );
  });
  const decreaseCount = contextSafe(() => {
    const tl = gsap.timeline();

    tl.to("#countNumber", {
      yPercent: -100,
      opacity: 0.5,
      duration: 0.1,
      onComplete: () => {
        setCount(count - 1);
      },
    });

    tl.set("#countNumber", { yPercent: 100, opacity: 0.5 });
    tl.to("#countNumber", {
      yPercent: 0,
      opacity: 1,
      duration: 0.1,
    });
  });
  return (
    <div className="flex justify-center items-center h-dvh" ref={container}>
      <div className="flex flex-col justify-center items-center gap-10">
        <h1 className="text-5xl font-bold ">Counter App</h1>
        <div className="overflow-y-hidden flex justify-center items-center ">
          <p
            id="countNumber"
            className={`text-5xl   font-semibold ${
              count > 0
                ? "text-green-400"
                : count < 0
                ? "text-red-400"
                : "text-black"
            } `}
          >
            {count}
          </p>
        </div>

        <div className="flex justify-center items-center gap-5">
          <button
            className="outline-2 py-3 px-5 rounded-lg text-xl"
            onClick={increaseCount}
          >
            Increase
          </button>
          <button
            className="outline-2 py-3 px-5 rounded-lg text-xl"
            onClick={resetCount}
          >
            Reset
          </button>
          <button
            className="outline-2 py-3 px-5 rounded-lg text-xl"
            onClick={decreaseCount}
          >
            Decrease
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
