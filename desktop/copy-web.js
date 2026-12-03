const fs=require('fs');
const path=require('path');

const root=path.resolve(__dirname,'..');
const source=path.join(root,'index.html');
const targetDir=path.join(__dirname,'app');
const target=path.join(targetDir,'index.html');

if(!fs.existsSync(source)) throw new Error('index.html não encontrado na raiz do projeto.');
fs.mkdirSync(targetDir,{recursive:true});
fs.copyFileSync(source,target);
console.log('TelaLivre web copiado para o app desktop.');
