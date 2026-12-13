import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const origin = process.env.SITE_URL || 'https://dakwerken-vanackere.pages.dev';
const tel="0468 49 47 28", call="tel:+32468494728", email="algemenedakwerkend.v@outlook.com", fb="https://www.facebook.com/profile.php?id=61574321443925&locale=nl_BE", maps="https://www.google.com/maps/search/?api=1&query=Waalstraat+126+9870+Zulte+Belgi%C3%AB";
const photos=[
 ['pannendak-tuinzijde','Tuinzijde van het afgewerkte pannendak met dakkapellen en dakvensters',718,541],
 ['dakkapellen-lendelede','Antracietkleurige dakpannen rond twee gemetselde dakkapellen in Lendelede',1269,718],
 ['woning-met-bijgebouw','Overzicht van de woning en het bijgebouw in Lendelede',1076,341],
 ['pannen-leggen','De eerste rijen dakpannen langs de nok en de zijkant van het dak',718,837],
 ['onderdak','Onderdak aan de dakvoet en rond de dakkapel',718,1130],
 ['panlatten-dakkapellen','Panlatten en houten oversteek van beide dakkapellen',718,860],
 ['hellend-dak-in-opbouw','Helling met panlatten vóór de plaatsing van de dakpannen',718,515],
 ['plat-dak-dichting','Plat dak met afgewerkte dakranden en tijdelijk afgedekte opening',718,954],
 ['aansluiting-gevel','Aansluiting van de dakdichting tegen de bakstenen gevel',718,1270],
 ['isolatieplatendak','Isolatieplaten rond de opstand en langs de rand van het platte dak',718,954],
 ['dampscherm','Dampscherm op de dakvloer met een houten opstand',718,1270],
 ['dakvloer','Houten dakvloer en kader voor een uitsparing in het platte dak',718,1270]
];
const src=i=>'/assets/photos/'+photos[i][0]+'.jpg';
const photo=(i,c='',now=false)=>`<img class="${c}" src="${src(i)}" width="${photos[i][2]}" height="${photos[i][3]}" alt="${photos[i][1]}" loading="${now?'eager':'lazy'}" decoding="async" ${now?'fetchpriority="high"':''}>`;
const paths={
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
 pin:'<path d="M20 10c0 5.3-8 12-8 12s-8-6.7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 file:'<path d="M13.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5zM13 2v6.5h7M8 13h8m-8 4h6"/>',
 gallery:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
 down:'<path d="m5 9 7 7 7-7"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 close:'<path d="m5 5 14 14m0-14L5 19"/>', plus:'<path d="M12 4v16M4 12h16"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 fb:'<path fill="currentColor" stroke="none" d="M24 12A12 12 0 1 0 10.1 23.85v-8.4h-3V12h3V9.36c0-2.99 1.8-4.65 4.54-4.65 1.32 0 2.7.24 2.7.24v2.96h-1.52c-1.5 0-1.96.94-1.96 1.89V12h3.33l-.54 3.45h-2.79v8.4A12 12 0 0 0 24 12Z"/>',
 copy:'<rect x="8" y="8" width="13" height="14" rx="2"/><path d="M16 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h.2"/>',
 pause:'<path d="M9 6v12m6-12v12"/>',play:'<path d="m8 5 10 7-10 7z"/>',
 roof:'<path d="M2 32 25 10h22l15 22H33L19 16M2 32h6L22 19m-13 13v21h46V32m-31 0v21M41 10l15 22M33 10l15 22M25 10l15 22M25 23h31M21 17h30M30 28h29M14 53V39h10M34 38h14v9H34zM41 38v9"/>',
 flat:'<path d="M4 18 42 8l18 6v6l-37 9-19-5zM4 18l19 5 37-9m-37 9v6m-15-4v24l15 5 33-9V21M23 54V29M30 52V35l19-5v17m-11 3V33M13 45V33l5 2v12z"/>',
 layers:'<path d="m3 18 29-12 29 12-29 12zM3 18v6l29 12 29-12v-6M32 30v6M10 27l-7 3v6l29 12 29-12v-6l-7-3M3 30l29 12 29-12M32 42v6M10 39l-7 3v5l29 12 29-12v-5l-7-3M3 42l29 12 29-12M32 54v5M14 22l28-12m-18 17 29-12"/>',
 timber:'<path d="M2 42 26 12h14l22 30h-6L33 13l-1 1L8 42zM6 42v7h52v-7M15 33h34M32 15v27M20 27l12 15 12-15M14 42h37M12 49v6M52 49v6M7 49v6h10M57 49v6H47"/>'
};
function icon(k,c=''){
 const large=['roof','flat','layers','timber'].includes(k)
 return `<svg class="icon ${large?'drawing ':''}${c}" width="${large?64:24}" height="${large?64:24}" viewBox="0 0 ${large?'64 64':'24 24'}" fill="none" stroke="currentColor" stroke-width="${large?'2.1':'1.7'}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]}</svg>`
}
const services=[
 {slug:'hellende-daken',name:'Hellende daken',ico:'roof',img:0,detail:3,proj:0,intro:'Van het onderdak tot de nok. We plaatsen dakpannen en werken de randen, dakvensters en dakkapellen zorgvuldig af.',heading:'Welke pan past op uw dak?',text:'De vorm en kleur van uw dakpannen bepalen mee het gezicht van uw woning. Het type dakpan stemmen we af op de helling van uw dak en de plaats van de dakvensters. Bij een bestaand dak bekijken we eerst welke delen we kunnen behouden.',items:[['Onderdak en latten','Onder de pannen komt een tweede beschermlaag. Tengellatten en panlatten vormen de basis voor de rijen dakpannen.'],['Plaatsing van de pannen','We stemmen de verdeling van de pannen af op de nok, de gevelranden en de uitsparingen voor ramen.'],['Dakkapellen en dakvensters','We werken rond elke opening de aansluiting met het onderdak en de pannen af. Bekijk de twee gemetselde dakkapellen in Lendelede.']],faq:['Kan ik dakvensters laten voorzien?','Bespreek het gewenste aantal en de positie van de vensters bij uw aanvraag. Zo kunnen we de openingen en de aansluiting met de dakbedekking mee opnemen in de offerte.']},
 {slug:'platte-daken',name:'Platte daken',ico:'flat',img:8,detail:7,proj:1,intro:'Voor een aanbouw of een volledige woning verzorgen we de opbouw, de dakdichting en de aansluitingen tegen de gevel.',heading:'Een plat dak tegen een bestaande gevel',text:'Een plat dak vraagt om een goede afvoer van regenwater. We bekijken waar het water naartoe kan, hoeveel hoogte er is voor isolatie en hoe het dak aansluit op ramen en muren. Die details bepalen de opbouw van uw dak.',items:[['Dakvloer','We bekijken de ondergrond en de plaats van openingen. Houten opstanden vormen de basis rond een dakopening.'],['Dampscherm en isolatie','Bij een warm dak brengen we het dampscherm en de isolatie boven de dakvloer aan. De platen sluiten aan tegen de opstanden.'],['Dakdichting','We werken het dakvlak, de randen en de aansluiting tegen de gevel af. Op de werffoto’s ziet u hoe de dichting langs de muur doorloopt.']],faq:['Kan ik een opening voor een lichtkoepel voorzien?','Ja, vermeld de gewenste plaats en afmetingen bij uw aanvraag. Zo kunnen we de opstand en de aansluiting met de dakdichting vooraf bekijken.']},
 {slug:'dakisolatie',name:'Dakisolatie',ico:'layers',img:9,detail:10,proj:1,intro:'We stemmen de isolatie af op de bestaande dakopbouw, de beschikbare ruimte en de afwerking aan de randen.',heading:'Hoe dik kan de isolatie zijn?',text:'Hoeveel ruimte zit er tussen het dakvlak en de onderkant van een raam? Hoe hoog komen de dakranden? Bij een plat dak bepalen die maten hoeveel plaats er is voor isolatie en de afwerking erboven.',items:[['Bestaande opbouw','Vertel ons wat er vandaag al op of onder uw dak ligt. Een foto of doorsnede van de plannen helpt om de mogelijkheden in te schatten.'],['Materiaal en dikte','We bespreken welke isolatie bij de dakconstructie past. Ook de beschikbare hoogte aan ramen en opstanden telt mee.'],['Doorlopende isolatielaag','We snijden de platen op maat rond de dakopeningen en sluiten ze aan langs de gevel en de andere randen van het dak.']],faq:['Kan ik mijn dak tegelijk laten vernieuwen en isoleren?','Dat bekijken we graag samen. Bij een nieuwe dakbedekking kunnen we de isolatie en de aansluitingen rond dakranden en openingen meteen mee plannen.']},
 {slug:'dakschrijnwerk',name:'Dakschrijnwerk',ico:'timber',img:11,detail:5,proj:1,intro:'Van een houten dakvloer tot de omkasting van een dakopening. We maken het schrijnwerk op maat van uw dak.',heading:'Houtwerk onder de dakbedekking',text:'Het houtwerk bepaalt waar de dakbedekking en de isolatie straks aansluiten. Bij een uitsparing in een plat dak houden we bijvoorbeeld al bij de plaatsing van de houten opstand rekening met de dikte van de isolatie.',items:[['Houten dakvloer','De plaatbekleding vormt een doorlopende ondergrond voor de volgende lagen van het platte dak.'],['Opstanden en uitsparingen','We werken een opening in de dakvloer af met een houten kader op maat. De opstand krijgt rondom een aansluiting op de dakdichting.'],['Lattenwerk','Op een hellend dak bepalen de afmetingen van de pannen mee de afstand tussen de panlatten. Ook rond de dakkapellen loopt het lattenwerk door.']],faq:['Welke afmetingen geef ik best door?','De geschatte lengte en breedte van het dak en van eventuele openingen helpen al. Stuur gerust ook een plan of een overzichtsfoto mee.']}
];
const projects=[
 {slug:'pannendak-lendelede',name:'Pannendak in Lendelede',type:'Hellend dak',img:1,gallery:[4,6,5,3,1,0,2],labels:['Het onderdak','Het lattenwerk','Rond de dakkapellen','De pannen op hun plaats','De afgewerkte voorzijde','De tuinzijde met dakvensters','De woning en het bijgebouw'],intro:'Op deze bakstenen woning in Lendelede loopt het donkere pannendak rond twee gemetselde dakkapellen. Aan de tuinzijde laten extra dakvensters licht binnen.',heading:'Van het onderdak tot de nok',text:'Op de eerste werffoto’s ziet u het blauwe onderdak nog tussen het houtwerk. Daarna volgen de panlatten en de rijen dakpannen. De laatste beelden tonen hoe de nok, de dakranden en de aansluitingen rond de vensters samenkomen.'},
 {slug:'plat-dak-aanbouw',name:'Plat dak op een aanbouw',type:'Plat dak',img:8,gallery:[11,10,9,7,8],labels:['De houten dakvloer','Het dampscherm','Isolatie rond de opstand','De dakdichting','De aansluiting op de gevel'],intro:'Bij deze aanbouw bouwden we het platte dak laag voor laag op. De houten opstand in het midden houdt een opening vrij voor daglicht.',heading:'Van houten dakvloer tot dakdichting',text:'De houten dakvloer vormt de basis. Daarboven ziet u achtereenvolgens het dampscherm en de op maat gesneden isolatieplaten. Langs de bestaande bakstenen gevel loopt de dakdichting omhoog tegen de muur.'}
];
const srv=s=>'/diensten/'+s.slug+'/',prj=p=>'/realisaties/'+p.slug+'/';
const logo=`<img class="dv" src="/assets/dv.svg" alt="" width="90" height="60">`,type=`<img class="word" src="/assets/vanackere.svg" alt="Dakwerken Vanackere" width="754" height="179">`;
const links=[['/','Home'],['/diensten/','Diensten'],['/realisaties/','Realisaties'],['/over-ons/','Over ons'],['/contact/','Contact']];
const label=t=>`<div class="label">${t}</div>`;
const btn=(h,t,i='',c='')=>`<a class="btn ${c}" href="${h}">${i?icon(i):''}<span>${t}</span></a>`;
const quote=(s='',c='')=>btn('/offerte/'+(s?'?dienst='+s:''),'Offerte aanvragen','file',c);
const phone=(c='glass')=>btn(call,tel,'phone',c);
const ext=(h,body,c='')=>`<a class="${c}" href="${h}" target="_blank" rel="noopener noreferrer">${body}</a>`;
const currentService=path=>services.find(s=>srv(s)===path)?.slug||'';
const nav=(path)=>`<header class="mast"><div class="wrap head">
<a class="brand" aria-label="Dakwerken Vanackere – Home" href="/">${logo}</a>
<nav class="mainnav" id="mainnav" aria-label="Hoofdnavigatie">${links.map(([href,t],i)=>`<div class="navitem"><a href="${href}" class="navlink${path===href||(i&&path.startsWith(href))?' active':''}" ${path===href?'aria-current="page"':''}>${t}</a>${i===1?`<button class="drop-toggle" aria-label="Toon diensten" aria-controls="sub" aria-expanded="false">${icon('down')}</button><div class="drop" id="sub" hidden>${services.map(s=>`<a href="${srv(s)}">${icon(s.ico)}${s.name}</a>`).join('')}</div>`:''}</div>`).join('')}
<div class="mobile-links">${phone('dark')}${quote(currentService(path),'outline')}</div></nav>
<div class="navtools">${quote(currentService(path))}<a class="mob-call" href="${call}" aria-label="Bel ${tel}">${icon('phone')}</a><button type="button" class="menu" aria-label="Menu openen" aria-controls="mainnav" aria-expanded="false"><span></span><span></span></button></div>
</div></header>`;
const emailLabel=email.replace('@','<wbr>@');
const footer=`<footer><div class="wrap"><div class="foot-grid">
<div class="foot-brand"><a href="/" aria-label="Dakwerken Vanackere – Home">${logo}${type}</a>${ext(fb,icon('fb')+'<span>Volg ons op Facebook</span>','follow')}</div>
<div><h3>Navigatie</h3>${links.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}<a href="/offerte/">Offerte aanvragen</a></div>
<div><h3>Diensten</h3>${services.map(s=>`<a href="${srv(s)}">${s.name}</a>`).join('')}</div>
<div class="foot-contact"><h3>Contact</h3><a href="${call}">${icon('phone')}${tel}</a><a href="mailto:${email}">${icon('mail')}<span>${emailLabel}</span></a>${ext(maps,icon('pin')+'<span>Waalstraat 126<br>9870 Zulte</span>')}<span class="vat">BTW BE 1021.537.583</span></div></div>
<div class="lower"><span>© ${new Date().getFullYear()} Dakwerken Vanackere</span><div><a href="/algemene-voorwaarden/">Algemene voorwaarden</a><a href="/privacybeleid/">Privacybeleid</a><a href="/cookies/">Cookies</a></div>
${ext('https://marleo.tech/','<span>Gemaakt door</span><img src="/assets/marleo-tech.svg" alt="Marleo Tech" width="127" height="28">','maker')}</div></div></footer>`;
function cta(slug=''){return `<section class="endcta"><div class="wrap"><div>${label('Contact')}<h2>Bespreek uw dak met Dylan</h2></div><div class="buttons">${quote(slug)}${phone()}</div></div></section>`}
const sliders=(count)=>`<div class="controls"><div class="progress" aria-hidden="true"><span class="num">01</span><span class="progress-line"><span style="width:${100/count}%"></span></span><span>0${count}</span></div><button class="circle prev" aria-label="Vorige foto">${icon('left')}</button><button class="circle next" aria-label="Volgende foto">${icon('right')}</button></div>`;
const band=`<nav class="bands" aria-label="Dakwerken per dienst"><div class="wrap">${services.map(s=>`<a href="${srv(s)}">${icon(s.ico)}<span>${s.name}</span></a>`).join('')}</div></nav>`;
const motionMark=readFileSync('dist/assets/dv.svg','utf8').replace('<svg ','<svg class="moving-mark" ');
const intro=`<div class="intro" aria-hidden="true"><div class="roof-veil"><svg class="roof-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" fill="none" stroke="white" stroke-width=".58"><path d="M-1 488L410 90L526 202V121H586V260L841 501M-1 456L410 58l93 90M609 248L870 501"/><path d="M-1 364H1001M410 0V500M586 0V500M-1 90H1001"/></svg></div><div class="intro-stack">${motionMark}${type}</div></div>`;
const homeHero=`<section class="hero slider" aria-label="Dakwerken Vanackere in beeld" aria-roledescription="carrousel">
<div class="stage">${[1,6,0].map((n,i)=>`<div class="scene${!i?' on':''}" aria-hidden="${!!i}">${photo(n,'',!i)}</div>`).join('')}</div>
<div class="shade"></div>
<div class="wrap herowrap"><div class="herocopy">
<div class="place">${icon('pin')}<span>Zulte &amp; omgeving</span></div>
<h1>${type}</h1>
<p>Dylan Vanackere plaatst en isoleert hellende en platte daken in de streek rond Zulte.</p>
<div class="buttons">${btn('/realisaties/','Bekijk de werven','')}${phone()}</div></div>
<div class="herofoot"><a class="photo-credit" href="/realisaties/pannendak-lendelede/"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6.5h4L9 4h6l2 2.5h4q1.5 0 1.5 1.5v10q0 1.5-1.5 1.5H3q-1.5 0-1.5-1.5V8q0-1.5 1.5-1.5Z"/><circle cx="12" cy="12.5" r="4.3"/></svg><span>Lendelede</span><span class="view-name" aria-live="polite">Straatzijde</span></a>${sliders(3)}</div>
</div></section>`;
function projectsGrid(){return `<div class="projects">${projects.map((p,i)=>`<a class="project" href="${prj(p)}"><div class="media">${photo(i===0?0:8)}<span class="project-action">Bekijk project</span></div><div class="pmeta"><div><span class="meta">${p.gallery.length} foto’s</span><h3>${p.name}</h3></div><span class="roundplus">${icon('plus')}</span></div></a>`).join('')}</div>`}
const faqs=[
 ['Waar voeren jullie dakwerken uit?','Dakwerken Vanackere is gevestigd in Zulte. We werken ook in de omliggende gemeenten, zoals u ziet bij onze realisatie in Lendelede. Bezorg ons uw gemeente om uw project te bespreken.'],
 ['Wat kost een nieuw dak?','De prijs hangt onder meer af van de oppervlakte, de dakvorm, de bereikbaarheid en het aantal dakvensters of dakkapellen. Ook de bestaande dakopbouw speelt mee. Met enkele foto’s en de afmetingen kunnen we uw vraag al gerichter bekijken.'],
 ['Welke informatie bezorg ik voor een offerte?','Vermeld het type dak, de locatie en welke werken u voor ogen hebt. Voeg eventueel een plan of enkele foto’s toe aan uw e-mail. De exacte afmetingen hoeft u nog niet te kennen.'],
 ['Kan ik foto’s van mijn dak meesturen?','Ja. Vul de offerteaanvraag in en open de voorbereide e-mail. Voeg daar uw foto’s toe voordat u de mail verstuurt. Een overzichtsfoto en een detail van de plek waar u werken plant, zijn het nuttigst.']
];
function faq(list=faqs){return `<section class="section faq"><div class="wrap duo"><div>${label('Over uw dak')}<h2>Veelgestelde vragen</h2></div><div>${list.map(([q,a])=>`<details name="faq"><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>`}
const stages=[
 [6,'Lattenwerk','De panlatten lopen in rechte rijen over de hele breedte van het dak. Rond de twee dakkapellen ziet u hoe ze tegen het metselwerk aansluiten.'],
 [3,'Dakpannen','Bij de dakrand en de nok liggen de pannen al op hun plaats. In het midden ziet u nog het lattenwerk waarop de volgende rijen komen.'],
 [1,'Afwerking','De donkere pannen liggen nu rondom beide dakkapellen. Onderaan loopt de goot in één lijn door over de hele voorgevel.']
];
const work=`<section class="section wrap fieldwork" aria-labelledby="werftitel"><div class="work-head">${label('Op de werf')}<h2 id="werftitel">Twee dakkapellen in Lendelede</h2></div>
<div class="field-photo">${stages.map(([id],j)=>'<div aria-hidden="'+(j!==0)+'" class="phase '+(j?'':'current')+'">'+photo(id)+'</div>').join('')}</div>
<div class="work-choices"><div class="steps" role="group" aria-label="Kies een fase van de dakwerken">${stages.map(([,text],i)=>'<button aria-pressed="'+(i===0)+'">'+text+'</button>').join('')}</div>
<div class="step-copy" aria-live="polite">${stages.map(([,,p],i)=>'<p'+(i?' hidden':'')+'>'+p+'</p>').join('')}</div>
<a class="album" href="${prj(projects[0])}">Alle zeven werffoto’s bekijken</a></div></section>`;
const home=homeHero+`<div id="ontdek">${band}</div>`+work+`<section class="flatstory"><div class="wrap section feature"><div class="copy">${label('Plat dak op een aanbouw')}<h2>Hoe zit een plat dak in elkaar?</h2><p>Onder de grijze dakdichting liggen een houten vloer, een dampscherm en isolatieplaten. Op deze werf legden we elke laag vast op foto, tot aan de aansluiting met de bakstenen gevel.</p>${btn(prj(projects[1]),'Bekijk de vijf werffoto’s','','glass')}</div><div class="media portrait">${photo(9)}</div></div></section>
<section class="wrap section meet"><div><h2>Dylan Vanackere</h2><p>Waalstraat 126, Zulte</p></div><div class="copy"><p>Wilt u weten of uw dak aan vernieuwing toe is? Bel Dylan rechtstreeks of stuur een foto van uw dak mee met uw aanvraag. Beschrijf kort wat u hebt opgemerkt en in welke gemeente u woont.</p><div class="buttons">${phone('dark')}${quote('','outline')}</div></div></section>`;

const subhero=(t,d,i,back='Home',url='/')=>`<section class="subhero sub-${i}">${i!==null?photo(i,'subpic',true):''}<div class="wrap"><a class="crumb" href="${url}">${back}</a><h1>${t}</h1>${d?`<p>${d}</p>`:''}</div></section>`;
const servicePage=subhero('Onze diensten','We plaatsen hellende en platte daken en verzorgen ook de isolatie en het bijhorende schrijnwerk.',6)+`<section class="wrap service-list">${services.map(s=>`<article><a class="media" href="${srv(s)}" aria-label="${s.name}">${photo(s.img)}</a><div class="copy">${icon(s.ico)}<h2><a href="${srv(s)}">${s.name}</a></h2><p>${s.intro}</p>${btn(srv(s),'Bekijk de werkwijze','','outline')}</div></article>`).join('')}</section>`+cta();
const listItems=items=>`<div class="items">${items.map(([h,t])=>`<div><h3>${h}</h3><p>${t}</p></div>`).join('')}</div>`;
const serviceDetail=s=>subhero(s.name,s.intro,s.img,'Alle diensten','/diensten/')+`
<section class="wrap section duo service-intro"><div class="copy">${icon(s.ico)}<h2>${s.heading}</h2><p>${s.text}</p>${quote(s.slug,'dark')}</div>${listItems(s.items)}</section>
<section class="soft"><div class="wrap section feature"><div class="media portrait">${photo(s.detail)}</div><div class="copy">${label('Op de werf')}<h2>${projects[s.proj].name}</h2><p>${projects[s.proj].intro}</p>${btn(prj(projects[s.proj]),'Bekijk het project','gallery','dark')}</div></div></section>`+faq([s.faq,faqs[1],faqs[2]])+band+cta(s.slug);
const projectPage=subhero('Realisaties','Het pannendak in Lendelede en een plat dak op een aanbouw. Volg beide werven op foto.',2)+`<section class="wrap section index-projects">${projectsGrid()}</section>`+cta();
const projectDetail=(p,i)=>subhero(p.name,p.intro,p.img,'Alle realisaties','/realisaties/')+`
<section class="wrap section">
<div class="duo gintro"><div>${label(p.type)}<h2>${p.heading}</h2></div><p>${p.text}</p></div>
<div class="grid-photos photos-${i}">${p.gallery.map((id,j)=>`<button class="zoom" data-photo="${j}" aria-label="Vergroot foto ${j+1} – ${p.labels[j]}"><span class="media">${photo(id)}<span class="maximize">${icon('expand')}</span></span><span class="caption">${p.labels[j]}</span></button>`).join('')}</div>
<div class="next-project"><span>Volgende realisatie</span><a href="${prj(projects[1-i])}">${projects[1-i].name}</a></div>
</section>
<dialog class="lightbox" aria-label="Projectfoto’s"><div class="light-inner"><button aria-label="Sluiten" class="circle close">${icon('close')}</button><div class="full-photo"><img src="${src(p.gallery[0])}" alt="" loading="lazy"></div><div class="bottom"><span class="light-cap" aria-live="polite"></span>${sliders(p.gallery.length)}</div></div></dialog>`+cta(services[i].slug);
const werkwijze=[['Vertel ons over uw dak','Waar ligt de woning? Gaat het om een nieuw dak of om werken aan een bestaand dak? Via telefoon of e-mail kunt u uw plannen al kort toelichten.'],['Bespreek de mogelijkheden','We bekijken de opbouw van uw dak, de gewenste afwerking en de bereikbaarheid van de werf. Als er nog maten of details ontbreken, spreken we af wat we ter plaatse moeten bekijken.'],['Bekijk uw offerte','U krijgt een voorstel voor de afgesproken werken. We bespreken de uitvoering en de planning met u voor de werken starten.']];
const about=subhero('Over ons','Dakwerken en schrijnwerk vanuit de Waalstraat in Zulte.',3)+`
<section class="wrap section feature"><div class="media portrait">${photo(5)}</div><div class="copy">${label('Dakwerken Vanackere')}<h2>Dylan Vanackere</h2><p>Vanuit Zulte verzorgt Dylan Vanackere hellende en platte daken, dakisolatie en dakschrijnwerk. U kunt hem rechtstreeks bereiken op 0468 49 47 28.</p><p>Neem de woning in Lendelede. Vanop straat ziet u de twee dakkapellen en de donkere dakpannen. Op onze werffoto’s ziet u ook hoe het onderdak en de panlatten rond diezelfde dakkapellen aansluiten.</p>${btn('/realisaties/pannendak-lendelede/','Bekijk de werffoto’s','gallery','dark')}</div></section>
<section class="soft"><div class="wrap section duo"><div>${label('Onze werkwijze')}<h2>Hoe gaan we te werk?</h2></div>${listItems(werkwijze)}</div></section>`+faq([faqs[0],faqs[2]])+cta();
const contact=subhero('Contact','Een vraag over uw dak of plannen voor een verbouwing? Neem rechtstreeks contact op met Dylan.',1)+`
<section class="wrap section duo contact"><div class="copy">${label('Dakwerken Vanackere')}<h2>Bel of mail Dylan</h2>
<p>Bel ons om uw project te bespreken. Heeft u al foto’s, afmetingen of een plan? Stuur ze gerust per e-mail mee.</p>${quote('','dark')}</div>
<address class="contactlist">
<a href="${call}">${icon('phone')}<span><small>Bel Dylan</small>${tel}</span></a>
<a href="mailto:${email}">${icon('mail')}<span><small>Stuur een e-mail</small>${emailLabel}</span></a>
${ext(maps,icon('pin')+'<span><small>Bekijk op Google Maps</small>Waalstraat 126, 9870 Zulte</span>')}
${ext(fb,icon('fb')+'<span><small>Bekijk op Facebook</small>Dakwerken Vanackere</span>')}
</address></section>`+band;
const quotePage=subhero('Offerte aanvragen','Vertel ons welke werken u plant en waar we aan de slag mogen.',null)+`
<section class="wrap section duo qwrap"><div class="copy">${label('Uw project')}<h2>Uw aanvraag aan Dylan</h2><p>Vul uw gegevens in om een e-mail voor te bereiden. U kunt in uw mailprogramma foto’s en plannen toevoegen en de aanvraag zelf versturen.</p><p>Liever even overleggen? Bel Dylan rechtstreeks.</p>${phone('outline')}</div>
<form id="request" method="post" data-email="${email}">
<label for="dienst">Welke werken plant u?</label><div class="select"><select name="dienst" id="dienst">${services.map(s=>`<option value="${s.slug}">${s.name}</option>`).join('')}<option value="combinatie">Meerdere werken</option><option selected value="algemeen">Ik wil graag advies</option></select>${icon('down')}</div>
<div class="two"><label>Uw naam<input required name="naam" autocomplete="name" maxlength="80"></label><label>Gemeente van de werf<input name="plaats" required maxlength="80" autocomplete="address-level2"></label></div>
<div class="two"><label>E-mailadres<input type="email" name="mail" required maxlength="150" autocomplete="email"></label><label>Telefoon <span>(optioneel)</span><input type="tel" name="tel" autocomplete="tel" maxlength="30"></label></div>
<label>Vertel iets over uw project<textarea name="info" required rows="5" maxlength="1000" placeholder="Bv. We willen het platte dak van onze aanbouw laten isoleren. Het dak is ongeveer 30 m²."></textarea></label>
<p class="notice">Uw gegevens blijven op dit toestel tot u de e-mail verstuurt. Lees ons <a href="/privacybeleid/">privacybeleid</a>.</p>
<noscript><p>Om deze aanvraag voor te bereiden is JavaScript nodig. U kunt ook rechtstreeks mailen naar <a href="mailto:${email}">${emailLabel}</a>.</p></noscript><div class="buttons"><button class="btn dark" id="prepare" type="submit" disabled>${icon('mail')}E-mail voorbereiden</button></div>
<div id="draft" hidden><h3>Uw aanvraag staat klaar</h3><p>Open uw mailprogramma en verstuur de e-mail. Opent er geen mailprogramma? Kopieer dan het bericht en mail het naar <strong>${email}</strong>.</p><textarea readonly aria-label="Uw bericht" rows="8"></textarea><div class="buttons"><a class="btn dark" href="mailto:${email}" id="mail-link">${icon('mail')}Open e-mail</a><button type="button" class="btn outline" id="copy">${icon('copy')}<span>Kopieer bericht</span></button></div><p role="status" id="copied"></p></div>
</form></section>`;
const ID=`Dakwerken Vanackere is de handelsnaam van Dylan Vanackere, Waalstraat 126, 9870 Zulte, België. Ondernemingsnummer 1021.537.583, btw BE 1021.537.583. U bereikt ons op <a href="${call}">${tel}</a> of via <a href="mailto:${email}">${email}</a>.`;
const legal=[
['algemene-voorwaarden','Algemene voorwaarden','Voorwaarden voor het gebruik van de website, offerteaanvragen en de afspraken rond uw dakwerken.',[
 ['Identiteit',ID],
 ['Gebruik van de website','De teksten en projectfoto’s geven een beeld van onze werkwijze. Ieder dak is anders. Welke materialen en technieken voor uw woning geschikt zijn, beoordelen we op basis van uw concrete situatie. Vraag toestemming voor u teksten, foto’s of logo’s overneemt, behalve waar de wet het gebruik toestaat.'],
 ['Aanvragen en offertes','Een contact- of offerteaanvraag is vrijblijvend. Ze geldt op zichzelf niet als een bestelling. De offerte vermeldt de voorgestelde werken, prijs, btw en eventuele geldigheidsduur. Controleer de omschrijving en stel eventuele vragen vóór u akkoord gaat.'],
 ['Afspraken over de uitvoering','Voor de opdracht gelden de gemaakte afspraken, de aanvaarde offerte en de voorwaarden die u voor het sluiten van de overeenkomst hebt ontvangen en aanvaard. Bij afwijkingen hebben specifieke afspraken voor uw werf voorrang. De informatie op deze website wijzigt geen eerder gesloten overeenkomst.'],
 ['Planning en bijkomende werken','We stemmen de planning en de toegang tot de werf met u af. Wanneer het weer of de staat van de ondergrond gevolgen heeft voor de uitvoering, bespreken we de impact op de planning. Wijzigingen en bijkomende kosten leggen we vooraf aan u voor ter goedkeuring.'],
 ['Betaling en oplevering','De afgesproken prijs en de betalingsmomenten vindt u in de offerte of de overeenkomst. Neem bij vragen over een factuur of een opmerking over de uitvoering contact op met vermelding van de werf en, indien beschikbaar, het offerte- of factuurnummer.'],
 ['Consumentenrechten en klachten','Uw wettelijke rechten blijven gelden, inclusief een eventueel wettelijk herroepingsrecht en de toepasselijke garanties. Neem bij een klacht contact op via bovenstaand adres. Vinden we samen geen oplossing, dan kunt u als consument terecht bij de <a href="https://consumentenombudsdienst.be/nl" target="_blank" rel="noopener noreferrer">Consumentenombudsdienst</a>.']
]],
['privacybeleid','Privacybeleid','Hoe Dakwerken Vanackere omgaat met uw gegevens bij een bezoek aan deze website of een aanvraag.',[
 ['Wie is verantwoordelijk?',ID],
 ['Uw aanvraag','Het offerteformulier stelt op uw toestel een bericht op met uw naam, e-mailadres, eventueel uw telefoonnummer, de gemeente van de werf en de projectinformatie die u invult. Het formulier stuurt die gegevens niet door naar een databank. U beslist zelf of u het bericht via uw mailprogramma verstuurt. Vermijd overbodige persoonlijke informatie op foto’s.'],
 ['Waarom verwerken we gegevens?','We gebruiken de informatie die u per e-mail of telefonisch doorgeeft om uw vraag te beantwoorden, een offerte voor te bereiden en een eventuele overeenkomst uit te voeren. De rechtsgrond is het nemen van maatregelen op uw verzoek vóór een overeenkomst of de uitvoering ervan. Voor algemene correspondentie baseren we ons op ons gerechtvaardigd belang om vragen te behandelen. Boekhoudkundige gegevens verwerken we om wettelijke verplichtingen na te komen.'],
 ['Techniek en dienstverleners','Om de website te tonen en te beveiligen kan de hostingprovider technische gegevens verwerken, zoals uw IP-adres, het tijdstip, de gevraagde pagina en uw browsertype. We hebben een gerechtvaardigd belang bij een veilige en beschikbare website. Bij e-mailcontact verwerken ook mailproviders gegevens. Voor administratie kunnen gegevens terechtkomen bij onze boekhouder en bij bevoegde overheden wanneer dit wettelijk vereist is.'],
 ['Bewaring','We bewaren correspondentie voor de behandeling en opvolging van uw aanvraag. Zodra die is afgerond en de informatie hiervoor niet meer nodig is, verwijderen we ze, behalve als we gegevens nog nodig hebben voor een opdracht, een wettelijke bewaarplicht of het behandelen van een geschil.'],
 ['Uw rechten','U kunt ons vragen om inzage, verbetering, verwijdering, beperking van de verwerking of overdracht van uw gegevens. U kunt bezwaar maken tegen verwerkingen op grond van een gerechtvaardigd belang. Mail uw verzoek naar <a href="mailto:'+email+'">'+email+'</a>. U hebt ook het recht om een klacht in te dienen bij de <a href="https://www.gegevensbeschermingsautoriteit.be/burger" target="_blank" rel="noopener noreferrer">Belgische Gegevensbeschermingsautoriteit</a>.'],
 ['Externe websites','De links naar onder andere Facebook en Google Maps openen externe websites. Hun eigen privacybeleid geldt zodra u die bezoekt. Lees ook ons <a href="/cookies/">cookiebeleid</a>.']
]],
['cookies','Cookiebeleid','Informatie over het gebruik van cookies, de websitefuncties en externe links.',[
 ['Wat zijn cookies?','Cookies zijn kleine bestanden die een website op uw toestel kan bewaren. Ze kunnen bijvoorbeeld een sessie beveiligen, voorkeuren onthouden of bezoekersgedrag helpen meten.'],
 ['Wat gebruikt deze website?','De website van Dakwerken Vanackere plaatst zelf geen cookies voor reclame, statistieken of personalisatie. De foto’s, lettertypes en logo’s laden via de website zelf. De diavoorstelling en het offerteformulier werken zonder tracking. Voor de beveiliging van de verbinding of de toegang tot een afgeschermde versie kan de hostingdienst technisch noodzakelijke cookies gebruiken.'],
 ['Externe diensten','We sluiten geen sociale media of kaarten in. Facebook en Google Maps openen pas als u zelf op de betreffende link klikt. Vanaf dan gelden de cookie-instellingen van die dienst.'],
 ['Uw instellingen','Er zijn op deze website geen optionele cookies om aan of uit te zetten. U kunt bestaande cookies altijd via de instellingen van uw browser bekijken, blokkeren of verwijderen.'],
 ['Contact','Meer informatie vindt u in het <a href="/privacybeleid/">privacybeleid</a>. Voor vragen kunt u mailen naar <a href="mailto:'+email+'">'+email+'</a>.']
]]];
const business={"@context":"https://schema.org","@type":"RoofingContractor","name":"Dakwerken Vanackere","legalName":"Dylan Vanackere","telephone":"+32468494728","email":email,"vatID":"BE1021537583","address":{"@type":"PostalAddress","streetAddress":"Waalstraat 126","postalCode":"9870","addressLocality":"Zulte","addressCountry":"BE"},"areaServed":"Zulte en omgeving","sameAs":[fb],"url":origin+"/","logo":origin+"/assets/dakwerken-vanackere.jpg","image":origin+src(1)};
const urls=[];
function page(path,title,description,body,cover=1,schema=null){
 const is404=path==='/404.html',isHome=path==='/';
 if(!is404)urls.push(path);
 const fullTitle=isHome?title:title+' | Dakwerken Vanackere';
 const markup=`<!doctype html>
<html lang="nl-BE"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${fullTitle}</title><meta name="description" content="${description}">
${is404?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${origin+path}">`}
<meta name="theme-color" content="#363638"><link rel="icon" type="image/svg+xml" href="/assets/favicon.svg"><link rel="apple-touch-icon" href="/assets/dakwerken-vanackere.jpg">
<meta property="og:type" content="website"><meta property="og:locale" content="nl_BE"><meta property="og:site_name" content="Dakwerken Vanackere">
<meta property="og:title" content="${fullTitle}"><meta property="og:description" content="${description}"><meta property="og:url" content="${origin+path}"><meta property="og:image" content="${origin+src(cover)}">
<link rel="preload" href="/assets/fonts/DMSans_400Regular.woff" as="font" type="font/woff" crossorigin>
${isHome?`<link rel="preload" as="image" href="${src(1)}"><script>if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !(document.referrer.startsWith(location.origin+'/') && performance.getEntriesByType('navigation')[0]?.type!=='reload') && !location.hash && performance.getEntriesByType('navigation')[0]?.type!=='back_forward')document.documentElement.classList.add('opening')</script>`:''}
<link rel="stylesheet" href="/style.css"><script defer src="/site.js"></script>
${schema?`<script type="application/ld+json">${JSON.stringify(schema)}</script>`:''}</head>
<body class="${isHome?'home':'inner'}">${isHome?intro:''}<a class="skip" href="#inhoud">Ga naar de inhoud</a>${nav(path)}<main id="inhoud">${body}</main>${footer}</body></html>`;
 const dir=is404?'dist/':'dist'+path;
 mkdirSync(dir,{recursive:true});writeFileSync(dir+(is404?'404.html':'index.html'),markup)
}
page('/','Dakwerken Vanackere | Dakwerker in Zulte en omgeving','Dakwerken Vanackere uit Zulte verzorgt hellende en platte daken, dakisolatie en dakschrijnwerk. Bekijk de werffoto’s of vraag een offerte aan.',home,1,business);
page('/diensten/','Onze diensten','Van pannendaken en platte daken tot dakisolatie en dakschrijnwerk. Ontdek de diensten van Dakwerken Vanackere in Zulte.',servicePage,6);
for(const s of services)page(srv(s),s.name+' in Zulte en omgeving',s.intro,serviceDetail(s),s.img,{'@context':'https://schema.org','@type':'Service',name:s.name,description:s.intro,provider:business});
page('/realisaties/','Realisaties','Bekijk de werffoto’s van een hellend pannendak in Lendelede en de opbouw van een plat dak op een aanbouw.',projectPage,2);
projects.forEach((p,i)=>page(prj(p),p.name,p.intro,projectDetail(p,i),p.img));
page('/over-ons/','Over ons','Maak kennis met Dylan Vanackere uit Zulte en ontdek hoe we uw dakwerken bespreken, voorbereiden en uitvoeren.',about,3);
page('/contact/','Contact','Bel Dylan Vanackere op 0468 49 47 28 of mail uw vraag. Bekijk alle contactgegevens van Dakwerken Vanackere in Zulte.',contact,1,business);
page('/offerte/','Offerte aanvragen','Bereid uw offerteaanvraag voor en bezorg Dylan uw plannen voor een hellend dak, plat dak, dakisolatie of dakschrijnwerk.',quotePage);
for(const [slug,t,d,sections] of legal)page('/'+slug+'/',t,d,subhero(t,'',null)+`<article class="wrap section legal"><p class="meta">Bijgewerkt op 13 december 2026</p>${sections.map(([h,v])=>`<h2>${h}</h2><p>${v}</p>`).join('')}</article>`);
page('/404.html','Pagina niet gevonden','De gevraagde pagina is niet beschikbaar.',subhero('Pagina niet gevonden','Deze link is verouderd of de pagina is verplaatst.',null)+`<div class="wrap section buttons">${btn('/','Naar de homepage','','dark')}${btn('/contact/','Contact','','outline')}</div>`);
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>');
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
console.log(urls.length+' pages plus 404');

