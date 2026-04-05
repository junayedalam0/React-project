import { useReducer } from "react";

function TrafficLight() {
  const initialState = { color: "red" };

  const reducer = (state, action) => {
    if (action.type === "NEXT") {
      if (state.color === "red") {
        return { color: "yellow" };
      } else if (state.color === "yellow") {
        return { color: "green" };
      } else {
        return { color: "red" };
      }
    }

    if (action.type === "RESET") {
      return initialState;
    }
    return state;
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1> Traffic Light </h1>

      {/* Lights */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          margin: "30px 0",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: state.color === "red" ? "#ff4444" : "#666",
          }}
        />
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: state.color === "yellow" ? "#ffdd44" : "#666",
          }}
        />
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: state.color === "green" ? "#44ff44" : "#666",
          }}
        />
      </div>
      {/* Status */}
      <div
        style={{
          fontSize: "28px",
          color:
            state.color === "red"
              ? "#ff4444"
              : state.color === "yellow"
                ? "#ffdd44"
                : "#44ff44",
          margin: "20px 0",
        }}
      >
        {state.color.toUpperCase()} LIGHT
      </div>

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={() => dispatch({ type: "NEXT" })}
          style={{
            padding: "15px 30px",
            fontSize: "18px",
            margin: "10px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
          }}
        >
          Next Light
        </button>
        <button
          onClick={() => dispatch({ type: "RESET" })}
          style={{
            padding: "15px 30px",
            fontSize: "18px",
            margin: "10px",
            background: "#f44336",
            color: "white",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
          }}
        >
          Reset to Red
        </button>
      </div>
    </div>
  );
}

export default TrafficLight;
