f=require('fs'),i=f.readdirSync('/input')[0],
f.writeFileSync('/output/'+i.replace(/..$/,'out'),f.readFileSync('/input/'+i,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,i=>i.length+i[0]))