import { execSync } from 'child_process';

const PORT = 5173;

function killProcessesOnPort(port) {
  console.log(`[dev-clean] Checking for processes on port ${port}...`);

  if (process.platform === 'win32') {
    try {
      const netstat = execSync(`netstat -ano | findstr :${port}`).toString();
      const pids = new Set();
      netstat
        .trim()
        .split('\n')
        .forEach((line) => {
          const parts = line.trim().split(/\s+/);
          const pid = parts[parts.length - 1];
          if (pid && /^\d+$/.test(pid) && pid !== '0') {
            pids.add(pid);
          }
        });

      if (pids.size === 0) {
        console.log(`[dev-clean] No active processes found on port ${port}.`);
        return;
      }

      pids.forEach((pid) => {
        try {
          console.log(`[dev-clean] Killing process with PID ${pid}...`);
          execSync(`taskkill /PID ${pid} /F`);
          console.log(`[dev-clean] Successfully killed process ${pid}.`);
        } catch (e) {
          // Ignore "process not found" error, as it may have been killed already.
          if (!e.message.includes('not found')) {
            console.error(
              `[dev-clean] Failed to kill process ${pid}: ${e.message}`
            );
          }
        }
      });
    } catch (e) {
      // `findstr` exits with code 1 if no match is found, which is normal.
      if (e.status === 1) {
        console.log(
          `[dev-clean] No processes found on port ${port}. Port is free.`
        );
      } else {
        console.error(
          `[dev-clean] Error finding processes on Windows: ${e.message}`
        );
      }
    }
  } else {
    // For macOS and Linux
    try {
      const pids = execSync(`lsof -ti :${port}`)
        .toString()
        .trim()
        .split('\n')
        .filter(Boolean);
      if (pids.length > 0) {
        execSync(`kill -9 ${pids.join(' ')}`);
        console.log(
          `[dev-clean] Successfully killed processes: ${pids.join(', ')}.`
        );
      }
    } catch (e) {
      // `lsof` exits with a non-zero status if no process is found.
      console.log(
        `[dev-clean] No processes found on port ${port}. Port is free.`
      );
    }
  }
}

console.log('[dev-clean] Running cleanup script...');
killProcessesOnPort(PORT);
console.log('[dev-clean] Cleanup finished.');
