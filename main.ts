import f from'fs';
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env;
f.mkdirSync(o,{recursive:!0});f.readdirSync(i).map(n=>n.endsWith`.in`&&f.writeFileSync(o+'/'+n.slice(0,-2)+'out',(''+f.readFileSync(i+'/'+n)).replace(/\d|\r|(.)\1*/g,(s,c)=>c?s.length+c:'').trim()+'\n'))
