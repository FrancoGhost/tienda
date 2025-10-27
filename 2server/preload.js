

const { contextBridge, ipcRenderer } = require('electron');



//consultaparatooltip

contextBridge.exposeInMainWorld("db", {
  consultar: async (query) => {
    return await ipcRenderer.invoke("consulta-db", query);
  }
});
//consulta para registrar
contextBridge.exposeInMainWorld("registrarconmarcadores", {
  consultar: async (query,valores) => {
    return await ipcRenderer.invoke("registrarconmarcadores", query,valores);
  }
});
//
contextBridge.exposeInMainWorld('cambiarhtml', {
    cambiar: (archivo,id) => {
        ipcRenderer.send('cambiarhtml', archivo,id);
    }
});
contextBridge.exposeInMainWorld("puntero", {
  puntero: async () => {
    return await ipcRenderer.invoke("puntero");
  }
});
