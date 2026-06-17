import { useEffect } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BellIcon,
  CloseIcon,
} from "./icons";
import "./AlertHistorySheet.css";

/** Whether the reading crossed the HIGH threshold (over) or LOW threshold (under). */
export type AlertDirection = "high" | "low";

export interface AlertEvent {
  id: string;
  /** Headline, e.g. "Aqua hit 300°". */
  title: string;
  /** Human-readable time, e.g. "June 1, 3:54 PM". */
  timestamp: string;
  /** Drives the arrow icon + colour: "high" = hot/up, "low" = cold/down. */
  direction: AlertDirection;
  /** Optional trailing pill, e.g. "+8°" or "-20°" relative to the threshold. */
  tag?: string;
}

export interface AlertHistorySheetProps {
  open: boolean;
  /** The alert currently firing. Pass null/undefined when nothing is active. */
  activeAlert?: AlertEvent | null;
  /** Past alert events, newest first. */
  recentAlerts: AlertEvent[];
  /** Footer summary, e.g. "You'll be notified if Aqua goes above 190°. Set until July 15, 2026." */
  summary: string;
  onClose: () => void;
  onEdit: () => void;
}

function AlertIcon({ direction }: { direction: AlertDirection }) {
  const isHigh = direction === "high";
  return (
    <span className={`alert-row__icon alert-row__icon--${direction}`}>
      {isHigh ? <ArrowUpIcon /> : <ArrowDownIcon />}
    </span>
  );
}

/** A single alert line — shared by the active card and the recent list. */
function AlertRow({ alert }: { alert: AlertEvent }) {
  return (
    <>
      <AlertIcon direction={alert.direction} />
      <span className="alert-row__text">
        <span className="alert-row__title">{alert.title}</span>
        <span className="alert-row__time">{alert.timestamp}</span>
      </span>
    </>
  );
}

export function AlertHistorySheet({
  open,
  activeAlert,
  recentAlerts,
  summary,
  onClose,
  onEdit,
}: AlertHistorySheetProps) {
  // Close on Escape for keyboard users.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="sheet-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Alert history"
      onClick={onClose}
    >
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <header className="sheet__header">
          <h2 className="sheet__title">Alert history</h2>
          <button
            type="button"
            className="sheet__close"
            aria-label="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </header>

        <div className="sheet__body">
          {activeAlert && (
            <button
              type="button"
              className="active-card"
              onClick={onEdit}
            >
              <span className="active-card__label">Active now</span>
              <span className="alert-row">
                <AlertRow alert={activeAlert} />
              </span>
            </button>
          )}

          <section className="recent">
            <h3 className="recent__heading">Recent</h3>
            <ul className="recent__list">
              {recentAlerts.length === 0 && (
                <li className="recent__empty">No recent alerts</li>
              )}
              {recentAlerts.map((alert) => (
                <li key={alert.id} className="recent-item">
                  <span className="alert-row">
                    <AlertRow alert={alert} />
                  </span>
                  {alert.tag && (
                    <span className="alert-tag">{alert.tag}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <div className="summary-card">
            <div className="summary-card__row">
              <BellIcon />
              <p className="summary-card__text">{summary}</p>
            </div>
            <button
              type="button"
              className="summary-card__edit"
              onClick={onEdit}
            >
              Edit alert
            </button>
          </div>
        </div>

        <footer className="sheet__footer">
          <button type="button" className="cta" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
