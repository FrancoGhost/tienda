 /*function limpiar1(){
    let nomb = document.getElementById('nombre1');
    let pre = document.getElementById('precio1');
    let preve= document.getElementById('precio_venta1');
    let sto = document.getElementById('stock1');
    nomb.value='';
    pre.value='';
    preve.value='';
    sto.value='';
 }
async function actualizarfila() {
    let nomb = document.getElementById('nombre1');
    let pre = document.getElementById('precio1');
    let preve= document.getElementById('precio_venta1');
    let sto = document.getElementById('stock1');
    let unida=document.querySelector('input[name="medida1"]:checked');
    let nombre=nomb.value;
    let precio = pre.value
    let precio_venta= preve.value;
    let stock = sto.value;
    let unidad = unida.value;
    let puntero = await window.puntero.puntero();
    //alert(puntero)
    let parametros=[nombre,precio,precio_venta,stock,unidad,puntero];
    await window.registrarconmarcadores.consultar(
        'update productos set nombre=$1,precio_compra=$2,precio_venta=$3,stock=$4,unidad_medida_id=$5 where producto_id=$6',parametros);
    
}*/