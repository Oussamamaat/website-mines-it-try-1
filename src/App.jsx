import { useState, useRef, useEffect } from "react";

export default function App() {
  const [phase, setPhase] = useState("start");
  const videoRef = useRef(null);

  // Pre-load the video so it's ready to play instantly
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, []);

  const handleStartClick = () => {
    const video = videoRef.current;
    if (video) {
      video.play().then(() => {
        // Video is actually playing — now hide the start image
        setPhase("video");
      });
    }
  };

  const handleVideoEnd = () => {
    setPhase("end");
  };

  return (
    <div style={styles.root}>
      {/* Video is ALWAYS rendered underneath, ready to go */}
      <video
        ref={videoRef}
        src="/transition.mp4"
        style={styles.layer}
        onEnded={handleVideoEnd}
        playsInline
        muted
        preload="auto"
      />

      {/* Start image sits ON TOP of the video */}
      {phase === "start" && (
        <img
          src="/start.png"
          alt="Start"
          style={{ ...styles.layer, cursor: "pointer", zIndex: 2 }}
          draggable={false}
          onClick={handleStartClick}
        />
      )}

      {/* End image sits ON TOP after video finishes */}
      {phase === "end" && (
        <img
          src="/end.png"
          alt="End"
          style={{ ...styles.layer, zIndex: 2 }}
          draggable={false}
        />
      )}
    </div>
  );
}

const styles = {
  root: {
    width: "100vw",
    height: "100vh",
    background: "#000",
    overflow: "hidden",
    position: "relative",
  },
  layer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    userSelect: "none",
  },
};
