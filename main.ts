let{readFileSync:r,readdirSync:d,writeFileSync:w,mkdirSync:m}=require("fs"),f=d("/input")[0],s=r("/input/"+f,"utf8").replace(/^\d+\n/,"").replace(/(.)\1*/g,(a,b)=>a.length+b)
m("/output",{recursive:!0})
w("/output/"+f.slice(0,-3)+".out",s)
