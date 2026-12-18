'use strict';
const http=require('http'),fs=require('fs');
const actions={media_previous_track:16,media_next_track:32,media_pause:1,media_play:16384};
function allowed(config){
 const unique=new Map();
 for(const item of config.entities||[]){
  if(item&&item.control!==false&&/^media_player\.[a-z0-9_]+$/.test(item.id))
    unique.set(item.id,{id:item.id,group:!!item.group,alias:item.alias,label:item.label||item.id.slice(13).replace(/_/g,' ')});
 }
 return Array.from(unique.values());
}
function leader(id,a){
 const members=a.group_members;
 return Array.isArray(members)&&members.length>1&&
   (members[0]===id||!members.includes(id));
}
function choose(list,states,previous,preferred){
 const candidates=[];
 for(const {id,group:priority} of list){
  const e=states[id], a=e&&e.attributes;
  if(!a||a.device_class==='tv'||!a.media_title||!['playing','paused'].includes(e.state)||
    (a.media_content_type&&!/^(music|audio|track|playlist)$/.test(a.media_content_type)))continue;
  const attributes={};
  for(const key of ['media_title','media_artist','media_duration','media_position','media_position_updated_at','supported_features'])
   if(['string','number'].includes(typeof a[key]))attributes[key]=a[key];
  const group=priority||leader(id,a)||(Array.isArray(a.entity_id)&&a.entity_id.length>1);
  candidates.push({entity_id:id,state:e.state,attributes,group});
 }
 const playing=candidates.filter(e=>e.state==='playing');
 return playing.find(e=>preferred&&preferred.has(e.entity_id))||
   playing.find(e=>e.group)||playing.find(e=>e.entity_id===previous)||playing[0]||
   candidates.find(e=>e.entity_id===previous)||null;
}
function serve(ha,config){
 let previous=null,busy=false,last=0;
 return http.createServer((req,res)=>{
  const reply=(code,data)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
  const origin=req.headers.origin;
  if(req.headers.host!=='127.0.0.1:'+req.socket.localPort||!['http://localhost:8080','http://127.0.0.1:8080'].includes(origin))return reply(403,null);
  res.setHeader('Access-Control-Allow-Origin',origin); res.setHeader('Vary','Origin');
  const url=new URL(req.url,'http://localhost');
  const list=allowed(config(url.pathname==='/speakers'));
  if(req.method==='GET'&&url.pathname==='/speakers')return reply(200,list.filter(e=>!e.alias).map(({id,label})=>({id,label})));
  const target=url.searchParams.get('speaker')||'auto';
  const pref=/^prefer:(media_player\.[a-z0-9_]+)$/.exec(target);
  const preferred=pref&&new Set(list.filter(e=>(e.alias||e.id)===pref[1]).map(e=>e.id));
  const selected=list.filter(e=>target==='auto'||pref||target===(e.alias||e.id));
  const read=req.method==='GET'&&url.pathname==='/player';
  const m=req.method==='POST'&&/^\/playback\/(media_player\.[a-z0-9_]+)\/(media_play|media_pause|media_next_track|media_previous_track)$/.exec(url.pathname);
  if(!selected.length||(!read&&(!m||!selected.some(e=>e.id===m[1]))))return reply(404,null);
  if(!read&&(busy||Date.now()-last<550))return reply(429,null);
  if(!read)busy=true;
  let finished=false;
  function done(code,data){if(finished)return;finished=true;clearTimeout(timer);if(!read)busy=false;reply(code,data)}
  const timer=setTimeout(()=>done(504,null),5500);
  ha.readMany(selected.map(e=>e.id),r=>{
   if(finished)return;
   const states=r.entities||{};
   const s=choose(selected.filter(e=>!e.alias||!choose([{id:e.alias}],states,previous)),states,previous,preferred);
   if(read){if(s)previous=s.entity_id;return done(200,s)}
   if(!s||s.entity_id!==previous||s.entity_id!==m[1]||!(s.attributes.supported_features&actions[m[2]])||
      (m[2]==='media_play'&&s.state!=='paused')||(m[2]==='media_pause'&&s.state!=='playing')||
      !allowed(config()).some(e=>e.id===s.entity_id))return done(409,null);
   last=Date.now();
   ha.callService('media_player',m[2],{entity_id:s.entity_id},result=>done(result.ok?200:502,!!result.ok));
  });
 });
}
function discover(items,states,bar,prior){
 const selected=new Map(bar.entities.map(x=>[x.id,x]));
 const entities=[];
 for(const item of items){
  const id=item.id, b=selected.get(id), a=states[id]?.attributes||{};
  if(b?.control===false||a.device_class==='tv')continue;
  const group=prior.groups.includes(id);
  if(!group&&!prior.ids.includes(id)&&!b&&a.device_class!=='speaker'&&
     !leader(id,a)&&!(Array.isArray(a.entity_id)&&a.entity_id.length>1))continue;
  entities.push({id,label:b?.label||item.name,group});
 }
 entities.sort((a,b)=>(prior.ids.indexOf(a.id)<0?999:prior.ids.indexOf(a.id))-(prior.ids.indexOf(b.id)<0?999:prior.ids.indexOf(b.id)));
 for(const e of entities){
  const alias=prior.aliases[e.id];
  if(alias&&entities.some(x=>x.id===alias))e.alias=alias;
 }
 return {entities};
}
module.exports={serve,allowed,choose,discover};
if(require.main===module){
 const ha=require('/var/lib/tvweb/lib/haentity'),bar=require('/var/lib/tvweb/lib/habar');
 const file='/var/lib/tvweb/config.json';
 const load=()=>JSON.parse(fs.readFileSync(file,'utf8')).homeAssistant;
 ha.init({config:{homeAssistant:load()}});
 fs.watchFile(file,{interval:30000},()=>{try{ha.update(load()||{enabled:false})}catch(e){ha.update({enabled:false})}});
 const prior=fs.existsSync(__dirname+'/routing.json')?require('./routing.json'):{ids:[],groups:[],aliases:{}};
 let config={entities:[]},running=false,until=0;
 function refresh(){
  if(running||Date.now()<until)return;
  running=true;
  ha.list(result=>{
   if(!result.ok){running=false;until=Date.now()+30000;return}
   const items=result.entities.filter(e=>/^media_player[.][a-z0-9_]+$/.test(e.id));
   ha.readMany(items.map(e=>e.id),r=>{
    config=discover(items,r.entities||{},bar.listConfig(),prior);
    running=false;until=Date.now()+120000;
   });
  });
 }
 refresh();
 serve(ha,menu=>{if(menu||!config.entities.length)refresh();return config}).listen(18473,'127.0.0.1');
}
