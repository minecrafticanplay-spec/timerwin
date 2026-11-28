const {app,BrowserWindow,powerSaveBlocker,Menu}=require('electron');
function create(){
  Menu.setApplicationMenu(null);
  const w=new BrowserWindow({width:420,height:640,backgroundColor:'#000',autoHideMenuBar:true,webPreferences:{backgroundThrottling:false}});
  w.loadFile('index.html');
}
app.whenReady().then(()=>{powerSaveBlocker.start('prevent-display-sleep');create()});
app.on('window-all-closed',()=>app.quit());
