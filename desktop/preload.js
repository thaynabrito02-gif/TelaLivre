const {contextBridge}=require('electron');

contextBridge.exposeInMainWorld('telaLivreDesktop',{
  isDesktop:true,
  platform:process.platform
});
