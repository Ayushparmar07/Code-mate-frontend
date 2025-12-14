import { useEffect } from "react";

export const useSocket = (socket, handlers) => {
  useEffect(() => {
    // Register all socket event handlers
    Object.entries(handlers).forEach(([event, handler]) => {
      socket.on(event, handler);
    });

    // Cleanup on unmount
    return () => {
      Object.keys(handlers).forEach((event) => {
        socket.off(event);
      });
    };
  }, [socket, handlers]);
};
