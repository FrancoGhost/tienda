const fechaactual = new Date;
//alert(fechaactual.toLocaleString());
let fecha=document.getElementById('fecha');
fecha.innerHTML=fechaactual.toLocaleString();

async function traerproductos(params) {
    return mat = await window.registrarconmarcadores.consultar('select nombre,stock  from productos  order by stock asc;');
    
    
 }



function crearfilas(arreglo){

    let cuerpotablas=document.getElementById('body');
    arreglo.forEach(element => {
         
        const nuevafila= document.createElement('tr');
        let nombre= document.createElement('td');
        nombre.textContent=element.nombre;
        nuevafila.appendChild(nombre);

         let stock= document.createElement('td');
        stock.textContent=element.stock;
        nuevafila.appendChild(stock);


        cuerpotablas.appendChild(nuevafila);

    });
}

async function totalcapital() {
    let totales = document.getElementById('capital');
    let totalcap=await window.db.consultar('select sum(precio_compra * stock )from productos');
    totales.innerHTML=totalcap[0].sum;
}
async function crear(params) {

    let matriz = await traerproductos();
    crearfilas(matriz);
    totalcapital();

}


///////
function crearfilasventas(arreglo){
    let total=document.getElementById('sumaganancia');
    let suma= 0;

    let cuerpotablas=document.getElementById('bodyventas');
    cuerpotablas.innerHTML='';
    arreglo.forEach(element => {
         
        const nuevafila= document.createElement('tr');
        let nombre= document.createElement('td');
        nombre.textContent=element.nombre;
        nuevafila.appendChild(nombre);

         let cantidad= document.createElement('td');
       cantidad.textContent=element.cantidad;
        nuevafila.appendChild(cantidad);

        let fecha= document.createElement('td');
        fecha.textContent=element.fecha;
        nuevafila.appendChild(fecha);

        
        let ganancia= document.createElement('td');
       ganancia.textContent=element.ganancia;
        suma=suma + parseFloat(element.ganancia);
        nuevafila.appendChild(ganancia);


        cuerpotablas.appendChild(nuevafila);
       
    });
    total.innerHTML=suma;
}
async function traerventas(params) {

    let rango = rangofecha();
        console.log(rango.fin);
    let matriz = [rango.inicio,rango.fin];
    /*if(rango.inicio==rango.fin){ let mat =
     await window.registrarconmarcadores.consultar("select productos.nombre,venta_producto.cantidad,TO_CHAR(ventas.fecha ,'DD-MM-YYYY HH24:MI') AS fecha,((venta_producto.cantidad * venta_producto.precio_unitario)-(venta_producto.cantidad * productos.precio_compra)) as ganancia from venta_producto inner join productos on venta_producto.producto_id = productos.producto_id inner join ventas on venta_producto.venta_id = ventas.venta_id where ventas.fecha >= $1::date AND ventas.fecha < ($2::date + INTERVAL '1 day')ORDER BY ventas.fecha DESC;",matriz);
    console.log(mat);
    return mat;}*/
    let mat =
     await window.registrarconmarcadores.consultar("select productos.nombre,venta_producto.cantidad,TO_CHAR(ventas.fecha ,'DD-MM-YYYY HH24:MI') AS fecha,((venta_producto.cantidad * venta_producto.precio_unitario)-(venta_producto.cantidad * productos.precio_compra)) as ganancia from venta_producto inner join productos on venta_producto.producto_id = productos.producto_id inner join ventas on venta_producto.venta_id = ventas.venta_id where ventas.fecha > $1 and ventas.fecha <=$2 ORDER BY ventas.fecha DESC;",matriz);
    console.log(mat);
    return mat;
  
    
 }




addEventListener('DOMContentLoaded',()=>{
   // alert('hola francisco');
    crear()});


function rangofecha(){
    const inputinicio = document.getElementById('fechainicio');
    const inputfin = document.getElementById('fechafin');
    const fechainicio = inputinicio.value;
    const fechafin = inputfin.value;

    if(fechainicio>fechafin){
        return null;
    }
    
    if(!fechainicio || !fechafin){
        return null;
    }
    
    //fechafin.setDate(fechafin.getDate() + 1);
   // alert(fechafin)
    return {inicio:fechainicio,fin:fechafin}
}

document.getElementById('btngenerarreporte').addEventListener('click',async ()=>{
    const rango =rangofecha();
    if(rango){
        let matriz = await traerventas();
        crearfilasventas(matriz);

    }
}



);