// Checks that the app version is the same in index.html, host.html and version.json.
// The in-app update banner compares the running copy with version.json, so they must move together.
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
const v=JSON.parse(fs.readFileSync(path.join(root,'version.json'),'utf8')).version;let bad=false;
for(const f of ['index.html','host.html']){const m=fs.readFileSync(path.join(root,f),'utf8').match(/APP_VERSION='([^']+)'/);
  if(!m||m[1]!==v){bad=true;console.error(`${f}: APP_VERSION ${m&&m[1]} does not match version.json ${v}`)}}
if(bad)process.exit(1);console.log('Version '+v+' matches everywhere.');
