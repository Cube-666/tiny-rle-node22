f=require('fs'),[w]=f.readdirSync('/input'),
f.writeFileSync('/output/'+w.slice(0,-2)+'out',(f.readFileSync('/input/'+w)+'').replace(/.*\s+/,'').replace(/(\w)\1*/g,m=>m.length+m[0]))