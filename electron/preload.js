const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("markettillDesktop", {
  isDesktop: true,
  platform: process.platform,
});
