export interface CameraKeyframe {
  progress: number
  pos: [number, number, number]
  lookAt: [number, number, number]
}

export interface ChipKeyframe {
  progress: number
  rotation: [number, number, number]
  explode: number
  traceIntensity: number
  opacity: number
}

export const cameraKeyframes: CameraKeyframe[] = [
  { progress: 0, pos: [0, 2, 8], lookAt: [0, 0, 0] },
  { progress: 0.12, pos: [0, 2, 8], lookAt: [0, 0, 0] },
  { progress: 0.28, pos: [4, 3, 6], lookAt: [0, 0, 0] },
  { progress: 0.48, pos: [-3, 1, 5], lookAt: [0, 0.5, 0] },
  { progress: 0.72, pos: [0, 4, 7], lookAt: [0, 0, 0] },
  { progress: 0.88, pos: [0, 2.5, 4], lookAt: [0, 0.3, 0] },
  { progress: 1.0, pos: [0, 1, 2.5], lookAt: [0, 0.5, 0] },
]

export const chipKeyframes: ChipKeyframe[] = [
  { progress: 0, rotation: [0, 0, 0], explode: 0, traceIntensity: 0.2, opacity: 0 },
  { progress: 0.12, rotation: [0.1, 0.3, 0], explode: 0, traceIntensity: 0.3, opacity: 1 },
  { progress: 0.28, rotation: [0, 0.5, 0], explode: 0, traceIntensity: 0.5, opacity: 1 },
  { progress: 0.48, rotation: [0.3, 1.2, 0.1], explode: 0, traceIntensity: 1, opacity: 1 },
  { progress: 0.72, rotation: [0.5, 1.8, 0.2], explode: 0, traceIntensity: 0.8, opacity: 1 },
  { progress: 0.88, rotation: [0.6, 2.2, 0.2], explode: 0.6, traceIntensity: 1, opacity: 1 },
  { progress: 1.0, rotation: [0.7, 2.5, 0.2], explode: 0.8, traceIntensity: 1.2, opacity: 1 },
]

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]
}

function findKeyframePair<T extends { progress: number }>(
  keyframes: T[],
  progress: number,
): [T, T, number] {
  let start = keyframes[0]
  let end = keyframes[keyframes.length - 1]

  for (let i = 0; i < keyframes.length - 1; i++) {
    if (progress >= keyframes[i].progress && progress <= keyframes[i + 1].progress) {
      start = keyframes[i]
      end = keyframes[i + 1]
      break
    }
  }

  const range = end.progress - start.progress
  const t = range === 0 ? 0 : (progress - start.progress) / range
  return [start, end, t]
}

export function interpolateCamera(progress: number) {
  const [start, end, t] = findKeyframePair(cameraKeyframes, progress)
  return {
    pos: lerpVec3(start.pos, end.pos, t),
    lookAt: lerpVec3(start.lookAt, end.lookAt, t),
  }
}

export function interpolateChip(progress: number) {
  const [start, end, t] = findKeyframePair(chipKeyframes, progress)
  return {
    rotation: lerpVec3(start.rotation, end.rotation, t),
    explode: lerp(start.explode, end.explode, t),
    traceIntensity: lerp(start.traceIntensity, end.traceIntensity, t),
    opacity: lerp(start.opacity, end.opacity, t),
  }
}
