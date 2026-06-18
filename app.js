const API_URL =
"https://docs.google.com/spreadsheets/d/1LMqckYKt55IhLWL9UlDYTVlGSEYhs014dZkY-4vERHU/edit?gid=0#gid=0";

const beep =
document.getElementById("beep");

const resumen =
new Map();

let bloqueo = false;

function actualizarResumen(){

    let html = "";

    resumen.forEach((cantidad,nombre)=>{

        html += `
        <div class="item">
            <span>${nombre}</span>
            <strong>${cantidad}</strong>
        </div>
        `;

    });

    document.getElementById("resumen")
        .innerHTML = html;
}

async function registrarEAN(ean){

    if(bloqueo) return;

    bloqueo = true;

    try{

        const respuesta =
        await fetch(API_URL,{
            method:"POST",
            body:JSON.stringify({
                ean:ean
            })
        });

        const data =
        await respuesta.json();

        if(!data.ok){

            document.getElementById("estado")
                .innerHTML =
                "❌ Producto no encontrado";

            setTimeout(()=>{
                bloqueo=false;
            },1000);

            return;
        }

        document.getElementById("estado")
            .innerHTML = "✅ Registrado";

        document.getElementById("producto")
            .innerHTML =
            data.producto;

        document.getElementById("cantidad")
            .innerHTML =
            "Cantidad: " +
            data.cantidad;

        beep.play();

        if(navigator.vibrate){
            navigator.vibrate(200);
        }

        resumen.set(
            data.producto,
            data.cantidad
        );

        actualizarResumen();

    }
    catch(error){

        document.getElementById("estado")
            .innerHTML =
            "❌ Error de conexión";

    }

    setTimeout(()=>{
        bloqueo=false;
    },1000);
}

const scanner =
new Html5QrcodeScanner(
    "reader",
    {
        fps:15,
        qrbox:250,
        rememberLastUsedCamera:true
    },
    false
);

scanner.render((decodedText)=>{

    registrarEAN(decodedText);

});
