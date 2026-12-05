const navigation = {
  home:'Home', licensing:'Licensing & Franchise', art:'Fine Art & IP',
  clusters:'Real Estate & Clusters', global:'Global Expansion', intake:'Partner Intake'
};
const image = (key) => (window.embeddedPhotos || {})[key] || 'assets/'+key+'.jpg';
const action=(label,route,style='')=>`<a class="button ${style}" href="#${route}">${label} <span aria-hidden="true">↗</span></a>`;
const actions=(...items)=>`<div class="actions">${items.join('')}</div>`;
const copy=(title,body)=>`<article class="card"><h3>${title}</h3><p>${body}</p></article>`;
const photo=(key,alt)=>`<figure><img src="${image(key)}" alt="${alt}"><figcaption>Concept reference</figcaption></figure>`;
const hero=(title,body,key,buttons='',inner=true)=>`<section class="hero ${inner?'inner':''}" style="--photo:url('${image(key)}')"><div class="wrap"><h1>${title}</h1><p>${body}</p>${buttons}</div><figcaption>Concept illustration</figcaption></section>`;
const section=(title,body,theme='')=>`<section class="section ${theme}"><div class="wrap">${title?'<h2>'+title+'</h2>':''}${body}</div></section>`;
const cards=(items,grid='three')=>`<div class="grid ${grid}">${items.map(item=>copy(...item)).join('')}</div>`;
const track=(name,title,body,key,hash)=>`<article class="track" style="--photo:url('${image(key)}')"><div><strong>${name}</strong><h3>${title}</h3><p>${body}</p>${actions(action('Explore this track',hash))}</div></article>`;
const split=(title,body,key,alt,buttons='')=>`<div class="split"><div><h2>${title}</h2><p>${body}</p>${buttons}</div>${photo(key,alt)}</div>`;
const note=(text)=>`<aside class="strip"><div class="wrap"><p>${text}</p></div></aside>`;
const sectors=[
  ['Quick-Paint studios','Creative sessions as a possible experiential retail anchor.'],
  ['Commercial art displays','Venue-based holographic fine-art presentations and curated programming.'],
  ['Limited-edition merchandise','Artist-led goods and merchandise, subject to approved licensing.'],
  ['Island Kitchen Vibes','Proposed quick-service dining suited to selected venue and corridor formats.'],
  ['EV charging and fuel','Charging and proposed alternative fueling where utility access and market demand support the use.'],
  ['Solar and on-site energy','Solar generation and possible grid export where engineering and utility agreements allow.'],
  ['Digital media','In-venue screens and roadside media where approved.'],
  ['Fleet and logistics','Space for fleet services and logistics at suitable flagship sites.'],
  ['Commercial leasing','Retail, food, and service space for operators in mixed-use districts.'],
  ['Mixed-use housing','Workforce or residential components where allowed by site and planning conditions.'],
  ['Operating systems','A proposed AI-supported operating framework with human oversight.']
];
const formats=[
  ['Cluster 1 · Express Infill','1,500–3,500 sq. ft.','An urban inline, kiosk or venue concept for creative retail, food or display licensing.'],
  ['Cluster 2 · Regional Pad','5,000–12,000 sq. ft.','A retail or highway pad concept that could combine creative retail, food and EV charging.'],
  ['Cluster 3 · Flagship Mixed-Use Hub','12–20+ acres','A larger concept that can combine fleet logistics, energy, food, creative retail, leasing and housing where feasible.']
];
const pages={
  home:()=>hero('Creative retail. Institutional real estate.','Explore a proposed global business-to-business platform for experiential retail, commercial art licensing, and mixed-use development.', 'v5-3',actions(action('Explore partnership tracks','clusters'),action('Submit commercial property','intake/property','ghost')),false)+
    section('Two paths for development',`<div class="grid two">${track('TRACK A · CLUSTERS 1–2','Urban & retail infill','For retail landlords, airport operators, commercial venues and franchise operators.','v5-4','clusters/infill')}${track('TRACK B · CLUSTER 3','Flagship mixed-use hubs','For infrastructure partners, institutional investors and landowners evaluating larger sites.','v5-3','clusters/flagship')}</div>`,'white')+
    section('How the uses work together',cards([['Create a reason to visit','Quick-Paint sessions and food can bring activity to a venue.'],['Give visitors more to explore','Curated commercial art displays can extend the visitor experience.'],['Connect to the development','Energy, leasing and other services shape the right mix for each site.']]))+
    note('The blueprint proposes master licensing through a parent entity and local project delivery through separate operating entities. The legal entity names and agreement terms are subject to confirmation.'),
  licensing:()=>hero('Licensing & franchise systems','Explore how creative retail, food, mobility and mixed-use services could operate under a shared commercial framework.','v5-4',actions(action('Start a franchise enquiry','intake/capital'))) +
    section('Operating opportunities',cards(sectors),'white')+
    section('',split('Shared systems. Local execution.','The proposed operating framework brings together site screening, standards, reporting and human review. Franchise and licensing arrangements would depend on the jurisdiction and approved agreements.','03','Concept of modular commercial architecture',actions(action('Explore global expansion','global')))),
  art:()=>hero('Fine art in commercial spaces','A proposed licensing pathway for venues exploring immersive and holographic fine-art displays.','v5-5',actions(action('Enquire about art licensing','intake/art'))) +
    section('The commercial display concept',cards([['Curate a programme','Explore artist-led exhibitions for galleries, hospitality, airports, retail and corporate venues.'],['Define display rights','Confirm venue, installation, permitted use, term, and approved rights in a written agreement.'],['Manage digital works','The blueprint proposes rights management and provenance tracking. Implementation and supported capabilities require confirmation.']]),'white')+
    section('',split('From venue brief to licensing review','Tell us about the space, location, projected audience and number of displays. The proposed review covers content, installation and commercial terms.','03','Concept architecture shown as a venue reference',actions(action('Describe your venue','intake/art')))),
  clusters:()=>hero('Real estate & cluster formats','Compare indicative footprints and identify the partnership path that fits your site or operating brief.','v5-3',actions(action('Submit a property','intake/property'))) +
    section('Track A · Urban & retail infill',`<div class="grid two">${formats.slice(0,2).map(([n,a,b])=>`<article id="infill" class="card"><span class="footprint">${a}</span><h3>${n}</h3><p>${b}</p></article>`).join('').replace('id="infill" class="card"><span class="footprint">5,000','class="card"><span class="footprint">5,000')}</div>`,'white')+
    section('',`<div id="flagship">${split('Track B · Flagship mixed-use hubs','Cluster 3 has an indicative footprint of 12–20+ acres. The proposed mix can include creative retail, fleet logistics, energy, food, commercial leasing and housing. Final scope depends on site, utilities, demand and approvals.','v5-3','Aerial concept of mixed-use development',actions(action('Discuss a flagship site','intake/property'),action('Request a private conversation','intake/capital','ghost')))}</div>`)+
    note('Footprints are planning ranges from the second-version blueprint. Project financing, commercial terms and materials for qualified parties are handled through a separate review.'),
  global:()=>hero('Global expansion','The proposed framework brings together common licensing standards and local development knowledge. Enquiries are welcome worldwide.','04',actions(action('Discuss your market','intake/capital'))) +
    section('Explore a market',cards([['North America','Explore commercial venues, development sites and operating partners.'],['Caribbean','Explore potential franchise, property and hospitality collaborations.'],['UK & Europe','Discuss venue types and regional development opportunities.'],['Gulf region','Explore commercial licensing, hospitality and infrastructure partnerships.'],['Asia-Pacific','Discuss market entry, local partners and suitable development formats.']]),'white')+
    section('',split('How local review would work','Screen location and access, establish the local operating requirements, and review licensing and development responsibilities. The regions above indicate enquiry coverage and potential markets.','02','Concept of a residential and commercial district')),
  intake:()=>hero('Partner intake','Tell us what you are exploring. Choose a route below to see the relevant questions.','10','')+
    section('Choose your enquiry',`<div class="intake-nav actions"><button data-form="capital">Investment & franchise</button><button data-form="property">Commercial property</button><button data-form="art">Commercial art licensing</button></div><form id="intake-form"><fieldset><legend>Contact details</legend><div class="form-grid"><label>Full name<input required></label><label>Organisation<input required></label><label>Work email<input type="email" required></label><label>Country or territory<input required></label></div></fieldset><fieldset id="form-fields"></fieldset><p>Preview only. Use sample information to test the form.</p><div class="actions"><button class="button" type="submit">Test enquiry ↗</button></div><p class="status" role="status"></p></form>`)
};
const field=(name,options)=>`<label>${name}${options?'<select>'+options.map(option=>'<option>'+option+'</option>').join('')+'</select>':'<input>'}</label>`;
const enquiries={
 capital:['Investment & franchise',field('Track',['Urban & retail infill','Flagship mixed-use hub','Still exploring'])+field('Interest',['Franchise or master territory','Development partnership','Private financing enquiry','Other'])+field('Target market')],
 property:['Commercial property',field('Property location')+field('Property class',['Urban retail','Highway pad','Airport or transit','Development land','Other'])+field('Acreage or square footage')+field('Zoning or current use')],
 art:['Commercial art licensing',field('Venue type',['Gallery','Retail','Hotel or resort','Airport or transit','Corporate','Other'])+field('Installation city')+field('Anticipated number of displays')]
};
function renderIntake(type){
 const [title,fields]=enquiries[type]||enquiries.capital;
 document.querySelector('#form-fields').innerHTML=`<legend>${title}</legend><div class="form-grid">${fields}<label class="full">What would you like to discuss?<textarea required></textarea></label></div>`;
 for(const button of document.querySelectorAll('[data-form]')) button.setAttribute('aria-pressed',String(button.dataset.form===type));
}
function render(){
 const [requested,part]=location.hash.slice(1).split('/');
 const key=Object.hasOwn(pages,requested)?requested:'home';
 const main=document.querySelector('main');
 main.innerHTML=pages[key]();
 document.title=navigation[key]+' | EON+ROBBY';
 for(const a of document.querySelectorAll('header nav a')) a.toggleAttribute('aria-current',a.hash==='#'+key);
 document.querySelector('.menu').setAttribute('aria-expanded','false');
 if(key==='intake'){
  renderIntake(Object.hasOwn(enquiries,part)?part:'capital');
  for(const button of main.querySelectorAll('[data-form]')) button.addEventListener('click',()=>{location.hash='intake/'+button.dataset.form;});
  document.querySelector('form').addEventListener('submit',event=>{event.preventDefault();document.querySelector('.status').textContent='Test complete. No enquiry was sent.';});
 }
 if(key==='clusters' && ['infill','flagship'].includes(part)) document.getElementById(part)?.scrollIntoView();
 else if(key!=='intake'||!part) window.scrollTo(0,0);
 else document.querySelector('#intake-form').scrollIntoView();
}
const links=Object.entries(navigation).map(([key,label])=>`<a href="#${key}">${label}</a>`).join('');
document.querySelector('header nav').innerHTML=links;
document.querySelector('.footer-links').innerHTML=links;
const menu=document.querySelector('.menu');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true')));
window.addEventListener('hashchange',render);
render();
