f=require('fs'),i=f.readdirSync('/input')[0]
f.writeFileSync('/output/'+i.slice(0,-2)+'out',(f.readFileSync('/input/'+i)+'').replace(/\d+\n|(.)\1*/g,(m,b)=>b?m.length+b:''))