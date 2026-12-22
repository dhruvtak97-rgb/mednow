let ioInstance = null;

function initSocket(server, corsOrigin) {
  const { Server } = require("socket.io");
  ioInstance = new Server(server, {
    cors: { origin: corsOrigin, methods: ["GET", "POST"] },
  });

  ioInstance.on("connection", (socket) => {
    // Clients join a room per order/pharmacy/rider so updates only go to who needs them.
    socket.on("join:order", (orderId) => socket.join(`order:${orderId}`));
    socket.on("join:pharmacy", (pharmacyId) => socket.join(`pharmacy:${pharmacyId}`));
    socket.on("join:rider", (riderId) => socket.join(`rider:${riderId}`));

    // Rider app streams GPS pings; broadcast to whoever is tracking that order.
    socket.on("rider:location", ({ orderId, coordinates }) => {
      if (orderId && coordinates) {
        ioInstance.to(`order:${orderId}`).emit("rider:location:update", coordinates);
      }
    });

    socket.on("disconnect", () => {});
  });

  return ioInstance;
}

function getIo() {
  if (!ioInstance) throw new Error("Socket.io not initialized yet");
  return ioInstance;
}

module.exports = { initSocket, getIo };
