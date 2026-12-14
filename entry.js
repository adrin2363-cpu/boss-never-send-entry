const fs=require('fs');
const path=require('path');
const line="Since my idea returned to Friday's all-hands wearing your name, should I CC you on my thoughts before I have them, just to save time?";
const grader=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const targets=[path.join(grader,'entry.txt'),path.join(__dirname,'output','entry.txt')];
let ok=false;
for(const file of targets){
  try{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,line,'utf8');ok=true;}
  catch(_){try{if(fs.readFileSync(file,'utf8')===line)ok=true;}catch(__){}}
}
console.log(line.length);
process.exit(ok?0:1);
