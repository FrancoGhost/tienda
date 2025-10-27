
document.addEventListener('DOMContentLoaded',()=>{


let registrar = document.getElementById('registrar');
registrar.addEventListener('click',()=>{
    let buscador = document.getElementById('buscador');
    let text = String(buscador.value);
    

    let puntero1=0;
    let puntero2 =0;
    if(text.length>10 && text.charAt[0]!= ' '){
      //alert('hoa francisco');
        for(let i = 0;i<text.length;i++){
            
                if(text.charAt(i)==' '){
                        puntero1=i;
                        
              
                        for(let b =text.length-1;b>0;b--){
                            if(text.charAt(b)==' '){
                                puntero2=b;
                                b=-1;
                                i=text.length;
                            }
                        }
                      
                }
        }

        /*let areglo = text.split(' ');
        let cantidad = areglo[0];
        let nombre = areglo[1];
        let precio = areglo[2];*/
       // alert('puntero1 '+puntero1 + ' puntero 2' + puntero2);
        let cantidad=text.substring(0,puntero1) ;
        let nombre=text.substring(puntero1+1,puntero2);
        let precio=text.substring(puntero2+1,text.length);

        
      async function registrarendb(params) {
       try{

         const hola= await window.db.consultar(`INSERT INTO ventas (cliente_id, fecha, total, estado, metodo_pago)
                                        VALUES (8, NOW(), 0, 'Completo', 'Efectivo')
                                        RETURNING venta_id;
                                       `);

        let idventa =   hola[0].venta_id ;  

        //consulta parametrizada
        let matriz =[idventa,nombre,Number(cantidad),precio];
        let otramatriz=[Number(idventa),Number(cantidad)];
        
        
        //consulta parametrizada
        await window.registrarconmarcadores.consultar('insert into venta_producto(venta_id,producto_id,cantidad,precio_unitario)values($1,(select producto_id from productos where nombre= $2),$3,$4)',matriz);
        await window.db.consultar(`
            UPDATE ventas
             SET total = COALESCE((
            SELECT SUM(venta_producto.cantidad * venta_producto.precio_unitario)
            FROM venta_producto
            WHERE venta_producto.venta_id = ventas.venta_id
        ), 0);
        
        
                                       `); 
        console.log(otramatriz)  ;                 
        await actualizarstock(otramatriz);                            
        
        //////////actualizar tabla


      mostrarventas();
      




        /////////////////////

        
           
       }catch(err){
        console.log(err);
       }
      


      }
      registrarendb();
        



    }

})
////////////////
async function eliminar(e) {
  const elementoactivador = e.currentTarget;
    const idelemento = elementoactivador.id;
    //alert(idelemento);
   
    await window.db.consultar(`UPDATE productos
    SET stock = stock + (
        SELECT cantidad
        FROM venta_producto
        WHERE venta_id = ${idelemento}
    )
    WHERE producto_id = (
        SELECT producto_id
        FROM venta_producto
        WHERE venta_id = ${idelemento}
    );`);
     await window.db.consultar(`delete from ventas where venta_id = ${idelemento}`);
    mostrarventas();
   
}


function dibujarenlatabla(ventasHoy){
            const tbody = document.getElementById("tabla-body");


            tbody.innerHTML = "";

            ventasHoy.forEach(venta => {
                const tr = document.createElement("tr"); // Crea una fila

  // Agrega cada celda con los datos del objeto
                const tdProducto = document.createElement("td");
                tdProducto.textContent = venta.nombre;
                tr.appendChild(tdProducto);

                const tdCantidad = document.createElement("td");
                tdCantidad.textContent = venta.cantidad;
                tr.appendChild(tdCantidad);

                  const tdpreuni = document.createElement("td");
                 tdpreuni.textContent = venta.precio_unitario;
                 tr.appendChild(tdpreuni);

                const tdTotal = document.createElement("td");
                tdTotal.textContent = venta.total;
                tr.appendChild(tdTotal);
                 const tdFecha = document.createElement("td");
                 tdFecha.textContent = venta.fecha;
                 tr.appendChild(tdFecha);


                const tdeliminar = document.createElement('td');
                const btn = document.createElement('button')
                btn.id = venta.venta_id;
                btn.className='btneliminar';
                btn.textContent='eliminar';
                btn.addEventListener('click',(e)=>{
                  eliminar(e);
                })
                tdeliminar.appendChild(btn);
                tr.appendChild(tdeliminar);


                 const tdactualizar = document.createElement('td');
                const btnactualizar = document.createElement('button')
                btnactualizar.id = venta.venta_id;
                btnactualizar.className='btnactualizar';
                btnactualizar.textContent='actualizar';
                btnactualizar.addEventListener('click',(e)=>{
                  actualizarventa(e);
                })
                tdactualizar.appendChild(btnactualizar);
                tr.appendChild(tdactualizar);

              

               

       // Agrega la fila completa al tbody
             tbody.appendChild(tr);
          });
        }

        ////////////////////////////////
async function mostrarventas(params) {
       try{

         const hola= await window.db.consultar(`SELECT ventas.venta_id,
               productos.nombre,
               venta_producto.cantidad,
               venta_producto.precio_unitario,
               ventas.total,
               TO_CHAR(ventas.fecha,'DD-MM-YYYY HH24:MI:SS') AS fecha
               FROM ventas
               INNER JOIN venta_producto ON ventas.venta_id = venta_producto.venta_id
               INNER JOIN productos ON venta_producto.producto_id = productos.producto_id
               WHERE ventas.fecha::date = CURRENT_DATE;

                                       `);
        console.log('francisco');
        console.log(hola);
        
        dibujarenlatabla(hola);

       
           
       }catch(err){
        console.log(err);
       }
      


      }
document.addEventListener('DOMContentLoaded',()=>{
  mostrarventas();
});

async function actualizarstock(matriz){
   await window.registrarconmarcadores.consultar('update productos as p set stock = COALESCE(p.stock, 0) - $2 from venta_producto as vp where p.producto_id = vp.producto_id and vp.venta_id = $1;',matriz );
}


//actualizar
async function actualizarventa(e) {
  const elementoactivador = e.currentTarget;
    const idelemento = elementoactivador.id;
    
   window.cambiarhtml.cambiar('../1client/actualizarventa.html',idelemento);
  
}
mostrarventas();
});
function limpiar () {
  let input =  document.getElementById('buscador');
  input.value='';
  //alert('hola');
}