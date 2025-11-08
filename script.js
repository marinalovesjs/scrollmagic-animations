// Создаём контроллер ScrollMagic
var controller = new ScrollMagic.Controller();

// Универсальная функция для создания сцены
function makeScene(selector, fromVars) {
  // Описываем анимацию: из fromVars -> в финальное состояние
  var tween = TweenMax.fromTo(
    selector,           // целевой элемент (селектор)
    0.7,                // длительность
    fromVars,           // стартовые значения
    {
      opacity: 1,
      x: 0,
      y: 0,
      ease: Power2.easeOut
    }
  );

  // Создаём сцену
  new ScrollMagic.Scene({
    triggerElement: selector, // когда этот элемент входит в зону
    triggerHook: 0.8,         // позиция триггера (0 = верх, 1 = низ)
    reverse: false            // анимация только один раз
  })
    .setTween(tween)
    // .addIndicators({ name: "show " + selector }) // включи при отладке
    .addTo(controller);
}

// Создаём сцены для наших блоков
makeScene(".from-left",  { opacity: 0, x: -80 });
makeScene(".from-right", { opacity: 0, x: 80 });
makeScene(".from-bottom",{ opacity: 0, y: 80 });
makeScene(".fade-in",    { opacity: 0, y: 40 });
