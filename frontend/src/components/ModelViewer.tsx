import { Minus, Move3d, Plus, RotateCcw, Scissors } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { MODELS } from '../three/models';
import { Viewer } from '../three/viewer';

interface Props {
  id: string;
  name: string;
  /** Called when the browser cannot draw 3D, so the page can show the photo. */
  onUnavailable: () => void;
}

export default function ModelViewer({ id, name, onUnavailable }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const model = MODELS[id];
  const [open, setOpen] = useState(!!model.startOpen);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    // A fresh canvas each time: one whose graphics memory was released can't be reused.
    const canvas = document.createElement('canvas');
    canvas.className = 'block w-full h-full';
    stageRef.current!.append(canvas);
    const viewer = Viewer.create(canvas, model);
    if (!viewer) {
      canvas.remove();
      onUnavailable();
      return;
    }
    viewerRef.current = viewer;
    // Ctrl + wheel (and a trackpad pinch) zooms; a plain wheel still scrolls the page.
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      viewer.zoom(Math.exp(-event.deltaY * 0.01));
    };
    const onLost = () => viewerRef.current && onUnavailable();
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('webglcontextlost', onLost);
    return () => {
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('webglcontextlost', onLost);
      viewerRef.current = null;
      viewer.destroy();
      canvas.remove();
    };
  }, [model, onUnavailable]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    setTouched(true);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const other = [...pointers.current].find(([key]) => key !== event.pointerId)?.[1];
    if (other) {
      const before = Math.hypot(previous.x - other.x, previous.y - other.y);
      const after = Math.hypot(event.clientX - other.x, event.clientY - other.y);
      if (before > 0) viewerRef.current?.zoom(after / before);
    } else {
      viewerRef.current?.rotate(previous.x - event.clientX, event.clientY - previous.y);
    }
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  };
  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => pointers.current.delete(event.pointerId);

  const onKeyDown = (event: KeyboardEvent) => {
    const viewer = viewerRef.current;
    const moves: Record<string, () => void> = {
      ArrowLeft: () => viewer?.rotate(25, 0),
      ArrowRight: () => viewer?.rotate(-25, 0),
      ArrowUp: () => viewer?.rotate(0, -20),
      ArrowDown: () => viewer?.rotate(0, 20),
      '+': () => viewer?.zoom(1.2),
      '=': () => viewer?.zoom(1.2),
      '-': () => viewer?.zoom(1 / 1.2),
    };
    if (!moves[event.key]) return;
    event.preventDefault();
    setTouched(true);
    moves[event.key]();
  };

  const tool = 'w-10 h-10 inline-flex items-center justify-center text-ink hover:text-green hover:bg-paper transition-colors';

  return (
    <div className="absolute inset-0 fade-in">
      <div
        ref={stageRef}
        tabIndex={0}
        role="img"
        aria-label={`3D model of ${name}. Drag or use the arrow keys to turn it, plus and minus to zoom.`}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y focus-visible:-outline-offset-4"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onKeyDown={onKeyDown}
      />
      <p className={`absolute left-3 top-3 sm:left-4 sm:top-4 inline-flex items-center gap-2 text-[14px] text-ink-soft pointer-events-none transition-opacity duration-500 ${touched ? 'opacity-0' : ''}`}>
        <Move3d className="w-4 h-4" aria-hidden="true" /> Drag to turn
      </p>
      <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 flex items-end justify-between gap-3 pointer-events-none">
        {model.section ? (
          <button
            type="button"
            aria-pressed={open}
            onClick={() => {
              viewerRef.current?.setOpen(!open);
              setOpen(!open);
            }}
            className={`btn btn-sm pointer-events-auto ${open ? 'btn-primary' : 'btn-outline'}`}
          >
            <Scissors className="w-4 h-4" aria-hidden="true" /> {open ? 'Close' : 'Cut open'}
          </button>
        ) : (
          <span />
        )}
        <div className="pointer-events-auto flex rounded-lg border border-line bg-white overflow-hidden">
          <button type="button" className={tool} aria-label="Zoom out" onClick={() => viewerRef.current?.zoom(1 / 1.3)}><Minus className="w-4 h-4" /></button>
          <button type="button" className={tool} aria-label="Zoom in" onClick={() => viewerRef.current?.zoom(1.3)}><Plus className="w-4 h-4" /></button>
          <button type="button" className={tool} aria-label="Reset view" onClick={() => viewerRef.current?.reset()}><RotateCcw className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  );
}
