const BACKGROUND="#101010"
const FOREGROUND="#50FF50"




console.log(game)
game.width=1000
game.height=1000
const ctx=game.getContext("2d")
console.log(ctx)


function clear(){ 
    ctx.fillStyle=BACKGROUND
    ctx.fillRect(0,0,game.width,game.height)
}

function point({x,y}){
    const s=20
    ctx.fillStyle=FOREGROUND
    ctx.fillRect(x-s/2,y-s/2,s,s)
}

function screen(p){
    return{
    x:(p.x+1)/2*game.width,
    y:(1-(p.y+1)/2)*game.height,
    }
}

function project({x,y,z}){
    return{
        x:x/z,
        y:y/z,
    }
}

const FPS=60



function translate_z({x,y,z},dz){
    return{x,y,z:z+dz}

}

function rotate_xz({x,y,z},angle){
    const c= Math.cos(angle)
    const s= Math.sin(angle)
    return{
        x: x*c-z*s,
        y,
        z: x*s+z*c,
       
        // x,
        // y: y*c-z*s,
        // z:y*s+z*c,
    }
}

function line(p1,p2){
    ctx.strokeStyle = FOREGROUND
    ctx.beginPath()
    ctx.moveTo(p1.x,p1.y)
    ctx.lineTo(p2.x,p2.y)
    ctx.stroke()
}
const vs=[
   
    {x: 0.25, y: 0.25, z: 0.25},
    {x: -0.25, y: 0.25, z: 0.25},
    {x: -0.25, y: -0.25, z: 0.25},
    {x: 0.25, y: -0.25, z: 0.25},
   

    {x: 0.25, y: 0.25, z: -0.25},
    {x: -0.25, y: 0.25, z: -0.25},
    {x: -0.25, y: -0.25, z: -0.25},
    {x: 0.25, y: -0.25, z: -0.25},


    {x: 0.10, y: 0.10, z: 0.10},
    {x: -0.10, y: 0.10, z: 0.10},
    {x: -0.10, y: -0.10, z: 0.10},
    {x: 0.10, y: -0.10, z: 0.10},
   

    {x: 0.10, y: 0.10, z: -0.10},
    {x: -0.10, y: 0.10, z: -0.10},
    {x: -0.10, y: -0.10, z: -0.10},
    {x: 0.10, y: -0.10, z: -0.10},

    {x:0,y:0.7,z:0},
    {x:0,y:-0.7,z:0},

    {x:0.7,y:0,z:0},
    {x:-0.7,y:-0,z:0},

    {x:0,y:0,z:0.7},
    {x:-0,y:-0,z:-0.7},






    

]

const fs=[
    [0,1,2,3],[4,5,6,7],
    [0,4],[1,5],[2,6],[3,7],
    [8,9,10,11],[12,13,14,15],
    [8,12],[9,13],[10,14],[11,15],

    [0,8],[1,9],[2,10],[3,11],[4,12],[5,13],[6,14],[7,15],

    
    [1,16],[4,16],[0,16],[5,16],

    [2,17],[3,17],[6,17],[7,17],

    [1,19],[2,19],[5,19],[6,19],

    [0,18],[3,18],[4,18],[7,18],

    [1,20],[2,20],[3,20],[0,20],

    [5,21],[6,21],[4,21],[7,21],

    [21,16],[21,17],
    [20,16],[20,17],
    [18,16],[18,17],
    [19,16],[19,17],

    



    




]

let dz=1
let angle=0;

function frame(){
    const dt=1/FPS
    
   //dz+=0.2*dt
    angle+=0.5*Math.PI*dt
    clear()
    // for (const v of vs){
    // point(screen(project(translate_z(rotate_xz(v,angle),dz))))
    // }
    for(const f of fs){
        for(let i = 0 ; i <f.length;i++){
            const a =vs[f[i]]
            const b =vs[f[(i+1)%f.length]]
            line(
            screen(project(translate_z(rotate_xz(a,angle),dz))),
            screen(project(translate_z(rotate_xz(b,angle),dz))),
            )
        }
    }
    setTimeout(frame,1000/FPS)
}
setTimeout(frame,1000/FPS)

