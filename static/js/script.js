
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let painting = false;

//Iniciar y detener dibujo en lienzo
canvas.addEventListener('mousedown',startPosition);
canvas.addEventListener('mouseup',endPosition);
canvas.addEventListener('mousemove',draw);


function startPosition(e){
    ///console.log('Prueba :)');
    painting = true;
    draw(e);
}

function endPosition(){
    painting = false;
    ctx.beginPath();
}

function draw(e){
    console.log('Lienzo');
    if (!painting) return;

    ctx.lineWidth = 20;   //Grosor de la línea 
    ctx.lineCap = 'round';//Redondear los bordes de las líneas 
    ctx.strokeStyle = 'white'; //Color de la línea
    
    ctx.lineTo(e.clientX - canvas.offsetLeft, e.clientY - canvas.offsetTop);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - canvas.offsetLeft, e.clientY-canvas.offsetTop);
}

//Limpiar el lienzo
function clearCanvas(){
    console.log('Boton limpiar');
    ctx.clearRect(0,0,canvas.width, canvas.height);
}

//Obtener los datos de los pixeles del lienzo y convertir a un vector
function enviarVector(){
    const imagenData = ctx.getImageData(0,0, canvas.width, canvas.height);
    const data = imagenData.data;

    const vector = [];
    const scaleFactor = 10; //Escala de 280x280 a 28x28

    for (let y = 0; y < canvas.height; y += scaleFactor) {
        for (let x = 0; x < canvas.width; x += scaleFactor) {
            let sum = 0; 
            for (let dy = 0; dy < scaleFactor; dy++) {
                for (let dx = 0; dx < scaleFactor; dx++) {
                    const index = ((y+dy)*canvas.width+(x+dx))*4;
                    const grayscale = data[index];
                    sum += grayscale;
                }
            }
            vector.push(sum/(scaleFactor*scaleFactor));
        }
        
    }

    const normalizedVector = vector.map(v=>v/1);

    fetch('/predict',{
        method: 'POST',
        body: JSON.stringify({vector: normalizedVector}),
        headers:{
            'Content-Type': 'application/json'
        }
    })
    .then(response=>response.json())
    .then(data=>{
        document.getElementById('resultado').textContent='Dígito detectado: ' + data.digit;
    })
    .catch(error=>{
        console.error('Error: ', error)
    })
}