/* Расширенная теория английского языка строится из уроков основной базы.
   Старые ключи тем удалены: курс переведён на десять модулей и тридцать новых уроков. */
(function(){
  "use strict";
  const D=window.ZNARIUM_DEEP_THEORY||(window.ZNARIUM_DEEP_THEORY={});
  Object.keys(D).forEach(function(key){
    if(key.indexOf("english:")===0)delete D[key];
  });
  window.ZNARIUM_DEEP_THEORY=D;
})();
