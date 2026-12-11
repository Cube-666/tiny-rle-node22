f=require('fs'),[z]=f.readdirSync('/input'),
f.writeFileSync('/output/'+z.slice(0,-2)+'out',(f.readFileSync('/input/'+z)+'').replace(/.*\s+/,'').replace(/(\w)\1*/g,m=>m.length+m[0]))