import { Howl } from "howler";
import { useEffect, useMemo, useRef, useState } from "react";
import { Beat } from "./components/Beat";
import { Pointer } from "./components/Pointer";

const App = () => {
  const firstSound = useMemo(() => new Howl({ src: ["assets/strong.mp3"] }), []);
  const secondSound = useMemo(() => new Howl({ src: ["assets/weak.mp3"] }), []);
  const internSound = useMemo(() => new Howl({ src: ["assets/weak.mp3"],volume: 0.1 }), []);
  const rotationInterval = useRef(null);
  const lastRotation = useRef(0);
  const [hasRythm, setHasRythm] = useState(false);
  const [duration, setDuration] = useState(1000);
  const [rotation, setRotation] = useState(0);
  const [rythmConfig, setRythmConfig] = useState([
    {
      value: 90,
      color: 'red',
      sound: firstSound
    },
    {
      value: 180,
      color: 'yellow',
      sound: secondSound
    },
    {
      value: 270,
      color: 'pink',
      sound: secondSound
    }
  ])
  const [interRythmConfig, setInternRythmConfig] = useState([
    // {
    //   value: 90,
    //   color: 'red',
    //   sound: firstSound
    // },
    // {
    //   value: 180,
    //   color: 'yellow',
    //   sound: secondSound
    // },
    // {
    //   value: 270,
    //   color: 'pink',
    //   sound: secondSound
    // }
  ])

  useEffect(() => {
    if (!hasRythm) {
      clearInterval(rotationInterval.current);
      return;
    }
  
    const startTime = performance.now();
  
    rotationInterval.current = setInterval(() => {
      const elapsedTime = performance.now() - startTime;
  
      const newRotation = ((elapsedTime % duration) / duration) * 360;
      setRotation(newRotation);
  
      if (elapsedTime % duration <= 5 && lastRotation.current >= (duration - 5)) {
        firstSound.play();
      }

      rythmConfig.forEach(item => {
        if (elapsedTime % duration >= (duration * item.value / 360) && lastRotation.current < (duration * item.value / 360)) {
          secondSound.play();
        }
      });

      interRythmConfig.forEach(item => {
        if (elapsedTime % duration >= (duration * item.value / 360) && lastRotation.current < (duration * item.value / 360)) {
          internSound.volume = 0.3;
          internSound.play();
        }
      });

      lastRotation.current = elapsedTime % duration;
    }, 0.00000000001);
  
    return () => {
      clearInterval(rotationInterval.current);
      rotationInterval.current = null;
    };
  }, [hasRythm, duration, firstSound, secondSound, rythmConfig, interRythmConfig, internSound]);

  return (
    <div>
      <button onClick={() => setHasRythm(!hasRythm)}>
        {hasRythm ? "Parar" : "Iniciar"}
      </button>
      <input
        type="range"
        min="1000"
        step={10}
        max="8000"
        value={duration}
        onChange={(e) => {
          setHasRythm(false);
          setDuration(e.target.value);
        }}
        style={{ width: "300px" }}
      />
      {rythmConfig.map((item, index) => {
        return <input
        type="range"
        min="30"
        step={30}
        max="330"
        value={item.value}
        onChange={(e) => {
          setHasRythm(false);
          setRythmConfig((prev) => 
            prev.map((newItem, mapIndex) => 
              mapIndex === index ? { ...newItem, value: e.target.value } : newItem
            )
          );
        }}
        style={{ width: "300px" }}
        />
      })}

      {interRythmConfig.map((item, index) => {
        return <input
        type="range"
        min="30"
        step={30}
        max="330"
        value={item.value}
        onChange={(e) => {
          setHasRythm(false);
          setInternRythmConfig((prev) => 
            prev.map((newItem, mapIndex) => 
              mapIndex === index ? { ...newItem, value: e.target.value } : newItem
            )
          );
        }}
        style={{ width: "300px" }}
        />
      })}
      <div style={{ position: "relative", width: "200px", height: "200px", borderRadius: "50%", border: "10px solid blue", margin: "auto" }}>
        <Pointer 
          duration={duration} 
          hasRythm={hasRythm} 
        />
      
        <Beat 
          hasRythm={hasRythm}
          value={0}
          color="red"
          currentRotation={rotation}
          circleRadius={105}
        />
        {
          rythmConfig.map((item) => {
            return <Beat 
              hasRythm={hasRythm}
              value={item.value}
              color={item.color}
              currentRotation={rotation}
              circleRadius={105}
            />
          })
        }
        <div style={{ position: "relative",top: "8%",zIndex: -10, width: "150px", height: "150px", borderRadius: "50%", border: "8px solid pink", margin: "auto" }}>
          {
            interRythmConfig.map((item) => {
              return <Beat 
                hasRythm={hasRythm}
                value={item.value}
                color={item.color}
                currentRotation={rotation}
                circleRadius={79}
              />
            })
          }
        </div>
      </div>
    </div>
  );
};

export default App;
