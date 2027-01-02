const VOID = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);
function decode(value) { return String(value ?? "").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," "); }
function parseHtml(source) {
 const root={type:"root",children:[]},stack=[root];
 for(const match of String(source).matchAll(/<!--[\s\S]*?-->|<![^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+/g)){
  const token=match[0];
  if(token.startsWith("<!--")){stack.at(-1).children.push({type:"comment",value:token.slice(4,-3)});continue;}
  if(token.startsWith("<!")){stack.at(-1).children.push({type:"doctype",value:token.slice(2,-1)});continue;}
  if(/^<\//.test(token)){const tag=token.match(/^<\/\s*([\w:-]+)/)?.[1]?.toLowerCase();if(tag)for(let i=stack.length-1;i>0;i--)if(stack[i].tag===tag){stack.length=i;break;}continue;}
  if(token[0]==="<"){const tag=token.match(/^<\s*([\w:-]+)/)?.[1]?.toLowerCase();if(!tag)continue;const attrs={},rest=token.slice(token.indexOf(tag)+tag.length+1).replace(/\/?>$/,"");for(const attr of rest.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))attrs[attr[1]]=decode(attr[2]??attr[3]??attr[4]??"");const node={type:"element",tag,attrs,children:[]};stack.at(-1).children.push(node);if(!VOID.has(tag)&&! /\/>$/.test(token))stack.push(node);}
  else stack.at(-1).children.push({type:"text",value:decode(token)});
 }
 return root;
}
function serialize(node){
 if(node.type==="root")return node.children.map(serialize).join("");
 if(node.type==="text")return node.value;
 if(node.type==="comment")return "<!--"+node.value+"-->";
 if(node.type==="doctype")return "<!"+node.value+">";
 const attrs=Object.entries(node.attrs||{}).map(([key,value])=>value===true?" "+key:" "+key+'="'+String(value).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")+'"').join("");
 const opening="<"+node.tag+attrs+">";
 return VOID.has(node.tag)?opening:opening+node.children.map(serialize).join("")+"</"+node.tag+">";
}
const hasClass=(node,name)=>(node?.attrs?.class||"").split(/\s+/).includes(name);
function all(node,predicate){if(!node)return[];const found=[];for(const child of node.children||[])if(child.type==="element"){if(predicate(child))found.push(child);found.push(...all(child,predicate));}return found;}
function first(node,predicate){return all(node,predicate)[0]||null;}
function direct(node,predicate){return(node?.children||[]).filter(child=>child.type==="element"&&predicate(child));}
function byClass(node,name){return first(node,child=>hasClass(child,name));}
function setText(node,value){if(node)node.children=[{type:"text",value:String(value??"")}];}
function setLabel(node,value){if(!node)return;const textNode=node.children.find(child=>child.type==="text");if(textNode){textNode.value=String(value??"");return;}const span=direct(node,child=>child.tag==="span")[0];if(span){setText(span,value);return;}const iconIndex=node.children.findIndex(child=>child.type==="element"&&(child.tag==="i"||child.tag==="svg"));node.children.splice(iconIndex<0?node.children.length:iconIndex+1,0,{type:"text",value:String(value??"")});}
function setAfterIcon(node,value){if(!node)return;const iconIndex=node.children.findIndex(child=>child.type==="element"&&child.tag==="i");node.children=node.children.filter(child=>child.type!=="text");node.children.splice(iconIndex<0?0:Math.min(iconIndex,node.children.length),0,{type:"text",value:" "+String(value??"")});}
function setAttr(node,name,value){if(!node)return;if(value===undefined||value===null||value==="")delete node.attrs[name];else node.attrs[name]=String(value);}
function setImage(node,image){if(!node)return;setAttr(node,"src",image?.src);setAttr(node,"alt",image?.alt);}
function replaceList(container,predicate,items,populate){
 if(!container)return;const prototypes=direct(container,predicate);
 if(!prototypes.length){if(items?.length)throw new Error("Master component prototype missing in "+container.tag);return;}
 const prototype=prototypes[0],index=container.children.indexOf(prototype);
 container.children=container.children.filter(child=>!prototypes.includes(child));
 const rendered=(items||[]).map(item=>{const copy=structuredClone(prototype);populate(copy,item);return copy;});
 container.children.splice(index,0,...rendered);
}
function setRichParagraph(node,item){if(!node)return;const children=[];if(item.emphasis)children.push({type:"element",tag:"strong",attrs:{},children:[{type:"text",value:String(item.emphasis)}]});children.push({type:"text",value:item.text||""});node.children=children;}
function setMeta(head,key,value,content){let node=first(head,n=>n.tag==="meta"&&n.attrs[key]===value);if(!node){node={type:"element",tag:"meta",attrs:{[key]:value},children:[]};head.children.push(node);}setAttr(node,"content",content);}
function populatePackage(card,data){
 const hd=byClass(card,"one-day-tour-package-heading"),price=byClass(card,"one-day-tour-package-price"),inc=byClass(card,"one-day-tour-package-inclusions"),cta=byClass(card,"one-day-tour-package-cta");
 setText(byClass(hd,"tour-package-tag"),data.tag);setText(first(hd,n=>n.tag==="h3"),data.title);setText(first(hd,n=>n.tag==="p"),data.description);
 const prefix=first(price,n=>n.tag==="small");if(data.price?.prefix)setText(prefix,data.price.prefix);else if(prefix)prefix.children=[];
 setText(first(price,n=>n.tag==="strong"),data.price?.amount);setText(first(price,n=>n.tag==="span"),data.price?.unit);
 replaceList(inc,n=>hasClass(n,"one-day-tour-inclusion-group"),data.groups,(group,groupData)=>{
  setText(first(group,n=>n.tag==="h4"),groupData.title);const ul=first(group,n=>n.tag==="ul");
  replaceList(ul,n=>n.tag==="li",groupData.items,(li,item)=>{setText(li,item.label);li.attrs.class=item.included?"is-included":"is-excluded";});
 });
 setAttr(cta,"href",data.cta?.href);setLabel(cta,data.cta?.label);
}
function populateRelated(card,data){
 if(data.href)setAttr(card,"href",data.href);
 else{delete card.attrs.href;card.attrs.class=[...new Set([...(card.attrs.class||"").split(/\s+/),"tour-recommendation-card-pending"])].join(" ");}
 setImage(first(card,n=>n.tag==="img"),data.image);const body=byClass(card,"tour-recommendation-body");
 setText(first(body,n=>n.tag==="small"),data.category);setText(first(body,n=>n.tag==="strong"),data.title);setText(direct(body,n=>n.tag==="span")[0],data.description);
 const cta=first(body,n=>n.tag==="em");if(cta){if(data.href){const arrow=first(cta,n=>n.tag==="i");cta.children=arrow?[{type:"text",value:"Lihat detail tour"},{type:"element",tag:"i",attrs:{...arrow.attrs},children:[]}]:[{type:"text",value:"Lihat detail tour"}];}else{body.children=body.children.filter(node=>node!==cta);}}
}
function populateReview(card,data){
 setText(byClass(card,"tour-review-avatar"),data.avatarText);const author=byClass(card,"tour-review-author");
 setText(first(author,n=>n.tag==="strong"),data.name);setText(first(author,n=>n.tag==="span"),data.location);
 const stars=byClass(card,"tour-review-stars");if(data.stars){setText(stars,data.stars);setAttr(stars,"aria-label",data.starsLabel);}else if(stars)stars.children=[];
 setText(byClass(card,"tour-review-quote"),data.quote);const pkg=byClass(card,"tour-review-package");if(data.package)setText(pkg,data.package);else if(pkg)pkg.children=[];
 setAttr(card,"data-review-demo",data.demo?"true":"false");
}
function populateMaster(masterHtml,data){
 const root=parseHtml(masterHtml),html=first(root,n=>n.tag==="html"),head=first(root,n=>n.tag==="head"),main=first(root,n=>n.tag==="main");
 if(!html||!head||!main)throw new Error("Master HTML shell incomplete");
 const seo=data.seo||{},c=data.content||{};setAttr(html,"lang",seo.language||"id");
 setText(first(head,n=>n.tag==="title"),seo.title);
 setMeta(head,"name","description",seo.description);setMeta(head,"name","theme-color",seo.themeColor||"#ffffff");setMeta(head,"name","robots",seo.robots||"index,follow");
 setMeta(head,"property","og:type",seo.og?.type||"website");setMeta(head,"property","og:locale",seo.og?.locale||"id_ID");setMeta(head,"property","og:url",seo.og?.url||seo.canonical);setMeta(head,"property","og:title",seo.og?.title||seo.title);setMeta(head,"property","og:description",seo.og?.description||seo.description);setMeta(head,"property","og:image",seo.og?.image);setMeta(head,"property","og:image:alt",seo.og?.imageAlt);
 setMeta(head,"name","twitter:card",seo.twitter?.card||"summary_large_image");setMeta(head,"name","twitter:title",seo.twitter?.title||seo.title);setMeta(head,"name","twitter:description",seo.twitter?.description||seo.description);setMeta(head,"name","twitter:image",seo.twitter?.image);
 let canonical=first(head,n=>n.tag==="link"&&n.attrs.rel==="canonical");if(!canonical){canonical={type:"element",tag:"link",attrs:{rel:"canonical"},children:[]};head.children.push(canonical);}setAttr(canonical,"href",seo.canonical);
 head.children=head.children.filter(n=>!(n.type==="element"&&n.tag==="script"&&n.attrs.type==="application/ld+json"));
 for(const schema of seo.schemas||[])head.children.push({type:"element",tag:"script",attrs:{type:"application/ld+json"},children:[{type:"text",value:JSON.stringify(schema).replace(/</g,"\\u003c")}]});
 const sections=Object.fromEntries(all(main,n=>n.tag==="section"&&n.attrs["data-template-section"]).map(n=>[n.attrs["data-template-section"],n]));
 const S=id=>{if(!sections[id])throw new Error("Master section missing: "+id);return sections[id];};
 // Hero
 {const s=S("hero"),d=c.hero||{},hc=byClass(s,"bt-hero-content");setImage(first(s,n=>n.tag==="img"&&hasClass(n,"one-day-tour-hero-bg")),d.background);const cr=byClass(s,"tour-breadcrumb"),links=direct(cr,n=>n.tag==="a"),current=direct(cr,n=>n.tag==="span"&&n.attrs["aria-current"]==="page");if(links[0]){setAttr(links[0],"href",d.breadcrumb?.home?.href);setLabel(links[0],d.breadcrumb?.home?.label);}if(links[1]){setAttr(links[1],"href",d.breadcrumb?.catalog?.href);setLabel(links[1],d.breadcrumb?.catalog?.label);}setText(current[0],d.breadcrumb?.current);setText(first(hc,n=>n.tag==="span"&&hasClass(n,"bt-eyebrow")),d.eyebrow);setText(first(hc,n=>n.tag==="h1"),d.title);setText(direct(hc,n=>n.tag==="p")[0],d.description);const book=byClass(s,"one-day-tour-booking-cta"),it=byClass(s,"one-day-tour-itinerary-cta");setAttr(book,"href",d.ctas?.booking?.href);setLabel(book,d.ctas?.booking?.label);setAttr(it,"href",d.ctas?.itinerary?.href);setLabel(it,d.ctas?.itinerary?.label);const credit=byClass(s,"one-day-tour-hero-photo-credit"),a=first(credit,n=>n.tag==="a");if(credit){const text=credit.children.find(n=>n.type==="text");if(text)text.value=d.photoCredit?.text?(d.photoCredit.text+(d.photoCredit.href?" ":"")):"";if(a){setAttr(a,"href",d.photoCredit?.href);setLabel(a,d.photoCredit?.linkLabel);}}}
 // Highlights
 {const s=S("tour-highlights");replaceList(s,n=>hasClass(n,"tour-benefit"),c.highlights,(item,value)=>{setText(first(item,n=>n.tag==="strong"),value.title);setText(first(item,n=>n.tag==="p"),value.description);});}
 // Overview
 {const s=S("tour-overview"),d=c.overview||{},copy=byClass(s,"tour-description-copy"),media=byClass(s,"tour-description-media");setText(byClass(copy,"tour-eyebrow"),d.eyebrow);setText(first(copy,n=>n.tag==="h2"),d.title);replaceList(copy,n=>n.tag==="p",d.paragraphs,(p,value)=>setText(p,value));setImage(first(media,n=>n.tag==="img"),d.image);}
 // Featured Destinations
 {const s=S("featured-destinations"),d=c.destinations||{},hd=byClass(s,"tour-section-heading"),row=byClass(s,"tour-recommendation-row");setText(byClass(hd,"tour-eyebrow"),d.eyebrow);setText(first(hd,n=>n.tag==="h2"),d.title);setText(direct(hd,n=>n.tag==="p")[0],d.description);replaceList(row,n=>hasClass(n,"tour-recommendation-card"),d.cards,(card,value)=>{setImage(first(card,n=>n.tag==="img"),value.image);setText(first(card,n=>n.tag==="small"),value.category);const body=byClass(card,"tour-recommendation-body");setText(first(body,n=>n.tag==="strong"),value.title);setText(direct(body,n=>n.tag==="span")[0],value.description);});}
 // Itinerary
 {const s=S("tour-itinerary"),d=c.itinerary||{},hd=byClass(s,"tour-section-heading"),timeline=byClass(s,"tour-timeline"),info=byClass(s,"tour-info-panel");setText(byClass(hd,"tour-eyebrow"),d.eyebrow);setText(first(hd,n=>n.tag==="h2"),d.title);setText(direct(hd,n=>n.tag==="p")[0],d.description);replaceList(timeline,n=>hasClass(n,"tour-timeline-item"),d.items,(item,value)=>{setText(byClass(item,"tour-timeline-time"),value.time);setText(first(item,n=>n.tag==="h3"),value.title);setText(first(item,n=>n.tag==="p"),value.description);});const note=first(timeline,n=>hasClass(n,"tour-itinerary-note"));if(note){const index=timeline.children.indexOf(note),nodes=(d.notes||[]).map(value=>{const copy=structuredClone(note);setAfterIcon(copy,value);return copy;});timeline.children.splice(index,1,...nodes);}setText(byClass(info,"tour-eyebrow"),d.info?.eyebrow);setText(first(info,n=>n.tag==="h2"),d.info?.title);replaceList(info,n=>hasClass(n,"tour-info-row"),d.info?.rows,(row,value)=>{setText(first(row,n=>n.tag==="strong"),value.title);setText(first(row,n=>n.tag==="small"),value.description);});}
 // Packages
 {const s=S("tour-packages"),d=c.packages||{},intro=byClass(s,"tour-section-intro"),expl=byClass(s,"tour-pricing-explainer"),layout=byClass(s,"tour-pricing-layout");setText(byClass(intro,"tour-eyebrow"),d.eyebrow);setText(first(intro,n=>n.tag==="h2"),d.title);setText(byClass(expl,"tour-package-tag"),d.explainer?.tag);setText(first(expl,n=>n.tag==="h3"),d.explainer?.title);replaceList(expl,n=>n.tag==="p"&&!hasClass(n,"tour-pricing-hint"),d.explainer?.paragraphs,(p,value)=>setRichParagraph(p,value));const hint=byClass(expl,"tour-pricing-hint");if(d.explainer?.hint)setText(hint,d.explainer.hint);else if(hint)hint.children=[];replaceList(layout,n=>hasClass(n,"tour-package-card"),d.cards,populatePackage);}
 // Why Choose + FAQ
 {const s=S("why-choose-this-tour"),d=c.whyChoose||{},panel=byClass(s,"tour-why-panel"),list=byClass(panel,"tour-why-list"),faq=byClass(s,"tour-faq-panel"),grid=byClass(faq,"tour-faq-grid");setText(byClass(panel,"tour-eyebrow"),d.eyebrow);setText(first(panel,n=>n.tag==="h2"),d.title);setText(byClass(panel,"tour-why-intro"),d.intro);replaceList(list,n=>n.tag==="li",d.reasons,(li,value)=>{setText(byClass(li,"tour-why-number"),value.number);setText(first(li,n=>n.tag==="h3"),value.title);setText(first(li,n=>n.tag==="p"),value.description);});setText(byClass(faq,"tour-eyebrow"),d.faq?.eyebrow);setText(first(faq,n=>n.tag==="h2"),d.faq?.title);const fi=byClass(faq,"tour-faq-intro");if(d.faq?.intro)setText(fi,d.faq.intro);else if(fi)fi.children=[];replaceList(grid,n=>n.tag==="details",d.faq?.items,(detail,value)=>{setText(first(detail,n=>n.tag==="summary"),value.question);setText(first(detail,n=>n.tag==="p"),value.answer);});}
 // Reviews
 {const s=S("customer-reviews"),d=c.reviews||{},hd=byClass(s,"tour-reviews-heading"),track=byClass(s,"tour-reviews-track");setText(byClass(hd,"tour-eyebrow"),d.eyebrow);setText(first(hd,n=>n.tag==="h2"),d.title);setText(direct(hd,n=>n.tag==="p")[0],d.description);setAttr(track,"aria-label",d.ariaLabel||"Ulasan pelanggan");replaceList(track,n=>hasClass(n,"tour-review-card"),d.items,populateReview);const note=byClass(s,"tour-review-preview-note");if(d.previewNote)setAfterIcon(note,d.previewNote);else if(note){const removeNote=parent=>{const index=parent.children.indexOf(note);if(index>=0){parent.children.splice(index,1);return true;}return(parent.children||[]).some(child=>child.type==="element"&&removeNote(child));};removeNote(s);}}
 // Closing CTA
 {const s=S("closing-cta"),d=c.closing||{},a=first(s,n=>n.tag==="a");setText(byClass(s,"tour-eyebrow"),d.eyebrow);setText(first(s,n=>n.tag==="h2"),d.title);setText(first(s,n=>n.tag==="p"),d.description);setAttr(a,"href",d.cta?.href);setLabel(a,d.cta?.label);}
 // Related tours
 {const s=S("related-one-day-tours"),d=c.related||{},hd=byClass(s,"tour-section-heading"),row=byClass(s,"tour-recommendation-row");setText(byClass(hd,"tour-eyebrow"),d.eyebrow);setText(first(hd,n=>n.tag==="h2"),d.title);setText(direct(hd,n=>n.tag==="p")[0],d.description);replaceList(row,n=>hasClass(n,"tour-recommendation-card"),d.cards,populateRelated);}
 // Editorial
 {const s=S("editorial-summary"),d=c.editorial||{},inner=byClass(s,"tour-editorial-inner");setText(first(inner,n=>n.tag==="h2"),d.title);replaceList(inner,n=>n.tag==="p",d.paragraphs,(p,value)=>setText(p,value));}
 const body=first(root,n=>n.tag==="body");
 const localeIndex=body.children.findIndex(node=>node.type==="element"&&node.tag==="script"&&(node.attrs.src||"").includes("locale.js"));
 const runtimeScripts=(data.integrations||[]).filter(src=>typeof src==="string"&&src.startsWith("./assets/js/"));
 if(runtimeScripts.length){if(localeIndex<0)throw new Error("Master locale script slot missing for page integrations");body.children.splice(localeIndex,0,...runtimeScripts.map(src=>({type:"element",tag:"script",attrs:{src,defer:true},children:[]})));}
 return serialize(root);
}
export function renderOneDayTour(masterHtml,data){if(data.schema_version!==3||!data.seo||!data.content||data.sections||data.head||data.tail)throw new Error("One Day Tour data must use structured schema_version 3 and contain no HTML fragments.");return populateMaster(masterHtml,data);}
