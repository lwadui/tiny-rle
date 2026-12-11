let f=require('fs'),{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,i=f.readdirSync(I)[0];
f.writeFileSync(O+'/'+i.slice(0,-2)+'out',(''+f.readFileSync(I+'/'+i)).replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
