import { useState } from "react";
import {
  AlertHistorySheet,
  type AlertEvent,
} from "./components/AlertHistorySheet";
import "./App.css";

// Sample data — in the real app this comes from the sensor's alert config + event log.
const SENSOR_NAME = "Aqua";

const ACTIVE_ALERT: AlertEvent = {
  id: "active-1",
  title: "Aqua hit 300°",
  timestamp: "June 1, 3:54 PM",
  direction: "high",
};

const RECENT_ALERTS: AlertEvent[] = [
  { id: "1", title: "Aqua hit 300°", timestamp: "June 1, 3:54 PM", direction: "high" },
  { id: "2", title: "Aqua hit 264°", timestamp: "June 1, 3:54 PM", direction: "high" },
  { id: "3", title: "Aqua hit 118°", timestamp: "June 1, 3:54 PM", direction: "low" },
  { id: "4", title: "Aqua hit 118°", timestamp: "June 1, 3:54 PM", direction: "low", tag: "-20°" },
];

export default function App() {
  const [open, setOpen] = useState(true);

  return (
    <div className="page">
      <div className="page__sensor">
        <p className="page__eyebrow">Sensor</p>
        <h1 className="page__name">{SENSOR_NAME}</h1>
        <p className="page__reading">300°</p>
        <button className="page__view-alerts" onClick={() => setOpen(true)}>
          View alert
        </button>
      </div>

      <AlertHistorySheet
        open={open}
        activeAlert={ACTIVE_ALERT}
        recentAlerts={RECENT_ALERTS}
        summary={`You'll be notified if ${SENSOR_NAME} goes above 190°. Set until July 15, 2026.`}
        onClose={() => setOpen(false)}
        onEdit={() => {
          // Hook this up to your existing "Create / Edit alert" sheet.
          alert("Open the edit-alert sheet here.");
        }}
      />
    </div>
  );
}
