import {build} from 'esbuild';import fs from 'fs';
const r=await build({entryPoints:['src/main.js'],bundle:true,minify:true,write:false,format:'iife',loader:{'.jpg':'dataurl'},legalComments:'inline'});
const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script'),css=fs.readFileSync('src/style.css','utf8');
const html=fs.readFileSync('src/template.html','utf8').replace('<!--CSS-->',()=>`<style>${css}</style>`).replace('<!--JS-->',()=>`<script>${js}</script>`);
fs.mkdirSync('docs',{recursive:true});fs.writeFileSync('docs/index.html',html);fs.writeFileSync('index.html',html);fs.copyFileSync('public/manifest.json','manifest.json');fs.copyFileSync('public/icon.png','icon.png');for(const f of['icon180.png','sw.js'])fs.copyFileSync('public/'+f,f);fs.cpSync('src/img','docs/img',{recursive:true});fs.cpSync('src/img','img',{recursive:true});fs.cpSync('public','docs',{recursive:true});console.log((html.length/1024|0)+' KB');
