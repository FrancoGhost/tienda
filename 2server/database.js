import {Client} from 'pg'
//const{Client}=pkg;
const config = {
        user:'postgres',
        host:'localhost',
        database:'tienda',
        password:'123',
        port:5432,
    
} 
const client = new Client(config);

export default client;
      
     
       


