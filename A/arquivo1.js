let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');



let bola = {
    x: 400,
    y: 400,
    raio: 20,
    img: new Image(),
    desenha: function(){
        this.img.src = 'imagem.jpg';
        ctx.beginPath();
        ctx.drawImage(this.img, this.x, this.y, 2*this.raio, 2*this.raio);
        ctx.closePath();
    }
}

function animacao(){
  

     
    ctx.clearRect(0,0,400,400)
    bola.desenha();
    requestAnimationFrame(animacao)
}
animacao();

document.addEventListener('mousemove',function(evento){
   
    let rect = canvas.getBoundingClientRect();
    let x_mouse = evento.clientX - rect.left;
    let y_mouse = evento.clientY - rect.top;
    console.log(x_mouse,y_mouse);
    bola.x = x_mouse;
    bola.y = y_mouse;
})
