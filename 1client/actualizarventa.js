async function actualizarventa(params) {
let producto=document.getElementById('buscador');
let cantidad=document.getElementById('cantidad');
let preciounitario=document.getElementById('preciounitario');

let pro= producto.value;
let canti = cantidad.value;
let preci = preciounitario.value;
let puntero = await window.puntero.puntero();
let matriz=[puntero];
let parametros=[pro,canti,preci,puntero];
//
await window.db.consultar(`UPDATE productos
    SET stock = stock + (
        SELECT cantidad
        FROM venta_producto
        WHERE venta_id = ${puntero}
    )
    WHERE producto_id = (
        SELECT producto_id
        FROM venta_producto
        WHERE venta_id = ${puntero}
    );`);


await window.registrarconmarcadores.consultar('update venta_producto set producto_id=(select producto_id from productos where nombre=$1 limit 1),cantidad=$2 , precio_unitario=$3 where venta_id=$4;',parametros);
await window.registrarconmarcadores.consultar('update ventas set total=(select SUM(cantidad * precio_unitario)from venta_producto where venta_id =$1 )where venta_id=$1 ;',matriz);
await window.db.consultar(`UPDATE productos
    SET stock = stock - (
        SELECT cantidad
        FROM venta_producto
        WHERE venta_id = ${puntero}
    )
    WHERE producto_id = (
        SELECT producto_id
        FROM venta_producto
        WHERE venta_id = ${puntero}
    );`);
    window.cambiarhtml.cambiar('../1client/index.html');
}
////////////////
const busqueda = document.getElementById('buscador');
const tooltip = document.getElementById('sugerencias');
async function archivo() {
    


async function traersugerencias()  {
  try {
    const productos = await window.db.consultar("SELECT nombre FROM productos");
    
   const matriz=Object.values(productos);

   const matrizsugerencias =matriz.map(fila=>fila.nombre);
   
   
    return matrizsugerencias;
  } catch (err) {
    console.error(" Error en consulta:", err);
  }
};
const sugerenciasdeladb=await traersugerencias();
console.log(sugerenciasdeladb);

/*

const resultado = await client.query("select nombre from productos");
const matriz = resultado.rows.map(fila => fila.nombre);
//console.log(matriz[1]);
await client.end();*/


const producto=sugerenciasdeladb;
console.log(producto);
//le pasas un texto y te devulve la palabra y la posicion en donde empieza

  function devuelvepalabrayposicionendondeempieza(texto){
        let palabradadovuelta='';
        let palabra
        let posicion;
        for(let i = texto.length-1;i>=0;i-- ){
            if(texto.charAt(i)==' '){
                i=-1;

            }else{
                
                palabradadovuelta=palabradadovuelta+texto.charAt(i);
                posicion=i;
            }

        }
        //separa un tring devuelve un array  el reverse le da buelta  al erreglo y join une los elementos del array 
        palabra = palabradadovuelta.split('').reverse('').join('');
        console.log(palabra);
        return {palabra,posicion}
    }
    //devuelve un arreglo que contiene elemetos que tienen una parte del texto que le mandaste
    function devuelveunarreglodesugerencias(matriz,textobuscar){
        const sugerenciasfiltradas =matriz.filter(item =>{
        return item.toLowerCase().includes(textobuscar);
            
        });
        return sugerenciasfiltradas;
        
    }
    //dibuja las sugerencias le pasas el array que va dibujar
    function vistasugerencias(sugerenciasfiltradas){
        let i=0;
        sugerenciasfiltradas.forEach(sugerencia=>{
            
        const opcion = document.createElement('div');
        
        opcion.textContent =sugerencia;
        opcion.id=i;
        tooltip.appendChild(opcion);
         i++;
        })
       
    }

let arreglosugerencias=[];
let punterosugerencias=0;
//al presionar y soltar en el imput 
busqueda.addEventListener('keyup',(e)=>{
    
    const textobusqueda = e.target.value.toLowerCase();
    const texto= String(textobusqueda);
    tooltip.innerHTML='';

  



   //aqui obtngo la palabra siempre y cuando sean dos letras o numeros o mixto
   
  

    

    if(texto.length >=2 && texto.charAt(texto.length-2) != ' ' && texto.charAt(texto.length-1)!= ' ' ){
        
        let palabraposicion = devuelvepalabrayposicionendondeempieza(texto);
        let palabra =palabraposicion.palabra;
        
         arreglosugerencias= devuelveunarreglodesugerencias(producto,palabra);
        vistasugerencias(arreglosugerencias);

        console.log(arreglosugerencias)
       
        if(arreglosugerencias.length>=1){
       let colorsugerencia =document.getElementById(punterosugerencias);
       colorsugerencia.style.backgroundColor = '#fa614dff';
      
    }
        
    }
    
    
})
//cambia el valor del imput al precionar shift
//al precionar
busqueda.addEventListener('keydown',(e)=>{
     if(e.shiftKey){
       
        if(arreglosugerencias.length>= 1){

            let texto = String(busqueda.value.toLowerCase());
            let palaposi=devuelvepalabrayposicionendondeempieza(texto);
            let posicionfinal =Number(palaposi.posicion);
            let subpalabra = texto.substring(0,posicionfinal);
            busqueda.value=subpalabra+arreglosugerencias[punterosugerencias];
            console.log(posicionfinal +'esta esla posicion')
            punterosugerencias=0;
        }
        
    }

    
    if(e.key==='ArrowDown'){
        if(arreglosugerencias.length >=1 && punterosugerencias < arreglosugerencias.length){
          punterosugerencias++;
          
        }
        console.log(punterosugerencias);
    }
    /*if(e.key==='ArrowUp'){
        if(arreglosugerencias.length >=1){
          punterosugerencias--;
        }
    }*/

})
}
archivo();

busqueda.addEventListener('click',()=>busqueda.focus());






