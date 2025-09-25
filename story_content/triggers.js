function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6fl1HJ2aonB":
        Script1();
        break;
      case "6LvwwkI31TP":
        Script2();
        break;
      case "6mGaPdd3I9E":
        Script3();
        break;
      case "6I8Ta1FSLKs":
        Script4();
        break;
      case "5haxg790Tnx":
        Script5();
        break;
      case "6VMYgZn6lRs":
        Script6();
        break;
      case "6XD1gmqWMBu":
        Script7();
        break;
      case "6FCYqxQoR03":
        Script8();
        break;
      case "5gGr406wP8I":
        Script9();
        break;
      case "6ANM0HnDv94":
        Script10();
        break;
      case "6CDxIzwpRLN":
        Script11();
        break;
      case "6OjO4tL5Hvz":
        Script12();
        break;
      case "68h4J2anu8u":
        Script13();
        break;
      case "5WRDa6bwEXP":
        Script14();
        break;
      case "5V5cSChAPk1":
        Script15();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  player.once(() => {
const target = object('5jeeW9zS01t');
const duration = 1000;
const easing = 'ease-out';
const id = '5ZRIlbS3ND2';
const pulseAmount = 0.07;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  const target = object('5aFYs7wg9gI');
const duration = 1000;
const easing = 'ease-out';
const id = '64hVK3xpuRh';
const shakeAmount = 2;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('6jLodPm9NRp');
const duration = 750;
const easing = 'ease-out';
const id = '6e8VRpMKYGv';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('68TZKQG683Y');
const duration = 5000;
const easing = 'ease-out';
const id = '6rWVtdUM2ws';
const pulseAmount = 0.03;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
