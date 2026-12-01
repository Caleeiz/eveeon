if (typeof window !== "undefined") {
  const originalWarn = console.warn;

  console.warn = (...args: unknown[]) => {
    const message = args
      .map((value) => String(value))
      .join(" ");

    if (
      message.includes("THREE.Clock") &&
      message.includes("deprecated")
    ) {
      return;
    }

    originalWarn(...args);
  };
}
