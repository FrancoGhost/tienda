

const cuerpotablas = document.getElementById('cuerpo');
console.log(cuerpotablas + " francidsco");


function crearfilas(arreglo){

    
    arreglo.forEach(element => {
         
        const nuevafila= document.createElement('tr');
        let id=document.createElement('td');
        id.textContent =element.producto_id;
        nuevafila.appendChild(id)

        let nombre= document.createElement('td');
        nombre.textContent=element.nombre;
        nuevafila.appendChild(nombre);

         let precio= document.createElement('td');
        precio.textContent=element.precio_compra;
        nuevafila.appendChild(precio);

         let precio_venta= document.createElement('td');
        precio_venta.textContent=element.precio_venta;
        nuevafila.appendChild(precio_venta);

         let stock= document.createElement('td');
        stock.textContent=element.stock;
        nuevafila.appendChild(stock);

        
         let unidad= document.createElement('td');
        unidad.textContent=element.unidad;
        nuevafila.appendChild(unidad);

        let botones = document.createElement('td');
        const btnactualizar = document.createElement('button');
        btnactualizar.textContent = 'actualizar';
        btnactualizar.id=element.producto_id;
        btnactualizar.className='btn-actualizar';
        btnactualizar.addEventListener('click',(e)=>cambiodehtml(e));

        const btneliminar= document.createElement('button');
        btneliminar.textContent = 'eliminar';
        btneliminar.id=element.producto_id;
        btneliminar.className = 'btn-eliminar'
        btneliminar.addEventListener('click',(e)=>eliminarfila(e));


        botones.appendChild(btnactualizar);
        botones.appendChild(btneliminar);
        nuevafila.appendChild(botones);
        cuerpotablas.appendChild(nuevafila);

    });
}


 async function registrarproductos(){
    let nomb = document.getElementById('nombre');
    let pre = document.getElementById('precio');
    let preve= document.getElementById('precio_venta');
    let sto = document.getElementById('stock');
    let unida=document.querySelector('input[name="medida"]:checked');

    let nombre=nomb.value;
    let precio = pre.value
    let precio_venta= preve.value;
    let stock = sto.value;
    let unidad = unida.value;
    
    let parametros=[nombre,precio,precio_venta,stock,unidad];
     await window.registrarconmarcadores.consultar(
        'INSERT INTO productos (nombre, precio_compra,precio_venta,stock,marca_id,unidad_medida_id)VALUES ($1, $2,$3,$4,1,$5);',parametros);

    console.log(nombre);


 }

 async function traerproductos(params) {
    return mat = await window.registrarconmarcadores.consultar('select producto_id , productos.nombre, precio_compra, precio_venta, stock , unidad_medida.nombre as unidad from productos inner join unidad_medida on productos.unidad_medida_id =unidad_medida.unidad_medida_id order by producto_id desc;');
    
    
 }

 function limpiar(){
    let nomb = document.getElementById('nombre');
    let pre = document.getElementById('precio');
    let preve= document.getElementById('precio_venta');
    let sto = document.getElementById('stock');
    nomb.value='';
    pre.value='';
    preve.value='';
    sto.value='';
 }
 async function dibujar(){
    cuerpotablas.innerHTML="";
    let objetoproductos= await traerproductos();
    crearfilas(objetoproductos);
    
 }

 async function ejecutar(){
    registrarproductos();
    dibujar();

   
 }
  
 async function cambiodehtml(e) {
   const elementoactivador = e.currentTarget;
   let puntero = elementoactivador.id;
    await window.cambiarhtml.cambiar('../1client/actualizarproducto.html',puntero);
   
   

 }

 async function eliminarfila(e) {
    const elementoactivador = e.currentTarget;
    const idelemento = elementoactivador.id;
    await window.db.consultar(`delete from productos where producto_id = ${idelemento}`);
    dibujar();
 }


/////actualizar
 function limpiar1(){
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
    window.cambiarhtml.cambiar('../1client/registrarproductos.html');
   
}
addEventListener('DOMContentLoaded',dibujar);
 


