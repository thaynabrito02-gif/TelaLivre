const {app,BrowserWindow,desktopCapturer,session} = require('electron');
const path=require('path');

let mainWindow;

function createWindow(){
  mainWindow=new BrowserWindow({
    width:1440,
    height:900,
    minWidth:1000,
    minHeight:650,
    backgroundColor:'#080b12',
    title:'TelaLivre',
    autoHideMenuBar:true,
    webPreferences:{
      preload:path.join(__dirname,'preload.js'),
      contextIsolation:true,
      nodeIntegration:false,
      sandbox:true
    }
  });

  mainWindow.loadFile(path.join(__dirname,'app','index.html'));
}

app.whenReady().then(()=>{
  session.defaultSession.setDisplayMediaRequestHandler(async (request,callback)=>{
    try{
      const sources=await desktopCapturer.getSources({
        types:['screen'],
        thumbnailSize:{width:1,height:1},
        fetchWindowIcons:false
      });
      const source=sources[0];
      if(!source){
        callback({});
        return;
      }

      // O Electron captura a tela diretamente, sem abrir o seletor/barra de compartilhamento do Chrome.
      // O áudio é somente o áudio do sistema; microfone nunca é solicitado.
      callback({
        video:source,
        audio:process.platform==='win32' ? 'loopback' : undefined
      });
    }catch(error){
      console.error('TelaLivre Desktop - captura:',error);
      callback({});
    }
  });

  createWindow();

  app.on('activate',()=>{
    if(BrowserWindow.getAllWindows().length===0)createWindow();
  });
});

app.on('window-all-closed',()=>{
  if(process.platform!=='darwin')app.quit();
});
