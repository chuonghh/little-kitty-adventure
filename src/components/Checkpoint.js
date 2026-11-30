export function isTouching(position,target,radius=1){return Math.hypot(position.x-target.x,position.z-target.z)<radius}
