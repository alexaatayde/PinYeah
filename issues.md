# Issues

## 1. ConveyorModel — animation stutters / displaces only on data refresh

**Status:** Open

**Symptom:** The conveyor belt tread plates and pineapple items appear to jump/update only once per second instead of animating smoothly at 60fps.

**Root cause:** The animation is created inside a React `useEffect` attached to a `react-konva` `<Layer ref={layerRef}>`. Every time the parent component re-renders (every 2s when `data` prop changes from the poll), react-konva diffs the declarative JSX tree and may recreate the `Layer` node. When the Layer is recreated, the `Konva.Animation` attached to the old layer instance is orphaned — it's running on a detached node that no longer renders to the canvas.

**What was tried:**
- Moved `speed`, `width`, `lw` into refs to avoid the animation restarting on prop changes
- Changed `useEffect` deps to `[]` so the animation is created only once

Both failed because the root issue is react-konva's declarative reconciliation, not the effect dependency array.

**Proposed fix:** Separate the animated layer from React's render cycle. Create a second `Konva.Layer` imperatively in a `useEffect` (using the raw Konva API, not react-konva JSX). Add it to the Stage manually. All animated elements (belt treads, items, rollers) live in this imperative layer and bypass react-konva's reconciliation entirely. The declarative react-konva Layer handles only static/slow-changing elements (lane headers, bin outlines, labels, status bar).

```ts
// In useEffect, once:
const animLayer = new Konva.Layer();
stageRef.current.getStage().add(animLayer);
// Draw animated elements imperatively in the Animation callback
// Static elements stay in the react-konva <Layer>
```
