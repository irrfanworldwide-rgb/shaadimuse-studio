export const designs = [
 ["royal-maroon","Royal Maroon","Wedding","#541926","#f2d7a0","A palace arch traced in antique gold, set against deep maroon."],
 ["ivory-florals","Ivory Florals","Wedding","#f6efdf","#764a38","Botanical linework on warm ivory for a garden celebration."],
 ["emerald-nikah","Emerald Nikah","Nikah","#153e36","#f4dba2","Geometric gold stars and a pointed arch in rich emerald."],
 ["marigold-haldi","Marigold Haldi","Haldi","#ffdc79","#78401d","Marigold garlands on saffron paper for a sunlit Haldi."],
 ["henna-paisley","Henna Paisley","Mehndi","#dce4bd","#38533d","Fine paisley curls on a soft pistachio ground."],
 ["blush-engagement","Blush Engagement","Engagement","#f3dedd","#6a3844","Interlocking rings framed by rose borders and delicate leaves."]
].map(([slug,name,occasion,paper,ink,description])=>({slug,name,occasion,paper,ink,description}));
export const sample={first:"Aarav",second:"Anaya",date:"2027-12-12",time:"18:00",venue:"Jaipur, Rajasthan"};
export const origin=(process.env.NEXT_PUBLIC_SITE_URL||"").replace(/\/$/,"");
export function metadata(title,description,path){return {title,description,alternates:origin?{canonical:origin+path}:undefined,openGraph:{title,description,type:"website",locale:"en_IN",siteName:"ShaadiMuse Studio",...(origin?{url:origin+path}:{})}}}
