"use strict";

// Stable IDs are the only values eligible to leave the page. No free-text fallback.
const resolutionTopics = {
  running:["Running", /\b(?:run(?:ning|s)?(?! (?:a |my |the )?(?:own )?(?:business|company|startup|errands|store|shop|team|project|club|for office))|jog(?:ging)?|(?:half )?marathons?|(?:5|10) ?k(?:m)?(?! (?:dollars|usd)))\b/],
  fitness:["Exercise & strength", /\b(?:gym|work ?outs?|working out|get in shape|get into shape|exercise|exercising|fitness|fit|lifting|lift weights|muscle|stronger|strength training|pilates|yoga|push ?ups?)\b/],
  walking:["Walking", /\b(?:walks?|walking|steps)\b/],
  sport:["Sports", /\b(?:sports?|tennis|pickleball|soccer|football|swim(?:ming)?|basketball|cycling|biking|climbing|skiing)\b/],
  eating:["Eating healthier", /\b(?:eat(?:ing)? (?:more |less )?(?:better|health\w*|clean|vegetables|veggies|protein|fruit|junk food)|healthy (?:meals|food|diet)|nutrition|less sugar|meal prep)\b/],
  cooking:["Cooking & baking", /\b(?:cook(?:ing)?|bake|baking|recipes?|homemade)\b/],
  sleep:["Sleep", /\b(?:sleep\w*|bedtime|bed earlier|early to bed|wake up early|wake up earlier)\b/],
  water:["Drinking more water", /\b(?:drink(?:ing)? (?:more )?water|more water|hydration|hydrate[ds]?)\b/],
  saving:["Saving money", /\b(?:sav(?:e|ing)(?: up| more(?! time)| money| cash| for| \d+[km]?)|savings|budget\w*|spend(?:ing)? less|cut spending|pay off|debt|emergency fund)\b/],
  investing:["Investing", /\b(?:invest(?:ing|ments?)?|stocks?|retirement fund)\b/],
  books:["Reading", /\b(?:read(?:ing)?(?! (?:my |the )?(?:email|messages|room))|books?(?! (?:a |my |the )?(?:flight|trip|hotel))|novels?)\b/],
  travel:["Travel", /\b(?:travel\w*|trips?|abroad|vacations?|countries|backpacking|see the world|visit (?!my |family|friends|home)\w+)\b/],
  friends:["Friendships", /\b(?:friends?|friendships?|meet (?:new |more )?people|socialize|socialise|reconnect)\b/],
  family:["Family time", /\b(?:family|parents?|mom|mum|dad|grandparents?|kids|children|siblings?|call home)\b/],
  love:["Dating & relationships", /\b(?:dating|dates|find love|fall in love|relationship\w*|married|partner|boyfriend|girlfriend)\b/],
  work:["Career growth", /\b(?:career|jobs?|promot(?:ed|ion)|internships?|raise at work|new role|switch roles)\b/],
  business:["Starting a business", /\b(?:business|start ?up|entrepreneur\w*|side hustle|start (?:a |my )?company)\b/],
  learning:["Education & skills", /\b(?:study\w*|graduat\w*|courses?|degree|school|college|university|new skills?|coding|learn to code|certification)\b/],
  language:["Learning languages", /\b(?:languages?|duolingo|spanish|french|mandarin|chinese|english|korean|japanese|italian|german|portuguese)\b/],
  music:["Making music", /\b(?:piano|guitar|violin|flute|singing|drums|songwriting|play music|make music|write (?:a )?song)\b/],
  art:["Art & creative projects", /\b(?:art|painting|draw(?:ing)?|creative|create more|pottery|knit\w*|crochet\w*|design|side projects?)\b/],
  photos:["Photography & video", /\b(?:photos?|photograph\w*|films?|videos?|pictures?|camera)\b/],
  writing:["Writing & journaling", /\b(?:writ(?:e|ing)|journal\w*|blog\w*|diary|newsletter)\b/],
  digital:["Less screen time", /\b(?:screen ?time|doomscroll\w*|scrolling|less social media|unplug|phone less|less time on (?:my )?phone)\b/],
  mindful:["Mindfulness", /\b(?:meditat\w*|mindful\w*|gratitude|be present|more present|slow down|stress less)\b/],
  home:["Home & organization", /\b(?:declutter\w*|organiz\w*|organis\w*|tidy|clean my|buy (?:a |my )?(?:house|home)|move (?:out|to|into))\b/]
};

function topicIds(lines){
  const found=new Set();
  for(const line of lines){
    const text=line.toLowerCase().replace(/[$£€]\s*[\d,.]+[km]?/g," money ").replace(/\b(sav(?:e|ing)|invest(?:ing)?) (?:5|10)k\b/g,"$1 money").replace(/\b(writ(?:e|ing)|publish(?:ing)?) (?:a |my |my first )?(?:book|novel)\b/g,"write").replace(/[^a-z0-9]+/g," ").trim();
    for(const [id,[,pattern]] of Object.entries(resolutionTopics)){
      if(pattern.test(text))found.add(id);
    }
  }
  return [...found].sort();
}
if(typeof module!=="undefined")module.exports={resolutionTopics,topicIds};
