export interface FrameTask {
  /** Runs the task on the next frame. Extra calls before that frame do nothing. */
  wake: () => void;
  stop: () => void;
}

/** A task that runs once per wake. To animate, it calls wake() again from inside. */
export function frameTask(run: (now: number) => void): FrameTask {
  let id = 0;
  return {
    wake() {
      if (id) return;
      id = requestAnimationFrame((now) => {
        id = 0;
        run(now);
      });
    },
    stop() {
      cancelAnimationFrame(id);
      id = 0;
    },
  };
}
