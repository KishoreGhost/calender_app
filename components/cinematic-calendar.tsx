"use client";

import type { CSSProperties, MouseEvent } from "react";
import { startTransition, useEffect, useState } from "react";
import styles from "./cinematic-calendar.module.css";
import {
  buildMonthCells,
  formatMonthLabel,
  formatMonthName,
  getDaysInMonth,
  getMonthTheme,
  shiftMonth,
  startOfMonth,
  toDateKey,
  WEEKDAYS,
  type CalendarCell,
} from "@/lib/calendar";

const INITIAL_TILT = { x: -7, y: 10 };

export function CinematicCalendar() {
  const [isReady, setIsReady] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [activeMonth, setActiveMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [tilt, setTilt] = useState(INITIAL_TILT);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const monthCells = buildMonthCells(activeMonth);
  const theme = getMonthTheme(activeMonth.getMonth());
  const selectedKey = toDateKey(selectedDate);
  const sceneStyle = {
    "--tilt-x": `${tilt.x}deg`,
    "--tilt-y": `${tilt.y}deg`,
    "--accent": theme.accent,
    "--accent-soft": theme.accentSoft,
    "--glow": theme.glow,
    "--sky-top": theme.skyTop,
    "--sky-bottom": theme.skyBottom,
  } as CSSProperties;

  function handlePointerMove(event: MouseEvent<HTMLDivElement>) {
    if (isFocused) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const pointerX = (event.clientX - rect.left) / rect.width - 0.5;
    const pointerY = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: pointerY * -14 - 5,
      y: pointerX * 18,
    });
  }

  function handlePointerLeave() {
    if (!isFocused) {
      setTilt(INITIAL_TILT);
    }
  }

  function zoomIn() {
    setIsFocused(true);
    setTilt({ x: 0, y: 0 });
  }

  function zoomOut() {
    setIsFocused(false);
    setTilt(INITIAL_TILT);
  }

  function handleMonthChange(delta: number) {
    const nextMonth = shiftMonth(activeMonth, delta);

    startTransition(() => {
      setActiveMonth(nextMonth);
      setSelectedDate((current) => {
        const safeDay = Math.min(current.getDate(), getDaysInMonth(nextMonth));
        return new Date(nextMonth.getFullYear(), nextMonth.getMonth(), safeDay);
      });
    });
  }

  function handleDaySelect(cell: CalendarCell) {
    setSelectedDate(cell.date);

    if (!cell.inCurrentMonth) {
      startTransition(() => {
        setActiveMonth(startOfMonth(cell.date));
      });
    }
  }

  return (
    <main className={`${styles.scene} ${isReady ? styles.ready : ""} ${isFocused ? styles.focused : ""}`}>
      <div className={styles.backdropGlow} aria-hidden="true" />
      <div className={styles.mesh} aria-hidden="true" />

      <header className={styles.sceneHeader}>
        <p className={styles.kicker}>Calendar Assignment / Milestone 1</p>
        <h1>Wall calendar first, planning surface second.</h1>
        <p className={styles.summary}>
          The calendar lands like a physical object, then opens into a detail view without swapping to a library widget.
        </p>
      </header>

      <div className={styles.sceneFrame}>
        <div
          className={styles.calendarMount}
          style={sceneStyle}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          {!isFocused ? (
            <button type="button" className={styles.activateHitbox} onClick={zoomIn}>
              Zoom into calendar
            </button>
          ) : null}

          <div className={styles.hangingHardware} aria-hidden="true">
            <div className={styles.hook} />
            <div className={styles.coilRow}>
              {Array.from({ length: 20 }).map((_, index) => (
                <span key={index} className={styles.coil} />
              ))}
            </div>
          </div>

          <article className={styles.sheet}>
            <section className={styles.overviewPane}>
              <div className={styles.heroArt}>
                <div className={styles.heroGrain} />
                <div className={styles.heroGlow} />
                <div className={styles.heroPeakLarge} />
                <div className={styles.heroPeakSmall} />
                <div className={styles.heroRidge} />
                <div className={styles.heroFigure} />
                <div className={styles.heroRibbon} />
                <div className={styles.heroStamp}>
                  <span>{activeMonth.getFullYear()}</span>
                  <strong>{formatMonthName(activeMonth).toUpperCase()}</strong>
                </div>
              </div>

              <div className={styles.previewFooter}>
                <div className={styles.notesPreview}>
                  <p className={styles.sectionLabel}>Notes</p>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index} className={styles.noteLine} />
                  ))}
                </div>

                <div className={styles.miniCalendar}>
                  <div className={styles.miniWeekdays}>
                    {WEEKDAYS.map((day) => (
                      <span key={day}>{day.slice(0, 2)}</span>
                    ))}
                  </div>

                  <div className={styles.miniGrid}>
                    {monthCells.map((cell) => {
                      const miniClasses = [
                        styles.miniDay,
                        cell.inCurrentMonth ? "" : styles.outsideMiniDay,
                        cell.isToday ? styles.todayMiniDay : "",
                      ]
                        .filter(Boolean)
                        .join(" ");

                      return (
                        <span key={cell.key} className={miniClasses}>
                          {cell.dayNumber}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            <section className={styles.detailPane}>
              <div className={styles.detailHeader}>
                <div>
                  <p className={styles.sectionLabel}>Deep focus</p>
                  <h2>{formatMonthLabel(activeMonth)}</h2>
                  <p className={styles.detailSummary}>
                    Click-to-zoom keeps the physical presentation intact while exposing a fully custom date grid.
                  </p>
                </div>

                <div className={styles.headerActions}>
                  <button type="button" className={styles.navButton} onClick={() => handleMonthChange(-1)}>
                    Prev
                  </button>
                  <button type="button" className={styles.navButton} onClick={() => handleMonthChange(1)}>
                    Next
                  </button>
                  <button type="button" className={styles.closeButton} onClick={zoomOut}>
                    Overview
                  </button>
                </div>
              </div>

              <div className={styles.detailBody}>
                <aside className={styles.sidebar}>
                  <div className={styles.sidebarCard}>
                    <p className={styles.sectionLabel}>Selected date</p>
                    <strong className={styles.selectedDateLabel}>
                      {selectedDate.toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}
                    </strong>
                    <p className={styles.sidebarCopy}>
                      This single-date state is the base layer for the range selector that comes next.
                    </p>
                  </div>

                  <div className={styles.sidebarCard}>
                    <p className={styles.sectionLabel}>Queued next</p>
                    <div className={styles.featureList}>
                      <span>Range select</span>
                      <span>Inline notes</span>
                      <span>Page flip</span>
                    </div>
                  </div>
                </aside>

                <div className={styles.gridPanel}>
                  <div className={styles.weekdays}>
                    {WEEKDAYS.map((day) => (
                      <span key={day}>{day}</span>
                    ))}
                  </div>

                  <div className={styles.dayGrid}>
                    {monthCells.map((cell) => {
                      const isSelected = cell.key === selectedKey;
                      const dayClasses = [
                        styles.dayButton,
                        cell.inCurrentMonth ? "" : styles.outsideDay,
                        cell.isToday ? styles.todayDay : "",
                        isSelected ? styles.selectedDay : "",
                      ]
                        .filter(Boolean)
                        .join(" ");

                      return (
                        <button
                          type="button"
                          key={cell.key}
                          className={dayClasses}
                          onClick={() => handleDaySelect(cell)}
                          aria-pressed={isSelected}
                        >
                          <span>{cell.dayNumber}</span>
                          {cell.isToday ? <small>Today</small> : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </article>
        </div>

        <p className={styles.sceneHint}>
          {isFocused
            ? "Use Prev and Next to change months, select any date, then return to the overview stage."
            : "Tap the calendar to move from the display scene into the focused planning view."}
        </p>
      </div>
    </main>
  );
}
