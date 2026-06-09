import React from "react";
import { useTimer } from "react-timer-hook";

function MyTimer({ expiryTimestamp }) {
  const {
    seconds,
    minutes,
    hours,
    days,
    isRunning,
    start,
    pause,
    resume,
    restart,
  } = useTimer({
    expiryTimestamp,
    onExpire: () => console.warn("onExpire called"),
  });

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ marginTop: "25px" }}>
        <ul className="mt-0">
          <li>
            <div className="box">{days}</div>
            <p>Days</p>
          </li>
          <li>
            <div className="box">{hours}</div>
            <p>Hours</p>

          </li>
          <li>
            <div className="box">{minutes}</div>
            <p>Minutes</p>

          </li>

          <li>
            <div className="box">{seconds}</div>
            <p>Seconds</p>

          </li>

        </ul>
      </div>
    </div>
  );
}

export default function Timer({ dateString }) {
  const time = new Date(dateString).toLocaleString('en-US', {
    timeZone: "Europe/London"
  });;
  const date = new Date(time);
  return (
    <div>
      <MyTimer expiryTimestamp={date} />
    </div>
  );
}
