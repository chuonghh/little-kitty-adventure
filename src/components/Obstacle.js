export function obstacleCollision(x,z,obstacles,radius=.9){return obstacles.some(item=>Math.hypot(x-item.position.x,z-item.position.z)<radius)}
