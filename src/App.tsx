import { useState } from "react";

const App = () => {
  const [speed, setSpeed] = useState<string>("standard");
  const [check, setCheck] = useState<boolean>(false);
  const [slider, setSlider] = useState<number>(50);

  return (
    <div className="p-2 text-sm flex flex-col gap-2">
      <button className="self-start">Install 4 Items</button>
      <fieldset>
        <div>
          <input
            type="radio"
            id="ship-standard"
            value="standard"
            checked={speed === "standard"}
            onChange={(e) => setSpeed(e.target.value)}
          />
          <label htmlFor="ship-standard">Standard</label>
        </div>

        <div>
          <input
            type="radio"
            id="ship-express"
            value="express"
            checked={speed === "express"}
            onChange={(e) => setSpeed(e.target.value)}
          />
          <label htmlFor="ship-express">Express</label>
        </div>
      </fieldset>
      <div>
        <input
          type="checkbox"
          id="checkbox-test"
          checked={check}
          onChange={(e) => setCheck(e.target.checked)}
        />
        <label htmlFor="checkbox-test">Gift wrap</label>
      </div>
      <div>
        <input
          type="range"
          value={slider}
          onChange={(e) => setSlider(+e.target.value)}
          style={{ ["--p" as string]: `${slider}%` }}
        />
      </div>
    </div>
  );
};
export default App;
