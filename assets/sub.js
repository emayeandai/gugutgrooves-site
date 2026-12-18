const COMMON={
 en:{trace:"Trace",learn:"Learn",play:"Play",soon:"Coming soon",notify:"Notify me",foot:"© 2026 Gugut Grooves · A Hahu Grooves brand",about:"About the creator"},
 pl:{trace:"Rysuj",learn:"Ucz się",play:"Baw się",soon:"Już wkrótce",notify:"Powiadom mnie",foot:"© 2026 Gugut Grooves · Marka Hahu Grooves",about:"O twórczyni"},
 am:{trace:"ይከተሉ",learn:"ይማሩ",play:"ይጫወቱ",soon:"በቅርቡ",notify:"አሳውቁኝ",foot:"© 2026 ጉጉት ግሩቭስ · የሀሁ ግሩቭስ ብራንድ",about:"ስለ ፈጣሪዋ"}
};
let cur="en";
function setLang(l){cur=COMMON[l]?l:"en";const d=Object.assign({},COMMON[cur],(window.PAGE_T||{})[cur]||{});document.documentElement.lang=cur;
 document.querySelectorAll("[data-i18n]").forEach(e=>{const k=e.dataset.i18n;if(d[k])e.textContent=d[k]});
 document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===cur));
 try{localStorage.setItem("gg-lang",cur)}catch(e){}}
document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));
let saved=null;try{saved=localStorage.getItem("gg-lang")}catch(e){}
const nav=(navigator.language||"en").slice(0,2);setLang(saved||(COMMON[nav]?nav:"en"));
