import { useEffect, useState } from "react";

const Checking = () => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const handleInteraction = () => {
    setIsActive(true);
    setSeconds(0);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    if (seconds >= 10) {
      setIsActive(false);
    }
  }, [seconds]);

  return (
    <div
      onClick={handleInteraction}
      style={{
        border: "2px solid #333",
        padding: "20px",
        textAlign: "center",
        cursor: "pointer",
        width: "300px",
        margin: "20px auto",
      }}
    >
      <p>Seconds: {seconds}</p>
      {isActive ? (
        <p> User is Online Now.</p>
      ) : (
        seconds >= 10 && <p> You seem inactive</p>
      )}
      <button onClick={handleInteraction}>Click me</button>
    </div>
  );
};

const SocialIndicator=()=>{
  const [isOnline,setIsOnline]=useState(false);
  const [lastSeenSeconds,setLastSeenSeconds]=useState(0);

  const onlineActive=()=>{
    setIsOnline(true);
    setLastSeenSeconds(0);
  };

  const offlineActive=()=>{
    setIsOnline(false);
  }

  useEffect(()=>{
    if(!isOnline){
      let interval= setInterval(() => {
        setLastSeenSeconds((prev)=>prev+1);
      }, 1000);

      return()=> clearInterval(interval);
    }
  },[isOnline])

  return(
    <div>
      {isOnline ? (
        <p>User is Online Now.</p>
      ) : (
        <p>User is offline for ${lastSeenSeconds} seconds.</p>
      )}
      <button onClick={onlineActive}>Online</button>
      <button onClick={offlineActive}>Offline</button>
    </div>
  )
}

// export default Checking;
export default SocialIndicator;