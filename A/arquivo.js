let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

var meuObj= {
idade: 5,
altura: 1.75,
imprimeIdade: function() {
    alert (this.idade);
    alert (this.altura);

}

};

meuObj.imprimeIdade();



let retangulo1 = {
    x: 300,
    y: 200,
    altura: 50,
    largura: 50,
    cor: "red",
    desenha: function(){
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.fillStyle = this.cor;
        ctx.fillRect(this.x,this.y,this.largura,this.altura);
        ctx.fill();
        ctx.closePath();

    }
};

let retangulo2 = {
   x: 20,
   y: 10,
   largura: 15,
   altura: 12,
   cor: "blue",
   desenha: function(){
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.fillStyle = this.cor;
        ctx.fillRect(this.x,this.y,this.largura,this.altura);
        ctx.fill();
        ctx.closePath();

    }
};
let dir = 1

function animacao(){
    if (retangulo1.x == 10){

        dir = -1
    
    }
    if (retangulo1.x == 10){

        dir = 1
    
    }

    if (retangulo2.x == 385){

        dir = -1
    
    }
    if (retangulo2.x == 0){

        dir = 1
    
    }
    ctx.clearRect(0,0,400,400)
    retangulo1.x = retangulo1.x + dir;
    retangulo2.x = retangulo2.x + dir;
    retangulo1.desenha();
    retangulo2.desenha();
    requestAnimationFrame(animacao);
}
animacao();


