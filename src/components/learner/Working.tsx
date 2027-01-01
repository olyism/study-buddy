import { useRef } from "react";
import { useText } from "../../i18n/Language";
import { useWork } from "./work";
import { Undo } from "../ui/icons";
import s from "./exercise.module.css";

export function Working() {
  const tr = useText();
  const { lines, setLines, bounds, setBounds, type, setType, text, setText } =
    useWork();
  const drawing = useRef<number | null>(null);
  return (
    <div className={s.pad}>
      <div className={s.tools}>
        <strong>{tr("My working")}</strong>
        <button type="button" onClick={() => setType(!type)}>
          {type ? tr("Draw") : tr("Type instead")}
        </button>
        {!type && (
          <button
            type="button"
            disabled={!lines.length}
            onClick={() => setLines((old) => old.slice(0, -1))}
          >
            <Undo width={18} />
            {tr("Undo")}
          </button>
        )}
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        hidden={!type}
        aria-label={tr("Type your working")}
        rows={4}
      />
      <div className={s.paper} hidden={type}>
        <svg
          viewBox={bounds}
          preserveAspectRatio="xMinYMin meet"
          role="img"
          aria-label={tr("Draw your working here")}
          onPointerDown={(e) => {
            if (drawing.current !== null) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drawing.current = e.pointerId;
            // Keep handwriting proportional when a hint or the keyboard resizes the pad.
            // Include any new space in the drawing area before starting a stroke.
            const svg = e.currentTarget;
            const scale = svg.getScreenCTM()!.a;
            setBounds(
              `0 0 ${svg.clientWidth / scale} ${svg.clientHeight / scale}`,
            );
            const { x, y } = point(e);
            setLines((l) => [...l, "M" + x + " " + y + "l.1 .1"]);
          }}
          onPointerMove={(e) => {
            if (e.pointerId !== drawing.current) return;
            const { x, y } = point(e);
            setLines((l) => [...l.slice(0, -1), l.at(-1) + "L" + x + " " + y]);
          }}
          onLostPointerCapture={() => (drawing.current = null)}
        >
          {lines.map((line, i) => (
            <path
              key={i}
              d={line}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              strokeWidth={2}
            />
          ))}
        </svg>
      </div>
      <small>{tr("Cleared when you leave this question.")}</small>
    </div>
  );
}
function point(e: React.PointerEvent<SVGSVGElement>) {
  return new DOMPoint(e.clientX, e.clientY).matrixTransform(
    e.currentTarget.getScreenCTM()!.inverse(),
  );
}
