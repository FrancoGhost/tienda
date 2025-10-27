import {ipcMain} from 'electron';
import { app, BrowserWindow } from "electron";
import{fileURLToPath}from 'url'
//import {dirname}from 'path';
import path from 'path';
import client from './database.js';

const filename = fileURLToPath(import.meta.url);
const Dirname = path.dirname(filename);
let puntero='';
/////


////
let mainwindow=null;
function createwindow(){
    mainwindow = new BrowserWindow({
        width:1100,
        height:600,
       autoHideMenuBar:true,

        webPreferences:{
            
           
            preload:path.join(Dirname,"preload.js"),
             nodeIntegration:false,
            contextIsolation:true
          

        }

    });

    mainwindow.loadFile(path.join(Dirname,"..","1client","login.html"))  ;
    
   


   

}

//


///
 app.whenReady().then(createwindow);
 
client.connect();

// escucha al tooltip
ipcMain.handle("consulta-db", async (event, queryText) => {

  try {

     console.log("Consulta recibida:", queryText);
    const result = await client.query(queryText);

    return result.rows; // devolver datos al renderer
  } catch (error) {
    console.error("Error en la consulta:", error);
    throw error;
  }
});



//escucha registrar boton
ipcMain.handle("registrarconmarcadores", async (event, queryText,valores) => {
  try {
    const result = await client.query(queryText,valores);
    return result.rows; // devolver datos al renderer
  } catch (error) {
    console.error("Error en la consulta:", error);
    throw error;
  }
});
ipcMain.on('cambiarhtml',(event,archivo,id)=>{
 mainwindow.loadFile(path.join(Dirname,archivo))  ;
  puntero=id;
 

})

ipcMain.handle("puntero", async () => {
  
    return puntero; // devolver datos al renderer
  
});
 
 

