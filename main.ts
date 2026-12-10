r=require('fs'),i=r.readdirSync('/input')[0],r.writeFileSync('/output/'+i.replace(/in$/,'out'),r.readFileSync('/input/'+i,'utf8').replace(/^\d+\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
