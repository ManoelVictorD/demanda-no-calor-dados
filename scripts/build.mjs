import {mkdirSync,cpSync,existsSync} from "node:fs";
mkdirSync("dist",{recursive:true});
for(const p of ["index.html","manifest.webmanifest","favicon.svg","robots.txt","sitemap.xml","src","data","public"]) if(existsSync(p)) cpSync(p,"dist/"+p,{recursive:true});
cpSync("public/.well-known","dist/.well-known",{recursive:true});
console.log("build OK em dist/");
