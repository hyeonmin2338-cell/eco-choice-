let score = 0;
let current = 0;


const situations = [

{
title:"1. 등교길의 선택",

situation:"아침에 학교에 가려고 나왔는데, 날씨가 선선하고 좋습니다. 걸어서 가기에는 조금 빠듯하고 부모님이 차로 태워다 주실 수 있다고 합니다.",

image:"images/s1_before.jpg",

choices:[
{
text:"🚗 부모님 차를 타고 편하고 빠르게 간다.",
point:-2,
result:"부릉부릉~ 편하긴 했지만, 탄소 배출은 아쉬워요!",
img:"images/s1_c1.jpg"
},
{
text:"🚲 조금 뛰더라도 자전거나 도보로 등교한다.",
point:5,
result:"건강도 챙기고 탄소 배출 ZERO! 상쾌한 아침 공기가 반겨줍니다!",
img:"images/s1_c2.jpg"
}
]

},


{
title:"2. 이동 수업의 시작",

situation:"다음 교시는 미술실에서 하는 이동 수업입니다. 우리 반 교실을 가장 마지막으로 나가게 되었습니다.",

image:"images/s2_before.jpg",

choices:[
{
text:"💡 전등과 냉난방기를 모두 끄고 나간다.",
point:5,
result:"완벽한 마무리! 새어 나갈 뻔한 소중한 에너지를 지켜냈습니다.",
img:"images/s2_c1.jpg"
},
{
text:"🔌 다음 교시에 돌아오니 그냥 나간다.",
point:-3,
result:"빈 교실에서 전등과 에어컨이 계속 에너지를 사용하고 있어요.",
img:"images/s2_c2.jpg"
}
]

},


{
title:"3. 화장실에서 손 씻기",

situation:"체육 수업이 끝나고 화장실에서 손을 깨끗이 씻었습니다. 손에 물기가 가득합니다.",

image:"images/s3_before.jpg",

choices:[
{
text:"🧻 종이 타월을 3~4장 넉넉히 뽑아서 닦는다.",
point:-5,
result:"많은 종이 사용으로 나무와 자원이 낭비됩니다.",
img:"images/s3_c1.jpg"
},
{
text:"🧼 손을 털거나 개인 손수건으로 닦는다.",
point:3,
result:"작은 실천이지만 환경을 지키는 좋은 습관입니다.",
img:"images/s3_c2.jpg"
}
]

},


{
title:"4. 인쇄 실수의 순간",

situation:"수행평가 자료를 인쇄했는데 오타를 발견했습니다. 다시 뽑아야 합니다.",

image:"images/s4_before.jpg",

choices:[
{
text:"🗑️ 잘못 인쇄된 종이를 버리고 새로 뽑는다.",
point:-3,
result:"아직 사용할 수 있는 종이가 쓰레기가 되었습니다.",
img:"images/s4_c1.jpg"
},
{
text:"📝 뒷면을 이면지로 활용한다.",
point:2,
result:"종이의 수명을 늘리는 현명한 선택입니다.",
img:"images/s4_c2.jpg"
}
]

},


{
title:"5. 급식 시간",

situation:"오늘 급식 반찬으로 내가 싫어하는 가지나물이 나왔습니다.",

image:"images/s5_before.jpg",

choices:[
{
text:"🍱 남기더라도 일단 받는다.",
point:-2,
result:"결국 음식물 쓰레기가 될 가능성이 높습니다.",
img:"images/s5_c1.jpg"
},
{
text:"🚫 먹지 않을 반찬은 미리 받지 않는다.",
point:5,
result:"잔반을 줄이는 최고의 선택입니다.",
img:"images/s5_c2.jpg"
}
]

},


{
title:"6. 남은 급식 처리",

situation:"고기 반찬을 너무 많이 받아 조금 남았습니다. 배는 많이 찬 상태입니다.",

image:"images/s6_before.jpg",

choices:[
{
text:"😋 아까우니 다 먹는다.",
point:6,
result:"음식물 쓰레기는 줄였지만 다음엔 적당히 받는 것이 좋아요.",
img:"images/s6_c1.jpg"
},
{
text:"🤢 잔반통에 버린다.",
point:-4,
result:"버려진 음식물이 환경 부담을 증가시킵니다.",
img:"images/s6_c2.jpg"
}
]

},


{
title:"7. 다 쓴 필기구",

situation:"최애 볼펜의 잉크가 다 떨어졌습니다. 펜 자체는 멀쩡합니다.",

image:"images/s7_before.jpg",

choices:[
{
text:"🖊️ 새 볼펜을 구매한다.",
point:-2,
result:"사용 가능한 물건이 버려졌습니다.",
img:"images/s7_c1.jpg"
},
{
text:"♻️ 리필 심만 교체한다.",
point:6,
result:"쓰레기를 줄이고 물건을 오래 사용하는 좋은 선택입니다.",
img:"images/s7_c2.jpg"
}
]

},


{
title:"8. 교실 분리수거함 앞",

situation:"다 마신 팩음료 안에 찌꺼기가 조금 남아 있습니다.",

image:"images/s8_before.jpg",

choices:[
{
text:"📦 그냥 종이류에 버린다.",
point:-3,
result:"오염된 팩은 재활용이 어려워집니다.",
img:"images/s8_c1.jpg"
},
{
text:"✨ 씻고 말려 음료 팩 수거함에 넣는다.",
point:3,
result:"깨끗한 분리배출로 새로운 자원이 됩니다.",
img:"images/s8_c2.jpg"
}
]

},


{
title:"9. 친구의 쓰레기 투기 목격",

situation:"친구가 젤리 봉지를 복도 구석에 버리는 것을 보았습니다.",

image:"images/s9_before.jpg",

choices:[
{
text:"🫣 못 본 척 지나간다.",
point:-1,
result:"잘못된 행동을 방치하고 말았습니다.",
img:"images/s9_c1.jpg"
},
{
text:"🧹 내가 대신 주워서 버린다.",
point:5,
result:"깨끗한 학교를 만드는 멋진 행동입니다.",
img:"images/s9_c2.jpg"
}
]

}

];



function startGame(){

score=0;
current=0;

showSituation();

}



function showSituation(){

document.getElementById("score").innerHTML=
"환경 점수 : "+score+"점";


document.getElementById("round").innerHTML=
(current+1)+"/9 라운드";


let data=situations[current];


document.getElementById("game-image").src=data.image;

document.getElementById("title").innerHTML=data.title;

document.getElementById("situation").innerHTML=data.situation;


let box=document.getElementById("choices");

box.innerHTML="";


data.choices.forEach((choice)=>{


let button=document.createElement("button");

button.innerHTML=choice.text;


button.onclick=function(){

selectChoice(choice);

};


box.appendChild(button);


});

}



function selectChoice(choice){


score += choice.point;


document.getElementById("score").innerHTML=
"환경 점수 : "+score+"점";


document.getElementById("game-image").src=
choice.img;


document.getElementById("situation").innerHTML=
choice.result;


document.getElementById("choices").innerHTML=
"<button onclick='next()'>다음 ▶</button>";

}



function next(){


current++;


if(current < situations.length){

showSituation();

}

else{

endGame();

}


}



function endGame(){

let grade;
let image;
let message;


// 점수에 따른 결과 설정

if(score >= 33){

grade = "🌲 지구를 구한 초록 수호천사";
image = "images/end_1.jpg";

message = `
📍 학교 상황 설명<br>
맑은 하늘 아래 깨끗한 학교가 반짝이고 있습니다. 푸른 나무와 꽃들이 건강하게 자라고, 무지개와 빛나는 햇살이 학교를 감싸고 있습니다. 모두의 작은 실천이 모여 탄소를 줄이고, 누구나 행복하게 생활할 수 있는 최고의 학교 환경이 만들어졌습니다.

<br><br>

👤 당신의 유형<br>
당신은 환경을 먼저 생각하고 실천으로 보여주는 최고의 에코 리더입니다.<br>
작은 행동 하나도 소중하게 여기며, 꾸준한 친환경 습관으로 주변 사람들에게도 좋은 영향을 주는 사람입니다.

<br><br>

덕분에 오늘 우리 학교는 탄소 제로에 한 걸음 더 가까워졌습니다!<br>
지금처럼만 실천해 주세요. 당신의 선택이 지구의 미래를 바꾸고 있습니다. 앞으로도 초록 수호천사답게 지구를 지켜주세요! 🌍💚
`;

}


else if(score >= 15){

grade = "🌱 든든한 초록 새싹";
image = "images/end_2.jpg";

message = `
📍 학교 상황 설명<br>
학교 곳곳에 푸른 나무와 꽃이 건강하게 자라고 있습니다. 공기는 맑고 깨끗하며, 학생들의 친환경 실천 덕분에 학교는 점점 더 초록빛으로 변해가고 있습니다. 아직 완벽한 탄소 제로는 아니지만, 모두의 노력이 모여 더 나은 환경을 만들어가는 중입니다.

<br><br>

👤 당신의 유형<br>
당신은 환경을 생각하며 꾸준히 실천하는 믿음직한 친환경 실천가입니다.<br>
일회용품 줄이기, 분리배출, 대중교통 이용 등 작은 행동을 꾸준히 실천하며 지구를 위한 변화를 만들어가고 있습니다. 가끔 아쉬운 선택도 있지만, 전체적으로 환경을 위한 올바른 습관을 잘 갖추고 있습니다.

<br><br>

조금만 더 실천하면 ‘지구를 구한 초록 수호천사’가 될 수 있습니다! 🌲<br>
지금처럼 꾸준히 환경을 생각하는 선택을 이어가며, 초록빛 미래를 함께 만들어 주세요. 🌍💚
`;

}


else if(score >= 0){

grade = "🔍 관심이 필요한 묘목";
image = "images/end_3.jpg";

message = `
📍 학교 상황 설명<br>
학교는 전반적으로 깨끗하지만, 곳곳에서 아쉬운 모습이 보입니다. 쓰레기가 조금씩 쌓여 있고, 불필요한 전기 사용과 일회용품 사용이 이어지면서 환경이 서서히 영향을 받고 있습니다. 아직은 충분히 되돌릴 수 있는 단계이며, 작은 실천들이 모이면 학교는 다시 더욱 푸르고 깨끗한 공간이 될 수 있습니다.

<br><br>

👤 당신의 유형<br>
당신은 지구를 아끼는 마음은 있지만, 아직 실천이 습관으로 자리 잡지 않은 유형입니다.<br>
환경 보호의 중요성은 알고 있지만, 편리함을 선택하는 경우가 종종 있습니다. 일회용품 사용을 줄이고, 물과 전기를 아끼며, 분리배출을 조금 더 신경 쓴다면 큰 변화를 만들 수 있습니다.

<br><br>

텀블러 사용하기, 분리배출 제대로 하기, 손수건 사용하기처럼 작은 실천 하나가 지구를 지키는 첫걸음입니다.<br>
지금부터 꾸준히 실천한다면, 작은 묘목이 튼튼한 나무로 자라듯 당신도 ‘든든한 초록 새싹’, 그리고 ‘지구를 구한 초록 수호천사’로 성장할 수 있습니다. 🌍💚
`;

}


else{

grade = "🌋 환경파괴의 주범";
image = "images/end_4.jpg";

message = `
📍 학교 상황 설명<br>
회색 연기와 미세먼지로 하늘이 뒤덮였습니다. 관리되지 않은 학교는 곳곳에 넝쿨과 이끼가 뒤엉켜 있고, 운동장은 황폐해졌습니다. 생기가 사라진 학교는 환경을 소중히 여기지 않은 선택들이 쌓여 만들어진 미래를 보여줍니다.

<br><br>

👤 당신의 유형<br>
당신은 환경보다 자신의 편리함을 먼저 생각하는 유형입니다.<br>
귀찮다는 이유로 작은 실천을 미루고, “나 하나쯤이야”라는 생각으로 행동하는 경우가 많습니다. 이런 선택들이 모이면 결국 지구와 학교 환경을 크게 악화시킵니다.

<br><br>

하지만 아직 늦지 않았습니다.<br>
오늘 배운 9가지 친환경 실천을 하나씩 실천한다면 누구보다 빠르게 변화할 수 있습니다. 내일은 지구를 지키는 선택을 해보세요! 🌱
`;

}


// 화면 출력

document.getElementById("game-image").src = image;

document.getElementById("title").innerHTML = grade;

document.getElementById("situation").innerHTML =
"최종 점수 : " + score + "점<br><br>" + message;


document.getElementById("round").innerHTML = "게임 종료";


document.getElementById("choices").innerHTML =
"<button onclick='startGame()'>다시 하기 🔄</button>";

}