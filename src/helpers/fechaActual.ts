//const {response, request}= require('express');

import moment from 'moment-timezone';



 export const fechaEcuador=():Date=>{

   //Obtener fecha y hora de Ecuador
   const fechaEcuador = moment().tz('America/Guayaquil');
   //Restar 5 horas al crear la fecha para MongoDB
   const fechaAGuardar = new Date(fechaEcuador.subtract(5, 'hours').format());


   return fechaAGuardar;
}


export const fechaEcuadorMysql = (): Date => {
   // Simplemente devuelve la fecha actual en la zona de Ecuador
   // Sin restar horas, ya que el objeto Date de JS lo maneja internamente
   return moment().tz('America/Guayaquil').toDate();
}




