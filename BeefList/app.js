const beefList = {
"Williams David" : ["Such a serious Student so far 😏"],
"Ogbor Isreal" : "A seriously, serious man as my coach said 😅",
"Akeem Osasana" : "Really talented man 🤌",
"Oluwafemi Bankole" : "Umm... i think this is the leader of Bugless right... 😅😅",
"Ogunmakin Sunday" : "I swear I've heard this name oo 🤧🤧",
"Adewumi Oriola Isreal" : "Some Dev in our midst 🥱🥱",
"Babatunde Oluwasola" : "Another Dev in our midst 🥱🥱",
"Oluwaseun Adeomi" : "Another, Another Dev in our midst 🥱🥱",
"Daramola Emmanuel" : "So many People I don't Know 🤧",
"Omonijo Akintomiwa James" : "Who's This Guy 😕😕",
"Onasanya Solomon" : "I think he's really old.... He thinks too much 😐😐",
"Bello Emmanuelah Segun " : "A man named Segun 😐",
"Williams Damilola" : "I think this is Mr Dami.... He really Knows how to drum ooo... like fr 🥲🥲",
"Oluwatosin Sapphire Oguntuase" : "I don't Know how someone can always say something funny... He has grace for Drama tho 🤧 😅",
"Adedara Joshua" : "An Inquitive man... he ask questions like....🤧🤧. Come and teach me please🤧",
"Favour Oluwalade" : "Someone named after our coach sha 🙂‍↔️🙂‍↔️",
"Promise Morolake" : "A man who never fails his promises... Based on his name oo😅😅",
"Ogunlade Ayowande" : "Hope I know You 😶",
"Olamide Adeoye" : "I really Hope I know You 😶",
"Oluwatobi Olufidipe Covenant" : "Confident.. he's a good guy 🙂‍↕️",
"Oluwatoyin sunkanmi" : "Mr sunkanmi... I don't Know you sorry🥲🥲",
"Emmanuel Alabi Stephen" : "I know you In Jesus Name 😶‍🌫️😶‍🌫️",
"Olaoye Oluwafemi Charles" : "Mr charles... he has so much imagination of websites ehh... i think he knows a bit of UI/UX 😐",
"Adebowale Olamilekan" : "Don't know you boss 😐",
"Fawaz Olowoyo" : "NOPE.. NO idea.. I thought we only had one muslim person 😐😐",
"Emmanuel Segun Alebiosu" : "NO idea.. 😶",
"Oluwatosin Adeniyi" : "Let's meet please... I know you i guess 😅",
"Ademola Lawrence" : "NO idea.. 😶",
"Amusat Idris" : "My boss man... who passed Javascipt by grace... 🫂",
"Opeyemi Alebios" : "NO idea.. 😶",
"David Kusimo" : "NO idea.. 😶",
"Esther Oluwaseun" : "The Good Esther 🫠",
"Tope Eniola Eyitayo" : "NO idea.. 😶",
"Miracle Fawamide" : "NO idea.. 😶",
"Faith Fisayo" : "One Slim Girl like this",
"Samuel Ololade" : "NO idea.. 😶",
"Olawumi Michael Olalekan" : "Mr Micheal... Smart man😅",
"Akeju Tosin Christianah" : "NO idea.. 😶",
"Esther Royalty Akinfolahan" : "The lady who bullied my coach 😏",
"Blessing Ifeoma Ezieh" : "The Other lady who bullied my coach 😏",
"Bassey David" : "Another David 🫂",
"Okon Fawamide collins" : "NO idea.. 😶",
"Adeosun Oluwakemi" : "NO idea.. 😶",
"MR FAVOUR" : "My one and only COACH/MENTOR/CODING_MASTER 🫡🫡🫡🫡"
}


const beefinfo = {
"Williams David" : "One David, No trouble",
"Ogbor Isreal" : "But personally, he's a cool dude with a thick voice... too thick🤧",
"Akeem Osasana" : "He has some kind of accent when he speaks like this😅",
"Oluwafemi Bankole" : "Umm... i think this is the leader of Bugless right... 😅😅",
"Ogunmakin Sunday" : "Wait... are you in backend??",
"Adewumi Oriola Isreal" : "I'll know you soon don't worry🥱",
"Babatunde Oluwasola" : "I honestly don't Know what to say😕",
"Oluwaseun Adeomi" : "Must we complement on everyone sir?? 🤧",
"Daramola Emmanuel" : "Please raise your hand let me see you 😐",
"Omonijo Akintomiwa James" : "But he has a nice name sha 😅",
"Onasanya Solomon" : "Most inqusitive dev I know 🫡",
"Bello Emmanuelah Segun " : "Must Be a big man...",
"Williams Damilola" : "And He's a man of many talents.. I guess master of a few sha 😶‍🌫️",
"Oluwatosin Sapphire Oguntuase" : "He's also a really, really, nice man",
"Adedara Joshua" : "He also has somekind of accent too..",
"Favour Oluwalade" : "But i still don't know him 😶",
"Promise Morolake" : "I don't know you ooo!",
"Ogunlade Ayowande" : "And if not... you're free to meet me sha 🙂‍↕️",
"Olamide Adeoye" : "Is he DEE OLAMIDE musician like this 😅",
"Oluwatobi Olufidipe Covenant" : "He codes too sha.",
"Oluwatoyin sunkanmi" : "But sounds like a good guy sha",
"Emmanuel Alabi Stephen" : "Are you the Mr Emmanuel In front of me... ",
"Olaoye Oluwafemi Charles" : "And a really favoured man.",
"Adebowale Olamilekan" : "STILL DON'T KNOW YOU BRO... SORRY 😐",
"Fawaz Olowoyo" : "Nice to meet you in advance😐",
"Emmanuel Segun Alebiosu" : "How many Mr Emmanuel's are here gon.. 😅",
"Oluwatosin Adeniyi" : "Miss Tosin?????????",
"Ademola Lawrence" : "LAWRENCE OYOR... big man",
"Amusat Idris" : "Man is rich oo.. bill him please 😶",
"Opeyemi Alebios" : "Name's familure tho",
"David Kusimo" : "Still NO idea.. 😶",
"Esther Oluwaseun" : "I hope 😶",
"Tope Eniola Eyitayo" : "STILL... NO IDEA 😶",
"Miracle Fawamide" : "GOD HAVE MERCY ON ME. WHERE ARE YOU GUYS COMING FROM 😶",
"Faith Fisayo" : "She's Out already na",
"Samuel Ololade" : "This is all I know about you (NOTHING)😅 ",
"Olawumi Michael Olalekan" : "He's a leader by birth",
"Akeju Tosin Christianah" : "I do know a christianah sha",
"Esther Royalty Akinfolahan" : "Please don't apologize to our coach.. using you as our lecture example has been really understandable for me 😅",
"Blessing Ifeoma Ezieh" : "LET'S KEEP THE BEEF ON FIRE  😅",
"Bassey David" : "Maybe with the O like DAVIDO",
"Okon Fawamide collins" : "Collins... hmmm",
"Adeosun Oluwakemi" : "STILL. NO idea.. 😶",
"MR FAVOUR" : "Someone said my coach likes food 😅"
}



const input = document.querySelector("#nameList");
const beefName = document.querySelector("#beefName");
const searchBtn = document.querySelector("#searchBtn");
const showDescription = document.querySelector("#nameResult");
const trueFalse = document.querySelector(".clear-container");
const trueValue = document.querySelector(".true");
const falseValue = document.querySelector(".false");
const container = document.querySelector(".list-container")


searchBtn.addEventListener('click', () => {

    if (beefList[input.value]) {
        showDescription.innerHTML = beefList[input.value] + "<br><hr>" + beefinfo[input.value];
        showDescription.style = "background: white";
        trueFalse.style = "opacity: 1"
    }else if (input.value != beefList) {
        showDescription.textContent = "Name not found";
        showDescription.style = "background: white"

    }


})

trueValue.addEventListener('click',() => {
    container.classList.add("animate-border");
    container.classList.remove("false-border");
    // trueFalse.style = "opacity: 0"
})

falseValue.addEventListener('click',() => {
    container.classList.add("false-border");
    container.classList.remove("animate-border");
    // trueFalse.style = "opacity: 0"

})