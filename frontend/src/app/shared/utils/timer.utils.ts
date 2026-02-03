export function getTimeElapsed(orderTime: number, currentTime: number, prepTimeMinutes: number): string {
  const elapsedMs = currentTime - orderTime;
  const targetMs = prepTimeMinutes * 60000;
  const remainingMs = targetMs - elapsedMs;
  
  if (remainingMs > 0) {
    const totalSeconds = Math.floor(remainingMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    if (minutes > 0) {
      return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    } else {
      return `${seconds} s`;
    }
  } else {
    const overtimeMs = Math.abs(remainingMs);
    const totalSeconds = Math.floor(overtimeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    if (minutes > 0) {
      return `+${minutes}:${seconds.toString().padStart(2, '0')}`;
    } else {
      return `+${seconds} s`;
    }
  }
}

export function isOvertime(orderTime: number, currentTime: number, prepTimeMinutes: number): boolean {
  const elapsedMs = currentTime - orderTime;
  const targetMs = prepTimeMinutes * 60000;
  return elapsedMs > targetMs;
}

export function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}
