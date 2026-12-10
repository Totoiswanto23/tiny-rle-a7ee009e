f=require('fs'),i=f.globSync('/input/*')[0];
f.writeFileSync('/output/'+i.slice(7,-2)+'out',(f.readFileSync(i)+'').replace(/^\d+\n|(.)\1*|\n/g,(m,c)=>c?m.length+c:m[1]?'':m))
