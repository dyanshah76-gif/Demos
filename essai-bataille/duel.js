"use strict";const FR={};let LNG="fr";try{(JSON.parse(localStorage.getItem("fifth-empire-2"))||{}).lang==="en"&&(LNG="en")}catch{}const tr=dt=>LNG==="fr"&&FR[dt]||dt,TX=(dt,...Ge)=>{const Pt=dt.join("{}");let is=0;return tr(Pt).replace(/\{\}/g,()=>Ge[is++])},SIMPLEX=(()=>{const dt=Math.sqrt(3),Ge=Math.sqrt(5),Pt=.5*(dt-1),is=(3-dt)/6,Bs=1/3,ns=1/6,Js=(Ge-1)/4,De=(5-Ge)/20,ce=Ne=>Math.floor(Ne)|0,Cs=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]),xs=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),Ct=new Float64Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]);function Pe(Ne=Math.random){const Wt=Ze(Ne),me=new Float64Array(Wt).map(Ee=>Cs[Ee%12*2]),jt=new Float64Array(Wt).map(Ee=>Cs[Ee%12*2+1]);return function(Vt,Qt){let Re=0,fe=0,ct=0;const ot=(Vt+Qt)*Pt,ee=ce(Vt+ot),Je=ce(Qt+ot),_t=(ee+Je)*is,hs=ee-_t,Oe=Je-_t,Ve=Vt-hs,xe=Qt-Oe;let Ae,We;Ve>xe?(Ae=1,We=0):(Ae=0,We=1);const as=Ve-Ae+is,Be=xe-We+is,j=Ve-1+2*is,ke=xe-1+2*is,Ke=ee&255,$e=Je&255;let ge=.5-Ve*Ve-xe*xe;if(ge>=0){const ue=Ke+Wt[$e],je=me[ue],Le=jt[ue];ge*=ge,Re=ge*ge*(je*Ve+Le*xe)}let de=.5-as*as-Be*Be;if(de>=0){const ue=Ke+Ae+Wt[$e+We],je=me[ue],Le=jt[ue];de*=de,fe=de*de*(je*as+Le*Be)}let ze=.5-j*j-ke*ke;if(ze>=0){const ue=Ke+1+Wt[$e+1],je=me[ue],Le=jt[ue];ze*=ze,ct=ze*ze*(je*j+Le*ke)}return 70*(Re+fe+ct)}}function He(Ne=Math.random){const Wt=Ze(Ne),me=new Float64Array(Wt).map(Vt=>xs[Vt%12*3]),jt=new Float64Array(Wt).map(Vt=>xs[Vt%12*3+1]),Ee=new Float64Array(Wt).map(Vt=>xs[Vt%12*3+2]);return function(Qt,Re,fe){let ct,ot,ee,Je;const _t=(Qt+Re+fe)*Bs,hs=ce(Qt+_t),Oe=ce(Re+_t),Ve=ce(fe+_t),xe=(hs+Oe+Ve)*ns,Ae=hs-xe,We=Oe-xe,as=Ve-xe,Be=Qt-Ae,j=Re-We,ke=fe-as;let Ke,$e,ge,de,ze,ue;Be>=j?j>=ke?(Ke=1,$e=0,ge=0,de=1,ze=1,ue=0):Be>=ke?(Ke=1,$e=0,ge=0,de=1,ze=0,ue=1):(Ke=0,$e=0,ge=1,de=1,ze=0,ue=1):j<ke?(Ke=0,$e=0,ge=1,de=0,ze=1,ue=1):Be<ke?(Ke=0,$e=1,ge=0,de=0,ze=1,ue=1):(Ke=0,$e=1,ge=0,de=1,ze=1,ue=0);const je=Be-Ke+ns,Le=j-$e+ns,ds=ke-ge+ns,ls=Be-de+2*ns,Es=j-ze+2*ns,Rs=ke-ue+2*ns,As=Be-1+3*ns,Ss=j-1+3*ns,Fs=ke-1+3*ns,ps=hs&255,ks=Oe&255,vs=Ve&255;let gs=.6-Be*Be-j*j-ke*ke;if(gs<0)ct=0;else{const Ce=ps+Wt[ks+Wt[vs]];gs*=gs,ct=gs*gs*(me[Ce]*Be+jt[Ce]*j+Ee[Ce]*ke)}let Ye=.6-je*je-Le*Le-ds*ds;if(Ye<0)ot=0;else{const Ce=ps+Ke+Wt[ks+$e+Wt[vs+ge]];Ye*=Ye,ot=Ye*Ye*(me[Ce]*je+jt[Ce]*Le+Ee[Ce]*ds)}let bs=.6-ls*ls-Es*Es-Rs*Rs;if(bs<0)ee=0;else{const Ce=ps+de+Wt[ks+ze+Wt[vs+ue]];bs*=bs,ee=bs*bs*(me[Ce]*ls+jt[Ce]*Es+Ee[Ce]*Rs)}let ws=.6-As*As-Ss*Ss-Fs*Fs;if(ws<0)Je=0;else{const Ce=ps+1+Wt[ks+1+Wt[vs+1]];ws*=ws,Je=ws*ws*(me[Ce]*As+jt[Ce]*Ss+Ee[Ce]*Fs)}return 32*(ct+ot+ee+Je)}}function rs(Ne=Math.random){const Wt=Ze(Ne),me=new Float64Array(Wt).map(Qt=>Ct[Qt%32*4]),jt=new Float64Array(Wt).map(Qt=>Ct[Qt%32*4+1]),Ee=new Float64Array(Wt).map(Qt=>Ct[Qt%32*4+2]),Vt=new Float64Array(Wt).map(Qt=>Ct[Qt%32*4+3]);return function(Re,fe,ct,ot){let ee,Je,_t,hs,Oe;const Ve=(Re+fe+ct+ot)*Js,xe=ce(Re+Ve),Ae=ce(fe+Ve),We=ce(ct+Ve),as=ce(ot+Ve),Be=(xe+Ae+We+as)*De,j=xe-Be,ke=Ae-Be,Ke=We-Be,$e=as-Be,ge=Re-j,de=fe-ke,ze=ct-Ke,ue=ot-$e;let je=0,Le=0,ds=0,ls=0;ge>de?je++:Le++,ge>ze?je++:ds++,ge>ue?je++:ls++,de>ze?Le++:ds++,de>ue?Le++:ls++,ze>ue?ds++:ls++;const Es=je>=3?1:0,Rs=Le>=3?1:0,As=ds>=3?1:0,Ss=ls>=3?1:0,Fs=je>=2?1:0,ps=Le>=2?1:0,ks=ds>=2?1:0,vs=ls>=2?1:0,gs=je>=1?1:0,Ye=Le>=1?1:0,bs=ds>=1?1:0,ws=ls>=1?1:0,Ce=ge-Es+De,$s=de-Rs+De,l=ze-As+De,Gs=ue-Ss+De,Ns=ge-Fs+2*De,Ms=de-ps+2*De,qe=ze-ks+2*De,qs=ue-vs+2*De,Ys=ge-gs+3*De,Us=de-Ye+3*De,Qs=ze-bs+3*De,Zs=ue-ws+3*De,Is=ge-1+4*De,Ws=de-1+4*De,js=ze-1+4*De,Ue=ue-1+4*De,ys=xe&255,Xs=Ae&255,Hs=We&255,Vs=as&255;let Ps=.6-ge*ge-de*de-ze*ze-ue*ue;if(Ps<0)ee=0;else{const Me=ys+Wt[Xs+Wt[Hs+Wt[Vs]]];Ps*=Ps,ee=Ps*Ps*(me[Me]*ge+jt[Me]*de+Ee[Me]*ze+Vt[Me]*ue)}let _s=.6-Ce*Ce-$s*$s-l*l-Gs*Gs;if(_s<0)Je=0;else{const Me=ys+Es+Wt[Xs+Rs+Wt[Hs+As+Wt[Vs+Ss]]];_s*=_s,Je=_s*_s*(me[Me]*Ce+jt[Me]*$s+Ee[Me]*l+Vt[Me]*Gs)}let us=.6-Ns*Ns-Ms*Ms-qe*qe-qs*qs;if(us<0)_t=0;else{const Me=ys+Fs+Wt[Xs+ps+Wt[Hs+ks+Wt[Vs+vs]]];us*=us,_t=us*us*(me[Me]*Ns+jt[Me]*Ms+Ee[Me]*qe+Vt[Me]*qs)}let Te=.6-Ys*Ys-Us*Us-Qs*Qs-Zs*Zs;if(Te<0)hs=0;else{const Me=ys+gs+Wt[Xs+Ye+Wt[Hs+bs+Wt[Vs+ws]]];Te*=Te,hs=Te*Te*(me[Me]*Ys+jt[Me]*Us+Ee[Me]*Qs+Vt[Me]*Zs)}let os=.6-Is*Is-Ws*Ws-js*js-Ue*Ue;if(os<0)Oe=0;else{const Me=ys+1+Wt[Xs+1+Wt[Hs+1+Wt[Vs+1]]];os*=os,Oe=os*os*(me[Me]*Is+jt[Me]*Ws+Ee[Me]*js+Vt[Me]*Ue)}return 27*(ee+Je+_t+hs+Oe)}}function Ze(Ne){const me=new Uint8Array(512);for(let jt=0;jt<512/2;jt++)me[jt]=jt;for(let jt=0;jt<512/2-1;jt++){const Ee=jt+~~(Ne()*(256-jt)),Vt=me[jt];me[jt]=me[Ee],me[Ee]=Vt}for(let jt=256;jt<512;jt++)me[jt]=me[jt-256];return me}return{createNoise2D:Pe,createNoise3D:He,createNoise4D:rs}})(),Air=(()=>{const dt=Ct=>()=>{Ct=Ct+1831565813|0;let Pe=Math.imul(Ct^Ct>>>15,1|Ct);return Pe=Pe+Math.imul(Pe^Pe>>>7,61|Pe)^Pe,((Pe^Pe>>>14)>>>0)/4294967296},Ge=SIMPLEX.createNoise2D(dt(117)),Pt=(Ct,Pe,He)=>Ct<Pe?Pe:Ct>He?He:Ct,is=Ct=>Ct*.6+4*Ge(Ct*.03,50.3)+1.2*Ge(Ct*.1,61.7),Bs=Ct=>Pt((is(Ct+.4)-is(Ct-.4))/1.15,0,1),ns=(Ct,Pe=0)=>{const He=Pe*7.31,rs=Bs(Ct);return Pt(.94+.06*Ge(Ct*1.15,He)+(.045+.05*rs)*Ge(Ct*5.3,He+40.1)+.025*Ge(Ct*14,He+80.9)-Math.max(0,Ge(Ct*.7,He+120.7)*.9+rs*.35-.55)*.95,.42,1.12)},Js=(Ct,Pe=0)=>Pt(Ge(Ct*.9,Pe*7.31+200.3)*.4+Ge(Ct*2.7,Pe*7.31+240.9)*.15+(Bs(Ct)-.4)*.7,-1,1);let De=null;const ce=256,Cs=()=>{if(De)return De;const Ct=SIMPLEX.createNoise4D(dt(4)),Pe=new Float32Array(ce),He=new Float32Array(ce);for(let Ze=0;Ze<ce;Ze++)Pe[Ze]=Math.cos(Ze/ce*6.2831853),He[Ze]=Math.sin(Ze/ce*6.2831853);const rs=(Ze,Ne,Wt,me)=>{const jt=new Float32Array(ce*ce);let Ee=1;for(let Re=0;Re<Ne;Re++,Ze*=2,Ee*=Wt){const fe=Ze/6.2831853,ct=me+Re*9.7;for(let ot=0;ot<ce;ot++)for(let ee=0,Je=Pe[ot]*fe+ct,_t=He[ot]*fe;ee<ce;ee++)jt[ot*ce+ee]+=Ee*Ct(Pe[ee]*fe+ct,He[ee]*fe,Je,_t)}let Vt=0,Qt=0;for(const Re of jt)Vt+=Re;Vt/=jt.length;for(const Re of jt)Qt+=(Re-Vt)**2;Qt=Math.sqrt(Qt/jt.length);for(let Re=0;Re<jt.length;Re++)jt[Re]=Pt(.5+(jt[Re]-Vt)/Qt*.17,0,1);return jt};return De={N:ce,r:rs(3,4,.5,11.3),g:rs(6,3,.55,53.1)}};return{n2:Ge,way:is,gust:Bs,flame:ns,lean:Js,tile:Cs,tex:Ct=>{const{r:Pe,g:He}=Cs(),rs=new Uint8Array(ce*ce*4);for(let Ne=0;Ne<ce*ce;Ne++)rs[Ne*4]=Pe[Ne]*255,rs[Ne*4+1]=He[Ne]*255,rs[Ne*4+3]=255;const Ze=Ct.createTexture();return Ct.bindTexture(Ct.TEXTURE_2D,Ze),Ct.texImage2D(Ct.TEXTURE_2D,0,Ct.RGBA8,ce,ce,0,Ct.RGBA,Ct.UNSIGNED_BYTE,rs),Ct.generateMipmap(Ct.TEXTURE_2D),Ct.texParameteri(Ct.TEXTURE_2D,Ct.TEXTURE_MIN_FILTER,Ct.LINEAR_MIPMAP_LINEAR),Ct.texParameteri(Ct.TEXTURE_2D,Ct.TEXTURE_MAG_FILTER,Ct.LINEAR),Ze}}})(),LANDS={win:[236,44,116,72],sides:{kangju:{name:"Kangju",kind:"people",people:"kangju",capital:"bityan",temper:55,silver:3e3,grain:3e3,iron:400,horses:900},khwarezm:{name:"Khwarezm",kind:"people",people:"khwarezm",capital:"toprak",temper:30,silver:3500,grain:3500,iron:500,horses:500},dayuan:{name:"Dayuan",kind:"people",people:"dayuan",capital:"ershi",temper:35,silver:3e3,grain:3e3,iron:500,horses:1200},kushan:{name:"Kushans",kind:"empire",people:"kushan",capital:"baktra",temper:60,silver:3e4,grain:24e3,iron:5e3,horses:4e3},parthia:{name:"Parthians",kind:"empire",people:"parthia",capital:"margiana",temper:20,silver:9e3,grain:6e3,iron:900,horses:1500},shule:{name:"Shule",kind:"people",people:"shule",capital:"kashgar",temper:15,silver:3e3,grain:2500,iron:300,horses:300},raiders:{name:"Steppe riders",kind:"raiders",people:"raiders",capital:"",temper:80,silver:0,grain:0,iron:0,horses:0},traders:{name:"Traders",kind:"traders",people:"traders",capital:"",temper:0,silver:0,grain:0,iron:0,horses:0}},far:[{id:"rome",name:"Rome",lon:12.5,lat:41.9},{id:"ctesiphon",name:"Ctesiphon",lon:44.6,lat:33.1},{id:"luoyang",name:"Luoyang",lon:112.4,lat:34.7},{id:"xianbei",name:"Xianbei",lon:108,lat:47},{id:"purushapura",name:"Purushapura",lon:71.6,lat:34},{id:"antioch",name:"Antioch",lon:36.2,lat:36.2}],towns:[["panj","Panchkath","Panjakent",67.62,39.49,"p0",4200,1,{ore:1,herd:1}],["ishti","Ishtikhan","Ishtixon",66.49,39.97,"p1",4200,1,{ore:1,herd:1}],["marakanda","Marakanda","Samarkand",66.99,39.67,"",46e3,3,{ore:1,herd:1}],["varagsar","Varagsar","Rabinjon dam",67.27,39.56,"",2300,0,{}],["nautaka","Nautaka","Shahrisabz",66.83,39.06,"",9e3,1,{herd:2}],["nakhshab","Nakhshab","Qarshi",65.78,38.87,"",14e3,2,{herd:1}],["dabusiya","Dabusiya","Ziyovuddin",65.76,40.02,"",5200,1,{}],["nur","Nur","Nurota",65.69,40.56,"",3e3,1,{ore:2}],["numij","Numijkat","Bukhara",64.42,39.77,"",17e3,2,{herd:1}],["paikend","Paikend","Poykent",64.01,39.58,"",6e3,2,{}],["vardana","Vardana","Vobkent",64.52,40.13,"",3800,1,{}],["dizak","Dizak","Jizzakh",67.84,40.12,"",4500,1,{herd:1}],["zaamin","Zaamin","Zomin",68.4,39.96,"",2600,0,{ore:2}],["kurkath","Kurkath","Istaravshan",69,39.91,"",8e3,2,{ore:1}],["falghar","Falghar","Ayni",68.53,39.39,"",1800,0,{ore:1}],["eschate","Alexandria Eschate","Khujand",69.63,40.28,"",16e3,2,{ferry:1,ore:1}],["isfara","Isfara","Isfara",70.6,40.12,"dayuan",5e3,1,{ore:2}],["ershi","Ershi","Marhamat",72.32,40.49,"dayuan",26e3,3,{herd:3}],["khukand","Khokand","Qoqand",70.94,40.53,"dayuan",9e3,1,{herd:2}],["guishan","Guishan","Kosonsoy",71.55,41.25,"dayuan",14e3,2,{herd:2,ore:1}],["yucheng","Yucheng","Uzgen",73.3,40.77,"dayuan",11e3,2,{herd:2}],["bityan","Bityan","Kanka",68.98,40.78,"kangju",24e3,3,{herd:2,ferry:1}],["chach","Chach","Tashkent",69.28,41.31,"kangju",13e3,2,{herd:2,ore:2}],["otrar","Tarband","Otrar",68.3,42.85,"kangju",9e3,2,{herd:2,ferry:1}],["yasi","Shavgar","Turkistan",68.27,43.3,"kangju",6e3,1,{herd:3}],["ispijab","Ispijab","Sayram",69.77,42.31,"kangju",7e3,1,{herd:3}],["taraz","Talas","Taraz",71.37,42.9,"kangju",6500,1,{herd:3,ore:1}],["toprak","Toprak","Toprak-Kala",60.82,41.93,"khwarezm",21e3,3,{herd:1}],["kath","Kath","Beruniy",60.98,41.69,"khwarezm",9e3,1,{ferry:1}],["ayaz","Ayaz","Ayaz-Kala",61.05,42.03,"khwarezm",1500,3,{fort:1}],["hazarasp","Hazarasp","Hazorasp",61.07,41.31,"khwarezm",8e3,2,{}],["khivak","Khivak","Khiva",60.36,41.38,"khwarezm",7e3,1,{}],["gurganj","Gurganj","Konye-Urgench",59.15,42.33,"khwarezm",1e4,2,{ferry:1}],["amul","Amul","Turkmenabat",63.58,39.1,"",7e3,1,{ferry:1}],["zamm","Zamm","Kerki",65.2,37.84,"kushan",4500,1,{ferry:1}],["gates","Iron Gates","Derbent",67.02,38.21,"kushan",900,3,{fort:1}],["tarmita","Tarmita","Termez",67.19,37.26,"kushan",28e3,3,{ferry:1}],["kampyr","Pandokheion","Kampyr Tepe",66.98,37.41,"kushan",3500,2,{ferry:1}],["chaghan","Chaghan","Denov",67.89,38.27,"kushan",15e3,2,{herd:1}],["shuman","Shuman","Hisor",68.55,38.53,"kushan",8e3,1,{ore:1,herd:1}],["kobad","Kobadian","Qubodiyon",68.18,37.4,"kushan",7e3,1,{herd:1}],["khuttal","Khuttal","Kulob",69.78,37.91,"kushan",7500,1,{herd:3}],["baktra","Baktra","Balkh",66.9,36.76,"kushan",95e3,3,{herd:2,ore:1}],["dilber","Dilberjin","Dilberjin",66.53,37.03,"kushan",6e3,2,{}],["shabur","Shaburgan","Shibarghan",65.75,36.67,"kushan",11e3,2,{herd:1}],["khulm","Khulm","Kholm",67.7,36.7,"kushan",8e3,1,{}],["drapsaka","Drapsaka","Kunduz",68.87,36.73,"kushan",24e3,2,{herd:2}],["oxiana","Ai Khanoum","Ai-Khanoum",69.41,37.16,"kushan",1200,1,{ferry:1}],["badakh","Badakshan","Fayzabad",70.58,37.12,"kushan",6e3,1,{ore:3}],["samangan","Samangan","Aybak",68.02,36.27,"kushan",6e3,1,{}],["andarab","Andarab","Andarab",69.25,35.65,"kushan",4e3,1,{ore:3}],["bamiyan","Bamiyan","Bamyan",67.83,34.82,"kushan",5e3,1,{}],["kapisa","Kapisa","Bagram",69.31,34.96,"kushan",42e3,3,{ore:1,herd:1}],["kabura","Kabura","Kabul",69.17,34.53,"kushan",16e3,2,{}],["kumedh","Kumedh","Gharm",70.37,39.03,"",3500,0,{ore:1}],["daraut","Daraut","Daroot-Korgon",72.2,39.55,"",1200,1,{herd:1}],["shughnan","Shughnan","Khorugh",71.55,37.49,"",2200,0,{ore:2}],["wakhan","Wakhan","Ishkoshim",71.6,36.73,"",1600,1,{}],["puli","Puli","Tashkurgan",75.23,37.78,"shule",2500,2,{}],["kashgar","Shule","Kashgar",75.99,39.47,"shule",3e4,3,{herd:1}],["margiana","Antiochia Margiana","Merv",62.19,37.66,"parthia",6e4,3,{herd:2}]],roads:[["silk","margiana","amul","paikend","numij","dabusiya","ishti","marakanda","dizak","zaamin","kurkath","eschate","isfara","khukand","ershi","yucheng",[73.4,39.9],[73.9,39.7],"kashgar"],["silk","margiana",[63.8,36.6],"shabur","baktra","tarmita","gates","nautaka","marakanda"],["silk","baktra","khulm","drapsaka","oxiana","badakh","wakhan",[73.6,37.1],"puli","kashgar"],["silk","tarmita","chaghan","shuman","kumedh","daraut",[73.4,39.65],[73.9,39.7]],["path","marakanda","varagsar","panj","falghar","kurkath"],["path","falghar",[68.87,39.08],"shuman"],["path","nautaka","nakhshab","numij"],["path","gates","nakhshab"],["path","numij","vardana","nur","dabusiya"],["path","nur","dizak"],["path","dizak","bityan","chach","ispijab","otrar","yasi"],["path","ispijab","taraz"],["path","eschate","bityan"],["path","chach",[70.5,41.05],"khukand"],["path","khukand","guishan","yucheng"],["path","guishan","ershi"],["path","amul",[62.4,40.3],"hazarasp","kath","toprak","ayaz"],["path","hazarasp","khivak","gurganj","toprak"],["path","numij",[63.3,40.9],"kath"],["path","amul","zamm","kampyr","tarmita"],["path","zamm","nakhshab"],["path","zamm","shabur"],["path","baktra","dilber","kampyr"],["path","tarmita","kobad","khuttal","kumedh"],["path","kobad","drapsaka"],["path","kobad","shuman"],["path","khuttal","oxiana"],["path","khulm","samangan","andarab",[69.75,35.6],"kapisa","kabura"],["path","samangan","bamiyan","kabura"],["path","drapsaka","andarab"],["path","badakh","shughnan"],["path","wakhan","shughnan"],["path","yasi",[66.6,43.9],[64.9,44.6]],["path","puli","kashgar"]],passes:[["irongate","Iron Gates",67.02,38.21,0,0],["karacha","Takhta Karacha",66.9,39.33,5,50],["shahristan","Shahristan",68.6,39.6,325,85],["anzob","Anzob",68.87,39.08,315,105],["kamchik","Kamchik",70.5,41.1,345,60],["taldyk","Taldyk",73.3,39.85,320,95],["terek","Irkeshtam",73.95,39.7,330,85],["alai","Alai",71.4,39.35,320,100],["khawak","Khawak",69.77,35.63,320,100],["shibar","Shibar",68.2,34.95,330,85],["wakhjir","Wakhjir",74.3,37.2,310,125]],guard:{marakanda:"kangju",kurkath:"kangju",eschate:"dayuan",numij:"kangju",amul:"parthia",shughnan:"kushan",wakhan:"kushan"},wells:[[62.9,41.5],[63.7,41.9],[64.6,41.75],[65.4,42.2],[64.3,42.7],[62.6,42.6],[66.3,41.7],[63.2,43.3],[61.2,39.6],[60.2,39],[61.6,38.7],[66.2,41.05],[65.1,43.3]],rivers:["Amu Darya","Syr Darya","Panj"],builds:{field:{name:"Fields and canals",silver:120,grain:60,iron:0,min:60,max:3},market:{name:"Market",silver:160,grain:40,iron:0,min:60,max:3},yard:{name:"Training yard",silver:140,grain:80,iron:10,min:60,max:3},forge:{name:"Forge",silver:200,grain:60,iron:20,min:90,max:3},stable:{name:"Stables",silver:200,grain:100,iron:10,min:90,max:3},wall:{name:"Wall",silver:260,grain:160,iron:10,min:180,max:3},watch:{name:"Watchtower",silver:90,grain:30,iron:0,min:45,max:3},store:{name:"Granary",silver:110,grain:40,iron:0,min:60,max:3}},start:{silver:700,grain:500,iron:70,horses:40,troops:{levy:130,spear:100,archer:45,scout:25}},generals:{me:["Vadan","Rustak","Navrak","Tishrat","Varzan","Ashkat","Zarmihr","Kanak"],kangju:["Bekchor","Tarkhu","Olgun","Sarmat"],khwarezm:["Artav","Sanabar","Vazamar","Kavik"],dayuan:["Mugua","Chanfeng","Yanliu","Dokhan"],kushan:["Hastan","Oesho","Nokonzok","Borzan","Shafar","Freyam","Lagat","Miiro"],parthia:["Surkhab","Gondar"],shule:["Chenpo","Yifu"],raiders:["Tengiz","Kurluk","Iskra","Dzhan","Bori","Sakar"],traders:["Maes","Nanai","Wakhush","Li Shen"]},signs:["ring","hook","hill","branch","wave","gate","spear","comb"]},TROOPS={levy:{name:"Town levy",unit:"levy",cls:"foot",pow:5,pace:7500,silver:10,iron:0,horses:0,train:25,needs:{},good:[],bad:["archer","harcher","lancer"]},spear:{name:"Spearmen",unit:"spear",cls:"foot",pow:9,pace:7500,silver:22,iron:1,horses:0,train:45,needs:{},good:["scout","lancer","guard","elephant"],bad:["sword","axe"]},shield:{name:"Shield-bearers",unit:"shield",cls:"foot",pow:10,pace:7100,silver:30,iron:2,horses:0,train:55,needs:{yard:1},good:["archer","harcher","sling"],bad:["axe","elephant"]},sword:{name:"Swordsmen",unit:"sword",cls:"foot",pow:11,pace:7500,silver:34,iron:4,horses:0,train:60,needs:{forge:1},good:["spear","archer","pike"],bad:["axe","elephant","lancer"]},axe:{name:"Axemen",unit:"axe",cls:"foot",pow:11,pace:7800,silver:32,iron:3,horses:0,train:50,needs:{forge:1},good:["shield","sword","pike"],bad:["archer","harcher","lancer"]},pike:{name:"Long spears",unit:"pike",cls:"foot",pow:12,pace:6900,silver:36,iron:3,horses:0,train:80,needs:{yard:2,forge:1},good:["lancer","guard","scout","elephant"],bad:["javelin","archer","axe"]},javelin:{name:"Javelin men",unit:"javelin",cls:"foot",pow:9,pace:8e3,silver:24,iron:2,horses:0,train:45,needs:{yard:1},good:["shield","elephant","pike"],bad:["lancer","sword"]},archer:{name:"Archers",unit:"archer",cls:"shoot",pow:9,pace:7500,silver:28,iron:1,horses:0,train:60,needs:{},good:["levy","axe","harcher","pike"],bad:["shield","scout","lancer"]},sling:{name:"Slingers",unit:"sling",cls:"shoot",pow:7,pace:8600,silver:14,iron:0,horses:0,train:35,needs:{},good:["archer","harcher"],bad:["shield","scout","lancer"],hill:1},crossbow:{name:"Crossbowmen",unit:"crossbow",cls:"shoot",pow:13,pace:7200,silver:60,iron:6,horses:0,train:90,needs:{forge:3},good:["lancer","elephant","harcher"],bad:["shield","scout"],only:["kashgar","puli"]},scout:{name:"Light riders",unit:"scout",cls:"horse",pow:14,pace:13500,silver:40,iron:1,horses:10,train:60,needs:{},good:["archer","sling","crossbow","engine"],bad:["spear","pike","lancer"]},harcher:{name:"Horse archers",unit:"harcher",cls:"horse",pow:18,pace:13500,silver:55,iron:1,horses:12,train:90,needs:{stable:1},good:["levy","axe","sword","pike"],bad:["shield","archer","crossbow"]},guard:{name:"Riding guards",unit:"mounted",cls:"horse",pow:20,pace:12e3,silver:80,iron:6,horses:11,train:110,needs:{stable:1,forge:1},good:["archer","sling","scout"],bad:["spear","pike"]},lancer:{name:"Covered riders",unit:"lancer",cls:"horse",pow:30,pace:10500,silver:150,iron:16,horses:14,train:170,needs:{stable:2,forge:2},good:["levy","sword","axe","archer","shield"],bad:["spear","pike","crossbow"]},elephant:{name:"War elephants",unit:"elephant",cls:"beast",pow:420,pace:6600,silver:2600,iron:40,horses:0,train:900,needs:{stable:3},good:["scout","lancer","guard","sword","shield"],bad:["javelin","pike","crossbow"],only:["kapisa","kabura","baktra"],eats:40},engine:{name:"Stone throwers",unit:"catapult",cls:"engine",pow:60,pace:5200,silver:600,iron:30,horses:10,train:700,needs:{forge:2,yard:1},good:[],bad:["scout","lancer","guard"],eats:8}};Object.assign(TROOPS,{blackcoat:{name:"Black coats",unit:"blackcoat",cls:"foot",pow:21,pace:9800,silver:70,iron:5,horses:0,train:0,needs:{},good:["spear","pike","archer","goldbow","crossbow","sling"],bad:["lancer","redrider","hammer"],elite:1,dark:1},hammer:{name:"Men of iron",unit:"hammer",cls:"foot",pow:28,pace:6500,silver:105,iron:16,horses:0,train:0,needs:{},good:["shield","sword","legion","dawnguard","lancer"],bad:["archer","goldbow","harcher","javelin"],elite:1},whitecoat:{name:"White coats",unit:"whitecoat",cls:"foot",pow:24,pace:8600,silver:80,iron:5,horses:0,train:0,needs:{},good:["scout","lancer","guard","windrider","redrider","elephant"],bad:["sword","axe","greyfur"],elite:1,hill:1},greyfur:{name:"Grey furs",unit:"greyfur",cls:"foot",pow:25,pace:9e3,silver:75,iron:4,horses:0,train:0,needs:{},good:["levy","spear","shield","whitecoat","sword"],bad:["archer","goldbow","harcher","crossbow"],elite:1},goldbow:{name:"Great bows",unit:"goldbow",cls:"shoot",pow:27,pace:7600,silver:110,iron:6,horses:0,train:0,needs:{},good:["levy","axe","greyfur","hammer","harcher","pike"],bad:["shield","legion","scout","windrider","blackcoat"],elite:1},windrider:{name:"Riders of the wind",unit:"windrider",cls:"horse",pow:34,pace:17e3,silver:140,iron:5,horses:12,train:0,needs:{},good:["archer","goldbow","sling","crossbow","harcher","engine"],bad:["spear","pike","whitecoat"],elite:1},legion:{name:"The lost legion",unit:"legion",cls:"foot",pow:30,pace:7300,silver:115,iron:12,horses:0,train:0,needs:{},good:["archer","goldbow","harcher","spear","sword","levy"],bad:["hammer","axe","elephant","ironelephant"],elite:1},redrider:{name:"Red riders",unit:"redrider",cls:"horse",pow:58,pace:11500,silver:280,iron:24,horses:14,train:0,needs:{},good:["levy","sword","axe","greyfur","archer","goldbow","shield","legion"],bad:["spear","pike","whitecoat","crossbow"],elite:1},dawnguard:{name:"Guard of the dawn",unit:"dawnguard",cls:"foot",pow:42,pace:7400,silver:190,iron:14,horses:0,train:0,needs:{},good:["lancer","redrider","sword","legion","blackcoat","greyfur"],bad:["goldbow","crossbow","hammer"],elite:1},ironelephant:{name:"Iron elephants",unit:"ironelephant",cls:"beast",pow:760,pace:6e3,silver:4200,iron:120,horses:0,train:0,needs:{},good:["scout","lancer","redrider","sword","shield","legion"],bad:["javelin","pike","goldbow"],elite:1,eats:46}});const ELITE={blackcoat:{try:46,at:[67.15,39.98],most:60,each:7,price:260,kind:"cave",seen:{night:1}},hammer:{try:46,at:[66.95,38.45],most:50,each:9,price:340,kind:"door",seen:{hour:17,land:"mmmhmhmmm"}},whitecoat:{try:50,at:[70.55,39.25],most:60,each:8,price:380,kind:"tent",seen:{weather:"snow",land:"mmmhmhmmm"}},greyfur:{try:64,at:[68.55,42.35],most:60,each:8,price:380,kind:"tent",seen:{hour:7,land:"wwwwwwwww"}},goldbow:{try:90,at:[71.05,40.55],most:50,each:10,price:480,kind:"tower",seen:{hour:10,land:"ggggggggg"}},windrider:{try:72,at:[65.15,42.75],most:40,each:12,price:560,kind:"tent",seen:{hour:7,land:"sssssssss"}},legion:{try:56,at:[62.45,37.95],most:60,each:9,price:620,kind:"ruin",seen:{weather:"dust",land:"ddddddddd"}},redrider:{try:74,at:[63.95,41.55],most:40,each:15,price:900,kind:"tower",seen:{hour:18,land:"........."}},dawnguard:{try:56,at:[68.35,37.05],most:40,each:15,price:980,kind:"pillar",seen:{hour:7,land:"hhhhhhhhh"}},ironelephant:{try:50,at:[69.45,35.15],most:3,each:260,price:1600,kind:"watch",seen:{hour:17}}},LEVELS=[0,2,5,9,14],levelOf=dt=>{let Ge=0;for(const Pt of LEVELS)(dt||0)>=Pt&&Ge++;return Ge},Field=(()=>{const dt={cols:7,rows:4,cw:6,cd:5,gap:13,hw:30,hl:46,mix:.4,iron:[4,10,.55],rain:[.7,.5,.6],wind:{arrow:.3,pebble:.3,bolt:.15,jav:.12},over:.6,push:.2,wake:2.5,ford:15,drink:.22,wall:[1700,2300,.6,3.2,220],dark:[11,9],pull:[9,14,.62,7,12,.55],wide:[1.15,1.6,1,1.15],deep:[.76,.45,1.4,.83,1.2],spring:[24,1.5,12,3.5,2.5],fed:[.014,.85],dart:[9,.32,.86],beat:1.75,slow:[.35,.29],same:3,more:.25},Ge={cut:{none:1,light:.9,medium:.75,heavy:.42,beast:.6,wood:1},pierce:{none:1,light:.95,medium:.8,heavy:.6,beast:1.2,wood:.8},arrow:{none:1,light:.88,medium:.66,heavy:.16,beast:.4,wood:.1},bolt:{none:1,light:.95,medium:1,heavy:1.25,beast:.9,wood:.3},crush:{none:1,light:1,medium:.95,heavy:.95,beast:1.05,wood:1.4},stone:{none:1.2,light:1.2,medium:1.1,heavy:1,beast:.8,wood:1.4},jav:{none:1,light:.95,medium:.85,heavy:.5,beast:1.1,wood:.4},ball:{none:1,light:1,medium:1,heavy:1.1,beast:.9,wood:.5},fire:{none:1.1,light:1,medium:.9,heavy:.7,beast:.8,wood:3.2},pebble:{none:1,light:.85,medium:.55,heavy:.2,beast:.5,wood:.1},rkt:{none:1.1,light:1,medium:.8,heavy:.3,beast:.6,wood:.5}},Pt={levy:{name:"Levy",short:"Levy",cost:40,men:12,form:[4,1.4,1.45],hp:66,arm:"none",dmg:11,kind:"cut",every:1.3,reach:1.4,speed:2.7,block:[0,0],cour:58,mass:1,r:.55,foot:1,act:"slash",line:"Farmers with pitchforks. They cost little and lose heart early.",place:"Beside stronger squads, to fill the line. Never alone on a wing: they run early.",good:[],bad:["archer","crossbow","harcher"],goodT:"Nobody. But twelve men for 40 gold can close a gap"},sword:{name:"Swordsmen",short:"Swords",cost:80,men:9,form:[3,1.75,1.6],hp:96,arm:"medium",dmg:17,kind:"cut",every:1.1,reach:1.35,speed:2.6,block:[.32,.4],cour:75,mass:1.2,r:.6,foot:1,act:"slash",vs:{spear:1.45,hook:1.6},line:"Sword and round shield. Good at everything, best at nothing.",place:"Front line, in the middle. They stand between the enemy and everyone else.",good:["spear","archer","scout"],bad:["knight","elephant","axe"]},spear:{name:"Spearmen",short:"Spears",cost:80,men:9,form:[3,1.75,1.5],hp:92,arm:"light",dmg:13,kind:"pierce",every:1.25,reach:2.7,speed:2.4,block:[.18,.3],cour:72,mass:1.2,r:.6,foot:1,act:"thrust",vs:{horse:2.1,beast:1.5},brace:150,line:"A wall of points. A horse that rides into it from the front is finished.",place:"Wherever you expect horses: often the wings. Order them to hold, so the spears are ready.",good:["scout","lancer","elephant"],bad:["sword","axe","knight"]},shield:{name:"Shield-bearers",short:"Shields",cost:90,men:9,form:[3,1.75,1.5],hp:120,arm:"medium",dmg:10,kind:"cut",every:1.35,reach:1.3,speed:2.2,block:[.45,.88],cour:84,mass:1.8,r:.62,foot:1,act:"slash",line:"Tower shields. They kill slowly but they stop almost every arrow, also for the squad behind them.",place:"Front line, right in front of the squad you want to keep alive.",good:["archer","harcher","crossbow"],bad:["axe","elephant","sword"]},axe:{name:"Axemen",short:"Axes",cost:95,men:8,form:[3,1.8,1.7],hp:98,arm:"none",dmg:31,kind:"crush",every:1.2,reach:1.45,speed:3.2,block:[0,0],cour:80,mass:1.1,r:.6,foot:1,act:"over",breaks:1,line:"Two-handed axes, no armour. They split shields and steel, if they get there.",place:"Second line, behind shields, then into the enemy knights. Arrows cut them down in the open.",good:["shield","sword","knight"],bad:["harcher","archer","lancer"]},knight:{name:"Knights",short:"Knights",cost:200,men:6,form:[3,1.95,1.9],hp:245,arm:"heavy",dmg:39,kind:"cut",every:1.3,reach:1.6,speed:1.9,block:[.2,.4],cour:95,mass:2.2,r:.68,foot:1,act:"over",size:1.12,line:"Full plate and a great sword. Arrows bounce off. But nobody fights in that much iron for long: after a while their blows get slow.",place:"Middle of the front line, where the fight will be hardest. They arrive late if they start behind.",good:["sword","spear","archer"],bad:["crossbow","lancer","axe"]},archer:{name:"Archers",short:"Archers",cost:90,men:9,form:[3,1.75,1.5],hp:55,arm:"none",dmg:6,kind:"cut",every:1.4,reach:1.2,speed:2.7,block:[0,0],cour:45,mass:.9,r:.55,foot:1,act:"bow",soft:1,range:31,shot:30,sk:"arrow",pv:24,arc:.24,acc:.95,load:2.5,ammo:14,line:"They shoot high, over the heads of friends. In a hand fight they are dead in seconds.",place:"Second or third line, behind someone solid. In front, or on an open wing, they are lost.",good:["levy","harcher","axe"],bad:["shield","lancer","knight","scout"]},crossbow:{name:"Crossbowmen",short:"Crossbows",cost:115,men:8,form:[4,1.45,1.5],hp:66,arm:"light",dmg:7,kind:"cut",every:1.4,reach:1.2,speed:2.4,block:[0,.25],cour:55,mass:1,r:.55,foot:1,act:"xbow",soft:1,range:24,shot:42,sk:"bolt",pv:46,arc:.02,acc:.5,load:4.8,ammo:12,direct:1,line:"Bolts go through plate. But they shoot straight: a friend in front blocks them.",place:"Front line or a gap between squads, with solid troops on both sides. They step back when the enemy comes.",good:["knight","harcher","elephant"],bad:["shield","sword","scout"]},catapult:{name:"Catapult",short:"Catapult",cost:190,men:1,form:[1,1,1],hp:420,arm:"wood",dmg:4,kind:"cut",every:2,reach:1,speed:.9,block:[0,0],cour:999,mass:9,r:1.9,act:"siege",soft:1,siege:1,range:58,minr:15,shot:115,sk:"stone",pv:18,arc:.42,acc:1.5,load:7.2,ammo:9,splash:3.6,line:"One stone can flatten half a squad. It does not care whose squad it is.",place:"Last line. Deadly against packed armies, useless against spread ones. Guard it from fast riders.",good:[],bad:["scout","lancer"],goodT:"Squads that stand close together"},scout:{name:"Scouts",short:"Scouts",cost:100,men:5,form:[3,1.95,2.7],hp:120,arm:"light",dmg:19,kind:"cut",every:1,reach:1.5,speed:7.6,block:[.15,.2],cour:62,mass:2,r:.95,horse:1,act:"slash",vs:{soft:1.5},charge:24,hunt:1,line:"Light riders, the fastest troops on the field. They hunt archers and catapults.",place:"On the edge of a wing, with the order to go around. Keep them away from spears.",good:["archer","crossbow","harcher"],bad:["spear","elephant","lancer"]},lancer:{name:"Lancers",short:"Lancers",cost:230,men:5,form:[3,2,2.9],hp:230,arm:"heavy",dmg:22,kind:"pierce",every:1.2,reach:2,speed:6,block:[.2,.35],cour:88,mass:3.4,r:1,horse:1,act:"lance",charge:112,line:"Armoured horse and long lance. The first hit breaks lines, then they need help.",place:"On a wing with free ground ahead: no run-up, no charge. Or keep them in reserve and hit from behind.",good:["archer","knight","axe"],bad:["spear","elephant","camel"]},harcher:{name:"Horse archers",short:"Horse bows",cost:150,men:5,form:[3,1.95,2.7],hp:130,arm:"light",dmg:10,kind:"cut",every:1.2,reach:1.4,speed:7,block:[.1,.15],cour:60,mass:2,r:.95,horse:1,act:"bow",kite:1,range:22,shot:25,sk:"arrow",pv:25,arc:.16,acc:.7,load:1.8,ammo:24,line:"They shoot, ride away, and shoot again. Slow troops never catch them.",place:"On a wing with room to ride. Archers outrange them and scouts catch them.",good:["axe","levy","hook"],bad:["shield","lancer","crossbow"]},elephant:{name:"War elephant",short:"Elephant",cost:260,men:1,form:[1,1,1],hp:1750,arm:"beast",dmg:36,kind:"crush",every:1.35,reach:1.6,speed:3.1,block:[0,0],cour:90,mass:14,r:2.1,beast:1,act:"stomp",area:2.8,line:"Horses refuse to go near it. Badly hurt, it panics and tramples everyone, your men too.",place:"Front line, straight at packed foot soldiers, with nobody right behind it.",good:["lancer","scout","sword"],bad:["spear","javelin","crossbow"]},banner:{name:"Banner guard",short:"Banner",cost:100,men:4,form:[1,1,1],slots:[[0,-.2],[-1.7,.5],[1.7,.5],[0,1.7]],hp:120,arm:"medium",dmg:13,kind:"cut",every:1.2,reach:1.4,speed:2.6,block:[.4,.5],cour:95,mass:1.3,r:.6,foot:1,act:"flag",mate:"guard",aura:12,line:"The flag everyone looks at. Squads near it fight harder and run later.",place:"Right behind the middle of the line, where it reaches the most squads.",good:[],bad:[],goodT:"Every squad near it fights 10% harder and runs later",badT:"Anyone who reaches it"},javelin:{name:"Javelin men",short:"Javelins",cost:100,men:9,form:[3,1.75,1.6],hp:86,arm:"light",dmg:14,kind:"cut",every:1.1,reach:1.35,speed:3,block:[.22,.4],cour:70,mass:1.1,r:.58,foot:1,act:"slash",might:.46,range:12.5,shot:35,sk:"jav",pv:26,arc:.1,acc:.5,load:1.7,ammo:1.99,line:"Two javelins each, then hand to hand. A javelin that hits a shield stays in it, and that shield is useless.",place:"Front line, opposite their shields. They throw just before the lines meet.",good:["shield","elephant","levy"],bad:["knight","lancer"]},pike:{name:"Pikemen",short:"Pikes",cost:120,men:12,form:[4,1.4,1.3],hp:82,arm:"light",dmg:14,kind:"pierce",every:1.5,reach:6.4,speed:1.9,block:[.1,.3],cour:80,mass:1.4,r:.56,foot:1,act:"thrust",vs:{horse:2.6,beast:2},brace:120,pike:1,line:"Pikes so long that they fight over the shoulders of the squad in front of them. Slow to turn, helpless from the side.",place:"Second line, right behind men who hold. Or in front, when both their sides are safe.",good:["lancer","knight","sword"],bad:["javelin","gunner","catapult"]},camel:{name:"Camel riders",short:"Camels",cost:130,men:5,form:[3,2,2.8],hp:185,arm:"light",dmg:20,kind:"pierce",every:1.15,reach:2.1,speed:5,block:[.15,.25],cour:80,mass:2.6,r:1,horse:1,camel:1,act:"slash",vs:{horse:1.7},stink:11,line:"Horses cannot stand the smell. Near a camel they slow down, lose their courage and never charge.",place:"On a wing, in front of their riders. One squad can spoil a whole attack.",good:["lancer","scout","harcher"],bad:["spear","pike","javelin"]},gunner:{name:"Handgunners",short:"Guns",cost:140,men:8,form:[4,1.45,1.5],hp:70,arm:"none",dmg:7,kind:"cut",every:1.4,reach:1.2,speed:2.4,block:[0,0],cour:62,mass:1,r:.55,foot:1,act:"xbow",soft:1,range:25,shot:62,sk:"ball",pv:80,arc:.01,acc:.75,load:7.6,ammo:8,direct:1,bang:1,line:"No shield stops the ball, and the noise does the rest: men lose heart, and animals panic.",place:"Front line or a gap, with something solid on both sides. Loading takes them a very long time.",good:["knight","shield","elephant"],bad:["axe","archer","catapult"]},wagon:{name:"War wagons",short:"Wagons",cost:180,men:3,slots:[[-2,0],[0,0],[2,0]],hp:460,arm:"wood",dmg:0,kind:"cut",every:9,reach:.2,speed:0,block:[0,0],cour:999,mass:60,r:1.3,act:"siege",siege:1,fort:1,many:"carts",range:23,shot:44,sk:"bolt",pv:46,arc:.03,acc:.6,load:2.1,ammo:40,line:"Three carts chained together, with crossbows behind the planks. Once they stand, they never move again.",place:"Front line, exactly where the enemy wants to go. They also stop arrows for the squad behind them.",good:["lancer","scout","harcher"],bad:["axe","shield","catapult"]},fire:{name:"Smoke throwers",short:"Smoke",cost:160,men:6,form:[3,1.9,1.7],hp:90,arm:"light",dmg:8,kind:"cut",every:1.3,reach:1.3,speed:2.7,block:[0,.1],cour:62,mass:1,r:.57,foot:1,act:"over",soft:1,might:.55,range:14,shot:18,sk:"pot",pv:15,arc:.42,acc:.9,load:4.4,ammo:4,line:"Pots of thick smoke. Men cough in it and lose strength and courage, and no animal wants to go near it. It troubles your men too.",place:"Second line, behind men who hold. They throw over their heads.",good:["shield","elephant","sword"],bad:["archer","knight","catapult"]},surgeon:{name:"Field surgeons",short:"Surgeons",cost:120,men:4,slots:[[-1.3,-.5],[1.3,-.5],[-1.3,1.2],[1.3,1.2]],hp:100,arm:"light",dmg:6,kind:"cut",every:1.4,reach:1.2,speed:2.8,block:[0,0],cour:62,mass:1,r:.56,foot:1,act:"slash",soft:1,heal:9.5,line:"They bandage the wounded, and some of them can fight again.",place:"Right behind the squads that do the hardest work.",good:[],bad:["scout","catapult"],goodT:"Long fights. The longer it takes, the more they are worth"},rocket:{name:"Rocket cart",short:"Rockets",cost:200,men:1,form:[1,1,1],hp:320,arm:"wood",dmg:4,kind:"cut",every:2,reach:1,speed:.9,block:[0,0],cour:999,mass:8,r:1.7,act:"siege",soft:1,siege:1,might:.85,range:42,minr:12,shot:56,sk:"rkt",pv:34,arc:.3,acc:1,load:22,ammo:3,salvo:80,wide:7.3,bang:1,line:"Eighty rockets in one breath. Then nothing for a long time.",place:"Line 2 or 3, right behind men who hold. It waits for a crowd, so let them come close together.",good:["levy"],bad:["knight","elephant","lancer"],goodT:"A crowd"},sling:{name:"Slingers",short:"Slings",cost:60,men:6,form:[3,2.2,2],hp:56,arm:"none",dmg:6,kind:"cut",every:1.3,reach:1.2,speed:4.1,block:[0,.66],cour:52,mass:.9,r:.52,foot:1,act:"over",soft:1,kite:1,dodge:1,bait:1,might:.28,range:18,shot:15,sk:"pebble",pv:27,arc:.14,acc:.6,load:1.9,ammo:24,line:"Quick men with slings. They jump out of the way of most arrows, and no archer can stop himself from aiming at them.",place:"In front, or on a wing. While the enemy shoots at them, he does not shoot at anybody else.",good:["archer","harcher","levy"],bad:["scout","lancer","sword"]},hook:{name:"Hook men",short:"Hooks",cost:100,men:8,form:[3,1.8,1.6],hp:90,arm:"light",dmg:18,kind:"pierce",every:1.25,reach:2.8,speed:2.7,block:[.1,.15],cour:74,mass:1.2,r:.6,foot:1,act:"thrust",vs:{horse:1.9,shield:1.4},hook:.4,brace:45,line:"Long poles with a hook. They pull shields down and riders out of the saddle.",place:"Opposite their shield-bearers, with archers behind. When the shields are down, the arrows go through.",good:["shield","lancer","scout"],bad:["sword","harcher","axe"]},mantlet:{name:"Rolling walls",short:"Walls",cost:110,men:2,slots:[[-1.55,0],[1.55,0]],hp:430,arm:"wood",dmg:0,kind:"cut",every:9,reach:.2,speed:2.1,block:[0,0],cour:999,mass:40,r:1.35,act:"siege",siege:1,roll:1,many:"walls",line:"Thick planks on wheels, pushed from behind. Nothing that flies gets past them, except stones. They cannot fight.",place:"Front line, with your best men right behind. They walk behind the wall until they are close enough.",good:["archer","crossbow","harcher"],bad:["axe","catapult","elephant"]},staker:{name:"Stake setters",short:"Stakes",cost:90,men:8,form:[4,1.5,1.5],hp:78,arm:"light",dmg:15,kind:"crush",every:1.2,reach:1.4,speed:2.7,block:[.05,.15],cour:66,mass:1.1,r:.58,foot:1,act:"over",stakes:1,line:"Before the battle they hammer sharpened stakes into the ground in front of your line. Horses run into them. Yours too.",place:"In the column where you expect riders. The stakes stand in front of your first line, the men can stand further back.",good:["lancer","scout","camel"],bad:["sword","knight","archer"]},water:{name:"Water carriers",short:"Water",cost:80,men:4,slots:[[-1.3,-.5],[1.3,-.5],[-1.3,1.2],[1.3,1.2]],hp:84,arm:"none",dmg:6,kind:"cut",every:1.4,reach:1.2,speed:3,block:[0,0],cour:60,mass:1,r:.55,foot:1,act:"slash",soft:1,water:9.5,line:"A man who has had something to drink fights on. Squads near them do not get tired, hit faster, and find their courage again.",place:"In line 2, in the middle, behind the squads that have to hold the longest.",good:[],bad:["scout","archer"],goodT:"Heat, thirst and long fights"},ambush:{name:"Hidden men",short:"Hidden",cost:120,men:8,form:[3,1.8,1.6],hp:90,arm:"light",dmg:21,kind:"cut",every:1.1,reach:1.35,speed:3.3,block:[.12,.15],cour:72,mass:1.1,r:.58,foot:1,act:"slash",hide:1,line:"They lie in the grass, and the enemy does not see them. When somebody turns his back to them, they jump up.",place:"On a wing or a little behind, with the order to hold. The enemy walks past them, and then it is too late.",good:["archer","pike","crossbow"],bad:["knight","lancer","catapult"],hist:"At the river Trebia, in 218 BC, Hannibal hid his brother Mago with two thousand men in the overgrown bed of a stream. They came out behind the Roman army when the fight had begun. So writes Polybius (book 3, chapter 71 and after)."},mounted:{name:"Riding guards",short:"Mounted",cost:155,men:6,form:[3,1.95,2.7],hp:185,arm:"medium",dmg:27,kind:"cut",every:1.15,reach:1.5,speed:6.2,block:[.3,.4],cour:84,mass:2.2,r:.95,horse:1,act:"slash",dis:"landed",line:"They ride to the place where they are needed, get off their horses and fight on foot. After that they walk.",place:"On a wing, with the order to go around, or in reserve. Strong foot soldiers who are there in seconds.",good:["archer","spear","sword"],bad:["knight","axe","crossbow"],hist:"At Cannae, in 216 BC, Hannibal's riders by the river did not turn and charge again as riders do. They got off their horses and fought on foot, man against man. So writes Polybius (book 3, chapter 115)."},ballista:{name:"Great crossbow",short:"Great bolt",cost:180,men:1,form:[1,1,1],hp:360,arm:"wood",dmg:4,kind:"cut",every:2,reach:1,speed:.9,block:[0,0],cour:999,mass:8,r:1.6,act:"siege",soft:1,siege:1,pierce:1,range:40,shot:205,sk:"dart",pv:62,arc:.012,acc:.22,load:5.4,ammo:12,line:"Its bolt goes through one man, and through the man behind him, and through the next one.",place:"Where no friend stands in front of it. Best against deep ranks, or from the side along a whole line.",good:["pike","elephant","knight"],bad:["scout","sling","catapult"],goodT:"Men who stand one behind the other",hist:"When Rome was under siege, in 537, a bolt from an engine on a tower hit a man in armour and nailed him to a tree. So writes Procopius (Wars, book 5, chapter 23)."},supply:{name:"Pack horses",short:"Arrows",cost:90,men:2,slots:[[-1.6,0],[1.6,0]],hp:240,arm:"light",dmg:0,kind:"cut",every:9,many:"horses",reach:.2,speed:2.8,block:[0,0],cour:70,mass:4,r:1,foot:0,act:"lance",soft:1,supply:11,order:"lead",line:"Two horses with baskets full of arrows and bolts. Whoever shoots near them never runs out, and loads faster.",place:"In the middle of your shooters, behind men who hold.",good:[],bad:["scout","lancer","catapult"],goodT:"Long battles with many shooters",hist:"At Carrhae, in 53 BC, the Romans waited for the Parthian riders to run out of arrows. Then they saw the pack animals that carried new ones. So writes Plutarch in his Life of Crassus (chapter 25)."},leon:{name:"Layth",title:"The Voice",cmd:1,cost:0,men:5,slots:[[0,0],[-1.9,1],[1.9,1],[-1.5,-1.5],[1.5,-1.5]],hp:900,arm:"heavy",dmg:42,kind:"cut",every:.95,reach:1.7,speed:2.9,block:[.35,.5],cour:999,mass:2.6,r:.75,foot:1,act:"over",mate:"guard",aura:15,size:1.3,skill:"rally",line:"Keeps the whole army brave.",passive:"Every squad has +8 courage. His presence reaches further."},ren:{name:"Thabit",title:"The Wall",cmd:1,cost:0,men:5,slots:[[0,0],[-1.9,1],[1.9,1],[-1.5,-1.5],[1.5,-1.5]],hp:1050,arm:"heavy",dmg:34,kind:"crush",every:1.1,reach:1.6,speed:2.5,block:[.55,.75],cour:999,mass:3.4,r:.8,foot:1,act:"slash",mate:"guard",aura:11,size:1.35,skill:"wall",line:"For armies that stand and let the enemy come.",passive:"Spearmen, swordsmen and shield-bearers have +10 courage."},kaze:{name:"Faris",title:"The Storm",cmd:1,cost:0,men:3,slots:[[0,.6],[-2.1,-1],[2.1,-1]],hp:850,arm:"heavy",dmg:36,kind:"pierce",every:1,reach:2,speed:6.4,block:[.3,.4],cour:999,mass:4,r:1.05,horse:1,act:"lance",mate:"rider",aura:11,size:1.15,charge:130,skill:"gallop",line:"For armies that win on the wings.",passive:"All your riders are 15% faster and charge 20% harder."},haru:{name:"Saqr",title:"The Hawk",cmd:1,cost:0,men:5,slots:[[0,-.6],[-1.9,1],[1.9,1],[-.7,1.9],[.7,1.9]],hp:600,arm:"medium",dmg:18,kind:"cut",every:1.1,reach:1.4,speed:2.8,block:[.15,.3],cour:999,mass:2,r:.7,foot:1,act:"bow",mate:"guard",aura:11,size:1.25,range:33,shot:60,sk:"arrow",pv:30,arc:.2,acc:.3,load:1.5,ammo:60,skill:"rain",line:"For armies that win before the lines meet.",passive:"Archers and crossbowmen shoot 4 steps further."},guard:{name:"Guard",hidden:1,hp:135,arm:"medium",dmg:18,kind:"cut",every:1.1,reach:1.35,speed:2.9,block:[.4,.5],mass:1.3,r:.6,foot:1,act:"slash"},caravan:{name:"Caravan",short:"Caravan",hidden:1,cargo:1,soft:1,cost:0,men:4,slots:[[0,4.2],[0,1.4],[0,-1.4],[0,-4.2]],hp:520,arm:"none",dmg:0,kind:"cut",every:9,reach:.2,speed:1.15,block:[0,0],cour:999,mass:5,r:1,foot:0,act:"lance",line:"Four loaded camels on a long road. They cannot fight.",place:"",good:[],bad:[]},landed:{name:"Riding guards",short:"Mounted",hidden:1,men:6,form:[3,1.8,1.6],hp:185,arm:"medium",dmg:27,kind:"cut",every:1.15,reach:1.5,speed:2.7,block:[.3,.4],cour:84,mass:1.5,r:.62,foot:1,act:"slash",vs:{spear:1.3},good:["archer","spear","sword"],bad:["knight","axe","crossbow"]},rider:{name:"Rider",hidden:1,hp:150,arm:"medium",dmg:22,kind:"cut",every:1.1,reach:1.5,speed:6.6,block:[.2,.25],mass:2.4,r:.95,horse:1,act:"slash",charge:40},dragon:{name:"The dragon",short:"Dragon",hidden:1,drg:1,cost:0,men:1,form:[1,1,1],hp:1,arm:"beast",dmg:0,kind:"crush",every:9,reach:0,speed:20,cour:999,r:2,id:"dragon",size:1,beast:1,line:"Nothing can touch him. He burns the ground, and everybody runs.",place:"Anywhere. He does what he wants.",good:[],bad:[],goodT:"Everybody",badT:"Nobody"},solo:{name:"The one-man army",short:"Solo",hidden:1,drg:1,solo:1,cost:0,men:1,form:[1,1,1],hp:1,arm:"heavy",dmg:0,kind:"cut",every:9,reach:0,speed:99,cour:999,r:1,id:"solo",size:1.3,foot:1,line:"One man, two swords. You see a flash, and a whole squad falls.",place:"Anywhere. He does what he wants.",good:[],bad:[],goodT:"Everybody",badT:"Nobody"}};for(const x in Pt)Pt[x].id=x,Pt[x].size=Pt[x].size||1;const is=(x,t)=>Math.round(Pt[x].cost*(1+dt.more*Math.max(0,t-dt.same+1))/5)*5,Bs=x=>{const t={};let e=0;for(const s of x)!Pt[s.t].cmd&&!Pt[s.t].hidden&&(e+=is(s.t,t[s.t]=t[s.t]===void 0?0:t[s.t]+1));return e},ns=["levy","sword","javelin","spear","pike","shield","axe","knight","archer","crossbow","gunner","fire","catapult","rocket","wagon","scout","camel","lancer","harcher","elephant","banner","surgeon","sling","hook","mantlet","staker","water"],Js=["ambush","mounted","ballista","supply"],De=["leon","ren","kaze","haru"],ce={rally:{name:"Rally",cd:28,shout:"Stand with me!",desc:"Squads that are running turn back, and everyone gets 30 courage."},wall:{name:"Shield wall",cd:26,shout:"Nobody passes!",desc:"For 7 seconds your foot soldiers take less than half damage and cannot be pushed back."},gallop:{name:"Full gallop",cd:26,shout:"Ride them down!",desc:"All riders, reserves included, charge at once: faster and 50% harder for 6 seconds."},rain:{name:"Arrow rain",cd:24,shout:"Darken the sky!",desc:"You choose a spot. Three seconds of arrows fall on it. Shields still help against it.",aim:1}},Cs={advance:{name:"Advance",tip:"March and fight the squad in front. Shooters stop as soon as they are in range."},hold:{name:"Hold",tip:"Stand still and let them come: 20% less damage. If the squad beside them is losing, they go and help."},flank:{name:"Go around",tip:"Swing wide around the outside edge and attack from behind."},reserve:{name:"Reserve",tip:"Wait for your signal. During the battle, tap the squad to send it in."},flankl:{name:"Around left",tip:"Swing wide around the left edge and attack from behind."},flankr:{name:"Around right",tip:"Swing wide around the right edge and attack from behind."},bait:{name:"Give way",tip:"Stand and hold. A moment after the fight begins they step back, and the enemy walks in between your other squads. A bait."},lead:{name:"Stay close",tip:"Walk just behind your front line and fight only who comes near."}};Pt.leon.order=Pt.ren.order=Pt.kaze.order=Pt.haru.order=Pt.banner.order=Pt.surgeon.order=Pt.water.order=Pt.supply.order="lead",Pt.wagon.order=Pt.staker.order=Pt.ambush.order="hold";const xs=x=>!!(Pt[x].form&&Pt[x].foot&&!Pt[x].soft&&!Pt[x].siege&&!Pt[x].cmd&&Pt[x].men>5&&!Pt[x].hide),Ct=(x,t)=>{const e=x.form;if(!t||!e)return e;const s=x.men;return t==="w"?[s>6?Math.ceil(s/2):4,e[1]*.84,e[2]]:[s>9?3:2,e[1],e[2]*(s>8?.84:1)]},Pe={"":{name:"Square"},w:{name:"Wide",tip:"A wide line: more of them strike at once. But it breaks sooner, most of all from the side."},d:{name:"Deep",tip:"Deep ranks: they hold longer and push. But fewer strike at once, they turn slowly, and a big stone hits more of them."}},He="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",rs=(x,t)=>He[Math.max(0,x.indexOf(t.o))+20*Math.max(0,["","w","d"].indexOf(t.f||""))],Ze=(x,t)=>{const e=He.indexOf(t),s=["","w","d"][e/20|0];return s?{o:x[e%20],f:s}:{o:x[e%20]}},Ne=x=>Pt[x].fort?["hold"]:Pt[x].cmd||Pt[x].order==="lead"?["lead","advance","hold"]:Pt[x].siege?["advance","hold"]:["advance","hold","flank","reserve","flankl","flankr","tflank","tflankl","tflankr","madvance","mflank","mflankl","mflankr"].concat(xs(x)?["bait"]:[]),Wt=x=>x,me=x=>()=>{x|=0,x=x+1831565813|0;let t=Math.imul(x^x>>>15,1|x);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},jt=x=>{const t=x*x;return x+x*t*(-.16666666666666632+t*(.00833333333332249+t*(-.0001984126982985795+t*(27557313707070068e-22+t*(-25050760253406863e-24+t*158969099521155e-24)))))},Ee=x=>{const t=x*x;return 1-t*.5+t*t*(.0416666666666666+t*(-.001388888888887411+t*(2480158728947673e-20+t*(-27557314351390663e-23+t*(2087572321298175e-24+t*-11359647557788195e-27)))))},Vt=x=>{const t=Math.floor(x*.6366197723675814+.5),e=x-t*1.5707963267341256-t*6077100506506192e-26,s=t&3;return s===0?jt(e):s===1?Ee(e):s===2?-jt(e):-Ee(e)},Qt=x=>{const t=Math.floor(x*.6366197723675814+.5),e=x-t*1.5707963267341256-t*6077100506506192e-26,s=t&3;return s===0?Ee(e):s===1?-jt(e):s===2?-Ee(e):jt(e)},Re=x=>{const t=x*x;return x-x*t*(.3333333333333293+t*(-.19999999999876483+t*(.14285714272503466+t*(-.11111110405462356+t*(.09090887133436507+t*(-.0769187620504483+t*(.06661073137387531+t*(-.058335701337905735+t*(.049768779946159324+t*(-.036531572744216916+t*.016285820115365782))))))))))},fe=(x,t)=>{const e=Math.abs(x),s=Math.abs(t),a=e>s?e:s;if(a===0)return 0;const h=(e>s?s:e)/a;let o=h>.41421356?.7853981633974483+Re((h-1)/(h+1)):Re(h);return e>s&&(o=1.5707963267948966-o),t<0&&(o=3.141592653589793-o),x<0?-o:o},ct=(x,t)=>Math.sqrt(x*x+t*t),ot=(x,t,e)=>x<t?t:x>e?e:x,ee=x=>{for(;x>Math.PI;)x-=6.283185307;for(;x<-Math.PI;)x+=6.283185307;return x},Je=(x,t,e)=>x?[-(t-3)*dt.cw,-(dt.gap+dt.cd*(e+.5))]:[(t-3)*dt.cw,dt.gap+dt.cd*(e+.5)],_t=(x,t,e)=>{let s=0;for(const a of x.hill||[]){const h=ct(t-a.x,e-a.z)/a.r;if(h<1){const o=1-h*h;s+=a.h*o*o*(3-2*o)}}if(x.bridge){for(const a of x.bridge)if(Math.abs(t-a.x)<(a.w||2.7)+.4){const h=Math.ceil(x.river[0].rz+.4)-Math.abs(e-x.river[0].z);s+=ot(.38+h*.3,0,.38)}}return s},hs=(x,t,e)=>!!x.river&&!x.bridge&&Oe(x.river,t,e)&&!Oe(x.ford,t,e),Oe=(x,t,e)=>{for(const s of x||[]){const a=(t-s.x)/s.r,h=(e-s.z)/(s.rz||s.r);if(a*a+h*h<1)return!0}return!1},Ve=x=>{if(x==="reserve")return{w:"t",o:"advance",way:""};const t=/^([tm]?)(advance|hold|flank|lead|guard|bait)([lr]?)$/.exec(x||"");return t?{w:t[1],o:t[2],way:t[3]}:{w:"",o:"advance",way:""}},xe=4,Ae=18,We=28,as=["x","z","h","yaw","pitch","roll","ph","wa","fold","legs","neck"];class Be{constructor({armies:t,land:e={},seed:s=1,auto:a=[!1,!0],feint:h,mod:o={},brain:r,wit:n}){if(this.wit=n||0,this.R=me(s),this.t=0,this.tick=0,this.sq=[],this.men=[],this.pr=[],this.ev=[],this.rains=[],this.q=[],this.fires=[],this.salvos=[],this.stakes=[],this.drgs=[],this.flames=[],this.cuts=[],this.land=e,this.over=null,this.blood=0,this.mod=o,this.hw=e.pass||dt.hw,this.wind=o.wind?o.wind[0][1]:0,this.gust=0,this.later=(o.later||[]).map(i=>Object.assign({},i,{cost:i.squads.reduce((d,f)=>d+(Pt[f.t].cost||180),0)})).sort((i,d)=>i.t-d.t),this.gs=new Int32Array(Ae*We+2),this.gm=[],this.gc=new Int32Array(0),this.side=[0,1].map(i=>({cmd:null,skill:null,cd:9,uses:0,auto:a[i],cost:0})),(e.wall||e.bridge)&&this.raise(),r)for(const i of[0,1])this.side[i].brain=r[i]||0;t.forEach((i,d)=>{for(const f of i.squads)this.add(d,f)}),t.some(i=>i.squads.some(d=>d.n||d.v))&&this.muster(t);for(const i of this.sq){const d=i.cour;this.passives(i),i.cour0=i.cour=d,i.u.stakes&&this.stakes.push({x:i.x0,z:-i.fwd*(dt.gap-1.4),side:i.side})}if(h!==void 0&&(this.side[h].feint=1),o.road){const i=o.road;this.add(0,{t:"caravan",c:3,r:3},[i.from[0],i.from[1],fe(i.to[0]-i.from[0],i.to[1]-i.from[1])]),this.cart=this.sq[this.sq.length-1],this.cart.cour0=this.cart.cour}this.start=[this.power(0),this.power(1)]}add(t,{t:e,c:s,r:a,o:h,i:o,w:r,f:n,own:i,slot:d,heart:f,hid:p,real:A,army:E,troop:g,at:w,pw:M,lv:_,lk:C},T){w&&(T=T||w);const G=Pt[e],[L,Y]=T||Je(t,s,a),Z=T?T[2]:t?0:Math.PI;if(G.drg){this.egg(t,s,a,G);return}const D={id:this.sq.length,nr:this.sq.filter($=>$.side===t).length,side:t,t:e,u:G,c:s,r:a,o:h||G.order||"advance",o0:h||G.order||"advance",state:"ok",ax:L,az:Y,x0:L,z0:Y,yaw:Z,fwd:t?1:-1,cx:L,cz:Y,vx:0,vz:0,men:[],n:G.men,n0:G.men,eng:0,cour:G.cour,tgt:null,goal:null,wp:null,shoot:!1,ammo:G.ammo||0,near:null,nd:99,inAura:!1,wall:0,gal:0,range:G.range||0,w:r||0,spd:1,routT:0,rallied:0,fall:!1,mess:0,thr:!1,mad:0,fear:0,jump:0,back:0,blockT:0,flankT:0,buffC:0,st:{dealt:0,kills:0,lost:0,took:{},from:{},rear:0,side:0,charge:0,braced:0,horseKills:0,stone:0,stopped:0,first:0,routAt:0,blind:0,flanks:0,healed:0,saved:0,burnt:0,own:0,pinned:0,over:0,spoiled:0,rkt:0,shy:0}},J=G.men,xt=G.slots;for(let $=0;$<J;$++){let Lt,Et;if(xt)[Lt,Et]=xt[$];else{const[U,st,Q]=Ct(G,n),ht=Math.ceil(J/U),mt=$/U|0,At=Math.min(U,J-mt*U);Lt=($%U-(At-1)/2)*st,Et=((ht-1)/2-mt)*Q}const Xt=$&&G.mate?Pt[G.mate]:G,Ht=Vt(Z),se=Qt(Z);Lt+=(this.R()-.5)*.16,Et+=(this.R()-.5)*.16;const Zt={id:this.men.length,s:D,u:Xt,side:t,a:Lt,b:Et,x:L+se*Lt+Ht*Et,z:Y-Ht*Lt+se*Et,vx:0,vz:0,yaw:Z,hp:Xt.hp,hp0:Xt.hp,cd:this.R()*1.2+.2,atk:0,sk:null,foe:null,stun:0,kx:0,kz:0,run:0,plough:0,hit:null,dead:!1,out:!1,fled:!1,pin:0,burn:-1,hl:0,hc:0,nx:.5,nz:.5,px:.5,pz:.5,pyaw:.5,fx:0,fz:0,hx:.5,hz:.5,hy:.5,wa:.5,aim:.5,pan:.5,ch:0,dt:0,still:1,mel:0,mv:0,ph:this.R()*6,fl:0,guardT:0,seed:Math.abs(Vt(((o===void 0?s*7+a*31+t*97:o)+1)*12.9898+$*78.233)*43758.5453)%1};Zt.px=L,Zt.pz=Y,Zt.pyaw=Z,Zt.wa=Zt.aim=Zt.pan=0,Zt.hl=1+Zt.seed*2,D.men.push(Zt),this.men.push(Zt)}if(G.fort){this.forts=this.forts||[];for(const $ of D.men)$.hx=$.x,$.hz=$.z,$.hy=$.yaw,this.forts.push($)}if(D.own=i,D.slot=d===void 0?t*2:d,D.real=A||0,M&&M!==1){D.u=Object.assign({},G,{hp:Math.round(G.hp*M),dmg:G.dmg*(.4+.6*M)});for(const $ of D.men)$.u===G&&($.u=D.u,$.hp=$.hp0=D.u.hp)}if(C&&(D.lk=C),_>1){const $=D.u,Lt=_-1;D.lv=_,D.u=Object.assign({},$,{hp:Math.round($.hp*(1+.07*Lt)),dmg:$.dmg*(1+.06*Lt)},$.shot?{shot:$.shot*(1+.06*Lt)}:{});for(const Et of D.men)Et.u===$&&(Et.u=D.u,Et.hp=Et.hp0=D.u.hp)}D.army=E,D.troop=g,f&&(D.cour=Math.round(G.cour*f/100));{const $=Ve(D.o);D.way=$.way,D.next=$.o,D.meet=$.w==="m",D.o=$.w?"reserve":$.o,D.flee=0,D.via=null,D.viaT=0}D.f=n&&xs(e)?n:"",D.pull=0,D.pullAt=0,D.mark=null,D.hid=G.hide||p?1:0,D.o==="bait"&&(D.o=D.next="hold",D.bait=1),D.lead=D.men[0],D.spd=1+(this.R()-.5)*.04,D.off=this.R()*8|0,this.sq.push(D),this.side[t].cost+=G.cost,this.mod.rain&&G.range&&(G.sk==="arrow"||G.sk==="bolt")&&(D.range*=dt.rain[0]),G.cmd&&(this.side[t].cmd=D,this.side[t].skill=G.skill)}muster(t){const e=new Set,s=(a,h)=>Object.assign({},a,{dmg:a.dmg*(1+.07*h),shot:a.shot&&a.shot*(1+.07*h),hp:Math.round(a.hp*(1+.05*h))});for(const a of[0,1]){const h=this.sq.filter(o=>o.side===a);t[a].squads.filter(o=>!Pt[o.t].drg).forEach((o,r)=>{const n=h[r],i=ot(o.n||n.n0,1,n.n0),d=ot(o.v||0,0,3);if(i<n.n0){for(const f of n.men.splice(i))e.add(f);n.u=Object.assign({},n.u,{cost:n.u.cost*i/n.n0}),n.n=n.n0=i,n.u.slots||this.close(n)}if(d){n.vet=d,n.cour+=5*d,n.u=s(n.u,d);for(const f of n.men)f.u=f.u.id===n.t?n.u:s(f.u,d),f.hp=f.hp0=f.u.hp}else if(e.size)for(const f of n.men)f.u.id===n.t&&(f.u=n.u)})}e.size&&(this.men=this.men.filter(a=>!e.has(a)),this.forts&&(this.forts=this.forts.filter(a=>!e.has(a))),this.men.forEach((a,h)=>{a.id=h}))}close(t){let e=0,s=0;for(const o of t.men)e+=o.a,s+=o.b;e/=t.men.length||1,s/=t.men.length||1;const a=Vt(t.yaw),h=Qt(t.yaw);for(const o of t.men)o.a-=e,o.b-=s,o.x-=h*e+a*s,o.z-=-a*e+h*s}passives(t){const e=this.side[t.side].cmd;t.cour0=t.cour,e&&(e.t==="leon"&&(t.cour+=8),e.t==="ren"&&(t.t==="spear"||t.t==="sword"||t.t==="shield")&&(t.cour+=10),e.t==="kaze"&&t.u.horse&&(t.spd*=1.15,t.chg=1.2),e.t==="haru"&&(t.t==="archer"||t.t==="crossbow")&&(t.range+=4),t.cour0=t.cour)}power(t){let e=0;for(const s of this.later)s.side===t&&(e+=s.cost);for(const s of this.sq)if(s.side===t&&s.n>0&&s.state!=="rout"&&!s.u.cargo){let a=0,h=0;for(const o of s.men)h+=o.hp0,!o.dead&&!o.out&&(a+=o.hp);e+=(s.u.cost||180)*a/h}return e}emit(t,e){this.ev.length<400&&this.ev.push(Object.assign({k:t},e))}h(t,e){return _t(this.land,t,e)}step(t=1/30){if(this.t+=t,this.tick++,this.later.length&&this.later[0].t<=this.t&&this.enter(this.later.shift()),this.mod.wind){const o=this.mod.wind;o[this.gust+1]&&o[this.gust+1][0]<=this.t&&(this.wind=o[++this.gust][1],this.emit("wind",{w:this.wind}))}this.sort();for(const o of this.sq)o.n&&this.census(o,t);const e=this.tick&1?this.sq:this.rq||(this.rq=this.sq.slice().reverse());for(const o of e)o.n&&((this.tick+o.off)%8===0||this.tick===1)&&(this.think(o),this.land.river&&o.goal&&!this.land.bridge&&this.wade(o),this.walls&&this.through(o));for(const o of e)o.n&&this.march(o,t);const s=this.men;for(const o of s)o.out||this.man(o,t);for(const o of s)!o.dead&&!o.out&&(o.x=o.nx,o.z=o.nz);const a=this.q,h=a.length;this.q=[];for(let o=0;o<h;o+=3){const r=this.tick&1?o:h-3-o;a[r+2]?this.impact(a[r],a[r+1]):this.strike(a[r],a[r+1])}if(this.apart(),this.walls&&this.fence(t),this.land.fire&&this.warm(),this.forts)for(const o of this.forts)o.out||(o.x=o.hx,o.z=o.hz);if(this.fly(t),this.fires.length&&this.burn(t),this.salvos.length&&this.barrage(),this.tick%15===7)for(const o of[0,1])this.side[o].brain&&!this.over&&this.general(o);if(this.skills(t),this.drgs.length){for(const o of this.drgs)o.solo?this.solo(o,t):this.wyrm(o,t);this.flames.length&&this.burning(t),this.cuts.length&&this.falling(t)}this.tick%10===0&&this.check()}enter(t){const e=this.sq.length,s=t.side?1:-1,a=this.hw-3,h=Math.max(...t.squads.map(n=>n.r));let o=0,r=0;for(const n of t.squads){const i=t.at==="far"?-s:s,d=t.at==="left"||t.at==="right"?[(t.at==="left"?-1:1)*(a-(h-n.r)*4.5),(t.z||0)+(n.c-3)*dt.cw,t.at==="left"?Math.PI/2:-Math.PI/2]:[(n.c-3)*dt.cw*-s,-i*(43-(h-n.r)*4.5),i>0?0:Math.PI];if(this.add(t.side,n,d),o+=d[0],r+=d[1],n.n){const f=this.sq[this.sq.length-1];if(n.n<f.n0){const p=new Set(f.men.splice(n.n));this.men=this.men.filter(A=>!p.has(A)),this.men.forEach((A,E)=>{A.id=E}),f.u=Object.assign({},f.u,{cost:f.u.cost*n.n/f.n0});for(const A of f.men)A.u.id===f.t&&(A.u=f.u);f.n=f.n0=n.n,f.u.slots||this.close(f)}}}for(let n=e;n<this.sq.length;n++){const i=this.sq[n];this.passives(i),i.came=1}this.rq=null;for(const n of this.sq)n.side===t.side&&n.n&&n.state!=="rout"&&(n.cour=Math.min(n.cour0,n.cour+12));if(t.at==="left"||t.at==="right"||t.at==="far")for(const n of this.sq)n.side!==t.side&&n.n&&n.state==="ok"&&(n.mess=Math.max(n.mess,2.4),this.scare(n,t.at==="far"?13:8));this.emit("arrive",{side:t.side,own:t.own,at:t.at,x:o/t.squads.length,z:r/t.squads.length,n:this.sq.length-e})}sort(){const t=this.men,e=t.length,s=this.gs,a=this.gm;this.gc.length<e&&(this.gc=new Int32Array(e));const h=this.gc;s.fill(0);let o=0;for(let r=0;r<e;r++){const n=t[r];if(n.dead||n.out){h[r]=-1;continue}const i=this.gi(n.x,n.z);h[r]=i,s[i+2]++,o++}for(let r=2;r<s.length;r++)s[r]+=s[r-1];a.length=o;for(let r=0;r<e;r++)h[r]>=0&&(a[s[h[r]+1]++]=t[r])}gi(t,e){return ot((t+36)/xe|0,0,Ae-1)+Ae*ot((e+56)/xe|0,0,We-1)}around(t,e,s,a){const h=ot((t-s+36)/xe|0,0,Ae-1),o=ot((t+s+36)/xe|0,0,Ae-1),r=ot((e-s+56)/xe|0,0,We-1),n=ot((e+s+56)/xe|0,0,We-1),i=this.gs,d=this.gm,f=s*s;for(let p=r;p<=n;p++)for(let A=i[h+p*Ae],E=i[o+1+p*Ae];A<E;A++){const g=d[A],w=g.x-t,M=g.z-e;w*w+M*M<f&&!g.dead&&a(g,w,M)}}census(t,e){let s=0,a=0,h=0,o=0;for(const r of t.men)!r.dead&&!r.out&&(s++,a+=r.x,h+=r.z,r.mel>0&&o++);if(t.n=s,!s){t.state!=="rout"&&(t.state="dead");return}a/=s,h/=s,t.vx+=((a-t.cx)/e-t.vx)*.1,t.vz+=((h-t.cz)/e-t.vz)*.1,t.cx=a,t.cz=h,t.eng=o/s,t.wall>0&&(t.wall-=e),t.gal>0&&(t.gal-=e),t.mess>0&&(t.mess-=e),t.flee>0&&(t.flee-=e,t.flee<=0&&this.turned(t)),t.pull>0&&(t.pull-=e,(t.pull<=0||ct(t.pto[0]-a,t.pto[1]-h)<.8)&&this.stood(t)),t.buffC-=e,t.jump>0&&(t.jump-=e),t.u.heal&&t.state!=="rout"&&this.mend(t,e)}foes(t){return this.sq.filter(e=>e.side!==t.side&&e.n>0&&e.state!=="rout"&&!e.hid)}pals(t){return this.sq.filter(e=>e.side===t.side&&e!==t&&e.n>0&&e.state!=="rout")}between(t,e,s,a,h){const o=e.cx-t.cx,r=e.cz-t.cz,n=ct(o,r)||1;for(const i of s){if(i===e||i===t||i.n<3&&!i.u.beast)continue;const d=i.cx-t.cx,f=i.cz-t.cz,p=(d*o+f*r)/n;if(!(p<2.5||p>n-(h||2))&&Math.abs(d*r-f*o)/n<a)return i}return null}pick(t,e){if(t.mark)return t.mark;let s=null,a=1e9;for(const h of e){const o=h.cx-t.cx,r=h.cz-t.cz,n=ct(o,r);let i=n+Math.abs(o)*.4;h===t.tgt&&(i-=3.5),t.aid&&t.aid.e===h&&t.aid.t>this.t&&(i-=18),n>5&&this.between(t,h,e,3.4)?i+=12:(t.u.hunt||t.flanked)&&(h.u.soft||h.u.cmd&&t.flanked)&&(i*=.55),t.u.horse&&h.u.beast&&(i+=14),this.walls&&this.parted(t.cx,t.cz,h.cx,h.cz)&&(i+=9),h.u.stink&&t.u.horse&&!t.u.camel&&(i+=9),h.u.fort&&!t.u.breaks&&(i+=t.u.horse?12:4),h.u.roll&&!t.u.breaks&&(i+=6),this.stakes.length&&t.u.horse&&this.fenced(t,h)&&(i+=11),h.u.cargo&&(i=t.u.horse||t.flanked?i*.5-8:i*.8),t.held&&this.cart&&!t.side&&ct(h.cx-this.cart.cx,h.cz-this.cart.cz)<12&&(i=i*.4-6);let f=0;for(const p of this.sq)p!==t&&p.side===t.side&&p.tgt===h&&p.n&&!p.u.range&&f++;i+=f*3.2,this.side[t.side].brain&&(i+=this.fancy(t,h,f)),i<a&&(a=i,s=h)}return s}release(t,e){t.o==="reserve"&&(t.o=e||t.next||"advance",t.out=!this.side[t.side].auto,this.emit("go",{s:t}))}think(t){if(t.state==="rout"){this.thinkRout(t);return}if(t.u.cargo){t.tgt=null,t.shoot=!1,t.goal={x:this.mod.road.to[0],z:this.mod.road.to[1]},t.stuck=null;return}const e=this.foes(t),s=this.pals(t);let a=t.u;t.mark&&(!t.mark.n||t.mark.state!=="ok")&&(t.mark=null);let h=null,o=1e9;for(const n of e){const i=ct(n.cx-t.cx,n.cz-t.cz)+(this.walls&&this.parted(t.cx,t.cz,n.cx,n.cz)?12:0);i<o&&(o=i,h=n)}t.near=h,t.nd=o,t.stuck=this.queue(t,s),t.inAura=!1;for(const n of this.sq)if(n.side===t.side&&n.n&&n.u.aura&&n.state!=="rout"&&!n.lead.dead&&ct(n.cx-t.cx,n.cz-t.cz)<n.u.aura){t.inAura=!0;break}t.eng<.05&&(o>9||t.rest>this.t)&&t.cour<t.cour0&&(t.cour=Math.min(t.cour0*(.35+.65*t.n/t.n0),t.cour+(t.inAura?1:.4))),t.wet=!1;for(const n of this.sq)if(n.u.water&&n.side===t.side&&n.n&&n.state!=="rout"&&ct(n.cx-t.cx,n.cz-t.cz)<n.u.water){t.wet=n!==t;break}if(t.wet&&t.cour<t.cour0&&(t.cour=Math.min(t.cour0,t.cour+2.2)),t.wet)for(const n of t.men)!n.dead&&!n.out&&n.hp<n.hp0&&(n.hp=Math.min(n.hp0,n.hp+dt.drink));if(this.t>80&&t.eng>.1&&!t.wet&&this.scare(t,.28),a.foot&&a.arm==="heavy"&&!a.cmd&&(t.work=t.wet?Math.max(0,(t.work||0)-.6):t.eng>.15?(t.work||0)+.27:Math.max(0,(t.work||0)-.2),t.slow=dt.iron[2]*ot((t.work-dt.iron[0])/dt.iron[1],0,1),t.slow>dt.iron[2]*.6&&!t.told?(t.told=1,this.emit("weary",{s:t})):t.slow||(t.told=0)),t.fear=0,a.horse)for(const n of this.sq)n.u.beast&&n.n&&n.side!==t.side&&ct(n.cx-t.cx,n.cz-t.cz)<9&&(t.fear=1,this.scare(t,1.6));if(a.horse&&!a.camel){for(const n of this.sq)if(n.u.stink&&n.n&&n.side!==t.side&&ct(n.cx-t.cx,n.cz-t.cz)<n.u.stink){t.fear=1,n.st.spoiled++;for(const i of t.men)i.run=0;this.scare(t,.9),n.st.spoiled===4&&this.emit("stink",{s:t})}}if(t.jump>0&&(t.fear=1),!h){t.goal=null,t.shoot=!1;return}if(t.w){if(t.eng>.1&&(t.w=Math.min(t.w,this.t+dt.wake)),t.w>this.t){t.goal=null,t.shoot=!1,t.tgt=null;return}t.w=0,this.emit("up",{s:t})}if(t.blockT>0&&t.blockT--,t.flee>0){t.goal={x:t.ax,z:t.fleeZ},t.fall=!0,t.shoot=!1,t.tgt=null,t.stuck=null;return}if(t.pull>0){t.goal={x:t.pto[0],z:t.pto[1]},t.fall=!0,t.shoot=!1,t.stuck=null;return}if(t.bait){if(t.bait=t.eng>.22?t.bait+1:Math.max(1,t.bait-1),t.o!=="hold")t.bait=0;else if(t.bait>7&&this.canPull(t)){t.bait=0,this.pull(t,{bait:1});return}}if(t.hid&&this.lurk(t,e)){t.goal=null,t.shoot=!1,t.tgt=null;return}t.leap>this.t&&(t.eng>.1||o<4.5)&&this.fright(t,e),a.dis&&(t.o==="flank"?t.eng>.3:o<9.5)&&(this.getoff(t),a=t.u),a.supply&&this.supply(t);let r=t.o;if(r==="reserve")if(o<8)this.release(t,"advance"),r=t.o;else if(this.t>80||!s.some(n=>n.o!=="reserve")||t.meet&&s.some(n=>n.eng>.25&&!n.u.soft))this.release(t),r=t.o;else{t.goal=null,t.shoot=a.range?this.aim(t,e,s):!1;return}if(r==="guard"&&(o<9||s.some(n=>n.eng>.25&&ct(n.cx-t.cx,n.cz-t.cz)<9.5)?r=t.o="advance":r="hold"),a.fort){t.goal=null,t.shoot=t.ammo>0&&this.aim(t,e,s);return}if(t.post&&t.eng<.2){if(t.post.t>this.t){t.goal=t.post,t.fall=!!t.post.back,t.shoot=!1,t.stuck=null;return}t.post.back&&(t.fall=!1),t.post=null}if(this.walls&&!t.out&&(r==="hold"||r==="guard"||r==="advance")&&t.eng<.15&&!a.soft&&!a.cmd&&!a.siege&&!a.roll&&!a.range&&t.t!=="banner"){const n=this.watch(t);if(n){t.shoot=!1,t.tgt=h,t.goal=o<7.5?{x:h.cx,z:h.cz}:n.x===void 0?null:n,t.goal&&ct(t.goal.x-t.cx,t.goal.z-t.cz)<.8&&(t.goal=null);return}}if(a.salvo){t.shoot=t.ammo>0&&this.aimCrowd(t,e),t.goal=!t.shoot&&r!=="hold"&&t.ammo>0&&o>t.range-6?{x:t.cx,z:h.cz}:null;return}if(a.roll){t.shoot=!1,t.tgt=null,t.goal=r==="hold"||o<5?null:{x:t.cx,z:h.cz};return}if(a.siege){t.goal=null,t.shoot=a.pierce?this.aimLine(t,e,s):this.aimStone(t,e,s),!t.shoot&&r!=="hold"&&o>t.range-4&&(t.goal={x:t.cx,z:h.cz});return}if(r==="flank"){if(!t.wp){const i=t.way?(t.way==="r"?1:-1)*(t.side?-1:1):t.cx>1?1:t.cx<-1||e.reduce((f,p)=>f+Math.sign(p.cx),0)>0?-1:1,d=i*(this.hw-3.5);t.wp=[{x:d,z:t.z0+t.fwd*5},{x:d,z:t.fwd*(dt.gap+6)},{x:i*Math.min(20,this.hw-3.5),z:t.fwd*(dt.gap+15)}]}const n=t.wp[0];if(t.eng>.4?(t.flankT++,t.flankT>5&&(t.o="advance",t.wp=null)):t.flankT=0,t.wp)if(ct(n.x-t.cx,n.z-t.cz)<4.5&&t.wp.shift(),!t.wp.length)t.o="advance",t.flanked=!0,t.wp=null,this.emit("around",{s:t});else{t.goal=t.wp[0],t.tgt=null,t.shoot=a.range&&a.kite?this.aim(t,e,s):!1;return}r=t.o}if(t.thr=a.soft&&!a.siege&&!a.direct&&o<22&&!h.u.range&&!this.between(t,h,s.filter(n=>!n.u.soft),4.2,.5),t.thr&&o<13&&this.scare(t,1.3),a.kite&&t.ammo>0)return this.kite(t,e,s);if(a.range&&t.ammo>0){t.shoot=this.aim(t,e,s);const n=e.find(i=>!i.u.range&&ct(i.cx-t.cx,i.cz-t.cz)<8.5);if(t.fall=!1,n&&a.direct&&r!=="hold"){let i=null,d=13;for(const f of s)if(!f.u.soft&&!f.u.cmd&&f.n>2){const p=ct(f.cx-t.cx,f.cz-t.cz);p<d&&ct(f.cx-n.cx,f.cz-n.cz)<16&&(d=p,i=f)}if(i&&(i.cz-t.cz)*t.fwd<4.5){t.fall=!0,t.goal={x:i.cx*.7+t.cx*.3,z:i.cz-t.fwd*6};return}}if(a.cmd&&r==="lead"){t.goal=this.behind(t,s,9);return}if(t.mark&&!t.shoot&&r!=="hold"){t.goal={x:t.mark.cx,z:t.mark.cz};return}t.goal=t.shoot||r==="hold"?null:{x:t.cx*.8+h.cx*.2,z:h.cz};return}if(t.shoot=!1,t.fall=!1,a.pike){const n=Vt(t.yaw),i=Qt(t.yaw);t.past=s.some(d=>{if(d.u.pike||d.u.siege)return!1;const f=d.cx-t.cx,p=d.cz-t.cz,A=f*n+p*i;return A>1.2&&A<7&&Math.abs(f*i-p*n)<4})?dt.over:1}if(r==="lead"){o<6||!s.some(n=>!n.u.soft)?(t.tgt=h,t.goal={x:h.cx,z:h.cz}):(t.tgt=null,t.goal=this.behind(t,s,a.horse?7:5));return}if(r==="advance"&&t.held&&t.eng<.05&&o>10&&!s.some(n=>this.losing(n)&&ct(n.cx-t.cx,n.cz-t.cz)<14)&&(t.o=r="hold",t.ax=t.cx,t.az=t.cz,t.held=!1),r==="hold"&&this.cart&&!t.side&&this.cart.n&&t.eng<.1&&!a.siege&&!a.cmd&&t.t!=="banner"){const n=this.cart;e.some(i=>ct(i.cx-n.cx,i.cz-n.cz)<14&&ct(i.cx-t.cx,i.cz-t.cz)<19)&&(t.o=r="advance",t.held=!0,t.care=0,this.emit("help",{s:t}))}if(r==="hold"&&this.needed(t,e,s)&&(t.o=r="advance",t.held=!0,t.care=0,this.emit("help",{s:t})),r==="hold"){t.tgt=h,t.goal=null,t.idle=o>13&&!(this.cart&&!t.side)&&s.some(n=>n.eng>.25&&n.o!=="flank"&&!n.flanked)?(t.idle||0)+1:0,t.idle>15&&(t.o="advance",this.emit("go",{s:t}));return}t.tgt=this.pick(t,e),t.tgt&&(t.goal={x:t.tgt.cx,z:t.tgt.cz}),!(a.horse&&t.tgt&&t.eng<.15&&this.route(t,t.mark?[t.mark]:e,s))&&this.forts&&t.goal&&!a.beast&&this.detour(t)}losing(t){return t.n>0&&t.eng>.25&&!t.flanked&&!t.u.fort&&(t.n<t.n0*.75||t.men.reduce((e,s)=>e+(s.dead||s.out?0:s.hp),0)<t.n0*t.men[0].hp0*.7||t.cour<t.cour0*.55)}needed(t,e,s){if(t.rest>this.t||t.hid||this.cart&&!t.side&&t.az>22)return!1;const h=(t.eng<.08&&!t.u.siege&&!t.u.cmd&&t.t!=="banner"?s.find(o=>ct(o.cx-t.cx,o.cz-t.cz)<13.5&&this.losing(o)):null)&&!e.some(o=>o.eng<.2&&o.flee<=0&&!o.u.siege&&!(o.u.range&&o.ammo>0)&&(o.tgt===t||!o.tgt)&&ct(o.cx-t.cx,o.cz-t.cz)<(o.u.horse?26:12));return t.care=h?(t.care||0)+1:0,t.care>3}order(t,e){if(this.over||t.state!=="ok"||!t.n||t.flee>0||t.u.fort)return!1;const s=Ve(e);t.mark=null,t.bait=0,t.pull>0&&(t.pull=0,t.fall=!1,t.pullAt=this.t+dt.pull[4]),t.o=s.o,t.out=s.o!=="hold",t.way=s.way,t.next=s.o,t.meet=!1,t.wp=t.via=t.tgt=null,t.viaT=0,t.flanked=!1,t.flankT=-12,t.idle=t.care=0,t.held=!1,t.goal=null,s.o==="hold"&&(t.ax=t.cx,t.az=t.cz);for(const a of t.men)a.foe=s.o==="hold"?a.foe:null;return this.emit("go",{s:t}),!0}attack(t,e){return!e||e.side===t.side||!e.n||e.state!=="ok"||e.hid||t.u.fort||t.u.roll||t.u.supply||t.u.heal||t.u.water||!this.order(t,"advance")?!1:(t.mark=e,t.tgt=e,this.emit("aim",{s:t,e,side:t.side}),!0)}solid(t){return!!t.u.foot&&!t.u.soft&&!t.u.siege&&!t.u.fort&&!t.u.roll}aback(t){const e=-Vt(t.yaw),s=-Qt(t.yaw);return t.u.horse||t.u.soft?[0,-t.fwd]:s*-t.fwd>.5?[0,-t.fwd]:[e,s]}canPull(t){if(this.over||t.state!=="ok"||!t.n||t.flee>0||t.pull>0||t.pullAt>this.t||t.w||t.hid||t.cour<12||t.o==="reserve"||t.u.fort||t.u.cargo||t.u.siege||t.u.roll||t.u.beast)return!1;const[e,s]=this.aback(t);return!this.sq.some(a=>{if(a.side===t.side||!a.n||a.state==="rout"||a.hid)return!1;const h=a.cx-t.cx,o=a.cz-t.cz,r=h*e+o*s;return r>1.5&&r<9&&Math.abs(h*s-o*e)<5})}pull(t,e={}){if(!this.canPull(t))return!1;const[s,a]=this.aback(t),h=dt.pull,o=e.to?0:this.solid(t)?h[0]:h[1],r=t.u.speed*(this.solid(t)?h[2]:1),n=[t.cx,t.cz];t.pto=e.to||[ot(t.cx+s*o,3-this.hw,this.hw-3),ot(t.cz+a*o,-41,41)];const i=ct(t.pto[0]-t.cx,t.pto[1]-t.cz);if(i<2)return!1;t.pull=i/r+1.4,t.pk=this.solid(t)?h[2]:1,t.o="hold",t.wp=t.via=t.mark=null,t.viaT=0,t.flanked=t.held=!1,t.bait=t.idle=0,t.tgt=null,t.ax=t.cx,t.az=t.cz,t.goal=null,t.st.pulled=(t.st.pulled||0)+1;const d=[];if(!e.to){for(const f of this.sq)f.side!==t.side&&f.n&&f.state==="ok"&&(f.tgt===t||f.eng>.15)&&f.o==="advance"&&!f.u.range&&!f.u.siege&&!f.u.cmd&&ct(f.cx-t.cx,f.cz-t.cz)<9&&(f.aid={e:t,t:this.t+t.pull},d.push(f));this.emit("pull",{s:t,side:t.side,x:n[0],z:n[1],to:t.pto,bait:e.bait?1:0,after:d}),this.scare(t,h[3])}return!0}stood(t){t.pull=0,t.fall=!1,t.o="hold",t.ax=t.cx,t.az=t.cz,t.goal=null,t.pullAt=this.t+dt.pull[4],t.care=-8,!this.solid(t)&&t.near&&(t.yaw=fe(t.near.cx-t.cx,t.near.cz-t.cz)),this.emit("pulled",{s:t,side:t.side})}mate(t){if(!this.solid(t)||t.u.cmd||t.t==="banner"||t.nd>11)return null;const[e,s]=this.aback(t);let a=null,h=14;for(const o of this.sq){if(o.side!==t.side||o===t||!o.n||o.state!=="ok"||!this.solid(o)||o.u.cmd||o.t==="banner"||o.pull>0||o.flee>0||o.eng>.12||o.o==="flank")continue;const r=o.cx-t.cx,n=o.cz-t.cz,i=r*e+n*s,d=Math.abs(r*s-n*e),f=i+d;i<1.5||i>13||d>5.5||o.cour/o.cour0<t.cour/t.cour0+.08&&o.n/o.n0<=t.n/t.n0||f<h&&(h=f,a=o)}return a}canSwap(t){return this.canPull(t)&&!!this.mate(t)}swap(t){const e=this.canPull(t)&&this.mate(t);if(!e)return!1;const s=t.tgt&&t.tgt.n?t.tgt:t.near,[a,h]=this.aback(t),o=Math.max(3.5,(e.cx-t.cx)*a+(e.cz-t.cz)*h);if(!this.pull(t,{to:[ot(t.cx+a*o,3-this.hw,this.hw-3),ot(t.cz+h*o,-41,41)]}))return!1;t.rest=this.t+16;const r=e.o==="hold"&&t.o0==="hold";return e.o="advance",e.bait=0,e.wp=null,e.held=r,e.care=0,e.hid=0,e.out=t.out||e.out,s&&(e.tgt=s,e.aid={e:s,t:this.t+7}),e.rush=this.t+3,t.st.swapped=(t.st.swapped||0)+1,this.emit("swap",{s:t,p:e,side:t.side}),!0}wade(t){const e=t.goal,s=this.land.river[0],a=s.rz+.6,h=t.cz-s.z,o=e.z-s.z;if(Math.abs(h)>a&&h*o>0&&Math.abs(o)>a||t.u.siege)return;let r=null,n=1e9;for(const p of this.land.ford){const A=ct(p.x-t.cx,s.z-t.cz)+ct(p.x-e.x,s.z-e.z);A<n&&(n=A,r=p)}if(!r||n>ct(e.x-t.cx,e.z-t.cz)+dt.ford)return;const i=Math.max(.5,r.r-3),d=ot(t.cx,r.x-i,r.x+i),f=Math.abs(o)>a?Math.sign(o):0;t.goal=Math.abs(h)>a&&Math.abs(t.cx-d)>1.2?{x:d,z:s.z+Math.sign(h)*(a+1.4)}:f?{x:d,z:s.z+f*(a+2.4)}:e}route(t,e,s){const a=s.filter(T=>T.u.fort||T.u.siege||T.eng>.15||this.t>2&&ct(T.vx,T.vz)<.5),h=T=>this.between(t,T,a,3.5,1.5);if(t.viaT--,(!t.via||t.via.n<1||t.via.state==="rout")&&(t.via=null),!h(t.tgt)&&!(t.via&&t.viaT>0))return t.via=null,!1;const o=20,r=30,n=(T,G)=>ot((T+30)/3|0,0,o-1)+o*ot((G+45)/3|0,0,r-1),i=this.rc||(this.rc=new Float32Array(o*r)),d=this.rg||(this.rg=new Float32Array(o*r)),f=this.rp||(this.rp=new Int16Array(o*r));for(let T=0;T<o*r;T++){const G=T%o*3-28.5,L=(T/o|0)*3-43.5;i[T]=(Oe(this.land.marsh,G,L)||Oe(this.land.wood,G,L)?2.6:hs(this.land,G,L)?5:1)+(Math.abs(G)>this.hw-2?this.hw<dt.hw?99:.3:0)}if(this.walls)for(const T of this.walls)for(let G=0;G<o*r;G++){const L=G%o*3-28.5,Y=(G/o|0)*3-43.5;Math.abs(Y-T.z)<T.th+1.5&&!T.O.some(Z=>L>Z[0]&&L<Z[1])&&(i[G]=400)}const p=(T,G,L)=>{for(let Y=-6;Y<=6;Y+=3)for(let Z=-6;Z<=6;Z+=3){if(ct(Z,Y)>G+1.5)continue;const D=T.cx+Z,J=T.cz+Y;Math.abs(D)<30&&Math.abs(J)<45&&ct(D-t.cx,J-t.cz)>2.5&&(i[n(D,J)]+=L)}};for(const T of a)p(T,3.3,14);for(const T of e)p(T,T.u.brace?5:4,T.u.brace||T.u.beast||T.u.stink&&!t.u.camel?7:3.5);d.fill(1e9),f.fill(-1);const A=n(t.cx,t.cz),E=[A];d[A]=0;const g=new Uint8Array(o*r);for(g[A]=1;E.length;){const T=E.shift();g[T]=0;const G=T%o,L=T/o|0;for(let Y=-1;Y<=1;Y++)for(let Z=-1;Z<=1;Z++){if(!Z&&!Y||G+Z<0||G+Z>=o||L+Y<0||L+Y>=r)continue;const D=T+Z+Y*o,J=d[T]+(Z&&Y?4.24:3)*(i[T]+i[D])*.5;J<d[D]-1e-4&&(d[D]=J,f[D]=T,g[D]||(g[D]=1,E.push(D)))}}let w=null,M=1e9;for(const T of e){let G=d[n(T.cx,T.cz)];T===t.via&&(G-=8),T.u.soft&&!T.u.siege?G-=12:T.u.siege&&!T.u.fort&&(G-=9),T.eng>.2&&(G-=4),(T.u.beast||T.u.fort)&&(G+=30),T.u.brace&&(G+=Qt(fe(t.cx-T.cx,t.cz-T.cz)-T.yaw)>.2?22:4),T.u.stink&&!t.u.camel&&(G+=14),T.u.cmd&&(G+=5);for(const L of this.sq)L!==t&&L.side===t.side&&L.n&&(L.via===T||L.tgt===T&&!L.u.range)&&(G+=3.5);G<M&&(M=G,w=T)}if(!w||d[n(w.cx,w.cz)]>170)return t.via=null,!1;t.via!==w&&(t.via||this.emit("around2",{s:t}),t.via=w,t.viaT=14),t.tgt=w,t.stuck=null,t.fall=!1;const _=[];for(let T=n(w.cx,w.cz);T>=0&&T!==A&&_.length<80;T=f[T])_.push(T);let C=null;for(let T=0;T<_.length;T++){const G=T?_[T]%o*3-28.5:w.cx,L=T?(_[T]/o|0)*3-43.5:w.cz,Y=ct(G-t.cx,L-t.cz),Z=Math.ceil(Y/2);let D=!0;for(let J=1;J<Z&&D;J++){const xt=t.cx+(G-t.cx)*J/Z,$=t.cz+(L-t.cz)*J/Z,Lt=i[n(xt,$)];(Lt>9||Lt>4&&ct(xt-w.cx,$-w.cz)>6)&&(D=!1)}if(D){C={x:G,z:L};break}}if(!C&&_.length){const T=_[Math.max(0,_.length-2)];C={x:T%o*3-28.5,z:(T/o|0)*3-43.5}}return C&&(t.goal=C),!0}canBack(t){return!this.over&&!this.side[t].backed&&this.t>1&&this.sq.some(e=>e.side===t&&e.n&&this.backs(e)&&e.nd<12)}backs(t){return t.u.foot&&!t.u.cmd&&t.state==="ok"&&(t.o==="advance"||t.o==="hold")&&!t.flanked}fallBack(t){if(!this.canBack(t))return!1;this.side[t].backed=1;for(const e of this.sq)if(!(e.side!==t||!e.n||!this.backs(e))){e.flee=4.4,e.fleeZ=ot(e.cz-e.fwd*11,-41,41),e.tgt=null;for(const s of e.men)s.foe=null}for(const e of this.sq)e.side!==t&&e.o==="guard"&&e.nd<18&&(e.o="advance");return this.emit("feint",{side:t,q:this.sq.filter(e=>e.flee>0)}),!0}turned(t){t.flee=0,t.fall=!1,t.o="hold",t.ax=t.cx,t.az=t.cz,t.yaw=t.fwd>0?0:Math.PI;for(const e of t.men)e.yaw=t.yaw,e.run=0;this.emit("turned",{s:t});for(const e of this.sq)if(e.side!==t.side&&e.n&&e.state==="ok"&&!e.u.cmd&&!e.u.beast&&!e.u.siege&&e.o!=="hold"&&ct(e.cx-t.cx,e.cz-t.cz)<8.5&&e.mess<=0){e.mess=4,e.wall=0;for(const s of e.men)s.run=0;t.st.tired=(t.st.tired||0)+1}}detour(t){const e=t.goal.x-t.cx,s=t.goal.z-t.cz,a=ct(e,s)||1;for(const h of this.sq){if(!h.u.fort||!h.n||h.side!==t.side)continue;const o=h.cx-t.cx,r=h.cz-t.cz,n=(o*e+r*s)/a;if(n<-1||n>8||n>a||Math.abs(o*s-r*e)/a>4.6)continue;const i=t.cx>=h.cx?1:-1;t.goal={x:ot(h.cx+i*5.6,3-this.hw,this.hw-3),z:h.cz+t.fwd*(Math.abs(t.cx-h.cx)>4.4?5:-1.5)};return}}queue(t,e){if(!t.goal||t.o==="flank"||t.fall||t.u.kite)return null;const s=t.goal.x-t.cx,a=t.goal.z-t.cz,h=ct(s,a);if(h<4)return null;if(this.walls&&(t.long=t.stuck?(t.long||0)+1:Math.max(0,(t.long||0)-.5),t.long>14&&(t.long=24,t.pass>this.t||(t.pass=this.t+3)),t.pass>this.t))return t.long=0,null;for(const o of e){if(o.pull>0||o.u.fort||this.walls&&(o.u.siege||o.shoot||o.o==="hold"))continue;const r=o.cx-t.cx,n=o.cz-t.cz,i=(r*s+n*a)/h;if(i>1.2&&i<(t.u.horse?7.5:t.u.pike?3.7:6)&&i<h&&Math.abs(r*a-n*s)/h<3.6&&(o.vx*s+o.vz*a)/h<t.u.speed*.9)return o}return null}behind(t,e,s){let a=0,h=0,o=0;for(const n of e){if(n.u.soft||n.u.cmd||n.t==="banner"||n.o==="reserve"||n.o==="flank"||n.flanked)continue;const i=1/(3+Math.abs(n.cx-t.cx))*(n.eng>0?2:1)*(1+Math.max(0,n.cz*t.fwd+30)*.05);a+=i,h+=n.cx*i,o+=n.cz*i}if(!a)return null;const r={x:t.cx*.6+h/a*.4,z:o/a-t.fwd*s};return ct(r.x-t.cx,r.z-t.cz)>1.5?r:null}aim(t,e,s){let a=null,h=1e9,o=!1;const r=t.range+this.h(t.cx,t.cz)*1.6+(this.walls?this.rampart(t):0),n=this.wind&&dt.wind[t.u.sk]||0;for(const i of e){const d=ct(i.cx-t.cx,i.cz-t.cz);if(d>(n?r*(1+n*this.tail(t.cz,i.cz,d)):r)||t.mark&&i!==t.mark&&d>9)continue;let f=d+(i.eng>.2?7:0);if(!(this.land.night&&d>dt.dark[0]&&!this.lit(i.cx,i.cz))){if(this.walls&&this.parapet(i.cx,i.cz,t.cx,t.cz,i.side)&&(f+=7),t.u.sk==="arrow"?f+=(i.u.arm==="heavy"?12:0)+(i.t==="shield"?9:0)-(i.u.arm==="none"?4:0):f-=i.u.arm==="heavy"?6:0,t.u.sk==="jav"&&i.t==="shield"&&(f-=5),t.u.sk==="pot"&&i.u.beast&&(f-=6),i.u.fort&&(f+=t.u.sk==="pot"?-5:9),i.u.heal&&(f+=7),i.u.cmd&&(f+=5),i.u.bait&&(f-=13),i.u.roll&&(f+=12),i===t.tgt&&(f-=3),t.u.direct&&d>4&&this.between(t,i,s,2.7,1)){o=!0;continue}f<h&&(h=f,a=i)}}return a?(t.tgt=a,!0):(o&&(t.st.blind++,t.st.blind===6&&this.emit("blind",{s:t})),!1)}tail(t,e,s){return s>.1?this.wind*(t-e)/s:0}aimStone(t,e,s){if(t.ammo<=0)return!1;if(this.walls){const o=this.brick(t);if(o)return t.tgt=o,!0}let a=null,h=-1e9;for(const o of e){const r=ct(o.cx-t.cx,o.cz-t.cz);if(r>t.range||r<t.u.minr||this.land.night&&r>dt.dark[0]&&!this.lit(o.cx,o.cz))continue;let n=t.mark===o?99:0;this.around(o.cx,o.cz,4.4,i=>{n+=i.side===t.side?-2.2:i.u.beast?4:i.u.horse?1.7:i.u.fort?4:1}),n-=ct(o.vx,o.vz)*.7,o===t.tgt&&(n+=1.5),n>h&&(h=n,a=o)}if(this.walls&&h<5){const o=this.brick(t,1);if(o)return t.tgt=o,!0}return a&&h>0?(t.tgt=a,!0):!1}kite(t,e,s){t.shoot=this.aim(t,e,s);let a=null,h=10.5;for(const o of e){const r=o.u.horse&&!o.u.kite?1.6:1,n=ct(o.cx-t.cx,o.cz-t.cz)/r;!o.u.siege&&n<h&&(h=n,a=o)}if(t.fall=!1,a&&t.o!=="hold"){let o=t.cx-a.cx,r=t.cz-a.cz;const n=ct(o,r)||1;o/=n,r/=n,Math.abs(t.cx)>this.hw-8&&o*t.cx>0&&(o*=.1,r=Math.abs(t.cz)>30?-Math.sign(t.cz):r<0?-1:1),Math.abs(t.cz)>34&&r*t.cz>0&&(r*=.1,o=Math.abs(t.cx)>this.hw-12?-Math.sign(t.cx):o<0?-1:1),t.fall=!0,t.goal={x:ot(t.cx+o*10,3-this.hw,this.hw-3),z:ot(t.cz+r*10,-39,39)}}else if(!t.shoot&&t.o!=="hold"){const o=t.mark||t.near;t.goal={x:o.cx,z:o.cz}}else t.goal=null}thinkRout(t){if(t.routT+=8/30,t.shoot=!1,t.u.beast||t.u.soft||t.rallied||t.routT<3)return;let e=99;for(const s of this.foes(t))e=Math.min(e,ct(s.cx-t.cx,s.cz-t.cz));if(!(e<8)){for(const s of this.sq)if(s.side===t.side&&s.n&&s.u.aura&&s.state!=="rout"&&!s.lead.dead&&ct(s.cx-t.cx,s.cz-t.cz)<s.u.aura){this.turn(t,28);return}}}turn(t,e){t.state="ok",t.cour=e,t.rallied++,t.routT=0,t.o=t.u.order||"advance",t.ax=t.cx,t.az=t.cz,this.emit("rally",{s:t})}scare(t,e){t.state==="rout"||!t.n||t.u.cmd||t.u.siege||t.u.cargo||(t.inAura&&(e*=.65),t.wall>0&&(e*=.5),t.cour-=e,t.cour<=0&&this.rout(t))}rout(t){t.state="rout",t.routT=0,t.shoot=!1,t.tgt=null,t.st.routAt=this.t,this.blood=this.t,this.emit("rout",{s:t}),t.u.beast&&(t.mad=8,t.madYaw=(t.fwd>0?Math.PI:0)+(this.R()-.5)*1.4,this.emit("mad",{s:t}));for(const e of this.sq){const s=ct(e.cx-t.cx,e.cz-t.cz);if(!(e===t||!e.n||e.state==="rout"||s>11))if(e.side===t.side){const a=(e.cz-t.cz)*-t.fwd>1.5&&Math.abs(e.cx-t.cx)<5&&s<10&&!e.u.beast&&!e.u.cmd,h=t.u.soft||t.t==="levy";this.scare(e,t.u.cmd?0:a?h?20:9:7),a&&e.state!=="rout"&&e.wall<=0&&(e.mess=Math.max(e.mess,h?3.6:1.2),h&&(e.st.messed=t.t,this.emit("mess",{s:e})))}else e.cour=Math.min(e.cour0,e.cour+4)}}march(t,e){if(t.state==="rout")return;const s=t.u;let a=t.yaw;if(t.goal){const r=t.goal.x-t.ax,n=t.goal.z-t.az,i=ct(r,n),d=ct(t.ax-t.cx,t.az-t.cz);if(t.eng>.22&&!t.fall&&t.o!=="flank")t.ax+=(t.cx-t.ax)*Math.min(1,e*3),t.az+=(t.cz-t.az)*Math.min(1,e*3);else if(i>.3&&!t.stuck&&(d<3.4||t.fall)){const f=Math.min(s.speed*t.spd*(t.gal>0?1.4:1)*(t.fear?.7:1)*(t.flee>0?1.6:1)*(t.pull>0?t.pk:1)*(t.rush>this.t?1.35:1)*this.drag(t.cx,t.cz,s)*this.pace(t),i/e);t.ax+=r/i*f*e,t.az+=n/i*f*e}i>1.5&&(a=fe(r,n)),t.fall&&!s.horse&&(a=t.yaw)}else(t.tgt&&t.tgt.n&&t.nd<16||t.shoot&&t.tgt)&&(a=fe(t.tgt.cx-t.cx,t.tgt.cz-t.cz));const h=ee(a-t.yaw),o=(s.horse?2.6:s.pike?t.eng>.15?.1:.4:1.6)*(t.f==="d"?dt.deep[1]:1)*e;t.yaw=ee(t.yaw+ot(h,-o,o)),t.ax=ot(t.ax,1.5-this.hw,this.hw-1.5),t.az=ot(t.az,-44,44)}pace(t){if(this.flames.length){const e=t.cx+Vt(t.yaw)*3,s=t.cz+Qt(t.yaw)*3;for(const a of this.flames)if(!a.w&&ct(a.x-e,a.z-s)<a.r+3.4)return 0}if(!t.u.foot||t.nd<11||t.o!=="advance"||t.u.soft||t.rush>this.t||t.gate&&Math.abs(t.cz-t.gate.w.z)<13)return 1;for(const e of this.sq)if(e.side===t.side&&e!==t&&e.n&&e.r===t.r&&e.state==="ok"&&e.o==="advance"&&e.u.foot&&!e.u.soft&&e.eng<.1&&Math.abs(e.c-t.c)<=2&&(t.cz-e.cz)*t.fwd>1.6)return .3;return 1}drag(t,e,s){let a=1;return Oe(this.land.marsh,t,e)&&(a*=s.horse?.42:.6),Oe(this.land.wood,t,e)&&(a*=s.horse||s.beast?.5:.85),this.land.river&&hs(this.land,t,e)&&(a*=s.beast?.6:s.horse?.34:.4),a}raise(){const t=this.land;this.walls=(t.wall||[]).map(e=>{const s=[],a=(e.hp||1)*(e.k==="wood"?dt.wall[2]:1);for(let h=-5;h<=5;h++){const o=h*6,r=(e.gate||[]).includes(o)?1:0,n=(e.gap||[]).includes(o)?1:0,i=a*dt.wall[r?0:1];s.push({x:o,w:r?2.7:3,gate:r,hp:n?0:i,hp0:i,open:n,hit:0})}return{z:e.z,side:e.side===void 0?2:e.side,k:e.k||"stone",th:.7,P:s,O:[]}}),t.bridge&&this.walls.push({z:t.river[0].z,side:2,k:"water",th:t.river[0].rz+.4,P:t.bridge.map(e=>({x:e.x,w:e.w||2.7,gate:0,hp:0,hp0:1,open:1,hit:0})),O:[]});for(const e of this.walls)this.opened(e)}opened(t){t.O=[];for(const e of t.P)if(e.open){const s=t.O[t.O.length-1];s&&e.x-e.w-s[1]<.1?s[1]=e.x+e.w:t.O.push([e.x-e.w,e.x+e.w])}}parted(t,e,s,a){for(const h of this.walls){const o=e-h.z,r=a-h.z;if(o*r>=0)continue;const n=t+(s-t)*o/(o-r);let i=!1;for(const d of h.O)if(n>d[0]&&n<d[1]){i=!0;break}if(!i)return h}return null}parapet(t,e,s,a,h){for(const o of this.walls){const r=e-o.z,n=a-o.z;if(o.side!==h||r*n>=0||Math.abs(r)>8.5)continue;const i=t+(s-t)*r/(r-n);let d=!1;for(const f of o.O)i>f[0]&&i<f[1]&&(d=!0);if(!d)return!0}return!1}rampart(t){for(const e of this.walls)if(e.side===t.side&&(t.cz-e.z)*t.fwd<0&&Math.abs(t.cz-e.z)<8.5)return 3;return 0}brick(t,e){for(const s of this.walls){if(s.side!==1-t.side||s.O.length>(e?1:0))continue;let a=null,h=1e9;for(const o of s.P){const r=ct(o.x-t.cx,s.z-t.cz),n=r-(o.gate?40:0)-(o.hp0-o.hp)*.02;o.open||Math.abs(o.x)>25||r>t.range||r<t.u.minr||e&&Math.abs(o.x-(s.O[0][0]+s.O[0][1])/2)<9||n<h&&(h=n,a=o)}if(a)return a.T||(a.T={cx:a.x,cz:s.z,vx:0,vz:0,n:1,men:[{x:a.x,z:s.z,vx:0,vz:0}],u:{},side:s.side,state:"ok",eng:0,brick:1})}return null}nearest(t){const e=this.walls;return e.length<2?e:e.slice().sort((s,a)=>Math.abs(t-s.z)-Math.abs(t-a.z))}door(t,e,s){for(const a of this.nearest(t.z)){const h=t.z-a.z,o=s-a.z,r=a.th+.3;if(h>r&&o>r||h<-r&&o<-r)continue;const n=.35+t.u.r*.6;let i=0,d=1e9;for(const p of a.O){const A=p[1]-p[0]>2*n?ot(t.x,p[0]+n,p[1]-n):(p[0]+p[1])/2,E=Math.abs(A-t.x)+Math.abs(A-e)*.5;E<d&&(d=E,i=A)}if(d===1e9)continue;const f=h<0?-1:1;return Math.abs(h)>r&&Math.abs(i-t.x)>.5?[i,a.z+f*(r+.8+t.u.r*.5)]:[i,Math.abs(o)<r?s:a.z+(o<0?-1:1)*(r+1.4)]}return null}through(t){const e=t.ram&&t.ram.p;if(t.at=e||null,t.ram=t.gate=null,!(!t.goal||t.state!=="ok"||!t.n))for(const s of this.nearest(t.cz)){const a=t.goal,h=t.cz-s.z,o=a.z-s.z,r=s.th;if(h*o>0&&Math.abs(h)>r+.6&&Math.abs(o)>r)continue;const n=h<0?-1:1,i=s.side===t.side;let d=0,f=null,p=1e9;const A=T=>{let G=0;for(const L of this.sq)L!==t&&L.n&&L.side===t.side&&L.gate&&L.gate.w===s&&Math.abs(L.gate.x-T)<3&&G++;return G*5};for(const T of s.O){const G=(T[0]+T[1])/2,L=Math.max(0,(T[1]-T[0])/2-2.7),Y=ot(t.cx,G-L,G+L),Z=Math.abs(Y-t.cx)+Math.abs(Y-a.x)*.7+A(Y);Z<p&&(p=Z,d=Y,f=null)}for(const T of s.P)if(T.gate&&!T.open){const G=Math.abs(T.x-t.cx)+Math.abs(T.x-a.x)*.7+A(T.x)+(i?0:14+10*T.hp/T.hp0);G<p&&(p=G,d=T.x,f=T)}if(p===1e9){t.goal=null;return}const E=T=>ct(T.cx-d,T.cz-s.z)-(f&&!i?(T.at===f?5:0)+(T.u.breaks||T.u.beast?7:0):0),g=E(t);let w=0;for(const T of this.sq)if(T!==t&&T.n&&T.side===t.side&&T.gate&&T.gate.w===s&&Math.abs(T.gate.x-d)<3&&(T.cz-s.z)*n>0){const G=E(T);(G<g-.4||G<=g+.4&&T.id<t.id)&&w++}t.gate={w:s,x:d};const M=Math.abs(h),_=Math.abs(t.cx-d),C=T=>{t.goal=M>T+1?{x:t.cx,z:s.z+n*T}:null};if(f&&i){if(!t.out){t.goal=null;return}M<r+4.6&&_<2.6&&(f.open=1,this.opened(s),this.emit("gate",{x:f.x,z:s.z,w:"open",side:s.side})),t.goal={x:d,z:s.z+n*(r+(_>2?4:2.4))};return}if(f){const T=G=>G.u.soft||G.u.cmd||G.u.siege||G.t==="banner";if(T(t)&&this.sq.some(G=>G.side===t.side&&G.n&&G.state==="ok"&&!T(G))){C(14);return}if(w){C(w<3?8.5:13);return}M<r+5.4&&_<3&&(t.ram={w:s,p:f}),t.goal={x:d,z:s.z+n*(r+(_>2?4.2:2.3))};return}if(w>1&&M>r+3){C(r+8);return}t.goal=M>r+1&&_>1.7?{x:d,z:s.z+n*(r+3.4)}:Math.abs(o)<r?{x:d,z:a.z}:{x:d,z:s.z+(o<0?-1:1)*(r+4.6)};return}}watch(t){for(const e of this.walls){if(e.side!==t.side||(t.cz-e.z)*t.fwd>0)continue;let s=null,a=1e9;if(this.t>20&&!this.later.some(h=>h.side!==t.side)&&!this.sq.some(h=>h.side!==t.side&&h.n&&h.state!=="rout"&&!h.u.soft&&!h.u.cmd&&!h.u.siege&&h.t!=="banner"))return t.out=1,t.o="advance",null;for(const h of e.P){if(!h.open&&!(h.gate&&h.hp<h.hp0))continue;const o=ct(h.x-t.cx,e.z-t.cz);if(o>32||o>a||!this.sq.some(n=>n.side!==t.side&&n.n&&n.state!=="rout"&&ct(n.cx-h.x,n.cz-e.z)<11))continue;let r=0;for(const n of this.sq)if(n!==t&&n.side===t.side&&n.n&&n.state==="ok"&&!n.u.soft&&!n.u.cmd&&!n.u.siege&&!n.u.range&&n.t!=="banner"){const i=ct(h.x-n.cx,e.z-n.cz);(i<o-.3||i<=o+.3&&n.id<t.id)&&r++}r<3&&(a=o,s=h)}return s?{x:s.x+ot(t.cx-s.x,-5.6,5.6),z:e.z-t.fwd*(Math.abs(t.cx-s.x)<2.6?6.4:4.8)}:{}}return null}batter(t,e,s,a){if(!e.open){if(e.hp-=s,e.hit=.4,this.blood=this.t,a&&(a.s.st.gate=(a.s.st.gate||0)+s),e.hp>0){e.em>this.t||(e.em=this.t+.25,this.emit("gate",{x:e.x,z:t.z,w:"hit",side:t.side}));return}e.hp=0,e.open=1,this.opened(t),this.emit(e.gate?"gate":"breach",{x:e.x,z:t.z,w:"down",side:t.side})}}fence(t){for(const e of this.walls){for(const s of e.P)s.hit>0&&(s.hit-=t);for(const s of this.men){if(s.dead||s.out)continue;const a=e.th+Math.min(1,s.u.r)*.55,h=s.z-e.z,o=(s.wz===void 0?s.z:s.wz)-e.z,r=o<0?-1:1;if(h*r>=a||s.s.state==="rout"&&!e.O.length)continue;let n=null,i=1e9;for(const d of e.O){const f=s.x<d[0]?d[0]-s.x:s.x>d[1]?s.x-d[1]:0;f<i&&(i=f,n=d)}if(n&&(i===0||Math.abs(o)<a&&i<2)){const d=Math.min(.25+s.u.r*.5,(n[1]-n[0])/2);s.x=ot(s.x,n[0]+d,n[1]-d)}else s.z=e.z+r*a,s.vz=0}}for(const e of this.men)e.wz=e.z}lit(t,e){for(const s of this.land.fire||[])if(ct(t-s.x,e-s.z)<dt.dark[1])return!0;return!1}warm(){for(const t of this.men)if(!(t.dead||t.out))for(const e of this.land.fire){const s=t.x-e.x,a=t.z-e.z,h=s*s+a*a;if(h<5.3){const o=Math.sqrt(h)||.1;t.x=e.x+s/o*2.3,t.z=e.z+a/o*2.3}}}general(t){const e=this.side[t],s=this.sq.filter(f=>f.side===t&&f.n&&f.state==="ok"&&!f.u.cargo&&!f.u.fort&&f.flee<=0),a=this.sq.filter(f=>f.side!==t&&f.n&&f.state!=="rout"&&!f.hid);if(!s.length||!a.length||this.t<1)return;const h=(f,p)=>ct(f.cx-p.cx,f.cz-p.cz),o=f=>!f.u.soft&&!f.u.cmd&&!f.u.siege&&!f.u.roll&&f.t!=="banner",r=(f,p)=>this.emit("mind",{s:f,w:p,side:t}),n=s.filter(o),i=a.filter(o),d=this.walls&&this.walls.some(f=>f.k!=="water"&&!f.O.length);if(!e.saw){e.saw=1;const f=n.filter(C=>C.o==="advance"&&!C.w),p=i.reduce((C,T)=>C+T.u.cost,0)||1,A=i.reduce((C,T)=>C+(Math.abs(T.cx)<8?T.u.cost:0),0);let E=f.length;if(e.brain>1&&!d&&E>4&&A>p*.42){let C=0;for(const T of f.slice().sort((G,L)=>L.u.speed-G.u.speed||Math.abs(L.cx)-Math.abs(G.cx)||G.id-L.id))C>1||Math.abs(T.cx)<9||T.u.beast||T.u.pike||i.some(G=>G.u.brace&&Math.abs(G.cx-T.cx)<9)||(T.o="flank",T.way="",T.wp=null,C++,E--,r(T,"round"))}const g=C=>C.reduce((T,G)=>T+(G.u.range&&G.ammo>0&&G.u.sk!=="jav"?G.u.cost||180:0),0),w=g(s),M=g(a);if(w>M*1.3&&w>150){let C=0;for(const T of f)T.u.foot&&T.o==="advance"&&T.u.speed<3&&(T.o="hold",T.ax=T.cx,T.az=T.cz,C++);C&&r(f.find(T=>T.o==="hold"),"stand")}if(e.brain>1&&!d)for(const C of f)C.u.horse&&!C.u.kite&&C.o==="advance"&&f.length>4&&(C.o="reserve",C.next="flank",C.way="",C.meet=!0,C.kept=1);const _=f.filter(C=>C.o==="advance").sort((C,T)=>T.r-C.r||T.u.cost-C.u.cost||Math.abs(C.cx)-Math.abs(T.cx)||C.id-T.id);for(let C=0;C<(E>7?2:E>3?1:0);C++){const T=_[C];T&&(T.o="reserve",T.next="advance",T.meet=!1)}}!e.lockT&&s.some(f=>f.eng>.3)&&(e.lockT=this.t);for(const f of s){if(!f.u.soft||f.u.siege||!f.u.foot||f.eng>.2||f.post)continue;let p=null,A=19;for(const _ of i){const C=h(_,f),T=ct(_.vx,_.vz);_.u.horse&&C<A&&_.eng<.2&&(_.tgt===f||T>2&&((f.cx-_.cx)*_.vx+(f.cz-_.cz)*_.vz)/(C*T)>.75)&&(A=C,p=_)}if(!p||this.between(f,p,n,3.6,1))continue;let E=null,g=15;for(const _ of n){const C=h(_,f)+(_.u.brace?0:6)+(_.eng>.15?9:0);!_.u.horse&&!_.post&&C<g&&(g=C,E=_)}if(!E)continue;const w=(p.cx-f.cx)/A,M=(p.cz-f.cz)/A;if(E.u.brace&&E.eng<.1&&h(E,f)<A*.62)E.post={x:f.cx+w*4.6,z:f.cz+M*4.6,t:this.t+3},E.o=E.o==="reserve"?"advance":E.o,r(E,"help");else{const _=E.cx-p.cx,C=E.cz-p.cz,T=ct(_,C)||1;f.post={x:ot(E.cx+_/T*4.8,3-this.hw,this.hw-3),z:ot(E.cz+C/T*4.8,-41,41),t:this.t+2.4,back:1},r(f,"away")}}for(const f of s)if(f.o==="reserve"&&!f.kept){let p=null,A=0,E="help";const g=(w,M)=>M.reduce((_,C)=>_+(h(C,w)<8?C.n/C.n0*(C.u.cost||180):0),0);for(const w of s){if(w===f||w.eng<.2||h(w,f)>30)continue;const M=g(w,s),_=g(w,a);let C=(this.losing(w)?60:0)+Math.max(0,_-M)*.4-h(w,f);if(C>A){let T=null,G=9;for(const L of a)h(L,w)<G&&(G=h(L,w),T=L);T&&(A=C,p=T,E="help")}}if(f.u.horse||f.u.speed>3){for(const w of a)if((w.u.soft||w.u.siege)&&h(w,f)<34&&!i.some(M=>h(M,w)<7.5)&&!this.between(f,w,i,4.2)){const M=55-h(w,f);M>A&&(A=M,p=w,E="round")}}if(!p&&e.lockT&&this.t-e.lockT>9&&(p=i.concat(a).find(w=>w.eng>.1)||a[0]),!p)continue;f.o="advance",f.aid={e:p,t:this.t+8},r(f,E);break}if(!(this.wit&&!d&&this.wits(e,t,n,r))&&e.brain>1&&!d&&(e.pulls||0)<2){for(const f of n)if(!f.pulled&&f.u.foot&&f.eng>.25&&f.cour>6&&f.cour<f.cour0*.4&&this.losing(f)&&n.some(p=>p!==f&&p.cour>p.cour0*.6&&h(p,f)<12)){f.pulled=1,e.pulls=(e.pulls||0)+1,f.flee=2.6,f.fleeZ=ot(f.cz-f.fwd*7,-41,41),f.tgt=null;for(const p of f.men)p.foe=null;r(f,"back");break}}}fancy(t,e,s){const a=t.u.good||[],h=t.u.bad||[];return(a.includes(e.t)?-7:h.includes(e.t)&&!(e.eng>.2)?6:0)-(e.eng>.2&&e.tgt!==t&&s===1?5:0)}moment(t,e,s,a){const h=s.filter(i=>i.cour<i.cour0*.45).length,o=this.sq.filter(i=>i.side===t&&i.n&&i.state==="rout"&&!i.u.beast).length,r=s.filter(i=>this.losing(i)).length,n=e.lockT?this.t-e.lockT:0;return e.skill==="rally"?o>=2||o+h>=3||o&&r>1||o&&this.t>40:e.skill==="wall"?s.filter(i=>i.u.foot&&i.eng>.25).length>=Math.min(3,s.length)&&(n>2||r>0):e.skill==="gallop"?this.t>3&&s.some(i=>i.u.horse&&!i.w&&i.nd<16&&i.eng<.3&&i.near&&!i.near.u.brace&&!i.near.u.beast)||this.t>40&&s.some(i=>i.u.horse&&i.eng<.3&&i.nd<17):this.cluster(t).q>=(this.t<14?13:9)}seek(t,e,s){let a=null,h=e;const o=Vt(t.yaw),r=Qt(t.yaw),n=t.x,i=t.z,d=this.gs,f=this.gm,p=e*e,A=t.side,E=ot((n-e+36)/xe|0,0,Ae-1),g=ot((n+e+36)/xe|0,0,Ae-1),w=ot((i-e+56)/xe|0,0,We-1),M=ot((i+e+56)/xe|0,0,We-1);for(let _=w;_<=M;_++)for(let C=d[E+_*Ae],T=d[g+1+_*Ae];C<T;C++){const G=f[C];if(G.side===A||G.dead||G.s.hid)continue;const L=G.x-n,Y=G.z-i,Z=L*L+Y*Y;if(!(Z<p))continue;const D=Math.sqrt(Z)||.01;let J=D-G.u.r*.6;if(G===t.foe&&(J-=.5),G.s.state==="rout"&&(J+=2),this.walls&&this.parted(n,i,G.x,G.z))continue;const xt=(L*o+Y*r)/D;s&&xt<.35&&D>2.4||(xt<0&&(J+=1),J<h&&(h=J,a=G))}return a}man(t,e){const s=t.s,a=t.u;if(t.dead){t.dt+=e,t.dt>1.5&&(t.out=!0);return}if(t.cd-=s.mess>0?e*.45:s.wet?e*1.28:s.slow?e*(1-s.slow):e,t.atk>0&&(t.atk-=e),t.fl>0&&(t.fl-=e*3),t.guardT>0&&(t.guardT-=e),t.mel>0&&(t.mel-=e),t.plough>0&&(t.plough-=e),t.sk&&(t.sk.t-=e,t.sk.t<=0&&(this.q.push(t,t.sk.e,0),t.sk=null)),t.nx=t.x,t.nz=t.z,(t.kx||t.kz)&&(t.nx+=t.kx*e,t.nz+=t.kz*e,t.kx*=.87,t.kz*=.87,Math.abs(t.kx)+Math.abs(t.kz)<.2&&(t.kx=t.kz=0)),t.stun>0){t.stun-=e,t.vx*=.8,t.vz*=.8,t.mv=0,t.run=0;return}const h=this.drag(t.x,t.z,a);let o=t.x,r=t.z,n=a.speed*s.spd*h*(s.gal>0?1.4:1)*(s.fear?.7:1)*(s.flee>0?1.6:1)*(s.pull>0?s.pk:1)*(s.rush>this.t?1.35:1)*(s.mess>0?.55:1),i=null,d=!1;if(s.state==="rout"){if(s.mad>0?(s.mad-=e,o=t.x+Vt(s.madYaw)*5,r=t.z+Qt(s.madYaw)*5,n*=1.35,d=!0,Math.abs(t.x)>this.hw-3&&(s.madYaw=-s.madYaw),t.cd<=0&&(t.cd=.7,t.aT=t.atk=.5,this.around(t.x,t.z,3.4,(E,g,w)=>{E!==t&&this.hit(t,E,40,"crush",{knock:7,wild:1})}),this.emit("stomp",{x:t.x,z:t.z}))):(o=t.x+ot(t.x,-1,1),r=-s.fwd*60,n*=1.28,d=!0),Math.abs(t.z)>dt.hl-1){t.out=!0,t.fled=!0;return}}else{const E=a.range&&s.ammo>0,g=s.o==="hold"||s.o==="reserve"||s.o==="guard",w=s.o==="flank"||s.o==="lead"||s.via;let M=E?2.4:g?a.reach+3.1:w?a.horse?3.4:3.8:a.beast?6:5.2;s.fall?M=a.horse?0:1.9:a.pike&&(M=Math.max(M,a.reach+1.1)),a.fort||a.roll||a.cargo||s.flee>0||s.hid||s.rest>this.t&&s.pull>0?M=0:s.pull>0?M=this.solid(s)?a.reach+.8:0:s.w&&(M=a.reach+.7),((this.tick+t.id)%4===0||t.foe&&(t.foe.dead||t.foe.out))&&(t.foe=M?this.seek(t,M,a.horse&&s.eng<.5):null);let _=t.foe;_&&(_.dead||_.out||_.side===t.side)&&(_=t.foe=null);const C=Vt(s.yaw),T=Qt(s.yaw),G=s.ax+T*t.a+C*t.b,L=s.az-C*t.a+T*t.b;if(_&&g&&ct(_.x-G,_.z-L)>(a.pike?a.reach+.8:5)&&(_=null),_){const Y=_.x-t.x,Z=_.z-t.z,D=ct(Y,Z)||.01,J=a.reach+Math.max(0,a.r-.95)+_.u.r;i=fe(Y,Z),a.charge&&t.run>6&&D<J+.5&&this.q.push(t,_,1),a.pike?(D<=J&&Vt(t.yaw)*Y+Qt(t.yaw)*Z>D*.8&&(t.mel=.9,!t.sk&&t.cd<=0&&(t.cd=a.every*dt.beat*(.82+this.R()*.36),t.aT=t.atk=(a.blow||(a.horse?.85:a.arm==="heavy"?1.1:.95))*(.93+t.seed*.16),t.sk={e:_,t:t.aT*.4})),o=G,r=L,d=ct(o-t.x,r-t.z)>.2,d&&(n=Math.min(n,ct(o-t.x,r-t.z)*3))):D<=J?(t.mel=.9,!t.sk&&t.cd<=0&&(t.cd=a.every*dt.beat*(.82+this.R()*.36),t.aT=t.atk=(a.blow||(a.horse?.85:a.arm==="heavy"?1.1:.95))*(.93+t.seed*.16),t.sk={e:_,t:t.aT*.4}),D<J*.62&&a.reach>2&&(o=t.x-Y/D,r=t.z-Z/D,d=!0,n*=.4)):(o=_.x-Y/D*J*.8,r=_.z-Z/D*J*.8,d=!0),t.plough>0&&(o=t.x+t.vx,r=t.z+t.vz,d=!0)}else if(E&&s.shoot&&s.tgt&&s.tgt.n)i=fe(s.tgt.cx-t.x,s.tgt.cz-t.z),t.cd<=0&&(a.kite||t.mv<1.2)&&(a.kite||!s.fall)&&!(s.flee>0)&&this.fire(t,s),o=G,r=L,d=ct(o-t.x,r-t.z)>.5;else{o=G,r=L;const Y=ct(o-t.x,r-t.z);d=Y>.15,d&&(n=Math.min(n*1.3,Y*3.2)),Y<.9&&(i=s.yaw)}if(s.pull>0&&this.solid(s)){o=G,r=L;const Y=ct(o-t.x,r-t.z);d=Y>.15,n=Math.min(a.speed*s.spd*h*(s.pk+.12),Y*3.2),i=_?fe(_.x-t.x,_.z-t.z):s.yaw}if(s.ram&&!_&&!a.siege){const{w:Y,p:Z}=s.ram,D=t.z>Y.z?1:-1;o=ot(t.x,Z.x-Z.w+.5,Z.x+Z.w-.5),r=Y.z+D*(Y.th+Math.min(1,a.r)*.55+.1);const J=ct(o-t.x,r-t.z);d=J>.2,n=a.speed,i=fe(o-t.x,Y.z-t.z),J<(a.beast?1.6:2.4)&&t.cd<=0&&(t.cd=a.every*(.88+this.R()*.24),t.aT=t.atk=.95,this.batter(Y,Z,a.dmg*Ge[a.kind].wood*(a.beast?6:a.breaks?1.2:a.horse?.5:1),t))}}if(this.walls&&d){const E=this.door(t,o,r);E&&(o=E[0],r=E[1])}let f=0,p=0;if(d){const E=o-t.x,g=r-t.z,w=ct(E,g)||1;f=E/w*n,p=g/w*n}if(f||p){const E=this.h(t.x,t.z);if(E||this.land.hill){const g=this.h(t.x+f*.2,t.z+p*.2)-E,w=ot(1-g*.8,.65,1.12);f*=w,p*=w}}if(this.stakes.length&&!a.beast)for(const E of this.stakes){const g=Math.abs(t.x-E.x),w=Math.abs(t.z-E.z);g>3.3||w>1.3||(f*=a.horse?.3:.72,p*=a.horse?.3:.72,a.horse&&!(t.stk>this.t)&&t.mv>2.4&&(t.stk=this.t+2.5,this.hit(null,t,34+Math.min(t.run,14)*6,"spike",{fx:E.x,fz:E.z+Math.sign(E.z-t.z)*.5,wild:1}),t.run=0,t.stun=.5,t.vx*=.1,t.vz*=.1,E.hits=(E.hits||0)+1,this.emit("staked",{x:t.x,z:t.z,side:E.side,s})))}const A=Math.min(1,(a.horse?3.4:a.beast?2.2:9)*e);if(t.vx+=(f-t.vx)*A,t.vz+=(p-t.vz)*A,t.nx+=t.vx*e,t.nz+=t.vz*e,t.mv=ct(t.vx,t.vz),t.ph+=t.mv*e*(a.horse?1.25:a.beast?1.1:2.5),t.mv<.5?t.still+=e:t.still=0,a.charge&&(t.mv>a.speed*.55&&t.mel<=0&&h>.7&&!s.fear?t.run+=t.mv*e:t.mv<a.speed*.3&&(t.run=0)),i===null&&t.mv>.4&&(i=fe(t.vx,t.vz)),a.pike&&i!==null&&s.state!=="rout"&&(i=s.yaw+ot(ee(i-s.yaw),-.4,.4)),i!==null&&!a.fort){const E=ee(i-t.yaw),g=(a.horse?5:a.beast?2:a.pike?1.7:8)*e;t.yaw=ee(t.yaw+ot(E,-g,g))}t.nx=ot(t.nx,.5-this.hw,this.hw-.5),s.state!=="rout"&&(t.nz=ot(t.nz,-dt.hl+2,dt.hl-2))}apart(){const t=this.men,e=t.length,s=this.gs,a=this.gm;for(let h=0;h<e;h++){const o=t[this.tick&1?h:e-1-h];if(o.dead||o.out)continue;const r=o.x,n=o.z,i=o.u.r+2.2,d=i*i,f=ot((r-i+36)/xe|0,0,Ae-1),p=ot((r+i+36)/xe|0,0,Ae-1),A=ot((n-i+56)/xe|0,0,We-1),E=ot((n+i+56)/xe|0,0,We-1);for(let g=A;g<=E;g++)for(let w=s[f+g*Ae],M=s[p+1+g*Ae];w<M;w++){const _=a[w];if(_.id<=o.id||_.dead)continue;const C=_.x-r,T=_.z-n,G=C*C+T*T;if(!(G<d))continue;const L=o.u.r+_.u.r,Y=Math.sqrt(G);if(Y>=L)continue;const Z=_.side===o.side,D=o.s.state==="rout"||_.s.state==="rout"||o.s.fall||_.s.fall,J=(L-Y)*(Z?D?.1:.32:D?.3:.85),xt=o.u.mass*(o.plough>0?4:1)*(o.s.f==="d"?dt.deep[2]:1),$=_.u.mass*(_.plough>0?4:1)*(_.s.f==="d"?dt.deep[2]:1),Lt=$/(xt+$),Et=Y>.01?C/Y:.7,Xt=Y>.01?T/Y:.7;o.x-=Et*J*Lt,o.z-=Xt*J*Lt,_.x+=Et*J*(1-Lt),_.z+=Xt*J*(1-Lt)}}}facing(t,e,s){const a=e-t.x,h=s-t.z,o=ct(a,h)||1;return(Vt(t.yaw)*a+Qt(t.yaw)*h)/o}strike(t,e){const s=t.u;if(s.area){const a=t.x+Vt(t.yaw)*1.8,h=t.z+Qt(t.yaw)*1.8;let o=0;this.around(a,h,s.area,r=>{r.side!==t.side&&(o++,this.hit(t,r,s.dmg,s.kind,{knock:5}))}),this.emit("stomp",{x:a,z:h});return}if(!(!e||e.dead||e.out||ct(e.x-t.x,e.z-t.z)>(s.reach+Math.max(0,s.r-.95)+e.u.r)*1.4)){if(s.pike){const a=ct(e.x-t.x,e.z-t.z),h=this.hit(t,e,s.dmg*(a<2.3?.45:t.s.past||1),s.kind,{knock:a>2.3&&this.R()<dt.push?4.5:0});a>3.8&&(t.s.st.over+=h);return}this.hit(t,e,s.dmg,s.kind,{knock:s.cmd?4:0})}}impact(t,e){const s=t.u,a=e.u,h=this.facing(e,t.x,t.z),o=e.s.o==="hold"||e.still>.45;if(a.brace&&h>(a.pike?.82:.45)&&e.stun<=0){t.run=0,t.plough=0,t.vx*=.1,t.vz*=.1,t.stun=.55,t.kx=-Vt(t.yaw)*4,t.kz=-Qt(t.yaw)*4,t.s.st.braced++,this.hit(e,t,a.brace*(o?1:.5),"spike",{}),this.scare(t.s,5),this.emit("brace",{x:e.x,z:e.z,s:e.s,v:t.s}),e.atk=.5;return}if(a.fort){t.run=0,t.plough=0,t.vx*=.1,t.vz*=.1,t.stun=.5,this.scare(t.s,3),this.emit("crash",{x:e.x,z:e.z});return}if(a.beast){t.run=0,t.vx*=.2,t.vz*=.2;return}const r=ot(t.run/13,.5,1)*(this.mod.rain?dt.rain[2]:1)*(t.s.gal>0?1.5:1)*(t.s.chg||1)*(this.h(t.x,t.z)-this.h(e.x,e.z)>.8?1.2:1);t.aT=t.atk=.5,t.plough<=0&&(t.plough=.5,this.emit("charge",{x:e.x,z:e.z,s:t.s,v:e.s}),this.scare(e.s,s.charge/130*3.2)),e.s.st.charge++,this.hit(t,e,s.charge*r,s.kind,{knock:9,charge:1}),t.run*=.62,t.cd=Math.max(t.cd,.35)}hit(t,e,s,a,h){if(e.dead||e.out)return 0;const o=e.s,r=e.u,n=h.fx===void 0?t.x:h.fx,i=h.fz===void 0?t.z:h.fz,d=this.facing(e,n,i),f=d>.25?0:d>-.5?1:2,p=a==="arrow"||a==="bolt"||a==="jav"||a==="ball"||a==="rkt"||a==="pebble",A=a==="stone"||a==="fire",E=o.st;let g=s*(.86+this.R()*.28)*(a==="spike"?1:Ge[a][r.arm]);if(t&&!h.wild&&!h.charge&&a!=="spike"&&t.u.vs)for(const T in t.u.vs)(r.id===T||r[T])&&(g*=t.u.vs[T]);if(!p&&!A&&(g*=(f===2?1.65:f===1?1.25:1)*(r.pike&&f?1.3:1)),t&&!p){const T=this.h(t.x,t.z)-this.h(e.x,e.z);T>.5?g*=1.2:T<-.5&&(g*=.85)}t&&t.s.inAura&&!h.wild&&(g*=1.1),o.w&&(g*=1.4),t&&t.s.w&&!h.wild&&(g*=.5);const w=this.land.river&&hs(this.land,e.x,e.z);w&&(g*=1.3),a==="arrow"&&f===0&&o.eng>.2&&(g*=dt.mix),r.foot&&(o.wall>0?g*=.45:o.o==="hold"&&(g*=.8)),r.fort&&(g*=a==="cut"||a==="pierce"?.6:a==="stone"?2:1),e.pin&&!p&&!A&&(g*=1.3),r.soft&&!r.siege&&!p&&!A&&(g*=2),o.state==="rout"?g*=1.2:o.flee>0&&(g*=.5),o.f&&!p&&!A&&(g*=o.f==="d"?f?dt.deep[4]:dt.deep[3]:f?dt.wide[3]:dt.wide[2]),t&&t.s.pull>0&&!p&&!A&&(g*=dt.pull[5]),t&&t.s.sprung>this.t&&!p&&!A&&(g*=dt.spring[1]),a!=="spike"&&(g*=p||A?dt.slow[1]:dt.slow[0]),r.front&&f===0&&(g*=r.front);let M=p?r.block[1]:A||a==="spike"?0:r.block[0];r.dodge&&p?M=a==="rkt"||a==="ball"?.3:.66:f===1?M*=.45:f===2&&(M=0),h.charge&&(M*=.5),t&&t.u.breaks&&(M*=.35),a==="bolt"?M*=.82:a==="ball"&&(M*=.12),e.stun>0||e.pin||o.w?M=0:w&&(M*=.5),t&&t.u.hook&&!p&&!h.wild&&(r.horse?(this.R()<.3&&(e.stun=Math.max(e.stun,.6)),e.run=0):r.foot&&r.block[0]>.15&&!e.pin&&this.R()<t.u.hook&&(e.pin=1,o.pins=(o.pins||0)+1,t.s.st.hooked=(t.s.st.hooked||0)+1,M=0,this.emit("pin",{x:e.x,z:e.z,s:o})));let _=this.R()<M;if(_&&a==="jav"&&(e.pin=1,o.pins=(o.pins||0)+1,t&&t.s.st.pinned++,this.emit("pin",{x:e.x,z:e.z,s:o})),p&&!_?((o.t!=="shield"&&a!=="ball"&&this.cover(e,n,i)&&this.R()<(this.rolled?.92:.65)||Oe(this.land.wood,e.x,e.z)&&this.R()<.55)&&(_=!0),!_&&this.walls&&this.parapet(e.x,e.z,n,i,e.side)&&this.R()<(a==="bolt"||a==="ball"?.9:.78)&&(_=!0),_&&(g=0)):_&&(g*=p?.06:.14),_&&(e.guardT=.35,E.stopped+=s,this.R()<.4&&this.emit("block",{x:e.x,z:e.z,y:1.2*r.size,shot:p,board:r.block[0]>.3})),g<.5)return 0;if(h.knock&&!r.beast&&!r.fort&&o.wall<=0){const T=e.x-n,G=e.z-i,L=ct(T,G)||1,Y=h.knock/Math.sqrt(r.mass);(!_||h.charge)&&(e.kx+=T/L*Y,e.kz+=G/L*Y,e.stun=Math.max(e.stun,h.knock>6?.55:.25))}if(!_&&!h.knock&&!p&&!A&&r.foot&&g>1.5){const T=e.x-n,G=e.z-i,L=ct(T,G)||1,Y=(a==="crush"?3.4:1.9)/Math.sqrt(r.mass);e.kx+=T/L*Y,e.kz+=G/L*Y}g=Math.min(g,e.hp+20),e.hp-=g,e.fl=a==="fire"?Math.max(e.fl,.35):1,this.blood=this.t,E.took[a]=(E.took[a]||0)+g,E.first||(E.first=this.t),a!=="fire"&&(f===2&&!p?E.rear+=g:f===1&&!p&&(E.side+=g)),t&&((a!=="fire"||t.side!==e.side)&&(t.s.st.dealt+=g),E.from[t.s.id]=(E.from[t.s.id]||0)+g),!_&&a!=="fire"&&this.emit("hit",{x:e.x,z:e.z,y:(r.horse?2:r.beast?2.6:1.3)*r.size,kind:a,big:g>60,pos:f,side:e.side});let C=g/(o.n0*(o.u.mate?Pt[o.u.mate].hp:o.u.hp))*100;return!p&&!A&&!h.charge&&(C*=f===2?2:f===1?1.3:1,f===2&&o.state!=="rout"&&(E.flanks++,E.flanks===5&&this.emit("flanked",{s:o}))),o.f&&(C*=o.f==="d"?dt.deep[0]:f&&!p?dt.wide[1]:dt.wide[0]),a==="stone"?C*=1.4:a==="ball"?C*=1.35:(a==="rkt"||a==="fire")&&(C*=1.5),e.hp<=0&&this.kill(e,t,a),this.scare(o,C),g}fenced(t,e){for(const s of this.stakes){const a=e.cz-t.cz;if((s.z-t.cz)*(s.z-e.cz)>=0||Math.abs(a)<1)continue;const h=t.cx+(e.cx-t.cx)*(s.z-t.cz)/a;if(Math.abs(h-s.x)<4.2)return!0}return!1}cover(t,e,s){const a=e-t.x,h=s-t.z,o=ct(a,h)||1;for(const r of this.sq){if(r.t!=="shield"&&!r.u.fort&&!r.u.roll||r.side!==t.side||r.n<(r.u.fort||r.u.roll?1:3)||r.state==="rout"||r.pins>r.n*.6)continue;const n=r.cx-t.x,i=r.cz-t.z,d=(n*a+i*h)/o;if(d>.5&&d<8.5&&Math.abs(n*h-i*a)/o<3.6)return this.rolled=!!r.u.roll,!0}return!1}kill(t,e,s){if(t.doom&&s!=="blade")return;t.dead=!0,t.dt=0,t.s.st.lost++,t.hp=0,e&&(t.fx=t.x-e.x,t.fz=t.z-e.z,e.side!==t.side&&(e.s.st.kills++,t.u.horse&&e.s.st.horseKills++,e.s.cour<e.s.cour0&&(e.s.cour+=t.u.soft?2.5:1))),this.emit("dead",{x:t.x,z:t.z,m:t,kind:s});const a=t.s;if(t===a.lead&&(a.u.cmd||a.t==="banner")){this.emit(a.u.cmd?"fallen":"flagdown",{s:a});for(const h of this.sq)h.side===a.side&&h!==a&&h.n&&(a.u.cmd||ct(h.cx-a.cx,h.cz-a.cz)<13)&&this.scare(h,a.u.cmd?20:9);if(a.u.cmd&&a.side&&this.mod.king&&!this.over){this.emit("headless",{});for(const h of this.sq)h.side&&h.n&&h!==a&&h.state!=="rout"&&(h.state="rout",h.routT=0,h.shoot=!1,h.rallied=9);this.side[1].fallen=this.t,this.end(0)}a.u.cmd&&(this.side[a.side].fallen=this.t,a.u=Object.assign({},a.u,{cmd:0,aura:0}),a.cour=25)}}fire(t,e){const s=t.u,a=e.tgt;let h=null;if(s.salvo){t.cd=s.load,t.aT=t.atk=.5,e.ammo--,this.salvos.push({a:t,side:t.side,x:a.cx+a.vx*1.1,z:a.cz+a.vz*1.1,t:0,n:0}),this.emit("salvo",{x:t.x,z:t.z,s:e}),this.startle(a.cx,a.cz,t.side,13,5);return}for(let E=0;E<4&&!h;E++){const g=a.men[this.R()*a.men.length|0];!g.dead&&!g.out&&(h=g)}if(!h)return;t.cd=s.load*(.9+this.R()*.2)*(e.thr?1.6:1)*(e.fed>this.t?dt.fed[1]:1),t.aT=t.atk=.5,e.ammo-=1/e.n0;const o=ct(h.x-t.x,h.z-t.z),r=o/s.pv,n=this.wind&&dt.wind[s.sk]?1+dt.wind[s.sk]*.8*this.tail(t.z,h.z,o):1,i=()=>(this.R()+this.R()+this.R()-1.5)*1.15,d=s.acc*(.45+o*.045)*(e.thr?1.7:1);let f=h.x+h.vx*r*.85+i()*d,p=h.z+h.vz*r*.85+i()*d;const A=this.h(t.x,t.z)+(s.horse?2.6:s.fort?2.3:s.pierce?1.5:s.siege?4:1.5*s.size);s.sk==="pot"&&(f+=(h.x-t.x)/o*1.1,p+=(h.z-t.z)/o*1.1),s.bang&&(t.cd=s.load*(.985+this.R()*.04),this.startle(a.cx,a.cz,t.side,10,.18)),this.pr.push({k:s.sk,side:t.side,a:t,x0:t.x,z0:t.z,y0:A,x1:f,z1:p,y1:this.h(f,p)+(s.siege&&!s.fort&&!s.pierce||s.sk==="pot"?.2:.9),t:0,T:r,arc:o*s.arc,dmg:s.shot*n*(this.mod.rain&&(s.sk==="arrow"||s.sk==="bolt")?dt.rain[1]:1),sp:s.splash||0}),this.emit("shoot",{x:t.x,z:t.z,y:A,kind:s.sk,yaw:t.yaw})}fly(t){for(let e=this.pr.length-1;e>=0;e--){const s=this.pr[e];if(s.t+=t,s.t<s.T)continue;if(this.pr.splice(e,1),s.sp){let o=0;if(this.around(s.x1,s.z1,s.sp,(r,n,i)=>{const d=ct(n,i);o++,r.side!==s.side&&r.s.st.stone++,this.hit(s.a,r,s.dmg*(1-d/s.sp*.55),"stone",{fx:s.x1,fz:s.z1,knock:8,wild:1})}),this.walls){for(const r of this.walls)if(r.side===1-s.side&&Math.abs(s.z1-r.z)<s.sp)for(const n of r.P)!n.open&&Math.abs(s.x1-n.x)<n.w+.6&&this.batter(r,n,s.dmg*dt.wall[3],s.a)}this.emit("boom",{x:s.x1,z:s.z1,n:o});continue}if(s.k==="dart"){this.skewer(s);continue}if(s.k==="pot"){if(this.walls){for(const o of this.walls)if(o.side===1-s.side&&Math.abs(s.z1-o.z)<2.6)for(const r of o.P)r.gate&&!r.open&&Math.abs(s.x1-r.x)<r.w+1&&this.batter(o,r,dt.wall[4],s.a)}this.around(s.x1,s.z1,1.8,o=>{const r=this.hit(s.a,o,s.dmg,"fire",{fx:s.x1,fz:s.z1,wild:1});s.a.s.st[o.side===s.side?"own":"burnt"]+=r}),this.fires.push({x:s.x1,z:s.z1,t:0,T:6.5,r:1.9,side:s.side,a:s.a}),this.emit("flames",{x:s.x1,z:s.z1});continue}let a=null,h=9;if(this.around(s.x1,s.z1,2.6,(o,r,n)=>{if(o.side===s.side)return;const i=ct(r,n)-o.u.r;i<.42&&i<h&&(h=i,a=o)}),s.k==="rkt"&&this.emit("pop",{x:s.x1,z:s.z1}),a){const o=this.hit(s.a,a,s.dmg,s.k,{fx:s.x0,fz:s.z0});s.k==="rkt"&&(s.a.s.st.rkt+=o)}else{if(s.k==="ball"||s.k==="rkt")continue;this.emit("stick",{x:s.x1,z:s.z1,dx:s.x1-s.x0,dz:s.z1-s.z0,id:s.k})}}}lurk(t,e){let s=t.o!=="hold"&&t.o!=="reserve"&&t.o!=="guard",a=null,h=dt.spring[0];for(const o of e){const r=ct(o.cx-t.cx,o.cz-t.cz);(r<4.8||r<h&&!o.u.cmd&&(o.eng>.2||o.shoot||r<10&&Vt(o.yaw)*(t.cx-o.cx)+Qt(o.yaw)*(t.cz-o.cz)<r*.15))&&(h=r,a=o)}return!a&&!s?(t.wait=0,!0):!s&&h>4.8&&(t.wait=(t.wait||0)+1)<5?!0:(t.hid=0,t.o="advance",t.leap=this.t+8,t.rush=this.t+5,a&&(t.aid={e:a,t:this.t+7}),this.emit("spring",{s:t,side:t.side,x:t.cx,z:t.cz}),!1)}fright(t,e){t.leap=0,t.sprung=this.t+dt.spring[3];let s=0;for(const a of e)ct(a.cx-t.cx,a.cz-t.cz)<7&&(s++,a.mess=Math.max(a.mess,dt.spring[4]),this.scare(a,dt.spring[2]));t.st.sprung=s,this.emit("fright",{s:t,side:t.side,x:t.cx,z:t.cz,n:s})}getoff(t){const e=Pt[t.u.dis],s=t.u.dmg/Pt[t.t].dmg,a=t.u.hp/Pt[t.t].hp,[h,o,r]=e.form,n=t.men.length,i=Math.ceil(n/h);this.side[t.side].cmd&&this.side[t.side].cmd.t==="kaze"&&(t.spd/=1.15),t.chg=0,t.u=Object.assign({},e,{cost:t.u.cost,dmg:e.dmg*s,hp:e.hp*a}),t.men.forEach((d,f)=>{const p=f/h|0,A=Math.min(h,n-p*h);d.u=t.u,d.hp*=t.u.hp/d.hp0,d.hp0=t.u.hp,d.a=(f%h-(A-1)/2)*o,d.b=((i-1)/2-p)*r,d.run=0,d.vx*=.2,d.vz*=.2,d.dead||(d.stun=Math.max(d.stun,.5))}),t.o==="flank"&&(t.o="advance",t.wp=null),t.fear=0,t.via=null,t.viaT=0,t.gal=0,t.ax=t.cx,t.az=t.cz,this.emit("getoff",{s:t,side:t.side,x:t.cx,z:t.cz})}supply(t){for(const e of this.sq)if(e.side===t.side&&e.n&&e.state==="ok"&&e.u.range&&ct(e.cx-t.cx,e.cz-t.cz)<t.u.supply){e.fed=this.t+.6;const s=Math.min(e.u.ammo-e.ammo,e.u.ammo*dt.fed[0]);s>0&&e.u.sk!=="jav"&&(e.ammo+=s,t.st.fed=(t.st.fed||0)+s*e.n)}}file(t,e,s,a,h){const o=s-t,r=a-e,n=ct(o,r)||1,i=[];for(const d of this.men){if(d.dead||d.out||d.side===h||d.s.hid)continue;const f=d.x-t,p=d.z-e,A=(f*o+p*r)/n;A>n-2.2&&A<n+dt.dart[0]&&Math.abs(f*r-p*o)/n<d.u.r+dt.dart[1]&&i.push([A,d])}return i.sort((d,f)=>d[0]-f[0]||d[1].id-f[1].id)}aimLine(t,e,s){if(t.ammo<=0)return!1;let a=null,h=0;for(const o of e){const r=ct(o.cx-t.cx,o.cz-t.cz);if(r>t.range||r<3||this.land.night&&r>dt.dark[0]&&!this.lit(o.cx,o.cz)||this.walls&&this.parted(t.cx,t.cz,o.cx,o.cz)||this.between(t,o,s.filter(i=>!i.hid),2.3,1))continue;let n=0;for(const[,i]of this.file(t.cx,t.cz,o.cx,o.cz,t.side))n+=i.u.beast?5:i.u.horse?1.6:i.u.arm==="heavy"?1.5:1;o===t.mark&&(n+=50),o===t.tgt&&(n+=.6),n-=r*.02,n>h&&(h=n,a=o)}return a&&(t.tgt=a),!!a}skewer(t){let e=t.dmg,s=0;const a=t.x1-t.x0,h=t.z1-t.z0,o=ct(a,h)||1;let r=o;for(const[n,i]of this.file(t.x0,t.z0,t.x1,t.z1,t.side)){if(e<25)break;const d=this.hit(t.a,i,e,"bolt",{fx:t.x0,fz:t.z0,knock:7,dart:1});s++,r=n,e=i.u.beast||i.u.siege?0:e*dt.dart[2]-(d?0:20)}t.a.s.st.skewer=Math.max(t.a.s.st.skewer||0,s),this.emit("skewer",{x0:t.x1,z0:t.z1,x:t.x0+a/o*(r+1.5),z:t.z0+h/o*(r+1.5),n:s,side:t.side})}wits(t,e,s,a){if((t.tricks||0)>=t.brain||this.t<6)return!1;for(const h of s)if(!(h.eng<.25||h.st.pulled||!(h.cour<h.cour0*.5||h.n<h.n0*.6))&&(this.swap(h)||t.brain>1&&s.some(o=>o!==h&&o.o==="hold"&&ct(o.cx-h.cx,o.cz-h.cz)<13)&&this.pull(h)))return t.tricks=(t.tricks||0)+1,a(h,"back"),!0;return!1}startle(t,e,s,a,h){for(const o of this.sq)if(o.side!==s&&o.n&&o.state!=="rout"&&!o.u.fort&&ct(o.cx-t,o.cz-e)<a)if(o.u.horse||o.u.beast){o.jump<=0&&(this.emit("jump",{s:o}),this.sq.find(r=>r.side===s&&r.u.bang).st.shy++),o.jump=1.6;for(const r of o.men)r.run=0;this.scare(o,h*(o.u.beast?2.2:1.5))}else this.scare(o,h)}burn(t){for(const e of this.fires)e.t+=t,this.wind&&(e.z-=this.wind*t*1.2);if(this.fires=this.fires.filter(e=>e.t<e.T),!(this.tick%6)){for(const e of this.fires)this.around(e.x,e.z,e.r+.3,s=>{if(s.burn===this.tick)return;s.burn=this.tick;const a=this.hit(e.a,s,3.2,"fire",{fx:e.x,fz:e.z,wild:1});e.a.s.st[s.side===e.side?"own":"burnt"]+=a});for(const e of this.sq)if(e.n&&(e.u.horse||e.u.beast)&&e.state!=="rout"){for(const s of this.fires)if(ct(e.cx-s.x,e.cz-s.z)<7){e.jump<=0&&this.emit("jump",{s:e}),e.jump=Math.max(e.jump,.5),this.scare(e,e.u.beast?2.3:.6);break}}}}barrage(){for(const t of this.salvos){const e=t.a.u;for(t.t+=1/30;t.n<e.salvo&&t.n<t.t*42;){t.n++;const s=this.R()*6.283,a=Math.sqrt(this.R())*e.wide,h=t.x+Qt(s)*a,o=t.z+Vt(s)*a,r=ct(h-t.a.x,o-t.a.z);this.pr.push({k:"rkt",side:t.side,a:t.a,x0:t.a.x+(this.R()-.5)*1.6,z0:t.a.z,y0:this.h(t.a.x,t.a.z)+2.6,x1:h,z1:o,y1:this.h(h,o)+.6,t:0,T:r/e.pv*(.9+this.R()*.25),arc:r*e.arc,dmg:e.shot,sp:0})}}this.salvos=this.salvos.filter(t=>t.n<t.a.u.salvo&&!t.a.dead)}aimCrowd(t,e){let s=null,a=0;const h=Math.max(7,17-this.t*.25);for(const o of e){const r=ct(o.cx-t.cx,o.cz-t.cz);if(r>t.range||r<t.u.minr||this.land.night&&r>dt.dark[0]&&!this.lit(o.cx,o.cz))continue;let n=r>30?-3:0;this.around(o.cx,o.cz,t.u.wide,i=>{i.side!==t.side&&i.s.state!=="rout"&&(n+=i.u.arm==="heavy"?.4:i.s.t==="shield"?.5:1)}),n>a&&(a=n,s=o)}return s&&a>=h?(t.tgt=s,!0):!1}mend(t,e){const s=t.u.heal;for(const a of t.men){if(a.dead||a.out||a.mel>0||(a.hl-=e,a.hl>0))continue;if(a.hl=.6,a.hc++,a.hc%2===0&&this.lift(t,a,s)){a.hl=2.4,a.aT=a.atk=.5;continue}let h=null,o=.82;if(this.around(a.x,a.z,s,r=>{if(r.side!==a.side||r===a||r.u.siege||r.u.beast||r.s.state==="rout")return;const n=r.hp/r.hp0;n<o&&(o=n,h=r)}),h){const r=Math.min(Math.max(24,h.hp0*.16),h.hp0-h.hp);h.hp+=r,t.st.healed+=r,a.hl=1.7,a.aT=a.atk=.5,this.emit("heal",{x:h.x,z:h.z})}else this.lift(t,a,s)&&(a.hl=2.4,a.aT=a.atk=.5)}}lift(t,e,s){if(t.back>=12)return!1;let a=null,h=1;for(const r of this.sq)if(r.side===t.side&&r!==t&&r.n>0&&r.n<r.n0&&r.state==="ok"&&!r.u.siege&&!r.u.beast&&r.u.cmd===Pt[r.t].cmd&&ct(r.cx-e.x,r.cz-e.z)<s+2){const n=r.n/r.n0;n<h&&(h=n,a=r)}const o=a&&a.men.find(r=>r.dead&&r.out&&!r.fled&&r!==a.lead||r.dead&&r.out&&!r.fled&&a.t==="banner");return o?(o.dead=o.out=!1,o.dt=0,o.hp=o.hp0*.5,o.x=o.px=o.nx=a.cx*.6+e.x*.4,o.z=o.pz=o.nz=a.cz*.6+e.z*.4,o.vx=o.vz=o.kx=o.kz=o.run=o.mel=o.plough=0,o.stun=.7,o.foe=o.sk=null,o.yaw=o.pyaw=a.yaw,a.st.lost--,a.n++,a.cour=Math.min(a.cour0,a.cour+3),t.back++,t.st.saved++,this.emit("stand",{x:o.x,z:o.z}),!0):!1}ready(t){const e=this.side[t];return!!(e.cmd&&e.skill&&e.cd<=0&&!e.fallen&&!this.over)}skill(t,e,s){const a=this.side[t];if(!this.ready(t))return!1;a.cd=ce[a.skill].cd,a.uses++;const h=this.sq.filter(o=>o.side===t&&o.n);if(a.skill==="rally")for(const o of h)o.state==="rout"&&!o.u.beast?this.turn(o,40):o.cour=Math.min(o.cour0+10,o.cour+30),o.buffC=2;if(a.skill==="wall")for(const o of h)o.u.foot&&o.state!=="rout"&&(o.wall=7,o.cour+=8);if(a.skill==="gallop"){for(const o of h)if(o.u.horse&&o.state!=="rout"){this.release(o),o.o==="lead"&&(o.o="advance"),o.gal=6,o.ammo=o.u.kite?o.ammo:0;for(const r of o.men)r.run=Math.max(r.run,5),r.stun=0}}if(a.skill==="rain"){if(e===void 0){const o=this.cluster(t);e=o.x,s=o.z}this.rains.push({side:t,x:e,z:s,t:0,n:0,a:a.cmd.lead})}return this.emit("skill",{side:t,skill:a.skill,x:e,z:s}),!0}cluster(t){let e={x:0,z:0,q:0};for(const s of this.sq)if(s.side!==t&&s.n&&s.state!=="rout"){let a=0;const h=s.cx+s.vx*1.4,o=s.cz+s.vz*1.4;this.around(s.cx,s.cz,6,r=>{r.side!==t&&(a+=(r.u.arm==="heavy"?.3:r.u.arm==="none"?1.5:1)*(r.s.t==="shield"?.3:1))}),a>e.q&&(e={x:h,z:o,q:a})}return e}skills(t){for(const e of this.rains)for(e.t+=t;e.n<84&&e.n<e.t*28;){e.n++;const s=this.R()*6.283,a=Math.sqrt(this.R())*6.8,h=e.x+Qt(s)*a,o=e.z+Vt(s)*a,r=e.side?-1:1;this.pr.push({k:"arrow",side:e.side,a:e.a,x0:h+(this.R()-.5)*6,z0:o+r*22,y0:34,x1:h,z1:o,y1:this.h(h,o)+.9,t:0,T:.75,arc:0,dmg:40,sp:0})}this.rains=this.rains.filter(e=>e.n<84);for(const e of[0,1]){const s=this.side[e];if(s.cd>0&&(s.cd-=t),!s.auto||!this.ready(e)||this.tick%12)continue;const a=this.sq.filter(o=>o.side===e&&o.n&&o.state!=="rout"&&!o.u.cmd),h=a.filter(o=>o.eng>.2).length;if(s.brain){this.moment(e,s,a,h)&&this.skill(e);continue}if(s.skill==="rally"){const o=this.sq.filter(n=>n.side===e&&n.n&&n.state==="rout"&&!n.u.beast).length,r=a.filter(n=>n.cour<n.cour0*.4).length;(o>=2||o+r>=3||o&&this.t>40)&&this.skill(e)}s.skill==="wall"&&a.filter(o=>o.u.foot&&o.eng>.25).length>=Math.min(3,a.length)&&this.skill(e),s.skill==="gallop"&&a.some(o=>o.u.horse&&!o.w&&o.nd<17&&o.eng<.3)&&this.t>3&&this.skill(e),s.skill==="rain"&&this.cluster(e).q>=9&&this.skill(e)}for(const e of[0,1])this.side[e].feint&&this.tick%15===0&&this.sq.filter(s=>s.side===e&&s.eng>.25&&this.backs(s)).length>=2&&(this.side[e].lock=(this.side[e].lock||0)+1,this.side[e].lock>5&&this.fallBack(e));if(this.tick%15===0){for(const e of[0,1])if(this.side[e].auto&&!this.side[e].brain&&this.sq.some(a=>a.side===e&&a.eng>.4)&&(this.side[e].lockT=this.side[e].lockT||this.t,this.t-this.side[e].lockT>4))for(const a of this.sq)a.side===e&&this.release(a)}}egg(t,e,s,a){const[h,o]=Je(t,e,s),r={solo:a.solo?1:0,side:t,c:e,r:s,m:a.solo?"calm":"sit",t:0,n:0,v:0,beat:3,x:h,z:o,h:0,yaw:t?0:Math.PI,pitch:0,roll:0,ph:0,wa:0,fold:1,legs:1,neck:0};for(const n of as)r["_"+n]=r[n];this.drgs.push(r)}prey(t){return this.sq.filter(e=>e.side!==t.side&&e.n&&e.state!=="rout"&&!e.u.cargo)}wyrm(t,e){for(const i of as)t["_"+i]=t[i];const s=i=>{t.m=i,t.t=0},a=(i,d,f)=>{const p=d-t[i],A=f*e;t[i]+=p>A?A:p<-A?-A:p},h=(i,d)=>this.emit("dragon",Object.assign({w:i,d:t,x:t.x,z:t.z},d)),o=9.5,r=(i,d,f)=>{const p=ee(fe(i-t.x,d-t.z)-t.yaw),A=f*e,E=ot(p,-A,A);return t.yaw=ee(t.yaw+E),a("roll",ot(-E/e*.34,-.85,.85),2.6),Math.abs(p)};t.t+=e,t.fire=0;const n=Math.floor(t.ph/6.283185307);if(t.ph+=e*t.beat,t.wa>.4&&t.h>1&&Math.floor(t.ph/6.283185307)>n&&h("flap"),t.m==="sit"){if(t.t>.8){s("wake"),h("roar",{big:1});for(const i of this.prey(t))i.cour=Math.max(12,i.cour-12)}}else if(t.m==="wake")t.beat=4.2,a("fold",0,2.2),a("neck",-1,3.4),a("wa",.42,1.6),t.t>2.1&&(s("rise"),h("off"));else if(t.m==="rise"){t.beat=9,a("fold",0,3),a("wa",1,4),a("neck",0,2.4),t.t>.25&&a("legs",0,1.8);const i=ot(t.t/1.25,0,1);t.h=o*i*i*(3-2*i),a("pitch",t.t<.8?-.4:0,1.6),a("v",15,13),a("roll",0,2),t.t>1.25&&this.scheme(t)}else if(t.m==="near")t.beat=6.2,a("v",r(t.wx,t.wz,3.4)>.9?15:25,22),a("h",o,5),a("pitch",0,1),a("neck",0,2),a("wa",.62,2),(ct(t.wx-t.x,t.wz-t.z)<6||t.t>3.4)&&(s("burn"),h("breath"));else if(t.m==="burn"){const i=(t.x-t.ax)*t.ux,d=i+8.5;for(t.beat=4.4,a("wa",.34,2),a("h",7.2,4),a("v",21,10),a("neck",d>-7&&d<t.L+3?1:0,4.5),a("pitch",.1,.8),r(t.x+t.ux*9,t.az,3.4),t.fire=d>-4&&d<t.L+2?1:0;t.nf<=d&&t.nf<=t.L;)this.blaze1(t.ax+t.ux*t.nf,t.az+(this.R()-.5)*1.6,t.side,1.9+this.R()*.7,3.4+this.R()*1.5),t.nf+=2.1;(i>t.L+3||t.t>4.5)&&(s("climb"),h("flap"))}else if(t.m==="climb")t.beat=7.5,a("wa",.85,3),a("neck",0,3),a("h",o,6),a("pitch",-.14,.9),a("roll",0,2),t.t>.5&&this.scheme(t);else if(t.m==="dive"){const i=ct(t.wx-t.x,t.wz-t.z);t.beat=5,a("v",r(t.wx,t.wz,i>9?4.2:2.4)>.8?12:27,34),i<19&&(a("h",Math.max(0,(i-2)*.52),30),a("pitch",i>7?.34:-.3,4),a("wa",i>8?.12:1,5),a("fold",i>8?.34:0,4),a("legs",i<12?1:0,4),a("neck",.35,3)),(i<2.6||t.t>4.2)&&(t.h=0,t.v=0,s("stand"),t.k=0,h("slam"),this.storm(t,7.2,15))}else if(t.m==="stand"){t.v=0,a("roll",0,4),a("pitch",0,3),a("fold",0,5),a("legs",1,5),a("wa",.55,3),t.beat=6,a("neck",t.t>.45&&t.t<1.7?-1:0,5);const i=this.prey(t).sort((d,f)=>ct(d.cx-t.x,d.cz-t.z)-ct(f.cx-t.x,f.cz-t.z))[0];if(i){const d=ee(fe(i.cx-t.x,i.cz-t.z)-t.yaw);t.yaw=ee(t.yaw+ot(d,-2.2*e,2.2*e))}t.k===0&&t.t>.5&&(t.k=1,h("roar")),t.k===1&&t.t>1.15&&(t.k=2,h("sweep"),this.storm(t,8.6,17)),t.t>1.9&&(!this.over&&this.prey(t).length?(s("rise"),h("off")):s("lord"))}else if(t.m==="home"){const i=ct(t.wx-t.x,t.wz-t.z);r(t.wx,t.wz,i>8?3:1.4),t.beat=6,a("wa",.8,2),a("v",ot(i*1.5,5,20),18),i<15&&(a("h",Math.max(0,(i-1.5)*.6),12),a("legs",1,2),a("pitch",i>6?.1:-.25,1.4)),(i<2||t.t>5)&&(t.h=0,t.v=0,s("lord"),h("land"))}else t.m==="lord"&&(t.v=0,a("roll",0,3),a("pitch",0,2),a("legs",1,4),a("fold",t.t>2.4?.75:0,1.6),a("wa",t.t<1?.5:.16,2),t.beat=3,a("neck",t.t>.3&&t.t<2?-1:-.25,3.4),t.t>.4&&!t.sung&&(t.sung=1,h("roar",{last:1})),!this.over&&t.t>2.2&&this.prey(t).length&&(s("rise"),h("off")));t.x+=Vt(t.yaw)*t.v*e,t.z+=Qt(t.yaw)*t.v*e}scheme(t){const e=this.over?[]:this.prey(t);if(t.n++,t.t=0,!e.length){t.m="home",t.wx=this.drgs.length<2?0:t.side?11:-11,t.wz=t.side?4:-4;return}let s=null,a=0;for(const d of e){let f=0;for(const p of e){const A=ct(p.cx-d.cx,p.cz-d.cz);A<11&&(f+=(1-A/16)*p.n/p.n0)}f>a&&(a=f,s=d)}if(t.n%2===0||e.length<2){t.m="dive",t.wx=ot(s.cx,-24,24),t.wz=ot(s.cz,-38,38);return}let h=e[0];for(const d of e)d.cz*d.fwd>h.cz*h.fwd&&(h=d);let o=99,r=-99,n=0,i=0;for(const d of e)(h.cz-d.cz)*h.fwd<6&&(o=Math.min(o,d.cx),r=Math.max(r,d.cx),n+=d.cz,i++);o=Math.max(-26,o-4),r=Math.min(26,r+4),t.ux=Math.abs(t.x-o)<Math.abs(t.x-r)?1:-1,t.ax=t.ux>0?o:r,t.az=ot(n/i+h.fwd*2.8,-40,40),t.L=r-o,t.nf=0,t.m="near",t.wx=t.ax-t.ux*12,t.wz=t.az}blaze1(t,e,s,a,h){this.flames.length>70&&this.flames.shift(),this.flames.push({x:t,z:e,r:a,t:0,T:h,k:this.R()}),this.emit("blaze",{x:t,z:e});for(const o of this.sq)o.side!==s&&o.n&&o.state!=="rout"&&!o.u.siege&&!o.u.fort&&ct(o.cx-t,o.cz-e)<8&&(o.rallied=9,this.rout(o));for(const o of this.men)o.side!==s&&!o.dead&&!o.out&&(o.u.siege||o.u.fort)&&ct(o.x-t,o.z-e)<a+4&&this.wreck(o);this.stakes.length&&(this.stakes=this.stakes.filter(o=>o.side===s||ct(o.x-t,o.z-e)>a+3))}wreck(t){this.kill(t,null,"blaze"),this.flames.push({x:t.x,z:t.z,r:1.9,t:0,T:9,k:this.R(),w:1}),this.emit("wreck",{x:t.x,z:t.z})}storm(t,e,s){for(const a of this.men){if(a.side===t.side||a.dead||a.out)continue;const h=a.x-t.x,o=a.z-t.z,r=ct(h,o)||.1;if(r>e)continue;if(a.u.siege||a.u.fort){this.wreck(a);continue}const n=(1.3-r/e)*(a.u.mass>4?.3:1),i=7+this.R()*6;this.kill(a,null,"gust"),a.fx=h,a.fz=o,a.toss={x:h/r*i*n,z:o/r*i*n,y:(3+this.R()*4.5)*n,T:.7+this.R()*.4}}for(const a of this.sq)a.side!==t.side&&a.n&&a.state!=="rout"&&!a.u.siege&&!a.u.fort&&ct(a.cx-t.x,a.cz-t.z)<s&&(a.rallied=9,this.rout(a))}solo(t,e){for(const o of as)t["_"+o]=t[o];if(t.t+=e,!this.over)for(const o of this.sq)o.side!==t.side&&o.n&&o.state==="ok"&&o.cour<30&&(o.cour=30);const s=o=>{t.m=o,t.t=0},a=(o,r)=>this.emit("blade",Object.assign({w:o,d:t,x:t.x,z:t.z},r)),h=12.5;if(t.m==="calm")t.t>1&&(s("draw"),a("draw",{big:1}));else if(t.m==="draw")t.t>1.25&&this.plot(t);else if(t.m==="dash"){const o=Math.min(1,t.t/t.T);t.x=t.x0+(t.wx-t.x0)*o,t.z=t.z0+(t.wz-t.z0)*o,o===1&&s("hold")}else if(t.m==="hold")t.t>t.H&&this.plot(t);else if(t.m==="coil")t.yaw=ee(t.yaw+ot(ee(fe(t.wx-t.x,t.wz-t.z)-t.yaw),-12*e,12*e)),t.t>.42&&(s("leap"),t.x0=t.x,t.z0=t.z,a("leap"));else if(t.m==="leap"){const o=Math.min(1,t.t/.72),r=1-(1-o)*(1-o),n=Math.min(1,t.t/1.1);t.h=h*r,t.x=t.x0+(t.wx-t.x0)*.8*n,t.z=t.z0+(t.wz-t.z0)*.8*n,t.t>1.1&&(s("drop"),t.x0=t.x,t.z0=t.z,a("dive"))}else if(t.m==="drop"){const o=Math.min(1,t.t/.2);t.h=h*(1-o*o),t.x=t.x0+(t.wx-t.x0)*o,t.z=t.z0+(t.wz-t.z0)*o,o===1&&(t.h=0,s("hold"),t.H=.95,t.low=1,this.burst(t,7.2),a("land"))}else if(t.m==="duel")this.duel(t,e);else if(t.m==="gone"){const o=t.Q;for(;t.q<o.length&&t.t>.3+t.Qs*t.q;){const r=t.q?o[t.q-1]:[t.x0,t.z0],n=o[t.q],i=ct(n[0]-r[0],n[1]-r[1])||1,d=(n[0]-r[0])/i*4,f=(n[1]-r[1])/i*4;a("cut",{x0:t.q?r[0]-d:r[0],z0:t.q?r[1]-f:r[1],x1:n[0]+d,z1:n[1]+f,x:n[0],z:n[1]}),t.q++}if(t.t>.6+t.Qs*o.length){s("back"),t.x=t.bx,t.z=t.bz,t.yaw=t.side?Math.PI:0;for(const r of as)t["_"+r]=t[r];a("back")}}else t.m==="back"&&(!t.k&&t.t>1.02&&(t.k=1,a("slide")),t.k===1&&t.t>2.5&&(t.k=2,a("sheath")),t.t>3.9&&this.plot(t))}plot(t){const e=this.over?[]:this.prey(t).filter(w=>w.men.some(M=>!M.dead&&!M.out&&!M.doom)),s=w=>{t.m=w,t.t=0,t.x0=t.x,t.z0=t.z},a=(w,M)=>this.emit("blade",Object.assign({w,d:t,x:t.x,z:t.z},M));if(t.low=0,!e.length){s("end");return}const h=++t.n,o=e.reduce((w,M)=>w+M.men.filter(_=>!_.dead&&!_.out&&!_.doom).length,0);if(h===1&&(t.all=o),h===1||h===3){const w=Math.max(2,Math.round(t.all*(h===1?.66:.34)));t.goal=w,t.lim=h===1?7:6.8,t.beat=ot(t.lim/Math.max(1,o-w),.21,.55),t.e=null,t.hits=0,t.vx=t.vz=0,s("duel");return}if(h===2){let w=e[0],M=0;for(const _ of e){let C=0;for(const T of e)ct(T.cx-_.cx,T.cz-_.cz)<8&&(C+=T.n);C>M&&(M=C,w=_)}t.wx=ot(w.cx,-26,26),t.wz=ot(w.cz,-42,42),s("coil"),a("coil");return}const r=[];let n=t.x,i=t.z;for(;e.length;){let w=0,M=1e9;e.forEach((C,T)=>{const G=ct(C.cx-n,C.cz-i);G<M&&(M=G,w=T)});const _=e.splice(w,1)[0];r.push([_.cx,_.cz,_]),n=_.cx,i=_.cz}t.Qs=Math.min(.12,1.4/r.length);const d=.6+t.Qs*r.length+2.95;for(const w of this.men)w.side===t.side&&!w.dead&&(w.stun=Math.max(w.stun,d));let f=0,p=t.side?99:-99;for(const w of r){f+=w[0]/r.length,p=t.side?Math.min(p,w[1]):Math.max(p,w[1]);const M=w[2].men.filter(_=>!_.dead&&!_.out&&!_.doom);for(const _ of M)_.doom=1,_.stun=d+.2;this.cuts.push({t:d+this.R()*.12,L:M,dx:0,dz:t.side?-1:1,x:w[0],z:w[1],big:1})}let A=r[0],E=0;for(const w of r){let M=0;for(const _ of r)ct(_[0]-w[0],_[1]-w[1])<11&&(M+=_[2].n);M>E&&(E=M,A=w)}const g=r.filter(w=>ct(w[0]-A[0],w[1]-A[1])<11);f=g.reduce((w,M)=>w+M[0],0)/g.length,p=t.side?Math.min(...g.map(w=>w[1])):Math.max(...g.map(w=>w[1])),t.Q=r,t.q=t.k=0,t.bx=ot(f,-22,22),t.bz=ot(p+(t.side?-7.5:7.5),-42,42),s("gone"),a("gone")}duel(t,e){const s=(w,M)=>this.emit("blade",Object.assign({w,d:t,x:t.x,z:t.z},M)),a=w=>!w.dead&&!w.out&&!w.doom&&w.s.state!=="rout"&&!w.s.u.cargo;for(const w of this.men){if(w.side===t.side||!a(w)||w.u.siege||w.u.fort)continue;const M=t.x-w.x,_=t.z-w.z,C=ct(M,_);C>6.5||(w.stun=Math.max(w.stun,.12),w.yaw=ee(w.yaw+ot(ee(fe(M,_)-w.yaw),-9*e,9*e)),C<3.4&&w!==t.e&&this.R()<e*1.6&&(w.aT=w.atk=.5,s("parry",{x:(t.x+w.x)/2,z:(t.z+w.z)/2})))}if(!t.e){const w=ct(t.vx,t.vz);let M=null,_=1e9,C=0;for(const Ht of this.men)if(Ht.side!==t.side&&a(Ht)){C++;const se=Ht.x-t.x,Zt=Ht.z-t.z,U=ct(se,Zt)||.1,st=U+(Ht.s.id===t.cs?0:3.5)+(w>1?(1-(se*t.vx+Zt*t.vz)/(U*w))*1.3:0);st<_&&(_=st,M=Ht)}if(!M||t.hits>2&&(t.t>t.lim||C<=t.goal)){this.plot(t);return}t.beat=ot((t.lim-t.t)/Math.max(1,C-t.goal),.19,.5);const T=M.x-t.x,G=M.z-t.z,L=ct(T,G)||1,Y=T/L,Z=G/L,D=M.u.beast||M.u.siege||M.u.fort?1:0,J=t.hits&1?1:-1,xt=D?2.4:.55,$=1.5+D;t.e=M,t.cs=M.s.id,t.x0=t.x,t.z0=t.z,t.wx=ot(M.x+Y*$+Z*J*xt,-29,29),t.wz=ot(M.z+Z*$-Y*J*xt,-43,43),t.far=L>8?1:0,t.T=t.far?ot(L/70,.15,.36):t.beat*(1.3-.6*Math.min(1,t.t/t.lim));const Lt=ct(t.wx-t.x,t.wz-t.z)||1,Et=Lt/t.T,Xt=w>Et*1.8?Et*1.8/w:1;t.vx*=Xt,t.vz*=Xt,t.ux=(t.wx-t.x)/Lt*Et,t.uz=(t.wz-t.z)/Lt*Et,t.f=ot((L-1.2)/(L+$),.2,.8),t.b=0,t.cut=0,M.stun=Math.max(M.stun,.6),t.far&&s("dash",{x1:t.wx,z1:t.wz,first:t.hits||t.n>1?0:1})}t.b+=e;const h=Math.min(1,t.b/t.T),o=h*h,r=o*h,n=2*r-3*o+1,i=(r-2*o+h)*t.T,d=3*o-2*r,f=(r-o)*t.T,p=n*t.x0+i*t.vx+d*t.wx+f*t.ux,A=n*t.z0+i*t.vz+d*t.wz+f*t.uz,E=p-t.x,g=A-t.z;if(E*E+g*g>1e-6&&(t.yaw=ee(t.yaw+ot(ee(fe(E,g)-t.yaw),-26*e,26*e))),t.x=p,t.z=A,h>=t.f&&!t.cut){const w=t.e,M=t.hits++&1?1:-1,_=1.6+this.R()*1.8,C=Vt(t.yaw),T=Qt(t.yaw),G=w.u.mass>4?.3:1;if(t.cut=1,!w.dead&&!w.out){this.kill(w,null,"blade");const L=(C*1.3+T*M)*_*G,Y=(T*1.3-C*M)*_*G;w.fx=L,w.fz=Y,w.toss={x:L,z:Y,y:(.5+this.R()*.9)*G,T:.4+this.R()*.15},s("strike",{x:w.x,z:w.z})}}h===1&&(t.vx=t.ux,t.vz=t.uz,t.e=null)}falling(t){for(const e of this.cuts){if(e.t-=t,e.t>0)continue;let s=0;for(const a of e.L){if(a.dead||a.out)continue;const h=s++&1?1:-1,o=1.4+this.R()*3;this.kill(a,null,"blade");const r=e.dz*h*o+e.dx*1.6,n=-e.dx*h*o+e.dz*1.6;a.fx=r,a.fz=n,a.toss={x:r,z:n,y:.7+this.R()*1.7,T:.4+this.R()*.3}}s&&this.emit("blade",{w:"fall",x:e.x,z:e.z,n:s,big:e.big||0})}this.cuts=this.cuts.filter(e=>e.t>0)}burst(t,e){for(const s of this.men){if(s.side===t.side||s.dead||s.out)continue;const a=s.x-t.x,h=s.z-t.z,o=ct(a,h)||.1;if(o>e)continue;const r=5+this.R()*5,n=s.u.mass>4?.35:1,i=(a/o+h/o*.5)*r*n,d=(h/o-a/o*.5)*r*n;this.kill(s,null,"blade"),s.fx=i,s.fz=d,s.toss={x:i,z:d,y:(2+this.R()*3)*n,T:.55+this.R()*.4}}}burning(t){for(const e of this.flames)e.t+=t;this.flames=this.flames.filter(e=>e.t<e.T);for(const e of this.men)if(!(e.dead||e.out||e.u.fort||e.u.siege))for(const s of this.flames){const a=e.x-s.x,h=e.z-s.z,o=a*a+h*h,r=s.r+1.1;if(o<r*r){const n=Math.sqrt(o)||.1,i=Math.min(r-n,9*t);e.x+=a/n*i,e.z+=h/n*i}}}check(){if(this.over)return;const t=a=>this.drgs.some(h=>h.side===a),e=[0,1].map(a=>this.sq.some(h=>h.side===a&&h.n>0&&h.state!=="rout"&&!h.u.cargo)||t(a)&&!t(1-a));if(this.cart){const a=this.cart,h=this.mod.road.to;if(a.n<2){this.emit("cartlost",{s:a}),this.end(1);return}if(ct(a.cx-h[0],a.cz-h[1])<3){this.emit("through",{s:a}),this.end(0);return}}if(!e[1]){const a=this.later.findIndex(h=>h.side);if(a>=0){this.enter(this.later.splice(a,1)[0]);return}}if(!e[0]||!e[1]){this.end(e[0]?0:e[1]?1:this.power(0)>=this.power(1)?0:1);return}const s=[this.power(0),this.power(1)];for(const a of[0,1])if(this.t>8&&!t(a)&&!this.drgs.some(h=>h.solo)&&s[a]<this.start[a]*.22&&s[1-a]>s[a]*2.4){this.emit("collapse",{side:a});for(const h of this.sq)h.side===a&&h.n&&h.state!=="rout"&&(h.state="rout",h.routT=0,h.shoot=!1,h.rallied=9);this.end(1-a);return}if(this.walls&&this.t>40&&!this.tired&&[0,1].every(a=>this.walls.some(h=>h.side===a))){this.tired=1,this.emit("patience",{});for(const a of this.sq)(a.o0==="advance"||a.o0==="guard")&&(a.out=1,a.o==="guard"&&(a.o="advance"))}if(this.t-this.blood>22){this.blood=this.t,this.emit("patience",{});for(const a of this.sq)a.n&&a.state!=="rout"&&(a.u.siege||(a.o="advance"),a.u.kite&&(a.ammo=0))}if(this.t>(this.mod.long||170)){const a=this.power(0)/this.start[0]+(t(0)?9:0),h=this.power(1)/this.start[1]+(t(1)?9:0);this.end(a>=h?0:1,!0)}}end(t,e){this.over={win:t,t:this.t,late:!!e},this.emit("end",{win:t})}}const j={sub:(x,t)=>[x[0]-t[0],x[1]-t[1],x[2]-t[2]],add:(x,t)=>[x[0]+t[0],x[1]+t[1],x[2]+t[2]],mul:(x,t)=>[x[0]*t,x[1]*t,x[2]*t],dot:(x,t)=>x[0]*t[0]+x[1]*t[1]+x[2]*t[2],cross:(x,t)=>[x[1]*t[2]-x[2]*t[1],x[2]*t[0]-x[0]*t[2],x[0]*t[1]-x[1]*t[0]],norm:x=>{const t=Math.hypot(x[0],x[1],x[2])||1;return[x[0]/t,x[1]/t,x[2]/t]}},ke={mul(x,t){const e=new Float32Array(16);for(let s=0;s<4;s++)for(let a=0;a<4;a++)e[s*4+a]=x[a]*t[s*4]+x[4+a]*t[s*4+1]+x[8+a]*t[s*4+2]+x[12+a]*t[s*4+3];return e},persp(x,t,e,s,a,h){const o=1/Math.tan(x/2),r=new Float32Array(16);return r[0]=o/t,r[5]=o,r[8]=-a,r[9]=-h,r[10]=(s+e)/(e-s),r[11]=-1,r[14]=2*s*e/(e-s),r},look(x,t){const e=j.norm(j.sub(x,t)),s=j.norm(j.cross([0,1,0],e)),a=j.cross(e,s);return new Float32Array([s[0],a[0],e[0],0,s[1],a[1],e[1],0,s[2],a[2],e[2],0,-j.dot(s,x),-j.dot(a,x),-j.dot(e,x),1])},inv(x){const t=new Float32Array(16),[e,s,a,h,o,r,n,i,d,f,p,A,E,g,w,M]=x,_=e*r-s*o,C=e*n-a*o,T=e*i-h*o,G=s*n-a*r,L=s*i-h*r,Y=a*i-h*n,Z=d*g-f*E,D=d*w-p*E,J=d*M-A*E,xt=f*w-p*g,$=f*M-A*g,Lt=p*M-A*w;let Et=_*Lt-C*$+T*xt+G*J-L*D+Y*Z;return Et=1/Et,t[0]=(r*Lt-n*$+i*xt)*Et,t[1]=(a*$-s*Lt-h*xt)*Et,t[2]=(g*Y-w*L+M*G)*Et,t[3]=(p*L-f*Y-A*G)*Et,t[4]=(n*J-o*Lt-i*D)*Et,t[5]=(e*Lt-a*J+h*D)*Et,t[6]=(w*T-E*Y-M*C)*Et,t[7]=(d*Y-p*T+A*C)*Et,t[8]=(o*$-r*J+i*Z)*Et,t[9]=(s*J-e*$-h*Z)*Et,t[10]=(E*L-g*T+M*_)*Et,t[11]=(f*T-d*L-A*_)*Et,t[12]=(r*D-o*xt-n*Z)*Et,t[13]=(e*xt-s*D+a*Z)*Et,t[14]=(g*C-E*G-w*_)*Et,t[15]=(d*G-f*C+p*_)*Et,t}};class Ke{constructor(){this.v=[],this.ix=[],this.fine=0,this.low=0,this.hi=0,this.sh=0,this.n=0,this.b=0,this.p=[0,0,0],this.ink=1,this.T=null}on(t,e){return e=e||[0,0,0],this.cat=t,this.b=this.hand&&this.hand[t]||t,this.p=this.T?this.T.p(e):e,this}put(t,e,s,a=1){const h=this.T,[o,r,n]=e||[0,0,0],i=d=>{let[f,p,A]=d,E,g,w;return E=Math.sin(o),g=Math.cos(o),w=g*p-E*A,A=E*p+g*A,p=w,E=Math.sin(n),g=Math.cos(n),w=g*f-E*p,p=E*f+g*p,f=w,E=Math.sin(r),g=Math.cos(r),w=g*f+E*A,A=-E*f+g*A,f=w,[f,p,A]};return this.T={p:d=>{const f=j.add(i(j.mul(d,a)),t);return h?h.p(f):f},d:d=>{const f=i(d);return h?h.d(f):f}},s(this),this.T=h,this}vert(t,e,s,a){if(this.fine&&this.low)return 0;this.T&&(t=this.T.p(t),e=this.T.d(e),s=this.T.d(s));const h=this.ink;return this.v.push(t[0],t[1],t[2],e[0],e[1],e[2],s[0]*h,s[1]*h,s[2]*h,a+this.sh*.45,this.b,this.p[0],this.p[1],this.p[2]),this.n++}tri(t,e,s){const a=this.v,h=t*14,o=e*14,r=s*14,n=a[o]-a[h],i=a[o+1]-a[h+1],d=a[o+2]-a[h+2],f=a[r]-a[h],p=a[r+1]-a[h+1],A=a[r+2]-a[h+2],E=[i*A-d*p,d*f-n*A,n*p-i*f],g=E[0]*(a[h+3]+a[o+3]+a[r+3])+E[1]*(a[h+4]+a[o+4]+a[r+4])+E[2]*(a[h+5]+a[o+5]+a[r+5]);if(Math.abs(E[0])+Math.abs(E[1])+Math.abs(E[2])<1e-9||this.fine&&this.low)return;const w=this.ix;g<0?w.push(t,s,e):w.push(t,e,s)}quad(t,e,s,a){this.tri(t,e,s),this.tri(t,s,a)}ball(t,e,s,a,h,o,r,n={}){const i=this.low,d=this.hi?1.7:1,f=Math.round((n.seg||10)*d),p=Math.round((n.ring||6)*d),A=i&&f>5?Math.max(5,Math.round(f*.76)):f,E=i&&p>3?Math.max(3,Math.round(p*.6)):p,g=(n.a0||0)*Math.PI,w=(n.a1===void 0?1:n.a1)*Math.PI,M=[],_=()=>{for(let C=0;C<=E;C++){const T=g+(w-g)*C/E,G=Math.cos(T),L=Math.sin(T);M.push([]);for(let Y=0;Y<=A;Y++){const Z=Y/A*6.28318,D=Math.sin(Z)*L,J=Math.cos(Z)*L,xt=j.norm([D/a,G/h,J/o]);M[C].push(this.vert([t+D*a,e+G*h,s+J*o],xt,xt,r))}}for(let C=0;C<E;C++)for(let T=0;T<A;T++)this.quad(M[C][T],M[C+1][T],M[C+1][T+1],M[C][T+1])};if(n.rot){const C=[t,e,s];t=e=s=0,this.put(C,n.rot,_)}else _();return this}tube(t,e,s,a,h,o={}){const r=Math.round((o.seg||8)*(this.hi?1.7:1)),n=this.low&&r>5?Math.max(5,Math.round(r*.76)):r,i=j.norm(j.sub(e,t)),d=Math.hypot(...j.sub(e,t));let f=Math.abs(i[1])>.9?[1,0,0]:j.norm(j.cross([0,1,0],i));const p=j.norm(j.cross(i,f));f=j.cross(p,i);const A=o.fl||1,E=(s-a)/d,g=[],w=[],M=(C,T,G,L)=>{for(let Y=0;Y<=n;Y++){const Z=Y/n*6.28318+(o.tw||0),D=Math.cos(Z),J=Math.sin(Z)*A,xt=j.add(C,j.add(j.mul(f,D*T),j.mul(p,J*T))),$=j.norm(j.add(j.add(j.mul(f,D*A),j.mul(p,Math.sin(Z))),j.mul(i,E)));G.push(this.vert(xt,$,j.norm(j.add($,j.mul(i,L))),h))}};M(t,s,g,-.8),M(e,a,w,.8);for(let C=0;C<n;C++)this.quad(g[C],g[C+1],w[C+1],w[C]);const _=(C,T,G)=>{if(T<.03)return;const L=[],Y=j.mul(i,G);for(let Z=0;Z<n;Z++){const D=Z/n*6.28318+(o.tw||0),J=Math.cos(D),xt=Math.sin(D)*A,$=j.add(j.mul(f,J),j.mul(p,xt));L.push(this.vert(j.add(C,j.mul($,T)),Y,j.norm(j.add(j.mul($,1),j.mul(Y,.8))),o.cap===void 0?h:o.cap))}for(let Z=1;Z<n-1;Z++)this.tri(L[0],L[Z],L[Z+1])};return o.open||(_(t,s,-1),_(e,a,1)),this}box(t,e,s,a,h,o,r,n={}){const i=n.tx===void 0?1:n.tx,d=n.tz===void 0?1:n.tz,f=[a/2,h/2,o/2],p=()=>{const A=(E,g,w)=>{const M=g>0?i:1,_=g>0?d:1;return[t+E*f[0]*M,e+g*f[1],s+w*f[2]*_]};for(const[E,g]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){const w=[];for(const[M,_]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const C=E===0?[g,M,_]:E===1?[M,g,_]:[M,_,g],T=[0,0,0];T[E]=g,w.push(this.vert(A(...C),T,j.norm(C),n.cols&&n.cols[E]!==void 0?n.cols[E]:r))}this.quad(...w)}};if(n.rot){const A=[t,e,s];t=e=s=0,this.put(A,n.rot,p)}else p();return this}sheet(t,e,s,a,h=.05,o){this.low?(t=Math.ceil(t*.6),e=Math.ceil(e*.6)):this.hi&&(t*=2,e*=2);const r=[];for(let i=0;i<=e;i++)for(let d=0;d<=t;d++)r.push(s(d/t,i/e));const n=(i,d)=>r[ot(i,0,t)+ot(d,0,e)*(t+1)];for(const i of[1,-1]){const d=[];for(let f=0;f<=e;f++)for(let p=0;p<=t;p++){const A=j.sub(n(p+1,f),n(p-1,f)),E=j.sub(n(p,f+1),n(p,f-1)),g=j.mul(j.norm(j.cross(A,E)),i),w=j.add(j.mul(j.norm(A),p===0?-1:p===t?1:0),j.mul(j.norm(E),f===0?-1:f===e?1:0));d.push(this.vert(j.add(n(p,f),j.mul(g,h/2)),g,j.norm(j.add(g,j.mul(w,1.2))),typeof a=="function"?a(p/t,f/e,i):i>0||o===void 0?a:o))}for(let f=0;f<e;f++)for(let p=0;p<t;p++){const A=p+f*(t+1);this.quad(d[A],d[A+1],d[A+t+2],d[A+t+1])}}return this}}const $e=35,ge={grass:[.461,.638,.238],dry:[.869,.689,.48],snow:[.907,.932,.936]},de=`
float hsh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 hsh2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
uniform highp sampler2D uNs; // four random numbers per texel, those of the four corners of a square: one look instead of four long sums
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 c=textureLod(uNs,(i+.5)/256.,0.);return mix(mix(c.x,c.y,f.x),mix(c.z,c.w,f.x),f.y);}`,ze=`#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aO; layout(location=3) in vec2 aC; layout(location=4) in vec3 aV;
layout(location=5) in vec4 iA; layout(location=6) in vec4 iB; layout(location=7) in vec4 iC; layout(location=8) in vec4 iD; layout(location=9) in vec4 iE;
uniform mat4 uVP; uniform float uT,uInk,uFogD; uniform int uPass,uAct; uniform vec3 uL; uniform vec3 uG0; uniform vec3 uPal[${$e*4}]; uniform vec3 uPx[20];
out vec3 vN; out vec3 vW; out vec3 vLP; flat out vec3 vC; flat out int vK; flat out int vB; out float vF; out float vAO;
void rx(inout vec3 p,float a){float s=sin(a),c=cos(a);p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
void ry(inout vec3 p,float a){float s=sin(a),c=cos(a);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
void rz(inout vec3 p,float a){float s=sin(a),c=cos(a);p=vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
vec2 two(float v){float a=floor(v/4096.);return vec2(a,v-a*4096.)*.0025-5.12;} // two numbers from one
vec3 pick4(float s,vec3 a,vec3 b,vec3 c,vec3 d){return s<.3?a:s<.6?b:s<.85?c:d;}
void main(){
  vec3 p=aP,n=aN,o=aO; int b=int(aC.y+.5),k=int(aC.x+.5); if((b==5||b==17)&&uAct<10)p=aV+(p-aV)*vec3(.86,.88,.86); // smaller heads
  float ph=iB.x,wa=iB.y,at=iB.z,gd=iB.w,aim=iD.x,sd=iD.y,pan=iD.z,ch=iD.w;
  if(uAct==12){ // grass of the film: its light is that of the ground it stands on, and the wind bends the tips
    float y2=aP.y*aP.y; p.x+=(sin(uT*2.3+iA.x*.4+iA.z*.25)*.34+sin(uT*5.1+sd*30.)*.1)*y2; p.z+=sin(uT*1.7+iA.x*.2-iA.z*.35)*.2*y2; n=vec3(0.,1.,0.); }
  else if(uAct==100){ rx(p,iB.x);rx(n,iB.x);rx(o,iB.x); } // arrows and stones: pitch only
  else if(uAct==10){ // the dragon. ph flap, wa how strong, at pitch, gd folded, iC.x height, aim neck (1 down, -1 up), pan roll, ch legs out
    if(b==41){ float s=p.x<0.?-1.:1.,r=max(abs(p.x)-1.,0.),e=1.-gd; float an=e*(wa*(.72*sin(ph)+.1)+wa*.075*r*sin(ph-1.15)+.1-.012*r)+gd*.34,fo=gd*1.24,rr=r*(1.-.44*gd); // skin and bones bend more the further out they are
      float zz=p.z*(1.-.5*gd),q=rr*cos(fo); p=vec3(s*(min(abs(p.x),1.)+q*cos(an)),p.y+q*sin(an)+rr*.12*gd,zz-rr*sin(fo)); float nx=n.x*s,ox=o.x*s; n=vec3(s*(nx*cos(an)-n.y*sin(an)),nx*sin(an)+n.y*cos(an),n.z); o=vec3(s*(ox*cos(an)-o.y*sin(an)),ox*sin(an)+o.y*cos(an),o.z); }
    else if(b==42){ float l=clamp((p.z-2.6)/4.2,0.,1.); vec3 c=vec3(0.,3.2,2.5); p-=c; float a=(aim>0.?aim*.62:aim*.58)*l+.04*sin(uT*1.7),y=.16*sin(uT*1.1+1.)*l*(1.-abs(aim)*.7); rx(p,a);rx(n,a);rx(o,a); ry(p,y);ry(n,y);ry(o,y); p+=c; p.z+=max(aim,0.)*.5*l; }
    else if(b==43){ float l=max(-p.z-3.,0.); p.x+=sin(uT*2.1-l*.5)*l*(.07+.05*ch); p.y+=l*(.05*sin(uT*1.6-l*.4)+.05*wa*sin(ph-1.6-l*.3)+.02-.17*gd*ch)+ch*gd*.12*l*l*.09; }
    else if(b==44||b==45){ p-=aV; float a=(1.-ch)*(b==44?1.25:1.05); rx(p,a);rx(n,a);rx(o,a); p+=aV; }
    vec3 c=vec3(0.,2.7,0.); p-=c; rx(p,at);rx(n,at);rx(o,at); rz(p,pan);rz(n,pan);rz(o,pan); p+=c; p.y+=iC.x-.34*sin(ph)*wa+.03*sin(uT*1.9)*(1.-wa);
  }
  else if(uAct==11){ // one man, two swords. Two numbers travel in each value (see pack). His knees and elbows bend, his back turns, his cloth follows late
    vec2 w0=two(wa),A=two(at),Q=two(gd),W=two(sd),Ln=two(aim),Tw=two(pan),E=two(ch); vec2 Ph=two(ph); ph=Ph.x; float flip=Ph.y,run=max(w0.x,0.),bow=max(-w0.x,0.),lag=w0.y,lean=Ln.x,tk=clamp((Ln.y-1.6)/.9,0.,1.),bk=clamp(-Ln.y,0.,1.),cr=clamp(Ln.y,0.,1.6)*(1.-tk),tb=1.,hk=0.,hs=0.; vec3 c,p2=p,n2=n,o2=o;
    if(b==1||b==2){
      float f=b==1?1.:-1.,th=f*sin(ph)*1.05*run+cr*(b==1?-1.05:.62)-2.05*tk+(b==1?.95:.55)*bk,kn=(.22+1.3*max(0.,-f*cos(ph+.45)))*run+cr*(b==1?1.25:.6)+2.2*tk+(b==1?1.75:1.35)*bk; // tk: rolled up small in the air. bk: both heels behind him, like a bow
      c=vec3(aV.x,.5,.02); p-=c; float a=kn*smoothstep(.64,.38,aP.y); rx(p,a);rx(n,a);rx(o,a); p+=c;
      p-=aV; float z=-f*cr*.2; rz(p,z);rz(n,z);rz(o,z); rx(p,th);rx(n,th);rx(o,th); p+=aV; tb=.12;
    }else if(b==3||b==4||b==20||b==21){
      bool R=b==3||b==20; float s=R?-1.:1.,a;
      if(b>=20){ a=R?W.x:W.y; hk=clamp((a-2.5)*2.,0.,1.); hs=clamp(a-3.,0.,1.); if(a>2.5)a=1.25;
        if(hk>0.){ // on the way into its sheath, on the other hip: edge up, along the line of the sheath
          vec3 U=normalize(vec3(-.19*s,-.3,-1.16)),V=normalize(vec3(0.,1.,0.)-U*U.y),X=cross(-U,V); float l=.82-aP.y,l2=l>.16?.16+(l-.16)*.62:l,t=clamp((l-.16)/1.85,0.,1.),sx=aP.x-.4*s,sz=aP.z-.02+.14*t*t; if(l>.16){sx*=.8;sz*=.55;}
          p2=vec3(-.25*s,1.1,.24)+U*(l2-.15-(1.-hs)*.5)+X*sx+V*sz; n2=X*n.x-U*n.y+V*n.z; o2=X*o.x-U*o.y+V*o.z; }
        c=vec3(.4*s,.82,.02); p-=c; rx(p,a);rx(n,a);rx(o,a); p+=c; }
      a=-(R?E.x:E.y)*(b>=20?1.:smoothstep(1.27,1.09,aP.y)); c=vec3(.4*s,1.18,0.); p-=c; rx(p,a);rx(n,a);rx(o,a); p+=c;
      c=vec3(.36*s,1.5,0.); p-=c; a=(R?Q.x:Q.y)*s; rz(p,a);rz(n,a);rz(o,a); a=R?A.x:A.y; rx(p,a);rx(n,a);rx(o,a); p+=c;
    }
    else if(b==5){ c=vec3(0.,1.66,0.); p-=c; float a=-lean*.62+.02*sin(uT*1.7)+bow,y=-Tw.x*.72; rx(p,a);rx(n,a);rx(o,a); ry(p,y);ry(n,y);ry(o,y); p+=c; }
    else if(b==6||b==9){ // scarf and hair: built straight backwards. They hang, wave, and swing out when he turns
      float k2=b==6?1.:.55,l=max(-(aP.z-aV.z),0.),sg=aP.x<0.?-1.:1.; p.x+=sin(uT*(4.2+run*4.)-l*3.1+sg*.9)*l*.11*k2+lag*l*l*.32*k2+sg*l*.05; p.y+=sin(uT*(3.7+run*5.)-l*3.7+sg)*l*(.07+.07*run)*k2;
      p-=aV; float a=-(1.-clamp(run,0.,1.))*(b==6?1.02:1.18)+.09*sin(uT*1.6+sg)-lean*.75*run; rx(p,a);rx(n,a);rx(o,a); p+=aV; }
    else if(b==8){ float l=clamp(1.05-aP.y,0.,1.); p.z-=l*l*(.62*run+.1+.3*cr)+sin(uT*(3.+run*6.)+aP.x*6.-l*5.)*l*(.035+.07*run); p.x+=lag*l*l*.42+sign(aP.x)*l*l*(.1*run+.22*cr); p.y+=l*l*.22*run; tb=.2; }
    else tb=smoothstep(.95,1.42,aP.y);
    float a=lean*(.3+.7*tb),y=Tw.x*(.25+.75*tb),z=Tw.y*tb; if(b==1||b==2)a=0.;
    c=vec3(0.,.98,0.); p-=c; ry(p,y);ry(n,y);ry(o,y); rz(p,z);rz(n,z);rz(o,z); rx(p,a);rx(n,a);rx(o,a); p+=c;
    if(hk>0.){ tb=smoothstep(.95,1.42,min(p2.y,1.1)); a=lean*(.3+.7*tb); y=Tw.x*(.25+.75*tb); z=Tw.y*tb; p2-=c; ry(p2,y);ry(n2,y);ry(o2,y); rz(p2,z);rz(n2,z);rz(o2,z); rx(p2,a);rx(n2,a);rx(o2,a); p2+=c; p=mix(p,p2,hk); n=normalize(mix(n,n2,hk)); o=mix(o,o2,hk); }
    if(flip!=0.){ c=vec3(0.,1.12,0.); p-=c; rx(p,flip);rx(n,flip);rx(o,flip); p+=c; } // head over heels
    p*=vec3(.95,1.2,.95); n.y*=.85; // tall and slim
    p.y+=iC.x-cr*.34+(.07*abs(cos(ph))-.05)*run+.012*sin(uT*2.1)*(1.-min(run,1.));
  }
  else{
    bool hand=b>=27&&b<=30; if(hand)b=b==27?3:b==28?4:b==29?15:16; // forearms and what they hold: they also turn around the elbow
    float ls=iE.x,lf=iE.y,tq=iE.z,bn=max(-gd,0.); gd=max(gd,0.); // how a blow, a start, a stop or a turn throws his body (left, forward, twist), and how his own blow bounces off a shield
    float pull=max(iE.w,0.),grab=max(-iE.w,0.),rel=at>0.&&at<1.?1.-smoothstep(.2,.7,at):0.,pl=max(pull,rel); // shooters: how far the bow is drawn, his hand on the way to the next arrow, just let go
    float ga=smoothstep(.62,.9,wa); // horses: 0 walk and trot, 1 gallop
    float kd=0.; if(at>=1.99){kd=floor(at*.5);at-=kd*2.;} // which of the four strikes
    float wu=smoothstep(0.,.32,at),st=smoothstep(.335,.42,at),rc=1.-smoothstep(.60,1.,at); if(at<=0.){wu=0.;st=0.;rc=0.;}
    bool rider=b>=14&&b<=18; int q=rider?(b==14?0:b==15?3:b==16?4:b==17?5:6):b; float bob=0.;
    int cw=int(fract(sd*13.71)*4.); ch=clamp(ch*1.9-fract(sd*5.3)*.9,0.,1.); // what kind of winner he is, and not all at once
    vec3 pv=aV; p-=pv; float a=0.,ay=0.,az=0.; vec3 mv=vec3(0.);
    /* men on foot move with their whole body. Every one of them does it a little differently (v), nobody swings like a clock:
       the thigh shoots forward and pushes back slowly, the heel kicks up, the foot rolls, hips and shoulders turn against each other, arms are bent */
    bool foot=b<=6&&uAct!=7&&uAct!=6; float v=fract(sd*17.3),v2=fract(sd*41.7);
    if(foot){ ph+=sd*6.28; { float q0=clamp(at/.31,0.,1.); wu=(1.-(1.-q0)*(1.-q0))*(1.+.10*smoothstep(.2,.34,at))*(1.-smoothstep(.6,.95,at)); } st=smoothstep(.335,.415,at); rc=1.-smoothstep(.60,1.,at); if(at<=0.){wu=0.;st=0.;rc=0.;} else if(at>.415)st+=.17*sin((at-.415)*21.)*exp(-(at-.415)*6.5); }
    float die=foot?min(iC.x*3.2,1.):0.,buck=sin(min(iC.x*3.6,1.)*3.14159),dk=floor(v2*3.),hurt=foot&&iC.x<=0.?min(iC.y*1.5,1.):0.; if(die>0.){aim*=1.-die;gd=0.;}
    float w=min(wa,1.2)*(.88+.24*v),still=1.-min(wa,1.),fight=foot&&(uAct==0||uAct==1||uAct==2||uAct==8)?aim*still:0.,idle=foot?still*(1.-die):0.;
    float lead=v>.5||uAct!=0?1.:-1.,shuf=sin(uT*(2.1+v)+sd*50.)*fight*.12,sway=sin(uT*(.7+.5*v)+sd*40.)*idle;
    float lg1=.9*sin(ph)+.2*sin(2.*ph+.9)-.2,lg2=-.9*sin(ph)+.2*sin(2.*ph+.9)-.2; // sin(2ph) is the same for both legs
    if(foot&&(uAct==2||uAct==0)&&pull>0.&&at<=0.){wu=pull;rc=1.;} // throwers swing back before they let go
    float t1=lg1*w*.95-.46*fight*lead+shuf-.42*st*rc*(lead>0.?1.:-.6)+(cw==2?-1.15*ch:0.)+(cw==2?0.:-.1*sway),t2=lg2*w*.95+.42*fight*lead-shuf+.42*st*rc*(lead>0.?.7:-1.)+(cw==2?.75*ch:0.)+(cw==2?0.:.1*sway);
    if(!foot){t1=sin(ph)*.82*wa;t2=-t1;}
    t1+=buck*(dk==1.?-.9:-.35)-.35*die*v; t2+=buck*(dk==1.?-.7:.1)+.3*die*(v-.5);
    float bk=foot?max(-lf,0.)*(.35+.65*still):0.,fw=foot?max(lf,0.)*(.35+.65*still):0.; // one foot goes out to catch him
    if(foot){ if(lead>0.){t1-=.35*bk+.9*fw;t2+=1.15*bk;}else{t2-=.35*bk+.9*fw;t1+=1.15*bk;} float lo=uAct==4?grab:0.; t1-=.3*lo;t2+=.25*lo; }
    if((q==1||q==2)&&foot){ // knees and ankles
      float s0=q==1?1.:-1.,kn=w*(.2+1.75*pow(max(0.,-s0*cos(ph+.3)),1.4)),ank=w*(.75*max(0.,s0*sin(ph))-.4*max(0.,-s0*sin(ph)));
      kn+=(q==1)==(lead>0.)?.62*fight+.42*st*rc:.36*fight+.1*st*rc; kn+=(cw==2?(q==1?1.35:1.5)*ch:0.)+.1*idle*(1.+(q==1?1.:-1.)*sway)+buck*1.2+die*(q==1?.55*v:.8*v2)+.2*hurt+.55*bk+((q==1)==(lead>0.)?.7*fw:0.)+.3*gd*still+(uAct==4?.55*grab:0.);
      vec3 kc=vec3(0.,.1-aV.y,-.02); float an=ank*smoothstep(.17,.07,aP.y); p-=kc; rx(p,an);rx(n,an);rx(o,an); p+=kc;
      kc=vec3(0.,.54-aV.y,.02); float kr=kn*smoothstep(.7,.42,aP.y); p-=kc; rx(p,kr);rx(n,kr);rx(o,kr); p+=kc; }
    if(hand){ // elbows
      float e=uAct==0?(kd<.5?.25+(1.25*wu-1.6*st)*rc:kd<1.5?.3+(.5*wu-.75*st)*rc:kd<2.5?.35+(.8*wu-1.05*st)*rc:.25+(.2*wu+.5*st)*rc)+.75*w-.35*sin(ph)*w+.45*fight*(.7+.6*v):uAct==3&&q==3?aim*(.5+1.3*pl)*(1.-grab)+2.1*grab:uAct==9&&q==4?.5*aim+grab*(1.2+.5*sin(uT*6.5+sd*30.)):uAct==4?.55*grab:uAct==8?.3+(.8*wu-1.*st)*rc:uAct==2&&q==4?.35+.4*w:0.; if(q==4&&(uAct==0||uAct==1))e=mix(uAct==0?.25+(iE.w>2.5?.12+.05*sin(ph):.7+.35*sin(ph))*w+.25*fight:.3*w,-.45-.5*max(-lf,0.),gd); if(q==3&&uAct==2)e+=.5*gd; // the shield stays upright in front of him
      e+=.1*sin(uT*(1.3+v)+sd*31.)*idle+die*(.3+.7*v); if(ch>0.&&(q==3?cw!=2&&uAct!=1&&uAct!=5&&uAct!=9:cw==3))e=mix(e,-.78,ch); e=max(e,q==4||ch>0.?-.8:-.05);
      vec3 ec=vec3(q==3?-.12:.12,-.3,-.05); if(rider)ec*=.94; p-=ec; rx(p,-e);rx(n,-e);rx(o,-e); p+=ec; }
    if(q==1)a=t1; else if(q==2)a=t2;
    if(b==0&&foot&&aP.y<1.1){ // the skirt of the tunic goes with the legs
      float l=clamp((1.1-aP.y)/.7,0.,1.),sk=mix(t1,t2,smoothstep(-.16,.16,aP.x))*l*.82; vec3 c0=vec3(0.,1.08,0.); p-=c0; rx(p,sk);rx(n,sk);rx(o,sk); p+=c0; p.z+=sin(uT*3.+aP.x*7.+sd*20.)*.02*l*(1.+wa*2.); }
    else if(q==3){
      if(uAct==0){ if(kd<.5){a=(-1.1*wu+2.5*st)*rc;ay=(-.7*wu+1.3*st)*rc;} // from above across
        else if(kd<1.5){a=(-1.25*wu-.1*st)*rc;ay=(-1.5*wu+2.9*st)*rc;az=.25*wu*rc;} // flat from one side to the other
        else if(kd<2.5){a=(-1.2*wu+.15*st)*rc;ay=(1.05*wu-2.5*st)*rc;az=-.2*wu*rc;} // and back again
        else {a=(.85*wu-2.9*st)*rc;ay=(.5*wu-.9*st)*rc;} } // from below upwards
      else if(uAct==1||uAct==5){a=1.42*aim+(uAct==5?.16*(1.-aim):.08*(1.-aim));mv.z=(-.5*wu+1.15*st)*rc;mv.y=.12*aim+(foot?.5:.26)*st*rc;a-=(foot?.4:.2)*st*rc; float k5=(wu+st)*rc;if(kd>2.5)ay=(-.45*wu+.95*st)*rc;else if(kd>1.5){mv.y+=.34*k5;a+=.14*k5;}else if(kd>.5){mv.y-=.2*k5;a-=.13*k5;}} // straight, low at the legs, over the shield, or with a sweep
      else if(uAct==2){a=(-1.7*wu+3.2*st)*rc;if(foot&&kd>.5){ay=(kd<1.5?-1.:.8)*(.8*wu-1.6*st)*rc;a*=.82;}}
      else if(uAct==3){a=mix(-1.45*aim,-2.55,grab);mv.z=(-.26*pl-.1*rel)*aim*(1.-grab);ay=.5*aim*(1.-grab)-.25*grab-.25*rel;az=-.35*rel;}
      else if(uAct==4)a=mix(-1.5*aim,-.3,grab)-.3*rel;
      else if(uAct==9){float a9=aim*(1.-grab);a=1.5*a9+.06*(1.-a9)-.3*rel;mv.y=.2*a9;mv.z=(-.12-.22*rel)*a9;}
      else if(uAct==8)a=(-.4*wu+.9*st)*rc;
      if(foot&&uAct==0){float tap=smoothstep(.95,.985,sin(uT*.31+sd*70.))*idle*(1.-aim)*(1.-ch);a-=tap*(.55+.22*sin(uT*9.));ay+=tap*(1.05+.2*sin(uT*9.));} // while he waits he sometimes knocks on his shield
      if(uAct==0||uAct==2||uAct==8){a-=.95*bn;ay-=.5*bn;} else if(uAct==1||uAct==5)mv.z-=.4*bn; // stopped by a shield: the weapon jumps back
      if(uAct==2&&foot){a-=.75*gd;az-=.85*gd;} else if(uAct==2)a-=.5*gd; // no shield: he holds his weapon across
      a+=sin(ph)*(foot?.5:.3)*wa*(uAct==1||uAct==5||uAct==9?.15:1.)*(1.-aim); if(foot&&uAct!=3&&uAct!=4){a+=(.09*sin(uT*(1.5+v)+sd*23.)+.12*(v-.5))*idle-.22*fight*v2;az+=-.1*idle*v2-.06*w;}
    }
    else if(q==4){
      if(uAct==3){a=-1.5*aim*(.5+.5*pl)+.14*rel;} else if(uAct==4){a=mix(-1.35*aim,-.4,grab);} else if(uAct==9){a=mix(-1.15*aim,-1.5+.45*sin(uT*6.5+sd*30.),grab);ay=-.3*aim;} else {a=-sin(ph)*(uAct==0&&iE.w>2.5?.07:foot?.42:.22)*wa-.55*gd;ay=-.55*gd;mv.z=.2*gd;mv.y=.24*gd;if(foot){a+=.07*sin(uT*(1.2+v2)+sd*29.)*idle-.18*fight+.3*st*rc;az+=.08*idle*v;}}
    }
    else if(q==5){az=sin(ph)*.05*wa;a=.05*sin(uT*1.7+sd*20.)+.14*gd-.7*lf+(uAct==4||uAct==9?.35*grab:0.);az=az+.5*ls;ay=.18*sin(uT*.6+sd*40.)*(1.-wa);if(foot){ay+=.3*smoothstep(.3,.8,sin(uT*(.35+.3*v)+sd*60.))*idle*(1.-aim)*(v2>.5?1.:-1.)+pan*1.15*(v2>.5?1.:-1.)*smoothstep(-.1,.5,sin(uT*(1.3+v)+sd*40.));a+=-.26*w-.1*fight+.35*hurt+.55*die*(dk==1.?1.:-1.);az+=-.1*sway;}}
    else if(q==6){float ly=clamp((pv.y-aP.y)*.8,0.,1.2),sw=at>0.?smoothstep(.40,.55,at)*(1.-smoothstep(.62,1.,at)):0.;a=.10+wa*.62+(.05+.05*wa)*sin(uT*3.1+sd*19.-ly*2.6)+.9*max(lf,0.)+.55*sw*ly;az=(.30*sw-.5*ls)*ly+.05*sin(uT*1.7+sd*30.-ly*1.8);ay=-.5*tq*ly;}
    else if(b>=8&&b<=11){ // four legs. Slow: a trot in crossed pairs (a camel moves both legs of one side together, an elephant one after the other). Fast: a gallop, hind legs, front legs, a moment in the air. A leg folds while it swings forward
      bool fr=b<=9,lft=b==8||b==10; float el=step(1.9,aV.y),cm=step(1.3,aV.y)-el;
      float f1=ph-(fr?(lft?2.3:2.9):(lft?0.:.6)),f2=2.*ph-(el>.5?(fr?(lft?1.57:4.71):(lft?0.:3.14)):cm>.5?(lft?0.:3.14):(lft==fr?0.:3.14)),g=ga*(1.-el); f1+=.45*sin(f1); f2+=(.2+.25*el)*sin(f2);
      float go=min(wa*1.7,1.)*(1.-el*.25),fo=mix(max(-cos(f2),0.)*.62*go,pow(max(-cos(f1),0.),1.3),g); a=mix(sin(f2)*(el>.5?.42:.46)*go,sin(f1)*(fr?.86:.78),g);
      float rs=1.-min(wa*3.,1.),paw=b==8?smoothstep(.93,1.,sin(uT*.5+sd*60.))*rs*(1.-el):0.,rst=(b==(v>.5?10:11))?rs*(1.-el)*.3*smoothstep(-.2,.3,sin(uT*.23+sd*30.)):0.,up=fr?clamp(-lf*2.2-.12,0.,1.)*(1.-el):0.,mix1=aim*rs*(1.-el)*max(0.,sin(uT*(2.2+v)+sd*20.+(lft==fr?0.:3.14)+(fr?0.:.8))); // waiting: he paws the ground, rests a hind leg. Up: front legs in the air
      fo+=paw*.8+rst+up*.9+mix1*.55; a+=paw*(-.35+.3*sin(uT*7.))-up*.55-mix1*.12; if(iC.x>0.){float q1=min(iC.x*4.,1.);fo+=q1*(fr?.9:.5);a+=q1*(fr?-.35:.4)*(lft?1.:.55);}
      if(el>.5){p.y+=.5*fo*smoothstep(-.6,-1.8,p.y);p.z+=.22*fo*smoothstep(-.8,-1.8,p.y);}
      else{ float hk=aV.y*.535,fe=(.85*fo-.25*(1.-fo)*min(wa,1.))*smoothstep(aV.y*.24,aV.y*.1,aP.y); vec3 kc=vec3(0.,aV.y*.17-aV.y,.02); p-=kc;rx(p,fe);rx(n,fe);rx(o,fe);p+=kc;
        kc=vec3(0.,hk-aV.y,.02); float kr=(fr?1.55:-.95)*fo*smoothstep(hk+.09,hk-.07,aP.y); p-=kc;rx(p,kr);rx(n,kr);rx(o,kr);p+=kc; a+=(fr?-.42:.34)*fo; } }
    else if(b==12){ // the neck works: long and low when he stretches, up when he gathers. It goes into the turn before the body does, and the mane comes late
      a=mix(.09*sin(2.*ph+.6)*min(wa*1.6,1.),.2*cos(ph-1.9)+.2,uAct==6?0.:ga)+.05*sin(uT*1.3+sd*30.)+(uAct==6?(-.55*wu+.75*st)*rc:0.)+still*(uAct==6?.05:.2)*smoothstep(.55,1.,sin(uT*.37+sd*50.))*(1.-aim)-(uAct==6?0.:aim*still*.16*(1.+sin(uT*(2.3+v)+sd*20.)))-.35*lf+(iC.x>0.?.35*sin(min(iC.x*3.,1.)*3.14):0.); ay=1.5*ls+still*.14*sin(uT*.43+sd*44.);
      if(k==13){float l=clamp((aP.y-1.6)*.9,0.,1.);p.z-=.16*wa*l;p.y+=(.09*sin(ph*2.-aP.y*2.4)+.06*sin(uT*5.+aP.y*3.))*wa*l;p.x+=(.05*sin(uT*3.+aP.y*4.+sd*20.)-.5*ls)*l;} }
    else if(b==13){float l=clamp((pv.y-aP.y)*.9,0.,1.4);a=.12+(.42+.5*ga)*wa+.1*sin(uT*3.+sd*12.)+.24*l*sin(ph*1.-l*1.7+2.2)*wa;az=.16*sin(uT*1.9+sd*30.-l*2.2)*(1.+.6*still)*l+.9*ls;}
    else if(b==20){a=uAct==7?1.85*max(at>0.?st:0.,pull):0.;if(k==19&&uAct==7&&(pull>.04||at>.3)){p*=0.;}} // the stone is gone until the arm is down again
    else if(b==21)a=ph;
    else if(b==22)a=.18*sin(uT*1.6+sd*9.)+(uAct==6?(1.1*wu-1.5*st)*rc:0.);
    else if(b==23)ay=.22*sin(uT*2.2+sd*9.); else if(b==24)ay=-.22*sin(uT*2.2+sd*9.);
    else if(b==26){az=.035*sin(uT*1.1+sd*20.);a=.03*sin(uT*.9+sd*11.);}
    if((q==3||q==4)&&foot&&die>0.){float s1=q==3?-1.:1.;a+=(dk==1.?-.7:-2.1-.7*(q==3?v:v2))*die;az+=s1*(.5+.7*(q==3?v2:v))*die;}
    if(q==3||q==4){float up=max(pan*(1.+.12*sin(uT*22.+sd*9.)),0.)*(rider?1.:step(.84,v));a=mix(a,(uAct==1||uAct==5||uAct==9)&&q==3?.5*sin(uT*14.+sd*9.):-2.7,up);if(q==3&&uAct!=1&&uAct!=5&&uAct!=9){a-=(cw==2?.35:cw==0?1.35+.2*sin(uT*5.+sd*40.):1.2+.08*sin(uT*2.+sd*9.))*ch;if(cw!=2)mv.y+=(cw==0?.16+.07*sin(uT*5.+sd*40.):.12)*ch;} if(q==4&&cw==3&&!rider){a-=2.3*ch;az-=.45*ch;}if((uAct==1||uAct==5||uAct==9)&&q==3)mv.y+=.5*ch;}
    if(uAct==7&&b==25&&aV.y>1.&&(abs(aP.x)>1.38||aP.z<-.55)){ // men who work a machine: they push with their legs while it rolls, haul it down again hand over hand, and duck when it lets go
      float sx=sign(aP.x),wk=pull>.03&&pull<.995?1.:0.,hv=sin(uT*3.4+sd*20.+sx*.9),hy=clamp((aP.y-.95)/.7,0.,1.),lg=clamp((1.05-aP.y)/1.05,0.,1.); vec3 q0=p+pv;
      bool back=abs(aP.x)<1.38; if(back){ float sg=q0.x<0.?1.:-1.; q0.z+=sg*sin(ph*.9)*.42*wa*lg; q0.y+=.16*max(0.,-sg*cos(ph*.9))*wa*lg; q0.z+=hy*(.3*min(wa*2.,1.)+.04*sin(uT*1.3+sd*9.)); q0.y-=.1*min(wa*2.,1.)*hy; }
      else { q0.z+=hy*(wk*(-.16+.3*hv)+.24*rel+.04*sin(uT*1.1+sx)); q0.y-=hy*(wk*(.06+.05*hv)+.32*rel); q0.z+=lg*(wk*(q0.x*sx>1.92?.16:-.16)*(1.+hv)+sin(ph*.9+(q0.x*sx>1.92?0.:3.14))*.4*wa); }
      p=q0-pv; }
    if(b==19){float w=p.x;p.z+=sin(w*2.6-uT*7.+sd*9.)*.16*min(w,1.4);p.y+=sin(w*1.9-uT*6.+sd*9.)*.07*w;n=normalize(n+vec3(-.45*cos(w*2.6-uT*7.+sd*9.),0.,0.));}
    if(a!=0.){rx(p,a);rx(n,a);rx(o,a);} if(ay!=0.){ry(p,ay);ry(n,ay);ry(o,ay);} if(az!=0.){rz(p,az);rz(n,az);rz(o,az);}
    p+=pv+mv;
    bool horse=b>=7&&b<=18||b>=22&&b<=24; // trunk and ears go where the animal goes
    if(uAct!=7&&b!=25&&b!=26){
      bool leg=b==1||b==2||(b>=8&&b<=11);
      if(!leg||foot||horse)p.y+=horse?uAct==6?.05*sin(4.*ph)*wa:mix(.05*(1.-cos(4.*ph-.6))*min(wa*1.5,1.),(.5+.5*cos(ph-4.55))*.34*wa,ga):foot?(sin(ph+.25)*sin(ph+.25)*.15-.055)*w:abs(sin(ph))*.1*wa;
      if(rider){ // he goes with the horse, stands in the stirrups when it gets fast, turns at the waist and leans out to strike
        float w1=b==14?smoothstep(1.84,2.35,aP.y):1.,tr=((uAct==0||uAct==2?(-.75*wu+1.25*st)*rc-.3*bn:uAct==1||uAct==5?(-.4*wu+.6*st)*rc:uAct==3?-.75*aim*(.35+.65*pl):0.)+tq+.05*sin(ph)*wa-.3*gd)*w1,lr=(.3*ga*wa+.1*ga*cos(ph-3.4)+(.26*st-.16*wu)*rc+(lf>0.?lf*.6:-lf*.7))*w1,sr=((uAct==0||uAct==2?.42*st*rc:0.)+.03*sin(uT*.9+sd*30.)*still-ls*.35)*w1;
        vec3 wc=vec3(0.,1.84,-.06); p-=wc; ry(p,tr);ry(n,tr);ry(o,tr); rz(p,sr);rz(n,sr);rz(o,sr); rx(p,lr);rx(n,lr);rx(o,lr); p+=wc; p.y+=.12*ga*wa-.13*ga*wa*cos(ph-4.55)+(.13*wu+.05*st)*rc; }
      if(horse){ float g=uAct==6?.02*sin(4.*ph)*wa+(-.2*wu+.22*st)*rc:ga*wa*.1*cos(ph-2.6)+.012*sin(4.*ph)*wa,rr=uAct==6?0.:clamp(-lf*1.15,-.12,.85); // rocks from the hind legs to the front legs; rears up when something stops him; leans into a turn
        vec3 h0=vec3(0.,rr>0.?0.:.6,rr>0.?-.75:0.); g-=rr; p-=h0;rx(p,g);rx(n,g);rx(o,g);p+=h0; float bz=-ls+(uAct==6?.045*sin(2.*ph+1.)*wa+.012*sin(uT*.8+sd*9.):.012*sin(uT*.7+sd*40.)*still); rz(p,bz);rz(n,bz);rz(o,bz); p.x+=uAct==6?.1*sin(2.*ph+1.)*wa:0.; }
      if(!horse){p.y*=1.+.014*sin(uT*2.3+sd*20.)*(1.-wa);float ln=.13*wa+(foot?.16*pan*step(v,.84):0.)+(.2*st-.1*wu)*rc-.12*gd+(foot?.05*w+(.1*st-.08*wu)*rc-.3*hurt+buck*(dk==1.?.55:-.3)-.12*die*(dk==1.?-1.:1.):0.);{ // he bends at the waist and turns his shoulders into the blow; his legs stay under him
          float w1=leg?0.:smoothstep(1.0,1.5,b==0?aP.y:2.),tw=((uAct==0||uAct==2||uAct==8?-.62*wu+1.15*st:uAct==1?-.5*wu+.75*st:0.)*rc+(uAct==3?-.8*aim*(.3+.7*pl)-.25*grab:0.)*(foot&&uAct==0&&kd>.5?kd<1.5?1.35:kd<2.5?-1.1:-.8:1.)+(foot?.36*sin(ph-.25)*w+.22*fight*lead+.1*sin(uT*(1.4+v)+sd*37.)*idle+(v-.5)*1.1*die+.5*hurt*(v2-.5):.16*sin(ph)*wa)+(foot?tq-.45*bn-(uAct==0||uAct==1?.32*gd:0.):0.))*w1; vec3 wc=vec3(0.,1.08,0.); p-=wc; if(b!=5){ry(p,tw);ry(n,tw);ry(o,tw);}else{ry(p,tw*.25);ry(n,tw*.25);ry(o,tw*.25);} float l2=(ln*1.7+.14*fight+(foot?lf*.95+.26*gd+(uAct==4?.62*grab:uAct==3?-.13*pl*aim:0.):0.))*(leg?0.:mix(.25,1.,w1)),s2=foot?-ls*.8*(leg?0.:mix(.2,1.,w1)):0.; rx(p,l2);rx(n,l2);rx(o,l2); rz(p,s2);rz(n,s2);rz(o,s2); p+=wc; if(foot){ float l3=lf*.3,s3=-ls*.35; rx(p,l3);rx(n,l3); rz(p,s3);rz(n,s3); p.y-=.1*min(abs(lf)+abs(ls),1.)+.07*gd+(uAct==4?.13*grab:0.); } p.y-=foot?.1*fight+.09*st*rc+.05*wu*rc+.02*abs(sway)+.022*sin(uT*(4.2+2.*v)+sd*30.)*fight+buck*(dk==1.?.42:.16)+.05*hurt:.075*fight+.05*st*rc; }
        p.z+=(foot?.42*st-.12*wu-.2*hurt/max(rc,.3):.28*st)*rc;
        if(foot){ float yw=-.13*sin(ph)*w,rl=.055*cos(ph)*w+.045*sway; vec3 hc=vec3(0.,leg?1.05:0.,0.); p.x+=(.05*sway-.045*cos(ph)*w)*smoothstep(0.,1.,p.y); p-=hc; ry(p,yw);ry(n,yw); rz(p,leg?rl*.3:rl);rz(n,leg?rl*.3:rl); p+=hc; } }
      else if(rider){p.y+=.012*sin(uT*2.3+sd*20.);}
      if(ch>0.){ // after the victory: some shake their weapon in the air, some leap now and then, some go down on one knee to breathe, some lift both arms and turn around
        if(cw==0)p.y+=max(0.,sin(uT*5.+sd*40.))*.07*ch;
        else if(cw==1){float h=.35*sin(uT*.9+sd*30.)*ch;if(!horse){ry(p,h);ry(n,h);}p.y+=max(0.,sin(uT*3.1+sd*17.))*.05*ch;}
        else if(cw==2&&!horse){p.y-=.44*ch;}
        else if(cw==3&&!horse){ry(p,(.7*sin(uT*1.3+sd*20.))*ch);ry(n,(.7*sin(uT*1.3+sd*20.))*ch);p.y+=.05*abs(sin(uT*4.+sd*9.))*ch;}
        else p.y+=.08*abs(sin(uT*4.+sd*9.))*ch;
      }
    }
    float d=iC.x; if(d>0.){float f=min(d*2.6,1.);f=f*f*(3.-2.*f);if(horse){ // his front legs give way, he goes down on his shoulder and slides on; the rider flies over his neck
        float s1=v>.5?1.:-1.,el=uAct==6?1.:0.,f1=smoothstep(0.,.2,d)*(1.-smoothstep(.2,.5,d)),f2=smoothstep(.12+.1*el,.42+.16*el,d),bo=smoothstep(.4,.48,d)*(1.-smoothstep(.48,.6,d));
        if(rider&&el<.5){ float g2=smoothstep(.04,.38,d),r3=1.5*g2,z3=s1*.5*g2; vec3 rc0=vec3(0.,1.95,0.); p-=rc0; rx(p,r3);rx(n,r3);rx(o,r3); rz(p,z3);rz(n,z3);rz(o,z3); p+=rc0; p.z+=2.3*g2;p.x+=s1*.7*g2;p.y+=sin(g2*3.14)*.55-1.62*g2+.1*bo; }
        else { vec3 h0=vec3(0.,0.,-.8); float r3=(.52-.3*el)*f1,z3=s1*1.5*f2; p-=h0;rx(p,r3);rx(n,r3);rx(o,r3);p+=h0; rz(p,z3);rz(n,z3);rz(o,z3); p.y+=(.5+.8*el)*f2+.07*bo;p.z+=.8*f2*(1.-el); } }
      else if(uAct==7){ // a machine breaks down: it leans over and its beams go apart
        float s1=v>.5?1.:-1.; rz(p,s1*.16*f);rz(n,s1*.16*f); p.y*=1.-.42*f*smoothstep(.3,1.6,aP.y); p.xz*=1.+.2*f; p.y+=.05*sin(f*3.14); }
      else if(foot){ // not like a plank: knees give way, arms fly up, he turns while he falls, and some go down on their knees first
        float g1=dk==1.?smoothstep(.12,.42,d):smoothstep(0.,.36,d),bn=smoothstep(.36,.46,d)*(1.-smoothstep(.46,.58,d)),r1=dk==1.?1.42*g1:-1.5*g1,y1=(dk==2.?1.3:.5)*(v-.5)*2.*g1,z1=dk==2.?.55*(v2>.5?1.:-1.)*sin(g1*3.14)+.25*g1*(v-.5):0.; ry(p,y1);ry(n,y1);ry(o,y1); rz(p,z1);rz(n,z1);rz(o,z1); rx(p,r1);rx(n,r1);rx(o,r1); p.y+=sin(g1*3.14)*(dk==1.?.12:.34)+.25*g1+.07*bn; }
      else{rx(p,-1.5*f);rx(n,-1.5*f);rx(o,-1.5*f);p.y+=sin(f*3.14)*.5+.28*f;}p.y-=smoothstep(.74,.98,d)*(horse?1.5:.8);if(d>.985)p*=0.;}
  }
  /* procedural ambient occlusion: darker near feet, under helmets/brims, under arms and shields.
     Heads stay completely smooth with no face patterns or shadows. */
  float ao=1.;
  bool farHill=b==25&&length(aP.xz)>10.;
  if(uAct!=100&&!farHill){
    ao*=mix(.65,1.,smoothstep(-.04,.55,max(p.y,0.))); // darker near feet and ground base
    if(b==0){
      float armpit=smoothstep(.18,.32,abs(aP.x))*smoothstep(1.05,1.4,aP.y)*smoothstep(1.78,1.55,aP.y);
      ao*=1.-armpit*.24; // under arms / shoulders
      float shSide=smoothstep(.08,.36,aP.x)*smoothstep(-.05,.2,aP.z)*smoothstep(.8,1.3,aP.y);
      ao*=1.-shSide*.16; // behind shield
      ao*=mix(.84,1.,smoothstep(1.9,1.72,aP.y)); // under helmet collar on upper shoulders
    }
    else if(b==14){
      float armpit=smoothstep(.26,.46,abs(aP.x))*smoothstep(-.35,.35,aN.y);
      ao*=1.-armpit*.18;
      ao*=mix(.84,1.,smoothstep(-.55,.25,aN.y));
    }
    else if(b==5||b==17){
      float dy=aP.y-aV.y;
      ao*=mix(.78,1.,smoothstep(0.,.24,dy)); // under neck collar
      if(k==5){
        /* clean uniform brim darkening strictly at the top edge where helmet/turban meets head */
        ao*=mix(1.,.82,smoothstep(.56,.72,dy));
      }else{
        ao*=mix(.84,1.,smoothstep(-.55,.25,aN.y)); // underside of helmet brim / turban folds
      }
    }
    else if(b==3||b==4||b==15||b==16){
      ao*=mix(.80,1.,smoothstep(-.60,.25,aN.y)); // under arms and shield rim
      if(b==4||b==16)ao*=mix(.78,1.,smoothstep(-.35,.20,aN.z)); // inner side of shield
    }
    else if(b==1||b==2){
      ao*=mix(.76,1.,smoothstep(.74,.48,aP.y)); // under tunic hem on upper legs
    }
    else if(b==7){
      ao*=mix(.74,1.,smoothstep(-.65,.20,aN.y)); // under animal belly & saddle cloth
    }
    else if(b==6||b==18){
      ao*=mix(.80,1.,smoothstep(-.25,.35,aN.z)); // inner side of cape
    }
  }
  float bk=(aC.x-float(k))*2.222; ao*=1.+bk*(bk<0.?.56:.24); // painted light and dark of the figure itself
  if(uAct<13&&uAct!=12&&b!=25&&b!=26)ao*=mix(.90,1.10,smoothstep(.2,2.2,aP.y)); // more light on head and shoulders
  vAO=clamp(ao,.40,1.28);
  vLP=aP;
  if(uAct<=9&&uAct!=6&&uAct!=7&&b!=25&&b!=26&&b<=6)p.y=p.y<1.05?p.y*(1.+.15*(1.-min(iC.x*3.,1.))):p.y+.1575*(1.-min(iC.x*3.,1.)); // longer legs
  p*=iC.z; ry(p,iA.w);ry(n,iA.w);ry(o,iA.w); vec3 w=p+iA.xyz;
  if(uPass==0){float h=max(w.y-iA.y,0.);w.xz-=uL.xz/uL.y*h;w.y=iA.y+.05;}
  vec4 c=uVP*vec4(w,1.);
  if(uPass==1){
    /* ink outline: thinner far away, stronger close up (constant for card thumbnails) */
    float dist=max(c.w,1.);
    float inkSc=uFogD>400.?1.0:mix(1.42,.44,smoothstep(15.,98.,dist));
    w+=o*uInk*c.w*inkSc;
    c=uVP*vec4(w,1.);
  }
  gl_Position=c; vN=n; vW=w; vF=iC.y; vK=k; vB=b;
  int tm=int(iC.w+.5); vec3 col=k>=40?uPx[k-40]:uPal[k+tm*${$e}]; float hs=fract(sd*7.31);
  if(k==5)col=pick4(hs,vec3(.46,.34,.26),vec3(.40,.29,.21),vec3(.33,.23,.16),vec3(.26,.18,.13));
  else if(k==6)col=pick4(fract(sd*3.7),vec3(.06,.05,.05),vec3(.12,.08,.055),vec3(.17,.12,.08),vec3(.20,.18,.16));
  else if(k==12)col=pick4(fract(sd*5.1),vec3(.26,.155,.095),vec3(.145,.09,.065),vec3(.40,.33,.245),vec3(.095,.08,.075));
  if(uAct<10&&b!=25&&b!=26)col*=tm<2?1.16:.84; // our own men catch a little more light than theirs
  if(k==3||k==4||k==25||k==30)col=mix(col,uPal[tm*${$e}],.06); // steel mirrors the colours of its own army
  if(uAct==12)col=uG0*mix(.62,1.3,clamp(aP.y*1.7,0.,1.))*mix(vec3(.9,.95,.9),vec3(1.12,1.08,.86),sd);
  if(uAct<10&&iC.x>0.)col=mix(col,vec3(dot(col,vec3(.3,.5,.2)))*vec3(.74,.72,.78),.5*smoothstep(.25,.7,iC.x)); // those who lie on the ground take a step back from the picture
  vC=col;
}`,ue=40,je=56,Le=2048,ds=`#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN;
out vec3 vW,vN;
void main(){vW=aP;vN=aN;gl_Position=vec4(aP.x/${ue}.,aP.z/${je}.,0.,1.);}`,ls=`
/* short strokes of a brush, like blades of grass: how much of a stroke is here, and its own number */
vec2 strokes(vec2 p,float cell,float len,float wid){
  vec2 c=floor(p/cell),best=vec2(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 q=c+vec2(i,j),r=hsh2(q+cell*17.); float h=hsh(q+cell*31.),a=(h-.5)*1.7; vec2 d=p-(q+r)*cell,u=vec2(sin(a),-cos(a));
    float t=dot(d,u)/len,s=dot(d,vec2(-u.y,u.x))-t*t*len*(h>.5?.22:-.22),w=wid*(1.-t),m=smoothstep(w,w*.4,abs(s))*step(0.,t)*step(t,1.); if(m>best.x)best=vec2(m,h); }
  return best;
}`,Es=`#version 300 es
precision highp float; precision highp int;
in vec3 vW,vN;
uniform vec3 uL,uShade,uSun,uG[4]; uniform float uSnow,uWet,uPicOn,uLeaf; uniform sampler2D uPic; uniform vec3 uAvg; uniform vec4 uWod[4],uRiv,uMar[3];
out vec4 O;
${de}${ls}
void main(){
  vec2 p=vW.xz; vec3 N=normalize(vN); float mid=abs(p.y),hy=vW.y;
  float green=smoothstep(.04,.16,uG[0].g-uG[0].r*.82)*(1.-uSnow);
  float big=(ns(p*.062+3.)+.5*ns(p*.16+9.3))/1.5,med=ns(p*.42+19.1),fin=ns(p*1.7+5.2),tiny=ns(p*5.3+1.7);
  float tone=big+(med-.5)*.16+(fin-.5)*.11+(tiny-.5)*.05;

  /* grass in four tones with brushed borders */
  vec3 dark=uG[1]*vec3(.90,.95,1.0),c=mix(dark,mix(uG[1],uG[0],.6),smoothstep(.30,.36,tone));
  c=mix(c,uG[0],smoothstep(.41,.46,tone)); c=mix(c,mix(uG[0],uG[2],.5),smoothstep(.54,.59,tone)); c=mix(c,mix(uG[0],uG[2],.88),smoothstep(.67,.72,tone));
  if(uPicOn>0.){
    float gk=smoothstep(.42,.58,ns(p*.07+31.)); vec2 q1=p/13.,q2=vec2(p.x*.96+p.y*.28,p.y*.96-p.x*.28)/23.+.37;
    vec3 gd=mix(texture(uPic,q1).rgb,texture(uPic,q2).rgb,gk)/uAvg; c*=mix(vec3(1.),clamp(gd,.5,1.6),.62);
  }

  /* where feet and wheels go: a winding road from each camp, and the trampled middle */
  float wob=(ns(vec2(p.y*.055,3.7))-.5)*9.+(ns(vec2(p.y*.16,8.1))-.5)*3.,cx=p.x-wob*smoothstep(3.,15.,mid);
  float road=smoothstep(.55,-.45,abs(cx)-(1.35+.8*ns(p*.23+2.))+(fin-.5)*1.3+(tiny-.5)*.5)*smoothstep(54.,46.,mid);
  float field=smoothstep(19.,4.,mid+(ns(p*.13+1.)-.5)*18.)*smoothstep(31.,16.,abs(p.x)+(ns(p*.17+6.)-.5)*12.);
  float patchy=ns(p*.24+2.4)*.62+med*.38+(fin-.5)*.20+(tiny-.5)*.07;
  float worn=max(road*.96,field*smoothstep(.50,.56,patchy)); worn=max(worn,field*smoothstep(.42,.50,patchy)*.42);
  vec3 earth=mix(uG[3],uG[3]*vec3(.80,.76,.74),smoothstep(.42,.56,ns(p*.6+5.)+(tiny-.5)*.3)); earth=mix(earth,min(uG[3]*1.12,vec3(1.)),smoothstep(.62,.70,ns(p*.9+11.)+(tiny-.5)*.2)); earth*=.93+.14*tiny;
  float rut=smoothstep(.17,.06,abs(abs(cx)-.62+(fin-.5)*.18))*road*smoothstep(.25,.45,ns(vec2(p.x*.3,p.y*.35)+4.)); earth*=1.-rut*.26;
  { vec2 q=p*1.55,k=floor(q); vec2 r=hsh2(k+7.7); float h=hsh(k+3.1); vec2 d=(q-k-.2-.6*r); float a=(h-.5)*1.2; d=vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a)); float f=smoothstep(1.,.6,length(d/vec2(.13,.25)))*step(.45,h); earth*=1.-f*.20; } // footprints
  c=mix(c,earth,worn); c*=1.-smoothstep(.22,.42,worn)*smoothstep(.72,.5,worn)*.17; // a darker seam where grass meets earth

  /* the wood on both sides, and woods on the field: dark ground with fallen leaves */
  float wood=clamp(smoothstep(30.8,39.,abs(p.x)+(med-.5)*5.)+smoothstep(49.,58.,mid+(med-.5)*5.),0.,1.)*.75;
  for(int i=0;i<4;i++)if(uWod[i].z>0.){ float d=length((p-uWod[i].xy)/uWod[i].z)+(med-.5)*.32+(fin-.5)*.1; wood=max(wood,smoothstep(1.08,.92,d)); }
  c=mix(c,c*mix(vec3(.50,.62,.62),vec3(.82,.88,.74),smoothstep(.44,.60,ns(p*.8+2.)+(tiny-.5)*.2)),wood*.86);

  /* blades of grass in two sizes, light and dark, also over the border of the earth */
  float gr=(1.-worn*.92)*mix(1.,.30,uSnow); vec2 s1=strokes(p,.62,.74,.062),s2=strokes(p+4.3,.36,.42,.036);
  vec3 lite=mix(c,min(uG[2]*vec3(1.05,1.04,.98),vec3(1.)),.46),deep=c*vec3(.74,.80,.86);
  c=mix(c,s2.y>.52?mix(c,lite,.6):deep*.85,s2.x*gr*.50); c=mix(c,s1.y>.60?lite:deep*.85,s1.x*gr*.50*step(.45,hsh(floor(p/.62)+2.)));

  /* leaves on the ground in autumn, below trees everywhere */
  { float lv=max(uLeaf*(.22+.55*smoothstep(20.,32.,abs(p.x))),wood*.45)*(1.-uSnow); vec2 q=p*1.9,k=floor(q); vec2 r=hsh2(k+61.); float h=hsh(k+13.7),a=h*6.28; vec2 d=q-k-.22-.56*r; d=vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a)); float m=smoothstep(1.,.7,length(d/vec2(.20,.11)))*step(1.-lv,hsh(k+29.)); c=mix(c,(h<.35?vec3(.86,.42,.14):h<.7?vec3(.93,.66,.22):vec3(.66,.30,.14))*mix(vec3(1.),uG[0]*1.5,wood*.5)*(d.x>0.?1.:.82),m*.9); }

  /* flowers stand together, one kind here, another there */
  if(green>.05){ float bed=smoothstep(.55,.66,ns(p*.13+40.)+(med-.5)*.2)*(1.-worn)*(1.-wood); vec2 q=p*1.9,k=floor(q); vec2 r=hsh2(k+17.3),d=q-k-.25-.5*r; float h=hsh(k+91.7),kind=ns(p*.045+77.),a=atan(d.y,d.x),pet=.17*(.72+.28*cos(a*5.+h*6.)); float m=smoothstep(pet,pet*.7,length(d))*step(1.-bed*.34-.012,h)*green; c=mix(c,c*.7,smoothstep(.24,.1,length(d-vec2(.05,.07)))*step(1.-bed*.34-.012,h)*green*.6);
    vec3 fc=kind<.42?vec3(1.,.99,.94):kind<.6?vec3(1.,.87,.30):vec3(1.,.74,.84); c=mix(c,fc,m*.95); c=mix(c,vec3(1.,.72,.18),smoothstep(.07,.03,length(d))*step(1.-bed*.34-.012,h)*green*(kind<.42||kind>.6?1.:0.)); }

  /* stones: a lit side, a dark side, a shadow. More of them along the roads */
  for(int l=0;l<2;l++){ float cs=l==0?1.9:.8; vec2 k=floor(p/cs); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 q=k+vec2(i,j),r=hsh2(q+31.4+cs),o=(q+.2+.6*r)*cs; float h=hsh(q+4.9+cs),near=smoothstep(.1,.5,worn)*.10+(l==0?.055:.03)+wood*.03; if(h>near)continue;
      float R=cs*(.055+.085*hsh(q+8.8)),a=h*90.; vec2 d=p-o,e=vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a))*vec2(1.,1.35); float rr=length(e)*(1.+.10*sin(atan(e.y,e.x)*3.+a)),sh=length((d+uL.xz/uL.y*R*.62)*vec2(1.,1.2));
      c*=1.-smoothstep(R*1.25,R*.75,sh)*.36; float in1=smoothstep(R,R*.86,rr); vec3 sc=mix(vec3(.60,.58,.58),vec3(.80,.76,.70),hsh(q+83.1)); float up=dot(normalize(d+1e-4),normalize(uL.xz))*smoothstep(0.,R,length(d)); sc*=up>.15?1.12:up<-.35?.70:.94; if(uSnow>.5)sc=mix(sc,vec3(.95,.98,1.),step(-.2,up)*.9); c=mix(c,sc,in1); } }

  if(uSnow>.5){ c*=vec3(.95,.97,1.); float dr=ns(p*vec2(.10,.17)+3.)+(med-.5)*.24+(fin-.5)*.07; c*=mix(vec3(.80,.88,.99),vec3(1.),smoothstep(.40,.47,dr)); c*=mix(vec3(.90,.94,1.),vec3(1.),smoothstep(.56,.61,dr)); float rip=sin(dot(p,vec2(1.1,2.3))+ns(p*.35)*7.)*.5+.5; c=mix(c,c*vec3(.90,.95,1.02),smoothstep(.55,.9,rip)*.5*(1.-worn)); c=mix(c,vec3(1.),smoothstep(.86,.97,rip)*.35*(1.-worn)); vec2 t=strokes(p+9.,1.3,.5,.05); c=mix(c,vec3(.62,.56,.42),t.x*step(.80,t.y)*.75); }

  /* hills: one tone lighter with every step up, a clean line between */
  if(hy>.02){ float e=(tiny-.5)*.10,b1=smoothstep(.1,.16,hy+e),b2=smoothstep(1.3,1.36,hy+e),b3=smoothstep(2.6,2.66,hy+e); c=mix(c,mix(uG[2],vec3(1.),.08),(b1*.42+b2*.24+b3*.22)*.8); c*=1.-.20*clamp(smoothstep(.16,.1,abs(hy+e-.16))+smoothstep(.07,.03,abs(hy+e-1.33))+smoothstep(.06,.02,abs(hy+e-2.63)),0.,1.); }
  /* light on slopes */
  float d=dot(N,uL),flatd=uL.y; vec3 ts=uSnow>.5?vec3(.56,.71,.96):mix(uShade,uShade*vec3(.86,.92,1.12),.35); float sl=smoothstep(flatd-.05,flatd-.22,d); c*=mix(vec3(1.),ts,sl*(uSnow>.5?.68:.52)); c=mix(c,min(c*1.10+.03,vec3(1.)),smoothstep(flatd+.04,flatd+.09,d)*.6);
  if(uWet>0.)c*=.86;
  /* the low sun picks out every small rise, and dust lies in the hollows. Painted once, so it costs nothing later */
  { vec2 ld=normalize(uL.xz); float a=ns(p*.35),b=ns(p*.35+ld*.35); vec2 w=vec2(p.x*1.31+p.y*.74,p.y*1.12-p.x*.66); float e=ns(w+a*2.3),g=ns(w+b*2.3+.33); c*=1.+clamp((a-b)*.62+(e-g)*.30,-.4,.4)*mix(.95,.55,uWet); }
  O=vec4(clamp(c,0.,1.),1.);
}`,Rs=`#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN;
uniform mat4 uVP;
out vec3 vW,vN;
void main(){vW=aP;vN=aN;gl_Position=uVP*vec4(aP,1.);}`,As=`#version 300 es
precision highp float; precision highp int;
in vec3 vW,vN;
uniform vec3 uL,uE,uFog,uShade,uSun,uG[4],uSkyA,uSkyB;
uniform float uFogD,uT,uLine,uWet,uSnow,uPicOn; uniform sampler2D uPic; uniform vec3 uAvg;
uniform vec4 uMar[3],uWod[4],uRiv,uFrd[2];
uniform vec4 uFir[4]; // camp fires at night: x, z, how far they shine, how strong
out vec4 O;
${de}${ls}
uniform sampler2D uGnd; uniform float uGo; // the painted ground, and whether it is ready
void main(){
  vec2 p=vW.xz;
  vec3 N=normalize(vN),V=normalize(uE-vW),L=normalize(uL);
  float px=length(fwidth(p));
  float detailFade=smoothstep(.65,.06,px);
  float fineFade=smoothstep(.38,.03,px);
  float isSnow=uSnow;

  /* the painted ground (see PAINT_FS). Outside it, below the trees, two tones are enough */
  vec2 gu=p/vec2(${ue}.,${je}.),gq=abs(gu); float inn=uGo*smoothstep(1.,.97,max(gq.x,gq.y));
  vec3 c=vec3(0.);
  if(inn<1.){ float n1=ns(p*.082)+.48*ns(p*.21+7.3); c=mix(uG[1]*vec3(.72,.80,.80),uG[0]*vec3(.80,.86,.82),smoothstep(.50,.66,n1)); if(uGo<.5)c=mix(c,uG[0],.7);
    if(uPicOn>0.){ vec2 q1=p/17.; c*=mix(vec3(1.),clamp(texture(uPic,q1).rgb/uAvg,.45,1.7),.8*uPicOn); } if(uWet>0.)c*=.86; }
  if(inn>0.)c=mix(c,texture(uGnd,gu*.5+.5,-.5).rgb,inn);


  /* mud / marshes: dark wet shine and reflective puddles */
  for(int i=0;i<3;i++){
    if(uMar[i].z>0.){
      float d=length((p-uMar[i].xy)/uMar[i].zw)+(ns(p*.45)-.5)*.35;
      float m=smoothstep(1.06,.98,d);
      float mIn=smoothstep(1.,.90,d);
      float mn=ns(p*.55);
      vec3 mud=mix(vec3(.40,.29,.21),vec3(.25,.18,.15),smoothstep(.44,.56,mn+(ns(p*2.3)-.5)*.25));
      float pn=ns(p*vec2(.34,.58)+9.)+(ns(p*1.9+3.)-.5)*.10,puddle=smoothstep(.52,.55,pn); mud*=1.-smoothstep(.46,.52,pn)*(1.-puddle)*.35; // a dark wet rim around every puddle
      vec3 skyRef=mix(uSkyB,uSkyA,.35)*vec3(.72,.82,.88);
      mud=mix(mud,skyRef,puddle*.72);
      float rip=ns(p*vec2(1.4,2.8)+vec2(uT*.28,uT*.16));
      vec3 mN=normalize(vec3((rip-.5)*.22,1.,(ns(p*vec2(2.2,1.2)-uT*.2)-.5)*.22));
      float sp=pow(max(dot(mN,normalize(L+V)),0.),28.);
      float fres=pow(1.-max(dot(mN,V),0.),3.);
      mud+=skyRef*fres*(.22+.32*puddle)+uSun*vec3(1.,.96,.86)*sp*(.38+.75*puddle);
      c=mix(c,mix(c*.68,mud,mIn),m);
    }
  }

  /* rain: darkened wet ground, reflective puddles, and raindrop ripples */
  if(uWet>0.){
    float qn=ns(p*vec2(.16,.24)+4.)+(ns(p*.9+2.)-.5)*.10,q=smoothstep(.58,.605,qn); c*=1.-smoothstep(.52,.58,qn)*(1.-q)*.30;
    vec3 pRef=mix(uSkyB,uSkyA,.42)*vec3(.76,.84,.92);
    float fres=pow(1.-max(dot(N,V),0.),3.);
    float rSpec=pow(max(dot(N,normalize(L+V)),0.),22.)*.45;
    float dropT=fract(uT*1.8+hsh(floor(p*.75))*6.28);
    float dropD=length(fract(p*.75)-.5);
    float ring=smoothstep(.045,0.,abs(dropD-dropT*.36))*(1.-dropT)*fineFade;
    vec3 pud=pRef*(.78+.32*fres)+uSun*rSpec+vec3(.88,.94,1.)*ring*.42;
    float cl=ns(p*vec2(.05,.09)+vec2(uT*.03,2.)); pud=mix(pud,mix(uSkyB,vec3(1.),.35),smoothstep(.55,.62,cl)*.45); c=mix(c,pud,q*.80);
  }

  /* river: moving waves, foam at the edge, and sun sparkles */
  float inRiver=0.;
  if(uRiv.z>0.){
    float wob=(ns(p*vec2(.28,.12))-.5)*.95;
    float e=abs(p.y-uRiv.y)+wob,R=uRiv.w;
    float w1=ns(p*vec2(.32,.85)+vec2(-uT*.62,uT*.08));
    float w2=ns(p*vec2(.75,1.9)+vec2(-uT*1.15,-uT*.22)+4.7);
    float wave=w1*.65+w2*.35;
    vec3 deepW=mix(vec3(.05,.08,.09),uSkyA*.4,.35);
    vec3 midW=mix(vec3(.10,.15,.16),uSkyB*.6,.30);
    vec3 litW=mix(vec3(.24,.30,.31),uSkyB*.9,.45);
    vec3 w=mix(deepW,midW,smoothstep(.42,.50,wave));
    w=mix(w,litW,smoothstep(.66,.73,wave));
    float crest=smoothstep(.79,.84,ns(p*vec2(.55,2.7)+vec2(-uT*1.25,2.4)));
    w=mix(w,uSkyB,crest*.35);
    float fo=0.;
    for(int i=0;i<2;i++)if(uFrd[i].z>0.)fo=max(fo,smoothstep(1.04,.84,length((p-uFrd[i].xy)/vec2(uFrd[i].z,uFrd[i].w))+(ns(p*.75)-.5)*.18));
    vec3 sh=mix(vec3(.20,.24,.23),vec3(.34,.29,.21),smoothstep(.44,.60,ns(p*vec2(.9,1.2)+2.)));
    sh=mix(sh,uSkyB,step(.78,ns(p*vec2(.8,2.6)+vec2(-uT*1.35,0.)))*.75);
    sh=mix(sh,vec3(.48,.47,.49),smoothstep(.76,.80,ns(p*1.8+9.))*.75);
    w=mix(w,sh,fo);
    vec3 wN=normalize(vec3((w2-.5)*.26,1.,(w1-.5)*.22));
    float wFres=pow(1.-max(dot(wN,V),0.),3.);
    w=mix(w,uSkyB,wFres*.45);
    float spDir=pow(max(dot(wN,normalize(L+V)),0.),24.);
    float sparkN=ns(p*vec2(2.6,3.8)+vec2(-uT*2.4,uT*1.3))*ns(p*vec2(4.2,2.1)+vec2(uT*1.7,-uT*1.9));
    float sparkle=smoothstep(.48,.62,sparkN)*(.32+1.35*spDir)*detailFade;
    w+=uSun*sparkle*.30;
    float be=e+(ns(p*1.6)-.5)*.7,bank=smoothstep(R+1.75,R+1.55,be); c*=1.-smoothstep(R+2.1,R+1.7,be)*(1.-bank)*.20;
    c=mix(c,mix(uG[3],uG[3]*.6,smoothstep(R+1.0,R+.25,e+(ns(p*2.6+4.)-.5)*.5))*(.92+.16*ns(p*4.)),bank*.92*(1.-isSnow*.6)); // sand, dark where the water licks it
    inRiver=smoothstep(R+.12,R-.12,e);
    c=mix(c,w,inRiver);
    float foamWave=sin(p.x*1.8-uT*3.2+ns(p*.9)*4.)*.08;
    float edgeFoam=smoothstep(.30,.10,abs(e-(R-.12)+foamWave))*smoothstep(.30,.55,ns(p*2.2-vec2(uT*1.1,0.))+.18); edgeFoam=max(edgeFoam,smoothstep(.12,.04,abs(e-(R-.75)+foamWave*2.2+(ns(p*.7+vec2(uT*.3,0.))-.5)*.5))*.55*step(.42,ns(p*1.4+vec2(-uT*.8,3.))));
    float fordFoam=fo*smoothstep(.65,.78,w2)*.42;
    c=mix(c,uSkyB*.9,clamp(edgeFoam*.4+fordFoam*.5,0.,1.));
  }

  float slopeSh=0.;
  c*=uSun+uShade*uSkyB*.35;

  /* snow: crisp small sparkles in the sunlight */
  if(isSnow>.35&&fineFade>.02&&inRiver<.5){
    vec2 sc=floor(p*2.8),sf=fract(p*2.8);
    vec2 sj=hsh2(sc+53.2);
    float sd=length(sf-(.2+.6*sj));
    float ang=sin(dot(V.xz,sj*18.-9.)+hsh(sc)*6.28);
    float spk=smoothstep(.12,.02,sd)*smoothstep(.88,.98,ang)*step(.76,hsh(sc+9.1))*(1.-slopeSh*.85)*fineFade*isSnow;
    c+=uSun*spk*.30;
  }

  /* drifting soft anime cloud shadows */
  float cn=ns(p*.022+vec2(uT*.022,uT*.013))+(ns(p*.09+vec2(uT*.03,0.))-.5)*.10,cs=smoothstep(.40,.78,cn)*.75;
  vec3 clSh=vec3(.60,.64,.72);
  c*=mix(vec3(1.),clSh,cs*(1.-inRiver*.45));

  /* night: warm light around the fires, with a clear edge: inside it shooters can see you */
  for(int i=0;i<4;i++)if(uFir[i].z>0.){float d=length(p-uFir[i].xy)/(uFir[i].z*1.7),fl=1.,w=clamp(1.-d,0.,1.);w*=w*uFir[i].w*fl;c+=(min(c,vec3(.40))+.02)*vec3(2.9,1.25,.42)*w;}

  /* field border dashed line */
  vec2 q=abs(p)-vec2(30.4,44.4);
  float eb=abs(max(q.x,q.y));
  float ds=step(.5,fract((q.x>q.y?p.y:p.x)*.22));
  c=mix(c,vec3(1.),smoothstep(.16+px,.1,eb)*ds*.55*uLine);
  if(max(q.x,q.y)>0.)c*=.92;

  c*=1.+(dot(N,L)-L.y)*1.3*(1.-inRiver); // slopes towards the sun are lighter
  vec3 q3=uE-vW; float ds3=length(q3),fd=ds3/(uFogD*1.55),f=1.-exp(-fd*fd*1.25),bk=smoothstep(-.35,.75,dot(-q3/ds3,L));
  f=min(1.,f+smoothstep(14.,75.,ds3)*.30*(1.-f)*(.4+.9*ns(p*.05+vec2(uT*.03,0.))));
  O=vec4(mix(c,mix(uFog,uFog+uSun*.22,bk*bk),f),1.);
}`,Ss=`#version 300 es
precision highp float; precision highp int;
out vec2 vU;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  vU=p*2.-1.;
  gl_Position=vec4(vU,.9999,1.);
}`,Fs=`#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec2 aQ; layout(location=1) in vec4 iA; layout(location=2) in vec4 iB; layout(location=3) in vec4 iC;
uniform mat4 uVP; uniform vec3 uR,uU; uniform int uFlat;
out vec2 vU; flat out vec4 vB; flat out vec4 vC; flat out vec2 vS;
void main(){ // iA xyz size | iB rotation, kind, life, aspect | iC colour
  float s=sin(iB.x),c=cos(iB.x); vec2 q=aQ*vec2(1.,iB.w)*iA.w; vec3 w;
  if(uFlat==1){q=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);w=iA.xyz+vec3(q.x,0.,q.y);}
  else {q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);w=iA.xyz+uR*q.x+uU*q.y;}
  gl_Position=uVP*vec4(w,1.); vU=aQ; vB=iB; vC=iC; vS=vec2(iA.w,iA.w*iB.w);
}`,ps=`#version 300 es
precision highp float; precision highp int;
out vec2 vU;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  vU=p;
  gl_Position=vec4(p*2.-1.,0.,1.);
}`,ks=`#version 300 es
precision highp float; precision highp int;
in vec2 vU;
uniform sampler2D uTex;
uniform vec2 uPx,uKeep; // uKeep: bright parts only, or the whole picture (for the film)
out vec4 O;
void main(){
  vec3 c=(
    texture(uTex,vU+vec2(-.5,-.5)*uPx).rgb+
    texture(uTex,vU+vec2( .5,-.5)*uPx).rgb+
    texture(uTex,vU+vec2(-.5, .5)*uPx).rgb+
    texture(uTex,vU+vec2( .5, .5)*uPx).rgb
  )*.25;
  float lum=dot(c,vec3(.2126,.7152,.0722));
  float mx=max(c.r,max(c.g,c.b));
  float br=mix(lum,mx,.36);
  float w=smoothstep(.62,1.0,br)*uKeep.x+uKeep.y;
  O=vec4(c*w,1.);
}`,vs=`#version 300 es
precision highp float; precision highp int;
in vec2 vU;
uniform sampler2D uTex;
uniform vec2 uDir;
out vec4 O;
void main(){
  vec3 sum=texture(uTex,vU).rgb*.227027;
  float W[4]=float[4](.1945946,.1216216,.054054,.016216);
  for(int i=0;i<4;i++){
    vec2 off=uDir*(float(i+1)*1.38);
    sum+=(texture(uTex,vU+off).rgb+texture(uTex,vU-off).rgb)*W[i];
  }
  O=vec4(sum,1.);
}`;class gs{constructor(t){const e=this.gl=t.getContext("webgl2",{antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"})||(/[?&]flat\b/.test(location.search)?new Proxy({},{get:(h,o)=>/^[A-Z_\d]+$/.test(o)?1:()=>({name:""}),set:()=>!0}):null);if(!e)throw new Error("no webgl2");this.cv=t,this.toon=this.prog(ze,bs),this.landP=this.prog(Rs,As),this.paintP=this.prog(ds,Es),this.gt=null,this.gi=0,this.go=0,this.gp=0,this.sky=this.prog(Ss,ws),this.fx=this.prog(Fs,Ce),this.postExt=this.prog(ps,ks),this.postBlur=this.prog(ps,vs),this.postComp=this.prog(ps,$s),this.models={},this.none=e.createVertexArray();const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),this.fxVao=e.createVertexArray(),e.bindVertexArray(this.fxVao),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.fxBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.fxBuf);for(let h=0;h<3;h++)e.enableVertexAttribArray(1+h),e.vertexAttribPointer(1+h,4,e.FLOAT,!1,48,h*16),e.vertexAttribDivisor(1+h,1);e.bindVertexArray(null),this.env={};{const o=new Uint8Array(65536),r=new Uint8Array(256*256*4);let n=9241;for(let i=0;i<256*256;i++)n=Math.imul(n^n>>>15,739982445)+2654435769|0,o[i]=(n^n>>>13)>>>11&255;for(let i=0;i<256;i++)for(let d=0;d<256;d++){const f=(d+i*256)*4,p=d+1&255,A=(i+1&255)*256;r[f]=o[d+i*256],r[f+1]=o[p+i*256],r[f+2]=o[d+A],r[f+3]=o[p+A]}this.nsT=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.nsT),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,256,256,0,e.RGBA,e.UNSIGNED_BYTE,r);for(const[i,d]of[[e.TEXTURE_MIN_FILTER,e.NEAREST],[e.TEXTURE_MAG_FILTER,e.NEAREST],[e.TEXTURE_WRAP_S,e.REPEAT],[e.TEXTURE_WRAP_T,e.REPEAT]])e.texParameteri(e.TEXTURE_2D,i,d);e.bindTexture(e.TEXTURE_2D,null)}this._mar=new Float32Array(12),this._wod=new Float32Array(16),this._frd=new Float32Array(8),this._skyA=new Float32Array([.28,.62,.98]),this._skyB=new Float32Array([.84,.93,1]),this._g0=new Float32Array([.52,.74,.4]);const a=e.getParameter(e.MAX_SAMPLES);this.maxSamples=typeof a=="number"?Math.min(4,a):0,this.noPost=typeof a!="number",this.post=null,this._postOn=!1,this.pics={}}noise(t){const e=this.gl;e.activeTexture(e.TEXTURE0+2),e.bindTexture(e.TEXTURE_2D,this.nsT),e.uniform1i(t.uNs,2),e.activeTexture(e.TEXTURE0)}pic(t,e,s,a,h){const o=this.gl;let r=e&&this.pics[e];if(e&&!r){r=this.pics[e]={t:null,a:0};const n=new Image;n.onload=()=>{if(o.isContextLost())return;const i=o.createTexture(),d=h?o.MIRRORED_REPEAT:o.REPEAT;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,i),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,n),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,h?o.LINEAR:o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,d),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,h?o.CLAMP_TO_EDGE:d),o.bindTexture(o.TEXTURE_2D,null),r.t=i},n.src=window.ART&&ART[e]||"art/"+e+".webp"}r&&r.t&&(r.a=Math.min(1,r.a+.04)),o.activeTexture(o.TEXTURE0+t),o.bindTexture(o.TEXTURE_2D,r&&r.t||null),o.uniform1i(s,t),o.uniform1f(a,r?r.a:0),o.activeTexture(o.TEXTURE0)}prog(t,e){const s=this.gl,a=s.createProgram(),h=n=>n.replace(/smoothstep\(/g,"ss(").replace("precision highp int;","precision highp int; float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}");for(const[n,i]of[[s.VERTEX_SHADER,t],[s.FRAGMENT_SHADER,e]]){const d=s.createShader(n);if(s.shaderSource(d,h(i)),s.compileShader(d),!s.getShaderParameter(d,s.COMPILE_STATUS)&&!s.isContextLost())throw new Error(s.getShaderInfoLog(d));s.attachShader(a,d)}if(s.linkProgram(a),!s.getProgramParameter(a,s.LINK_STATUS)&&!s.isContextLost())throw new Error(s.getProgramInfoLog(a));const o={},r=s.getProgramParameter(a,s.ACTIVE_UNIFORMS);for(let n=0;n<r;n++){const i=s.getActiveUniform(a,n).name.replace("[0]","");o[i]=s.getUniformLocation(a,i)}return{p:a,u:o}}ensurePost(t,e){if(this.noPost||t<4||e<4)return!1;const s=this.gl;if(this.post&&this.post.w===t&&this.post.h===e)return this.post.ok;if(this.post){const T=this.post;for(const G of[T.msFbo,T.resFbo,T.bFbo0,T.bFbo1,T.bFbo2,T.dFbo])G&&s.deleteFramebuffer(G);for(const G of[T.msCol,T.msDS])G&&s.deleteRenderbuffer(G);for(const G of[T.resTex,T.bTex0,T.bTex1,T.bTex2,T.dep])G&&s.deleteTexture(G);this.post=null}const a=(T,G)=>{const L=s.createTexture();return s.bindTexture(s.TEXTURE_2D,L),s.texImage2D(s.TEXTURE_2D,0,s.RGBA8,T,G,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),L},h=Math.max(2,t>>2),o=Math.max(2,e>>2),r=this.maxSamples,n=a(t,e),i=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,i),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,n,0);let d=null,f=null,p=null,A=!0;r>1?(d=s.createFramebuffer(),f=s.createRenderbuffer(),p=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,f),s.renderbufferStorageMultisample(s.RENDERBUFFER,r,s.RGBA8,t,e),s.bindRenderbuffer(s.RENDERBUFFER,p),s.renderbufferStorageMultisample(s.RENDERBUFFER,r,s.DEPTH24_STENCIL8,t,e),s.bindFramebuffer(s.FRAMEBUFFER,d),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,f),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,p),A=A&&s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE):(p=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,p),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH24_STENCIL8,t,e),s.bindFramebuffer(s.FRAMEBUFFER,i),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,p)),s.bindFramebuffer(s.FRAMEBUFFER,i),A=A&&s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;const E=a(h,o),g=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,g),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,E,0),A=A&&s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;const w=a(h,o),M=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,M),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,w,0),A=A&&s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;const _=a(h,o),C=s.createFramebuffer();return s.bindFramebuffer(s.FRAMEBUFFER,C),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_,0),s.bindTexture(s.TEXTURE_2D,null),s.bindRenderbuffer(s.RENDERBUFFER,null),s.bindFramebuffer(s.FRAMEBUFFER,null),this.post={bFbo2:C,bTex2:_,w:t,h:e,bw:h,bh:o,smp:r,msFbo:d,msCol:f,msDS:p,resFbo:i,resTex:n,bFbo0:g,bTex0:E,bFbo1:M,bTex1:w,ok:A},A}beginPost(t){const e=this.gl,s=this.cv.width,a=this.cv.height;if(!t&&!e.isContextLost()&&this.ensurePost(s,a)){const h=this.post;return e.bindFramebuffer(e.FRAMEBUFFER,h.msFbo||h.resFbo),e.viewport(0,0,s,a),this._postOn=!0,!0}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,s,a),this._postOn=!1,!1}depth(t){const e=this.gl;if(!t.dep){for(;e.getError();)if(e.isContextLost())return;t.dep=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.dep),e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH24_STENCIL8,t.w,t.h);for(const[s,a]of[[e.TEXTURE_MIN_FILTER,e.NEAREST],[e.TEXTURE_MAG_FILTER,e.NEAREST],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,s,a);e.bindTexture(e.TEXTURE_2D,null),t.dFbo=e.createFramebuffer(),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,t.dFbo),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,t.dep,0),t.fresh=1}e.bindFramebuffer(e.DRAW_FRAMEBUFFER,t.dFbo),e.blitFramebuffer(0,0,t.w,t.h,0,0,t.w,t.h,e.DEPTH_BUFFER_BIT,e.NEAREST),t.fresh&&(t.fresh=0,e.getError()&&(this.noDep=1))}endPost(){if(!this._postOn||!this.post)return;this._postOn=!1;const t=this.gl,e=this.post;e.msFbo&&(t.bindFramebuffer(t.READ_FRAMEBUFFER,e.msFbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,e.resFbo),t.blitFramebuffer(0,0,e.w,e.h,0,0,e.w,e.h,t.COLOR_BUFFER_BIT,t.NEAREST),this.focus&&!this.noDep&&this.depth(e)),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.disable(t.STENCIL_TEST),t.bindVertexArray(this.none),t.bindFramebuffer(t.FRAMEBUFFER,e.bFbo0),t.viewport(0,0,e.bw,e.bh),t.useProgram(this.postExt.p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e.resTex),t.uniform1i(this.postExt.u.uTex,0),t.uniform2f(this.postExt.u.uPx,1/e.w,1/e.h),t.uniform2f(this.postExt.u.uKeep,1,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,e.bFbo1),t.useProgram(this.postBlur.p),t.bindTexture(t.TEXTURE_2D,e.bTex0),t.uniform1i(this.postBlur.u.uTex,0),t.uniform2f(this.postBlur.u.uDir,1/e.bw,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,e.bFbo0),t.bindTexture(t.TEXTURE_2D,e.bTex1),t.uniform2f(this.postBlur.u.uDir,0,1/e.bh),t.drawArrays(t.TRIANGLES,0,3);const s=this.focus;if(s&&s[2]>0){const a=(h,o,r)=>{t.bindFramebuffer(t.FRAMEBUFFER,h),t.useProgram(o.p),t.bindTexture(t.TEXTURE_2D,r),t.uniform1i(o.u.uTex,0)};a(e.bFbo1,this.postExt,e.resTex),t.uniform2f(this.postExt.u.uPx,1.8/e.w,1.8/e.h),t.uniform2f(this.postExt.u.uKeep,0,1),t.drawArrays(t.TRIANGLES,0,3),a(e.bFbo2,this.postBlur,e.bTex1),t.uniform2f(this.postBlur.u.uDir,.9/e.bw,0),t.drawArrays(t.TRIANGLES,0,3),a(e.bFbo1,this.postBlur,e.bTex2),t.uniform2f(this.postBlur.u.uDir,0,.9/e.bh),t.drawArrays(t.TRIANGLES,0,3)}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,e.w,e.h),t.useProgram(this.postComp.p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e.resTex),t.uniform1i(this.postComp.u.uTex,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,e.bTex0),t.uniform1i(this.postComp.u.uBloom,1),t.uniform1f(this.postComp.u.uTime,this.env.t%61),t.uniform1f(this.postComp.u.uWarm,this.env.warm===void 0?1:this.env.warm),t.drawArrays(t.TRIANGLES,0,3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0+2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.enable(t.DEPTH_TEST)}model(t,e,s,a,h){const o=this.gl,r=o.createVertexArray(),n=o.createBuffer(),i=o.createBuffer(),d=this.nb0||o.createBuffer();o.bindVertexArray(r),o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,new Float32Array(e.v),o.STATIC_DRAW),[[0,3,0],[1,3,12],[2,3,24],[3,2,36],[4,3,44]].forEach(([f,p,A])=>{o.enableVertexAttribArray(f),o.vertexAttribPointer(f,p,o.FLOAT,!1,56,A)}),o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,i),o.bufferData(o.ELEMENT_ARRAY_BUFFER,new Uint16Array(e.ix),o.STATIC_DRAW),o.bindBuffer(o.ARRAY_BUFFER,d);for(let f=0;f<5;f++)o.enableVertexAttribArray(5+f),o.vertexAttribPointer(5+f,4,o.FLOAT,!1,80,f*16),o.vertexAttribDivisor(5+f,1);if(o.bindVertexArray(null),this.nb0)return{vao:r,n:e.ix.length,off:0};this.models[t]={vao:r,nb:d,n:e.ix.length,off:0,lo:null,hi:null,mk:h||null,N:[0,0,0],lv:new Uint8Array(16),act:s,data:new Float32Array(320),c:0,tris:e.ix.length/3,verts:e.n},a&&(this.nb0=d,this.models[t].lo=this.model(t,a,s),this.nb0=null)}begin(t,e){this.eye=t,this.fw=e;for(const s in this.models){const a=this.models[s];a.c=0,a.N[0]=a.N[1]=a.N[2]=0}}inst(t,e,s,a,h,o,r,n,i,d,f,p,A,E,g,w,M,_=0,C=0,T=0,G=0){const L=A&&this.models[t+"_r"]||this.models[t];if(!L)return;if((L.c+1)*20>L.data.length){const J=new Float32Array(L.data.length*2);J.set(L.data),L.data=J;const xt=new Uint8Array(L.lv.length*2);xt.set(L.lv),L.lv=xt}let Y=this.rich&&L.mk&&!this.coarse?0:1;if(this.eye){const J=e-this.eye[0],xt=s-this.eye[1],$=a-this.eye[2],Lt=J*J+xt*xt+$*$;!Y&&(Lt>170||this.fw&&J*this.fw[0]+xt*this.fw[1]+$*this.fw[2]<-1.5)&&(Y=1),Lt>1e3&&L.lo&&(Y=2)}L.lv[L.c]=Y,L.N[Y]++;const Z=L.data,D=L.c++*20;Z[D]=e,Z[D+1]=s,Z[D+2]=a,Z[D+3]=h,Z[D+4]=o,Z[D+5]=r,Z[D+6]=n,Z[D+7]=i,Z[D+8]=d,Z[D+9]=f,Z[D+10]=p,Z[D+11]=A,Z[D+12]=E,Z[D+13]=g,Z[D+14]=w,Z[D+15]=M,Z[D+16]=_,Z[D+17]=C,Z[D+18]=T,Z[D+19]=G}order(t){const e=this.gl,s=t.c,a=t.N;let h=t.data;if(a[0]!==s&&a[1]!==s&&a[2]!==s){(!this.tmp||this.tmp.length<s*20)&&(this.tmp=new Float32Array(t.data.length));const o=[0,a[0],a[0]+a[1]];h=this.tmp;for(let r=0;r<s;r++){const n=r*20,i=o[t.lv[r]]++*20;for(let d=0;d<20;d++)h[i+d]=t.data[n+d]}}a[0]&&!t.hi&&(this.nb0=t.nb,t.hi=this.model(null,t.mk(),t.act),this.nb0=null),e.bindBuffer(e.ARRAY_BUFFER,t.nb),e.bufferData(e.ARRAY_BUFFER,h.subarray(0,s*20),e.DYNAMIC_DRAW)}draw(t,e,s,a){const h=this.gl;if(h.bindVertexArray(e.vao),e.off!==s){e.off=s,h.bindBuffer(h.ARRAY_BUFFER,t.nb);for(let o=0;o<5;o++)h.vertexAttribPointer(5+o,4,h.FLOAT,!1,80,s*80+o*16)}h.drawElementsInstanced(h.TRIANGLES,e.n,h.UNSIGNED_SHORT,0,a)}toonPass(t,e,s){const a=this.gl,h=this.toon,{p:o,u:r}=h,n=this.env;a.useProgram(o),a.uniformMatrix4fv(r.uVP,!1,t.vp),a.uniform1f(r.uT,n.t),a.uniform1i(r.uPass,e),a.uniform3fv(r.uL,n.L),a.uniform3fv(r.uPal,this.pal),r.uPx&&a.uniform3fv(r.uPx,Zs),a.uniform3fv(r.uE,t.eye),a.uniform3fv(r.uShade,n.shade),a.uniform3fv(r.uFog,n.fog),a.uniform3fv(r.uSun,n.sun),a.uniform1f(r.uFogD,n.fogD),a.uniform1f(r.uInk,t.ink*(this.rich?.66:1)),r.uNs&&this.noise(r),a.uniform1f(r.uSnowT,n.fogD>400?0:n.snow||0);const i=n.fogD>400;a.uniform4fv(r.uFir,i||!this._fir?this._fir0||(this._fir0=new Float32Array(16)):this._fir),i||!n.sky?(this._skyA[0]=.28,this._skyA[1]=.62,this._skyA[2]=.98,this._skyB[0]=.84,this._skyB[1]=.93,this._skyB[2]=1):(this._skyA[0]=n.sky[0][0],this._skyA[1]=n.sky[0][1],this._skyA[2]=n.sky[0][2],this._skyB[0]=n.sky[1][0],this._skyB[1]=n.sky[1][1],this._skyB[2]=n.sky[1][2]),i||!n.g?(this._g0[0]=.42,this._g0[1]=.35,this._g0[2]=.25):(this._g0[0]=n.g[0],this._g0[1]=n.g[1],this._g0[2]=n.g[2]),a.uniform3fv(r.uSkyA,this._skyA),a.uniform3fv(r.uSkyB,this._skyB),a.uniform3fv(r.uG0,this._g0);for(const d in this.models){const f=this.models[d];if(!f.c||s&&s(d))continue;a.uniform1i(r.uAct,f.act);const p=f.N;if(!e){this.draw(f,f.lo||f,0,f.c);continue}p[0]&&this.draw(f,f.hi,0,p[0]),p[1]&&this.draw(f,f,p[0],p[1]),p[2]&&this.draw(f,f.lo,p[0]+p[1],p[2])}}toonAll(t,e){const s=this.gl;for(const a in this.models)this.models[a].c&&this.order(this.models[a]);s.enable(s.DEPTH_TEST),s.enable(s.CULL_FACE),e||(s.enable(s.STENCIL_TEST),s.stencilFunc(s.EQUAL,0,255),s.stencilOp(s.KEEP,s.KEEP,s.INCR),s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),s.disable(s.CULL_FACE),this.toonPass(t,0,a=>a==="tuft"||a==="crag"||a==="bush"),s.enable(s.CULL_FACE),s.depthMask(!0),s.disable(s.BLEND),s.disable(s.STENCIL_TEST)),s.cullFace(s.BACK),this.toonPass(t,2)}fxPass(t,e,s,a){if(!s)return;const h=this.gl,{p:o,u:r}=this.fx;h.useProgram(o),h.uniformMatrix4fv(r.uVP,!1,t.vp),h.uniform3fv(r.uR,t.right),h.uniform3fv(r.uU,t.up),this.noise(r),h.uniform1i(r.uFlat,a?1:0),h.uniform1f(r.uT,this.env.t),h.enable(h.BLEND),h.blendFunc(h.SRC_ALPHA,h.ONE_MINUS_SRC_ALPHA),h.depthMask(!1),h.disable(h.CULL_FACE),a&&(h.enable(h.POLYGON_OFFSET_FILL),h.polygonOffset(-2,-2)),h.bindVertexArray(this.fxVao),h.bindBuffer(h.ARRAY_BUFFER,this.fxBuf),h.bufferData(h.ARRAY_BUFFER,e.subarray(0,s*12),h.DYNAMIC_DRAW),h.drawArraysInstanced(h.TRIANGLE_STRIP,0,4,s),h.depthMask(!0),h.disable(h.BLEND),h.disable(h.POLYGON_OFFSET_FILL)}land(t){t.bridge&&(t=Object.assign({},t,{bridge:null})),this.gi=this.go=this.gp=0;const e=this.gl,s=[],a=[],h=[],o=[];for(let n=-190;n<-36;n+=14)h.push(n);for(let n=-36;n<=36;n+=1.2)h.push(n);for(let n=40;n<=196;n+=14)h.push(n);for(let n=-200;n<-48;n+=14)o.push(n);for(let n=-48;n<=48;n+=1.2)o.push(n);for(let n=54;n<=210;n+=14)o.push(n);for(const n of o)for(const i of h){const d=_t(t,i,n),f=.25,p=_t(t,i-f,n)-_t(t,i+f,n),A=_t(t,i,n-f)-_t(t,i,n+f),E=j.norm([p,2*f,A]);s.push(i,d,n,...E)}const r=h.length;for(let n=0;n<o.length-1;n++)for(let i=0;i<r-1;i++){const d=i+n*r;a.push(d,d+r,d+1,d+1,d+r,d+r+1)}this.lv||(this.lv=e.createVertexArray(),this.lb=e.createBuffer(),this.li=e.createBuffer()),e.bindVertexArray(this.lv),e.bindBuffer(e.ARRAY_BUFFER,this.lb),e.bufferData(e.ARRAY_BUFFER,new Float32Array(s),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,24,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,24,12),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.li),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(a),e.STATIC_DRAW),e.bindVertexArray(null),this.ln=a.length,this.landO=t}paint(){const t=this.gl,e=this.env,{p:s,u:a}=this.paintP,h=this.landO,o=e.pic&&e.pic[1],r=this.pics[o];if(r&&r.t&&!this.gp&&(this.gp=1,this.gi=0),this.gi>15)return;if(!this.gt){this.gt=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.gt),t.texStorage2D(t.TEXTURE_2D,12,t.RGBA8,Le,Le);for(const[d,f]of[[t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,d,f);this.gf=t.createFramebuffer(),t.bindTexture(t.TEXTURE_2D,null),this.gn=1}const n=t.getParameter(t.FRAMEBUFFER_BINDING);t.bindFramebuffer(t.FRAMEBUFFER,this.gf),this.gn&&(this.gn=0,t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.gt,0)),t.useProgram(s),t.uniform3fv(a.uL,e.L),t.uniform3fv(a.uShade,e.shade),t.uniform3fv(a.uG,e.g),t.uniform1f(a.uSnow,e.snow||0),t.uniform1f(a.uWet,e.wet||0),t.uniform1f(a.uLeaf,e.leaf||0),this.noise(a),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,r&&r.t||null),t.uniform1i(a.uPic,0),t.uniform1f(a.uPicOn,r&&r.t?1:0),t.uniform3fv(a.uAvg,ge[o]||ge.grass);const i=this._wod;i.fill(0),(h.wood||[]).slice(0,4).forEach((d,f)=>i.set([d.x,d.z,d.r,0],f*4)),t.uniform4fv(a.uWod,i),t.viewport(0,0,Le,Le),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.bindVertexArray(this.lv);for(let d=0;d<2&&this.gi<16;d++,this.gi++)t.scissor(this.gi%4*Le/4,(this.gi>>2)*Le/4,Le/4,Le/4),t.drawElements(t.TRIANGLES,this.ln,t.UNSIGNED_SHORT,0);t.disable(t.SCISSOR_TEST),t.bindFramebuffer(t.FRAMEBUFFER,n),t.viewport(0,0,this.cv.width,this.cv.height),this.gi>15&&(t.bindTexture(t.TEXTURE_2D,this.gt),t.generateMipmap(t.TEXTURE_2D),this.go=1),t.bindTexture(t.TEXTURE_2D,null)}ground(t,e){this.paint();const s=this.gl,a=this.env,{p:h,u:o}=this.landP,r=this.landO;s.activeTexture(s.TEXTURE0+3),s.bindTexture(s.TEXTURE_2D,this.gt),s.activeTexture(s.TEXTURE0),s.useProgram(h),s.uniformMatrix4fv(o.uVP,!1,t.vp),s.uniform3fv(o.uL,a.L),s.uniform3fv(o.uE,t.eye),s.uniform3fv(o.uFog,a.fog),s.uniform3fv(o.uShade,a.shade),s.uniform3fv(o.uSun,a.sun),s.uniform3fv(o.uG,a.g),a.sky?(this._skyA[0]=a.sky[0][0],this._skyA[1]=a.sky[0][1],this._skyA[2]=a.sky[0][2],this._skyB[0]=a.sky[1][0],this._skyB[1]=a.sky[1][1],this._skyB[2]=a.sky[1][2]):(this._skyA[0]=.28,this._skyA[1]=.62,this._skyA[2]=.98,this._skyB[0]=.84,this._skyB[1]=.93,this._skyB[2]=1),s.uniform3fv(o.uSkyA,this._skyA),s.uniform3fv(o.uSkyB,this._skyB),s.uniform1f(o.uFogD,a.fogD),s.uniform1f(o.uT,a.t),s.uniform1f(o.uLine,e),s.uniform1i(o.uGnd,3),s.uniform1f(o.uGo,this.go),this.noise(o);const n=this._mar,i=this._wod,d=this._frd;n.fill(0),i.fill(0),d.fill(0);const f=this._fir||(this._fir=new Float32Array(16));f.fill(0),(r.fire||[]).concat(r.glow||[]).slice(0,4).forEach((E,g)=>f.set([E.x,E.z,E.r||dt.dark[1],(E.w||1)*(a.glow||.35)*(1.45*Air.flame(a.t,g+1)-.4)],g*4)),s.uniform4fv(o.uFir,f),(r.marsh||[]).slice(0,3).forEach((E,g)=>n.set([E.x,E.z,E.r,E.rz||E.r],g*4)),(r.wood||[]).slice(0,4).forEach((E,g)=>i.set([E.x,E.z,E.r,0],g*4)),s.uniform4fv(o.uMar,n),s.uniform4fv(o.uWod,i);const p=(r.river||[])[0];(r.ford||[]).slice(0,2).forEach((E,g)=>d.set([E.x,E.z,E.r,E.rz||E.r],g*4)),s.uniform4f(o.uRiv,0,p?p.z:0,p?1:0,p?p.rz:1),s.uniform4fv(o.uFrd,d),s.uniform1f(o.uWet,a.wet||0),s.uniform1f(o.uSnow,a.snow||0);const A=a.pic&&a.pic[1];this.pic(0,A,o.uPic,o.uPicOn),s.uniform3fv(o.uAvg,ge[A]||ge.grass),s.enable(s.DEPTH_TEST),s.enable(s.CULL_FACE),s.cullFace(s.BACK),s.bindVertexArray(this.lv),s.drawElements(s.TRIANGLES,this.ln,s.UNSIGNED_SHORT,0)}skyPass(t){const e=this.gl,s=this.env,{p:a,u:h}=this.sky;e.useProgram(a),e.uniformMatrix4fv(h.uIV,!1,ke.inv(t.vp)),e.uniform3fv(h.uE,t.eye),e.uniform3fv(h.uA,s.sky[0]),e.uniform3fv(h.uB,s.sky[1]),e.uniform3fv(h.uC1,s.sky[2]),e.uniform3fv(h.uC2,s.sky[3]),e.uniform3fv(h.uL,s.L),e.uniform3fv(h.uFog,s.fog),e.uniform1f(h.uT,s.t),this.noise(h),e.uniform3fv(h.uSun,s.sun),e.uniform1f(h.uNight,s.night||0),e.uniform1f(h.uRidge,s.ridge===void 0?1:s.ridge),e.uniform1f(h.uSnow,s.snow||0),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!1),e.disable(e.CULL_FACE),e.bindVertexArray(this.none),e.drawArrays(e.TRIANGLES,0,3),e.depthMask(!0),e.depthFunc(e.LESS)}}const Ye=x=>{const t=parseInt(x.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},bs=`#version 300 es
precision highp float; precision highp int;
in vec3 vN; in vec3 vW; in vec3 vLP; flat in vec3 vC; flat in int vK; flat in int vB; in float vF; in float vAO;
uniform vec4 uFir[4]; // fires: x, z, how far they shine, how strong
uniform int uPass; uniform vec3 uL,uE,uShade,uFog,uSun,uSkyA,uSkyB,uG0; uniform float uFogD,uSnowT;
out vec4 O;
${de}
void main(){
  vec3 q=uE-vW; float dist=length(q),fd=dist/(uFogD*1.55),fog=1.-exp(-fd*fd*1.25);
  if(uPass==0){O=vec4(uShade*.05,.50*(1.-fog));return;}
  vec3 n=normalize(vN),v=q/dist,L=uL; int k=vK; vec3 base=vC;
  if(k==26){O=vec4(mix(base*1.25+vec3(.2,.1,0.),uFog,fog*.6),1.);return;}
  if(k==11&&(vB==5||vB==17)){O=vec4(mix(vec3(.012,.012,.016),uFog,fog),1.);return;} // under a helmet there is only shadow
  bool steel=(k==3||k==4||k==25||k==34||(k>=48&&k<=52)),mail=(k==30),gold=(k==10||k==28||k==56),scen=(vB==25||vB==26),leaf=(k==17||k==18);
  bool fur=(k==44||k==58||k==12||k==27||k==14||k==15||k==6||k==13||(k==21||k==22)&&vB>=7&&vB<=13),cloth=(k<=2||k==9||k==16||k==23||k==24||k==31||k==33||k>=40&&k!=44&&k!=56&&k!=58&&!steel);
  float near=smoothstep(46.,14.,dist);
  /* dirt, wear and weave: everything has been out in the rain and the dust */
  vec3 lp=vLP; float g1=ns(lp.xy*3.1+lp.z*2.3),g2=ns(lp.zy*11.+lp.x*7.),g=g1*.65+g2*.35;
  base*=mix(1.,.62+.72*g,scen?.55:.8);
  if(near>0.&&cloth&&!scen){float w=ns(vec2((lp.x+lp.z*.8)*60.,lp.y*7.))*.5+ns(vec2((lp.x-lp.z)*9.,lp.y*55.))*.5-.5;base*=1.+w*.22*near;n=normalize(n+vec3(g2-.5,0.,g1-.5)*.35*near);}
  if(near>0.&&fur){float h=ns(vec2((lp.x+lp.z)*26.,lp.y*7.));base*=.72+.56*mix(.5,h,near);n=normalize(n+vec3(h-.5,(h-.5)*.4,.5-h)*.5*near);}
  if(!scen){float m=smoothstep(.95,.05,lp.y+(g-.5)*.7)*.55;base=mix(base,uG0*(.55+.5*g),m);}
  if(uSnowT>0.){float s=smoothstep(.45,.85,n.y+(g-.5)*.4);base=mix(base,vec3(.70,.74,.80),s*uSnowT*(scen?.9:.38));}

  float d=dot(n,L),ao=vAO,lit=clamp((d+.08)/1.08,0.,1.); lit*=lit*.35+.65; lit*=smoothstep(.45,.95,ao);
  vec3 sky=mix(uG0*.42,mix(uSkyB,uSkyA,.4),n.y*.5+.5)*uShade;
  if(fur)lit=lit*.6+.12*max(n.y+.4,0.);
  vec3 c=base*(sky*ao*(scen?1.:fur?1.75:1.45)+uSun*lit*(scen?1.18:1.12)); // the men stand out a little from the ground
  float ndv=max(dot(n,v),0.),f=1.-ndv; vec3 h=normalize(L+v); float ndh=max(dot(n,h),0.);
  if(steel||mail||gold){
    vec3 R=reflect(-v,n); float t=smoothstep(-.35,.6,R.y+.2*R.x+(g-.5)*.35);
    vec3 env=mix(uG0*.28,mix(uSkyB,uSkyA,.3),t)*mix(uShade,vec3(1.),.55); vec3 tint=gold?vec3(1.,.74,.42):vec3(.92,.96,1.);
    float str=(mail?.22:.42)*(.55+.6*g); c=mix(c,env*tint*(.35+.65*ao),str);
    c+=uSun*tint*(pow(ndh,mail?14.:34.)*(mail?.25:.62)*(.35+.9*g))*smoothstep(-.1,.3,d);
  }else if(cloth)c+=base*sky*f*f*.35;
  else c+=uSun*pow(ndh,18.)*(fur?.012:.05);
  if(leaf)c+=base*uSun*pow(max(dot(-v,L),0.),3.)*.7;
  /* the sun behind them draws a thin line of light, the sky a very faint one */
  float back=smoothstep(-.35,.75,dot(-v,L)); c+=uSun*mix(vec3(.8),base*2.2,.5)*pow(f,3.2)*smoothstep(-.25,.35,d)*(.18+.75*back)*(scen?.35:fur?.22:1.);
  c+=uSkyB*uShade*pow(f,3.)*.16*(scen?.3:1.);
  for(int i=0;i<4;i++)if(uFir[i].w>.05){vec3 r=vec3(uFir[i].x,1.3,uFir[i].y)-vW;float l=length(r),w=clamp(1.-l/(uFir[i].z*1.7),0.,1.);w*=w*uFir[i].w;if(w>0.)c+=(base*.95+.02)*vec3(1.35,.62,.22)*w*(max(dot(n,r/l),0.)*1.35+.16)*ao;}
  {float h2=clamp(vF,0.,1.);c+=(c*.8+vec3(.05,.045,.04))*h2*h2*h2*.8;} // a blow
  float low=smoothstep(3.2,-.2,vW.y)*smoothstep(14.,75.,dist)*.30;
  vec3 fc=mix(uFog,uFog+uSun*.22,back*back);
  O=vec4(mix(c,fc,min(fog+low*(1.-fog),1.)),1.);
}`,ws=`#version 300 es
precision highp float; precision highp int;
in vec2 vU;
uniform mat4 uIV;
uniform vec3 uE,uA,uB,uC1,uC2,uL,uFog,uSun;
uniform float uT,uNight,uRidge,uSnow;
out vec4 O;
${de}
float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.1)*.27+ns(p*4.1+3.7)*.15+ns(p*8.3+1.9)*.08;}
/* height of a chain of mountains in this direction. It goes round without a seam */
float chain(vec2 d,float f,float s){float a=1.-abs(ns(d*f+s)*2.-1.),b=1.-abs(ns(d*f*2.3+s*2.)*2.-1.),c=1.-abs(ns(d*f*5.7+s*3.)*2.-1.),e=ns(d*f*17.+s);return a*a*.55+b*b*.27+c*.13+e*.05;}
void main(){
  vec4 w=uIV*vec4(vU,1.,1.); vec3 r=normalize(w.xyz/w.w-uE),sl=normalize(uL); float h=r.y,s=max(dot(r,sl),0.);
  vec3 c=mix(uB,uA,smoothstep(-.02,.55,h)); vec2 d=normalize(r.xz+1e-5),sd=normalize(sl.xz); float az=max(dot(d,sd),0.);
  c+=uC1*(pow(az,4.)*exp(-max(h,0.)*7.)*.34+pow(s,24.)*.30+pow(s,300.)*.5)*(1.-uNight*.75);
  if(uNight>.5&&h>.02){vec2 q=r.xz/(h+.35)*46.,i=floor(q),j=fract(q)-.5;float st=hsh(i+3.1);c+=vec3(.75,.8,.95)*step(.965,st)*smoothstep(.16,.02,length(j+(hsh2(i)-.5)*.6))*(st-.96)*20.*smoothstep(.02,.25,h);}
  if(h>0.){ /* heavy sheets of cloud, lit from below where the sun is */
    vec2 p=r.xz/(h+.10)*1.25+vec2(uT*.010,uT*.004); float a=fb(p),b=fb(p+sl.xz*.35+.05),k=smoothstep(.42,.72,a)*smoothstep(0.,.09,h);
    vec3 cl=mix(uC2,uC1,clamp(.30+(a-b)*2.6+pow(az,3.)*.35*exp(-h*3.),0.,1.)); c=mix(c,cl,k*.82); }
  if(uRidge>0.){ /* three chains of mountains, one behind the other, each paler than the one before */
    float far=(.045+.105*chain(d,2.1,3.))*uRidge,mid=(.018+.085*chain(d,3.3,11.))*uRidge,nea=(.004+.050*chain(d,4.7,29.))*uRidge,px=.0016;
    vec3 rock=mix(uC2*.55,uA*.6,.35),mist=mix(uB,uFog,.5); float lg=.5+.5*dot(normalize(vec3(ns(d*41.)-.5,.35,ns(d*53.)-.5)),sl);
    float sn=smoothstep(.42,.75,h/far+(ns(d*60.+h*40.)-.5)*.5); vec3 cf=mix(rock*(.7+.6*lg),mix(vec3(.55,.60,.70),uC1,.45)*(.45+.55*lg),sn*mix(.42,.85,uSnow));
    c=mix(c,mix(cf,mist,.46+.35*exp(-h*22.)),smoothstep(far+px,far-px,h));
    c=mix(c,mix(rock*(.55+.45*lg),mist,.34+.42*exp(-h*34.)),smoothstep(mid+px,mid-px,h));
    c=mix(c,mix(rock*(.35+.4*lg)*mix(1.,1.5,uSnow),mist,.20+.55*exp(-max(h,0.)*70.)),smoothstep(nea+px,nea-px,h)); }
  c=mix(c,mix(uB,uFog,.7),smoothstep(.035,-.015,h)*.9);
  O=vec4(c,1.);
}`,Ce=`#version 300 es
precision highp float; precision highp int;
in vec2 vU; flat in vec4 vB; flat in vec4 vC; flat in vec2 vS;
uniform int uFlat; uniform float uT;
out vec4 O;
${de}
void main(){
  vec2 u=vU; int k=int(vB.y+.5); float t=vB.z,r=length(u),a=0.; vec3 c=vC.rgb; float w=fwidth(r)+.003;
  if(uFlat==1){
    float an=atan(u.y,u.x);
    if(k==0){a=(smoothstep(w,-w,abs(r-.93)-.022)+smoothstep(1.,.55,r)*.16)*step(r,1.)*vC.a;}                       // chosen: a thin ring
    else if(k==1){vec2 q=abs(u);float e=max(q.x,q.y),pw=fwidth(e)+.002;a=(smoothstep(pw,-pw,abs(e-.95)-.012)*.9+step(e,.95)*.10*(1.-smoothstep(.2,1.,r)))*vC.a;} // a place for a squad
    else if(k==2){a=smoothstep(1.,.2,r)*vC.a;}                                                                       // soft disc
    else if(k==3){float q=mix(.25,1.,t);a=smoothstep(.22,0.,abs(r-q))*(1.-t)*(1.-t)*.30*vC.a*(.5+ns(u*4.+vB.x*9.));} // dust that runs outwards
    else if(k==4){a=smoothstep(1.,.35,r+(ns(u*3.+vB.x*7.)-.5)*.5)*vC.a;}                                             // a dark stain
    else if(k==5){a=smoothstep(w,-w,abs(r-.93)-.02)*step(.5,fract(an*2.2282-uT*.25))*vC.a;}                          // a broken ring that turns
    else if(k==6){float q=fract(-u.y*2.5+uT*.9);a=smoothstep(.8,.2,abs(u.x)+abs(q-.5)*.9)*smoothstep(1.,.8,abs(u.y))*vC.a;} // the way to go
    else a=0.;
  }else{
    if(k==0||k==6){float n1=ns(u*1.7+vB.x*13.)*.6+ns(u*4.1+vB.x*5.)*.4;a=smoothstep(1.,.15,r+(n1-.5)*.75)*(1.-t)*min(t*9.,1.)*vC.a*(k==0?.40:.5);c*=.62+.45*n1+.12*u.y;}
    else if(k==1){a=pow(max(1.-r,0.),2.2)*(1.-t)*vC.a*.8;}
    else if(k==2){a=0.;}
    else if(k==3){a=smoothstep(1.,.1,abs(u.y))*smoothstep(-1.,1.,u.x)*vC.a*.5;}
    else if(k==4){a=smoothstep(1.,.5,r)*(1.-t*t)*vC.a;}
    else if(k==5||k==9){a=pow(max(1.-r,0.),2.)*(1.-t)*vC.a*.35;}
    else if(k==7){ // flame
      vec2 q=vec2(u.x*(1.25+.8*(u.y*.5+.5)),u.y);float n1=ns(vec2(q.x*2.+vB.x*7.,q.y*1.6-uT*2.6))*.6+ns(vec2(q.x*5.,q.y*3.6-uT*4.4+vB.x*3.))*.4,e=length(vec2(q.x,q.y*.8+.12))+(n1-.5)*.95*(.55+.45*u.y);
      float b=smoothstep(.95,.25,e);a=b*(1.-t)*vC.a*.85;c=mix(vec3(.55,.10,.02),mix(vec3(1.,.46,.10),vec3(1.,.86,.52),smoothstep(.55,1.,b)),smoothstep(.15,.8,b)); }
    else if(k==10){a=pow(max(1.-r,0.),1.6)*(.35+ns(u*2.+vB.x*9.+uT*.05))*sin(min(t,1.)*3.1416)*vC.a;}
    else if(k==11){a=smoothstep(1.,.2,r)*sin(t*3.1416)*vC.a*.5;}
  }
  if(a<.004)discard; O=vec4(c,clamp(a,0.,1.));
}`,$s=`#version 300 es
precision highp float; precision highp int;
in vec2 vU;
uniform sampler2D uTex,uBloom; uniform float uTime,uWarm;
out vec4 O;
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
  vec3 c=texture(uTex,vU).rgb,glow=texture(uBloom,vU).rgb; c+=glow*.55*(1.-c*.5);
  c=max(c-.008,0.); c=c*(1.+.42*(1.-smoothstep(.0,.42,dot(c,vec3(.33))))); c=c*(1.+c*.35)/(1.+c*.42);                                     // a soft shoulder
  float l=dot(c,vec3(.27,.62,.11)); c=mix(vec3(l),c,.82);                         // muted
  c=mix(c,c*c*(3.-2.*c),.42);                                                     // depth
  c*=mix(vec3(.86,.97,1.10),vec3(1.07,1.0,.90),smoothstep(.05,.55,l)*uWarm+(1.-uWarm)*.25);  // cold shadows, warm light
  vec2 d=vU*2.-1.; c*=1.-smoothstep(.45,1.55,length(d*vec2(.92,.86)))*.52;
  c+=(hh(floor(gl_FragCoord.xy*.6)+fract(uTime)*61.)-.5)*.030*(1.-l*.6);          // grain
  O=vec4(clamp(c,0.,1.),1.);
}`,l={P:0,PD:1,PL:2,ST:3,SD:4,SK:5,HA:6,LE:7,WO:8,CL:9,GO:10,IN:11,HO:12,MA:13,EL:14,ED:15,WH:16,G1:17,G2:18,RO:19,SW:20,TR:21,BO:22,AC:23,H2:24,GL:25,FI:26,CA:27,BR:28,PO:29,ML:30,LI:31,LT:32,CK:33,PS:34},Gs=[["#2566ff","#1536a6","#7ab2ff","#d6e1ee","#7e8da8","#ffdcba","#2b2233","#754929","#b27a46","#f7f2e6","#ffca2c","#181426","#8d5836","#2a2030","#9ea4ba","#767b94","#ffffff","#4ab848","#257d46","#9ea4b4","#e8cd82","#6b462e","#3e2b20","#ffffff","#ffd34d","#eef5ff","#ff8420","#daa762","#dc9936","#a44a2a","#a3b1c9","#d3bf9c","#a8703e","#37345c","#2566ff"],["#ec2832","#9e1020","#ff9285","#e0d8dc","#8e818a","#ffdcba","#2b2233","#754929","#b27a46","#f7f2e6","#ffca2c","#181426","#8d5836","#2a2030","#9ea4ba","#767b94","#ffffff","#e48d30","#c05c22","#9ea4b4","#e8cd82","#6b462e","#3e2b20","#ffe9a8","#e9e4ee","#fff0ee","#ff8420","#daa762","#dc9936","#a44a2a","#b8acb6","#d3bf9c","#a8703e","#4c2a38","#ec2832"]],Ns={slash:0,thrust:1,over:2,bow:3,xbow:4,lance:5,stomp:6,siege:7,flag:8,gun:9,wyrm:10,solo:11};function Ms(x){const t=(c,y)=>{const v=c.fine;return c.fine=1,y(),c.fine=v,c},e=(c,y,v,k,b=.042,S=l.GO)=>t(c,()=>c.ball(y,v,k,b,b,b,S,{seg:4,ring:2})),s=(c,y,v,k={})=>{const b=k.seg||10,S=c.low&&b>5?Math.max(5,Math.round(b*.58)):b,q=k.a0===void 0?0:k.a0,H=k.a1===void 0?6.28318:k.a1,I=y.length,V=(W,nt)=>{const[rt,wt,tt,yt=0,gt=0]=y[W],ft=q+(H-q)*nt/S,bt=1+(k.fold?k.fold(rt)*Math.cos(ft*6+rt*1.5):0);return[yt+Math.sin(ft)*wt*bt,rt,gt+Math.cos(ft)*tt*bt]};for(const W of k.two?[1,-1]:[1]){const nt=[];for(let rt=0;rt<I;rt++)for(let wt=0;wt<=S;wt++){const tt=q+(H-q)*wt/S,yt=y[rt],gt=y[Math.max(0,rt-1)],ft=y[Math.min(I-1,rt+1)],bt=(ft[1]+ft[2]-(gt[1]+gt[2]))/2/(gt[0]-ft[0]||1),ut=j.mul(j.norm([Math.sin(tt)/yt[1],bt/Math.max(yt[1],yt[2]),Math.cos(tt)/yt[2]]),W),Mt=V(rt,wt),Dt=rt===0?.7:rt===I-1?-.7:0;nt.push(c.vert(j.add(Mt,j.mul(ut,k.two?.012:0)),ut,j.norm(j.add(ut,[0,Dt,0])),typeof v=="function"?v(rt,wt/S,W):v))}for(let rt=0;rt<I-1;rt++)for(let wt=0;wt<S;wt++){const tt=rt*(S+1)+wt;c.quad(nt[tt],nt[tt+1],nt[tt+S+2],nt[tt+S+1])}}return c},h=(c,y)=>(c.hi&&y(),c),o=(c,y)=>(c.low||y(),c),r=(c,y,v)=>{const k=c.ink;return c.ink=k*y,v(),c.ink=k,c},n=(c,y,v)=>{const k=c.sh;return c.sh=y,v(),c.sh=k,c},i=(c,y)=>{const v=c.length,k=c.map((S,q)=>S.map((H,I)=>{const V=q?H-c[q-1][I]:0,W=q<v-1?c[q+1][I]-H:0;return q?q===v-1?V:V*W<=0?0:2*V*W/(V+W):W})),b=[];for(let S=0;S<v-1;S++)for(let q=0;q<y;q++){const H=q/y,I=H*H,V=I*H;b.push(c[S].map((W,nt)=>(2*V-3*I+1)*W+(V-2*I+H)*k[S][nt]+(3*I-2*V)*c[S+1][nt]+(V-I)*k[S+1][nt]))}return b.push(c[v-1]),b},d=(c,y,v,k,b,S,q,H)=>{const I=y.length,V=y[0].length-1,W=[];let nt=0;for(let tt=0;tt<I;tt++){const yt=[];for(let gt=0;gt<=V;gt++){const ft=y[tt][gt<V?gt+1:q?1:gt],bt=y[tt][gt?gt-1:q?V-1:gt],ut=y[Math.min(I-1,tt+1)][gt],Mt=y[Math.max(0,tt-1)][gt];let Dt=j.cross(j.sub(ft,bt),j.sub(ut,Mt));const Jt=Math.hypot(...Dt);Dt=Jt>1e-8?j.mul(Dt,1/Jt):null,Dt&&(nt+=j.dot(Dt,H(tt,gt))),yt.push(Dt)}W.push(yt)}const rt=nt<0?-1:1,wt=tt=>{const yt=y[tt];let gt=[0,0,0];for(let ft=0;ft<V;ft++)gt=j.add(gt,yt[ft]);return j.mul(gt,1/V)};for(let tt=0;tt<I;tt++)for(let yt=0;yt<=V;yt++)W[tt][yt]=W[tt][yt]?j.mul(W[tt][yt],rt):j.norm(j.sub(y[tt][yt],wt(tt?tt-1:1)));for(const tt of S.two?[1,-1]:[1]){const yt=new Map,gt=S.th||.02,ft=(bt,ut,Mt)=>{const Dt=Mt*65536+bt*256+ut;let Jt=yt.get(Dt);if(Jt===void 0){const _e=tt>0?W[bt][ut]:j.mul(W[bt][ut],-1),ye=tt>0?y[bt][ut]:j.add(y[bt][ut],j.mul(_e,gt));let ae=_e;if(bt===0||bt===I-1){const Se=j.sub(y[bt][ut],y[bt?bt-1:1][ut]);ae=j.add(ae,j.mul(j.norm(Se),.75))}!q&&(ut===0||ut===V)&&(ae=j.add(ae,j.mul(j.norm(j.sub(y[bt][ut],y[bt][ut?ut-1:1])),.75)));const ss=c.sh;S.sh&&(c.sh=ot(ss+S.sh(v[bt],k(bt,ut),tt),-1,1)),tt<0&&(c.sh=ot(c.sh-.35,-1,1)),Jt=c.vert(ye,_e,j.norm(ae),Mt),c.sh=ss,yt.set(Dt,Jt)}return Jt};for(let bt=0;bt<I-1;bt++)for(let ut=0;ut<V;ut++){const Mt=(v[bt]+v[bt+1])/2,Dt=(k(bt,ut)+k(bt,ut+1))/2,Jt=tt<0&&S.in!==void 0?typeof S.in=="function"?S.in(Mt,Dt):S.in:typeof b=="function"?b(Mt,Dt,tt):b;c.quad(ft(bt,ut,Jt),ft(bt,ut+1,Jt),ft(bt+1,ut+1,Jt),ft(bt+1,ut,Jt))}}return c},f=(c,y,v,k={})=>{let b=y.map((ft,bt)=>[ft[0],ft[1],ft[2]===void 0?ft[1]:ft[2],ft[3]||0,ft[4]||0,bt]);const S=b.length,q=k.seg||10,H=k.ax==="z";c.low&&S>3&&(b=k.lo?k.lo.map(ft=>b[ft]):S>4?b.filter((ft,bt)=>bt===S-1||!(bt&1)):b),c.hi&&S>2&&!k.hard&&(b=i(b,k.sub||2));const I=c.low?Math.max(k.min||5,Math.round(q*.6)):c.hi?Math.round(q*(k.k||1.8)):q,V=[],W=[],nt=[];for(const ft of b){const bt=k.open?k.open(ft[5]):0,ut=k.a0===void 0?bt:k.a0,Mt=k.a1===void 0?6.28318-bt:k.a1,Dt=[],Jt=[],_e=[];for(let ye=0;ye<=I;ye++){const ae=ut+(Mt-ut)*ye/I,ss=k.fold?k.fold(ft[0],ae):0,Se=1+ss;let zs=H?[ft[3]+Math.sin(ae)*ft[1]*Se,ft[4]+Math.cos(ae)*ft[2]*Se,ft[0]]:[ft[3]+Math.sin(ae)*ft[1]*Se,ft[0],ft[4]+Math.cos(ae)*ft[2]*Se];k.warp&&(zs=k.warp(zs,ae,ft[5])),Dt.push(zs),Jt.push(ae),_e.push(ss)}V.push(Dt),W.push(Jt),nt.push(_e)}const rt=b.map(ft=>ft[5]),wt=!k.open&&k.a0===void 0,tt=(ft,bt)=>bt/I,yt=k.fold||k.sh?Object.assign({},k,{sh:(ft,bt,ut)=>{const Mt=Math.min(b.length-1,Math.max(0,rt.indexOf(ft))),Dt=Math.round(bt*I);return(k.sh?k.sh(ft,bt,ut):0)+(k.fold?ot(nt[Mt][Dt]*(k.deep||9),-.95,.5)*ut:0)}}):k;d(c,V,rt,tt,v,yt,wt,(ft,bt)=>k.face||(H?[Math.sin(W[ft][bt]),Math.cos(W[ft][bt]),0]:[Math.sin(W[ft][bt]),0,Math.cos(W[ft][bt])]));const gt=(ft,bt)=>{const ut=b[ft],Mt=H?[ut[3],ut[4],ut[0]]:[ut[3],ut[0],ut[4]],Dt=j.norm(j.sub(Mt,H?[b[bt][3],b[bt][4],b[bt][0]]:[b[bt][3],b[bt][0],b[bt][4]])),Jt=k.capc!==void 0?k.capc:typeof v=="function"?v(ut[5],.5,1):v,_e=c.vert(Mt,Dt,Dt,Jt),ye=V[ft].map(ae=>c.vert(ae,Dt,j.norm(j.add(Dt,j.norm(j.sub(ae,Mt)))),Jt));for(let ae=0;ae<I;ae++)c.tri(_e,ye[ae],ye[ae+1])};return(k.cap===1||k.cap===2)&&gt(0,1),(k.cap===1||k.cap===3)&&gt(b.length-1,b.length-2),c},p=(c,y,v,k,b={})=>{const S=y.length;let q=y.map((wt,tt)=>[wt[0],wt[1],wt[2],Array.isArray(v)?v[tt]:v,tt]);c.low&&S>3&&!b.keep&&(q=q.filter((wt,tt)=>tt===S-1||!(tt&1))),c.hi&&S>2&&!b.hard&&(q=i(q,b.sub||2));const H=q.length,I=b.seg||6,V=c.low?Math.max(3,Math.round(I*.65)):c.hi?Math.round(I*1.6):I,W=[],nt=[];let rt=b.side||null;for(let wt=0;wt<H;wt++){const tt=j.norm(j.sub(q[Math.min(H-1,wt+1)],q[Math.max(0,wt-1)]));rt||(rt=Math.abs(tt[1])>.9?[1,0,0]:j.norm(j.cross([0,1,0],tt))),rt=j.norm(j.sub(rt,j.mul(tt,j.dot(rt,tt))));const yt=j.cross(tt,rt),gt=[],ft=[];for(let bt=0;bt<=V;bt++){const ut=6.28318*bt/V+(b.tw||0),Mt=j.add(j.mul(rt,Math.cos(ut)),j.mul(yt,Math.sin(ut)*(b.fl||1)));gt.push(j.add(q[wt].slice(0,3),j.mul(Mt,q[wt][3]))),ft.push(j.norm(Mt))}W.push(gt),nt.push(ft)}if(d(c,W,q.map(wt=>wt[4]),(wt,tt)=>tt/V,k,b,!0,(wt,tt)=>nt[wt][tt]),!b.open)for(const[wt,tt]of[[0,1],[H-1,H-2]]){if(q[wt][3]<.02)continue;const yt=q[wt].slice(0,3),gt=j.norm(j.sub(yt,q[tt].slice(0,3))),ft=typeof k=="function"?k(q[wt][4],.5,1):k,bt=W[wt].slice(0,V).map(ut=>c.vert(ut,gt,j.norm(j.add(gt,j.norm(j.sub(ut,yt)))),ft));for(let ut=1;ut<V-1;ut++)c.tri(bt[0],bt[ut],bt[ut+1])}return c},A=(c,y,v,k,b,S={})=>{const q=nt=>{let rt=typeof nt=="number"?Array.from({length:nt+1},(wt,tt)=>tt/nt):nt;if(c.low&&rt.length>3&&!S.keep&&(rt=rt.filter((wt,tt)=>tt===0||tt>=rt.length-(typeof nt=="number"?1:2)||!(tt&1))),c.hi){const wt=S.sub||3,tt=[];for(let yt=0;yt<rt.length-1;yt++)for(let gt=0;gt<wt;gt++)tt.push(rt[yt]+(rt[yt+1]-rt[yt])*gt/wt);tt.push(rt[rt.length-1]),rt=tt}return rt},H=q(y),I=q(v),V=I.map(nt=>H.map(rt=>k(rt,nt))),W=S.out||[0,0,1];return d(c,V,I,(nt,rt)=>H[rt],typeof b=="function"?(nt,rt,wt)=>b(rt,nt,wt):b,Object.assign({two:1},S,S.sh?{sh:(nt,rt,wt)=>S.sh(rt,nt,wt)}:{}),!1,()=>W)},E=(c,y,v,k,b={})=>r(c,b.ink||.5,()=>{const S=k/2+(c.low?.024:0),q=(b.th||Math.max(.011,k*.13))*(c.low?1.5:1),H=b.tip||.17,I=b.taper===void 0?.28:b.taper,V=b.bend||0,W=c.low?[0,1-H,1]:c.hi?[0,.12,.24,.36,.48,.6,.72,1-H,1-H*.72,1-H*.46,1-H*.22,1]:[0,.3,.58,1-H,1-H*.45,1],nt=b.one,rt=ut=>S*(ut<=1-H?1-I*ut/(1-H)+(b.leaf?b.leaf*Math.sin(ut/(1-H)*3.1416):0):(1-I)*Math.pow((1-ut)/H,.72)),wt=ut=>-V*ut*ut,tt=ut=>(1-.45*ut)*(ut>1-H?Math.pow((1-ut)/H,.5):1),yt=c.low?l.WH:l.ST,gt=b.dark===void 0?l.SD:b.dark,ft=l.WH,bt=ut=>{const Mt=rt(ut),Dt=q*tt(ut);return nt?c.low?[[-Mt,Dt*.8,gt],[Mt*.1,Dt,yt],[Mt,0,yt]]:[[-Mt,Dt*.8,gt],[-Mt*.15,Dt,yt],[Mt*.62,Dt*.42,ft],[Mt,0,ft]]:c.hi?[[-Mt,0,ft],[-Mt*.74,Dt*.3,yt],[-Mt*.16,Dt,gt],[Mt*.16,Dt,gt],[Mt*.74,Dt*.3,ft],[Mt,0,ft]]:[[-Mt,0,yt],[0,Dt,gt],[Mt,0,gt]]};for(const ut of[1,-1])for(let Mt=0;Mt<W.length-1;Mt++){const Dt=bt(W[Mt]),Jt=bt(W[Mt+1]),_e=y+W[Mt]*v,ye=y+W[Mt+1]*v,ae=wt(W[Mt]),ss=wt(W[Mt+1]);for(let Se=0;Se<Dt.length-1;Se++){const zs=Dt[Se+1][0]-Dt[Se][0],Fe=Dt[Se+1][1]-Dt[Se][1],Ds=j.norm([-Fe,0,zs*ut]),Rt=[Ds[0],0,Ds[2]],Ut=Dt[Se][2],$t=(we,es,Ts)=>c.vert([es+we[0],Ts,we[1]*ut],Rt,j.norm([Math.sign(we[0])*1.2,Ts===y+v?1:0,ut*.5]),Ut);c.quad($t(Dt[Se],ae,_e),$t(Dt[Se+1],ae,_e),$t(Jt[Se+1],ss,ye),$t(Jt[Se],ss,ye))}}if(nt)for(let ut=0;ut<W.length-1;ut++){const Mt=bt(W[ut])[0],Dt=bt(W[ut+1])[0],Jt=y+W[ut]*v,_e=y+W[ut+1]*v,ye=(ae,ss,Se)=>c.vert([ae,ss,Se],[-1,0,0],[-1,0,0],gt);c.quad(ye(wt(W[ut])+Mt[0],Jt,Mt[1]),ye(wt(W[ut])+Mt[0],Jt,-Mt[1]),ye(wt(W[ut+1])+Dt[0],_e,-Dt[1]),ye(wt(W[ut+1])+Dt[0],_e,Dt[1]))}}),g=(c,y,v,k,b={})=>r(c,b.ink||.6,()=>{const S=y.length,q=b.c||y.reduce((nt,rt)=>[nt[0]+rt[0]/S,nt[1]+rt[1]/S],[0,0]),H=b.k||.7,I=b.x||0,V=y.map(nt=>[q[0]+(nt[0]-q[0])*H,q[1]+(nt[1]-q[1])*H]),W=b.edge===void 0?l.WH:b.edge;for(const nt of[1,-1]){const rt=(wt,tt,yt,gt,ft)=>c.vert([I+yt*nt,wt,tt],j.norm([gt[0]*nt,gt[1],gt[2]]),j.norm([.3*nt,wt-q[0],tt-q[1]]),ft);for(let wt=0;wt<S;wt++){const tt=(wt+1)%S,yt=y[wt],gt=y[tt],ft=V[wt],bt=V[tt],ut=yt[2]&&gt[2],Mt=j.norm([0,(yt[0]+gt[0])/2-q[0],(yt[1]+gt[1])/2-q[1]]),Dt=[ut?.8:.95,Mt[1]*.6,Mt[2]*.6],Jt=ut?W:k;if(c.tri(rt(q[0],q[1],v,[1,0,0],k),rt(ft[0],ft[1],v,[1,0,0],k),rt(bt[0],bt[1],v,[1,0,0],k)),c.quad(rt(ft[0],ft[1],v,Dt,Jt),rt(bt[0],bt[1],v,Dt,Jt),rt(gt[0],gt[1],gt[2]?.002:v*.8,Dt,Jt),rt(yt[0],yt[1],yt[2]?.002:v*.8,Dt,Jt)),!ut&&nt>0){const _e=(ye,ae)=>c.vert([I+ae*(ye[2]?.002:v*.8),ye[0],ye[1]],Mt,j.norm([ae*.4,Mt[1],Mt[2]]),b.side===void 0?l.SD:b.side);c.quad(_e(yt,1),_e(gt,1),_e(gt,-1),_e(yt,-1))}}}}),w=(c,y,v)=>[c[0]+(y[0]-c[0])*v,c[1]+(y[1]-c[1])*v,c[2]+(y[2]-c[2])*v],M=c=>y=>{const v=ot(y,0,c.length-1),k=Math.floor(v),b=Math.min(c.length-1,k+1);return c[k]+(c[b]-c[k])*(v-k)},_=(c,y,v,k,b=[-.1,.85,.52],S=[0,-1,.2])=>{if(!c.hi)return c.ball(y[0],y[1],y[2],.064,.076,.074,k,{seg:7,ring:4}),o(c,()=>{const W=j.norm(b),nt=j.norm(j.sub(S,j.mul(W,j.dot(S,W)))),rt=j.add(y,j.mul(nt,.018));c.tube(j.add(rt,j.mul(W,-.068)),j.add(rt,j.mul(W,.068)),.064,.058,k,{seg:6})});const q=j.norm(b),H=j.norm(j.sub(S,j.mul(q,j.dot(S,q))));let I=j.cross(q,H);I[0]*v<0&&(I=j.mul(I,-1));const V=(W,nt,rt)=>j.add(y,j.add(j.mul(q,W),j.add(j.mul(H,Math.cos(nt)*rt),j.mul(I,Math.sin(nt)*rt))));c.ball(...V(0,2.2,.03),.055,.08,.062,k,{seg:7,ring:5});for(let W=0;W<4;W++){const nt=(W-1.5)*.037,rt=.054-Math.abs(W-1.2)*.003;p(c,[V(nt,2,rt*.9),V(nt,1.1,rt*1.08),V(nt,.2,rt*1.05),V(nt,-.8,rt*.98),V(nt,-1.6,rt*.8)],[.021,.023,.022,.02,.014],k,{seg:4,sub:2,sh:wt=>wt>.6&&wt<1.4?.5:-.1})}p(c,[V(.05,2.7,.05),V(.062,-2.7,.058),V(.04,-1.9,.062)],[.024,.024,.015],k,{seg:4,sub:2})},C=(c,y,v,k=l.IN)=>f(c,[[-.1,.02,.03,y,.045],[-.082,.06,.062,y,.058],[-.01,.076,.088,y,.078],[.08,.08,.064,y,.058],[.165,.08,.046,y,.045],[.235,.054,.033,y,.04],[.262,.012,.012,y,.044]],(b,S)=>!c.low&&S>.32&&S<.68?k:v,{ax:"z",seg:8,lo:[0,2,4,6],warp:b=>[b[0],Math.max(b[1],.004),b[2]]}),T=(c,y,v,k,b,S,q,H,I,V)=>{if(c.low)return f(c,[[y,k,b],[v,k+S,b+S]],(W,nt)=>Math.floor(nt*7)&1?V:H,{seg:12});for(let W=0;W<q;W++){const nt=(W+.5)/q*6.28318,rt=6.28318*(k+S*.4)/q*.47;c.put([Math.sin(nt)*k,y,Math.cos(nt)*b],[0,nt,0],()=>n(c,W&1?-.3:.1,()=>A(c,1,[0,.8,1],(wt,tt)=>[(wt-.5)*2*rt*(tt>.9?.5:1),-(y-v)*tt,tt*S+.008+(W&1)*.008],(wt,tt)=>tt>.8?I:H,{th:.014,sub:1,in:V})))}return c},G=(c,y={})=>{const v=y.ride,k=v?[14,15,16,17,18]:[0,3,4,5,6],b=v?[29,30]:[27,28],S=v?-.43:0,q=(Rt,Ut)=>Rt===void 0?Ut:Rt,H=c.hi,I=c.low,V=q(y.t,l.P),W=q(y.leg,l.CK),nt=q(y.sl,V),rt=nt===l.SD?l.ML:nt,wt=q(y.gl,l.LE),tt=q(y.boot,l.BO),yt=q(y.belt,l.LE),gt=q(y.wrap,l.LE),ft=q(y.hem,V===l.P?l.PD:l.P),bt=y.goldTrim,ut=bt?l.GO:l.SD,Mt=y.plate,Dt=q(y.trim,bt?l.GO:Mt===l.SD?l.ST:l.SD),Jt=W===l.ST||W===l.SD||W===l.GL||W>=48&&W<53,_e=Jt?l.ML:W,ye=c.T,ae=Rt=>{S?c.put([0,S,0],null,Rt):Rt()},ss=Rt=>H?(Ut,$t)=>Math.sin($t*3+Ut*23)*Math.sin(Ut*31+$t)*Rt:null;if(v){c.on(14);for(const Rt of[-1,1])p(c,[[.13*Rt,.7,-.03],[.34*Rt,.63,.15],[.5*Rt,.5,.3]],[.17,.155,.118],_e,{seg:8}),p(c,[[.5*Rt,.53,.3],[.525*Rt,.37,.245],[.55*Rt,.17,.155],[.56*Rt,.03,.1]],[.122,.112,.086,.076],Jt?W:tt,{seg:8}),Jt?c.ball(.51*Rt,.52,.35,.095,.1,.07,l.ST,{seg:7,ring:4}):o(c,()=>c.tube([.505*Rt,.5,.29],[.515*Rt,.42,.265],.134,.13,l.LT,{seg:8,open:1})),c.put([.565*Rt,-.1,.1],[0,.15*Rt,0],()=>C(c,0,Jt?l.SD:tt))}else for(const Rt of[-1,1]){const Ut=.145*Rt;if(c.on(Rt<0?1:2,[Ut,1.05,0]),f(c,[[1.08,.1,.11,Ut],[.95,.118,.13,Ut*.95,.004],[.8,.132,.146,Ut,.01],[.68,.136,.152,Ut,.014],[.57,.134,.15,Ut,.016],[.49,.142,.156,Ut,.012],[.43,.112,.124,Ut,.004]],_e,{seg:9,lo:[0,2,4,6],fold:ss(.035),sh:$t=>$t>4.6?-.35:$t<1.5?-.3:0}),Jt)f(c,[[.5,.112,.13,Ut,.004],[.42,.116,.136,Ut,-.002],[.3,.1,.118,Ut,-.006],[.17,.078,.092,Ut,-.002],[.09,.086,.106,Ut,.01]],($t,we)=>bt&&!I&&($t<.4||$t>3.6)?l.GO:W,{seg:9,lo:[0,2,4],warp:($t,we)=>{const es=Math.cos(we);return es>.8?[$t[0],$t[1],$t[2]+(es-.8)*.07]:$t}}),c.ball(Ut,.555,.075,.1,.092,.1,l.ST,{seg:7,ring:4}),o(c,()=>c.box(Ut+.085*Rt,.555,.05,.05,.1,.1,l.ST,{tx:.5,tz:.6}));else if(tt===l.LE)f(c,[[.5,.13,.144,Ut,.004],[.47,.134,.148,Ut,.004],[.42,.126,.14,Ut],[.41,.11,.124,Ut],[.28,.096,.11,Ut,-.01],[.15,.078,.09,Ut,-.004],[.06,.08,.1,Ut,.01]],$t=>$t<2?l.LT:tt,{seg:9,lo:[0,2,4,6],fold:ss(.02)});else{const $t=[.112,.112,.106,.098,.088,.08,.078,.082];if(H)for(let we=0;we<8;we++)f(c,[[.45-we*.046,$t[we]-.004,$t[we]+.01,Ut,-.004],[.44-we*.046,$t[we]+.008,$t[we]+.022,Ut,-.004],[.392-we*.046,$t[we]+.001,$t[we]+.014,Ut,-.004]],l.LI,{seg:9,hard:1,warp:(es,Ts)=>[es[0],es[1]+Math.sin(Ts+we*.4)*.012,es[2]],sh:es=>es<.5?-.5:es>1.6?-.45:.2});else f(c,[[.45,.118,.132,Ut,-.002],[.36,.112,.126,Ut,-.008],[.26,.096,.11,Ut,-.01],[.15,.08,.092,Ut,-.004],[.08,.082,.098,Ut,.004]],l.LI,{seg:9,lo:[0,2,4],sh:we=>we&1?-.3:.1})}C(c,Ut,Jt?l.SD:tt)}ae(()=>{c.on(k[0]);const Rt=[[1.9,.088,.09],[1.85,.128,.114],[1.79,.238,.15],[1.72,.316,.182],[1.62,.328,.202],[1.47,.302,.2],[1.32,.264,.188],[1.245,.264,.196],[1.2,.236,.177]],Ut=[[1.1,.238,.18],[.97,.29,.232],[.85,.322,.27],[.75,.342,.294],[.66,.358,.312],[.62,.362,.316],[.615,.325,.28]],$t=(zt,u)=>zt<1.13?(1.13-zt)*(H?.1*Math.cos(u*9+zt*1.5+Math.sin(u*2+1)*1.3)*(1+.4*Math.sin(u*3)):.12*Math.cos(u*6+zt*1.5)):H&&zt<1.8?.016*Math.sin(u*4+zt*26)*Math.sin(u*2-zt*17):0,we=Mt===void 0?[...Rt,...Ut]:Mt===l.SD?[[.9,.29,.24],[.8,.325,.275],...Ut.slice(4)]:[[.98,.25,.2],[.88,.285,.235],[.78,.325,.275],...Ut.slice(4)],es=we.length,Ts=v?we.filter(zt=>zt[0]>.85).concat([[.84,.3,.24]]):we;if(f(c,Ts,zt=>v?V:zt>es-2?l.IN:zt>es-3&&(I||!v)?ft:V,{seg:12,fold:$t,lo:v||Mt!==void 0?void 0:[1,3,4,6,8,9,11,14],sh:zt=>Mt===void 0&&zt>7.4&&zt<9.2?-.5:0}),!v&&!I&&f(c,[[.68,.33,.286],[.555,.35,.304],[.55,.31,.27]],zt=>zt>1?l.IN:V===l.P||V===l.PD?l.LI:l.P,{seg:12,fold:(zt,u)=>.06*Math.cos(u*(H?8:6)+1),hard:1}),Mt===void 0&&h(c,()=>{f(c,[[1.905,.098,.1],[1.86,.135,.122],[1.835,.165,.135]],ft,{seg:10}),r(c,.3,()=>p(c,[[0,1.84,.137],[0,1.72,.19],[0,1.6,.208]],.006,l.IN,{seg:3}))}),Mt===l.SD){const zt=u=>{const m=u*6.28318,P=Math.min(m,Math.abs(m-3.1416),6.28318-m);return P<(I?.7:.62)?1:P<(I?0:.86)?2:0};f(c,[[1.83,.16,.135],[1.76,.3,.18],[1.65,.34,.213],[1.48,.318,.216],[1.32,.275,.2],[1.24,.27,.202],[1.2,.244,.184],[1.1,.25,.19],[.97,.302,.246],[.86,.33,.28],[.76,.348,.302],[.755,.32,.272]],(u,m)=>{const P=zt(m);return u>10?l.IN:P===1?V:P===2?ft:l.ML},{seg:14,min:8,lo:[0,2,3,6,8,10],fold:(u,m)=>(H&&Math.min(Math.abs(Math.sin(m/2)),Math.abs(Math.cos(m/2)))<.42?.045:0)+(u<1.1?(1.1-u)*.07*Math.cos(m*6):0),deep:4,sh:u=>u>5.4&&u<7.3?-.5:0})}else if(Mt===l.LE)f(c,[[1.83,.16,.135],[1.76,.3,.18],[1.65,.342,.216],[1.48,.32,.22],[1.32,.275,.202],[1.235,.262,.196],[1.225,.24,.18]],(zt,u)=>zt<1?Dt:l.LE,{seg:12,lo:[0,2,3,5]}),T(c,1.13,.74,.24,.184,.1,12,l.LE,Dt,l.TR),o(c,()=>{for(let zt=0;zt<4;zt++)r(c,.4,()=>c.tube([-.04,1.68-zt*.1,.222-Math.abs(zt-1)*.004],[.04,1.64-zt*.1,.222-Math.abs(zt-1)*.004],.009,.009,l.SW,{seg:3}))});else if(Mt===l.CL){f(c,[[1.83,.16,.135],[1.76,.3,.18],[1.65,.342,.216],[1.48,.322,.222],[1.34,.285,.207],[1.25,.262,.194],[1.225,.246,.184]],zt=>zt<1||zt>4?Dt:l.CL,{seg:12,lo:[0,2,3,5]}),T(c,1.13,.72,.24,.184,.11,14,l.CL,Dt,l.P);for(const zt of[-1,1])c.box(.2*zt,1.775,.06,.12,.05,.24,V===l.CL?l.P:V,{rot:[.35,0,-.45*zt]})}else if(Mt!==void 0){if(f(c,[[1.83,.15,.13],[1.77,.28,.176],[1.66,.336,.226],[1.52,.334,.25],[1.38,.292,.228],[1.265,.252,.195],[1.225,.254,.197]],zt=>!I&&(zt<.9||zt>5)?Dt:Mt,{seg:12,lo:[0,2,3,5],warp:(zt,u)=>{const m=Math.cos(u);return m>.86?[zt[0],zt[1],zt[2]+(m-.86)*.16]:zt},sh:(zt,u)=>zt>4.4?-.25:0}),I)f(c,[[1.14,.246,.19],[.84,.33,.28]],Mt,{seg:12});else for(let zt=0;zt<3;zt++)f(c,[[1.15-zt*.1,.244+zt*.024,.186+zt*.026],[1.055-zt*.1,.276+zt*.024,.224+zt*.028],[1.04-zt*.1,.278+zt*.024,.226+zt*.028],[1.036-zt*.1,.255+zt*.02,.2+zt*.026]],u=>u>2?l.IN:u>1?Dt:Mt,{seg:12,hard:1,sh:u=>u<.5?-.6:0});v||o(c,()=>{for(const zt of[-1,1])f(c,[[.9,.33,.285],[.8,.352,.312],[.71,.36,.324],[.68,.335,.304]],(u,m)=>u>2||m<.12||m>.88?Dt:Mt,{a0:zt>0?.16:-1.1,a1:zt>0?1.1:-.16,seg:4,two:1,th:.02,in:l.IN,warp:(u,m,P)=>P>2.5?[u[0]*.96,u[1],u[2]]:u})}),h(c,()=>{for(const zt of[-1,1])for(const u of[1.7,1.3])c.ball(.19*zt,u,u>1.5?.185:.182,.014,.014,.014,ut,{seg:4,ring:3})})}if(!y.nobelt){f(c,[[1.222,.242,.183],[1.214,.254,.194],[1.136,.258,.2],[1.128,.246,.19]],yt,{seg:12,hard:1,lo:[1,2],keep:1,sh:u=>u<.5?.4:0});const zt=q(y.buckle,l.GO);if(H){for(const u of[-1,1])c.box(.036*u,1.175,.208,.014,.096,.02,zt).box(0,1.175+.041*u,.208,.086,.014,.02,zt);c.box(.016,1.176,.216,.05,.012,.014,zt).box(0,1.175,.2,.06,.07,.006,l.IN)}else c.box(0,1.175,.204,.082,.092,.024,zt);o(c,()=>{A(c,[0,1],[0,.45,.85,1],(u,m)=>[-.05-m*.03+(u-.5)*.042*(m>.9?.3:1),1.17-m*.34,.206+m*.062+Math.sin(m*3)*.012],(u,m)=>m>.85?zt:yt,{th:.012,in:l.TR}),c.put([-.222,1.02,.118],[.06,-1.05,0],()=>f(c,[[.1,.05,.025,0,-.004],[.085,.064,.044],[.02,.072,.05],[-.05,.066,.046],[-.08,.035,.022]],(u,m)=>u<1.7?l.LT:l.LE,{seg:8}).ball(0,.03,.054,.012,.012,.012,l.GO,{seg:4,ring:3}))})}if(y.sheath&&o(c,()=>{const zt=y.sheath,u=[[.215,1.17,.165],[.268,1,-.03],[.305,.78,-.27],[.318,.62,-.45]];p(c,u,[.036,.034,.03,.018],zt===1?l.LE:zt,{seg:6,fl:.5,side:[0,.77,.64]}),p(c,[u[0],w(u[0],u[1],.22)],[.045,.043],ut===l.SD?l.ST:ut,{seg:6,fl:.6,side:[0,.77,.64]}),p(c,[w(u[2],u[3],.5),u[3],[.32,.59,-.485]],[.029,.023,.006],ut===l.SD?l.ST:ut,{seg:6,fl:.6,side:[0,.77,.64],hard:1})}),!y.nostrap&&Mt===void 0&&o(c,()=>{const zt=q(y.strap,l.LE);for(const u of[1,-1])p(c,[[-.2,1.8,.13*u],[-.06,1.58,.214*u],[.1,1.38,.206*u],[.225,1.22,.155*u]],.024,zt,{seg:4,fl:.4,side:[.75,.66,0],open:1})}),y.pads!==void 0)for(const zt of[-1,1])c.put([.335*zt,1.75,0],[0,0,-.48*zt],()=>{const u=y.pads,m=bt?l.GO:u===l.LE?l.LT:l.SD;f(c,[[.092,.02,.026],[.084,.072,.088],[.052,.126,.15],[0,.15,.178],[-.022,.153,.181],[-.026,.13,.16]],P=>P>4?l.IN:P>3&&!I?m:u,{seg:9,lo:[0,2,4]});for(const P of I?[0]:[0,1])f(c,[[-.012-P*.066,.14+P*.004,.168],[-.084-P*.066,.156+P*.006,.18],[-.092-P*.066,.157+P*.006,.181],[-.096-P*.066,.134,.16]],F=>F>2?l.IN:F>1?m:u,{seg:9,hard:1,lo:[0,2],sh:F=>F<.5?-.6:.1})});const cs=y.arms||"slash",Os=(zt,u,m,P)=>{const F=[.325*zt,1.7,0],R=cs==="throw"&&zt<0?[-.56,1.74,-.1]:cs==="aim"?[(F[0]+u[0])/2+.03*zt,1.4,0]:[(F[0]+u[0])/2+.1*zt,1.4,-.06],K=pt=>w(R,u,pt),X=rt===l.ST||rt===l.GL,N=j.sub(u,R),et=cs==="aim"?[0,0,1]:cs==="throw"&&zt<0?[0,.1,1]:cs==="pole"&&zt<0?[0,1,0]:[-.1,.85,.52];c.on(m,F),p(c,[[F[0]-.035*zt,F[1]+.045,F[2]],w(F,R,.22),w(F,R,.62),R],[.1,.138,.124,.108],rt,{seg:8,keep:!I,sh:H&&!X?(pt,it)=>Math.sin(pt*7+it*12)*.35:pt=>pt>2.5?-.2:0}),c.on(P,F),I||c.ball(R[0],R[1],R[2],X?.118:.107,X?.116:.105,X?.118:.107,X?l.ST:rt,{seg:7,ring:4}),X?p(c,[R,K(.35),K(.9)],[.1,.1,.074],rt,{seg:8}):p(c,[R,K(.2),K(.42)],[.107,.118,.1],rt,{seg:8,sh:pt=>pt>1.4?-.5:0}),p(c,[K(.38),K(.44),K(.72),K(.92),K(.96)],[.092,.101,.09,.077,.07],I?gt:pt=>pt<1||pt>3?ut:gt,{seg:8,hard:1}),h(c,()=>{for(const pt of[.52,.64,.76])p(c,[K(pt-.012),K(pt),K(pt+.012)],[.09,.1,.09].map(it=>it-(pt-.5)*.05),gt===l.LE?l.LT:l.LE,{seg:8,hard:1,open:1})}),_(c,u,zt,wt,et,N)};if(cs==="pole"?Os(-1,[-.5,1.2,.26],k[0],k[0]):Os(-1,cs==="aim"?[-.36,1.08,.06]:cs==="throw"?[-.62,2.02,-.06]:[-.5,1.16,.22],k[1],b[0]),cs==="two"?Os(1,[-.02,1.1,.36],k[1],b[0]):Os(1,cs==="aim"?[.38,1.08,.06]:[.43,1.16,.2],k[2],b[1]),c.on(k[3],[0,1.86,0]),!y.nohead){c.ball(0,2.115,0,.176,.216,.198,l.IN,{seg:9,ring:6});const zt=y.mask===void 0?l.PD:y.mask;zt!==null&&f(c,[[2.135,.166,.196],[2.1,.19,.218,0,.004],[2.02,.186,.214,0,.01],[1.94,.156,.174,0,.01],[1.88,.138,.142],[1.82,.185,.152]],zt,{seg:10,lo:[0,1,3,5],fold:(u,m)=>u<2.11?.035*Math.cos(m*5+u*24):0,deep:12})}});const Se={aim:[.06,.58,0],throw:[.08,.56,0],pole:[.08,.34,-.04],two:[.02,.36,-.12]}[y.arms]||[.1,.38,-.1],zs=y.arms==="aim"?[-.08,.58,0]:[-.08,y.sdy===void 0?.38:y.sdy,-.08],Fe=Rt=>Rt<0?Rt:Rt<.62?Rt*1.694:Rt<1.24?1.05+(Rt-.62)*1.274:Rt+.6,Ds=Rt=>{const Ut=c.cat;let $t;return(Ut===k[1]||Ut===k[2])&&Rt[1]===1.1&&Rt[2]===0&&Math.abs(Rt[0])===.4?$t=[.325*Math.sign(Rt[0]),1.7,0]:Ut===k[3]?$t=[Rt[0]*.42,2.115+(Rt[1]-1.74)*.45,Rt[2]*.42]:Ut===k[1]?$t=j.add(Rt,Se):Ut===k[2]?$t=j.add(Rt,zs):Ut===k[4]?$t=[Rt[0]*.82,Fe(Rt[1]),Rt[2]*.66]:Ut===k[0]&&(Math.abs(Rt[0])>.5&&Math.abs(Rt[2])<.5||Rt[1]>1.6)?$t=j.add(Rt,[.08*-Math.sign(Rt[0]),.34,-.04]):$t=[Rt[0]*.66,Fe(Rt[1]),Rt[2]*.62],$t[1]+=S,$t};return c.T={p:Rt=>ye?ye.p(Ds(Rt)):Ds(Rt),d:Rt=>ye?ye.d(Rt):Rt},c.hand={[k[1]]:b[0],[k[2]]:b[1]},c.raw=Rt=>{const Ut=c.T;return c.T=ye,ae(Rt),c.T=Ut,c},c.head=Rt=>c.raw(()=>{c.on(k[3],[0,1.86,0]),Rt()}),c.body=Rt=>c.raw(()=>{c.on(k[0]),Rt()}),k},L=(c,y)=>{f(c,[[y+.74,.09,.09],[y+.66,.2,.14],[y+.56,.33,.19],[y+.42,.32,.2],[y+.22,.27,.185],[y,.27,.2]],(v,k)=>v>1&&v<4&&k>.2&&k<.8?l.ML:l.P,{seg:10});for(const v of[-1,1])p(c,[[.3*v,y+.58,0],[.37*v,y+.38,.05],[.37*v,y+.22,.14]],[.11,.105,.088],l.P,{seg:7}).ball(.24*v,y+.3,.43,.062,.062,.066,l.LE,{seg:6,ring:4}).tube([.36*v,y+.22,.13],[.25*v,y+.3,.4],.088,.064,l.LE,{seg:7});c.ball(0,y+.95,0,.18,.22,.2,l.IN,{seg:8,ring:5}),f(c,[[y+.97,.17,.2],[y+.93,.195,.22],[y+.82,.18,.2],[y+.72,.15,.15],[y+.66,.2,.16]],l.PD,{seg:9}),f(c,[[y+1.34,.01],[y+1.31,.09],[y+1.22,.175],[y+1.1,.222],[y+1.06,.226]],l.PS,{seg:10}),f(c,[[y+1.1,.226],[y+1.08,.24],[y+1.02,.33],[y+1.015,.32],[y+1.05,.2]],l.ST,{seg:12})},Y=(c,y,v,k=0)=>c.put(y,[0,k,0],()=>{const b=v/.52;f(c,[[-.06,v*.8,v*.8],[-.07,v*.98,v*.98],[.07,v*.98,v*.98],[.06,v*.8,v*.8]],l.WO,{ax:"z",seg:14,hard:1,lo:[0,1,2,3],min:9}),f(c,[[-.06,v*.8,v*.8],[.06,v*.8,v*.8]],l.TR,{ax:"z",seg:14,min:9}),f(c,[[-.05,v*.985,v*.985],[-.045,v*1.03,v*1.03],[.045,v*1.03,v*1.03],[.05,v*.985,v*.985]],l.SD,{ax:"z",seg:14,hard:1,lo:[1,2],min:9});for(let S=0;S<(c.low?5:7);S++){const q=S/(c.low?5:7)*6.28318+.2;c.tube([Math.sin(q)*v*.15,Math.cos(q)*v*.15,0],[Math.sin(q)*v*.84,Math.cos(q)*v*.84,0],.045*b,.035*b,l.TR,{seg:5,open:1})}f(c,[[-.12,v*.1,v*.1],[-.1,v*.2,v*.2],[.1,v*.2,v*.2],[.14,v*.14,v*.14],[.16,v*.02,v*.02]],S=>S>1.9?l.SD:l.TR,{ax:"z",seg:8})}),Z=(c,y,v,k,b,S)=>{c.on(19,[y,v,k]),A(c,[0,.06,.2,.35,.5,.65,.8,.94,1],[0,.08,.5,.92,1],(H,I)=>[y+H*b,v-I*S,k],(H,I)=>I<.08||I>.92||H>.94||H<.06?l.GO:l.P,{th:.02,out:[0,0,1],sub:2});const q=(H,I,V)=>{for(const W of[1,-1]){const nt=(tt,yt)=>c.vert([y+b*.5+tt*H*S*.5,v-S*.5+yt*H*S*.5,k+W*V],[0,0,W],[0,0,W],I),rt=nt(0,0),wt=[];for(let tt=0;tt<12;tt++){const yt=tt/12*4,gt=Math.floor(yt),ft=yt-gt,bt=[[0,1],[1,0],[0,-1],[-1,0]];wt.push(nt(bt[gt][0]*(1-ft)+bt[(gt+1)%4][0]*ft,bt[gt][1]*(1-ft)+bt[(gt+1)%4][1]*ft))}for(let tt=0;tt<12;tt++)c.tri(rt,wt[tt],wt[(tt+1)%12])}};r(c,0,()=>{q(.68,l.CL,.055),q(.44,l.PD,.062),q(.24,l.GO,.069)})},D=(c,y,v,k,b,S,q,H=.05)=>c.put([y,v,k],[0,0,.7854],()=>c.box(0,0,0,b,S,H,q)),J=c=>c.map(y=>[y[0],y[1],y[2]===void 0?y[1]*1.05:y[2],y[3]||0,y[4]===void 0?-.008:y[4]]),xt=(c,y)=>c.head(()=>{f(c,J([[2.28,.17],[2.2,.202],[2.08,.208,.214,0,-.02],[1.96,.184,.176,0,-.045],[1.9,.13,.11,0,-.08]]),y,{seg:10,open:M([.95,1,1.1,1.3,1.5]),lo:[0,2,4],sh:(v,k)=>Math.sin(k*40)*.3}),o(c,()=>{for(const v of c.hi?[1.15,1.55,1.95,2.35,2.75,3.14,3.53,3.93,4.33,4.73,5.13]:[1.2,2.2,3.14,4.08,5.08])p(c,[[Math.sin(v)*.2,2.03,Math.cos(v)*.2-.02],[Math.sin(v)*.212,1.94,Math.cos(v)*.206-.03],[Math.sin(v+.1)*.2,1.85-(Math.sin(v*9)*.5+.5)*.05,Math.cos(v)*.2-.05]],[.05,.042,.006],y,{seg:4,fl:.6})})}),$=(c,y,v={})=>c.head(()=>{f(c,J([[2.345,.02,.02,0,-.02],[2.33,.1,.11,0,-.02],[2.27,.175,.19,0,-.016],[2.17,.206,.222,0,-.02],[2.05,.206,.214,0,-.03],[1.95,.175,.17,0,-.055]]),y,{seg:11,open:M([0,.1,.5,.85,1.2,1.5]),lo:[0,2,3,5],sh:(b,S)=>Math.sin(S*44+b)*.35});const k=v.wild?[[.3,2.3,.1,.16],[-.35,2.32,.1,.16],[.9,2.28,.13,.15],[-.95,2.28,.13,.15],[1.6,2.24,.15,.12],[-1.6,2.24,.15,.12],[2.3,2.2,.16,.08],[-2.3,2.2,.16,.08],[3.1,2.26,.15,.12],[3,2.05,.13,-.02],[2.4,2.02,.12,-.04],[-2.4,2.02,.12,-.04]]:[[.45,2.31,.05,-.09],[-.45,2.31,.05,-.09],[.05,2.33,.07,-.1],[1.1,2.26,.04,-.16],[-1.1,2.26,.04,-.16],[2.1,2.1,.04,-.17],[-2.1,2.1,.04,-.17],[3.14,2.08,.04,-.18]];(c.low?k.filter((b,S)=>S%2===0):k).forEach(([b,S,q,H],I)=>{const V=Math.sin(b),W=Math.cos(b);p(c,[[V*.15,S-.03,W*.16-.02],[V*(.2+q*.4),S+H*.45+(v.wild?.03:.01),W*(.21+q*.4)-.02],[V*(.2+q),S+H,W*(.21+q)-.02]],[.062,.045,.005],y,{seg:5,fl:.6})})}),Lt=(c,y=l.ML,v={})=>{f(c,J([[2.17,.208],[2.05,.222],[1.94,.232,.236,0,-.012],[1.85,.28,.25,0,-.02],[1.785,.32,.262,0,-.025],[1.77,.325,.266,0,-.025]]),k=>k>4&&v.hem!==void 0?v.hem:y,{seg:12,two:1,th:.012,in:l.IN,open:M(v.open||[1.05,.92,.72,.5,.4,.38]),lo:[0,2,4],fold:(k,b)=>k<1.95?.02*Math.cos(b*9)*(1.95-k)*5:0,sh:k=>k<1?-.6:0})},Et=(c,y,v=l.ST,k=l.PS,b=l.PD)=>c.head(()=>{f(c,J([[2.485,.01],[2.47,.066],[2.415,.145],[2.335,.197],[2.255,.216],[2.225,.22]]),k,{seg:12,lo:[0,2,3,5]}),f(c,J([[2.25,.214],[2.24,.23],[2.206,.286],[2.168,.35],[2.155,.357],[2.15,.345],[2.185,.26],[2.195,.2]]),S=>S>4?l.SD:v,{seg:14,lo:[0,3,4,7],sh:S=>S>4.4?-.8:S<1?-.3:S>3?.4:0}),p(c,[[0,2.245,.226],[0,2.38,.168],[0,2.5,-.008],[0,2.38,-.184],[0,2.245,-.24]],.02,v,{seg:4,fl:.7,open:1,keep:1,side:[1,0,0]}),h(c,()=>{for(let S=0;S<10;S++){const q=S/10*6.28318+.3;r(c,.35,()=>c.ball(Math.sin(q)*.234,2.243,Math.cos(q)*.246-.008,.011,.011,.011,l.GO,{seg:5,ring:3}))}}),Lt(c,b)}),Xt=(c,y,v,k=l.PS,b,S=l.ML)=>c.head(()=>{const q=b?l.GO:l.ST;f(c,J([[2.55,.008],[2.525,.034],[2.46,.092],[2.37,.156],[2.27,.203],[2.2,.222],[2.17,.226]]),k,{seg:12,lo:[0,2,4,6],fold:c.hi?(H,I)=>H<2.5?.012*Math.cos(I*8):0:null,deep:20}),f(c,J([[2.225,.222],[2.218,.235],[2.158,.239],[2.15,.225]]),q,{seg:12,hard:1,lo:[1,2],keep:1,sh:H=>H<.5?.5:H>2.4?-.5:0}),p(c,[[0,2.21,.238],[0,2.36,.172],[0,2.55,-.008],[0,2.36,-.186],[0,2.21,-.25]],.019,q,{seg:4,fl:.7,open:1,keep:1,side:[1,0,0]}),c.box(0,2.075,.243,.034,.17,.02,q,{tx:1.7}),h(c,()=>{for(let H=0;H<12;H++){const I=(H+.5)/12*6.28318;r(c,.35,()=>c.ball(Math.sin(I)*.238,2.188,Math.cos(I)*.25-.008,.011,.011,.011,b?l.ST:l.GO,{seg:5,ring:3}))}}),v!==void 0?(c.tube([0,2.53,-.008],[0,2.6,-.012],.022,.028,l.GO,{seg:5}),p(c,[[0,2.59,-.012],[0,2.68,-.05],[0,2.67,-.17],[0,2.54,-.29],[.01,2.36,-.35]],[.03,.055,.062,.045,.006],v,{seg:6,sh:(H,I)=>Math.sin(I*25)*.4})):c.ball(0,2.555,-.008,.02,.03,.02,q,{seg:5,ring:3}),Lt(c,S)}),Ht=(c,y)=>c.head(()=>{const v=y?l.GO:l.ST;f(c,J([[2.56,.01],[2.53,.032],[2.46,.1],[2.37,.172],[2.28,.216],[2.2,.23],[2.165,.23]]),l.PS,{seg:14,lo:[0,2,4,6],fold:(k,b)=>k<2.45&&k>2.2?.03*Math.cos(b*7):0,deep:14}),f(c,J([[2.225,.232],[2.218,.243],[2.15,.246],[2.142,.232]]),v,{seg:12,hard:1,lo:[1,2],sh:k=>k<.5?.5:k>2.4?-.5:0}),c.tube([0,2.54,-.008],[0,2.7,-.008],.017,.004,v,{seg:5}).ball(0,2.57,-.008,.026,.02,.026,v,{seg:6,ring:3}),Lt(c,y?l.ML:l.PD)}),se=(c,y,v)=>c.head(()=>{f(c,J([[2.43,.012,.012,0,-.02],[2.412,.09,.11,0,-.02],[2.355,.166,.192,0,-.016],[2.25,.206,.234,0,-.01],[2.12,.211,.238,0,-.006],[1.99,.2,.216],[1.9,.19,.2]]),l.ST,{seg:12,lo:[0,2,3,6]});const k=b=>(S,q)=>{const H=Math.max(0,1-Math.abs(q)/1.35);return[S[0],S[1],S[2]+Math.pow(H,1.4)*b]};f(c,J([[2.262,.208,.236],[2.252,.222,.25],[2.19,.228,.258],[2.1,.228,.264],[2,.208,.24],[1.94,.184,.205]]),(b,S)=>b<1&&!c.low?l.GO:l.ST,{seg:8,a0:-1.35,a1:1.35,warp:k(.062),lo:[1,3,5],sh:b=>b>4?-.3:b<.6?.5:0}),f(c,J([[2.182,.231,.263],[2.158,.231,.265]]),l.IN,{seg:8,a0:-.98,a1:.98,warp:k(.064)}),h(c,()=>{for(const b of[-1,1])c.tube([.2*b,2.22,.05],[.25*b,2.22,.06],.034,.03,l.GO,{seg:8})}),p(c,[[0,2.27,.252],[0,2.4,.13],[0,2.462,-.04],[0,2.39,-.2],[0,2.22,-.262]],.017,l.GO,{seg:4,open:1,keep:1,side:[1,0,0]});for(const b of c.low?[1]:[0,1])f(c,[[1.955-b*.06,.186+b*.03,.19+b*.02],[1.895-b*.06,.222+b*.035,.21+b*.02],[1.888-b*.06,.223+b*.035,.211+b*.02],[1.884-b*.06,.19,.18]],S=>S>2?l.IN:S>1?l.GO:l.ST,{seg:12,hard:1,lo:[0,2]});if(v!==void 0){c.tube([0,2.42,-.1],[0,2.5,-.13],.026,.034,l.GO,{seg:6});for(const[b,S,q]of c.hi?[[0,1,1],[.05,.82,.7],[-.05,.88,.7],[.025,.62,.6],[-.03,.56,.6]]:[[0,1,1.15]])p(c,[[b*.3,2.48,-.13],[b,2.64,-.17],[b*1.4,2.7,-.3],[b*1.7,2.58,-.3-.16*S],[b*2,2.36,-.34-.2*S],[b*2,2.36-.24*S,-.34-.17*S]],[.03,.062*q,.08*q,.076*q,.056*q,.006],v,{seg:6,fl:.75,sh:(H,I)=>Math.sin(I*19+H*5)*.45})}}),Zt=(c,y)=>c.head(()=>{f(c,J([[2.44,.012],[2.42,.085],[2.36,.16],[2.27,.21],[2.18,.226],[2.12,.228]]),l.ST,{seg:12,lo:[0,2,3,5]}),f(c,J([[2.215,.228,.245],[2.2,.243,.272],[2.165,.243,.285],[2.158,.222,.245]]),l.SD,{seg:12,hard:1,a0:-1.5,a1:1.5,lo:[0,2],sh:k=>k<1?.5:0});for(const k of[-1,1])f(c,J([[2.17,.222,.222],[2.05,.22,.236],[1.96,.19,.226],[1.93,.17,.2]]),l.ST,{seg:3,a0:k>0?.62:-1.65,a1:k>0?1.65:-.62,two:1,th:.016,in:l.IN,warp:(b,S,q)=>q>1.6?[b[0],b[1],b[2]+.02]:b});for(let k=0;k<(c.low?1:3);k++)f(c,J([[2.13-k*.075,.226+k*.022],[2.05-k*.075,.25+k*.026],[2.044-k*.075,.232+k*.024]]),b=>b>1?l.IN:l.ST,{seg:8,hard:1,a0:1.7,a1:4.58318,sh:b=>b<.5?-.5:.1});const v=[];for(let k=0;k<=8;k++){const b=-.95+k/8*3.1;v.push(b)}c.tube([0,2.42,-.01],[0,2.47,-.01],.02,.03,l.GO,{seg:5}),A(c,v.map((k,b)=>b/8),[0,.22,1],(k,b)=>{const S=-.95+k*3.1,q=.255+b*(.13+.05*Math.sin(k*3.1));return[0,2.2+Math.cos(S)*q,-.01-Math.sin(S)*q*1]},(k,b)=>b<.22?l.GO:l.P,{th:.062,out:[1,0,0],sh:(k,b)=>b>.2?Math.sin(k*60)*.4:0})}),U=(c,y,v,k=l.IN,b={})=>{c.head(()=>{f(c,J([[2.405,.02,.02,0,-.12],[2.395,.1,.105,0,-.085],[2.335,.18,.19,0,-.045],[2.23,.226,.236,0,-.018],[2.1,.238,.248,0,-.01],[1.99,.226,.226,0,-.005],[1.9,.2,.19]]),v,{seg:12,two:1,th:.026,in:k,open:M([0,.02,.42,.8,.9,.72,.3]),lo:[0,2,3,4,6],warp:(S,q,H)=>{const I=Math.max(0,Math.cos(q));return[S[0],S[1],S[2]+I*I*.055*(H>1.5?1:H/1.5)]},sh:(S,q)=>S>1&&(q<.07||q>.93)?.5:Math.sin(q*30+S*2)*.14}),p(c,[[0,2.34,-.17],[0,2.32,-.32],[.03,2.2,-.44],[.05,2.04,-.47]],[.1,.07,.04,.006],v,{seg:6})}),c.body(()=>f(c,[[1.95,.165,.16],[1.88,.22,.19],[1.79,.335,.235],[1.68,.392,.272],[1.61,.405,.286],[1.6,.37,.255]],S=>S>4?l.IN:S>3&&b.hem!==void 0?b.hem:v,{seg:13,lo:[0,2,3,4],fold:(S,q)=>.03*Math.cos(q*(c.hi?9:6))*(1.95-S)*3,warp:(S,q,H)=>H>3.4?[S[0],S[1]+(c.low?0:Math.abs(Math.sin(q*6.5))*.05),S[2]]:S}))},st=(c,y)=>c.head(()=>{f(c,[[2.02,.13,.06,0,.15],[1.95,.125,.075,0,.165],[1.86,.085,.06,0,.19],[1.77,.035,.03,0,.2],[1.745,.006,.006,0,.2]],y,{seg:8,sh:(v,k)=>Math.sin(k*38+v)*.45}),h(c,()=>{for(const[v,k]of[[-.07,.16],[-.03,.22],[.02,.24],[.06,.17]])p(c,[[v,1.98,.205],[v*.9,1.98-k*.5,.232],[v*.55,1.98-k,.215]],[.024,.022,.004],y,{seg:5})})}),Q=(c,y,v=1.25,k=.15,b,S={})=>c.on(y[1],[-.4,1.1,0]).put([-.6,.8,.34],[.55,0,.12],()=>{const q=b?l.GO:l.SD,H=v>1.7?.36:.24,I=k*1.35,V=k*(c.low?.95:.78);f(c,[[-H+.04,.03,.034],[-H*.4,.036,.042],[.1,.03,.036]],l.LE,{seg:6}),h(c,()=>{for(let W=0;W<9;W++){const nt=-H+.06+W*(H+.02)/9;p(c,[[-.03,nt,.02],[0,nt+.008,.044],[.03,nt+.018,.02]],.007,l.SW,{seg:3,sub:1}),p(c,[[-.03,nt,-.02],[0,nt+.008,-.044],[.03,nt+.018,-.02]],.007,l.SW,{seg:3,sub:1})}}),c.ball(0,-H+.005,0,.046,.05,.046,q,{seg:7,ring:4}),S.sabre?p(c,[[-I*.8,.06,0],[-I*.45,.118,0],[0,.13,0],[I*.5,.142,0],[I*.85,.2,0]],[.014,.026,.034,.026,.018],q,{seg:5,fl:1.2,keep:1}):p(c,[[-I,.225,0],[-I*.62,.155,0],[0,.125,0],[I*.62,.155,0],[I,.225,0]],[.02,.024,.032,.024,.02],q,{seg:5,fl:1.25,keep:1}),c.box(0,.155,0,V*.8,.06,.05,q),S.sabre?E(c,.17,v+.26,V*.82,{one:1,bend:.24+v*.06,tip:.24,taper:.08,th:.015}):E(c,.17,v+.27,V,{taper:.3,tip:.15})}),ht=(c,y,v,k,b,S,q={})=>{c.on(y,[v,q.grip===void 0?.9:q.grip,k]);const H=(q.r||.034)*(c.low?1.3:1);if(c.tube([v,b,k],[v,S,k],H,H*.88,q.wood===void 0?l.WO:q.wood,{seg:6,open:1}).tube([v,b-.13,k],[v,b+.03,k],.006,H*1.3,q.metal||l.SD,{seg:5}),o(c,()=>c.tube([v,.78,k],[v,1.04,k],H*1.22,H*1.22,l.LE,{seg:6,open:1})),q.tassel)if(c.tube([v,S-.06,k],[v,S-.01,k],.05,.046,l.GO,{seg:6}),c.low)c.tube([v,S-.34,k],[v,S-.04,k],.03,.075,l.P,{seg:5});else for(let I=0;I<(c.hi?11:5);I++){const V=I/(c.hi?11:5)*6.28318,W=.8+.2*Math.sin(I*5);p(c,[[v+Math.sin(V)*.03,S-.04,k+Math.cos(V)*.03],[v+Math.sin(V)*.085,S-.13,k+Math.cos(V)*.085],[v+Math.sin(V)*.08,S-.36*W,k+Math.cos(V)*.08]],[.03,.032,.004],l.P,{seg:4,sub:2})}return q.len!==0&&c.put([v,S,k],[0,.75,0],()=>{c.tube([0,-.07,0],[0,.14,0],H*1.45,H*.8,q.metal||l.SD,{seg:6}),E(c,.09,q.len||.5,q.w||.15,{leaf:.42,taper:.3,tip:.5,th:.022})}),c},mt=(c,y,v={})=>{const k=v.em===void 0?l.CL:v.em,b=v.rim===void 0?l.ST:v.rim,S=v.oval||1,q=H=>H.map(I=>[I[0]*(.6+y*.8),I[1]*y,I[1]*y*S]);return f(c,q([[.1,.02],[.098,.24],[.088,.44],[.083,.5],[.058,.76],[.036,.88]]),(H,I)=>H>2&&H<3?k:c.low?H<3?k:l.P:H>4||H<2||Math.floor(I*14)&1?l.PD:l.P,{ax:"z",seg:14,min:8,lo:[0,3,5],sh:H=>H>4.6?-.4:.1}),f(c,q([[.034,.86],[.056,.9],[.054,.97],[.028,1.02],[-.004,1]]),b,{ax:"z",seg:14,lo:[0,2,4],min:8,sh:H=>H>.6&&H<2.4?.3:-.1}),f(c,q([[-.004,1],[.012,.9],[.07,.3],[.075,.01]]),l.WO,{ax:"z",seg:14,lo:[0,3],min:8,sh:()=>-.2,face:[0,0,-1]}),f(c,q([[.215,.012],[.2,.12],[.155,.22],[.112,.26],[.1,.34],[.092,.35]]),l.GO,{ax:"z",seg:8,lo:[0,2,4]}),h(c,()=>{for(let H=0;H<14;H++){const I=(H+.5)/14*6.28318;c.ball(Math.sin(I)*y*.94,Math.cos(I)*y*.94*S,.06*(.6+y*.8)+.006,.015,.015,.012,l.GO,{seg:5,ring:3})}p(c,[[-.02,.14,.03],[-.03,.05,-.05],[-.03,-.05,-.05],[-.02,-.14,.03]],.018,l.LE,{seg:4,fl:.4})}),c},At=(c,y,v,k,b,S,q={})=>(c.on(y[2],[.4,1.1,0]),c.put([v,k,b],[0,q.yaw===void 0?.12:q.yaw,0],()=>mt(c,S,q))),Gt=(c,y,v=.48,k=l.CL,b=l.ST)=>At(c,y,.42,.92,.42,v,{em:k,rim:b}),Bt=(c,y,v,k,b,S,q,H={})=>{const I=H.trim===void 0?l.ST:H.trim,V=H.em===void 0?l.CL:H.em,W=b-k,nt=H.curve||.95;c.on(y[2],[.4,1.1,0]);const rt=(tt,yt,gt=0)=>{const ft=(tt-.5)*2,bt=1-.13*Math.pow(Math.abs(2*yt-1),6),ut=ft*q/2*bt;return[v+ut,k+W*yt-(H.point?(1-yt)*(1-yt)*(1-Math.abs(ft))*.16:0),S+.05*(1-(2*yt-1)*(2*yt-1))-ut*ut*nt+gt]};if(A(c,[0,.06,.28,.5,.72,.94,1],[0,.04,.34,.67,.96,1],(tt,yt)=>rt(tt,yt),(tt,yt,gt)=>tt<.06||tt>.94||yt<.04||yt>.96?I:tt<.28||tt>.72?l.PD:l.PS,{th:.05,in:l.WO,sh:(tt,yt,gt)=>gt<0?-.2:tt<.1||tt>.9?-.15:.1+(yt-.5)*.3}),p(c,[rt(.5,.03,.02),rt(.5,.3,.035),rt(.5,.7,.035),rt(.5,.97,.02)],.03,I,{seg:5,fl:.7,open:1}),c.low)c.ball(...rt(.5,.5,.05),.13,.13,.09,V,{seg:7,ring:3});else{for(const tt of[.66,.8])A(c,[0,.25,.5,.75,1],1,(yt,gt)=>{const ft=.12+yt*.76;return rt(ft,tt+.075*(1-Math.abs(yt-.5)*2)-gt*.05,.016)},V,{th:.02,sub:1});for(const tt of[.2,.34])A(c,[0,.25,.5,.75,1],1,(yt,gt)=>{const ft=.12+yt*.76;return rt(ft,tt-.075*(1-Math.abs(yt-.5)*2)-gt*.05,.016)},V,{th:.02,sub:1})}const wt=rt(.5,.5,0);f(c,[[.16,.012],[.148,.075],[.1,.13],[.045,.15],[.035,.2],[.02,.205]].map(tt=>[tt[0]+wt[2],tt[1],tt[1],wt[0],wt[1]]),l.GO,{ax:"z",seg:10,lo:[0,2,5]}),h(c,()=>{for(const tt of[.03,.97])for(const yt of[.1,.3,.5,.7,.9]){const gt=rt(tt,yt,.008);r(c,.4,()=>c.ball(...gt,.016,.016,.012,l.GO,{seg:5,ring:3}))}})},ie=(c,y,v,k=1,b=.8,S)=>{c.raw(()=>{c.on(y[4],[0,1.814,-.185]);const q=1.42*k,H=b*.84,I=c.hi?1:.7;A(c,[0,.05,.22,.4,.6,.78,.95,1],S?[0,.14,.36,.6,.8,c.low?.87:.94,1]:[0,.16,.4,.66,.88,1],(V,W)=>{const nt=(V-.5)*2,rt=.3+(H-.3)*Math.pow(W,.75),wt=Math.cos(nt*8+.5)*.055*I*Math.pow(W,.7)+(c.hi?Math.cos(nt*19+W*2)*.016*W:0);return[nt*rt+Math.sin(nt*8)*.02*W,1.845-W*q+nt*nt*.03*W,-.2-W*.2-(1-nt*nt)*.07+wt+Math.pow(Math.abs(nt),3)*.17*(1-W*.7)]},(V,W)=>S&&(W>(c.low?.87:.94)||V<.05||V>.95)?l.GO:v,{th:.024,in:v===l.P?l.PD:S?l.P:l.PD,out:[0,0,-1],sh:(V,W,nt)=>(Math.cos((V-.5)*16+.5)*-.42*Math.pow(W,.5)-(W<.15?.3:0))*(nt>0?1:-1),sub:2}),c.on(y[0]),f(c,[[1.9,.185,.175,0,-.03],[1.885,.235,.205,0,-.035],[1.84,.29,.225,0,-.035],[1.8,.3,.22,0,-.03],[1.785,.25,.19,0,-.03]],v,{seg:11,open:M([.75,.7,.68,.7,.75]),fold:(V,W)=>.04*Math.cos(W*5+V*60),lo:[0,2,4]});for(const V of[-1,1])c.ball(.215*V,1.83,.15,.036,.036,.026,S?l.GO:l.ST,{seg:7,ring:4});h(c,()=>{for(let V=0;V<9;V++){const W=V/8,nt=-.2+.4*W;r(c,.3,()=>c.ball(nt,1.825-Math.sin(W*3.14)*.05,.165+Math.sin(W*3.14)*.075,.013,.011,.013,l.GO,{seg:4,ring:3}))}})})},he=(c,y,v=l.WO,k=1)=>c.raw(()=>{c.on(y[2],[.325,1.7,0]);const b=[],S=[],q=c.low?6:10;for(let H=0;H<=q;H++){const I=H/q*2-1,V=Math.abs(I);b.push([.385,1.05+(.34*Math.pow(V,1.7)-(V>.78?Math.pow((V-.78)/.22,1.5)*.13:0))*k,.06+I*.93*k]),S.push(.034-.02*V+(V<.12?.01:0))}p(c,b,S,H=>H<1||H>q-1?l.CL:v,{seg:6,fl:1.45,side:[1,0,0],keep:1,sub:2}),o(c,()=>p(c,[[.385,1.052,-.05],[.385,1.05,.06],[.385,1.052,.17]],.044,l.LE,{seg:6,fl:1.2,side:[1,0,0]})),r(c,0,()=>c.tube(b[0],b[q],.009,.009,l.WH,{seg:3,open:1}))}),te=(c,y)=>c.body(()=>c.put([-.1,1.42,-.27],[-.18,0,.42],()=>{f(c,[[.3,.085,.06],[.285,.096,.07],[.24,.092,.066],[0,.084,.06],[-.3,.068,.048],[-.33,.04,.03]],v=>v<2?l.GO:v>3.6?l.LT:l.LE,{seg:8,lo:[0,3,5]});for(const[v,k,b]of c.low?[[0,0,0]]:[[-.045,.02,.02],[.045,.015,-.01],[0,-.03,.04],[.012,.035,-.02]]){c.tube([v,.2,k],[v*1.2,.5+b,k],.011,.011,l.WO,{seg:3,open:1});for(const S of c.low?[0]:[0,2.1,4.2])c.put([v*1.2,.46+b,k],[0,S,0],()=>c.box(.026,0,0,.05,.15,.008,S?l.CL:l.PL,{tx:.5}))}})),be=(c,y={})=>{const v=y.c===void 0?l.HO:y.c,k=l.MA,b=y.saddle===void 0?l.P:y.saddle;c.on(7),f(c,[[-1.16,.04,.07,0,1.52],[-1.12,.2,.24,0,1.45],[-.98,.345,.36,0,1.42],[-.76,.43,.45,0,1.4],[-.48,.41,.43,0,1.4],[-.15,.43,.45,0,1.33],[.2,.435,.47,0,1.31],[.5,.41,.47,0,1.35],[.76,.37,.44,0,1.4],[.95,.26,.33,0,1.44],[1.06,.1,.15,0,1.47],[1.08,.02,.04,0,1.47]],v,{ax:"z",seg:10,lo:[0,2,3,6,8,10,11],sh:(I,V)=>(V>.36&&V<.64?-.45:0)+(I>3.6&&I<5?-.2:0)+(I>7&&I<8.4?.15:0)}),o(c,()=>{for(const I of[-1,1])c.ball(.2*I,1.36,.84,.17,.25,.22,v,{seg:7,ring:5})}),[[8,.23,.66,1],[9,-.23,.66,1],[10,.25,-.72,0],[11,-.25,-.72,0]].forEach(([I,V,W,nt])=>{c.on(I,[V,1.12,W]);const rt=wt=>y.sock&&wt<.46?l.WH:v;f(c,nt?[[1.4,.13,.17,V,W],[1.2,.16,.2,V,W],[.98,.125,.155,V,W],[.78,.088,.105,V,W+.01],[.65,.08,.092,V,W+.015],[.58,.084,.098,V,W+.02],[.5,.06,.07,V,W+.012],[.32,.05,.06,V,W+.006],[.2,.066,.078,V,W+.01],[.14,.058,.066,V,W+.02],[.12,.07,.08,V,W+.03]]:[[1.42,.15,.24,V,W],[1.2,.17,.26,V,W+.02],[.98,.135,.19,V,W],[.8,.09,.12,V,W-.05],[.68,.078,.1,V,W-.09],[.6,.074,.092,V,W-.085],[.5,.058,.07,V,W-.07],[.32,.052,.06,V,W-.035],[.2,.068,.08,V,W-.005],[.14,.06,.068,V,W+.005],[.12,.072,.082,V,W+.012]],wt=>rt(wt>5.6?.3:1),{seg:8,lo:[0,1,3,5,7,10]}),f(c,[[.125,.072,.084,V,W+(nt?.03:.012)],[.02,.1,.125,V,W+(nt?.045:.03)],[0,.1,.125,V,W+(nt?.045:.03)]],l.IN,{seg:8,cap:3,hard:1})}),c.on(12,[0,1.5,.72]),p(c,[[0,1.36,.6],[0,1.62,.86],[0,1.94,1.08],[0,2.2,1.18],[0,2.38,1.2]],[.235,.2,.152,.128,.1],v,{seg:9,fl:1.62,side:[1,0,0],sh:(I,V)=>V>.55&&V<.95?-.2:.05}),p(c,[[0,2.42,1.08],[0,2.38,1.2],[0,2.29,1.4],[0,2.17,1.6],[0,2.06,1.79],[0,1.99,1.92],[0,1.96,1.965]],[.06,.125,.142,.108,.088,.084,.04],I=>y.sock&&I>4.2?l.WH:v,{seg:9,fl:1.22,side:[1,0,0],keep:!c.low,sh:(I,V)=>V>.5&&I>.5&&I<3?-.25:0}),o(c,()=>{for(const I of[-1,1])c.ball(.075*I,2.23,1.36,.07,.13,.13,v,{seg:7,ring:5})});for(const I of[-1,1])c.put([.075*I,2.47,1.13],[-.25,0,-.2*I],()=>{p(c,[[0,-.04,0],[0,.07,0],[.006*I,.2,.01]],[.04,.05,.005],v,{seg:5,fl:.55,side:[1,0,0]})});for(const[I,V,W]of[[[0,2.12,1.68],[0,2.09,1.735],.108],[[0,2.33,1.28],[0,2.3,1.33],.148]])o(c,()=>c.tube(I,V,W,W*.96,l.LE,{seg:8,open:1,fl:1.24}));for(const I of[-1,1])o(c,()=>{c.tube([.12*I,2.36,1.26],[.106*I,2.13,1.7],.016,.016,l.LE,{seg:4}),c.ball(.11*I,2.11,1.71,.03,.03,.03,l.GO,{seg:6,ring:4})}),p(c,[[.112*I,2.1,1.7],[.17*I,1.92,1.2],[.2*I,1.96,.42]],.016,l.LE,{seg:4,open:1});const S=c.hi?14:c.low?4:7,q=I=>[0,1.66+I*.8,.62+I*.5-Math.pow(1-I,2)*.08];for(let I=0;I<S;I++){const V=(I+.3)/S,W=q(V),nt=.95/S,rt=Math.sin(I*2.7)*.04;p(c,[[0,W[1]+.02,W[2]-.02],[.1,W[1]+.05,W[2]-.07],[.19+rt*.3,W[1]-.09,W[2]-.09+rt],[.2,W[1]-.3-rt,W[2]-.05+rt]],[nt*.45+.03,nt*.6+.035,nt*.5+.03,.006],k,{seg:5,fl:.5,side:[0,.5,1],keep:!c.low,sh:(wt,tt)=>Math.sin(tt*13+I)*.4})}p(c,[[0,2.48,1.12],[.01,2.5,1.25],[.02,2.4,1.38],[.03,2.28,1.45]],[.05,.055,.04,.005],k,{seg:5,fl:.5}),c.on(13,[0,1.55,-1.08]);for(const[I,V,W]of c.hi?[[0,1,1],[.07,.9,.7],[-.07,.86,.7],[.03,.74,.6],[-.04,.68,.6]]:[[0,1,1.25]])p(c,[[I*.3,1.56,-1.08],[I*.7,1.6,-1.24],[I,1.42,-1.42],[I*1.4,1.42-.42*V,-1.5],[I*1.3,1.42-.8*V,-1.47],[I,1.42-1.06*V,-1.42]],[.05*W,.075*W,.105*W,.11*W,.07*W,.006],k,{seg:6,fl:.8,sh:(nt,rt)=>Math.sin(rt*19+nt*2)*.4});c.on(7);const H=(I,V)=>{const W=(I-.5)*3.5,nt=1+.02*Math.cos(V*20);return[Math.sin(W)*.462*nt,1.36+Math.cos(W)*.47*nt-(Math.abs(W)>1.4?(Math.abs(W)-1.4)*.5:0),-.52+V*.96]};A(c,[0,.06,.2,.35,.5,.65,.8,.94,1],[0,.07,.5,.93,1],H,(I,V)=>I<.06||I>.94||V<.07||V>.93?l.GO:b,{th:.03,in:l.PD,out:[0,1,0],sh:(I,V)=>I<.15||I>.85?.1:-.1}),o(c,()=>{for(const I of[0,1])for(let V=0;V<5;V++){const W=H(I?.985:.015,.1+V*.2);c.tube([W[0],W[1],W[2]],[W[0],W[1]-.1,W[2]],.012,.024,l.GO,{seg:4})}}),f(c,[[-.46,.1,.05,0,1.96],[-.42,.24,.14,0,1.93],[-.32,.23,.07,0,1.87],[-.1,.19,.045,0,1.86],[.12,.18,.055,0,1.87],[.24,.15,.12,0,1.92],[.29,.05,.06,0,1.97]],l.LE,{ax:"z",seg:9,lo:[0,1,3,5,6],sh:I=>I>.5&&I<1.6||I>4.4?.4:-.1}),o(c,()=>{c.tube([0,1.33,.02],[0,1.33,.1],.47,.47,l.LE,{seg:12,open:1,fl:1.03}),p(c,[[-.43,1.52,.36],[-.36,1.42,.82],[0,1.36,1.09],[.36,1.42,.82],[.43,1.52,.36]],.026,l.LE,{seg:4,fl:.5,open:1,side:[0,1,0]}),c.ball(0,1.36,1.11,.045,.045,.03,l.GO,{seg:7,ring:4})});for(const I of[-1,1])c.tube([.46*I,1.62,.04],[.535*I,1.1,.1],.015,.015,l.LE,{seg:4}).box(.55*I,1,.1,.09,.025,.15,l.ST)},z=(c,y=l.P)=>{const v=(k,b)=>k<1.5?(1.5-k)*.085*Math.cos(b*(c.hi?13:7)+k):0;c.on(7),f(c,[[1.86,.12,.7,0,-.05],[1.82,.3,.98,0,-.04],[1.66,.45,1.13,0,-.03],[1.4,.52,1.2,0,-.02],[1,.565,1.27],[.74,.59,1.31],[.66,.6,1.325],[.645,.56,1.28]],k=>k>6?l.IN:k>5?l.GO:y,{seg:14,min:10,lo:[0,1,2,4,5,6],fold:v,deep:12,warp:(k,b,S)=>{const q=Math.pow(Math.pow(Math.abs(Math.sin(b)),3.4)+Math.pow(Math.abs(Math.cos(b)),3.4),-.29411764705882354);return[k[0]*q,k[1]+(S>5.4&&!c.low?Math.abs(Math.sin(b*7))*.05:0),(k[2]+.02)*(.94+.06*q)-.02]}}),o(c,()=>{for(const k of[-1,1])for(const b of[-.62,0,.62])c.put([.585*k,1.02,b],[0,1.5708,.7854],()=>c.box(0,0,0,.16,.16,.03,l.CL).box(0,0,.02*k,.09,.09,.03,l.GO))}),c.on(12,[0,1.5,.72]),p(c,[[0,1.4,.56],[0,1.64,.86],[0,1.95,1.09],[0,2.22,1.19],[0,2.36,1.2]],[.27,.235,.185,.158,.13],(k,b)=>k>3.4?l.GO:y,{seg:9,fl:1.62,side:[1,0,0],open:1}),p(c,[[0,2.5,1.2],[0,2.43,1.4],[0,2.3,1.6],[0,2.18,1.78]],[.07,.1,.075,.05],l.ST,{seg:7,fl:.55,side:[1,0,0]}),o(c,()=>c.ball(0,2.46,1.42,.03,.03,.03,l.GO,{seg:6,ring:4}))};let O=!1;const B=(c,y,v)=>{if(!(x.want&&!x.want(c))){for(const k of[0]){O=!!k;const b=new Ke;v(b);const S=b.n>150&&c!=="solo"&&c!=="dragon";let q=null;S&&(q=new Ke,q.low=1,v(q)),x.model(c+(k?"_r":""),b,Ns[y]===void 0?y:Ns[y],q,S&&(()=>{O=!!k;const H=new Ke;return H.hi=1,v(H),O=!1,H}))}O=!1}},at=(c,y,v,k=.27,b=1)=>c.body(()=>f(c,[[1.13,.244,.185],[.95,.292*b,.236*b],[.7,.336*b,.288*b],[.5,.36*b,.316*b],[k+.07,.384*b,.342*b],[k,.39*b,.35*b],[k-.004,.35*b,.31*b]],S=>S>5?l.IN:S>4?v:y,{seg:13,lo:[0,2,4,5,6],fold:(S,q)=>(1.13-S)*.1*Math.cos(q*(c.hi?8:6)+S*1.2)})),lt=(c,y,v,k=.2,b=.62,S=.215)=>c.body(()=>A(c,[0,.12,.5,.88,1],[0,.4,.88,1],(q,H)=>[(q-.5)*k*(1+H*.15),1.12-H*(1.12-b),S+H*.125+Math.cos(q*9+1)*.008*H],(q,H)=>H>.88||q<.12||q>.88?v:y,{th:.016,in:l.PD}));B("catapult","siege",c=>{c.on(25);for(const y of[-1,1])c.box(.8*y,.72,-.1,.22,.26,3.7,l.WO).box(.8*y,.72,1.5,.26,.3,.24,l.SD).box(.8*y,.72,-1.7,.26,.3,.24,l.SD).tube([.8*y,.75,.8],[.8*y,2.25,.15],.13,.12,l.WO,{seg:6}).tube([.8*y,.75,-.7],[.8*y,2.25,.15],.13,.12,l.WO,{seg:6});for(const y of[1.5,0,-1.7])c.box(0,.72,y,1.7,.22,.24,l.WO);c.tube([-1,2.2,.15],[1,2.2,.15],.12,.12,l.SD,{seg:7}).tube([-.7,1,.15],[.7,1,.15],.25,.25,l.SW,{seg:8}).box(0,2.25,.42,1.5,.32,.26,l.P),D(c,0,2.25,.56,.28,.28,l.GO,.04);for(const y of[-1,1])for(const v of[1.15,-1.35])c.on(21,[1.05*y,.58,v]),Y(c,[1.06*y,.58,v],.58,1.5708*y);c.on(20,[0,1,.15]).tube([0,1,.15],[0,1.5,-2.5],.15,.11,l.WO,{seg:6}).tube([0,1.36,-2.62],[0,1.66,-2.56],.26,.42,l.LE,{seg:8}).ball(0,1.78,-2.55,.35,.32,.34,l.RO,{seg:6,ring:4});for(const[y,v,k]of[[-1.9,.5,.5],[1.95,-.7,-.6]])c.put([y,0,v],[0,k,0],()=>{const b=c.on;c.on=(S,q)=>(b.call(c,25,q),c.cat=S,c),G(c,{t:l.CL,sl:l.CL,belt:l.P,leg:l.LE,nostrap:1}),$(c,l.HA),c.head(()=>f(c,J([[2.265,.206],[2.25,.222],[2.195,.224],[2.18,.208]]),l.P,{seg:11,lo:[1,2]})),c.on=b,c.hand=null})});const Tt=(c,y,v,k=[0,1.2,-.08])=>c.put(k,[0,0,0],()=>{const b=G(c,Object.assign({ride:1},y));v(b)},.94);let Ft;B("elephant","stomp",Ft=c=>{const y=l.EL,v=l.ED;c.on(7),f(c,[[-2.12,.06,.1,0,2.62],[-2.02,.62,.72,0,2.5],[-1.6,1.08,1.12,0,2.42],[-.9,1.3,1.26,0,2.42],[-.1,1.36,1.24,0,2.38],[.7,1.28,1.2,0,2.46],[1.3,1.02,1.08,0,2.6],[1.75,.72,.8,0,2.74],[1.95,.3,.4,0,2.8]],y,{ax:"z",seg:13,sh:(b,S)=>(S>.34&&S<.66?-.4:0)+(c.hi?Math.sin(b*11+S*30)*Math.sin(b*5-S*60)*.12:0)}),[[8,.74,1.05,1],[9,-.74,1.05,1],[10,.78,-1.25,0],[11,-.78,-1.25,0]].forEach(([b,S,q,H])=>{c.on(b,[S,2.1,q]),f(c,[[2.7,.4,.5,S,q],[2.2,.52,.6,S,q],[1.6,.47,.52,S,q+(H?.04:.06)],[1.1,.4,.42,S,q+(H?.05:.02)],[.7,.37,.39,S,q+(H?.02:-.05)],[.3,.4,.42,S,q],[.08,.46,.5,S,q+.03],[0,.47,.51,S,q+.03]],y,{seg:9,fold:c.hi?(I,V)=>.022*Math.sin(I*26+Math.sin(V*3)*1.5):null,sh:I=>I>5.5?-.3:I<1?-.2:0});for(const I of[-.62,-.2,.2,.62])c.ball(S+Math.sin(I)*.43,.1,q+.03+Math.cos(I)*.47,.1,.1,.06,l.CL,{seg:6,ring:3})}),c.on(13,[0,2.6,-2]),p(c,[[0,2.8,-2],[0,2.55,-2.2],[0,1.9,-2.32],[0,1.45,-2.3]],[.12,.08,.05,.04],v,{seg:6}),p(c,[[0,1.5,-2.3],[.02,1.3,-2.32],[0,1.02,-2.28]],[.05,.1,.008],l.MA,{seg:6}),c.on(12,[0,2.9,1.4]),f(c,[[1.35,.7,.8,0,3.05],[1.7,.82,1,0,3.2],[2.1,.86,1.04,0,3.24],[2.45,.78,.92,0,3.14],[2.75,.58,.66,0,2.98],[2.98,.4,.46,0,2.84],[3.1,.16,.2,0,2.8]],y,{ax:"z",seg:12,warp:(b,S)=>Math.cos(S)>.3?[b[0],b[1]+(1-Math.abs(Math.sin(S)*2-1))*(Math.abs(b[0])>.1?.1:0),b[2]]:b,sh:(b,S)=>S>.3&&S<.7?-.3:0}),f(c,[[2,.5,.24,0,4.06],[2.35,.5,.2,0,3.93],[2.72,.4,.16,0,3.58],[2.98,.26,.12,0,3.26],[3.1,.12,.05,0,3.08]],(b,S)=>b>3||S>.2&&S<.8?l.GO:l.P,{ax:"z",seg:9}),c.ball(0,3.86,2.62,.13,.13,.08,l.GO,{seg:8,ring:4});for(const b of[-1,1])p(c,[[.4*b,2.72,2.72],[.56*b,2.4,3.12],[.62*b,2.18,3.6],[.58*b,2.24,4],[.5*b,2.46,4.32]],[.15,.145,.12,.085,.012],l.CL,{seg:7,sh:S=>S>2.5?.4:-.1}),p(c,[[.545*b,2.43,3.08],[.585*b,2.32,3.25]],[.168,.16],l.GO,{seg:7});for(const b of[1,-1])c.on(b>0?23:24,[.85*b,3.3,1.9]),A(c,4,4,(S,q)=>{const H=-.5+S*1,I=Math.sin(Math.min(1,q*1.06+.18)*2.75);return[b*(.72+S*1.12*(.55+.45*I)),4.05-q*1.95+S*.16*(1-q)-S*S*.1,1.95-S*.55-Math.sin(S*3.1)*.16+Math.sin(q*7+S*3)*.05]},y,{th:.07,in:v,out:[0,0,1],sh:(S,q,H)=>(S<.2?-.3:0)+Math.sin(q*16+S*5)*.12});c.on(22,[0,2.9,2.8]),p(c,[[0,2.98,2.7],[0,2.6,3.05],[0,2.1,3.2],[0,1.5,3.24],[0,1,3.32],[0,.72,3.5],[0,.68,3.7]],[.42,.38,.32,.26,.21,.18,.14],y,{seg:9,keep:1,sub:4,sh:c.hi?b=>Math.sin(b*22)*.3:b=>b&1?-.12:.05}),c.on(7);const k=(b,S)=>{const q=(b-.5)*3.3;return[Math.sin(q)*1.44,2.42+Math.cos(q)*1.33,-1.35+S*2.25]};A(c,[0,.05,.2,.35,.5,.65,.8,.95,1],[0,.06,.35,.65,.94,1],k,(b,S)=>b<.05||b>.95||S<.06||S>.94?l.GO:b>.2&&b<.8?l.P:l.PD,{th:.06,in:l.PD,out:[0,1,0]}),o(c,()=>{for(const b of[.985,.015])for(let S=0;S<7;S++){const q=k(b,.06+S*.147);c.tube(q,[q[0],q[1]-.24,q[2]],.03,.06,l.GO,{seg:5})}});for(const b of[-.95,.55])c.tube([0,2.4,b-.06],[0,2.4,b+.06],1.42,1.42,l.LE,{seg:12,open:1});for(const[b,S,q,H]of[[0,.66,1.8,.1],[0,-1.06,1.8,.1],[.86,-.2,.1,1.7],[-.86,-.2,.1,1.7]])c.box(b,4.3,S,q,.9,H,l.WO,{tx:q>1?1.08:1,tz:H>1?1.08:1}),o(c,()=>{for(const I of[4.02,4.3,4.58])c.box(b*1.01,I,S+(S>0?.012:-.012)*(q>1?1:0),q*1.03,.025,H*1.03,l.TR)});c.box(0,3.88,-.2,1.9,.1,1.9,l.TR);for(const[b,S,q,H]of[[0,.76,2.02,.16],[0,-1.16,2.02,.16],[.96,-.2,.16,2.02],[-.96,-.2,.16,2.02]])c.box(b,4.8,S,q,.12,H,l.GO);for(const b of[-.95,.95])for(const S of[.74,-1.14])c.tube([b*.92,3.85,S*.94],[b,5,S],.07,.07,l.TR,{seg:6}).ball(b,5.04,S,.09,.09,.09,l.GO,{seg:6,ring:4});for(const b of[-1,1])c.put([.93*b,4.32,-.2],[0,1.5708*b,0],()=>mt(c,.36));for(const[b,S,q]of[[-.4,.1,.2],[.42,-.4,-.3]])c.put([b,4.1,S],[0,q,0],()=>{L(c,.55),c.tube([-.3,.8,.4],[-.3,2.95,.5],.036,.032,l.WO,{seg:5}),c.put([-.3,2.9,.5],[.05,.7,0],()=>{c.tube([0,-.04,0],[0,.12,0],.05,.03,l.SD,{seg:6}),E(c,.08,.44,.14,{leaf:.4,taper:.3,tip:.5,th:.022})})},.92)});const Nt=(c,y,v,k,b=1)=>{c.ball(y,v+.14*b,k,.16*b,.14*b,.16*b,l.RO,{seg:6,ring:4}).ball(y+.1*b,v+.36*b,k-.03,.2*b,.17*b,.18*b,l.ST,{seg:6,ring:4}).ball(y-.03*b,v+.62*b,k,.13*b,.12*b,.13*b,l.RO,{seg:5,ring:4})},ne=(c,y,v,k,b=1)=>{const S=c.ink;c.ink=0,c.tube([y,v,k],[y,v+.16*b,k],.07*b,.13*b,l.FI,{seg:6}).tube([y,v+.16*b,k],[y+.03*b,v+.52*b,k],.13*b,.01,l.FI,{seg:6}).tube([y,v+.02,k+.07*b],[y,v+.3*b,k+.09*b],.07*b,.01,l.GO,{seg:5}),c.ink=S},re=(c,y,v,k,b=.22)=>{f(c,[[b*1.35,b*.5,b*.5,0,0],[b*1.28,b*.62,b*.62],[b*1.05,b*.48,b*.48],[b*.7,b*.74,b*.74],[b*.15,b,b],[-b*.5,b*.82,b*.82],[-b*.9,b*.42,b*.42]].map(S=>[S[0]+v,S[1],S[2],y,k]),S=>S<1?l.TR:l.PO,{seg:8,cap:1,lo:[1,2,4,6]})},pe=(c,y,v,k=1.7,b=1.27)=>o(c,()=>c.body(()=>{const S=c.hi?7:4,q=[.254,.292,.334,.336,.28],H=[.197,.228,.25,.23,.18],I=V=>{const W=ot((V-1.265)/.1262,0,3.99),nt=Math.floor(W),rt=W-nt;return[q[nt]+(q[nt+1]-q[nt])*rt,H[nt]+(H[nt+1]-H[nt])*rt]};for(let V=0;V<S;V++){const W=k-(k-b)*V/(S-1),nt=(k-b)/(S-1)*1.25,rt=I(W),wt=I(W-nt);f(c,[[W,rt[0]+.008,rt[1]+.012],[W-nt*.8,wt[0]+.026,wt[1]+.034],[W-nt*.84,wt[0]+.006,wt[1]+.014]],tt=>tt>1?v:y,{seg:14,hard:1,warp:(tt,yt,gt)=>gt>.5?[tt[0],tt[1]-Math.abs(Math.sin(yt*(c.hi?10:7)+V*1.5708))*nt*.22,tt[2]]:tt,sh:(tt,yt)=>tt<.5?-.6:c.hi?Math.abs(Math.sin(yt*6.28318*10+V*1.5708))*.5-.1:.1})}})),ve=(c,y)=>B(c,100,y);ve("pebble",c=>{c.ball(0,0,0,.12,.12,.12,l.SD,{seg:5,ring:3})}),B("stake",100,c=>{for(let y=0;y<6;y++){const v=-2.9+y*1.16;c.tube([v,0,-.5],[v,1.5,.62],.13,.11,l.WO,{seg:6}).tube([v,1.5,.62],[v,1.88,.92],.11,.01,l.SW,{seg:6})}c.tube([-3.2,.5,-.16],[3.2,.5,-.16],.09,.09,l.TR,{seg:5})}),ve("arrow",c=>{c.tube([0,0,-.75],[0,0,.7],.018,.018,l.WO,{seg:4}).tube([0,0,.66],[0,0,.9],.042,.005,l.ST,{seg:4});const y=c.ink;c.ink=y*.4;for(const v of[0,2.094,4.189])c.box(Math.sin(v)*.062,Math.cos(v)*.062,-.56,.01,.055,.26,l.LI,{rot:[0,0,-v],tx:.5,tz:.62});c.ink=y}),ve("bolt",c=>{c.tube([0,0,-.5],[0,0,.45],.055,.055,l.WO,{seg:4}).tube([0,0,.42],[0,0,.8],.12,.01,l.SD,{seg:4}).box(0,0,-.42,.22,.04,.22,l.P)}),ve("jav",c=>{c.tube([0,0,-1.1],[0,0,.85],.026,.024,l.WO,{seg:5}).tube([0,0,.82],[0,0,1.25],.05,.006,l.ST,{seg:5})}),ve("dart",c=>{c.tube([0,0,-1.3],[0,0,1],.075,.065,l.SW,{seg:6}).tube([0,0,.95],[0,0,1.6],.16,.01,l.ST,{seg:6});for(const y of[0,2.094,4.189])c.box(Math.sin(y)*.11,Math.cos(y)*.11,-.95,.02,.18,.5,l.P,{rot:[0,0,-y],tx:.5,tz:.6})}),ve("ball",c=>{c.ball(0,0,0,.13,.13,.17,l.IN,{seg:6,ring:4}),c.ink=0,c.tube([0,0,-1.7],[0,0,-.12],.01,.08,l.GO,{seg:5})}),ve("pot",c=>{re(c,0,0,0,.27),Nt(c,0,.3,0,1.1)}),ve("rkt",c=>{c.tube([0,0,-.85],[0,0,.8],.04,.04,l.SW,{seg:4}).tube([0,0,.78],[0,0,1.12],.1,.01,l.ST,{seg:4}).tube([0,0,.05],[0,0,.6],.1,.1,l.P,{seg:6}),c.ink=0,c.tube([0,0,.05],[0,0,-.95],.12,.01,l.FI,{seg:6}).tube([0,0,.04],[0,0,-.5],.07,.01,l.GO,{seg:5})}),ve("stone",c=>{c.ball(0,0,0,.82,.72,.76,l.RO,{seg:6,ring:4})});const vt=(c,y,v,k,b,S,q,H,I,V=0)=>f(c,[[1,.02],[.84,.56],[.42,.92],[-.05,1],[-.48,.84],[-.8,.52],[-.94,.02]].map(W=>[v+W[0]*S,W[1]*b,W[1]*q,y,k]),H,{seg:9,lo:[0,1,3,5,6],min:6,fold:(W,nt)=>.11*Math.sin(nt*3+W*3.1+I)+.08*Math.sin(nt*7-W*5+I*2.3)*(c.low?0:1),deep:3,sh:W=>.55-W*.24+V});B("bush","slash",c=>{c.on(26),vt(c,0,.52,0,1.05,.62,.95,l.G2,1.3,-.1),vt(c,.8,.4,.25,.66,.46,.6,l.G2,2.9,0),vt(c,-.75,.42,-.12,.66,.48,.62,l.G1,4.4,0),c.low||vt(c,.05,.86,.05,.68,.46,.62,l.G1,6.1,.3)}),B("rock","slash",c=>{const y=(v,k,b,S,q,H,I,V,W)=>c.put([v,k,b],V,()=>{const nt=[[-1,-1],[-.2,-1.18],[.85,-.8],[1.1,.15],[.55,1],[-.5,1.08],[-1.12,.3]],rt=nt.length,wt=[[-1,1.05],[.35,1],[1,.58]],tt=(gt,ft)=>[nt[gt%rt][0]*S*wt[ft][1]*(1+.08*Math.sin(gt*5+ft*3+W)),wt[ft][0]*q*(1+.1*Math.sin(gt*3+W)),nt[gt%rt][1]*H*wt[ft][1]];for(let gt=0;gt<rt;gt++)for(let ft=0;ft<2;ft++){const bt=[tt(gt,ft),tt(gt+1,ft),tt(gt+1,ft+1),tt(gt,ft+1)],ut=j.norm(j.cross(j.sub(bt[1],bt[0]),j.sub(bt[3],bt[0]))),Mt=j.dot(ut,[bt[0][0]+bt[1][0],.2,bt[0][2]+bt[1][2]])<0?j.mul(ut,-1):ut;n(c,ft?.25:-.25,()=>c.quad(...bt.map(Dt=>c.vert(Dt,Mt,j.norm(Dt),I))))}const yt=nt.map((gt,ft)=>c.vert(tt(ft,2),[0,1,0],j.norm(tt(ft,2)),I));for(let gt=1;gt<rt-1;gt++)c.tri(yt[0],yt[gt],yt[gt+1])});c.on(25),n(c,.1,()=>{y(0,.38,0,.92,.56,.74,l.RO,[.1,.4,-.1],1),y(.9,.2,.36,.5,.36,.44,l.RO,[-.14,1.1,.16],2),c.low||y(-.78,.16,-.3,.42,.3,.38,l.SD,[.2,-.7,-.1],3)})}),B("tuft","slash",c=>{c.on(26);for(const[y,v,k,b]of[[0,0,.78,.1],[.18,.06,.58,.28],[-.17,.02,.62,-.26],[.05,-.1,.52,0],[-.08,.12,.48,-.14]])c.tube([y,0,v],[y+b,k,v+b*.3],.085,.01,l.G1,{seg:3})}),_s(B),Ys({mk:B,person:G,hat:J,form:f,cord:p,drape:A,blade:E,cut:g,tint:n,steps:M,thin:r,mid:o,rich:h,under:xt,hair:$,curtain:Lt,kettle:Et,nasal:Xt,cap:Ht,galea:Zt,hood:U,beard:st,sword:Q,pole:ht,discAt:mt,disc:At,tower:Bt,cape:ie,bow:he,quiver:te,horse:be,caparison:z,robe:at,loin:lt,rider:Tt,scales:pe,flag:Z,lerp3:w,TAU:6.28318,crew:L,leaves:vt,EleF:Ft})}{const x={P:"#6d6046",PD:"#3b3226",PL:"#94866a",ST:"#75787b",SD:"#4b4d52",SK:"#5d4433",HA:"#1c1716",LE:"#453022",WO:"#59432f",CL:"#8d8370",GO:"#7d6139",IN:"#0a090c",HO:"#4a2f1e",MA:"#15110f",EL:"#57534d",ED:"#38342f",WH:"#9c9382",G1:"#6a6741",G2:"#474a2e",RO:"#6a645b",SW:"#7f6d4a",TR:"#3a2b1d",BO:"#271d17",AC:"#9c9382",H2:"#776749",GL:"#7b7d80",FI:"#ff8a2c",CA:"#7c6d56",BR:"#74542f",PO:"#54392a",ML:"#56595e",LI:"#776b56",LT:"#62472f",CK:"#292523",PS:"#5e6165"},t=Object.keys(l);for(const e of[0,1])for(const s of t)Gs[e][l[s]]=x[s]}const qe={you:{c:{P:"#1f4a4c",PD:"#122e30",PL:"#b9ac8c",CL:"#998d72",GO:"#8b8062",LI:"#8d836c"},hat:"cone",soft:"hood",sign:"ring",sh:"round",t:"CL",hem:"P",body:"SD",std:"tails",coat:.5},friend:{c:{P:"#b5792c",PD:"#6a431a",PL:"#dcb06a",CL:"#8f7a58",GO:"#7a5a2e",LI:"#7d6a4a"},hat:"dome",soft:"fur",sign:"bars",sh:"round",t:"P",hem:"PD",body:"LE",std:"square",coat:.5},kushan:{c:{P:"#6e1f1b",PD:"#3b1110",PL:"#9a4f31",CL:"#6f5640",GO:"#a07038",LI:"#6b5442",PS:"#6e5a3e",GL:"#8d6a3c"},hat:"crest",soft:"peak",sign:"lozenge",sh:"oval",t:"P",hem:"GO",body:"GL",std:"long",coat:.22},kangju:{c:{P:"#33404f",PD:"#1c242e",PL:"#8794a2",CL:"#4d565e",GO:"#5b6066",LE:"#2e2a29",TR:"#221d1b"},hat:"cap",soft:"fur",sign:"dots",sh:"round",t:"P",hem:"PD",body:"SD",std:"sock",coat:.4},khwarezm:{c:{P:"#4b572f",PD:"#2a311b",PL:"#828a5e",CL:"#807a60",GO:"#74693c"},hat:"dome",soft:"wrap",sign:"wave",sh:"oval",t:"CL",hem:"P",body:"LE",std:"tails",coat:.35},fergana:{c:{P:"#83987f",PD:"#5e3420",PL:"#b0713f",CL:"#7a6a55",GO:"#9a5f36",LI:"#86765c"},hat:"kettle",soft:"brim",sign:"peak",sh:"round",t:"P",hem:"GO",body:"LE",std:"square",coat:0},town:{c:{P:"#6f6147",PD:"#3a3124",PL:"#8f8062",CL:"#877b65",GO:"#6d5b3b"},hat:"kettle",soft:"wrap",sign:"",sh:"round",t:"CL",hem:"P",body:"LE",std:"square",coat:0},raiders:{c:{P:"#4f463e",PD:"#29241f",PL:"#75695b",CL:"#625a4f",GO:"#514a40"},hat:"dome",soft:"hood",sign:"",sh:"round",t:"P",hem:"PD",body:"LE",std:"rag",coat:0},steppe:{c:{P:"#4a3137",PD:"#291b20",PL:"#8a6a62",CL:"#7a6d5c",GO:"#876a3d"},hat:"cone",soft:"peak",sign:"dots",sh:"round",t:"P",hem:"PL",body:"LE",std:"sock",coat:.4},rome:{c:{P:"#6e271f",PD:"#3d1511",PL:"#a5674f",CL:"#94866c",GO:"#94713a"},hat:"galea",soft:"cap0",sign:"bars",sh:"tower",t:"P",hem:"PD",body:"ST",std:"square",coat:0},parthia:{c:{P:"#45304f",PD:"#26192c",PL:"#806a88",CL:"#7f7464",GO:"#9a7a42"},hat:"crest",soft:"peak",sign:"dots",sh:"round",t:"P",hem:"GO",body:"SD",std:"sock",coat:.3},han:{c:{P:"#2c2b30",PD:"#141317",PL:"#6d3a30",CL:"#6a645d",GO:"#74563a",LE:"#33241c"},hat:"plate",soft:"cap0",sign:"peak",sh:"tower",t:"P",hem:"PL",body:"LE",std:"long",coat:.3},wild:{c:{EL:"#33261c",ED:"#1f1712",P:"#3b2f25",PD:"#221a14",PL:"#5b4a39",CL:"#8c8069",GO:"#4d4234"},hat:"dome",soft:"hood",sign:"",sh:"round",t:"P",hem:"PD",body:"LE",std:"rag",coat:0}};qe.dayuan=qe.fergana,qe.shule=qe.steppe,qe.free=qe.town;const qs=x=>new Float32Array([0,1,2,3].flatMap(t=>{const e=qe[x[t]]||qe.town,s=Gs[0].slice();for(const a in e.c)s[l[a]]=e.c[a];return s.flatMap(Ye)}));Object.assign(Pt,{colossus:{name:"The giant",short:"Giant",hidden:1,cost:700,men:1,form:[1,1,1],hp:1500,arm:"medium",dmg:60,kind:"crush",every:2.3,reach:3,speed:1.75,block:[.25,.35],cour:999,mass:18,r:1.35,foot:1,act:"over",area:2.7,front:.55,size:2.45,blow:1.9,line:"",place:"",good:[],bad:[]},shag:{name:"The beast",short:"Beast",hidden:1,cost:800,men:1,form:[1,1,1],hp:2700,arm:"beast",dmg:46,kind:"crush",every:1.5,reach:2.2,speed:3,block:[0,0],cour:150,mass:22,r:2.7,beast:1,act:"stomp",area:3.5,size:1.42,blow:1.35,line:"",place:"",good:[],bad:[]},general:{name:"General",short:"General",hidden:1,cost:260,men:4,form:[1,1,1],slots:[[0,.6],[-2.2,-.8],[2.2,-.8],[0,-2.6]],hp:420,arm:"heavy",dmg:34,kind:"cut",every:1.05,reach:1.7,speed:5.4,block:[.3,.4],cour:260,mass:2.8,r:1,horse:1,act:"slash",charge:60,mate:"rider",aura:14,line:"",place:"",good:[],bad:[]}}),Object.assign(Pt.elephant,{hp:1150,dmg:30,cost:170});for(const x in Pt)Pt[x].speed&&(Pt[x].speed*=.9);Object.entries({levy:"Town levies",spear:"Spearmen",shield:"Shield-bearers",sword:"Swordsmen",axe:"Axemen",pike:"Long spears",archer:"Archers",crossbow:"Crossbowmen",sling:"Slingers",javelin:"Javelin men",scout:"Light riders",harcher:"Horse archers",rider:"Riding guards",lancer:"Covered riders",elephant:"War elephants",guard:"Guards",banner:"Standard-bearers",catapult:"Stone throwers",general:"The general"}).forEach(([x,t])=>{Pt[x].name=t});for(const x of["colossus","shag","general"])Pt[x].id=x,Pt[x].size=Pt[x].size||1;Object.assign(Pt.rider,{short:"Riders",cost:170,men:6,form:[3,2.5,3],cour:78,line:"",place:"",good:["archer","sling","levy"],bad:["spear","pike","elephant"]}),delete Pt.rider.hidden,Object.assign(Pt.guard,{short:"Guards",cost:150,men:9,form:[3,1.75,1.6],cour:96,line:"",place:"",good:["spear","sword","levy"],bad:["crossbow","lancer"]}),delete Pt.guard.hidden;function Ys(x){const{mk:t,person:e,hat:s,form:a,cord:h,drape:o,blade:r,cut:n,tint:i,thin:d,mid:f,rich:p,under:A,hair:E,curtain:g,kettle:w,nasal:M,cap:_,galea:C,hood:T,sword:G,pole:L,discAt:Y,tower:Z,cape:D,bow:J,quiver:xt,horse:$,robe:Lt,rider:Et,scales:Xt,TAU:Ht,leaves:se}=x,Zt=(z,O,B,at)=>a(z,s([[B+.1,at-.01],[B+.09,at+.04],[B+.02,at+.065],[B-.05,at+.05],[B-.08,at+.005]]),O,{seg:13,lo:[0,2,4],fold:(lt,Tt)=>.04*Math.sin(Tt*11+lt*30),sh:(lt,Tt)=>Math.sin(Tt*60)*.3}),U={cone:(z,O,B)=>M(z,O,void 0,l.PS,0,l.CL),dome:(z,O,B)=>z.head(()=>{a(z,s([[2.47,.012],[2.455,.08],[2.4,.155],[2.31,.206],[2.22,.226],[2.17,.228]]),l.PS,{seg:12,lo:[0,2,3,5]}),B.soft==="fur"?Zt(z,l.TR,2.2,.215):a(z,s([[2.225,.228],[2.215,.24],[2.155,.242],[2.15,.228]]),l.SD,{seg:12,hard:1,lo:[1,2]}),h(z,[[0,2.24,.23],[0,2.38,.165],[0,2.485,-.008],[0,2.38,-.18],[0,2.24,-.24]],.018,l.SD,{seg:4,fl:.7,open:1,keep:1,side:[1,0,0]}),g(z,B.t==="CL"?l.P:l.LE)}),crest:(z,O,B)=>{M(z,O,l.PL,l.GL,1,l.ML)},cap:(z,O)=>_(z,0),kettle:(z,O)=>w(z,O,l.ST,l.PS,l.P),galea:(z,O)=>C(z,O),plate:(z,O)=>z.head(()=>{a(z,s([[2.46,.1],[2.45,.165],[2.36,.205],[2.25,.226],[2.16,.23]]),l.PS,{seg:10,hard:1,lo:[0,1,3,4],sh:(B,at)=>(Math.floor(at*10)&1)*.3-.15}),z.tube([0,2.45,-.01],[0,2.56,-.01],.035,.02,l.GO,{seg:6}),g(z,l.LE,{hem:l.PL})}),hood:(z,O,B)=>T(z,O,B.t==="CL"?l.P:l.PD,l.IN,{hem:l.PD}),fur:(z,O)=>z.head(()=>{a(z,s([[2.5,.012],[2.485,.07],[2.42,.14],[2.33,.19],[2.25,.212]]),l.PD,{seg:10,lo:[0,2,4]}),Zt(z,l.TR,2.22,.21),g(z,l.PD,{open:[1.1,1.05,1,.9,.85,.8]})}),peak:(z,O)=>z.head(()=>{a(z,s([[2.92,.012,.012,0,-.2],[2.84,.045,.045,0,-.16],[2.68,.09,.09,0,-.08],[2.5,.145,.15,0,-.03],[2.34,.197,.205],[2.22,.222],[2.16,.226]]),l.PL,{seg:11,lo:[0,2,4,6],fold:(B,at)=>B>2.4?.03*Math.sin(at*3+B*20):0}),a(z,s([[2.25,.226],[2.24,.238],[2.17,.24],[2.16,.226]]),l.P,{seg:12,hard:1,lo:[1,2]}),g(z,l.PL,{open:[1.15,1.05,.95,.85,.8,.8]})}),wrap:(z,O)=>z.head(()=>{a(z,s([[2.43,.03],[2.42,.1],[2.36,.17]]),l.PD,{seg:10,lo:[0,2]}),a(z,s([[2.38,.15],[2.37,.205],[2.32,.236],[2.25,.246],[2.18,.234],[2.15,.206]]),l.CL,{seg:13,lo:[0,2,3,5],fold:(B,at)=>.035*Math.sin(at*2+B*62),deep:10}),g(z,l.CL,{open:[1.15,1.05,.95,.85,.8,.8]})}),brim:(z,O)=>{A(z,l.HA),z.head(()=>{a(z,s([[2.5,.02],[2.485,.1],[2.4,.165],[2.29,.206],[2.25,.29],[2.205,.37],[2.195,.372],[2.21,.29],[2.23,.19]]),B=>B>6?l.TR:l.SW,{seg:13,lo:[0,1,3,5,8],sh:B=>B>6?-.6:0}),a(z,s([[2.33,.19],[2.27,.222]]),l.PD,{seg:12})})},cap0:(z,O)=>{A(z,l.HA),z.head(()=>a(z,s([[2.44,.02],[2.43,.1],[2.36,.175],[2.27,.214],[2.19,.226],[2.17,.22]]),l.LE,{seg:11,lo:[0,2,3,5]}))}},st=(z,O,B,at=1)=>f(z,()=>{const lt=l.PL,Tt=Ft=>.098*(.6+B*.8)-Math.abs(Ft)*.03;if(O==="bars")for(const Ft of[-1,1])z.box(Ft*B*.5,0,Tt(.3),B*.17,B*1.12*at,.03,lt,{rot:[0,0,.42]});else if(O==="lozenge")for(const Ft of[-1,1])z.box(0,Ft*B*.62*at,Tt(.2),B*.3,B*.3,.03,lt,{rot:[0,0,.785]});else if(O==="dots")for(let Ft=0;Ft<3;Ft++){const Nt=Ft*2.094;z.ball(Math.sin(Nt)*B*.62,Math.cos(Nt)*B*.62*at,Tt(.2),B*.15,B*.15,.03,lt,{seg:7,ring:3})}else if(O==="wave")for(const Ft of[-1,1])h(z,[[-.62,.1],[-.3,-.08],[0,.1],[.3,-.08],[.62,.1]].map(Nt=>[Nt[0]*B,(Ft*.56+Nt[1])*B*at,Tt(.3)]),B*.07,lt,{seg:4});else if(O==="peak")for(const Ft of[.32,.74])h(z,[[-.52,Ft-.36],[0,Ft],[.52,Ft-.36]].map(Nt=>[Nt[0]*B,Nt[1]*B*at,Tt(.25)]),B*.075,lt,{seg:4,hard:1});else O==="ring"&&z.tube([0,0,Tt(.1)-.02],[0,0,Tt(.1)+.012],B*.66,B*.64,lt,{seg:14,open:1})}),Q=(z,O,B,at=0)=>{if(B.sh==="tower")return Z(z,O,.18,.1,1.66,.64,1.08,{em:l.PL});const lt=at?.56:.44,Tt=B.sh==="oval"?1.42:1;return z.on(O[2],[.4,1.1,0]),z.put([.43,at?.84:.92,.42],[0,.12,0],()=>{Y(z,lt,{em:B.sign==="ring"?l.PL:l.PD,rim:l.SD,oval:Tt}),B.sign!=="ring"&&st(z,B.sign,lt,Tt)})},ht=(z,O,B,at,lt,Tt=0)=>{z.on(Tt).tube([B,.1,at],[B,lt,at],.05,.04,l.WO,{seg:6}).tube([B,lt,at],[B,lt+.34,at],.045,.004,l.ST,{seg:6});for(const v of[.45,.72])z.tube([B,lt*v,at],[B,lt*v+.07,at],.06,.06,l.GO,{seg:6,open:1});const Ft=z.on(19,[B,lt-.1,at]),Nt=lt-.15,ne=(v,k)=>0;if(O.std==="sock"){z.tube([B,lt-.05,at],[B+.35,lt-.05,at],.03,.03,l.GO,{seg:5});const v=6;for(let k=0;k<v;k++){const b=.24-k*.032,S=.46;z.tube([B+.3+k*S,Nt-.12-k*.05,at],[B+.3+(k+1)*S,Nt-.12-(k+1)*.05,at],b,b-.032,k&1?l.PL:l.P,{seg:8,open:1,cap:l.IN})}return}if(O.std==="tails"){for(const[v,k,b]of[[0,2.7,l.P],[.34,2.2,l.PL],[.68,2.6,l.P]])o(z,[0,.2,.4,.6,.8,1],[0,.5,1],(S,q)=>[B+S*k,Nt-v-q*.3*(1-S*.85)-S*.22,at],b,{th:.02});return}if(O.std==="rag"){o(z,[0,.2,.4,.6,.8,1],[0,.4,.8,1],(v,k)=>[B+v*1.35,Nt-k*(.95+.22*Math.sin(v*17))*(1-v*.35)-v*.12,at],l.PD,{th:.02});return}const re=O.std==="long",pe=re?1:1.7,ve=re?2.5:1.25;z.tube([B,lt-.06,at],[B+pe+.12,lt-.06,at],.032,.03,l.GO,{seg:5}),o(z,[0,.07,.3,.5,.7,.93,1],[0,.06,.3,.5,.7,.92,1],(v,k)=>[B+.06+v*pe,Nt-k*ve*(re?1-Math.abs(v-.5)*-.1:1),at],(v,k)=>v<.07||v>.93||k>.92?l.GO:l.P,{th:.022});const vt=B+.06+pe/2,c=Nt-ve*(re?.3:.5),y=(v,k,b,S,q)=>{for(const H of[-1,1])z.box(vt+v,c+k,at+.02*H,b,S,.014,l.PL,{rot:[0,0,q]})};if(O.sign==="bars")y(-.24,0,.15,.8,.42),y(.2,0,.15,.8,.42);else if(O.sign==="peak")for(const v of[.12,-.2])y(-.17,v,.46,.1,.7),y(.17,v,.46,.1,-.7);else O.sign==="lozenge"&&(y(0,0,.42,.42,.785),y(0,-.85,.28,.28,.785))},mt=z=>l[z],At=(z,O,B,at={})=>{const lt=B===0?void 0:B===1?O.body==="ST"?l.SD:O.body==="GL"?l.LE:l[O.body]:l[O.body==="LE"?"SD":O.body];return e(z,Object.assign({t:mt(O.t),hem:mt(O.hem),sl:B>1?l.SD:mt(O.t==="CL"?"CL":"P"),leg:B>1&&!at.ride?l.SD:l.CK,boot:B?l.LE:l.BO,plate:lt,trim:l.GO,pads:B>1?l[O.body==="GL"?"GL":"ST"]:void 0,belt:l.LE,buckle:l.GO,wrap:l.LE,mask:(O.t==="CL",l.PD)},at))},Gt=(z,O,B)=>{O.coat&&Lt(z,mt(O.t),mt(O.hem),O.coat,B||.95)},Bt=(z,O,B,at,lt=.5)=>z.put([O,B,at],[0,.75,0],()=>{z.tube([0,-.07,0],[0,.14,0],.05,.028,l.SD,{seg:6}),r(z,.09,lt,.14,{leaf:.42,taper:.3,tip:.5,th:.022})}),ie=(z,O=3.4)=>{z.on(15,[-.62,.86,.3]),h(z,[[-.62,-.45,.3],[-.62,.4,.3],[-.62,1.8,.3],[-.62,O,.3]],[.04,.046,.042,.03],l.WO,{seg:6,open:1}),Bt(z,-.62,O,.3,.56)},he={levy:["thrust",(z,O)=>{const B=At(z,O,0,{arms:"pole",t:l.CL,sl:l.CL,leg:l.TR,nostrap:1});U[O.soft](z,B,O),L(z,3,-.58,.34,-.2,2.3,{len:.3,w:.11})}],spear:["thrust",(z,O)=>{const B=At(z,O,1,{arms:"pole"});U[O.hat](z,B,O),Gt(z,O),Q(z,B,O),L(z,3,-.58,.34,-.4,2.95,{len:.56,w:.15})}],pike:["thrust",(z,O)=>{const B=At(z,O,1,{arms:"pole"});U[O.hat](z,B,O),L(z,3,-.58,.34,-.9,4.6,{len:.5,w:.13})}],sword:["slash",(z,O)=>{const B=At(z,O,1,{sheath:1});U[O.hat](z,B,O),Q(z,B,O),D(z,B,l.P,.62,.62),G(z,B,1.2,.14)}],shield:["slash",(z,O)=>{const B=At(z,O,2,{sheath:1,sdy:.2});U[O.hat](z,B,O),Q(z,B,O,1),G(z,B,.85,.15)}],axe:["over",(z,O)=>{const B=At(z,O,1,{arms:"two"});U[O.soft](z,B,O),z.body(()=>a(z,[[1.93,.17,.165],[1.88,.25,.215],[1.8,.37,.27],[1.7,.43,.295],[1.6,.42,.285],[1.58,.35,.24]],l.TR,{seg:13,lo:[0,2,3,5],fold:(at,lt)=>.06*Math.cos(lt*7+at*20),sh:(at,lt)=>Math.sin(lt*70+at*3)*.3})),z.on(3,[-.4,1.1,0]).put([-.44,.78,.42],[.42,0,.1],()=>{h(z,[[0,-.66,-.02],[0,.5,0],[0,1.55,0]],[.044,.034,.036],l.WO,{seg:6}),z.box(0,1.37,.01,.09,.24,.12,l.SD),n(z,[[1.48,.05],[1.52,.22],[1.66,.42,1],[1.5,.52,1],[1.3,.54,1],[1.08,.44,1],[1.2,.2],[1.27,.05]],.028,l.ST,{c:[1.36,.3],k:.7})})}],archer:["bow",(z,O)=>{const B=At(z,O,0,{arms:"aim"});U[O.soft](z,B,O),Gt(z,O,.9),xt(z,B),J(z,B,l.WO,1.05)}],crossbow:["xbow",(z,O)=>{const B=At(z,O,1,{arms:"aim"});U[O.hat](z,B,O),z.on(3,[-.4,1.1,0]);const at=-.26;a(z,[[1.1,.034,.075,at,.115],[.86,.036,.07,at,.105],[.3,.04,.056,at,.1],[-.1,.034,.05,at,.1]],l.WO,{seg:7,cap:1}),h(z,[[at-.56,.24,.12],[at-.3,.05,.12],[at,-.015,.12],[at+.3,.05,.12],[at+.56,.24,.12]],[.014,.028,.034,.028,.014],l.SD,{seg:5,keep:1,side:[0,1,0]})}],sling:["over",(z,O)=>{const B=At(z,O,0,{t:l.CL,sl:l.CL,leg:l.TR,arms:"throw",strap:l.LT});U[O.soft==="fur"?"fur":"hood"](z,B,O),z.on(3,[-.4,1.1,0]);for(const[at,lt]of[[-.03,.03],[.03,-.03]])h(z,[[-.7,1.48,-.06],[-.75+at,1.78,-.2+lt],[-.74+at,2.06,-.44+lt]],.012,l.SW,{seg:4});a(z,[[2.02,.02,.03,-.74,-.47],[2.05,.08,.11,-.74,-.47],[2.1,.1,.13,-.74,-.47]],l.LE,{seg:7,two:1,in:l.TR}),z.ball(-.74,2.11,-.47,.065,.06,.07,l.RO,{seg:6,ring:4})}],javelin:["slash",(z,O)=>{const B=At(z,O,0,{arms:"throw"});U[O.soft](z,B,O),Q(z,B,O),z.on(3,[-.4,1.1,0]).put([-.7,1.5,-.1],[1.475,0,0],()=>{z.tube([0,-1.1,0],[0,1.1,0],.026,.024,l.WO,{seg:5}),r(z,1.1,.42,.11,{leaf:.35,taper:.3,tip:.5,th:.02})})}],guard:["slash",(z,O)=>{const B=At(z,O,2,{sheath:l.PD,goldTrim:1});U[O.hat](z,B,O),O.body==="GL"&&Xt(z,l.GL,l.GO),Gt(z,O),D(z,B,l.PD,.98,.8,1),Q(z,B,O,1),G(z,B,1.35,.16,1)}],banner:["flag",(z,O)=>{const B=At(z,O,2,{arms:"pole",goldTrim:1});U[O.hat](z,B,O),Gt(z,O),D(z,B,l.P,.98,.74),ht(z,O,-.58,.34,5.3)}],scout:["slash",(z,O)=>{$(z,{saddle:l.PD}),Et(z,{t:mt(O.t),sl:mt(O.t),leg:l.TR,boot:l.LE,hem:mt(O.hem)},B=>{U[O.soft](z,B,O),D(z,B,l.PD,.8,.74),G(z,B,1.2,.14,0,{sabre:1})})}],harcher:["bow",(z,O)=>{$(z,{saddle:l.LE}),Et(z,{arms:"aim",t:mt(O.t),sl:mt(O.t),leg:l.TR,boot:l.LE,belt:l.LE,hem:l.GO},B=>{U[O.soft](z,B,O),xt(z,B),J(z,B,l.LE,.85)})}],rider:["slash",(z,O)=>{$(z,{saddle:l.PD}),Et(z,{t:mt(O.t),sl:l.SD,leg:l.CK,plate:l.SD,trim:l.GO,pads:l.ST},B=>{U[O.hat](z,B,O),D(z,B,l.P,.85,.8),G(z,B,1.3,.15,1,{sabre:1}),z.on(B[2],[.4,1.1,0]),z.put([.5,.85,.32],[0,.12,0],()=>{Y(z,.38,{em:O.sign==="ring"?l.PL:l.PD,rim:l.SD}),O.sign!=="ring"&&st(z,O.sign,.38)})})}],general:["slash",(z,O)=>{$(z,{saddle:l.P}),te(z,l.PD,l.GO,1),Et(z,{t:mt(O.t),sl:l.SD,leg:l.SD,plate:l[O.body==="LE"?"SD":O.body],trim:l.GO,pads:l.ST,goldTrim:1},B=>{M(z,B,l.PL,l.PS,1),D(z,B,l.P,1.15,1.1,1),G(z,B,1.4,.16,1,{sabre:1})})}],lancer:["lance",(z,O)=>{$(z,{saddle:l.PD}),te(z,l[O.body==="GL"?"GL":"SD"],l.GO),Et(z,{nohead:1,plate:l.SD,trim:l.GO,sl:l.ST,gl:l.SD,wrap:l.SD,leg:l.ST,pads:l.ST,arms:"pole"},B=>{z.head(()=>{z.ball(0,2.115,0,.176,.216,.198,l.IN,{seg:9,ring:6})}),M(z,B,O.hat==="crest"?l.PL:void 0,l.PS,1),ie(z,3.7)})}]},te=(z,O,B,at)=>{z.on(7),a(z,[[1.84,.14,.68,0,-.05],[1.8,.31,.98,0,-.04],[1.64,.46,1.12,0,-.03],[1.38,.53,1.19,0,-.02],[1.08,.56,1.24],[.86,.575,1.27],[.8,.58,1.275],[.79,.54,1.23]],lt=>lt>6?l.IN:lt>5?B:O,{seg:14,min:10,lo:[0,1,2,4,6,7],fold:at?(lt,Tt)=>lt<1.5?(1.5-lt)*.09*Math.cos(Tt*7+lt):0:null,sh:at?null:(lt,Tt)=>Math.floor(Tt*26)+Math.floor(lt*2)&1?.32:-.28,warp:(lt,Tt,Ft)=>{const Nt=Math.pow(Math.pow(Math.abs(Math.sin(Tt)),3.4)+Math.pow(Math.abs(Math.cos(Tt)),3.4),-.29411764705882354);return[lt[0]*Nt,lt[1],(lt[2]+.02)*(.94+.06*Nt)-.02]}}),z.on(12,[0,1.5,.72]),at||h(z,[[0,1.4,.56],[0,1.64,.86],[0,1.95,1.09],[0,2.22,1.19],[0,2.36,1.2]],[.27,.235,.185,.158,.13],(lt,Tt)=>lt>3.4?B:O,{seg:9,fl:1.62,side:[1,0,0],open:1,sh:(lt,Tt)=>Math.floor(Tt*12)+Math.floor(lt*3)&1?.3:-.25}),h(z,[[0,2.5,1.2],[0,2.43,1.4],[0,2.3,1.6],[0,2.18,1.78]],[.07,.1,.075,.05],at?B:l.ST,{seg:7,fl:.55,side:[1,0,0]})};for(const z in qe)for(const O in he)t(z+"_"+O,he[O][0],B=>he[O][1](B,qe[z]));typeof Is=="function"&&Is({...x,HAT:U,armour:te}),t("shag","stomp",z=>{const O=l.EL,B=l.ED,at=me(5),lt=0;z.low=0;const Tt=(vt,c,y,v,k)=>h(z,[vt,[vt[0]+(c[0]-vt[0])*.55+(at()-.5)*.06,vt[1]-y*.42,vt[2]+(c[2]-vt[2])*.5],[c[0],vt[1]-y,c[2]-at()*.12]],[v*.8,v,.008],k,{seg:4,fl:.5,sub:1,side:[0,0,1]}),Ft=()=>at()<.52?O:at()<.6?B:l.TR,Nt=vt=>vt<-1?1.22+(vt+1)*.5:1.32+.3*Math.exp(-Math.pow((vt-.85)/.75,2)),ne=vt=>2.32+(vt+2)*.2,re=vt=>1.36*Math.pow(Math.max(0,1-Math.pow(Math.abs((vt+.02)/2.25),2.6)),.5),pe=vt=>Nt(vt)*Math.min(1,re(vt)*1.15);z.on(7),a(z,[-2.2,-2.05,-1.75,-1.3,-.8,-.3,.2,.65,1.05,1.45,1.8,2.05,2.15].map(vt=>[vt,Math.max(.05,re(vt)),Math.max(.06,pe(vt)),0,ne(vt)]),(vt,c)=>c>.1&&c<.9?O:B,{ax:"z",seg:18,fold:(vt,c)=>.022*Math.sin(c*13+vt*6)+.015*Math.sin(c*23-vt*9),sh:(vt,c)=>c>.34&&c<.66?-.5:0});for(let vt=0;vt<74;vt++){const c=-1.95+3.8*vt/74,y=(at()-.5)*.9,v=ne(c)+pe(c)*Math.cos(y)-.06,k=re(c)*Math.sin(y);h(z,[[k,v-.05,c+.1],[k*1.05+(at()-.5)*.1,v+.09+at()*.07,c-.12],[k*1.25+(at()-.5)*.2,v-.02-at()*.12,c-.42-at()*.2]],[.09,.075,.006],Ft(),{seg:4,fl:.6,sub:1})}for(const vt of[-1,1])for(let c=0;c<5;c++)for(let y=0;y<21;y++){const v=-1.95+3.75*(y+at())/21,k=1.02+c*.32+(at()-.5)*.16,b=vt*re(v)*Math.sin(k),S=ne(v)+pe(v)*Math.cos(k),q=(.55+c*.16)*(.7+at()*.65);Tt([b,S+.08,v],[b*1.05+vt*(.05-c*.012),0,v-.1-at()*.15],q,.055+at()*.04,Ft())}[[8,.78,1.1,1],[9,-.78,1.1,1],[10,.74,-1.2,0],[11,-.74,-1.2,0]].forEach(([vt,c,y,v])=>{z.on(vt,[c,2.1,y]),a(z,[[2.7,.42,.52,c,y],[2,.53,.6,c,y],[1.4,.46,.52,c,y],[.9,.4,.45,c,y],[.45,.42,.48,c,y],[.12,.47,.54,c,y+.03],[0,.45,.52,c,y+.03]],k=>k>4.5?B:O,{seg:11,fold:(k,b)=>.05*Math.sin(b*9+k*3)});for(let k=0;k<3;k++)for(let b=0;b<15;b++){const S=(b+at())/15*Ht,q=Math.sin(S),H=Math.cos(S),I=1.95-k*.52;Tt([c+q*.47,I,y+H*.54],[c+q*.56,0,y+H*.63],.5+at()*.45,.05+at()*.035,Ft())}for(const k of[-.62,-.2,.2,.62])z.ball(c+Math.sin(k)*.42,.09,y+.03+Math.cos(k)*.48,.09,.09,.05,l.CL,{seg:6,ring:3})}),z.on(13,[0,2.4,-1.95]),h(z,[[0,2.5,-1.95],[0,2.1,-2.2],[0,1.4,-2.25]],[.16,.15,.02],B,{seg:6}),z.on(12,[0,3,1.4]),a(z,[[1.75,.55,.62,0,2.95],[2.1,.78,.92,0,3.05],[2.6,.92,1.08,0,3.08],[3.1,.92,1.04,0,2.96],[3.6,.76,.84,0,2.76],[4.05,.52,.58,0,2.6],[4.3,.2,.24,0,2.55]],O,{seg:12,fold:(vt,c)=>.03*Math.sin(c*9+vt*6),sh:vt=>vt<1.5?-.4:0});for(let vt=0;vt<4;vt++)for(let c=0;c<21;c++){const y=(c+at())/21*Ht,v=Math.sin(y),k=Math.cos(y),b=[.42,.72,.88,.92][vt],S=4.25-vt*.4;k>.55&&vt>1||Tt([v*b*.92,S,2.66+vt*.08+k*b],[v*b*1.12,0,2.62+vt*.08+k*b*1.08],.45+at()*.42+vt*.06,.055+at()*.04,Ft())}for(const vt of[-1,1])h(z,[[.42*vt,2.35,3.55],[.78*vt,1.75,4.15],[1.18*vt,1.35,4.95],[1.22*vt,1.55,5.75],[.82*vt,2.15,6.2],[.36*vt,2.62,6.15]],[.19,.185,.165,.13,.085,.012],l.CL,{seg:8,keep:1,sh:c=>c<1?-.5:c*.08});for(const vt of[1,-1])z.on(vt>0?23:24,[.86*vt,3.4,2.3]),z.ball(.98*vt,3.2,2.15,.2,.34,.12,O,{seg:8,ring:5,rot:[0,.5*vt,.2*vt]});z.on(22,[0,3,3.4]),h(z,[[0,2.95,3.55],[0,2.4,3.95],[0,1.7,4.1],[0,1.05,4.05],[0,.62,4.2],[0,.55,4.45]],[.44,.38,.3,.23,.18,.13],O,{seg:9,keep:1,sub:4,sh:vt=>Math.sin(vt*22)*.3}),f(z,()=>{for(const vt of[-1,1])for(let c=0;c<4;c++)h(z,[[.24*vt,2.7-c*.3,3.85+c*.06],[.4*vt,2.45-c*.3,3.85+c*.06],[.36*vt,2.1-c*.3,3.8+c*.06]],[.1,.1,.01],B,{seg:4,fl:.5})})}),t("colossus","over",z=>{z.low=0,z.hi=1;const O=e(z,{t:l.LE,sl:l.P,plate:l.LE,trim:l.SD,leg:l.CK,boot:l.BO,belt:l.LE,arms:"two",wrap:l.SD,hem:l.PD,mask:l.PD});z.head(()=>{a(z,s([[2.45,.02],[2.44,.1],[2.38,.175],[2.28,.222],[2.18,.238],[2.12,.24]]),l.SD,{seg:12,lo:[0,2,3,5]}),a(z,s([[2.2,.238],[2.19,.262],[2.12,.266],[2.11,.24]]),l.ST,{seg:12,hard:1,lo:[1,2]}),z.box(0,2.04,.25,.06,.2,.03,l.ST,{tx:1.6}),g(z,l.ML)}),z.body(()=>{a(z,[[1.98,.18,.175],[1.93,.3,.25],[1.82,.46,.34],[1.68,.54,.38],[1.52,.52,.36],[1.44,.47,.33],[1.42,.36,.25]],l.TR,{seg:15,lo:[0,2,3,5,6],fold:(B,at)=>.07*Math.cos(at*8+B*17),sh:(B,at)=>Math.sin(at*70+B*3)*.35});for(let B=0;B<34;B++){const at=B/34*Ht,lt=Math.sin(at),Tt=Math.cos(at);h(z,[[lt*.46,1.62,Tt*.33],[lt*.52,1.45,Tt*.38],[lt*.49,1.12+B*7%5*.06,Tt*.36]],[.05,.056,.006],B&1?l.TR:l.BO,{seg:4,fl:.5})}for(const B of[1.14,1.04])a(z,[[B+.05,.285,.225],[B,.305,.245],[B-.05,.29,.23]],l.LE,{seg:12});z.ball(0,1.12,.25,.1,.1,.04,l.SD,{seg:8,ring:4}),f(z,()=>{for(let B=0;B<9;B++){const at=B/8;z.ball(-.34+at*.68,1.6-Math.sin(at*3.14)*.22,.36+Math.sin(at*3.14)*.05,.045,.035,.03,l.SD,{seg:6,ring:3})}})}),Lt(z,l.PD,l.TR,.5,.95),D(z,O,l.BO,1.05,1.1),z.on(3,[-.4,1.1,0]).put([-.5,.78,.42],[.5,0,.46],()=>{h(z,[[0,-.6,0],[0,.1,.01],[.01,.8,-.01],[0,1.4,.01],[0,1.95,0]],[.045,.055,.095,.145,.16],l.WO,{seg:8,keep:1,sh:(B,at)=>Math.sin(at*30)*.3});for(const B of[1.2,1.55,1.85]){z.tube([0,B,0],[0,B+.08,0],.168,.168,l.SD,{seg:8});for(let at=0;at<6;at++){const lt=at/6*Ht+B;z.tube([Math.sin(lt)*.15,B+.04,Math.cos(lt)*.15],[Math.sin(lt)*.27,B+.05,Math.cos(lt)*.27],.035,.004,l.ST,{seg:4})}}});for(let B=0;B<z.v.length;B+=14)if(Math.round(z.v[B+10])===5)for(let lt=0;lt<3;lt++)z.v[B+lt]=z.v[B+11+lt]+(z.v[B+lt]-z.v[B+11+lt])*.84;else z.v[B]*=1.22,z.v[B+2]*=1.22,z.v[B+11]*=1.22});const be=l.CA;t("tree","slash",z=>{z.on(25),h(z,[[0,-.1,0],[.05,1.2,.03],[0,3.2,0]],[.24,.17,.1],l.TR,{seg:6,keep:1}),z.on(26,[0,1.2,0]),se(z,0,2.4,0,.62,1.1,.6,l.G2,1,-.4),se(z,.12,3.9,.05,.74,1.4,.7,l.G2,2.2,-.1),se(z,-.06,5.4,-.03,.58,1.4,.55,l.G1,3.7,.05),se(z,.03,6.8,0,.33,1,.32,l.G1,5.1,.2)}),t("pine","slash",z=>{z.on(25),h(z,[[0,-.1,0],[.16,.6,.05],[-.1,1.3,.1],[.2,2,0]],[.32,.24,.2,.12],l.TR,{seg:6,keep:1}),z.on(26,[0,1,0]),se(z,.5,1.7,.1,1,.5,.85,l.G2,1,-.3),se(z,-.55,2.1,-.1,.85,.46,.8,l.G2,2,-.1),se(z,.35,2.65,.05,.75,.5,.7,l.G2,3,.1)}),t("bare","slash",z=>{z.on(25);const O=(B,at,lt,Tt)=>{if(h(z,[B,[(B[0]+at[0])/2+.12,(B[1]+at[1])/2,(B[2]+at[2])/2-.08],at],[lt,lt*.75,lt*.35],l.TR,{seg:5,keep:1}),Tt)for(let Ft=0;Ft<3;Ft++){const Nt=Ft*2.1+B[1]*3;O(x.lerp3(B,at,.55+Ft*.2),[at[0]+Math.sin(Nt)*.9*Tt*.5,at[1]+.5+Ft*.22,at[2]+Math.cos(Nt)*.9*Tt*.5],lt*.45,Tt-1)}};O([0,-.1,0],[.15,2.2,0],.24,2)}),t("hut","slash",z=>{z.on(25).box(0,1.25,0,4.4,2.5,3.4,be,{tx:.95,tz:.94}).box(0,2.62,0,4.4,.28,3.4,l.LI).box(0,2.7,0,3.9,.16,2.9,l.TR);for(let O=0;O<6;O++)z.tube([-1.8+O*.72,2.25,1.55],[-1.8+O*.72,2.25,2],.07,.07,l.TR,{seg:5});z.box(-.7,.8,1.62,.9,1.6,.12,l.IN).box(1.1,1.5,1.6,.5,.45,.12,l.IN).box(3,.55,.5,1.8,1.1,2,be,{tx:.9,tz:.9})}),t("ruin","slash",z=>{z.on(25).box(-1.8,1,0,1.4,2,.8,be,{tx:.7}).box(-.3,.6,.05,1.8,1.2,.8,be,{tx:.8}).box(1.6,1.3,0,.9,2.6,.85,be,{tx:.65,rot:[0,.1,.04]}).box(.8,.16,.9,.8,.35,.6,be,{rot:[.2,.6,.1]})}),t("tent","slash",z=>{z.on(25),a(z,[[2.62,.3],[2.58,.55],[2.1,1.45],[1.62,2.02],[1.5,2.12],[.8,2.18],[0,2.22]],(O,B)=>O<1?l.TR:O<3.4?l.LI:l.CA,{seg:14,min:9,lo:[0,1,3,6],sh:(O,B)=>Math.sin(B*45)*.22}),z.box(0,.72,2.14,.86,1.42,.14,l.TR),f(z,()=>{for(const O of[1.45,.75])a(z,[[O+.05,2.17],[O,2.22],[O-.05,2.18]],l.PD,{seg:14})})});for(const z of[0,1,2,3])t("pole"+z,"slash",O=>ht(O,qe[Us[z]]||qe.town,0,0,6.2,25));t("cart","slash",z=>{z.on(25).box(0,.85,0,1.5,.12,2.6,l.WO).box(.72,1.1,0,.08,.4,2.6,l.TR).box(-.72,1.1,0,.08,.4,2.6,l.TR);for(const O of[-1,1])z.tube([.8*O,.62,0],[.95*O,.62,0],.62,.62,l.TR,{seg:12});z.tube([.5,.8,1.3],[.5,.3,3],.06,.05,l.WO,{seg:5}).tube([-.5,.8,1.3],[-.5,.3,3],.06,.05,l.WO,{seg:5});for(const[O,B]of[[-.3,-.6],[.3,.1],[-.2,.7]])z.ball(O,1.15,B,.42,.34,.46,l.LI,{seg:7,ring:5})}),t("crag","slash",z=>{z.on(25);const O=me(11),B=(at,lt,Tt,Ft,Nt,ne,re,pe)=>z.put([at,0,lt],[pe,re,pe*.6],()=>{const ve=[];let vt=Nt,c=.34+O()*.1;for(let y=0;y<ne;y++){const v=Nt/ne*(.7+O()*.6),k=c+.1+O()*.16;if(ve.push([vt,c*Tt,c*Ft,(O()-.5)*.3,(O()-.5)*.3],[vt-v*.16,k*Tt,k*Ft,(O()-.5)*.3,(O()-.5)*.3],[vt-v*.9,(k-.05)*Tt,(k-.05)*Ft,0,0]),c=k-.07,vt-=v,vt<0)break}ve.push([-.6,(c+.2)*Tt,(c+.2)*Ft]),a(z,ve,(y,v)=>(Math.floor(y/3)+Math.floor(v*5))%3?l.RO:l.ED,{seg:11,min:8,hard:1,fold:(y,v)=>.16*Math.sin(v*3+y*1.7+at)+.1*Math.sin(v*5-y*3.1)+.05*Math.sin(v*9+y*6),deep:2,sh:(y,v)=>Math.sin(y*7+v*23)*.3-(y%3>1?.25:0)})});if(B(0,0,3,2.3,4.4,5,.2,.07),B(2.3,.8,2,1.7,2.5,4,1.1,-.05),B(-2.1,-.4,2.2,1.8,3.2,4,-.6,.05),!z.low)for(let at=0;at<7;at++){const lt=O()*6.28;z.ball(Math.sin(lt)*(3+O()),.12,Math.cos(lt)*(2.6+O()),.3+O()*.3,.2+O()*.18,.3+O()*.2,l.RO,{seg:5,ring:3})}})}let Us=["you","friend","kushan","town"];Object.assign(l,{RL:40,RK:41,BK:42,BG:43,WF:44,WC:45,BL:46,TQ:47,RS:48,BS:49,BZ:50,WS:51,GS:52,PU:53,SA:54,SB:55,GG:56,RP:57,GF:58,EA:59});const Qs=["#7d1914","#360c0a","#17161b","#2d2c33","#c4bfb2","#b3ad9f","#1f3a5c","#3c8088","#8d2118","#2a2a30","#8d6838","#b4b8bd","#b58a3a","#43284f","#b06a24","#5c3214","#c9993f","#a8231a","#6b665f","#6a5236"],Zs=new Float32Array(Qs.flatMap(Ye));{const x=(t,e,s)=>{const a=Pt[e];Pt[t]=Object.assign({},a,{name:t,short:t,hidden:1,id:t,size:a.size||1,line:"",place:"",elite:1,base:e},s(a)),delete Pt[t].hidden};x("redrider","lancer",t=>({hp:330,dmg:31,charge:165,cour:125,block:[.3,.5],speed:t.speed*1.04})),x("legion","shield",t=>({hp:185,dmg:17,block:[.58,.94],cour:128,mass:2.4})),x("goldbow","archer",t=>({hp:92,arm:"medium",dmg:11,range:38,shot:43,acc:.62,cour:82,ammo:20})),x("blackcoat","sword",t=>({hp:118,dmg:25,every:.92,speed:t.speed*1.32,cour:98,block:[.36,.22]})),x("whitecoat","spear",t=>({hp:142,arm:"medium",dmg:21,cour:112,speed:t.speed*1.12,block:[.26,.36],brace:190})),x("hammer","axe",t=>({hp:205,arm:"heavy",dmg:47,every:1.45,speed:t.speed*.78,cour:116,mass:2.6,r:.66,size:1.06})),x("greyfur","axe",t=>({hp:138,arm:"light",dmg:39,speed:t.speed*1.16,cour:120})),x("windrider","scout",t=>({hp:178,dmg:31,every:.9,speed:t.speed*1.16,cour:96,charge:44,block:[.28,.42]})),x("ironelephant","elephant",t=>({hp:2100,dmg:44,cour:190,block:[.15,.4],speed:t.speed*.94})),x("dawnguard","guard",t=>({men:9,form:[3,1.75,1.6],hp:190,arm:"heavy",dmg:30,every:1.15,reach:2.2,block:[.42,.55],cour:140,act:"over",cost:200}))}for(const x of["you","friend"]){const t=qe[x];qe[x+"2"]=Object.assign({},t,{hat:"crest",soft:"cap",body:"ST",coat:.34,t:"CL"}),qe[x+"3"]=Object.assign({},t,{hat:"crest",soft:"crest",body:"GL",t:"P",hem:"GO",coat:.27})}function Is(x){const{mk:t,person:e,hat:s,form:a,cord:h,drape:o,blade:r,cut:n,steps:i,mid:d,rich:f,curtain:p,nasal:A,galea:E,hood:g,sword:w,pole:M,tower:_,cape:C,bow:T,quiver:G,horse:L,robe:Y,rider:Z,scales:D,HAT:J,armour:xt,EleF:$,TAU:Lt}=x,Et=U=>U.head(()=>{U.ball(0,2.115,0,.176,.216,.198,l.IN,{seg:9,ring:6})}),Xt=(U,st,Q=1,ht=2.55)=>U.head(()=>{U.tube([0,ht-.02,-.01],[0,ht+.1,-.015],.026,.032,l.GG,{seg:6});for(const[mt,At]of[[0,1],[.05,.8],[-.05,.8]])h(U,[[mt*.3,ht+.08,-.015],[mt,ht+.3*Q,-.05],[mt*1.6,ht+.34*Q,-.24],[mt*2,ht+.05*Q,-.46],[mt*2.2,ht-.34*Q,-.52]],[.03*At,.062*At,.078*At,.06*At,.006],st,{seg:6,sub:3,sh:(Gt,Bt)=>Math.sin(Bt*25)*.4})}),Ht=(U,st,Q,ht,mt,At=1.5,Gt=.34,Bt=1)=>{for(let ie=0;ie<Bt;ie++)o(U,[0,.16,.34,.52,.7,.86,1],[0,.5,1],(he,te)=>[st+.03,Q-te*Gt*(1-he*.8)-he*.16-ie*.3,ht-he*At*(1-ie*.14)].map((be,z)=>z===0?be+Math.sin(he*8+ie*2)*.1*he:be),mt,{th:.018})},se=U=>U,Zt={redrider:["lance",U=>{L(U,{saddle:l.RK,c:l.MA}),xt(U,l.RS,l.GG),Z(U,{nohead:1,plate:l.RS,trim:l.GG,sl:l.RK,gl:l.BS,wrap:l.BS,leg:l.RS,pads:l.RS,arms:"pole",t:l.RK,hem:l.GG},st=>{Et(U),A(U,st,void 0,l.RS,1,l.BS),Xt(U,l.RP,1.25),C(U,st,l.RL,.92,.92,1),U.on(15,[-.62,.86,.3]),h(U,[[-.62,-.45,.3],[-.62,.4,.3],[-.62,1.8,.3],[-.62,3.75,.3]],[.042,.048,.044,.032],l.BK,{seg:6,open:1}),U.put([-.62,3.75,.3],[0,.75,0],()=>{U.tube([0,-.07,0],[0,.14,0],.055,.03,l.GG,{seg:6}),r(U,.09,.66,.17,{leaf:.42,taper:.3,tip:.5,th:.022})}),Ht(U,-.62,3.6,.3,l.RP,1.25,.34,2)})}],legion:["slash",U=>{const st=e(U,{t:l.RL,hem:l.RK,sl:l.RL,leg:l.CK,boot:l.LE,plate:l.WS,trim:l.BZ,pads:l.WS,belt:l.LE,buckle:l.BZ,wrap:l.LE,mask:l.RK,sheath:1,sdy:.2});E(U,st),U.head(()=>{for(let Q=0;Q<9;Q++){const ht=(Q/8-.5)*2.5;h(U,[[Math.sin(ht)*.16,2.36+Math.cos(ht)*.08,-.02],[Math.sin(ht)*.4,2.4+Math.cos(ht)*.3,-.04]],[.045,.03],l.RP,{seg:5})}}),d(U,()=>U.body(()=>{for(let Q=0;Q<4;Q++)a(U,[[1.62-Q*.1,.345-Q*.012,.262],[1.545-Q*.1,.357-Q*.012,.274],[1.54-Q*.1,.33,.25]],l.WS,{seg:14,hard:1})})),Y(U,l.RL,l.RK,.62,.92),_(U,st,.2,.1,1.7,.66,1.12,{em:l.BZ,trim:l.BZ}),w(U,st,.82,.17)}],goldbow:["bow",U=>{const st=e(U,{t:l.BL,hem:l.GG,sl:l.BL,leg:l.BL,boot:l.LE,plate:l.GS,trim:l.GG,pads:l.GS,belt:l.LE,buckle:l.GG,wrap:l.LE,mask:l.BL,arms:"aim",goldTrim:1});J.cap(U,st),p(U,l.BL,{hem:l.GG}),Xt(U,l.WF,.8,2.52),D(U,l.GS,l.GO),Y(U,l.BL,l.GG,.24,.98),C(U,st,l.BL,1.06,.74,1),G(U,st),T(U,st,l.BZ,1.42)}],blackcoat:["slash",U=>{const st=e(U,{t:l.BK,hem:l.BG,sl:l.BK,leg:l.BK,boot:l.BO,belt:l.RL,buckle:l.BS,wrap:l.BG,mask:l.BK,nostrap:1,gl:l.BG});g(U,st,l.BK,l.IN,{hem:l.BG}),Y(U,l.BK,l.BG,.2,1.06),C(U,st,l.BK,1.12,.82),w(U,st,1.18,.12,0,{sabre:1}),U.on(st[2],[.4,1.1,0]).put([.6,.8,.34],[.62,0,-.16],()=>{a(U,[[-.2,.03,.034],[-.1,.036,.042],[.1,.03,.036]],l.LE,{seg:6}),U.box(0,.15,0,.1,.05,.05,l.BS),r(U,.17,.82,.1,{one:1,bend:.2,tip:.24,taper:.08,th:.015})}),Ht(U,.12,1.1,-.24,l.RL,.8,.12,2)}],whitecoat:["thrust",U=>{const st=e(U,{t:l.WC,hem:l.WF,sl:l.WC,leg:l.WC,boot:l.WF,plate:l.WS,trim:l.WS,belt:l.LE,buckle:l.WS,wrap:l.LE,mask:l.WC,arms:"pole",gl:l.LE});g(U,st,l.WC,l.IN,{hem:l.WF}),U.head(()=>a(U,s([[2.3,.235],[2.26,.285],[2.12,.3],[1.98,.3],[1.9,.27],[1.88,.23]]),l.WF,{seg:14,open:i([1,1.02,1,.9,.78,.7]),two:1,fold:(Q,ht)=>.035*Math.sin(ht*11+Q*30),sh:(Q,ht)=>Math.sin(ht*60)*.3})),Y(U,l.WC,l.WF,.22,1.08),U.body(()=>{a(U,[[1.93,.19,.18],[1.88,.29,.24],[1.8,.4,.29],[1.7,.43,.3],[1.62,.4,.28],[1.6,.33,.24]],l.WF,{seg:13,lo:[0,2,3,5],fold:(Q,ht)=>.06*Math.cos(ht*7+Q*20),sh:(Q,ht)=>Math.sin(ht*70+Q*3)*.3})}),C(U,st,l.WC,1.02,.8),M(U,3,-.58,.34,-.4,3.05,{len:.9,w:.2,wood:l.BG,metal:l.WS})}],hammer:["over",U=>{const st=e(U,{t:l.BG,hem:l.BK,sl:l.SD,leg:l.BS,boot:l.BO,plate:l.BS,trim:l.BZ,pads:l.BS,belt:l.LE,buckle:l.BZ,wrap:l.BS,gl:l.BS,mask:l.BK,arms:"two"});Et(U),U.head(()=>{a(U,s([[2.47,.012],[2.465,.13],[2.43,.2],[2.34,.232],[2.2,.245],[2.04,.245],[1.93,.235],[1.925,.2]]),l.BS,{seg:10,hard:1,lo:[0,1,3,4,6,7],open:i([0,0,0,0,0,0,0,0]),sh:(Q,ht)=>(Math.floor(ht*10)&1)*.3-.15}),U.box(0,2.14,.245,.32,.045,.03,l.IN);for(let Q=0;Q<10;Q++){const ht=(Q+.5)/10*Lt;U.ball(Math.sin(ht)*.235,2.34,Math.cos(ht)*.235,.022,.022,.022,l.BZ,{seg:5,ring:3})}U.tube([0,2.46,0],[0,2.62,0],.05,.012,l.BZ,{seg:7})}),Y(U,l.BG,l.BZ,.6,1),U.on(3,[-.4,1.1,0]).put([-.44,.78,.42],[.42,0,.1],()=>{h(U,[[0,-.66,-.02],[0,.5,0],[0,1.5,0]],[.05,.044,.046],l.WO,{seg:6}),U.box(0,1.48,0,.3,.34,.62,l.BS,{tx:.9});for(const Q of[-1,1])U.box(0,1.48,Q*.33,.34,.38,.06,l.BZ);U.tube([0,1.62,0],[0,1.86,0],.05,.006,l.BS,{seg:6})});for(let Q=0;Q<U.v.length;Q+=14)Math.round(U.v[Q+10])!==5&&(U.v[Q]*=1.14,U.v[Q+2]*=1.14,U.v[Q+11]*=1.14)}],greyfur:["over",U=>{const st=e(U,{t:l.EA,hem:l.GF,sl:l.EA,leg:l.BG,boot:l.GF,plate:l.LE,trim:l.BZ,belt:l.LE,buckle:l.BZ,wrap:l.LE,mask:l.BG,arms:"two"});g(U,st,l.GF,l.IN,{hem:l.GF}),U.body(()=>{a(U,[[1.98,.18,.175],[1.93,.3,.25],[1.82,.46,.34],[1.68,.55,.38],[1.52,.53,.36],[1.44,.47,.33],[1.42,.36,.25]],l.GF,{seg:15,lo:[0,2,3,5,6],fold:(Q,ht)=>.07*Math.cos(ht*8+Q*17),sh:(Q,ht)=>Math.sin(ht*70+Q*3)*.35});for(let Q=0;Q<26;Q++){const ht=Q/26*Lt,mt=Math.sin(ht),At=Math.cos(ht);h(U,[[mt*.47,1.6,At*.33],[mt*.53,1.45,At*.38],[mt*.55,1.26-Q%3*.05,At*.4]],[.05,.045,.005],l.GF,{seg:4,sub:1})}}),C(U,st,l.GF,.95,.95),Y(U,l.EA,l.GF,.55,.95),U.on(3,[-.4,1.1,0]).put([-.44,.78,.42],[.42,0,.1],()=>{h(U,[[0,-.7,-.02],[0,.5,0],[0,1.62,0]],[.046,.036,.038],l.WO,{seg:6});for(const Q of[-1,1])n(U,[[1.4,.05*Q],[1.46,.24*Q],[1.72,.5*Q,1],[1.5,.62*Q,1],[1.2,.62*Q,1],[.96,.48*Q,1],[1.16,.2*Q],[1.24,.05*Q]],.03,l.ST,{c:[1.34,.34*Q],k:.7})})}],windrider:["slash",U=>{L(U,{saddle:l.BL,c:l.WF,sock:l.WF}),Z(U,{t:l.TQ,sl:l.WC,leg:l.BL,boot:l.LE,plate:l.WS,trim:l.GG,belt:l.SA,buckle:l.GG,hem:l.GG,wrap:l.BL},st=>{Et(U),A(U,st,void 0,l.WS,1,l.TQ),Xt(U,l.TQ,1.4),C(U,st,l.TQ,1.35,.7,1),w(U,st,1.4,.13,1,{sabre:1});for(const Q of[-1,1])U.raw(()=>{U.on(st[4],[0,1.8,-.18]),o(U,[0,.12,.28,.46,.64,.82,1],[0,.5,1],(ht,mt)=>[Q*(.24+ht*.5)+Math.sin(ht*7+Q)*.1*ht,1.86+Math.sin(ht*5)*.22*ht+(mt-.5)*.14*(1-ht*.4),-.2-ht*2.1],l.SA,{th:.016})})})}],dawnguard:["over",U=>{const st=e(U,{t:l.WC,hem:l.GG,sl:l.SD,leg:l.GS,boot:l.LE,plate:l.GS,trim:l.GG,pads:l.GS,belt:l.LE,buckle:l.GG,wrap:l.LE,mask:l.PU,arms:"two",goldTrim:1});Et(U),A(U,st,void 0,l.GS,1,l.GS),Xt(U,l.PU,1.2),D(U,l.GS,l.GO),Y(U,l.WC,l.GG,.26,.98),C(U,st,l.PU,1.08,.96,1),U.on(3,[-.4,1.1,0]).put([-.44,.78,.42],[.42,0,.1],()=>{h(U,[[0,-.95,-.02],[0,.5,0],[0,1.75,0]],[.042,.036,.036],l.BG,{seg:6}),U.tube([0,1.62,0],[0,1.8,0],.06,.05,l.GG,{seg:7}),n(U,[[1.55,.03],[1.6,.2],[1.9,.34,1],[2.32,.3,1],[2.72,.02,1],[2.3,.05],[1.8,.03]],.026,l.WS,{c:[2.05,.14],k:.7}),n(U,[[1.62,-.03],[1.72,-.2,1],[1.84,-.03]],.024,l.WS,{c:[1.72,-.08],k:.7})})}],ironelephant:["stomp",U=>{$(U);for(let st=0;st<U.v.length;st+=14){const Q=Math.round(U.v[st+9]);Q===l.P?U.v[st+9]=l.BS:Q===l.PD&&(U.v[st+9]=l.RK)}U.on(7),a(U,[[-1.66,1.12,1.16,0,2.45],[-1.3,1.27,1.27,0,2.44],[-.9,1.36,1.33,0,2.44],[-.5,1.41,1.33,0,2.42],[-.1,1.43,1.31,0,2.4],[.3,1.41,1.29,0,2.43],[.7,1.35,1.27,0,2.48],[1.05,1.22,1.2,0,2.56],[1.3,1.08,1.12,0,2.62]],(st,Q)=>Math.floor(st)+Math.floor(Q*16)&1?l.BS:l.SD,{ax:"z",seg:16,hard:1,sh:(st,Q)=>(Math.floor(Q*32)&1)*.3-.15});for(const st of[-1,1])for(let Q=0;Q<7;Q++)U.ball(1.4*st*(1-Math.abs(Q-3)*.03),1.95,-1.3+Q*.4,.07,.07,.07,l.BZ,{seg:6,ring:3});for(const[st,Q,ht]of[[8,.74,1.05],[9,-.74,1.05],[10,.78,-1.25],[11,-.78,-1.25]]){U.on(st,[Q,2.1,ht]);for(const[mt,At]of[[1.78,.6],[1.34,.53],[.92,.49]])a(U,[[mt+.22,At-.05,At-.01,Q,ht+.03],[mt+.16,At+.02,At+.06,Q,ht+.03],[mt-.16,At+.03,At+.07,Q,ht+.03],[mt-.18,At-.04,At,Q,ht+.03]],(Gt,Bt)=>Gt<1||Gt>2?l.BZ:l.BS,{seg:12,hard:1})}U.on(22,[0,2.9,2.8]);for(const[st,Q,ht]of[[2.35,3.14,.37],[2,3.22,.335],[1.66,3.24,.3],[1.34,3.27,.27]])a(U,[[st+.13,ht-.04,ht-.04,0,Q],[st+.1,ht+.02,ht+.02,0,Q],[st-.1,ht+.03,ht+.03,0,Q],[st-.12,ht-.03,ht-.03,0,Q]],l.BS,{seg:10,hard:1});U.on(12,[0,3,1.4]),a(U,[[2.4,.5,.3,0,2.95],[2.9,.62,.34,0,2.92],[3.4,.58,.34,0,2.78],[3.62,.3,.2,0,2.7]],l.BS,{seg:10,hard:1}),U.tube([0,3,3.2],[0,3,3.62],.16,.01,l.BZ,{seg:8})}]};for(const U in Zt)t(U,Zt[U][0],Zt[U][1])}const Ws={plain:{g:["#5f5a41","#494531","#7a7352","#69593f"],sky:["#39434f","#9a8d78","#c9a67a","#4b4d53"],sun:[1.1,.88,.62],shade:[.44,.5,.62],L:[-.74,.5,-.34],dust:[.5,.43,.33],mist:[.56,.52,.46],mote:[.9,.75,.5],ridge:1},steppe:{g:["#6f6246","#584d37","#8a7a57","#77644a"],sky:["#46505a","#a8967a","#d0ad7e","#5a5650"],sun:[1.12,.92,.68],shade:[.46,.5,.6],L:[.76,.46,-.36],dust:[.58,.49,.36],mist:[.6,.53,.43],mote:[.95,.78,.5],ridge:.8},dunes:{g:["#94764b","#735a3a","#b59565","#8b6d47"],sky:["#4d4f52","#b8996c","#dcae70","#66594a"],sun:[1.22,.92,.58],shade:[.46,.46,.52],L:[-.76,.4,-.5],dust:[.66,.53,.36],mist:[.66,.55,.4],mote:[1,.8,.5],ridge:.35,dry:1},dusk:{g:["#5d5138","#40382a","#7d6b49","#6b5640"],sky:["#262b3a","#93603f","#c97b45","#372f38"],sun:[1.3,.78,.44],shade:[.5,.56,.78],L:[-.74,.3,-.6],dust:[.46,.35,.27],mist:[.5,.36,.28],mote:[1,.66,.36],ridge:1,glow:.5},dawn:{g:["#5d5c45","#434536","#7b775a","#6d5f4a"],sky:["#3c4656","#a08c85","#cba78c","#4b4c58"],sun:[1.02,.8,.64],shade:[.42,.48,.62],L:[.72,.34,-.6],dust:[.52,.47,.42],mist:[.6,.57,.56],mote:[.9,.76,.6],ridge:1},dust:{g:["#746449","#5a4d3a","#8a7758","#75644a"],sky:["#6b604f","#a8916c","#c4a878","#655847"],sun:[1.06,.84,.58],shade:[.44,.48,.54],L:[-.55,.58,-.6],dust:[.56,.44,.3],mist:[.6,.47,.31],mote:[.8,.6,.36],ridge:.25,near:.52,storm:1,glow:.8},rain:{g:["#4b4c3b","#363a30","#626249","#574b3b"],sky:["#2b3239","#636b70","#7f878a","#33393f"],sun:[.56,.62,.68],shade:[.5,.56,.64],L:[-.4,.72,-.56],wet:1,dust:[.36,.34,.31],mist:[.42,.46,.49],mote:[.6,.66,.7],ridge:.8,near:.8,glow:.9},snow:{g:["#8f98a3","#717c8a","#aeb4ba","#6a655e"],sky:["#333e4e","#9b8c80","#d8b08a","#444d59"],sun:[1.3,.9,.58],shade:[.36,.47,.72],L:[-.8,.34,-.4],snow:1,glow:.9,dust:[.7,.74,.78],mist:[.66,.71,.76],mote:[.8,.85,.9],ridge:1.25,near:.85},night:{g:["#3a3d3b","#292d2f","#4d504b","#413d37"],sky:["#070b15","#1c2532","#39465a","#0c1119"],sun:[.78,.92,1.16],shade:[.86,.98,1.24],L:[.62,.56,-.3],dust:[.2,.21,.24],mist:[.2,.24,.3],mote:[.9,.6,.3],ridge:1,night:1,glow:1.1}},js=matchMedia("(prefers-reduced-motion: reduce)").matches;let Ue=js;const ys=x=>x*x*(3-2*x),Xs=x=>x<.82?.8*ys(x/.82):x<.93?.8:.8+.2*(x-.93)/.07,Hs=(x,t,e)=>x.map((s,a)=>s+(t[a]-s)*e),Vs=(x,t)=>Math.round((ot(x,-5.1,5.1)+5.12)*400)*4096+Math.round((ot(t,-5.1,5.1)+5.12)*400);class Ps{constructor(t,e){this.cv=t,this.ov=e,this.cx=e.getContext("2d"),this.lite=!1,this.t=0,this.cam=null,this.goal=null,this.parts=[],this.rings=[],this.texts=[],this.stuck=[],this.gh=[],this.sk=[],this.white=this.near=0,this.arr=new Float32Array(12*1400),this.flat=new Float32Array(12*480),this.shake=0,this.dpr=1,this.slow=0,this.q=1,this.boot()}boot(){const t=this.ln||"plain",e=this.land||{};this.R=new gs(this.cv),this.R.want||(this.R.want=()=>!1),Ms(this.R),this.R.pal=qs(this.looks||["you","friend","kushan","town"]),this.fb=null,this.key=null,this.look(t,e)}size(t,e){this.w=t,this.h=e,this.dpr=Math.min(window.devicePixelRatio||1,2)*this.q;const s=Math.round(t*this.dpr),a=Math.round(e*this.dpr);(this.cv.width!==s||this.cv.height!==a)&&(this.cv.width=s,this.cv.height=a);const h=Math.min(window.devicePixelRatio||1,2);this.od=h,this.ov.width=Math.round(t*h),this.ov.height=Math.round(e*h)}look(t,e){const s=Ws[t]||Ws.plain,a=t+JSON.stringify(e);if(this.key===a)return;this.key=a,this.lk=s,this.ln=t,this.land=e,this.dustC=s.dust;const h=Ye(s.sky[1]).map((o,r)=>o*.82+s.mist[r]*.1);this.R.env={t:0,L:j.norm(s.L),shade:s.shade,sun:s.sun,fog:h,fogD:105,near:s.near||1,g:s.g.flatMap(Ye),sky:s.sky.map(Ye),wet:s.wet||0,snow:s.snow||0,leaf:0,night:s.night||0,glow:s.glow||.4,ridge:(s.ridge||0)*(e.high||1),warm:s.night||s.snow||s.wet?.5:1,pic:["",""]},this.R.land(e),this.deco(e,s),this.blobs=this.dec.filter(o=>o.id==="crag"||o.id==="hut"||o.id==="tent"||o.id==="rock"&&o.s>1.2).slice(0,90),this.stuck.length=0,this.slabs=[]}deco(t,e){const s=me((t.seed|0)+77),a=this.dec=[],h=!!e.snow,o=(t.high||1)>1.3,r=t.green||0,n=(f,p,A,E,g,w)=>a.push({id:f,x:p,z:A,y:_t(t,p,A),s:E,team:g||0,yaw:w===void 0?s()*6.28:w,sd:s()}),i=(f,p)=>!Oe(t.river,f,p)&&!(t.pass&&Math.abs(f)<t.pass+2);for(const f of[-1,1]){for(let p=0;p<26;p++){const A=-78+p*6+s()*5,E=f*(34+s()*s()*46);if(!i(E,A))continue;const g=s();if(g<.4)n("rock",E,A,.5+s()*(o?2.6:1.3));else if(g<.62)n("bush",E,A,.5+s()*.7);else if(g<.7)n(e.dry||h?"bare":"pine",E,A,.8+s()*.5);else if(r&&g<.95)for(let w=0;w<3;w++)n(h?"bare":"tree",E+f*w*1.6,A+s()*2,.75+s()*.4)}if(r)for(let p=0;p<9;p++)n(h?"bare":"tree",f*(43+s()*2),-62+p*3.1+(f>0?30:0),.85+s()*.35);if(o)for(let p=0;p<7;p++)n("crag",f*(46+s()*16),-70+p*22+s()*9,1.4+s()*2.2)}const d=this.camps||[0,2];for(const f of[-1,1]){const p=d[f>0?0:1];if(!t.wall||f>0)for(const[A,E,g]of[[-19,60,1.1],[-9.5,63,.95],[2,61.5,1.25],[13,64,.9],[22,59.5,1.05]])n("tent",A+s()*3,f*E,g,p,f>0?3.14+(s()-.5):s()-.5);else for(let A=0;A<14;A++)n(A%5===4?"tree":"hut",-34+A%7*11+s()*3,f*(56+(A/7|0)*9+s()*3),.85+s()*.4,p,(s()-.5)*.3);for(const[A,E,g]of[[-15,52,.95],[0,53,1.15],[15,52,.95]])n("pole"+p,A,f*E,g,p,.35+(s()-.5)*.4);n("cart",-26+s()*4,f*55,1,p),n("cart",28+s()*4,f*57,1,p)}if(t.ruin)for(let f=0;f<4;f++)n("ruin",(s()<.5?-1:1)*(31+s()*9),-34+f*22+s()*6,.9+s()*.5);for(const f of t.wood||[]){const p=Math.round(f.r*2.2);for(let A=0;A<p;A++){const E=s()*6.28,g=Math.sqrt(s())*f.r*.95;n(h?"bare":e.dry?"bush":s()<.55?"pine":"tree",f.x+Math.cos(E)*g,f.z+Math.sin(E)*g,.62+s()*.3)}for(let A=0;A<p;A++){const E=s()*6.28,g=(.4+s()*.6)*f.r;n("bush",f.x+Math.cos(E)*g,f.z+Math.sin(E)*g,.45+s()*.45)}}for(let f=0;f<(e.dry?40:130);f++){const p=(s()-.5)*66,A=(s()-.5)*96;Oe(t.river,p,A)||n("tuft",p,A,.45+s()*.7)}for(let f=0;f<26;f++){const p=(s()-.5)*62,A=(s()-.5)*88;Oe(t.river,p,A)||n("rock",p,A,.16+s()*s()*.5)}if(t.pass)for(const f of[-1,1])for(let p=-52;p<53;p+=5+s()*2.2)n("crag",f*(t.pass+4.2+s()*1.6),p,1.15+s()*.8),n("crag",f*(t.pass+11+s()*4),p+2,2.1+s()*1.5),s()<.8&&n("rock",f*(t.pass+.8+s()*.8),p+1,.6+s()*.7);for(const f of t.river||[])for(let p=0;p<60;p++){const A=(s()-.5)*124,E=s()<.5?-1:1;Oe((t.ford||[]).map(g=>({x:g.x,z:g.z,r:g.r+1,rz:12})),A,f.z)||n(s()<.3?"rock":"tuft",A,f.z+E*(f.rz+.6+s()*1.2),s()<.3?.3+s()*.5:1.1+s()*.9)}this.fieldDeco(t,n)}fit(t,e,s,a,h){const o=this.w,r=this.h,n=h[3],i=o-h[1],d=h[0],f=r-h[2],p=(n+i)/o-1,A=1-(d+f)/r,E=(i-n)/o,g=(f-d)/r,w=o/r;let M=[0,0,0],_=90;const C=[-Math.sin(e)*Math.cos(s),-Math.sin(s),-Math.cos(e)*Math.cos(s)],T=1/Math.tan(a/2),G=j.mul(C,-1),L=j.norm(j.cross([0,1,0],G)),Y=j.cross(G,L);for(let Z=0;Z<40;Z++){let D=9,J=-9,xt=9,$=-9;const Lt=j.sub(M,j.mul(C,_));for(const U of t){const st=j.sub(U,Lt),Q=Math.max(.1,j.dot(st,C)),ht=j.dot(st,L)/Q*T/w,mt=j.dot(st,Y)/Q*T;D=Math.min(D,ht),J=Math.max(J,ht),xt=Math.min(xt,mt),$=Math.max($,mt)}const Et=(D+J)/2,Xt=(xt+$)/2,Ht=[L[0],0,L[2]],se=j.norm([C[0],0,C[2]]);M=j.add(M,j.add(j.mul(Ht,Et*_*w/T*.9),j.mul(se,Xt*_/T/Math.sin(s)*.8)));const Zt=Math.max((J-D)/2/E,($-xt)/2/g);_*=1+(Zt-1)*.7}return{T:M,yaw:e,pitch:s,d:_,fov:a,ox:p,oy:A}}best(t,e,s,a,h,o){let r=null;for(let n=0;n<=8;n++){const i=this.fit(t,e,s+(a-s)*n/8,h,o);if(!r||i.d<r.d*1.012)r=i.d<(r?r.d:1e9)?i:Object.assign(i,{d:i.d});else break}return r}to(t,e){t.d>0&&((!this.cam||e===0)&&(this.cam=Object.assign({},t,{T:t.T.slice()})),this.goal=t,this.cs=e||3)}view(t){const e=this.cam,s=this.goal,a=e.v||(e.v={x:0,y:0,z:0,pitch:0,d:0,fov:0,ox:0,oy:0,yaw:0});if(this.cs>8||this.cs===0){const E=1-Math.exp(-this.cs*t);for(let g=0;g<3;g++)e.T[g]+=(s.T[g]-e.T[g])*E;for(const g of["pitch","d","fov","ox","oy"])e[g]+=(s[g]-e[g])*E;e.yaw+=ee(s.yaw-e.yaw)*E;for(const g in a)a[g]=0}else{const E=this.cs*1.7,g=Math.max(1,Math.ceil(t/.017)),w=t/g,M=(_,C)=>(a[_]+=(C*E*E-2*E*a[_])*w,a[_]*w);for(let _=0;_<g;_++){e.T[0]+=M("x",s.T[0]-e.T[0]),e.T[1]+=M("y",s.T[1]-e.T[1]),e.T[2]+=M("z",s.T[2]-e.T[2]);for(const C of["pitch","d","fov","ox","oy"])e[C]+=M(C,s[C]-e[C]);e.yaw+=M("yaw",ee(s.yaw-e.yaw))}}let h=0,o=0;if(this.shake>0&&!js){this.shake=Math.max(0,this.shake-t*2.2);const E=this.shake*this.shake*.9;h=Math.sin(this.t*71)*E,o=Math.cos(this.t*83)*E}const r=[-Math.sin(e.yaw)*Math.cos(e.pitch),-Math.sin(e.pitch),-Math.cos(e.yaw)*Math.cos(e.pitch)],n=[e.T[0]+h,e.T[1]+o,e.T[2]],i=j.sub(n,j.mul(r,e.d));i[1]<1.2&&(i[1]=1.2),this.R.env.fogD=Math.max(110,e.d*1.35)*(this.R.env.near||1);const d=ke.look(i,n),f=e.roll||0,p=f?ke.mul(new Float32Array([Math.cos(f),Math.sin(f),0,0,-Math.sin(f),Math.cos(f),0,0,0,0,1,0,0,0,0,1]),d):d,A=ke.mul(ke.persp(e.fov,this.w/this.h,Math.max(1,e.d*.05),700,e.ox,e.oy),p);this.C={vp:A,eye:i,right:[p[0],p[4],p[8]],up:[p[1],p[5],p[9]],f:r,ink:(this.w<600?1.15:1.35)/this.h*2*Math.tan(e.fov/2)}}px(t,e,s){if(!this.C)return[-999,-999,-1];const a=this.C.vp,h=a[3]*t+a[7]*e+a[11]*s+a[15];return[(a[0]*t+a[4]*e+a[8]*s+a[12])/h*.5*this.w+this.w/2,this.h/2-(a[1]*t+a[5]*e+a[9]*s+a[13])/h*.5*this.h,h]}ground(t,e){if(!this.C)return null;const s=ke.inv(this.C.vp),a=n=>{const i=t/this.w*2-1,d=1-e/this.h*2,f=s[3]*i+s[7]*d+s[11]*n+s[15];return[(s[0]*i+s[4]*d+s[8]*n+s[12])/f,(s[1]*i+s[5]*d+s[9]*n+s[13])/f,(s[2]*i+s[6]*d+s[10]*n+s[14])/f]},h=a(-1),o=a(1),r=h[1]/(h[1]-o[1]);return r>0?[h[0]+(o[0]-h[0])*r,h[2]+(o[2]-h[2])*r]:null}part(t,e,s,a,h,o,r,n={}){if(this.rich&&t===0){if(Math.random()<.4)return;h*=.5,n=Object.assign({},n,{a:(n.a===void 0?1:n.a)*.55})}this.parts.length>1280&&this.parts.splice(0,60),this.parts.push({k:t,x:e,y:s,z:a,s:h,c:o,life:r,t:0,vx:n.vx||0,vy:n.vy||0,vz:n.vz||0,g:n.g||0,r:n.r||0,vr:n.vr||0,asp:n.asp||1,a:n.a===void 0?1:n.a,gr:n.gr||0})}ring(t,e,s,a,h,o,r=1){this.rings.push({k:t,x:e,z:s,y:_t(this.land,e,s)+.08,s:a,c:h,life:o,t:0,a:r,r:Math.random()*6})}say(t,e,s,a,h,o){if(this.rich&&!o)return;t=tr(t);const r=this.texts.filter(n=>n.t<.5&&Math.hypot(n.x-e,n.z-a)<9).length;o!==2&&(r||this.texts.length>5)||this.texts.push({text:t,x:e,y:s,z:a,col:h,big:o,t:0})}dust(t,e,s,a=1,h){const o=_t(this.land,t,e);for(let r=0;r<s;r++){const n=Math.random()*6.28,i=1+Math.random()*2.2;this.part(0,t+Math.cos(n)*.45,o+.32,e+Math.sin(n)*.45,(.36+Math.random()*.48)*a,h||this.dustC||[.93,.88,.78],.52+Math.random()*.38,{vx:Math.cos(n)*i,vz:Math.sin(n)*i,vy:1+Math.random()*1.1,a:.86,gr:.68,r:Math.random()*6.28,vr:(Math.random()-.5)*1.4})}}sparks(t,e,s,a,h=1){const o=Math.random;if(!(o()<.5)){this.part(1,t,e,s,.34*h,[1,.82,.5],.12);for(let r=0;r<Math.min(this.lite?1:3,a);r++){const n=o()*6.283,i=2+o()*3.4;this.part(4,t,e,s,(.018+o()*.022)*h,o()<.6?[1,.55,.16]:[1,.84,.5],.22+o()*.24,{vx:Math.cos(n)*i,vz:Math.sin(n)*i,vy:1.6+o()*2.6,g:15,a:.95})}}}clods(t,e,s,a,h,o=0,r=0,n=1){if(Ue)return;const i=this.lk.snow,d=Math.random;for(let f=0;f<a;f++)this.part(4,t+(d()-.5)*.5,e+.12,s+(d()-.5)*.5,(.045+d()*.07)*n,i?[.93,.97,1]:f%3?[.36,.27,.19]:this.R.env.g||[.3,.5,.2],.45+d()*.35,{vx:o+(d()-.5)*h,vz:r+(d()-.5)*h,vy:h*(.8+d()*.9),g:15})}events(t){for(const e of t){const s=e.x===void 0?0:_t(this.land,e.x,e.z);switch(e.k){case"hit":{if(["arrow","bolt","jav","ball","rkt","pebble"].includes(e.kind)){this.part(1,e.x,s+e.y,e.z,e.big?1.15:.62,[1,.97,.88],.2,{r:Math.random()*3});for(let h=0;h<(e.big?3:2);h++){const o=Math.random()*6.28,r=2+Math.random()*3;this.part(4,e.x,s+e.y,e.z,.07,[1,.9,.62],.26,{vx:Math.cos(o)*r,vz:Math.sin(o)*r,vy:2+Math.random()*2.5,g:14})}}else this.sparks(e.x,s+e.y,e.z,e.big?6:4,e.big?1.35:.95);(e.kind==="cut"||e.kind==="crush")&&Math.random()<.65&&this.part(2,e.x,s+e.y+.2,e.z,e.big?2.1:1.38,[1,.98,.92],.22,{r:Math.random()*6.28});break}case"block":{this.sparks(e.x,s+e.y,e.z,e.shot?3:5,e.shot?.75:.95),e.shot||(this.part(5,e.x,s+e.y+.1,e.z,.62,[1,.96,.84],.17,{a:.8}),this.rich&&this.clods(e.x,s,e.z,3,1.6));break}case"dead":this.dust(e.x,e.z,2,.8);break;case"charge":{this.ring(3,e.x,e.z,4.4,[1,.95,.82],.38,.85);const a=this.dustC||[.93,.88,.78],h=this.lk.snow?[.86,.92,.98]:[.38,.3,.23],o=this.lite?5:this.rich?8:10;this.rich&&this.clods(e.x,s,e.z,16,5,0,0,1.5);for(let r=0;r<o;r++){const n=(r/Math.max(1,o-1)-.5)*4.4,i=Math.random()*6.28,d=1.8+Math.random()*3.4;this.part(0,e.x+n+(Math.random()-.5)*.6,s+.35+Math.random()*.5,e.z+(Math.random()-.5)*1.4,(.55+Math.random()*.55)*1.35,a,.65+Math.random()*.42,{vx:Math.cos(i)*d,vz:Math.sin(i)*d,vy:1.5+Math.random()*1.8,a:.9,gr:.95,r:Math.random()*6})}for(let r=0;r<(this.lite?4:9);r++){const n=Math.random()*6.28,i=2.6+Math.random()*4.4;this.part(4,e.x+(Math.random()-.5)*2.2,s+.45,e.z+(Math.random()-.5)*1.6,.13+Math.random()*.13,h,.62+Math.random()*.26,{vx:Math.cos(n)*i,vz:Math.sin(n)*i,vy:4.5+Math.random()*4.2,g:17,r:Math.random()*6})}for(let r=0;r<4;r++)this.sparks(e.x+(Math.random()-.5)*2,s+1+Math.random()*1.6,e.z+(Math.random()-.5)*2,2,1.05);this.shake=Math.min(.6,this.shake+.14),e.s.u.charge>60&&this.say("Charge!",e.x,s+4,e.z,e.s.side);break}case"brace":this.say("Spears!",e.x,s+4,e.z,e.s.side);for(let a=0;a<3;a++)this.sparks(e.x+(Math.random()-.5)*.8,s+1.5,e.z+(Math.random()-.5)*.8,3,1.15);this.dust(e.x,e.z,5,1.2);break;case"flanked":e.mute||this.say("From behind!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4,e.s.cz,1-e.s.side);break;case"rout":this.say("They run!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4,e.s.cz,2+e.s.side);break;case"mess":this.say("Disorder!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4.6,e.s.cz,2+e.s.side),this.dust(e.s.cx,e.s.cz,8,1.4);break;case"weary":this.say("Tired!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4,e.s.cz,2+e.s.side);break;case"rally":this.say("Back in line!",e.s.cx,4,e.s.cz,e.s.side);break;case"gate":case"breach":case"mind":this.fieldEvent(e);break;case"help":this.say("Help them!",e.s.cx,4.4,e.s.cz,e.s.side);break;case"go":this.say("Go!",e.s.cx,4.4,e.s.cz,e.s.side);break;case"arrive":for(let a=0;a<4;a++)this.dust(e.x+(Math.random()-.5)*14,e.z+(Math.random()-.5)*10,6,1.9);break;case"cartlost":this.dust(e.s.cx,e.s.cz,14,1.8);break;case"up":this.say("Ready!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4,e.s.cz,e.s.side);break;case"feint":{const a=[];if(e.q)for(const h of e.q)a.push(h);for(const h of a)this.dust(h.cx,h.cz,5,1.3);break}case"turned":this.say("Turn!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4,e.s.cz,e.s.side);break;case"pull":this.say("Step back!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4,e.s.cz,e.s.side),this.dust(e.s.cx,e.s.cz,6,1.2);break;case"pulled":this.say("Stand!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4,e.s.cz,e.s.side);break;case"swap":this.say("Fresh men!",e.p.cx,_t(this.land,e.p.cx,e.p.cz)+4,e.p.cz,e.side),this.dust(e.p.cx,e.p.cz,5,1.1);break;case"aim":this.say("That one!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4,e.s.cz,e.s.side);break;case"spring":this.say("Now!",e.x,_t(this.land,e.x,e.z)+4,e.z,e.side,1),this.clods(e.x,_t(this.land,e.x,e.z)+.3,e.z,14,4.2),this.dust(e.x,e.z,12,1.7),this.shake=Math.min(1,this.shake+.2);break;case"fright":e.n&&this.say("From the grass!",e.x,_t(this.land,e.x,e.z)+4.6,e.z,e.side);break;case"getoff":this.say("Off the horses!",e.x,_t(this.land,e.x,e.z)+4,e.z,e.side),this.dust(e.x,e.z,14,1.8);break;case"skewer":{const a=_t(this.land,e.x,e.z),h=6;for(let o=0;o<h;o++)this.sparks(e.x0+(e.x-e.x0)*o/h,a+1.2,e.z0+(e.z-e.z0)*o/h,e.n>1?3:1,1.1);this.dust(e.x,e.z,4,1.1),e.n>2&&(this.say(TX`${e.n} with one bolt!`,e.x,a+4,e.z,e.side),this.shake=Math.min(1,this.shake+.16));break}case"around2":this.say("Around!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4.6,e.s.cz,e.s.side);break;case"mad":this.say("Panic!",e.s.cx,6,e.s.cz,2+e.s.side,1);break;case"blind":this.say("No clear shot",e.s.cx,4,e.s.cz,2+e.s.side);break;case"fallen":this.say(TX`${e.s.side?e.s.u.title:e.s.u.name} has fallen!`,e.s.cx,5,e.s.cz,2+e.s.side,1),this.shake=.8;break;case"flagdown":this.say("The flag is down",e.s.cx,5,e.s.cz,2+e.s.side);break;case"stomp":this.ring(3,e.x,e.z,3.9,[1,.96,.85],.42,.92),this.dust(e.x,e.z,6,1.35),this.shake=Math.min(1,this.shake+.15);break;case"boom":{this.ring(3,e.x,e.z,6.2,[1,.95,.82],.52,1),this.ring(4,e.x,e.z,3.2,[.18,.15,.13],13,.65);const a=this.dustC||[.93,.88,.78],h=this.lk.snow?[.78,.86,.95]:[.36,.29,.24],o=this.lite?8:14;for(let r=0;r<o;r++){const n=r/o*6.283+(Math.random()-.5)*.25,i=4.2+Math.random()*3.2;this.part(0,e.x+Math.cos(n)*1.15,s+.38,e.z+Math.sin(n)*1.15,.68+Math.random()*.55,a,.72+Math.random()*.42,{vx:Math.cos(n)*i,vz:Math.sin(n)*i,vy:1.2+Math.random()*1.4,a:.9,gr:1.15,r:Math.random()*6})}this.dust(e.x,e.z,this.lite?5:9,1.9);for(let r=0;r<(this.lite?8:18);r++){const n=Math.random()*6.283,i=2.8+Math.random()*6.2;this.part(4,e.x+Math.cos(n)*.5,s+.6,e.z+Math.sin(n)*.5,.15+Math.random()*.2,r%3===0?[.52,.48,.44]:h,.85+Math.random()*.35,{vx:Math.cos(n)*i,vz:Math.sin(n)*i,vy:6.2+Math.random()*6.4,g:18,r:Math.random()*6})}this.shake=Math.min(1,this.shake+.6),e.n>4&&this.say(e.n+" hit!",e.x,s+4,e.z,4,1);break}case"stick":this.stuck.length>130&&this.stuck.splice(0,20),this.stuck.push({id:e.id,x:e.x,y:s+.35,z:e.z,yaw:Math.atan2(e.dx,e.dz),t:0});break;case"shoot":if(e.kind==="stone"&&this.dust(e.x,e.z,5,1.25),e.kind==="ball"){const a=Math.sin(e.yaw),h=Math.cos(e.yaw);this.sparks(e.x+a*2.2,e.y,e.z+h*2.2,4,1.1);for(let o=0;o<4;o++)this.part(0,e.x+a*(2.2+o*.5),e.y+.1,e.z+h*(2.2+o*.5),.55+Math.random()*.45,[.95,.95,.98],1.5+Math.random()*.8,{vx:a*2.2+.5,vz:h*2.2,vy:.7+Math.random()*.5,a:.82,gr:1.35,r:Math.random()*6})}break;case"flames":this.ring(4,e.x,e.z,2.3,[.38,.38,.44],11,.42);for(let a=0;a<7;a++){const h=Math.random()*6.28,o=1+Math.random()*2.4;this.part(0,e.x,s+.7,e.z,.7+Math.random()*.6,[.62,.62,.68],.95+Math.random()*.4,{vx:Math.cos(h)*o,vz:Math.sin(h)*o,vy:1.6,a:.86,gr:1.35,r:Math.random()*6})}break;case"salvo":this.say("Rockets!",e.x,s+5,e.z,e.s.side,1),this.shake=Math.min(1,this.shake+.35);for(let a=0;a<14;a++)this.part(0,e.x+(Math.random()-.5)*3,s+1.6,e.z+(Math.random()-.5)*3,.9+Math.random()*.7,[.95,.94,.97],2+Math.random(),{vx:(Math.random()-.5)*3,vz:(Math.random()-.5)*3,vy:1.2,a:.85,gr:1.6,r:Math.random()*6});break;case"pop":this.sparks(e.x,s+.7,e.z,3,.85),Math.random()<.5&&this.part(0,e.x,s+.6,e.z,.5,[.9,.88,.9],.6,{vy:1,a:.7,gr:1});break;case"pin":e.s.pins===Math.ceil(e.s.n0*.45)&&this.say("Shields pinned!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+4,e.s.cz,1-e.s.side);break;case"staked":this.say("Stakes!",e.x,s+4,e.z,e.side),this.dust(e.x,e.z,7,1.35);break;case"stink":this.say("That smell!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+5,e.s.cz,2+e.s.side);for(let a=0;a<5;a++)this.part(0,e.s.cx+(Math.random()-.5)*4,2.4,e.s.cz+(Math.random()-.5)*4,.5,[.72,.82,.42],1.1,{vy:1,a:.7,gr:1});break;case"jump":this.say(e.s.u.beast?"It shies!":"They shy!",e.s.cx,_t(this.land,e.s.cx,e.s.cz)+(e.s.u.beast?6.6:5),e.s.cz,2+e.s.side);break;case"crash":this.dust(e.x,e.z,6,1.35),this.sparks(e.x,s+1.4,e.z,4,1.1),this.shake=Math.min(1,this.shake+.12);break;case"heal":this.part(8,e.x,s+2.9,e.z,.34,[.2,.78,.36],.8,{vy:1.1});break;case"stand":this.part(5,e.x,s+1.2,e.z,1.7,[.75,1,.8],.5);for(let a=0;a<3;a++)this.part(8,e.x+(a-1)*.7,s+2.2+a%2*.5,e.z,.36,[.2,.78,.36],.9,{vy:1.3});this.say("Back on his feet!",e.x,s+4,e.z,e.side);break;case"skill":e.skill==="rain"&&this.ring(5,e.x,e.z,7,[1,1,1],3.4,.9);break}}}atmosphere(t){if(this.wd=Air.gust(this.t),Ue)return;const e=Math.random,s=this.lk,a=this.lite?.5:1,h=this.cam.T,o=r=>[h[0]+(e()-.5)*r,h[2]+(e()-.5)*r*1.2];if(e()<t*(s.storm?5:s.wet||s.snow||s.night?1.8:1.1)*a){const[r,n]=o(80),i=_t(this.land,r,n);this.part(10,r,i+.8+e()*1.8,n,7+e()*8,s.mist,7+e()*5,{vx:s.storm?7+e()*5:.8+e()*1.2,vz:(e()-.5)*.8,a:s.storm?.42:.17,asp:.4,gr:.3}),this.parts[this.parts.length-1].fl=2}if(!s.wet&&!s.snow&&e()<t*6*a){const[r,n]=o(56),i=_t(this.land,r,n);this.part(11,r,i+.6+e()*6,n,.05+e()*.05,s.mote,3+e()*3,{vx:.5+e(),vz:(e()-.5)*.7,vy:.1+e()*.2,a:.6})}if(s.snow&&!this.parts.sn){this.parts.sn=1;for(let r=0;r<330*a;r++){const[n,i]=o(60);this.part(4,n,.3+e()*14,i,.04+e()*.065,[.86,.9,.95],3+e()*4,{vx:.5+e()*.9,vy:-1.15-e()*.8,vz:.2+e()*.5,a:.8}),this.parts[this.parts.length-1].fl=1}}if(s.snow&&e()<t*66*a){const[r,n]=o(60);this.part(4,r-3,7+e()*9,n,.04+e()*.065,[.86,.9,.95],7,{vx:.5+e()*.9,vy:-1.15-e()*.8,vz:.2+e()*.5,a:.8}),this.parts[this.parts.length-1].fl=1}if(s.storm&&e()<t*26*a){const[r,n]=o(56);this.part(3,r,.8+e()*5,n,1+e(),s.dust,.7,{vx:17+e()*9,vz:2,asp:.035,a:.6})}}micro(t,e,s,a,h,o,r){const n=this.cam.T;if((e-n[0])**2+(a-n[2])**2>260)return;const d=Math.random,f=t.u,p=this.lk.snow,A=f.beast?2.2:f.horse?1.5:1,E=Math.sin(h),g=Math.cos(h);if(t.mv>2&&d()<r*5*A&&(this.part(0,e-E*.3,s+.12,a-g*.3,(.16+d()*.16)*A,this.dustC,.5+d()*.3,{vx:-E*(1+d()),vz:-g*(1+d()),vy:.6+d()*.7,a:.7,gr:1.1,r:d()*6}),d()<.5))for(let w=0;w<2;w++)this.part(4,e,s+.1,a,.035+d()*.04,p?[.95,.98,1]:[.4,.32,.22],.5,{vx:-E*2+(d()-.5)*2,vz:-g*2+(d()-.5)*2,vy:1.8+d()*2.2,g:13});if(f.horse&&t.wa>.6){const w=Math.floor((t.ph-1.1)/6.2832);if(w!==t.sw.q){t.sw.q=w,this.clods(e-E*.9,s,a-g*.9,6,2.6,-E*3.2,-g*3.2,1.25);for(let M=0;M<2;M++)this.part(0,e-E*1.1,s+.15,a-g*1.1,.3+d()*.25,this.dustC,.5+d()*.3,{vx:-E*2.5+(d()-.5),vz:-g*2.5+(d()-.5),vy:.9,a:.7,gr:1.2,r:d()*6})}}p&&d()<r*.7&&this.part(0,e+E*.6,s+2*f.size,a+g*.6,.14,[1,1,1],1,{vx:E*.7,vz:g*.7,vy:.3,a:.45,gr:1.8}),o>.27&&o<.62?t.arcd||(t.arcd=1,!f.range&&!f.beast&&this.part(2,e+E*1.05,s+1.5*f.size+(f.horse?1.1:0),a+g*1.05,1.25*f.size,[1,.99,.95],.2,{r:(t.seed*7%1-.5)*1.6,a:.85})):t.arcd=0}grass(){const t=this.cam.T,e=this.lk.snow?.1:this.ln==="steppe"?.4:this.ln==="autumn"?.6:1,s=.72,a=19,h=Math.round(t[0]/s),o=Math.round(t[2]/s),r=this.land,n=[].concat(r.river||[],r.marsh||[]);for(let i=-a;i<=a;i++)for(let d=-a;d<=a;d++){const f=d*d+i*i;if(f>a*a)continue;const p=h+d,A=o+i,E=Math.sin(p*127.1+A*311.7)*43758.5453,g=E-Math.floor(E),w=g*91.7%1,M=(A+w-.5)*s,_=ot(1.25-Math.abs(M)/13,0,.75);if(g>e*(1-_))continue;const C=(p+g*53.3%1-.5)*s;n.length&&Oe(n,C,M)||this.R.inst("blade",C,_t(r,C,M),M,g*40,0,0,0,0,0,0,(.7+w*.6)*Math.min(1,(1-f/(a*a))*3),0,0,w,0,0)}}lines(t,e){const s=this.w,a=this.h,h=Math.hypot(s,a)/2,o=Math.floor((this.lf=(this.lf||0)+1)/3),r=n=>{const i=Math.sin(n*78.23+o*37.7)*43758.5;return i-Math.floor(i)};t.fillStyle=`rgba(255,255,255,${(.62*e).toFixed(2)})`,t.beginPath();for(let n=0;n<46;n++){const i=(n+r(n))/46*6.2832,d=h*(.66+.3*r(n+99)+.25*(1-e)),f=.004+.012*r(n+55);t.moveTo(s/2+Math.cos(i)*d,a*.5+Math.sin(i)*d),t.lineTo(s/2+Math.cos(i-f)*h*1.1,a*.5+Math.sin(i-f)*h*1.1),t.lineTo(s/2+Math.cos(i+f)*h*1.1,a*.5+Math.sin(i+f)*h*1.1)}t.fill()}sway(t,e,s,a,h,o,r){const n=t.sw||(t.sw={s:0,f:0,t:0,vs:0,vf:0,vt:0,g:0,b:0,e:0,at:0,p:void 0,lp:0,fl:0,gt:0,till:-9,by:null,sk:null,q:-1}),i=t.u,d=!i.horse&&!i.beast&&!i.siege,f=Math.min(e,.05);n.at=h;const p=t.ph;n.p===void 0&&(n.p=n.lp=p);const A=p-n.lp;if(n.lp=p,n.p+=Math.abs(A)>3?0:A*(d?1+.5*(1-Math.min(1,t.wa||0)):1),t.dead)return n.g=n.b=n.e=0,n.s*=.8,n.f*=.8,n;if(t.sk&&t.sk!==n.sk){n.sk=t.sk;const D=t.sk.e,J=D&&D.sw;J&&(J.till=this.t+.3,J.by=t)}const E=Math.cos(s),g=Math.sin(s),w=t.fl>n.fl+.3,M=t.guardT>n.gt+.1;if(n.fl=t.fl,n.gt=t.guardT,w||M){const D=this.t-n.till<.25?n.by:null;let J=-g,xt=-E,$=w?4.6:3.2;if(D){J=o-D.x,xt=r-D.z;const Ht=Math.hypot(J,xt)||1,se=D.u.act==="slash"?[.8,1.1,-1.1,.3][D.kd&3]:D.u.act==="over"?.35:0,Zt=Math.sin(D.yaw),U=Math.cos(D.yaw);J=J/Ht+U*se,xt=xt/Ht-Zt*se,w?$*=D.u.kind==="crush"?1.5:1.1:D.sw&&(D.sw.b=1)}const Lt=Math.hypot(t.kx,t.kz);Lt>2&&(J=t.kx/Lt,xt=t.kz/Lt,$=Math.min(9,4+Lt)),i.horse?$*=.5:i.beast&&($*=.15);const Et=J*E-xt*g,Xt=J*g+xt*E;n.vs+=Et*$,n.vf+=Xt*$,n.vt+=(w?Et*1.3+(t.seed-.5):Et*.5)*$}let _=0,C=0;const T=ee(t.yaw-t.pyaw)*30;i.horse?(_=ot(T*a*.1,-.34,.34),C=ot((a-(t.wa||0))*.8,-.35,.22),t.stun>.2&&t.fl<.9&&(C-=.5)):d&&(_=ot(T*a*.03,-.16,.16),C=ot((a-(t.wa||0))*.5,-.2,.28));const G=d?130:70,L=d?9.5:8.5;n.vs+=((_-n.s)*G-n.vs*L)*f,n.vf+=((C-n.f)*G-n.vf*L)*f,n.vt+=(-n.t*G-n.vt*L)*f,n.s=ot(n.s+n.vs*f,-.7,.7),n.f=ot(n.f+n.vf*f,-.8,.7),n.t=ot(n.t+n.vt*f,-.9,.9);const Y=t.guardT>0?1:this.t<n.till&&!(h>0)?.85:0;n.g+=(Y-n.g)*Math.min(1,e*(Y>n.g?17:6)),n.b=Math.max(0,n.b-e*3.4);let Z=0;if(n.thr=!1,i.range&&t.s.ammo>0&&t.mel<=0&&(i.siege||t.aim>.2)){const D=t.cd,J=i.load,xt=Math.max(0,J-D),$=i.act,Lt=(Et,Xt)=>{const Ht=ot((xt-Et)/Math.max(.3,Xt-Et),0,1);return Math.min(1,Math.sin(Ht*Math.PI)*1.5)};if($==="siege")!i.fort&&!i.roll&&h!==0|xt>.2&&(Z=xt<.2?0:1-ot((xt-.8)/(J*.62),0,1));else{const Et=$!=="bow"&&$!=="xbow"&&$!=="gun",Xt=$==="xbow"||$==="gun",Ht=Et?.42:Xt?.8:.95;D<Ht?Z=ys(ot((Ht-D)/(Ht*.66),0,1)):(t.mv<1.5||i.horse)&&(Z=-Lt(.32,J-Ht-.1)*($==="xbow"?.74+.26*Math.sin(xt*6+t.seed*9):1)),Et&&(n.thr=!0,h>0&&(n.at=.3+h*.7))}}return n.e+=(Z-n.e)*Math.min(1,e*(i.siege?30:Z<n.e&&h>0?40:14)),i.siege&&Z===0&&(n.e=0),n}breath(t,e,s,a,h,o,r){const n=Math.sin(o),i=Math.cos(o),d=(this.t*.27+t.seed*7)%1,f=Math.random,p=e.beast?[4.2,2.3]:[.55,2.2];if(d<.24&&f()<r*26&&this.part(0,s+n*p[0]*e.size,a+p[1]*e.size,h+i*p[0]*e.size,(e.beast?.3:.13)*e.size,this.lk.snow||this.lk.night?[.8,.85,.92]:[.62,.58,.52],1.5,{vx:n*1.9+(f()-.5)*.5,vz:i*1.9+(f()-.5)*.5,vy:.25,a:this.lk.snow?1.2:.6,gr:2.2,r:f()*6}),e.foot&&t.mv>.4){const A=Math.floor(t.ph/3.1416+.3);if(A!==t.stp){t.stp=A;const E=A&1?.5:-.5;this.dust(s+i*E*e.size,h-n*E*e.size,5,1.3),this.ring(3,s+i*E*e.size,h-n*E*e.size,2.4,this.dustC,.5,.9),this.cam.d<60&&(this.shake=Math.max(this.shake,.3*(1-this.cam.d/70)))}}}fear(t,e){t.feT=this.t;const s=t.state==="ok"&&t.n&&t.cour0>0&&!t.u.cmd&&!t.u.siege&&!t.u.cargo?ot((.46-t.cour/t.cour0)/.3,0,1):0;return t.fe=(t.fe||0)+(s-(t.fe||0))*Math.min(1,e*3)}inGrass(t){const e=t.x,s=t.z,a=_t(this.land,e,s),h=t.seed,o=this.R,r=t.s.pop===void 0?1:Math.max(.01,t.s.pop);(!this.sees||this.sees(t.side)||this.rich)&&o.inst(this.mid(t),e,a-.98,s,t.yaw+(h-.5)*.5,0,0,0,.6,0,0,t.u.size*r,t.s.slot||0,0,h,0,0,0,.5,0,0),(!Ue||!this.lite)&&o.inst("tuft",e+(h-.5)*.5,a,s+.3,h*6.28+(Ue?0:Math.sin(this.t*1.7+h*9)*.08),0,0,0,0,0,0,1.7+h*.8,0,0,h,0,0)}mid(t){return t.mi||(t.mi=t.s.lk&&this.R.models[t.s.lk+"_"+t.u.id]?t.s.lk+"_"+t.u.id:this.R.models[(this.looks||[])[t.s.slot||0]+"_"+t.u.id]?this.looks[t.s.slot||0]+"_"+t.u.id:t.u.id)}man(t,e,s){const a=t.u,h=t.s,o=this.R;if(h.hid&&!t.dead){this.inGrass(t);return}let r=t.px+(t.x-t.px)*e,n=t.pz+(t.z-t.pz)*e,i=t.pyaw+ee(t.yaw-t.pyaw)*e;const d=_t(this.land,r,n),f=ot(t.mv/(a.speed*.9),0,1.25)*(a.cargo||a.supply?.45:1),p=t.atk>0?Math.max(0,1-(t.atk+(1-e)/30)/(t.aT||.5)):0;t.lph!==t.ph&&(t.oph=t.lph===void 0||Math.abs(t.ph-t.lph)>2?t.ph:t.lph,t.lph=t.ph,t.lt=this.tk);const A=t.lt===this.tk&&t.oph!==void 0?t.oph+(t.ph-t.oph)*e:t.ph,E=(1-e)/30;t.wa=(t.wa||0)+(f-(t.wa||0))*Math.min(1,s*10);const g=a.range&&h.ammo>0?h.shoot&&!h.fall?1:0:(t.mel>0||h.o==="hold"&&h.nd<15||h.nd<11||t.run>5)&&h.state!=="rout"?1:0;t.aim=(t.aim||0)+(g-(t.aim||0))*Math.min(1,s*7);const w=h.state==="rout"?1:0;t.pan=(t.pan||0)+(w-(t.pan||0))*Math.min(1,s*6);let M=0;if(t.dead){if(M=Math.min(.73,Math.max(0,t.dt-E)/1.4+.001),t.out){const Et=(this.rich?7:1.6)+t.seed*2.4;if(t.dn=(t.dn===void 0?this.rich&&t.lph===void 0?t.seed*31%1*Et*1.7:0:t.dn)+s,t.dn>Et&&(M=.73+(t.dn-Et)*.4,M>.99)){t.gone=!0;return}}const $=Math.hypot(t.fx||0,t.fz||0)||1,Lt=Math.min(1,Math.max(0,t.dt-E)*3)*(a.horse?.4:.9);r+=(t.fx||0)/$*Lt,n+=(t.fz||0)/$*Lt,!a.horse&&!a.beast&&(i=Math.atan2(-(t.fx||0),-(t.fz||1)))}let _=0;if(t.toss&&t.dead){const $=ot((t.dt-E)/t.toss.T,0,1);r=t.x+t.toss.x*$,n=t.z+t.toss.z*$,_=t.toss.y*4*$*(1-$),i+=$*5,M=Math.min(M,$<1?.3+$*.1:M)}const C=h.pop===void 0||h.pop>=1?1:h.pop<=0?.01:1+1.9*Math.pow(h.pop-1,3)+.9*Math.pow(h.pop-1,2),T=h.pop<1?(1-h.pop)*2.2:0,G=0,L=this.sway(t,s,i,f,p,r,n),Y=!a.horse&&!a.beast&&!a.siege;h.mess>0&&!t.dead&&(i+=Math.sin(this.t*9+t.seed*9)*.5);let Z=0,D=0,J=0;const xt=h.feT===this.t?h.fe:this.fear(h,s);if(xt>.02&&!t.dead&&(Y||a.horse)){const $=t.seed,Lt=Math.sin($*91),Et=$>.45&&!Ue?ys(ot(Math.sin(this.t*(1+$*.8)+$*60)*2.2-.7,0,1))*(t.mel>0?.25:1):0,Xt=Lt>0?1:-1;r+=Lt*.4*xt,n-=h.fwd*(.15+Math.abs(Math.sin($*57))*.5)*xt*(t.mel>0?.3:1),i+=Xt*Et*xt*.9,J=Xt*Et*xt*.85,Ue||(Z=Math.sin(this.t*(27+$*9)+$*50)*.05*xt),D=(a.id==="banner"?.34:-.12)*xt}if((p>0&&!(t.lat>0)||p<t.lat-.2)&&(t.kd=(t.kd===void 0?t.seed*97|0:t.kd+1+(t.seed*13&1))%4),t.lat=p,this.talk===t&&!Ue){const $=this.t;L.vt+=(Math.sin($*1.7)+.5*Math.sin($*4.1))*26*s,L.vf+=(.6+Math.sin($*3.3))*13*s,L.vs+=Math.sin($*1.1)*7*s}if(Y&&L.p!==void 0){const $=(t.seed*7.7%1-.5)*.26*Math.min(1,t.wa);!t.dead&&t.mel<=0&&(r-=t.vx*$,n-=t.vz*$)}if(o.inst(this.mid(t),r,d+G*G*2+T+_,n,i,Y?L.p:A,t.wa*(t.dead?0:1),p>0&&(Y||a.horse)?L.at*.99+(L.thr?0:2*t.kd):L.at,L.b>L.g?-L.b:L.g,M,ot(t.dead?t.fl-t.dt*6:t.fl,0,1)*(this.rich?.32:.75),a.size*C*(a.foot&&!a.area?.94+t.seed*13.7%1*.12:1),h.slot||0,t.aim,(a.cmd||t===h.lead&&a.aura)&&{leon:.02,ren:.04,kaze:.14,haru:.06}[a.id]||t.seed,t.pan,t.ch||0,L.s+Z,L.f+D,L.t+J,(a.id==="shield"||a.id==="ren")&&!this.tell?3:L.e),a.beast&&!t.dead&&t.wa>.2){const $=Math.floor((A*2+1)/1.5708);if($!==L.q){L.q=$;const Lt=($%4+4)%4,Et=Lt>1?-.8:.8,Xt=Lt&1?1.1:-1.25,Ht=Math.cos(i),se=Math.sin(i),Zt=r+(Ht*Et+se*Xt)*a.size,U=n+(Ht*Xt-se*Et)*a.size,st=_t(this.land,Zt,U);if(!Ue){for(let Q=0;Q<4;Q++){const ht=Math.random()*6.28;this.part(0,Zt+Math.cos(ht)*.5,st+.2,U+Math.sin(ht)*.5,.26+Math.random()*.3,this.dustC,.5+Math.random()*.3,{vx:Math.cos(ht)*2.2,vz:Math.sin(ht)*2.2,vy:.5,a:.75,gr:1})}this.ring(3,Zt,U,1.9,[1,.97,.88],.3,.5),this.cam.d<60&&(this.shake=Math.max(this.shake,.26*(1-this.cam.d/70)*a.size))}}}if((a.beast||a.area)&&!t.dead&&!Ue&&this.breath(t,a,r,d,n,i,s),!t.dead&&t.mv>4&&(a.horse||a.beast)&&Math.random()<s*6&&this.part(0,r,d+.25,n,.42+Math.random()*.35,this.dustC||[.93,.88,.78],.55,{vy:.85,a:.74,gr:.85,r:Math.random()*6}),t.dead&&!t.thud&&M>(a.horse?.3:.33)&&!t.toss){t.thud=!0;const $=a.horse?1.5:a.beast?3:1;this.dust(r,n,this.rich?5*$|0:a.foot?2:4,.75*$),this.rich&&(this.clods(r,d,n,5*$|0,2.4*$),$>1&&(this.shake=Math.max(this.shake,.16*$)))}this.rich&&!t.dead&&this.micro(t,r,d,n,i,p,s)}flame(t,e,s,a,h={}){this.part(7,t,e,s,a,[1,1,1],h.life||.55+Math.random()*.35,Object.assign({vy:2.6+Math.random()*2.2,vx:(Math.random()-.5)*1.1,vz:(Math.random()-.5)*1.1,r:(Math.random()-.5)*.5,gr:-.35,a:.96},h))}frame(t,e){const s=this.R,a=s.gl,h=this.cx;this.t+=t,s.env.t=Ue?1:this.t,this.view(t);const o=this.C;s.beginPost?s.beginPost(this.lite):(a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,this.cv.width,this.cv.height)),a.clearColor(...s.env.fog,1),a.clear(a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT|a.STENCIL_BUFFER_BIT),s.ground(o,e.line===void 0?1:e.line);let r=0;const n=this.flat,i=(g,w,M,_,C,T,G,L,Y,Z)=>{if(r>=480)return;const D=r++*12;n[D]=g,n[D+1]=w,n[D+2]=M,n[D+3]=_,n[D+4]=C,n[D+5]=T,n[D+6]=G,n[D+7]=L,n[D+8]=Y[0],n[D+9]=Y[1],n[D+10]=Y[2],n[D+11]=Z};if(e.marks)for(const g of e.marks)i(g.x,_t(this.land,g.x,g.z)+.06,g.z,g.s,g.r||0,g.k,g.t||0,g.asp||1,g.c,g.a);for(const g of this.blobs||[])i(g.x-this.R.env.L[0]*g.s*1.3,_t(this.land,g.x,g.z)+.05,g.z-this.R.env.L[2]*g.s*1.3,g.s*({crag:4.6,hut:4.4,tent:3.7}[g.id]||1.7),0,2,0,1,[.02,.02,.035],.62);if(e.battle)for(const g of e.battle.men)(g.u.beast||g.u.area)&&!g.out&&i(g.x,_t(this.land,g.x,g.z)+.05,g.z,g.u.size*(g.u.beast?3:1.3),0,2,0,1,[.02,.02,.03],.6);for(let g=this.rings.length-1;g>=0;g--){const w=this.rings[g];w.t+=t;const M=w.t/w.life;if(M>=1){this.rings.splice(g,1);continue}i(w.x,w.y,w.z,w.s,w.r,w.k,w.k===3?M:w.k===8?1-Math.pow(1-Math.min(1,w.t/.3),3):0,1,w.c,w.k===4?w.a*(1-M):w.k===5||w.k===8?w.a*Math.min(1,(1-M)*4):w.a)}if(e.battle)for(const g of e.battle.flames)i(g.x,_t(this.land,g.x,g.z)+.09,g.z,g.r*(g.w?1.5:1.95)*Math.min(1,g.t*5+.2),g.k*6,7,0,1,[1,1,1],Math.min(1,(g.T-g.t)*1.3));if(e.battle)for(const g of e.battle.fires)i(g.x,_t(this.land,g.x,g.z)+.1,g.z,g.r*1.18,g.x,6,0,1,[1,1,1],Math.min(1,(g.T-g.t)*1.2)*.95);s.fxPass(o,n,r,!0),s.rich=this.rich?1:0,s.begin(o.eye,o.f);const d=o.eye,f=o.f;for(const g of this.dec){const w=g.x-d[0],M=g.y-d[1],_=g.z-d[2],C=w*f[0]+M*f[1]+_*f[2];C<(g.id==="tree"||g.id==="pine"||g.id==="tent"||g.id==="crag"||g.id==="hut"?13:4)&&!(this.low&&C>6)||e.clear&&(g.id==="tuft"||g.id==="flower")&&Math.abs(g.x)<22&&Math.abs(g.z)>12&&Math.abs(g.z)<34||s.inst(g.id,g.x,g.y,g.z,g.yaw,0,0,0,0,0,0,g.s,g.team,0,g.sd,0,0)}const p=e.battle;if(this.rich&&this.grass(),this.field(p,t),p){this.tk=p.tick;for(const L of p.stakes)s.inst("stake",L.x,_t(this.land,L.x,L.z),L.z,L.side?0:Math.PI,0,0,0,0,0,0,1,L.side,0,0,0,0);const g=this.near?this.near*this.cam.d:0,w=this.see,M=w?w[0]-d[0]:0,_=w?w[1]-d[2]:0,C=Math.hypot(M,_)||1,T=L=>{const Y=L.dead&&L.toss?ot(L.dt/L.toss.T,0,1):0,Z=L.x+(Y?L.toss.x*Y:0)-d[0],D=L.z+(Y?L.toss.z*Y:0)-d[2],J=(Z*M+D*_)/C;return J>0&&J<C-.7&&Math.abs(Z*_-D*M)/C<1.3+J*.07};for(const L of p.men)(!L.out||L.dead&&!L.fled&&!L.gone)&&(this.keep&&this.keep.includes(L)||!(w&&T(L))&&!(g&&Math.hypot(L.x-d[0],L.z-d[2])<g))&&L.s.uid!==e.hide&&!(this.lone&&L.side===this.lone.side&&(L.x-this.lone.x)*(L.x-this.lone.x)+(L.z-this.lone.z)*(L.z-this.lone.z)<330&&Math.hypot(L.x-d[0],L.z-d[2])<this.cam.d+7)&&this.man(L,e.al===void 0?1:e.al,t);const G=d;for(const L of p.pr){const Y=ot((L.t+(e.al||0)/30)/L.T,0,1),Z=U=>L.y0+(L.y1-L.y0)*U+L.arc*4*U*(1-U)*.55,D=L.x0+(L.x1-L.x0)*Y,J=L.z0+(L.z1-L.z0)*Y,xt=Z(Y),$=Math.min(1,Y+.02),Lt=Z($),Et=(L.x1-L.x0)*.02,Xt=Lt-xt,Ht=(L.z1-L.z0)*.02,se=Math.hypot(Et,Ht),Zt=L.k==="stone"||L.k==="pot";this.rich&&!this.follow&&(D-G[0])**2+(xt-G[1])**2+(J-G[2])**2<14||(s.inst(L.k,D,xt,J,Math.atan2(L.x1-L.x0,L.z1-L.z0),Zt?this.t*7:Math.atan2(-Xt,se),0,0,0,0,0,L.k==="stone"?.95:1.25,L.side,0,0,0,0),L.k==="stone"&&Math.random()<t*34&&this.part(0,D,xt,J,.46,[.96,.94,.9],.42,{a:.52,gr:.8,r:Math.random()*6}),L.k==="pot"&&Math.random()<t*26&&this.part(0,D,xt+.3,J,.34,[.66,.66,.72],.5,{a:.8,gr:1.2}),L.k==="rkt"&&Math.random()<t*14&&this.part(0,D,xt,J,.36,[.96,.95,.98],.9,{a:.72,gr:1.4}))}for(const L of p.fires)if(Math.random()<t*8){const Y=Math.random()*6.28,Z=Math.sqrt(Math.random())*L.r*.9,D=Math.min(1,(L.T-L.t)*.6);this.part(0,L.x+Math.cos(Y)*Z,_t(this.land,L.x,L.z)+.5+.4*D,L.z+Math.sin(Y)*Z,(.55+Math.random()*.6)*D,[.64,.64,.7],1+Math.random()*.5,{vy:1.3,vx:.4,a:.6,gr:1.2}),Math.random()<.12&&this.part(0,L.x,_t(this.land,L.x,L.z)+1.6,L.z,.6,[.34,.31,.36],1.6,{vy:2,vx:.6,a:.5,gr:1.6})}}if(e.extra)for(const g of e.extra)s.inst(g.id,g.x,g.y===void 0?_t(this.land,g.x,g.z):g.y,g.z,g.yaw,g.ph||0,g.wa||0,g.at||0,g.gd||0,0,g.fl||0,g.s||1,g.team,g.aim||0,g.sd,0,g.ch||0);for(const g of this.slabs||[]){g.t+=t;const w=ot((g.t-g.w)/.13,0,1),M=w<1?w*1.25:1+.25*Math.max(0,1-(g.t-g.w-.13)/.12);w>0&&s.inst(g.id,g.x,_t(this.land,g.x,g.z)-(1-M)*g.s*1.1-.12,g.z,g.yaw,0,0,0,0,0,0,g.s,0,0,g.k,0,0)}for(let g=this.stuck.length-1;g>=0;g--){const w=this.stuck[g];if(w.t+=t,w.t>9){this.stuck.splice(g,1);continue}s.inst(w.id,w.x,w.y-Math.max(0,w.t-8)*.8,w.z,w.yaw,.95,0,0,0,0,0,.85,0,0,0,0,0)}s.toonAll(o,this.lite),o.f[1]>-.62&&s.skyPass(o),this.atmosphere(t);let A=0;const E=this.arr;if(p&&p.pr.length&&!Ue){const g=o.right,w=o.up;for(const M of p.pr){if(A>=1400)break;if(M.k!=="arrow"&&M.k!=="bolt"&&M.k!=="jav"&&M.k!=="pebble"&&M.k!=="dart")continue;const _=ot((M.t+(e.al||0)/30)/M.T,0,1),C=st=>M.y0+(M.y1-M.y0)*st+M.arc*4*st*(1-st)*.55,T=M.x0+(M.x1-M.x0)*_,G=M.z0+(M.z1-M.z0)*_,L=C(_),Y=Math.max(0,_-.055),Z=M.x0+(M.x1-M.x0)*Y,D=M.z0+(M.z1-M.z0)*Y,J=C(Y),xt=T-Z,$=L-J,Lt=G-D,Et=Math.hypot(xt,$,Lt);if(Et<.12)continue;const Xt=xt*g[0]+$*g[1]+Lt*g[2],Ht=xt*w[0]+$*w[1]+Lt*w[2],se=Math.atan2(Ht,Xt),Zt=Math.min(2.1,Et*.82),U=A++*12;E[U]=(T+Z)*.5,E[U+1]=(L+J)*.5,E[U+2]=(G+D)*.5,E[U+3]=Zt,E[U+4]=se,E[U+5]=3,E[U+6]=.15,E[U+7]=M.k==="jav"?.032:.024,E[U+8]=M.k==="bolt"?1:.98,E[U+9]=M.k==="bolt"?.93:.97,E[U+10]=M.k==="bolt"?.76:.92,E[U+11]=M.k==="pebble"?.18:.3}}for(let g=this.parts.length-1;g>=0;g--){const w=this.parts[g];w.t+=t;const M=w.t/w.life;if(M>=1){this.parts.splice(g,1);continue}if(w.vy-=w.g*t,w.x+=w.vx*t,w.y+=w.vy*t,w.z+=w.vz*t,w.r+=w.vr*t,w.k===0&&(w.vx*=.94,w.vz*=.94),w.fl){const C=this.t,T=this.wd||0;w.fl===1?(w.x+=(T*3.4+Air.n2(w.z*.1+C*.22,w.y*.16)*1.5)*t,w.z+=Air.n2(w.x*.1,C*.22+w.y*.16+31)*1*t,w.y+=Air.n2(w.x*.22+9,w.z*.22+C*.5)*.55*t):(w.x+=T*1.5*t,w.z+=Air.n2(w.x*.03,C*.05)*.5*t)}if(A>=1400)continue;const _=A++*12;this.rich&&w.k===0&&(w.y=Math.max(w.y,_t(this.land,w.x,w.z)+w.s*(1+w.gr*M)*.62)),E[_]=w.x,E[_+1]=w.y,E[_+2]=w.z,E[_+3]=w.s*(1+w.gr*M),E[_+4]=w.r,E[_+5]=w.k,E[_+6]=M,E[_+7]=w.asp,E[_+8]=w.c[0],E[_+9]=w.c[1],E[_+10]=w.c[2],E[_+11]=w.a}s.fxPass(o,E,A,!1),s.endPost&&s.endPost(),h.setTransform(this.od,0,0,this.od,0,0),h.clearRect(0,0,this.w,this.h),this.lk.wet&&this.rainfall(t,h),p&&p.wind&&!Ue&&this.breeze(t,h,p.wind),e.over&&e.over(h,this),this.words(t)}rainfall(t,e){const s=this.w,a=this.h,h=Math.round(Math.min(130,s*a/3400)),o=Ue?0:this.t;e.lineWidth=1.3,e.strokeStyle="rgba(220,236,255,.45)",e.beginPath();for(let r=0;r<h;r++){const n=Math.sin(r*91.7)*43758.5,i=n-Math.floor(n),d=Math.sin(r*12.99)*4375.85,f=d-Math.floor(d),p=1.5+f*.9,A=(i+o*p)%1*(a+60)-40,E=(f+i*.37)%1*(s+60)-A*.16+10,g=13+f*12;e.moveTo(E,A),e.lineTo(E-g*.16,A+g)}if(e.stroke(),!Ue){for(let r=0;r<3;r++)if(Math.random()<t*22){const n=(Math.random()-.5)*56,i=(Math.random()-.5)*70;this.ring(3,n,i,.55+Math.random()*.3,[.9,.96,1],.34,.75)}}}breeze(t,e,s){e.lineCap="round";for(let a=0;a<15;a++){const h=Math.sin(a*78.233)*43758.5,o=h-Math.floor(h),r=Math.sin(a*39.42)*2375.8,n=r-Math.floor(r),i=(o+this.t*(.16+n*.1))%1,d=(n-.5)*54+Math.sin(this.t*.7+a)*1.2,f=s*(38-i*80),p=5+n*4,A=Math.sin(i*3.14)*.6;if(!(A<.05)){e.beginPath();for(let E=0;E<=5;E++){const g=this.px(d+Math.sin(E*.9+a+this.t*2)*.35,1.6+n*2,f+s*p*E/5);E?e.lineTo(g[0],g[1]):e.moveTo(g[0],g[1])}e.lineWidth=2,e.strokeStyle=`rgba(255,255,255,${A.toFixed(2)})`,e.stroke()}}}words(t){const e=this.cx;e.textAlign="center",e.textBaseline="middle",this.texts.sort((a,h)=>(a.big|0)-(h.big|0)||a.t-h.t);const s=[];for(let a=this.texts.length-1;a>=0;a--){const h=this.texts[a];h.t+=t;const o=h.big?2.6:1.8;if(h.t>o){this.texts.splice(a,1);continue}const[r,n,i]=this.px(h.x,h.y,h.z);if(i<1)continue;const d=Math.min(1,h.t*5,(o-h.t)*2.5),f=Math.round((h.big?19:15)*(this.w<600?1:1.15));e.font=`${h.big?700:600} ${f}px "Fifth Title", Georgia, serif`;const p=e.measureText(h.text).width/2+5,A=ot(r,p,this.w-p),E=Math.max(70,n-h.t*7);if(s.some(g=>Math.abs(g[0]-A)<g[2]+p&&Math.abs(g[1]-E)<f*1.3)){h.big||this.texts.splice(a,1);continue}s.push([A,E,p]),e.globalAlpha=d,e.shadowColor="rgba(0,0,0,.95)",e.shadowBlur=7,e.fillStyle=h.col===0||h.col===3?"#e6dcc4":"#c98f74",e.fillText(h.text,A,E),e.shadowBlur=0,e.fillText(h.text,A,E)}e.globalAlpha=1}thumb(t,e,s=200,a={}){const h=this.R.gl,o=s*2;if(!this.fb||this.fs!==o){this.fs=o,this.fb=h.createFramebuffer();const D=h.createTexture(),J=h.createRenderbuffer();h.bindTexture(h.TEXTURE_2D,D),h.texImage2D(h.TEXTURE_2D,0,h.RGBA8,o,o,0,h.RGBA,h.UNSIGNED_BYTE,null),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.LINEAR),h.bindRenderbuffer(h.RENDERBUFFER,J),h.renderbufferStorage(h.RENDERBUFFER,h.DEPTH24_STENCIL8,o,o),h.bindFramebuffer(h.FRAMEBUFFER,this.fb),h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,D,0),h.framebufferRenderbuffer(h.FRAMEBUFFER,h.DEPTH_STENCIL_ATTACHMENT,h.RENDERBUFFER,J),h.bindTexture(h.TEXTURE_2D,null),h.bindRenderbuffer(h.RENDERBUFFER,null)}h.bindFramebuffer(h.FRAMEBUFFER,this.fb),h.viewport(0,0,o,o),h.clearColor(0,0,0,0),h.clear(h.COLOR_BUFFER_BIT|h.DEPTH_BUFFER_BIT|h.STENCIL_BUFFER_BIT);const r=t.split("_")[1]||t,n=Pt[r],i=a.K||(n&&n.beast?[2.95,9.4]:n&&n.horse?[r==="lancer"?2:1.9,5.2]:r==="banner"?[2.5,6.4]:r==="spear"?[1.6,4.2]:[1.42,3.4]),d=a.yaw===void 0?e?-.5:.5:a.yaw,f=i[0],p=i[1],A=p/2/Math.tan(.17),E=[0,f+A*.16,A],g=ke.look(E,[0,f,0]),w=ke.mul(ke.persp(.34,1,1,100,0,0),g),M=this.R.env;this.R.env=Object.assign({},M,{t:a.t||1.3,L:j.norm(a.L||[-.72,.55,.35]),shade:[.46,.5,.6],sun:[1.25,1.02,.74],fogD:900,sky:["#46505a","#b09a78"].map(Ye),g:["#7d6b45"].flatMap(Ye)});const _=this.R.rich;this.R.rich=s>200?1:0,this.R.begin(),this.R.inst(t,0,0,0,d,a.ph||0,a.wa||0,a.at||0,a.gd||0,0,0,1,e,a.aim===void 0?r==="archer"||r==="harcher"||r==="crossbow"?1:0:a.aim,{leon:.02,ren:.04,kaze:.14,haru:.06}[t]||a.seed||.31,0,a.ch||0),this.R.toonAll({vp:w,eye:E,right:[1,0,0],up:[0,1,0],ink:(s>200,.005)},!0),this.R.rich=_,this.R.env=M;const C=new Uint8Array(o*o*4);h.readPixels(0,0,o,o,h.RGBA,h.UNSIGNED_BYTE,C),h.bindFramebuffer(h.FRAMEBUFFER,null);const T=document.createElement("canvas");T.width=T.height=o;const G=T.getContext("2d"),L=G.createImageData(o,o);for(let D=0;D<o;D++)L.data.set(C.subarray((o-1-D)*o*4,(o-D)*o*4),D*o*4);G.putImageData(L,0,0);const Y=document.createElement("canvas");Y.width=Y.height=s;const Z=Y.getContext("2d");return Z.imageSmoothingQuality="high",Z.drawImage(T,0,0,s,s),Y}}function _s(x){const t=l.CA,e=l.SW,s=l.RO,a=(r,n,i,d,f,p,A,E)=>{for(let g=0;g<p;g++){const w=-d/2+(g+.5+f)*d/p;Math.abs(w)<d/2-.2&&r.box(w,n,i,d/p*.72,A,.1,E,{tx:.96})}};x("wall",100,r=>{r.on(25).box(0,.3,0,6.06,.6,1.62,s,{tz:.9}).box(0,1.45,0,6.04,1.75,1.34,t,{tz:.9}).box(0,2.38,.02,6.08,.16,1.5,e),a(r,.92,.66,6,.1,5,.3,e),a(r,1.42,.645,6,-.32,4,.32,e),a(r,1.92,.63,6,.22,5,.3,e),a(r,.34,.78,6,.3,4,.34,l.ED),a(r,1.2,-.65,6,.1,4,.3,e);for(const n of[-2.25,-.75,.75,2.25])r.box(n,2.76,.5,.84,.62,.42,t).box(n,3.1,.5,.94,.1,.52,e)}),x("wallend",100,r=>{r.on(25).box(0,1.5,0,1.5,3,1.9,t,{tx:.92,tz:.92}).box(0,3.1,0,1.62,.2,2,e).box(0,.3,0,1.72,.6,2.1,s,{tx:.92,tz:.92})}),x("wallb",100,r=>{r.on(25).box(-2.72,.75,0,.66,1.5,1.4,t,{tx:.6}).box(2.76,.95,0,.58,1.9,1.4,t,{tx:.55}).box(-2.8,1.7,.1,.46,.5,.9,t,{tx:.5,rot:[0,.1,.12]}),[[-2.1,.2,.5,.7],[-1.5,.14,-.6,.5],[-.7,.12,.9,.42],[.2,.1,-.9,.36],[1,.14,.7,.5],[1.7,.2,-.3,.62],[2.2,.26,.8,.7],[-2.3,.24,-1.1,.55],[.5,.08,1.5,.3],[-1.2,.1,1.7,.34],[1.5,.1,-1.6,.36]].forEach(([i,d,f,p],A)=>r.box(i,d,f,p,p*.66,p*.8,A%3?t:e,{rot:[A*.7%.5-.2,A*1.9,A*.9%.5-.25],tx:.86}))}),x("gate",100,r=>{r.on(25);for(const n of[-1,1]){const i=3.42*n;r.box(i,.4,0,1.62,.8,2.3,s,{tx:.94,tz:.94}).box(i,2.1,0,1.4,3,2,t,{tx:.96,tz:.96}).box(i,3.66,0,1.66,.2,2.26,e);for(const[d,f]of[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]])r.box(i+d,4.02,f,.5,.56,.46,t).box(i+d,4.33,f,.58,.1,.54,e);r.box(i,2.5,1,.26,.8,.06,l.IN).box(i,1.3,1.01,.9,.3,.08,e).box(i,1.85,.99,.74,.28,.08,e)}r.box(0,2.98,0,5.7,.42,1.1,l.WO).box(0,3.26,0,5.9,.16,1.34,l.TR);for(const n of[-2,-1,0,1,2])r.box(n,2.98,.58,.16,.46,.1,l.SD);r.on(19,[0,2.86,.62]).sheet(5,2,(n,i)=>[(n-.5)*1.5,2.86-i*1.02*(1-.22*Math.abs(n-.5)*2),.66],(n,i)=>i>.8?l.GO:l.P,.05)});const h=(r,n)=>{r.on(25);for(let i=0;i<5;i++)r.box(n*(i+.5)/5,1.34,0,n/5*.94,2.62,.16,i&1?l.TR:l.WO);for(const i of[.5,1.36,2.2]){r.box(n/2,i,0,n*.98,.17,.24,l.SD);for(let d=0;d<4;d++)r.ball(n*(d+.6)/4.3,i,.13,.05,.05,.05,l.ST,{seg:5,ring:3})}r.ball(n-.3,1.15,.16,.13,.13,.08,l.GO,{seg:7,ring:4})};x("door",100,r=>h(r,2.68)),x("planks",100,r=>{r.on(25),[[-1.6,.5,.3,2.2],[-.4,1.2,1.1,1.8],[1.1,.3,-.4,2.3],[1.9,1.4,.7,1.5],[.4,-1,2.2,1.7],[-1.9,-1.2,1.7,1.3]].forEach(([n,i,d,f],p)=>r.box(n,.1+p%2*.06,i,f,.12,.42,p&1?l.TR:l.WO,{rot:[.05,d,p%2?.07:-.05]})),r.box(.2,.14,.4,1.6,.06,.16,l.SD,{rot:[0,.6,.05]})});const o=(r,n,i,d)=>{for(let f=0;f<i;f++){const p=-n/2+(f+.5)*n/i,A=d+f*7%5*.07,E=n/i*.54;r.tube([p,0,0],[p,A,0],E,E*.94,f%3?l.WO:l.TR,{seg:7}).tube([p,A,0],[p,A+.52,0],E*.94,.02,l.SW,{seg:7})}};x("pali",100,r=>{r.on(25),o(r,6.04,11,2);for(const n of[.7,1.6])r.tube([-3.02,n,-.32],[3.02,n,-.32],.11,.11,l.TR,{seg:5});for(const n of[-2.1,.1,2.2])r.tube([n,1.7,-.3],[n+.1,0,-1.5],.1,.1,l.WO,{seg:5})}),x("palib",100,r=>{r.on(25);for(let n=0;n<9;n++){const i=-2.7+n*.68;r.tube([i,0,0],[i+(n%2?.06:-.05),.3+n*5%4*.12,0],.27,.24,n%3?l.WO:l.TR,{seg:6,cap:l.SW})}[[-1.4,.8,.4],[.6,1.3,-.3],[1.7,.7,1],[-.2,-1.2,.2]].forEach(([n,i,d])=>r.tube([n-Math.cos(d)*1.1,.24,i+Math.sin(d)*1.1],[n+Math.cos(d)*1.1,.24,i-Math.sin(d)*1.1],.24,.22,l.WO,{seg:6,cap:l.SW}))}),x("paligate",100,r=>{r.on(25);for(const n of[-1,1]){r.tube([3*n,0,0],[3*n,3.5,0],.36,.32,l.TR,{seg:8}).tube([3*n,3.5,0],[3*n,4.1,0],.32,.02,l.SW,{seg:8}).tube([3*n,2,-.1],[3*n,0,-1.6],.15,.15,l.WO,{seg:5});for(const i of[.8,2.6])r.tube([3*n,i,0],[3*n,i+.22,0],.4,.4,l.SW,{seg:8})}r.tube([-3.3,3.05,0],[3.3,3.05,0],.2,.2,l.WO,{seg:7}),r.on(19,[0,3,.24]).sheet(4,2,(n,i)=>[(n-.5)*1.3,2.96-i*.8*(1-.22*Math.abs(n-.5)*2),.26],l.P,.05)}),x("deck",100,r=>{r.on(25);for(let n=0;n<4;n++)r.box(n%2?.05:-.04,.3,-.75+n*.5,5.9+n%3*.14,.16,.46,n%3?l.WO:l.SW);for(const n of[-1,1])r.box(2.5*n,.1,0,.3,.32,2.02,l.TR).tube([2.92*n,-.4,0],[2.92*n,1.24,0],.12,.1,l.TR,{seg:6}).tube([2.92*n,1.1,-1.02],[2.92*n,1.1,1.02],.075,.075,l.WO,{seg:5}).tube([2.92*n,.72,-1.02],[2.92*n,.72,1.02],.055,.055,l.WO,{seg:5})}),x("decks",100,r=>{r.on(25).box(0,.22,0,6.2,.34,2.02,t).box(0,.41,0,5.2,.06,2.02,e);for(const n of[-1,1])r.box(3*n,.66,0,.42,.62,2.02,t).box(3*n,1.02,0,.56,.12,2.04,e);for(const n of[-1,1])r.box(3.02*n,0,0,.5,.5,1.2,s)}),x("ramp",100,r=>{r.on(25).box(0,.12,.2,5.9,.34,1.5,l.WO,{rot:[.26,0,0]});for(const n of[-1,1])r.tube([2.92*n,0,.3],[2.92*n,1.24,-.6],.13,.11,l.TR,{seg:6})}),x("ramps",100,r=>{r.on(25).box(0,.1,.2,6.1,.4,1.6,t,{rot:[.26,0,0]});for(const n of[-1,1])r.box(3.05*n,.62,-.1,.8,1.24,.8,t,{tx:.9,tz:.9}).box(3.05*n,1.3,-.1,.9,.14,.9,e)}),x("hearth",100,r=>{r.on(25);for(let n=0;n<9;n++){const i=n/9*6.283;r.ball(Math.sin(i)*.98,.13,Math.cos(i)*.98,.27,.2,.24,n%2?s:l.ED,{seg:6,ring:3})}for(let n=0;n<5;n++){const i=n/5*6.283+.3;r.tube([Math.sin(i)*.72,.06,Math.cos(i)*.72],[Math.sin(i)*.07,.92,Math.cos(i)*.07],.1,.08,l.TR,{seg:5})}r.ball(0,.12,0,.62,.14,.62,l.IN,{seg:8,ring:3}).ball(0,.2,0,.4,.14,.4,l.FI,{seg:7,ring:3})}),x("torch",100,r=>{r.on(25).tube([0,0,0],[0,2.3,0],.08,.07,l.TR,{seg:5}).tube([0,2.2,0],[0,2.52,0],.1,.19,l.SD,{seg:7}).ball(0,2.52,0,.15,.1,.15,l.FI,{seg:6,ring:3})})}Object.assign(Ps.prototype,{fieldDeco(x,t){const e=(o,r,n,i)=>(o.x-r)*(o.x-r)+(o.z-n)*(o.z-n)<i*i,s=x.bridge?x.river[0]:null;this.dec=this.dec.filter(o=>!(x.wall||[]).some(r=>Math.abs(o.z-r.z)<2.4&&Math.abs(o.x)<44)&&!(x.fire||[]).some(r=>e(o,r.x,r.z,2.2))&&!(s&&x.bridge.some(r=>Math.abs(o.x-r.x)<4&&Math.abs(o.z-s.z)<s.rz+3.4))),this.torch=[];const a=this.dec,h=(o,r,n,i,d,f,p)=>a.push({id:o,x:r,z:n,y:p===void 0?_t(this.land,r,n):p,s:i,team:d||0,yaw:f||0,sd:.5});for(const o of x.wall||[]){const r=o.side===0?Math.PI:0,n=o.k!=="wood";for(const i of[-1,1])for(let d=6;d<9;d++)h(n?"wall":"pali",i*d*6,o.z,1,o.side&1,r);if(n)for(const i of[-1,1])h("wallend",i*33,o.z,1,o.side&1,r)}for(const o of x.bridge||[]){const r=o.k==="stone"?"s":"",n=Math.ceil((s.rz*2+.8)/2),i=n;for(let d=0;d<n;d++)h("deck"+r,o.x,s.z-i+1+d*2,1,0,0,0);h("ramp"+r,o.x,s.z+i+.5,1,0,0,0),h("ramp"+r,o.x,s.z-i-.5,1,0,Math.PI,0)}if(x.night){for(const o of[-1,1])for(const r of[-21,-7.5,7.5,21])this.torch.push([r,o*45.5]);for(const o of x.bridge||[])for(const r of[-1,1])for(const n of[-1,1])this.torch.push([o.x+r*3.9,s.z+n*(s.rz+2)]);for(const o of x.wall||[])if(o.side<2)for(const r of o.gate||[])for(const n of[-1,1])this.torch.push([r+n*5,o.z-(o.side?-1.6:1.6)]);for(const[o,r]of this.torch)h("torch",o,r,1)}},gates(x,t){for(const e of t.walls)for(const s of e.P){if(s.open||s.hp>=s.hp0)continue;const a=this.px(s.x,(s.gate?4.9:3.7)+_t(this.land,s.x,e.z),e.z);if(a[2]<1)continue;const h=a[0]-22,o=a[1];x.fillStyle="rgba(8,7,9,.8)",x.fillRect(h-2,o-2,48,9),x.fillStyle="#8a5a34",x.fillRect(h,o,44*s.hp/s.hp0,5),x.fillStyle="rgba(255,220,170,.18)",x.fillRect(h,o,44*s.hp/s.hp0,1.6)}},fieldEvent(x){const t=_t(this.land,x.x||0,x.z||0),e=Math.random,s=(a,h,o,r)=>{for(let n=0;n<a;n++){const i=e()*6.28;this.part(0,x.x+(e()-.5)*4,t+.6+e()*2,x.z+(e()-.5)*1.4,h*(.6+e()*.8),r,.7+e()*.6,{vx:Math.cos(i)*o*e(),vz:Math.sin(i)*o*e(),vy:1+e()*2,a:.8,gr:1.4,r:e()*6})}};x.k==="gate"&&x.w==="hit"?(s(2,.3,2,[.86,.76,.6]),this.sparks(x.x+(e()-.5)*3,t+1.4,x.z+(x.side?.5:-.5),2,.6)):x.k==="gate"&&x.w==="open"?this.say(Wt("Gate open!"),x.x,t+5.6,x.z,x.side&1):x.k==="gate"?(this.say(Wt("The gate is down!"),x.x,t+5.6,x.z,1-(x.side&1),1),s(18,.8,5,[.84,.74,.58]),this.shake=Math.min(1,this.shake+.4)):x.k==="breach"?(this.say(Wt("A hole in the wall!"),x.x,t+5.2,x.z,1-(x.side&1),1),s(26,1,6,[.88,.8,.64]),this.shake=Math.min(1,this.shake+.5)):x.k==="mind"&&this.say({help:Wt("Go and help!"),away:Wt("Get away!"),round:Wt("Around them!"),back:Wt("Come back!"),stand:Wt("Stand still!")}[x.w],x.s.cx,_t(this.land,x.s.cx,x.s.cz)+4.6,x.s.cz,x.side)},field(x,t){const e=this.land,s=this.R,a=Math.random,h=this.C.eye,o=this.cam?this.cam.T:[0,0,0],r=(n,i)=>{const d=h[2]-i,f=o[2]-i;if(Math.abs(d)<3&&h[1]<5.8&&Math.abs(h[0]-n)<7.5)return!1;if(d*f>=0)return!0;const p=d/(d-f);return h[1]+(o[1]-h[1])*p>4.7||Math.abs(h[0]+(o[0]-h[0])*p-n)>6.6};if(e.wall){const n=x&&x.walls&&x.walls.filter(d=>d.k!=="water"),i=this.doors||(this.doors={});e.wall.forEach((d,f)=>{const p=n&&n[f],A=d.side===0?Math.PI:0,E=d.side&1,g=d.k==="wood",w=_t(e,0,d.z),M="w"+f;for(let _=-5;_<=5;_++){const C=_*6;if(!r(C,d.z))continue;const T=p&&p.P.find(D=>D.x===C),G=(d.gate||[]).includes(C),L=T?T.open:(d.gap||[]).includes(C),Y=T&&T.hit>0?T.hit:0,Z=Y?Math.sin(this.t*60+_)*Y*.07:0;if(G){s.inst(g?"paligate":"gate",C,w,d.z,A,0,0,0,0,0,0,1,E,0,.5,0,0);const D=i[M+_]||(i[M+_]={a:0}),J=L&&T.hp<=0;L?D.a=Math.min(1,D.a+t*(J?3.2:1.1)):D.a=0;const xt=J?0:D.a*D.a*(3-2*D.a)*1.75;for(const $ of[-1,1]){const Lt=A?-1:1;if(J){const Et=D.a*D.a*($>0?1.45:1.36);s.inst("door",C-2.68*$,w+.06,d.z-Lt*.1,$>0?A:A+Math.PI,($>0?-1:1)*Et,0,0,0,0,0,1,E,0,.5,0,0)}else s.inst("door",C-2.68*$,w,d.z+Z,($>0?0:Math.PI)+xt*$*Lt+Z*.6*$,0,0,0,0,0,Y*.5,1,E,0,.5,0,0)}}else{if(L&&!(T&&T.hp0&&!(d.gap||[]).includes(C)||(d.gap||[]).includes(C)))continue;s.inst(L?g?"palib":"wallb":g?"pali":"wall",C+Z,w,d.z,A,0,0,0,0,0,Y*.3,1,E,0,.5,0,0)}}})}if(e.fire||e.glow)for(const n of(e.fire||[]).concat(e.glow||[])){const i=_t(e,n.x,n.z);if(s.inst("hearth",n.x,i,n.z,n.x,0,0,0,0,0,0,1,0,0,.5,0,0),n.near=x&&x.men.some(d=>!(d.out&&!d.dead)&&(d.x-n.x)*(d.x-n.x)+(d.z-n.z)*(d.z-n.z)<12),n.near&&(this.parts=this.parts.filter(d=>d.k!==7||Math.abs(d.x-n.x)>1.4||Math.abs(d.z-n.z)>1.4)),!Ue&&!n.near){if(a()<t*15){const d=a()*6.28,f=a()*.42;this.flame(n.x+Math.cos(d)*f,i+.55+a()*.3,n.z+Math.sin(d)*f,.5+a()*.42,{vx:(a()-.5)*.5,vz:(a()-.5)*.5,vy:1.7+a()*1.3})}a()<t*2.2&&this.part(4,n.x+(a()-.5)*.8,i+1.2,n.z+(a()-.5)*.8,.05+a()*.05,[1,.72,.25],1.5,{vy:2+a()*2,vx:(a()-.5)*1.4,vz:(a()-.5)*1.4}),a()<t*1.1&&this.part(0,n.x,i+2.1,n.z,.5+a()*.4,[.3,.32,.42],1.9,{vy:1.6,vx:.4,a:.34,gr:1.5})}}if(this.torch&&this.torch.length&&!Ue)for(const[n,i]of this.torch)a()<t*9&&this.flame(n,_t(e,n,i)+2.6,i,.2+a()*.16,{vx:(a()-.5)*.3,vz:(a()-.5)*.3,vy:1.1+a()*.7})}});const us={g:{clash:2,cut:.42,stab:.5,shield:.36,arrowhit:.3,arrowdirt:.25,rain:.32,bow:.6,volley:.95,xbow:.6,throw:.6,sling:.6,fall:.95,roar:1.65,crash:1.25,quake:.8,neigh:.9,thunder:.8,drg_roar:3,drg_call:2.2,drg_fire:2.1,drg_wing:1.5,drg_slam:2.1,solo_draw:2,solo_dash:1.7,solo_cut:2,solo_sheath:2.1},gap:{arms:.42,land:.85,bows:.75,throws:.45,powder:.14,men:.66,horse:.8,charge:.32,weight:.35,wood:.4,calls:.9,smoke:.5,blades:.07},bed:{few:.35,many:1,men:.8,feet:.19,hooves:.54,field:.22,wet:.32,gale:.3,blaze:.6},top:.42,make:.95},Te={x:null,on:!0,map:null,one:null,two:null,v:[],q:{},pick:{},bed:{},heat:0,tk:0,S:null,data(x,t,e){this.map=x,this.raw=[t,e];const s=document.currentScript;s&&s.remove(),setTimeout(()=>this.open(),80)},open(){const x=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!this.raw||!x)return;const t=this.raw;this.raw=null;const e=o=>{const r=atob(o),n=new Uint8Array(r.length);for(let i=0;i<r.length;i++)n[i]=r.charCodeAt(i);return n.buffer};let s;try{s=new x(1,1,32e3)}catch{s=new x(1,1,44100)}const a=o=>new Promise((r,n)=>{const i=s.decodeAudioData(e(o),r,n);i&&i.catch&&i.catch(n)}),h=o=>{const r=o.getChannelData(0),n=o.sampleRate*.24|0;let i=0,d=0;for(let f=0;f<n;f++){const p=Math.abs(r[f]);p>d&&(d=p,i=f)}return d>.3?i/o.sampleRate-this.map.mark:0};a(t[0]).then(o=>(this.o1=h(o),this.one=o,a(t[1]))).then(o=>{this.o2=h(o),this.two=o}).catch(()=>{this.bad=1})},wake(){if(!this.on){this.sleep();return}try{navigator.audioSession?navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback"):this.loud(),(!this.x||this.x.state==="closed")&&this.make();const x=this.x;if(x.state!=="running"||this.stale){const t=x.resume();if(t&&t.catch&&t.catch(()=>{}),clearTimeout(this.w),this.w=setTimeout(()=>{this.on&&this.x===x&&x.state!=="running"&&!document.hidden&&(this.stale=1)},700),this.stale){this.stale=0;try{x.close()}catch{}this.make(),this.x.resume()}}}catch{this.bad=1}},kick(x){const t=this.x;if(!this.on||!t||t.state==="closed")return this.wake();x||(this.tired=0),this.kicked=Date.now();const e=h=>{try{navigator.audioSession&&(navigator.audioSession.type=h)}catch{}},s=()=>{if(!(this.x!==t||!this.on)){e("playback");try{const h=t.resume();h&&h.catch&&h.catch(()=>{this.stale=1})}catch{this.stale=1}}};e("ambient");let a;try{a=t.suspend()}catch{}a&&a.then?a.then(s,s):s(),setTimeout(()=>{this.x===t&&this.on&&t.state!=="running"&&s()},300),setTimeout(()=>{this.x===t&&this.on&&t.state!=="running"&&!document.hidden&&(this.stale=1)},1100)},finger(){this.on&&(this.stale||!this.x||this.x.state!=="running"?this.wake():this.tired&&Date.now()-this.born>900&&this.kick())},back(){this.tired=1,setTimeout(()=>{!document.hidden&&this.x&&this.kick(1)},250)},watch(){const x=this.x;if(!this.on||!x||document.hidden||x.state!=="running"){this.ct=-1,this.stood=0;return}this.cx===x&&this.ct===x.currentTime?++this.stood>1&&(this.stood=0,Date.now()-(this.kicked||0)>5e3?(this.kick(1),this.tired=1):this.stale=1):this.stood=0,this.ct=x.currentTime,this.cx=x},make(x){if(!x){const i=window.AudioContext||window.webkitAudioContext;x=new i}this.x=x,this.born=Date.now(),this.tired=1,this.v=[],this.q={},this.bed={},this.sl=!1;const t=i=>{const d=x.createGain();return d.gain.value=i,d},e=(i,d)=>{const f=x.createBiquadFilter();return f.type=i,f.frequency.value=d,f};this.fx=t(1),this.beds=t(1),this.slow=e("lowpass",19e3),this.slow.Q.value=.4,this.top=t(us.top);const s=e("highpass",95),a=e("peaking",2300),h=x.createDynamicsCompressor(),o=t(us.make),r=x.createDynamicsCompressor();a.Q.value=.6,a.gain.value=1,h.threshold.value=-20,h.knee.value=14,h.ratio.value=3,h.attack.value=.008,h.release.value=.2,r.threshold.value=-4,r.knee.value=0,r.ratio.value=20,r.attack.value=.001,r.release.value=.08,this.end=r,this.fx.connect(this.slow),this.beds.connect(this.slow),this.slow.connect(this.top);let n=this.top;for(const i of[s,a,h,o,r,this.lvl=t(this.level()),x.destination])n.connect(i),n=i},loud(){if(this.el||!/iP(hone|ad|od)/.test(navigator.userAgent))return;const x=4e3,t=new Uint8Array(44+x),e=new DataView(t.buffer),s=(o,r)=>[...r].forEach((n,i)=>t[o+i]=n.charCodeAt(0));s(0,"RIFF"),e.setUint32(4,36+x,!0),s(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,8e3,!0),e.setUint32(28,8e3,!0),e.setUint16(32,1,!0),e.setUint16(34,8,!0),s(36,"data"),e.setUint32(40,x,!0),t.fill(128,44);const a=this.el=document.createElement("audio");a.loop=!0,a.setAttribute("playsinline",""),a.src=URL.createObjectURL(new Blob([t],{type:"audio/wav"}));const h=a.play();h&&h.catch&&h.catch(()=>{this.el=null})},vol:5,level(){return Math.pow(this.vol/10,1.5)},setVol(x){this.vol=x,this.x&&this.lvl&&this.lvl.gain.setTargetAtTime(this.level(),this.x.currentTime,.03)},tap(){return!this.ready()||!this.x.createMediaStreamDestination?[]:((!this.out||this.out.context!==this.x)&&(this.out=this.x.createMediaStreamDestination(),this.end.connect(this.out)),this.out.stream.getAudioTracks())},sleep(){try{this.el&&(this.el.pause(),this.el=null),this.x&&this.x.state==="running"&&this.x.suspend(),navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}},ready(){return this.on&&this.x&&this.x.state==="running"&&this.one},where(x,t){const e=this.S,s=e&&e.C;if(!s||t===void 0)return[1,0];const a=Math.hypot(s.eye[0]-x,s.eye[1],s.eye[2]-t),h=e.px(x,1,t);return[ot(Math.pow(e.cam.d/a,1.4)*ot(62/e.cam.d,.85,1.4),.3,1.5),h[2]>0?ot(h[0]/e.w*2-1,-1,1)*.7:0]},hit(x,t={}){const e=this.map&&this.map.one[x];if(!e||!this.ready())return!1;const s=this.x,a=s.currentTime,h=a+(t.at||0);let o=(t.g||1)*(us.g[x]===void 0?1:us.g[x]),r=0;if(t.x!==void 0){const A=this.where(t.x,t.z);o*=t.must?ot(A[0],.85,1.2):A[0],r=A[1]}if(this.v=this.v.filter(A=>A>a),!t.ui&&!t.must&&(this.v.length>26||this.v.length>16&&o<.4))return!1;let n=Math.random()*e.length|0;n===this.pick[x]&&e.length>1&&(n=(n+1)%e.length),this.pick[x]=n;const i=s.createBufferSource(),d=s.createGain(),f=(t.r||1)*(1+(Math.random()-.5)*.12);i.buffer=this.one,i.playbackRate.value=f,d.gain.value=o*(t.must?1:.7+Math.random()*.6),i.connect(d);let p=d;return r&&s.createStereoPanner&&(p=s.createStereoPanner(),p.pan.value=r,d.connect(p)),p.connect(t.ui||t.must?this.top:this.fx),this.v.push(h+e[n][1]/f),i.onended=()=>p.disconnect(),i.start(h,Math.max(0,e[n][0]+this.o1-.003),e[n][1]+.02),!0},hush(x,t=.22){const e=this.x.currentTime;for(const s of[this.fx.gain,this.beds.gain])s.cancelScheduledValues(e),s.setTargetAtTime(t,e,.035),s.setTargetAtTime(1,e+x,.45)},group(x,t,e){const s=this.x.currentTime,a=this.q[x]||(this.q[x]={t:0,n:0});if(a.n++,s<a.t)return!1;const h=a.n;return a.n=0,a.t=s+us.gap[x]*(.55+Math.random()*1.1),typeof t=="function"&&(t=t(h)),this.hit(t,Object.assign(e,{g:(e.g||1)*Math.min(1.35,.8+h*.05)}))},play(x,t){if(!this.on)return;if(!this.ready()){t=t===!0||t===1?12:t||0,t>1&&setTimeout(()=>this.play(x,t-1),150);return}const[e,s,a]={tap:["tap",5],place:["place",1.5],no:["no",1.3],steps:["place",1.2,.92],win:["cheer",1.9],lose:["lost",1.7],shout:["order",1.7],roar:["roar",1.1],ready:["ready",1.7]}[x]||[x,1];this.hit(e,{g:s,r:a,ui:1})},hear(x){if(!this.ready())return;const t=Math.random;for(const e of x){const s=e.s,a=e.x===void 0?s?[s.cx,s.cz]:[0,0]:[e.x,e.z],h=(n,i,d)=>({x:a[0],z:a[1],g:n,r:i,at:d}),o=(n,i=1,d=1,f=0)=>this.hit(n,h(i,d,f)),r=(n,i,d=1,f=1)=>this.group(n,i,h(d,f));switch(e.k){case"hit":{const n=e.big?1.2:1,i=e.kind;i==="cut"?r("arms",t()<.45?"clash":"cut",n):i==="pierce"||i==="spike"?r("arms",t()<.25?"clash":"stab",n):i==="crush"?(e.big&&r("weight","quake",.9),r("arms","shield",n)):i==="ball"?r("land","arrowhit",1,.8):i!=="rkt"&&i!=="stone"&&r("land",d=>d>4?"rain":"arrowhit",i==="pebble"?.7:1);break}case"block":e.shot?r("land",n=>n>4?"rain":"arrowhit",.9,1.05):r("arms",t()<(e.board?.55:.15)?"shield":"clash");break;case"stick":r("land",n=>n>4?"rain":"arrowdirt",.8);break;case"shoot":{const n=e.kind;n==="stone"?o("fling",1.1):n==="ball"?r("powder","gun",1.1):n==="bolt"?r("bows",i=>i>5?"volley":"xbow",.9,.92):n==="jav"||n==="pot"?r("throws","throw"):n==="pebble"?r("throws","sling"):r("bows",i=>i>3?"volley":"bow");break}case"dead":{const n=e.m.u;n.beast?(o("trumpet",1.3),o("quake",1.2,.8,.6),this.heat+=.2):n.horse?t()<.5?r("horse","neigh",.9,.95):r("men","fall",.8):n.siege||n.fort?o("crack",1.2):t()<.7&&r("men","fall");break}case"charge":r("charge","crash",1.2),this.heat=Math.min(1,this.heat+.2);break;case"brace":r("charge","crash",1.1),r("wood","crack",.9),r("horse","neigh",.9);break;case"crash":r("charge","crash"),r("wood","crack",.9);break;case"staked":r("wood","crack",1.2),r("horse","neigh",1.1);break;case"rout":r("calls","panic"),this.heat=Math.min(1,this.heat+.3);break;case"gate":e.w==="hit"?r("wood","crack",.8):(o("crack",e.w==="open"?.7:1.4),e.w==="down"&&o("quake",1,.9,.1));break;case"breach":o("quake",1.4),o("crack",1.1),this.heat=Math.min(1,this.heat+.3);break;case"mind":r("calls","order");break;case"help":case"go":case"turned":case"rally":case"patience":case"pull":case"swap":case"aim":case"pulled":r("calls","order");break;case"spring":case"fright":o("order",1.15),r("steps2","throw");break;case"getoff":r("calls","order"),o("throw",.8,.8);break;case"skewer":e.n&&o("crack",.7,1.2);break;case"feint":o("order",1.1),o("order",1,.95,.36);break;case"mad":o("trumpet",1.4);break;case"stink":r("horse","neigh");break;case"jump":s.u.beast?r("horse","trumpet",1.2):r("horse","neigh");break;case"stomp":r("weight","quake",1.1);break;case"boom":o("boom",1.25);break;case"fallen":o("panic",1.1),o("fall",1.2,.9);break;case"flagdown":r("calls","panic",.7);break;case"flames":r("smoke","smoke",.9);break;case"salvo":for(let n=0;n<4;n++)o("rocket",1,1,n*.42+.001);break;case"pop":r("powder","cracker",.9);break;case"collapse":o("panic",1.2);break;case"blaze":r("smoke","smoke",1.1,.8);break;case"wreck":o("crack",1.5,.8),o("boom",.8,.8,.05);break}}},frame(x,t,e,s){if(this.S=e,(this.tk-=x)>0||(this.tk=.11,!this.ready()||!this.two))return;const a=this.x.currentTime,h=us.bed,o={few:0,many:0,men:0,feet:0,hooves:0,field:0,wet:0,gale:0,blaze:0},r={};t!==this.B&&(this.B=t,this.heat=this.el=0),this.heat*=.945;const n=!s.paused;n&&(s.scr==="battle"||s.scr==="deploy")&&(e.ln==="plain"||e.ln==="steppe"||e.ln==="dunes"||e.ln==="dawn")&&(o.gale=h.gale*(s.scr==="battle"?.3:.5));const i=n&&(s.scr==="battle"||s.scr==="deploy");if(i&&e.lk&&e.lk.wet?(o.wet=h.wet,a>(this.bolt||0)&&(this.bolt&&this.hit("thunder",{g:.55+Math.random()*.45,r:.95}),this.bolt=a+(this.bolt?16+Math.random()*22:5))):this.bolt=0,i&&(t&&t.wind||e.lk&&(e.lk.storm||e.lk.snow))&&(o.gale=h.gale*(.75+.25*Math.sin(a*.37)+.2*Math.sin(a*.9+2)),o.field=0),n&&s.scr==="battle"&&t&&t.flames.length){let f=0,p=0;for(const A of t.flames){const[E,g]=this.where(A.x,A.z),w=E*ot(A.T-A.t,0,1)*(A.w?1.6:1);f+=w,p+=w*g}o.blaze=h.blaze*Math.pow(Math.min(1,f/12),.6),r.blaze=f?p/f:0}if(n&&s.scr==="battle"&&t){let f=0,p=0,A=0,E=0,g=0,w=0,M=null;for(const T of t.men){if(T.dead||T.out)continue;const G=T.u,L=T.mv||0;if(!(T.mel>0)&&L<1.2)continue;const[Y,Z]=this.where(T.x,T.z);if(T.mel>0&&(f+=Y,E+=Y*Z),!(L<1.2))if(G.beast)M=T;else if(G.horse){const D=Y*Math.min(1,L/6);A+=D,w+=D*Z}else{const D=Y*Math.min(1,L/3.4);p+=D,g+=D*Z}}for(const T of t.sq)!T.cry&&T.n>2&&T.nd<13&&T.state==="ok"&&!T.u.soft&&!T.u.siege&&!T.u.beast&&T.o!=="hold"&&Math.hypot(T.vx||0,T.vz||0)>1&&(T.cry=1,this.group("calls","roar",{x:T.cx,z:T.cz,r:T.side?.96:1.04}),this.heat=Math.min(1,this.heat+.3));M&&(this.el-=.11)<=0&&(this.el=.5,this.hit("quake",{x:M.x,z:M.z,g:.42,r:.85}));const _=t.over?.35:1;o.few=Math.min(1,f/7)*(1-.55*ot((f-14)/30,0,1))*h.few*_,o.many=Math.pow(ot((f-4)/34,0,1),.75)*h.many*_,o.men=(.5*Math.min(1,f/34)+.6*this.heat)*h.men*(t.over?.6:1),o.feet=h.feet*Math.pow(Math.min(1,p/34),.65),o.hooves=h.hooves*Math.pow(Math.min(1,A/11),.6);const C=.72+.28*Math.sin(a*.83)*Math.sin(a*.31+1.7)+.16*Math.sin(a*2.1+.6);o.many*=C,o.men*=1.45-.75*C,r.few=r.many=f?E/f:0,r.feet=p?g/p:0,r.hooves=A?w/A:0}if(!Object.keys(this.bed).length){if(!Object.values(o).some(f=>f>0))return;for(const f in this.map.loop){const[p,A]=this.map.loop[f],E=this.x.createGain(),g=this.x.createStereoPanner?this.x.createStereoPanner():null;E.gain.value=0,g?(E.connect(g),g.connect(this.beds)):E.connect(this.beds);for(const w of f==="many"||f==="men"||f==="blaze"?[1,.94]:[1]){const M=this.x.createBufferSource();M.buffer=this.two,M.loop=!0,M.loopStart=p+this.o2,M.loopEnd=p+this.o2+A,M.playbackRate.value=w,M.connect(E),M.start(a,p+this.o2+Math.random()*A*.9)}this.bed[f]={g:E,p:g,v:0}}}for(const f in this.bed){const p=this.bed[f],A=o[f]||0;(Math.abs(A-p.v)>.004||A===0&&p.v)&&(p.g.gain.setTargetAtTime(A,a,A>p.v?.12:.3),p.v=A),p.p&&r[f]!==void 0&&p.p.pan.setTargetAtTime(r[f],a,.3)}const d=!!s.slow&&n;d!==this.sl&&(this.sl=d,this.slow.frequency.setTargetAtTime(d?900:19e3,a,.06),this.beds.gain.setTargetAtTime(d?.55:1,a,.1))},rest(){if(!(!this.x||!this.two))for(const x in this.bed){const t=this.bed[x];t.v&&(t.v=0,t.g.gain.setTargetAtTime(0,this.x.currentTime,.2))}}},os=(()=>{const x=window.RELAYS||["wss://nos.lol","wss://offchain.pub","wss://relay.snort.social","wss://nostr.mom","wss://relay.primal.net","wss://nostr.sathoarder.com","mqtt+wss://broker.emqx.io:8084/mqtt","mqtt+wss://broker.hivemq.com:8884/mqtt"],t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",e=new TextEncoder,s=new TextDecoder,a=typeof WebSocket=="function"&&typeof BigInt=="function"&&!!(window.crypto&&crypto.subtle),h=st=>[...new Uint8Array(st)].map(Q=>Q.toString(16).padStart(2,"0")).join(""),o=st=>Uint8Array.from(st.match(/../g),Q=>parseInt(Q,16)),r=st=>crypto.getRandomValues(new Uint8Array(st)),n=async st=>new Uint8Array(await crypto.subtle.digest("SHA-256",st)),i=()=>[...r(6)].map(st=>t[st&31]).join(""),d=st=>{const Q=(st||"").toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/O/g,"Q").replace(/[01I]/g,"L");return Q.length===6&&[...Q].every(ht=>t.includes(ht))?Q:null},f=(...st)=>{const Q=new Uint8Array(st.reduce((mt,At)=>mt+At.length,0));let ht=0;for(const mt of st)Q.set(mt,ht),ht+=mt.length;return Q},p=st=>{let Q="";for(const ht of st)Q+=String.fromCharCode(ht);return btoa(Q)},A=st=>Uint8Array.from(atob(st),Q=>Q.charCodeAt(0)),E=(()=>{let st=null,Q=0n,ht=null;const mt=2n**256n-4294968273n,At=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,Gt=lt=>(lt%=mt,lt<0n?lt+mt:lt),Bt=lt=>{let Tt=1n,Ft=mt-2n,Nt=Gt(lt);for(;Ft;)Ft&1n&&(Tt=Tt*Nt%mt),Nt=Nt*Nt%mt,Ft>>=1n;return Tt},ie=(lt,Tt)=>{if(!lt)return[Tt[0],Tt[1],1n];const[Ft,Nt,ne]=lt,re=ne*ne%mt,pe=Gt(Tt[0]*re-Ft),ve=Gt(Tt[1]*re%mt*ne-Nt);if(!pe)return ve?null:he(lt);const vt=pe*pe%mt,c=vt*pe%mt,y=Ft*vt%mt,v=Gt(ve*ve-c-2n*y);return[v,Gt(ve*(y-v)-Nt*c),pe*ne%mt]},he=([lt,Tt,Ft])=>{const Nt=Tt*Tt%mt,ne=4n*lt*Nt%mt,re=3n*lt*lt%mt,pe=Gt(re*re-2n*ne);return[pe,Gt(re*(ne-pe)-8n*Nt*Nt),2n*Tt*Ft%mt]},te=lt=>{const Tt=[1n];for(const ne of lt)Tt.push(Tt[Tt.length-1]*ne[2]%mt);let Ft=Bt(Tt[lt.length]);const Nt=[];for(let ne=lt.length-1;ne>=0;ne--){const re=Ft*Tt[ne]%mt,pe=re*re%mt;Ft=Ft*lt[ne][2]%mt,Nt[ne]=[lt[ne][0]*pe%mt,lt[ne][1]*pe%mt*re%mt]}return Nt},be=lt=>{let Tt=null,Ft=0;for(;lt;lt>>=1n,Ft++)lt&1n&&(Tt=ie(Tt,st[Ft]));return te([Tt])[0]},z=lt=>BigInt("0x"+h(lt)),O=lt=>o(lt.toString(16).padStart(64,"0")),B=()=>z(r(32))%(At-1n)+1n,at=()=>{if(st)return;let lt=[0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,1n];const Tt=[];for(let Nt=0;Nt<256;Nt++)Tt.push(lt),lt=he(lt);st=te(Tt),Q=B();const Ft=be(Q);Ft[1]&1n&&(Q=At-Q),ht=O(Ft[0])};return async(lt,Tt,Ft)=>{at();const Nt=Math.floor(Date.now()/1e3),ne=h(ht),re=await n(e.encode(JSON.stringify([0,ne,Nt,lt,Tt,Ft])));let pe=B();const ve=be(pe);ve[1]&1n&&(pe=At-pe);const vt=await n(e.encode("BIP0340/challenge")),c=z(await n(f(vt,vt,O(ve[0]),ht,re)))%At;return{id:h(re),pubkey:ne,created_at:Nt,kind:lt,tags:Tt,content:Ft,sig:h(O(ve[0]))+h(O((pe+c*Q)%At))}}})(),g=(st,Q)=>{const ht=2e4+parseInt(st.slice(0,6),16)%1e4,mt=st.slice(0,12);return{hello:At=>At(JSON.stringify(["REQ",mt,{kinds:[ht],"#x":[st],since:Math.floor(Date.now()/1e3)-5}])),ready:1,read:(At,Gt)=>{let Bt;try{Bt=JSON.parse(At)}catch{return}if(Bt[0]==="EVENT"&&Bt[2]&&typeof Bt[2].content=="string"){Gt.no=0;try{Q(A(Bt[2].content),Gt)}catch{}}else Bt[0]==="OK"?Bt[2]?Gt.no=0:/^duplicate/.test(Bt[3]||"")||(Gt.no++,Gt.why=Bt[3]):Bt[0]==="CLOSED"?(Gt.no=9,Gt.why=Bt[2]):Bt[0]==="NOTICE"&&(Gt.why=Bt[1])},pack:async At=>JSON.stringify(["EVENT",await E(ht,[["x",st]],p(At))]),ping:At=>At(JSON.stringify(["REQ","ping",{kinds:[ht],"#x":["ping"],limit:1}]))}},w=st=>{const Q=e.encode(st);return[Q.length>>8,Q.length&255,...Q]},M=(st,Q)=>{const ht=[];let mt=Q.length;do{let At=mt%128;mt=mt/128|0,mt&&(At|=128),ht.push(At)}while(mt);return f([st],ht,Q)},_=(st,Q)=>{const ht="fifth-empire/"+st;let mt=new Uint8Array(0);return{hello:At=>{mt=new Uint8Array(0),At(M(16,[...w("MQTT"),4,2,0,40,...w("bl"+h(r(8)))]))},ready:0,pack:async At=>M(48,f(w(ht),At)),ping:At=>At(M(192,[])),read:(At,Gt,Bt)=>{for(mt=f(mt,new Uint8Array(At));;){let ie=0,he=1,te=1;for(;;he++){if(he>=mt.length)return;if(ie+=(mt[he]&127)*te,te*=128,!(mt[he]&128))break;if(he>4)return Gt.drop()}const be=he+1;if(ie>6e4)return Gt.drop();if(mt.length<be+ie)return;const z=mt[0]>>4,O=mt.slice(be,be+ie);if(mt=mt.slice(be+ie),z===2){if(O[1])return Gt.drop();Bt(M(130,[0,1,...w(ht),0]))}else z===9?Gt.up():z===3&&Q(O.slice(2+(O[0]<<8|O[1])),Gt)}}}},C=(st,Q,ht,mt)=>{const At=st.startsWith("mqtt+"),Gt=st.replace("mqtt+","");let Bt=null,ie=!1,he=0,te=!1,be=0,z=0,O=0;const B=Ft=>{Bt&&Bt.readyState===1&&Bt.send(Ft)},at={url:Gt,no:0,why:"",last:0,first:0,get ok(){return ie&&at.no<3},up:()=>{ie||(ie=!0,mt())},drop:()=>{clearInterval(z);const Ft=Bt;if(Bt=null,ie&&(ie=!1,mt()),Ft){Ft.onopen=Ft.onmessage=Ft.onclose=Ft.onerror=null;try{Ft.close()}catch{}}te||(clearTimeout(be),be=setTimeout(Tt,Math.min(15e3,700*1.8**he++)*(.7+Math.random()*.6)))},send:(Ft,Nt)=>{const ne=At?Nt:Ft;ie&&ne&&B(ne)},wake:Ft=>{Bt&&(Ft>4e3||Date.now()-O>25e3)&&at.drop(),Bt||(he=0,Tt())},close:()=>{te=!0,clearTimeout(be),at.drop()}},lt=(At?_:g)(Q,ht),Tt=()=>{if(clearTimeout(be),!(te||Bt)){try{Bt=At?new WebSocket(Gt,"mqtt"):new WebSocket(Gt)}catch{Bt=null,at.drop();return}Bt.binaryType="arraybuffer",O=Date.now(),at.no=0,Bt.onopen=()=>{lt.hello(B),lt.ready&&at.up()},Bt.onmessage=Ft=>{O=Date.now(),he=0,lt.read(Ft.data,at,B)},Bt.onclose=Bt.onerror=at.drop,clearInterval(z),z=setInterval(()=>{const Ft=Date.now()-O;Ft>(ie?36e3:9e3)?at.drop():ie&&Ft>14e3&&lt.ping(B)},5e3)}};return Tt(),at};let T=[],G=null,L=0,Y=null,Z=null,D="",J=0,xt=null;const $=new Map,Lt=()=>T.filter(st=>st.ok).length,Et=async(st,Q,ht,mt)=>{Zt();const At=++L;Y=Q,Z=ht||(()=>{}),D=mt||h(r(5)),J=Date.now()%1e9*10,$.clear();const Gt=await crypto.subtle.importKey("raw",e.encode("fifth-empire "+st),"PBKDF2",!1,["deriveBits"]),Bt=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:e.encode("fifth-empire online 1"),iterations:6e4},Gt,384)),ie=await crypto.subtle.importKey("raw",Bt.slice(0,32),"AES-GCM",!1,["encrypt","decrypt"]);if(At!==L)return;G=ie;const he=h(Bt.slice(32)),te=(be,z)=>Xt(be,At,z);xt=[g(he,te),_(he,te)],T=x.map(be=>C(be,he,te,()=>{At===L&&Z(Lt())}))},Xt=async(st,Q,ht)=>{if(Q!==L||st.length<30||st.length>2e4)return;const mt=st.slice(0,12),At=h(mt),Gt=$.get(At);if(Gt){Gt===2&&(ht.last=Date.now());return}if($.set(At,3),$.size>500)for(const ie of[...$.keys()].slice(0,200))$.delete(ie);let Bt;try{Bt=JSON.parse(s.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:mt},G,st.slice(12))))}catch{return}Q!==L||!Bt||typeof Bt!="object"||typeof Bt.f!="string"||Bt.f===D||typeof Bt.n!="number"||($.set(At,2),ht.last=Date.now(),ht.first++,Y(Bt))},Ht=()=>{const st=Date.now(),Q=T.filter(ht=>ht.ok&&st-ht.last<6e3).sort((ht,mt)=>mt.first-ht.first);if(T.some(ht=>ht.first>60))for(const ht of T)ht.first*=.5;return Q.length<3||J%8===0?T.filter(ht=>ht.ok):Q.slice(0,3)},se=async st=>{if(!G)return;const Q=L,ht=r(12),mt=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:ht},G,e.encode(JSON.stringify(Object.assign({f:D,n:++J},st)))));if(Q!==L)return;const At=f(ht,mt),Gt=Ht(),Bt=te=>te.url.includes("/mqtt");$.set(h(ht),1);const ie=Gt.some(te=>!Bt(te))?await xt[0].pack(At):null,he=Gt.some(Bt)?await xt[1].pack(At):null;if(Q===L)for(const te of Gt)te.send(ie,he)},Zt=()=>{L++;for(const st of T)st.close();T=[],G=null,Y=null};let U=0;for(const st of["visibilitychange","online","pageshow"])addEventListener(st,()=>{if(document.hidden){U=U||Date.now();return}const Q=U?Date.now()-U:0;U=0;for(const ht of T)ht.wake(Q)});return{CAN:a,code:i,tidy:d,open:Et,send:se,close:Zt,up:Lt,sign:E,get me(){return D},get lines(){return T},RELAYS:x}})();return(()=>{const x=u=>o.querySelector(u),t=u=>u.figs?u.figs:u.sides.some(m=>[0,1].every(P=>m.some(F=>E(p(F,u.view||{}).owner)===P)))||Math.min(innerWidth,innerHeight)<600?230:300,e=[1,2,5,10,25,50,100,200,500,1e3],s={engine:"catapult",mounted:"rider",knight:"guard",camel:"scout",gunner:"crossbow",ballista:"catapult"},a={spear:0,pike:0,shield:0,sword:0,levy:0,axe:0,javelin:0,guard:2,banner:2,elephant:0,colossus:0,shag:0,archer:1,crossbow:1,sling:1,catapult:3,scout:4,harcher:4,rider:4,lancer:4,general:5,redrider:4,windrider:4,legion:0,blackcoat:0,whitecoat:0,hammer:0,greyfur:0,ironelephant:0,goldbow:1,dawnguard:2},h={colossus:0,shag:0,ironelephant:.5,elephant:1,legion:1.5,hammer:1.7,shield:2,whitecoat:2.5,blackcoat:5.5,greyfur:5.7,pike:3,spear:4,sword:5,axe:6,javelin:7,levy:8};let o=null,r=null,n=null,i=null,d=0,f=0;const p=(u,m)=>u.troops?{id:u.army,owner:u.owner,look:u.people,name:u.name,gen:u.gen,troops:u.troops,spirit:u.spirit,exp:u.exp,food:u.hungry?0:9,tired:u.tired}:typeof u.army=="object"&&u.army?u.army:(m&&m.armies||[]).find(P=>P.id===u.army)||u.data||{id:u.army,troops:{}},A=(u,m)=>{const P=typeof TROOPS<"u"&&TROOPS[u]||typeof Lands<"u"&&Lands.troops&&Lands.troops[u];let F=P&&P.unit||u;return u==="guard"&&P&&(F="rider"),F=s[F]||F,a[F]===void 0?"spear":F},E=(u,m)=>u===0||u==="p0"?0:u===1||u==="p1"?1:-1,g=(u,m,P)=>{const F=E(u.owner,m),R=m&&m.sides&&m.sides[u.owner];if(F>=0)return F===P?"you":"friend";const K=u.look||R&&(R.look||R.id)||u.owner;return qe[K]?K:R&&R.kind==="raiders"?"raiders":"town"},w=u=>u==="colossus"||u==="shag"||u==="elephant"||u==="ironelephant"||u==="catapult",M=u=>Object.entries(u.troops||{}).reduce((m,[P,F])=>m+(w(A(P))?0:F),0),_=u=>{let m=0;for(const F of u.sides)for(const R of F)m+=M(p(R,u.view||{}));const P=t(u);return e.find(F=>m/F<=P)||1e3},C=(u,m,P)=>{const F=m&&m.sides&&m.sides[u.owner],R=u.lv?u.lv[P]:F&&F.lv&&F.lv[P];return R&&typeof levelOf=="function"?levelOf(R):1},T=(u,m,P)=>{const F=[];for(const R of Object.keys(u.troops||{})){const K=u.troops[R]|0;if(K<=0)continue;const X=A(R,P),N=X==="elephant"||X==="ironelephant"?Math.max(1,m*.28):X==="catapult"?Math.max(1,m/12):w(X)?1:m,et=Pt[X].men;let pt=Math.max(1,Math.round(K/N));w(X)&&(pt=Math.min(pt,5));const it=Math.ceil(pt/et-.2)||1;let St=Math.min(pt,it*et),kt=K;for(let It=0;It<it;It++){const Kt=Math.min(et,Math.ceil(St/(it-It))),oe=It===it-1?kt:Math.round(K*Kt/Math.min(pt,it*et));St-=Kt,kt-=oe,Kt>0&&F.push({t:X,troop:R,n:Kt,real:Math.max(0,oe),lv:C(u,P,R),pw:X==="elephant"||X==="ironelephant"?ot(K/(pt*N),.45,1.6):1})}}return F.sort((R,K)=>(h[R.t]===void 0?9:h[R.t])-(h[K.t]===void 0?9:h[K.t]))},G=(u,m,P,F)=>{const R=(N,et)=>!m.has(N+et*9),K=(N,et,pt)=>{for(const it of et)for(const St of pt)if(R(St,it))return m.add(St+it*9),N.c=St,N.r=it,!0;return!1},X=[3,2,4,1,5,0,6];for(const N of u){const et=a[N.t];let pt;et===4?pt=K(N,[0,1,2],F)||K(N,[2,3],P):et===1?pt=K(N,[1,2],P.filter(it=>it>0&&it<6))||K(N,[2,3],X):et===2?pt=K(N,[1,2,3],P):et===3?pt=K(N,[2,3],P):et===5?pt=K(N,[2,3],P):pt=K(N,[0],P.filter(it=>it>0&&it<6))||K(N,[1,2],P),pt||(pt=K(N,[0,1,2,3],X)),pt||(N.late=1)}},L=(u,m)=>{const P=typeof u.land=="string"?u.land:Array.isArray(u.land)?u.land.join(""):u.land&&u.land.cells||".",F=u.land&&P.length===9?P[0]:P[P.length>>1]||".",R=it=>[...P].filter(St=>St===it).length,K=u.season===3||u.weather==="snow",X={seed:Y(String(u.id))%9973},N=u.weather;let et=u.night?"night":N==="snow"?"snow":N==="rain"?"rain":N==="dust"?"dust":F==="d"?"dunes":F==="s"?"steppe":u.hour!==void 0&&u.hour<8?"dawn":u.hour>16?"dusk":F==="g"||F==="w"?"plain":["plain","steppe","dusk"][X.seed%3];X.green=F==="g"?1:R("g")>1?.5:0,X.high=F==="m"||F==="x"?2:F==="h"?1.5:R("h")+R("m")>2?1.25:1;const pt=X.seed;return F==="h"||F==="d"?X.hill=[{x:pt%2?-9:10,z:pt%3?-4:3,r:17,h:F==="d"?2.6:3.4},{x:pt%2?19:-20,z:pt%5-12,r:13,h:2.4}]:pt%3===0&&!u.town&&(X.hill=[{x:pt%2?13:-13,z:-2,r:14,h:2}]),(u.pass||F==="x"||F==="m")&&(X.pass=17,X.hill=null),u.river&&!u.town&&(X.river=[{x:0,z:0,r:60,rz:3.6}],X.ford=[{x:-13,z:0,r:5.5,rz:5},{x:12,z:0,r:6,rz:5}],X.hill=null),(F==="w"||R("w")>2)&&(X.wood=[{x:-20,z:-4,r:8},{x:21,z:3,r:8}]),pt%4===1&&!u.town&&(X.ruin=1),u.night&&(X.night=1,X.fire=[{x:-13,z:2},{x:13,z:-3}]),X.glow=u.night?[{x:4,z:39,r:13},{x:-3,z:-39,r:13}]:[{x:-9,z:40,r:15},{x:14,z:38.5,r:12},{x:8,z:-40,r:15},{x:-15,z:-38,r:12}],{look:et,land:X}},Y=u=>{let m=7;for(let P=0;P<u.length;P++)m=Math.imul(m^u.charCodeAt(P),1540483477)>>>0;return m^m>>>13},Z=(u,m)=>{const P=m.view||{},F=P.date||{},R=Object.assign({season:F.season,hour:P.clock===void 0?void 0:P.clock/60},u),K=R.sides.map(Ot=>Ot.some(qt=>qt.from===8||qt.garrison));R.wall&&!(R.town&&R.town.wall)&&(R.town={wall:K[0]||K[1]?R.wall:0});const X=m.who|0,N={id:R.id,me:X,view:P,scale:_(Object.assign({view:P},R)),armies:[],later:[],plan:[[],[]]};let et=R.mySide>=0&&R.mine?R.mySide:R.sides.findIndex(Ot=>Ot.some(qt=>E(p(qt,P).owner)===X));et<0&&(et=R.sides.findIndex(Ot=>Ot.some(qt=>E(p(qt,P).owner)>=0))),et<0&&(et=0),N.flip=et;const pt=L(R,P);N.look=pt.look,N.land=pt.land,N.town=R.town||null;const it=[0,1].map(Ot=>(R.sides[Ot?1-et:et]||[]).map((qt,Qe)=>{const Yt=p(qt,P);return{a:Yt,sd:Ot,j:Qe,nr:E(Yt.owner),from:qt.from===void 0?Ot?0:4:qt.from,late:qt.late||0,hidden:!!qt.hidden,garrison:!!qt.garrison||qt.from===8}}));it[0].sort((Ot,qt)=>(Ot.nr<0?9:Ot.nr)-(qt.nr<0?9:qt.nr)||Ot.j-qt.j);const St=it[0].find(Ot=>!Ot.late)||it[0][0],kt=St?St.from:4;N.looks=["you","friend","town","raiders"];const It=[];for(const Ot of it[0])Ot.slot=Ot.nr===X?0:1,Ot.nr<0&&(N.looks[1]=g(Ot.a,P,X),Ot.slot=1);for(const Ot of it[1]){const qt=g(Ot.a,P,X);It.includes(qt)||It.push(qt),Ot.slot=2+Math.min(1,It.indexOf(qt))}It.slice(0,2).forEach((Ot,qt)=>{N.looks[2+qt]=Ot}),it[1].length&&!it[1].some(Ot=>!Ot.late)&&(it[1][0].late=0),it[0].length&&St&&(St.late=0);let Kt=1;const oe=[new Set,new Set],le=[0,m.level===void 0?2:m.level];for(const Ot of[0,1]){const qt=it[Ot].filter(Yt=>!Yt.late),Qe=Ot===0&&qt.length>1;for(const Yt of it[Ot]){const ts=T(Yt.a,N.scale,P);Yt.a.gen&&M(Yt.a)>=N.scale*12&&ts.push({t:"general",n:Math.min(4,2+ts.length/4|0),real:0}),Yt.men=M(Yt.a),Yt.at=null;const ms=((Yt.from-kt)%8+8)%8,Ks=Ot===0?ms===2?"left":ms===6?"right":ms>=3&&ms<=5?"far":"back":ms===2?"left":ms===6?"right":ms===0||ms===1||ms===7?Yt===it[1][0]?"back":"far":"back";for(const Ie of ts){const Xe=N.looks[Yt.slot];Ie.lv>2&&qe[Xe+"2"]&&(Ie.lk=Xe+(Ie.lv>4?"3":"2"))}const ta=Math.round((55+(Yt.a.spirit===void 0?70:Yt.a.spirit)*.62)*(Yt.a.food!==void 0&&Yt.a.food<1?.82:1)*(Yt.a.tired?.93:1)),ea=Math.min(3,Math.floor((Yt.a.exp||0)/25));for(const Ie of ts)Object.assign(Ie,{i:Kt++,own:Yt.nr>=0?Yt.nr:void 0,slot:Yt.slot,heart:ta,v:ea,army:Yt.a.id,o:"advance",sd:Ot});Yt.Q=ts,N.armies.push(Yt);const sa=N.land.wall&&Ot===N.town.side;if(Yt.hidden&&ts.length)Yt.at="hid",N.land.wood=N.land.wood||[{x:-20,z:Ot?-6:4,r:8},{x:21,z:Ot?4:-6,r:8}],N.land.hill=null,ts.forEach((Ie,Xe)=>{const fs=N.land.wood[Xe%2^(Ot&&Xe>3?1:0)],Ls=Xe>>1;Ie.at=[fs.x+(Ls%2?3.4:-2.4),fs.z+(Ls>>1)*4.4-3,fs.x>0?-Math.PI/2:Math.PI/2],Ie.hid=1,Ie.o="hold",Ie.c=Xe%7,Ie.r=0}),N.plan[Ot].push(...ts);else if(Yt.late||Ks!=="back"&&Yt!==St&&!(Ot===1&&Yt===it[1].find(Ie=>!Ie.late))){const Ie=Math.min(7,Math.max(3,ts.length));ts.slice(0,14).forEach((Xe,fs)=>{Xe.c=3+(fs%5%2?1:-1)*(fs%5+1>>1),Xe.r=fs/5|0}),N.later.push({t:Math.max(9,Math.min(80,Yt.late||16)),side:Ot,at:Ks,own:Yt.nr>=0?Yt.nr:void 0,name:Yt.a.name,squads:ts.slice(0,14)}),Yt.at=Ks}else{const Ie=qt.indexOf(Yt),Xe=Qe?Ie===0?[4,5,3,6,2,1,0]:[2,1,3,0,4,5,6]:[3,2,4,1,5,0,6];G(ts,oe[Ot],Xe,Qe?Ie===0?[6,5,0]:[0,1,6]:[0,6]);const fs=ts.filter(Ls=>Ls.late);N.plan[Ot].push(...ts.filter(Ls=>!Ls.late)),fs.length&&N.later.push({t:24,side:Ot,at:"back",own:Yt.nr>=0?Yt.nr:void 0,more:1,squads:fs.slice(0,14).map((Ls,aa)=>Object.assign(Ls,{c:3+(aa%5%2?1:-1)*(aa%5+1>>1),r:aa/5|0}))})}}}if(R.town&&R.town.wall){const Ot=K[et]||R.town.ours;N.land.wall=[{z:Ot?11:-11,side:Ot?0:1,gate:R.town.wall>1?[-12,12]:[0],k:R.town.wall>1?"stone":"wood"}],N.land.hill=N.land.pass=null,N.land.river=null;const qt=Ot?0:1;for(const Qe of N.plan[qt])!Pt[Qe.t].horse&&Qe.r===0&&(Qe.o="guard")}return N.brain=le,N.seed=Y(String(R.id)+"|"+N.scale)&2147483647,N},D={fwd:"M12 20V5M6 11l6-6 6 6",hold:"M5 6h14v5c0 5-3.5 8-7 9.5C8.500 19 5 16 5 11z",left:"M18 20v-7c0-4-3-6-6-6H6M10 3 6 7l4 4",right:"M6 20v-7c0-4 3-6 6-6h6M14 3l4 4-4 4",back:"M12 4v15M6 13l6 6 6-6",all:"M4 18V9M9.300 18V6M14.700 18V6M20 18V9",wait:"M7 4h10M7 20h10M8 4c0 5 8 6 8 8s-8 3-8 8M16 4c0 5-8 6-8 8s8 3 8 8",swap:"M5 8h13l-4-4M19 16H6l4 4",pause:"M8 5v14M16 5v14",play:"M8 5l10 7-10 7z",fast:"M5 6l7 6-7 6zM12 6l7 6-7 6z",eye:"M3 12c3-5 6-7 9-7s6 2 9 7c-3 5-6 7-9 7s-6-2-9-7zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 1 0 0-5",snd:"M4 9h4l5-4v14l-5-4H4zM16.500 9c1.500 2 1.500 4 0 6",mute:"M4 9h4l5-4v14l-5-4H4zM17 9l4 6",bait:"M5 5h14M12 8v12M7 15l5 5 5-5",now:"M13 3 6 13h5l-1 8 7-10h-5z",meet:"M3 12h6M21 12h-6M6 9l3 3-3 3M18 9l-3 3 3 3M12 5v14",norm:"M7 7h10v10H7z",wide:"M3 9.500h18v5H3z",deep:"M9 3h6v18H9z",aim:"M12 4v4M12 16v4M4 12h4M16 12h4M12 11v2",cry:"M7 21V4M7 4h11l-3 4 3 4H7"},J=u=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${D[u].replace(/(\d)\.(\d)00/g,"$1.$2")}"/></svg>`,xt=(u,m,P,F="")=>`<button id="${u}" class="${F}" type="button">${J(m)}<span>${P}</span></button>`,$=()=>{o=document.createElement("div"),o.id="fieldroot",o.innerHTML='<canvas id="f_gl"></canvas><canvas id="f_ov"></canvas><div id="f_top"><div class="f_side"><b id="f_a"></b><i><u id="f_ab"></u></i></div><div id="f_mid"></div><div class="f_side f_r"><b id="f_b"></b><i><u id="f_bb"></u></i></div></div><div id="f_tools"></div><div id="f_say"></div><div id="f_bar"></div><div id="f_card" hidden></div>',document.body.append(o),r=new Ps(x("#f_gl"),x("#f_ov")),Lt(),at()},Lt=()=>{if(!r)return;const u=o.clientWidth,m=o.clientHeight;u&&m&&(r.w!==u||r.h!==m)&&(r.size(u,m),i&&(i.fit=1))},Et=u=>{const m=new Set(["arrow","bolt","jav","pebble","stone","catapult","elephant","shag","colossus","rock","bush","tuft","tree","pine","bare","crag","hut","tent","ruin","cart","pole0","pole1","pole2","pole3","stake"]),P=u.armies.flatMap(K=>K.Q.map(X=>(Pt[X.t]||{}).elite?X.t:(X.lk||u.looks[X.slot])+"_"+X.t).concat(K.Q.some(X=>X.t==="general")?[u.looks[K.slot]+"_rider"]:[])),F=u.armies.flatMap(K=>K.Q.map(X=>X.t));for(const K of["catapult","elephant","shag","colossus","stone"])!F.includes(K)&&!(K==="stone"&&F.includes("catapult"))&&m.delete(K);for(const K of P)m.add(K);const R=/^(wall|gate|door|planks|pali|torch|hearth)/;return K=>m.has(K)||R.test(K)&&!!(u.land.wall||u.land.fire||u.land.night)},Xt=u=>{const m=r.R,P=u.looks.join()+u.armies.map(F=>F.Q.map(R=>(R.lk||"")+R.t).join()).join();if(Ht.key!==P){Ht.key=P;const F=m.gl;for(const R in m.models){const K=m.models[R];for(const X of[K,K.lo,K.hi])X&&F.deleteVertexArray(X.vao)}m.models={},m.want=Et(u),Us=u.looks,Ms(m)}r.looks=u.looks,m.pal=qs(u.looks),r.camps=[0,2],r.key=null,r.parts.length=r.rings.length=r.texts.length=0,r.doors={},r.look(u.look,u.land)},Ht={key:""},se=u=>(u=Math.round(u),u>=1e4?String(u).replace(/(\d)(?=(\d{3})+$)/g,"$1\u202F"):String(u)),Zt=(u,m)=>{let P=0;for(const F of n?n.sq:[])F.side===u&&F.real&&(m===void 0||F.own===m)&&(P+=F.real*F.men.reduce((R,K)=>R+(K.dead||K.fled?0:1),0)/F.n0);for(const F of n?n.later:[])if(F.side===u)for(const R of F.squads)P+=R.real;return P},U=()=>{const u=Zt(0),m=Zt(1);i.a0||(i.a0=u||1,i.b0=m||1),x("#f_a").textContent=se(u),x("#f_b").textContent=se(m),x("#f_ab").style.width=Math.max(2,100*u/i.a0)+"%",x("#f_bb").style.width=Math.max(2,100*m/i.b0)+"%"},st=(u,m=3200)=>{const P=x("#f_say");P.textContent=u,P.classList.add("on"),clearTimeout(i.sayT),i.sayT=setTimeout(()=>P.classList.remove("on"),m)},Q=()=>{const u=i.on&&!i.co;x("#f_tools").innerHTML=(i.on&&i.free?`<button id="f_fol" type="button" class="on" aria-label="${tr("Back to the fight")}">${J("aim")}</button>`:"")+(i.on?`<button id="f_eye" type="button" aria-label="${tr("View")}">${J("eye")}</button>`:"")+(u?`<button id="f_pause" type="button" aria-label="${tr("Pause")}">${J(i.paused?"play":"pause")}</button><button id="f_fast" type="button" class="${i.speed>1?"on":""}" aria-label="${tr("Faster")}">${i.speed>1?`<b>${i.speed}x</b>`:J("fast")}</button>`:"")+`<button id="f_snd" type="button" aria-label="${tr("Sound")}">${J(Te.on?"snd":"mute")}</button>`;const m=(P,F)=>{const R=x(P);R&&(R.onclick=F)};m("#f_eye",()=>{i.eye=(i.eye+1)%3,i.free=0,st(tr(["The whole field","Behind your men","In the middle of it"][i.eye]),1200)}),m("#f_pause",()=>{i.paused=!i.paused,Q()}),m("#f_fast",()=>{i.speed=i.speed===1?2:i.speed===2?4:1,Q()}),m("#f_fol",()=>{i.free=0,Q()}),m("#f_snd",P=>{P&&P.stopPropagation&&P.stopPropagation();const F=typeof Mem<"u"?Mem:null;F?(F.vol?(F.was=F.vol,F.vol=0):F.vol=F.was||4,F.keep&&F.keep(),Te.on=!!F.vol):Te.on=!Te.on,Te.wake(),Q()})},ht=u=>u&&u.side===0&&u.n&&u.state==="ok"&&(u.own===i.me||u.own===void 0&&!i.X.armies.some(m=>m.nr===i.me)&&!i.watch),mt=/^(reserve|guard|[tm]?(advance|flankl|flankr)|hold|bait)$/,At={advance:"attack",hold:"hold",guard:"guards the wall",bait:"gives way",flankl:"go around, left",flankr:"go around, right"},Gt=u=>{if(u==="reserve")return["advance","t"];const m=/^([tm])(advance|flankl|flankr)$/.exec(u||"");return m?[m[2],m[1]]:[u||"advance",""]},Bt=u=>{const[m,P]=Gt(u);return tr(At[m]||"attack")+(P?", "+tr(P==="t"?"when you say so":"when the lines meet"):"")},ie=u=>{const[m,P]=Gt(u),F=m.startsWith("flank");return tr(P==="t"?"They wait. Touch them during the battle, or send the whole reserve.":P==="m"?F?"They wait until the lines meet, then they come from the side.":"They wait until the lines meet, then they go in fresh.":m==="hold"||m==="guard"?"They stand still and take less harm. They help a neighbour who is losing.":m==="bait"?"They hold, then step back on purpose. The enemy walks in between your other squads.":F?"A wide way round, then into the side or the back.":"Forward, against whoever stands in front of them.")},he=u=>{const m=(Pt[u.t].bad||[]).filter(P=>a[P]!==void 0&&!Pt[P].skillOnly).slice(0,3);return`<p class="f_name"><b>${tr(Pt[u.t].name)}</b> ~${se(Math.round(u.real/10)*10||u.real)} <em>${tr("the enemy")}</em></p><p class="f_tip">${m.length?TX`Good against them: ${m.map(P=>tr(Pt[P].name).toLowerCase()).join(", ")}.`:tr("No easy answer to these men. Come from the side.")}</p>`},te=()=>{const u=x("#f_bar"),m=i.sel;let P="";if(i.phase==="place"){const F=m;if(i.foe)P=he(i.foe)+`<button id="f_go" type="button">${tr("To battle")}</button>`;else if(F){const[R,K]=Gt(F.o),X=xs(F.t),N=R==="hold"||R==="bait"||R==="guard",et=(pt,it,St,kt,It="")=>xt(pt,it,tr(St),(kt?"on ":"")+It);P=`<p class="f_name"><b>${tr(Pt[F.t].name)}</b> ${se(F.real)} <em>${Bt(F.o)}</em></p><p class="f_tip">${ie(F.o)}</p><div class="f_row">${et("w_advance","fwd","Attack",R==="advance")+et("w_hold","hold","Hold",R==="hold"||R==="guard")+(X?et("w_bait","bait","Give way",R==="bait"):"")+et("w_flankl","left","Around",R==="flankl")+et("w_flankr","right","Around",R==="flankr")}</div><div class="f_row f_thin">${et("n_","now","Now",!K,N?"off":"")+et("n_t","wait","When I say so",K==="t",N?"off":"")+et("n_m","meet","Lines meet",K==="m",N?"off":"")}</div>${X?`<div class="f_row f_thin">${et("s_","norm","Square",!F.f)+et("s_w","wide","Wide",F.f==="w")+et("s_d","deep","Deep",F.f==="d")}</div>`:""}`}else P=`<p class="f_name">${i.ready?tr("Waiting for your friend"):tr("Touch a squad to give it an order. Drag it to move it. Touch the enemy to see who he is.")}</p><button id="f_go" type="button" ${i.ready?"disabled":""}>${tr("To battle")}</button>`}else if(i.phase==="fight"){const F=n.side[0],R=n.sq.filter(N=>ht(N)&&N.o==="reserve"&&!N.meet).length,K=F.skill&&ce[F.skill],X=K&&F.cmd&&!F.fallen;P=m&&ht(m)?`<p class="f_name"><b>${tr(m.u.name||Pt[m.t].name)}</b> ${se(m.real*m.n/m.n0)} <em>${tr(m.mark?"attack that one":{advance:"attack",hold:"hold",flank:"go around",reserve:"wait"}[m.o]||"attack")}</em></p><div class="f_row">${xt("o_advance","fwd",tr("Attack"))+xt("o_hold","hold",tr("Hold"))+xt("o_flankl","left",tr("Around"))+xt("o_flankr","right",tr("Around"))+xt(n.canSwap(m)?"o_swap":"o_pull",n.canSwap(m)?"swap":"back",tr(n.canSwap(m)?"Relieve":"Step back"),n.canPull(m)?"":"off")}</div>`:(R?`<button id="a_res" class="f_res" type="button">${R>1?TX`Send the ${R} waiting squads`:tr("Send the waiting squad")}</button>`:"")+`<div class="f_row">${xt("a_advance","all",tr("All attack"))+xt("a_hold","hold",tr("All hold"))+xt("a_back","back",tr("Fall back"),F.backed?"off":"")+(K?xt("a_skill","cry",X&&F.cd>0?Math.ceil(F.cd)+" s":tr(K.name),X&&F.cd<=0?"hot":"off"):"")}</div>`}if(u.innerHTML!==P&&i.barH!==P){i.barH=P,u.innerHTML=P;for(const F of u.querySelectorAll("button"))F.onclick=()=>{Te.wake(),be(F.id)}}},be=u=>{if(u==="f_go"){c();return}const m=u.slice(2),P=i.sel;if(i.phase==="place"){if(P){const[F,R]=Gt(P.o);if(u[0]==="w"){const K=m==="hold"||m==="bait";P.o=K?m:R+m}else if(u[0]==="n"){if(F==="hold"||F==="bait"||F==="guard")return;P.o=m+F}else u[0]==="s"&&(P.f=m,vt());P.o==="tadvance"&&(P.o="reserve"),Te.play("place"),i.barH="",te(),z()}return}u[0]==="a"?O(["all",0,m]):P&&O([m==="pull"||m==="swap"?m:"o",P.id,m]),Te.play("shout"),m!=="pull"&&(i.sel=null),te()},z=()=>{i.path=null;const u=i.sel;if(!u||u.at||i.phase!=="place")return;const[m,P]=Gt(u.o),[F,R]=Tt(u.c,u.r);if(m==="hold"||m==="guard")return;if(m==="bait"){i.path=[[F,R],[F,R+dt.pull[0]]];return}const K=re(),X=K.sq.find(N=>N.side===0&&N.troop===u.troop&&Math.abs(N.x0-F)<.1&&Math.abs(N.z0-R)<.1);if(X)if(P&&K.release(X),K.step(1/30),X.wp&&m!=="advance")i.path=[[F,R],...X.wp.map(N=>[N.x,N.z])];else{const N=X.tgt;i.path=[[F,R],N?[N.cx,N.cz]:[F,-dt.gap]]}},O=u=>{i.co?i.mineQ.push(u):B(u,i.me)},B=(u,m)=>{const[P,F,R]=u,K=n.sq[F],X=N=>N.side===0&&N.n&&N.state==="ok"&&(i.X.armies.some(et=>et.nr===m)?N.own===m:N.own===void 0);if(P==="all"){if(R==="skill"){if(n.ready(0)){const N=n.side[0].skill;n.skill(0),st(tr(ce[N].shout),1800)}return}if(R==="res"){for(const N of n.sq)X(N)&&N.o==="reserve"&&!N.meet&&n.release(N);return}if(R==="back"){n.fallBack(0);return}for(const N of n.sq)if(X(N)&&!N.u.fort&&!(N.hid&&R==="advance")){if(R==="hold"&&a[N.t]===4&&N.eng>.2)continue;n.order(N,R)}return}!K||!X(K)||(P==="pull"?n.pull(K):P==="swap"?n.swap(K)||n.pull(K):P==="at"?n.attack(K,n.sq[R]):["advance","hold","flankl","flankr","reserve"].includes(R)&&n.order(K,R))},at=()=>{const u=x("#f_ov"),m=new Map;let P=0,F=0,R=0,K=0;const X=(it,St)=>{let kt=null,It=40;for(const Kt of i.X.plan[0]){if(Kt.at||Kt.own!==i.me&&i.X.armies.some(Qe=>Qe.nr===i.me))continue;const[oe,le]=Tt(Kt.c,Kt.r),Ot=r.px(oe,1.4,le),qt=Math.hypot(Ot[0]-it,Ot[1]-St);qt<It&&(It=qt,kt=Kt)}return kt};let N=null;const et=()=>{const[it,St]=[...m.values()];return[Math.hypot(it.x-St.x,it.y-St.y),Math.atan2(it.y-St.y,it.x-St.x)]};u.addEventListener("pointerdown",it=>{Te.wake(),m.set(it.pointerId,{x:it.clientX,y:it.clientY});try{u.setPointerCapture(it.pointerId)}catch{}m.size===1&&(P=0,K=performance.now(),N=i&&i.phase==="place"&&!i.ready?X(it.clientX,it.clientY):null),m.size===2&&(N=null,i&&(i.drag=null),[F,R]=et(),P=99)}),u.addEventListener("pointermove",it=>{const St=m.get(it.pointerId);if(!St||!i||!r.cam)return;const kt=it.clientX-St.x,It=it.clientY-St.y;if(St.x=it.clientX,St.y=it.clientY,P+=Math.abs(kt)+Math.abs(It),P<9)return;if(N&&m.size===1){i.drag||(i.sel=N,i.foe=null,i.path=null,te()),i.drag=Ft(it.clientX,it.clientY-18)||i.drag||[N.c,N.r];return}const Kt=lt();if(m.size===2){const[oe,le]=et();Kt.d=ot(Kt.d*F/Math.max(20,oe),12,95),Kt.yaw+=ee(le-R),F=oe,R=le}else{const oe=Kt.d/r.h*1.15,le=Math.sin(Kt.yaw),Ot=Math.cos(Kt.yaw);it.shiftKey||it.buttons===2?(Kt.yaw-=kt*.006,Kt.pitch=ot(Kt.pitch+It*.004,.16,1.25)):(Kt.T[0]=ot(Kt.T[0]-(kt*Ot+It*le*1.4)*oe,-34,34),Kt.T[2]=ot(Kt.T[2]-(It*Ot*1.4-kt*le)*oe,-48,48))}r.goal=Kt,r.cs=14});const pt=it=>{const St=m.get(it.pointerId);if(m.delete(it.pointerId),N&&i&&i.drag){const kt=i.drag;i.drag=null,it.type==="pointerup"&&(Nt(N,kt[0],kt[1]),i.sel=null,i.barH="",te()),N=null;return}N=null,St&&P<9&&performance.now()-K<900&&i&&ne(St.x,St.y)};u.addEventListener("pointerup",pt),u.addEventListener("pointercancel",it=>{m.delete(it.pointerId),N=null,i&&(i.drag=null)}),u.addEventListener("contextmenu",it=>it.preventDefault()),u.addEventListener("wheel",it=>{if(it.preventDefault(),i&&r.cam){const St=lt();St.d=ot(St.d*Math.exp(it.deltaY*.0012),12,95),r.goal=St,r.cs=9}},{passive:!1})},lt=()=>{i.free=1;const u=r.goal||r.cam;return{T:u.T.slice(),yaw:u.yaw,pitch:u.pitch,d:u.d,fov:u.fov,ox:0,oy:0}},Tt=(u,m)=>Je(0,u,m),Ft=(u,m)=>{const P=r.ground(u,m);if(!P)return null;const F=Math.round(P[0]/dt.cw+3),R=Math.floor((P[1]-dt.gap)/dt.cd);return F>=0&&F<dt.cols&&R>=0&&R<dt.rows?[F,R]:null},Nt=(u,m,P)=>{const F=i.X.plan[0].find(R=>R!==u&&!R.at&&R.c===m&&R.r===P);return F&&F.own!==u.own?!1:(F&&(F.c=u.c,F.r=u.r),u.c=m,u.r=P,vt(),Te.play("place"),!0)},ne=(u,m)=>{if(i.phase==="place"&&!i.ready){let R=null,K=34;for(const N of i.X.plan[0]){if(N.own!==i.me&&i.X.armies.some(kt=>kt.nr===i.me)||N.at)continue;const[et,pt]=Tt(N.c,N.r),it=r.px(et,1.4,pt),St=Math.hypot(it[0]-u,it[1]-m);St<K&&(K=St,R=N)}const X=i.sel;if(X&&R!==X){const N=!R&&Ft(u,m);if(N&&Nt(X,N[0],N[1])){i.sel=null,i.path=null,te();return}}if(i.sel=R===X?null:R,i.foe=null,!R){let N=36;for(const et of n.sq)if(et.side&&et.n&&!et.hid&&!et.u.fort){const pt=r.px(et.cx,1.6,et.cz),it=Math.hypot(pt[0]-u,pt[1]-m);it<N&&(N=it,i.foe=et)}}(R||i.foe)&&Te.play("tap"),te(),z();return}if(i.phase!=="fight")return;let P=null,F=46;for(const R of n.sq){if(!R.n||R.state!=="ok"||R.hid&&R.side)continue;const K=r.px(R.cx,1.8,R.cz),X=Math.hypot(K[0]-u,K[1]-m-6)*(R.side||ht(R)?1:2);X<F&&(F=X,P=R)}P&&P.side&&i.sel&&ht(i.sel)?(O(["at",i.sel.id,P.id]),r.ring(5,P.cx,P.cz,4,[.85,.45,.3],1.2,.9),Te.play("shout"),i.sel=null):i.sel=P&&ht(P)&&P!==i.sel?P:null,i.sel&&Te.play("tap"),te()},re=u=>{const m=i.X,P=[0,1].map(F=>({squads:m.plan[F].map(R=>Object.assign({},R))}));return new Be({armies:P,land:m.land,seed:m.seed,auto:[!1,!0],brain:m.brain,mod:{later:m.later.map(F=>Object.assign({},F,{squads:F.squads.map(R=>Object.assign({},R))})),rain:m.look==="rain"?1:0,long:210}})},pe=()=>{for(const u of[0,1]){const m=n.sq.find(N=>N.side===u&&N.t==="general");if(!m)continue;let P=0,F=0,R=0,K=0;for(const N of n.sq)N.side===u&&N.real&&(P+=N.real,N.u.horse?F+=N.real:a[N.t]===1?R+=N.real:(N.t==="shield"||N.t==="pike"||N.t==="spear")&&(K+=N.real));m.u=Object.assign({},m.u,{cmd:1,lead:m.men[0]});const X=n.side[u];X.cmd=m,m.lead=m.men[0],X.skill=F>P*.5?"gallop":R>P*.4?"rain":K>P*.55?"wall":"rally"}},ve=()=>{for(const u of n.men)u.px=u.x,u.pz=u.z,u.pyaw=u.yaw},vt=()=>{n=re(),ve(),i.a0=0,U()},c=()=>{if(i.sel=null,i.co){i.ready=1,i.barH="",te(),gt();return}y()},y=()=>{n=re(),pe(),ve(),i.foe=i.path=i.drag=null,i.phase="fight",i.on=1,i.acc=0,i.free=0,i.sel=null,i.barH="",te(),Q(),U(),Te.play("roar"),i.seen={}},v=u=>{let m=0,P=0,F=0;for(const R of n.sq)if(R.n&&u(R)){const K=R.n*(1+R.eng*3);m+=R.cx*K,P+=R.cz*K,F+=K}return F?[m/F,P/F]:[0,0]},k=u=>{const m=r.w<r.h,P=m?.74:.52;if(r.cam||(r.cam={T:[0,0,22],yaw:.5,pitch:.16,d:26,fov:P,ox:0,oy:0}),i.phase==="place"){if(i.free)return;let X=14,N=28;for(const pt of i.X.plan[0])pt.at||(X=Math.max(X,Math.abs(pt.c-3)*dt.cw+4.5));const et=ot(X/(Math.tan(P/2)*r.w/r.h),40,92);r.goal={T:[0,0,m?15:17],yaw:0,pitch:m?.8:.62,d:et,fov:P,ox:0,oy:m?.06:.05},r.cs=i.fresh?1.6:4;return}if(i.cut&&i.cut.T>0){i.cut.T-=u;const[X,N]=i.cut.p;r.goal={T:[X*.85,1,N*.85],yaw:i.cut.yaw+.1*i.cut.T,pitch:.2,d:m?25:21,fov:m?.8:.6,ox:0,oy:0},r.cs=5;return}if(i.free)return;const F=v(X=>X.state==="ok"&&!X.hid),R=v(X=>X.side===0&&X.state==="ok"),K=i.eye;if(K===0){let X=12;for(const et of n.sq)et.n&&et.state==="ok"&&!(et.hid&&et.side)&&(X=Math.max(X,Math.abs(et.cx-F[0]*.5)+3.5));const N=ot(X/(Math.tan(P/2)*r.w/r.h),m?50:42,m?84:56);r.goal={T:[F[0]*.5,0,ot(F[1],-16,16)+(m?1:0)],yaw:0,pitch:m?.62:.42,d:N,fov:P,ox:0,oy:m?.1:.08},r.cs=1.6}else if(K===1)r.goal={T:[R[0]*.7,1,R[1]-7],yaw:.12,pitch:.25,d:m?31:27,fov:P,ox:0,oy:.05},r.cs=1.8;else{let X=null,N=-1;for(const et of n.sq)et.n&&et.state==="ok"&&et.eng+(et===i.film?.25:0)>N&&(N=et.eng+(et===i.film?.25:0),X=et);i.film=X,X&&(r.goal={T:[X.cx,1.4,X.cz],yaw:.5+Math.sin(r.t*.05)*.9,pitch:.17,d:m?17:14,fov:m?.8:.62,ox:0,oy:0},r.cs=1.3)}},b=u=>{for(const m of u)if(m.k==="arrive"){const P=i.X.later.find(K=>K.side===m.side&&K.at===m.at&&!K.shown)||{};P.shown=1;const F=m.own!==void 0&&m.own!==i.me,R=m.side?m.at==="far"?"The enemy comes from behind!":m.at==="back"?"The enemy gets help.":"The enemy comes from the side!":m.at==="back"?"Help is here.":m.at==="far"?F?"Your friend is behind them!":"Your men are behind them!":F?"Your friend comes from the side!":"Your men come from the side!";if(st(tr(R)),m.at!=="back"){const K=Math.atan2(m.x,m.z)+(m.at==="far"?-.35:.5);i.free||(i.cut={T:3.4,p:[m.x,m.z],yaw:K}),i.co||(i.slow=1.5)}Te.play("roar")}else m.k==="spring"&&!i.seen["s"+m.side]?(i.seen["s"+m.side]=1,st(tr(m.side?"An ambush!":"Your hidden men strike!")),!i.free&&!i.cut&&(i.cut={T:2.4,p:[m.x,m.z],yaw:m.x>0?.9:-.9}),i.co||(i.slow=1.1)):m.k==="collapse"?st(tr(m.side?"They give up the field.":"Your men give up the field.")):m.k==="gate"&&m.w==="down"?st(tr("The gate is down.")):m.k==="rout"&&m.s===i.sel&&(i.sel=null);i.cut&&i.cut.T<=0&&(i.cut=null)},S={0:[[0,5,0,-5],[-2.4,-2,0,-5.5,2.4,-2]],1:[[-2.5,5,2,0,-2.5,-5],[-4,0,4,0]],2:[[-4,3,-4,-3,0,1,4,-3,4,3]],3:[[-4,4,4,-4],[-4,4,4,4]],4:[[-4,3,0,-3,4,3]],5:[[-4,3,-4,-3,0,1,4,-3,4,3,-4,3]]},q=(u,m)=>{const P=i.phase==="place"?i.X.plan[0].map(R=>{const[K,X]=R.at||Tt(R.c,R.r);return{q:R,x:K,z:X,side:0,slot:R.slot,t:R.t,v:1,h:R.hid}}).concat(n.sq.filter(R=>R.side&&R.n&&!R.hid&&!R.u.fort).map(R=>({q:R,x:R.cx,z:R.cz,side:1,slot:R.slot,t:R.t,v:1}))):n.sq.filter(R=>R.n&&R.state==="ok"&&!R.u.fort&&!(R.hid&&R.side)).map(R=>({q:R,x:R.cx,z:R.cz,side:R.side,slot:R.slot,t:R.t,v:R.n/R.n0,c:ot(R.cour/Math.max(1,R.cour0),0,1),h:R.hid}));if(i.cut||i.phase==="end")return;const F=m.w<600?1:1.15;u.lineCap=u.lineJoin="round";for(const R of P){const K=Pt[R.t],X=m.px(R.x,(K.beast?7.5:K.horse?4.6:R.t==="colossus"?7.6:R.t==="banner"?6.2:3.7)+_t(m.land,R.x,R.z),R.z);if(X[2]<1||X[2]<24&&i.eye===2)continue;const N=qe[i.X.looks[R.slot]].c,et=R.q===i.sel||i.phase==="place"&&R.q===i.foe,pt=R.side===0&&(R.q.own===i.me||R.q.own===void 0),it=10*F,St=8*F,kt=X[0],It=X[1];u.globalAlpha=R.side||pt?.94:.8,u.fillStyle=N.P,u.strokeStyle=et?"#fff3d2":R.side?"rgba(10,8,8,.9)":pt?N.PL:"rgba(10,8,8,.9)",u.lineWidth=et?2.2:1.3,u.beginPath(),R.side?(u.moveTo(kt-it,It-St),u.lineTo(kt+it,It-St),u.lineTo(kt+it,It+St*.35),u.lineTo(kt,It+St*1.25),u.lineTo(kt-it,It+St*.35)):(u.moveTo(kt-it,It-St),u.lineTo(kt+it,It-St),u.lineTo(kt+it,It+St),u.lineTo(kt-it,It+St)),u.closePath(),u.fill(),u.stroke(),u.strokeStyle="#efe4c8",u.lineWidth=1.5*F;const Kt=R.side?It-1.5*F:It;if(K.beast||R.t==="colossus")u.beginPath(),u.arc(kt,Kt,3.6*F,0,6.3),u.stroke();else for(const oe of S[a[R.t]]||S[0]){u.beginPath();for(let le=0;le<oe.length;le+=2)le?u.lineTo(kt+oe[le]*F,Kt+oe[le+1]*F):u.moveTo(kt+oe[le]*F,Kt+oe[le+1]*F);u.stroke()}if(i.phase==="fight"){const oe=It+(R.side?St*1.25:St)+3;u.fillStyle="rgba(8,7,8,.75)",u.fillRect(kt-it,oe,it*2,3),u.fillStyle=R.c<.35?"#b04a2c":"#cbbd98",u.fillRect(kt-it,oe,it*2*R.v,3)}else if(!R.side){const[oe,le]=Gt(R.q.o),Ot=le==="m"?"meet":le==="t"?"reserve":oe;Ot&&Ot!=="advance"&&(u.fillStyle="#efe4c8",u.font=`600 ${11*F}px "Fifth Text", Georgia, serif`,u.textAlign="center",u.shadowColor="#000",u.shadowBlur=4,u.fillText(tr({hold:"hold",flankl:"\u21B0",flankr:"\u21B1",reserve:"wait",meet:"then",bait:"gives way"}[Ot]||""),kt,It+St+12),u.shadowBlur=0)}}u.globalAlpha=1},H=()=>{const u=[],m=i.sel;if(i.phase==="place"){for(let F=0;F<dt.rows;F++)for(let R=0;R<dt.cols;R++){const[K,X]=Tt(R,F),N=i.X.plan[0].find(et=>et.c===R&&et.r===F&&!et.at);u.push({x:K,z:X,s:dt.cw*.47,asp:dt.cd/dt.cw,k:1,c:i.drag&&i.drag[0]===R&&i.drag[1]===F||N&&N===m?[1,.93,.75]:[.72,.66,.52],a:i.drag&&i.drag[0]===R&&i.drag[1]===F?1:N&&N===m?.95:m?.34:.13})}const P=i.path;if(P&&!i.drag)for(let F=1,R=3;F<P.length&&u.length<70;F++){const K=P[F][0]-P[F-1][0],X=P[F][1]-P[F-1][1],N=Math.hypot(K,X)||1;for(;R<N;R+=2.6)u.push({x:P[F-1][0]+K/N*R,z:P[F-1][1]+X/N*R,s:.85,asp:1.2,r:Math.atan2(-K,-X),k:6,c:[1,.86,.55],a:.8});R-=N}}else if(m&&m.n){u.push({x:m.cx,z:m.cz,s:3.9,k:0,c:[.95,.88,.68],a:.8});const P=m.goal;if(P){const F=P.x-m.cx,R=P.z-m.cz,K=Math.hypot(F,R);if(K>7)for(let X=1;X<Math.min(9,K/3);X++)u.push({x:m.cx+F/K*(3+X*3),z:m.cz+R/K*(3+X*3),s:.8,asp:1.2,r:Math.atan2(-F,-R),k:6,c:[.95,.85,.6],a:.55})}}return u},I=()=>{for(const u of n.men)u.px=u.x,u.pz=u.z,u.pyaw=u.yaw;n.step(1/30)},V=()=>{I(),n.ev.length&&(r.events(n.ev),Te.hear(n.ev),b(n.ev),n.ev=[])},W=u=>{if(d=requestAnimationFrame(W),!i||!r)return;const m=Math.min(.1,(u-f)/1e3||.016);if(f=u,r.R.gl.isContextLost())return;Lt();let P=1;if(i.phase==="fight"&&!i.paused){i.slow>0&&(i.slow-=m);const R=i.slow>0?.32:i.speed;i.acc+=m*R*30;let K=0;for(;i.acc>=1&&K++<9;){if(i.co&&!Mt()){i.acc=Math.min(i.acc,1);break}if(i.acc--,V(),n.over&&!i.over){i.over=1,i.overT=0;break}}if(i.acc>9&&(i.acc=0),P=ot(i.acc,0,1),i.over&&(i.overT+=m,i.overT>3.6&&ae()),(i.hudT=(i.hudT||0)-m)<0){i.hudT=.3,U(),te(),!!i.free!==i.wasFree&&(i.wasFree=!!i.free,Q());const X=n.t|0;x("#f_mid").textContent=`${X/60|0}:${String(X%60).padStart(2,"0")}`+(i.X.scale>1?`
`+TX`1 figure = ${i.X.scale} men`:""),i.sel&&!ht(i.sel)&&(i.sel=null)}}else if(i.phase==="end"){i.acc+=m*30;let R=0;for(;i.acc>=1&&R++<3;)i.acc--,I(),n.ev=[];P=ot(i.acc,0,1)}k(m);const F=i.paused||i.phase==="place";r.frame(m,{battle:n,al:P,line:0,marks:H(),over:q,hide:-1,clear:0}),Ds(m),Te.frame(m,n,r,{scr:i.phase==="fight"?"battle":i.phase==="place"?"deploy":"end",paused:i.paused,slow:i.slow>0}),i.fresh=0,!F&&m<.099&&(i.ms=(i.ms||16)*.95+m*1e3*.05,i.ms>31&&r.q>.7&&u>(i.qT||i.t0+2500)?(r.q*=.87,i.qT=u+3500,r.size(r.w,r.h)):i.ms<18.5&&r.q<1&&!i.up&&u>i.qT+6e3&&(i.up=1,r.q=Math.min(1,r.q/.87),i.qT=u+3500,r.size(r.w,r.h)))},nt=12,rt=3,wt="6ee81e2b",tt=u=>{i.got={},i.sent={},i.mineQ=[],i.turn=-1,i.heard=0,os.open(u+String(i.X.id),ft,m=>{i.lines=m},"p"+i.me).catch(()=>{}),i.helloT=setInterval(()=>{!i||!i.co||(i.phase==="place"?(os.send(yt()),!i.heard&&performance.now()-i.t0>45e3&&i.ready&&Dt()):i.phase==="fight"&&performance.now()-i.heard>700&&ut(i.turn+rt))},900)},yt=()=>({h:1,v:wt,k:i.ready&&i.planOut||0,war:i.me?void 0:i.fight}),gt=()=>{i.me&&!i.synced||(i.planOut=i.X.plan[0].filter(u=>u.own===i.me).map(u=>[u.i,u.c,u.r,u.o,u.f||""]),os.send(yt()),bt())},ft=u=>{if(!(!i||!i.co)){if(i.heard=performance.now(),u.h){if(u.v!==wt){Dt();return}i.met||(i.met=1,i.phase==="place"&&st(tr("Your friend is here."))),i.me&&u.war&&!i.synced&&(i.synced=1,JSON.stringify(u.war)!==JSON.stringify(i.fight)&&(i.X=Z(u.war,i.o),i.fight=JSON.parse(JSON.stringify(u.war)),i.sel=null,Xt(i.X),vt()),i.ready&&gt()),u.k&&!i.planIn&&(i.planIn=u.k,bt());return}if(u.t)for(const[m,P]of u.t)i.got[m]===void 0&&(i.got[m]=P)}},bt=()=>{if(!i.ready||!i.planOut||!i.planIn||i.phase!=="place")return;const u=R=>{if(Array.isArray(R))for(const[K,X,N,et,pt]of R){const it=i.X.plan[0].find(St=>St.i===K);it&&!it.at&&X>=0&&X<dt.cols&&N>=0&&N<dt.rows&&(it.c=X|0,it.r=N|0),it&&mt.test(et)&&(it.o=et),it&&(pt==="w"||pt==="d"||pt==="")&&xs(it.t)&&(it.f=pt)}},m=i.planOut,P=i.planIn;u(i.me?P:m),u(i.me?m:P);const F=new Set;for(const R of i.X.plan[0])if(!R.at){for(;F.has(R.c+R.r*9);)R.c=(R.c+1)%dt.cols,R.c||(R.r=(R.r+1)%dt.rows);F.add(R.c+R.r*9)}for(let R=0;R<rt;R++)i.got[R]=[],i.sent[R]=[];setTimeout(()=>{i&&i.co&&(os.send(yt()),y(),i.t1=performance.now())},400)},ut=u=>{const m=[];for(let P=Math.max(rt,u-5);P<=u;P++)i.sent[P]&&m.push([P,i.sent[P]]);m.length&&os.send({t:m})},Mt=()=>{if(n.tick%nt)return!0;const u=n.tick/nt;if(i.turn!==u-1&&i.turn>=u)return!0;if(i.sent[u+rt]===void 0&&i.turn<u&&(i.sent[u+rt]=i.mineQ.splice(0),ut(u+rt)),i.got[u]===void 0){const m=performance.now()-Math.max(i.heard||0,i.t1||0);return i.stall=i.stall||performance.now(),performance.now()-i.stall>1500&&st(tr("Waiting for your friend"),1500),performance.now()-i.stall>14e3&&Dt(),!1}if(i.stall=0,i.turn<u){i.turn=u;const m=i.sent[u]||[],P=i.got[u];for(const F of i.me?P:m)B(F,0);for(const F of i.me?m:P)B(F,1)}return!0},Dt=()=>{i.co&&(i.co=0,os.close(),clearInterval(i.helloT),st(tr("His general leads your friend's men.")),i.phase==="place"&&i.ready&&y(),Q())},Jt=()=>{const u=i.X,m=n.over?n.over.win:1,P=[[],[]];for(const F of u.armies){const R={};for(const X in F.a.troops)R[X]=0;const K=(X,N)=>{X&&(R[X]=(R[X]||0)+N)};for(const X of n.sq)if(X.army===F.a.id&&X.troop&&X.side===F.sd){let N=0,et=0;for(const kt of X.men)kt.dead||(kt.fled||X.state==="rout"?et++:N++);const pt=X.n0-N-et,it=F.sd===m,St=N+et*(it?.95:.72)+pt*(w(X.t)?0:it?.42:.18);K(X.troop,X.real*Math.min(1,St/X.n0))}for(const X of n.later)for(const N of X.squads)N.army===F.a.id&&X.side===F.sd&&K(N.troop,N.real);for(const X in R)R[X]=Math.min(F.a.troops[X]|0,Math.round(R[X]));P[F.sd].push({army:F.a.id,troops:R,was:F.men,now:M({troops:R}),nr:F.nr,name:F.a.name})}return{win:i.X.flip?1-m:m,ours:m===0,left:i.X.flip?[P[1],P[0]]:P,t:Math.round(n.t),by:i.by||(i.by=_e(m)),out:P}},_e=u=>{const m=n.sq,P=(et,pt)=>m.reduce((it,St)=>it+(St.side===et&&St.st[pt]||0),0),F=u,R=1-u,K=Math.max(1,P(F,"dealt")),X=[],N=i.X.later.find(et=>et.side===F&&et.at!=="back"&&!et.more&&!n.later.includes(et));return X.push([N?.9:0,"pincer"]),X.push([m.some(et=>et.side===F&&et.st.sprung)?.85:0,"ambush"]),X.push([P(R,"rear")/K*1.7,"behind"]),X.push([P(R,"side")/K*1.1,"side"]),X.push([m.filter(et=>et.side===R).reduce((et,pt)=>et+((pt.st.took.arrow||0)+(pt.st.took.bolt||0)+(pt.st.took.pebble||0)),0)/K*1.3,"arrows"]),X.push([m.filter(et=>et.side===F&&et.u.horse).reduce((et,pt)=>et+pt.st.dealt,0)/K,"riders"]),X.push([m.filter(et=>et.side===R).reduce((et,pt)=>et+(pt.st.braced||0),0)/14,"spears"]),X.push([m.filter(et=>et.side===F&&et.u.beast).reduce((et,pt)=>et+pt.st.dealt,0)/K*1.4,"beasts"]),X.push([.42,n.start[F]>n.start[R]*1.35?"more":"stand"]),X.sort((et,pt)=>pt[0]-et[0])[0][1]},ye={pincer:"The second army came from another side. That decided it.",ambush:"The hidden men decided it.",behind:"The blows into the back decided it.",side:"The attack from the side decided it.",arrows:"The bows decided it.",riders:"The riders decided it.",spears:"The horses broke on the spears.",beasts:"Nobody could stop the great animals.",more:"It was a matter of numbers.",stand:"The line that stood longer has won."},ae=()=>{if(i.phase==="end")return;i.phase="end",i.on=0,i.eye=2,i.free=0;const u=Jt(),m=(K,X)=>K.reduce((N,et)=>N+et[X],0),P=(K,X)=>`<tr><td>${K}</td><td>${se(m(X,"was"))}</td><td>${se(m(X,"now"))}</td></tr>`,F=u.out[0].filter(K=>K.nr===i.me),R=u.out[0].filter(K=>K.nr!==i.me);x("#f_bar").innerHTML="",Q(),o.classList.add("f_end"),Te.play(u.ours?"win":"lose"),x("#f_card").innerHTML=`<h2>${tr(u.ours?"The field is yours":"The field is lost")}</h2><p>${tr(ye[u.by])}</p><table><tr><th></th><th>${tr("before")}</th><th>${tr("left")}</th></tr>${(F.length?P(tr("Your men"),F):"")+(R.length?P(tr(F.length?"Your friends":"Your men"),R):"")+P(tr("The enemy"),u.out[1])}</table><p class="f_small">${i.fight&&i.fight.trial?tr("It was a trial: everybody stands up again."):tr("The left are those who stand, and the wounded who come back.")}${i.fight&&i.fight.trial?"":u.ours?" "+tr("The enemies who are left run away."):""}</p><button id="f_ok" type="button">${tr("Back to the map")}</button>`,x("#f_card").hidden=!1,x("#f_ok").onclick=()=>{const K=i.done,X={win:u.win,left:u.left.map(N=>N.map(et=>({army:et.army,troops:et.troops}))),t:u.t,by:u.by};Se(),K&&K(X)}},ss=(u,m={})=>{Se(),o||$(),typeof Mem<"u"&&(Te.on=Mem.vol>0),o.hidden=!1,o.classList.remove("f_end"),x("#f_card").hidden=!0;const P=Z(u,m);i={X:P,me:P.me,o:m,fight:JSON.parse(JSON.stringify(u)),done:m.done,phase:"place",speed:1,eye:0,acc:0,t0:performance.now(),fresh:1,co:0,watch:!P.armies.some(F=>F.nr===P.me)},r.q=1,r.w=0,Lt(),r.cam=r.goal=null,Xt(P),vt(),m.link&&m.link.both&&m.link.room&&os.CAN&&P.armies.some(F=>F.nr===1-P.me&&F.sd===0)&&!i.watch&&(i.co=1,tt(m.link.room)),x("#f_mid").textContent=P.scale>1?TX`1 figure = ${P.scale} men`:"",Q(),te(),m.auto&&y(),f=performance.now(),d||(d=requestAnimationFrame(W))},Se=()=>{d&&cancelAnimationFrame(d),d=0,i&&(clearTimeout(i.sayT),clearInterval(i.helloT),i.co&&os.close()),i=null,n=null,o&&(o.hidden=!0),Te.rest()},zs=(u,m="you",P=160,F=0,R={})=>{o||($(),o.hidden=!0);const K=s[u]||u,X=(qe[m]?m:"town")+"_"+K,N=r.R,et=N.pal;if(!N.models[X]&&!N.models[K]){const it=N.want,St=N.models;N.want=kt=>kt===X||kt===K,N.models={},Ms(N),Object.assign(St,N.models),N.models=St,N.want=it}N.pal=qs([m,m,m,m]);const pt=r.thumb(N.models[X]?X:K,0,P,R);return N.pal=et,pt};let Fe={id:"",t:0,a:0};const Ds=u=>{const m=i&&(i.phase==="place"||i.phase==="fight")&&!i.drag&&(i.sel||i.phase==="place"&&i.foe),P=r.R;let F="";if(m){const Xe=m.t,fs=(i.X.looks||[])[m.slot||0];F=m.lk&&P.models[m.lk+"_"+Xe]?m.lk+"_"+Xe:P.models[fs+"_"+Xe]?fs+"_"+Xe:P.models[Xe]?Xe:""}if(F&&F!==Fe.id&&(Fe={id:F,t:0,a:0,un:m.t,team:m.slot||0}),Fe.a=Math.max(0,Math.min(1,Fe.a+(F?u*5:-u*7))),!Fe.id||Fe.a<=0){F||(Fe.id="");return}Fe.t+=u;const R=P.gl,K=x("#f_bar"),X=K&&K.offsetHeight?K.getBoundingClientRect().top:r.h*.74,N=Pt[Fe.un]||{},et=!!N.horse||Fe.un==="general",pt=!!N.beast,it=Math.min(pt?300:et?280:236,r.w*(pt||et?.66:.56)),St=it*1.12,kt=r.cv.width/r.w,It=r.w-it*(et||pt?.9:.84)+(1-Fe.a)*60,Kt=X-St*.6,oe=pt?[3.1,8.4]:et?[1.95,4.5]:Fe.un==="spear"||Fe.un==="pike"?[1.55,3.1]:[1.42,2.75],le=oe[1],Ot=le/2/Math.tan(.17),qt=[0,oe[0]+Ot*.1,Ot],Qe=ke.look(qt,[0,oe[0],0]),Yt=ke.mul(ke.persp(.34,it/St,1,100,0,0),Qe),ts=P.env,ms=P.rich,Ks=Fe.t%2.5,ta=N.range?.85:.6,ea=Fe.t>.5&&Ks<ta?.02+Ks/ta*.97:0,sa=Math.round(It*kt),Ie=Math.round((r.h-Kt-St)*kt);R.bindFramebuffer(R.FRAMEBUFFER,null),R.viewport(sa,Ie,Math.round(it*kt),Math.round(St*kt)),R.enable(R.SCISSOR_TEST),R.scissor(Math.max(0,sa),Math.max(0,Ie),Math.round(it*kt),Math.round(St*kt)),R.depthMask(!0),R.clear(R.DEPTH_BUFFER_BIT|R.STENCIL_BUFFER_BIT),P.env=Object.assign({},ts,{t:r.t,L:j.norm([-.72,.55,.35]),shade:[.42,.45,.54],sun:[1.32,1.06,.76],fogD:900,sky:["#46505a","#b09a78"].map(Ye),g:["#7d6b45"].flatMap(Ye)}),P.rich=1,P.begin(),P.inst(Fe.id,0,0,0,.55+Math.sin(Fe.t*.55)*.22,et||pt?Fe.t*(pt?2.4:8.6):0,et?.9:pt?.5:0,ea,0,0,0,1,Fe.team,N.range||ea>0?1:0,.31,0,0,Math.sin(Fe.t*1.3)*.03,Math.sin(Fe.t*.9)*.02,0,0),P.toonAll({vp:Yt,eye:qt,right:[1,0,0],up:[0,1,0],ink:.0046},!0),P.env=ts,P.rich=ms,R.disable(R.SCISSOR_TEST),R.viewport(0,0,r.cv.width,r.cv.height)};let Rt=null;const Ut=[[0,0],[-1.45,1.55],[1.55,1.35],[-2.95,3],[3.05,2.8],[-.2,3.3],[1.5,4.7]],$t={you:17,friend:9,kushan:18,raiders:18},we=()=>{Rt&&(cancelAnimationFrame(Rt.raf),Rt=null,i||(n=null),r&&(r.rich=0,r.w=0,r.cam=r.goal=null))},es=(u,m,P="you",F={})=>{if(we(),i||!u)return!1;o||($(),o.hidden=!0);const R=/elephant/.test(m)||F.one,K=m==="engine",X=R||K?1:F.n||7,N=Math.max(200,u.clientWidth||F.w||390),et=Math.max(200,u.clientHeight||F.h||320),pt=Z({id:"stage"+(F.seed||""),land:F.land||".........",hour:F.hour||$t[P]||17,season:F.season,weather:F.weather,night:F.night,sides:[[{army:{id:"A",owner:"stage",look:P,spirit:80,lv:{[m]:F.wins||0},troops:{[m]:X}},from:4}],[{army:{id:"K",owner:"stage2",look:P,spirit:70,troops:{[m]:X}},from:0}]]},{who:0,view:{sides:{}}});i={X:pt,me:0};try{r.q=1,r.cam=r.goal=null,Xt(pt),n=re()}finally{i=null}const it=n.men.filter(qt=>qt.side===0).slice(0,X),St=[...new Set(it.map(qt=>qt.s))];n.men=it,n.sq=St,n.pr=[];const kt=it[0].u,It=!!kt.horse,Kt=!!kt.beast,oe=It?2.05:1;if(r.dec=r.dec.filter(qt=>qt.x*qt.x+qt.z*qt.z>(It||Kt?900:260)),r.blobs=[],r.dustC=[.6,.43,.29],F.dark){const qt=r.R.env;F.rise&&(F.rise={sun:qt.sun.slice(),shade:qt.shade.slice()}),qt.sun=[.05,.05,.06],qt.shade=[.05,.055,.07]}const le=r.R.env.L,Ot=Math.atan2(le[0],le[2]);Rt={cv:u,cx:u.getContext("2d"),M:it,u:kt,ride:It,big:Kt,eng:K,t:0,th:1.2,last:performance.now(),w:N,h:et,sun:Ot,a:it.map((qt,Qe)=>1.1+Qe*.37+(Qe?.5:0)),o:F,dpr:0,x:0,z:0,yaw:Ot-.95+.5,turn:0};for(const qt of St)qt.state="ok",qt.o="hold",qt.nd=99,kt.range&&(qt.ammo=99,qt.shoot=1);return it.forEach((qt,Qe)=>{qt.wa=0,qt.mel=0,qt.run=0,qt.atk=0,qt.ph=Qe*1.7,qt.vx=qt.vz=0,qt.mv=0,Ts(qt,Qe),qt.px=qt.x,qt.pz=qt.z,qt.pyaw=qt.yaw}),Os(0),Rt.raf=requestAnimationFrame(cs),!0},Ts=(u,m)=>{const P=Rt,F=P.ride?2.05:1.12,[R,K]=Ut[m%7];let X,N,et;if(P.ride||P.big){const pt=P.big?13:19,it=P.th-K*F/pt,St=pt+R*F*(P.big?0:1);X=Math.cos(it)*St,N=Math.sin(it)*St,et=Math.atan2(-Math.sin(it),Math.cos(it))}else{const pt=Math.sin(P.yaw),it=Math.cos(P.yaw),St=R*F,kt=-K*F;X=St*it+kt*pt,N=-St*pt+kt*it,et=P.yaw+Math.sin(m*2.4)*.09}u.px=u.x,u.pz=u.z,u.pyaw=u.yaw,u.x=X,u.z=N,u.yaw=et},cs=u=>{if(!Rt)return;if(!Rt.cv.isConnected||i)return we();if(Rt.raf=requestAnimationFrame(cs),document.hidden){Rt.last=u;return}const m=Math.min(.05,Math.max(.001,(u-Rt.last)/1e3));Rt.last=u,Os(m)},Os=u=>{const m=Rt,P=m.u;if(m.t+=u,m.o.rise&&m.o.rise.sun){const kt=ot((m.t-.9)/2.4,0,1),It=kt*kt*(3-2*kt),Kt=r.R.env;Kt.sun=m.o.rise.sun.map((oe,le)=>[.05,.05,.06][le]*(1-It)+oe*It),Kt.shade=m.o.rise.shade.map((oe,le)=>[.05,.055,.07][le]*(1-It)+oe*It),kt>=1&&(m.o.rise=0)}const F=m.ride?7.6:m.big?1.7:0;F&&(m.th+=F/(m.big?13:19)*u),(r.w!==m.w||r.h!==m.h)&&r.size(m.w,m.h),m.M.forEach((kt,It)=>{if(Ts(kt,It),F&&(kt.mv=F,kt.vx=Math.sin(kt.yaw)*F,kt.vz=Math.cos(kt.yaw)*F,kt.ph+=u*(m.big?2.6:9.2)*(1+It%3*.015),kt.run=9),kt.atk>0&&(kt.atk=Math.max(0,kt.atk-u),P.range&&!kt.shot&&kt.atk<kt.aT*.55)){kt.shot=1;const Kt=Math.sin(kt.yaw),oe=Math.cos(kt.yaw),le={archer:"arrow",goldbow:"arrow",harcher:"arrow",crossbow:"bolt",sling:"pebble"}[P.id];le&&n.pr.push({k:le,side:0,x0:kt.x+Kt*.8,z0:kt.z+oe*.8,y0:1.7+(m.ride?1.1:0),x1:kt.x+Kt*46,z1:kt.z+oe*46,y1:.4,t:0,T:1.1,arc:le==="bolt"?.8:3.2})}m.a[It]-=u,m.a[It]<=0&&!m.big&&m.o.fight!==0&&(kt.aT=P.range?.9:m.eng?1.6:.62,kt.atk=kt.aT,kt.shot=0,kt.mel=1.4,m.a[It]=(P.range?2.6:2.3)+It*.11+Math.random()*.5),kt.mel=Math.max(0,kt.mel-u*.6)});for(const kt of n.pr)kt.t+=u;n.pr=n.pr.filter(kt=>kt.t<kt.T);const R=m.M[0],K=m.big?2.7:m.eng?1.5:m.ride?1.95:1.32,X=_t(r.land,R.x,R.z),N=Math.sin(m.t*.33)*.2+(m.o.yaw||0),et={T:[R.x+(m.ride?-Math.sin(R.yaw)*.9:0),X+K,R.z+(m.ride?-Math.cos(R.yaw)*.9:0)],yaw:R.yaw-.5+N,pitch:m.ride?.03:.055,d:(m.big?12.5:m.eng?9:m.ride?8.3:5.5)*(m.o.d||1)*Math.max(1,1.02*m.h/m.w),fov:.56,ox:0,oy:m.o.oy||0};r.goal=et,(!r.cam||m.ride||m.big)&&(r.cam={...et,T:et.T.slice()}),r.cs=0,r.rich=1,r.frame(u,{battle:n,al:1,line:0,marks:[],hide:-1,clear:0});const pt=m.cv,it=r.cv.width,St=r.cv.height;(pt.width!==it||pt.height!==St)&&(pt.width=it,pt.height=St),m.cx.drawImage(r.cv,0,0),m.first=1};return{duel:{make(u,m={}){return we(),i={X:Z(u,m),me:0},n=re(),{B:n,h:(P,F)=>_t(i.X.land,P,F),X:i.X,step:()=>I()}},stop(){i=n=null,r&&(r.w=0,r.cam=r.goal=null)},old(u,m,P){o||($(),o.hidden=!0),r.duel!==i.X&&(r.duel=i.X,r.q=1,Xt(i.X));const F=u.clientWidth,R=u.clientHeight;(r.w!==F||r.h!==R)&&r.size(F,R),r.goal=P,r.cam={...P,T:P.T.slice()},r.cs=0,r.rich=P.d<16?1:0,r.frame(m,{battle:n,al:1,line:0,marks:[],hide:-1,clear:0}),(u.width!==r.cv.width||u.height!==r.cv.height)&&(u.width=r.cv.width,u.height=r.cv.height),u.getContext("2d").drawImage(r.cv,0,0)}},play:ss,close:Se,thumb:zs,lookOf:g,stage:es,unstage:we,get staged(){return Rt},snd:Te,scale:u=>_(u),get on(){return!!i},test:{Battle:Be,run:(u,m={})=>{for(i={X:Z(u,m),me:0},n=re();!n.over;)n.step(1/30),n.ev=[];const P=Jt();return i=n=null,P},get B(){return n},get S(){return r},get st(){return i},setup:Z,begin:()=>y(),finish:()=>ae(),reckon:()=>Jt(),tick:()=>V(),LOOKS:qe,U:Pt}}})()})();for(const dt of document.querySelectorAll("[data-en]"))LNG==="en"&&(dt.textContent=dt.dataset.en);

(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $l=0,go=1,Kl=2;var ui=1,Ql=2,Wi=3,$n=0,Et=1,Bt=2,di=0,Xi=1,_o=2,xo=3,vo=4,jl=5;var fi=100,ec=101,tc=102,nc=103,ic=104,sc=200,rc=201,ac=202,oc=203,yo=204,Mo=205,lc=206,cc=207,hc=208,uc=209,dc=210,fc=211,pc=212,mc=213,gc=214,ur=0,dr=1,fr=2,Li=3,pr=4,mr=5,gr=6,_r=7,So=0,_c=1,xc=2,vn=0,bo=1,To=2,Eo=3,Ss=4,Ao=5,wo=6,Ro=7;var Co=300,Un=301,Kn=302,bs=303,Ts=304,li=1e3,pn=1001,xr=1002,ut=1003,Vr=1004;var Io=1005;var vt=1006,vc=1007;var yn=1008;var Vt=1009,Po=1010,Lo=1011,qi=1012,Hr=1013,ln=1014,Qt=1015,Zt=1016,Wr=1017,Xr=1018,pi=1020,Do=35902,No=35899,Uo=1021,Fo=1022,Jt=1023,gn=1026,Mn=1027,Oo=1028,qr=1029,Qn=1030,Yr=1031;var Zr=1033,Es=33776,As=33777,ws=33778,Rs=33779,Jr=35840,$r=35841,Kr=35842,Qr=35843,jr=36196,ea=37492,ta=37496,na=37488,ia=37489,Cs=37490,sa=37491,ra=37808,aa=37809,oa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,_a=37820,xa=37821,va=36492,ya=36494,Ma=36495,Sa=36283,ba=36284,Is=36285,Ta=36286;var is=2300,vr=2301,cr=2302,lo=2303,co=2400,ho=2401,uo=2402;var yc=3200,Bo=3201;var Ea=0,Mc=1,Fn="",Ut="srgb",ss="srgb-linear",rs="linear",je="srgb";var hr=7680;var Sc=519,bc=512,Tc=513,Ec=514,zo=515,Ac=516,wc=517,ko=518,Go=519,Rc=35044,mi=35048;var Vo="300 es",Kt=2e3,Di=2001;function Rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ch={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ch.Float16Array=Float16Array);function Ih(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function as(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cc(){let i=as("canvas");return i.style.display="block",i}var Tl={},Ni=null;function Ho(...i){let e="THREE."+i.shift();Ni?Ni("log",e,...i):console.log(e,...i)}function Ic(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=Ic(i);let e="THREE."+i.shift();if(Ni)Ni("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=Ic(i);let e="THREE."+i.shift();if(Ni)Ni("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mn(...i){let e=i.join(" ");e in Tl||(Tl[e]=!0,Ue(...i))}function Pc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lc={[ur]:ur,[fr]:gr,[pr]:pr,[Li]:mr,[dr]:dr,[gr]:fr,[_r]:_r,[mr]:Li},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,yr=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Ph(i,e){return(i%e+e)%e}function za(i,e,t){return(1-t)*i+t*e}function Aa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Jo=class Jo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jo.prototype.isVector2=!0;var Ge=Jo,xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],g=r[a+1],x=r[a+2],b=r[a+3];if(p!==b||o!==f||c!==g||h!==x){let m=o*f+c*g+h*x+p*b;m<0&&(f=-f,g=-g,x=-x,b=-b,m=-m);let u=1-l;if(m<.9995){let T=Math.acos(m),C=Math.sin(T);u=Math.sin(u*T)/C,l=Math.sin(l*T)/C,o=o*u+f*l,c=c*u+g*l,h=h*u+x*l,p=p*u+b*l}else{o=o*u+f*l,c=c*u+g*l,h=h*u+x*l,p=p*u+b*l;let T=1/Math.sqrt(o*o+c*c+h*h+p*p);o*=T,c*=T,h*=T,p*=T}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],p=r[a],f=r[a+1],g=r[a+2],x=r[a+3];return e[t]=l*x+h*p+o*g-c*f,e[t+1]=o*x+h*f+c*p-l*g,e[t+2]=c*x+h*g+l*f-o*p,e[t+3]=h*x-l*p-o*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),p=l(r/2),f=o(n/2),g=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=f*h*p+c*g*x,this._y=c*g*p-f*h*x,this._z=c*h*x+f*g*p,this._w=c*h*p-f*g*x;break;case"YXZ":this._x=f*h*p+c*g*x,this._y=c*g*p-f*h*x,this._z=c*h*x-f*g*p,this._w=c*h*p+f*g*x;break;case"ZXY":this._x=f*h*p-c*g*x,this._y=c*g*p+f*h*x,this._z=c*h*x+f*g*p,this._w=c*h*p-f*g*x;break;case"ZYX":this._x=f*h*p-c*g*x,this._y=c*g*p+f*h*x,this._z=c*h*x-f*g*p,this._w=c*h*p+f*g*x;break;case"YZX":this._x=f*h*p+c*g*x,this._y=c*g*p+f*h*x,this._z=c*h*x-f*g*p,this._w=c*h*p-f*g*x;break;case"XZY":this._x=f*h*p-c*g*x,this._y=c*g*p-f*h*x,this._z=c*h*x+f*g*p,this._w=c*h*p+f*g*x;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],p=t[10],f=n+l+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-o)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>l&&n>p){let g=2*Math.sqrt(1+n-l-p);this._w=(h-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(l>p){let g=2*Math.sqrt(1+l-n-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+h)/g}else{let g=2*Math.sqrt(1+p-n-l);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(o+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$o=class $o{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(El.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(El.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),h=2*(l*t-r*s),p=2*(r*n-a*t);return this.x=t+o*c+a*p-l*h,this.y=n+o*h+l*c-r*p,this.z=s+o*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$o.prototype.isVector3=!0;var k=$o,ka=new k,El=new xn,Ko=class Ko{constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],p=n[7],f=n[2],g=n[5],x=n[8],b=s[0],m=s[3],u=s[6],T=s[1],C=s[4],E=s[7],A=s[2],S=s[5],d=s[8];return r[0]=a*b+l*T+o*A,r[3]=a*m+l*C+o*S,r[6]=a*u+l*E+o*d,r[1]=c*b+h*T+p*A,r[4]=c*m+h*C+p*S,r[7]=c*u+h*E+p*d,r[2]=f*b+g*T+x*A,r[5]=f*m+g*C+x*S,r[8]=f*u+g*E+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],p=h*a-l*c,f=l*o-h*r,g=c*r-a*o,x=t*p+n*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=p*b,e[1]=(s*c-h*n)*b,e[2]=(l*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*o)*b,e[5]=(s*r-l*t)*b,e[6]=g*b,e[7]=(n*o-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ko.prototype.isMatrix3=!0;var Oe=Ko,Ga=new Oe,Al=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nh(){let i={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?rs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ss]:{primaries:e,whitePoint:n,transfer:rs,toXYZ:Al,fromXYZ:wl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:je,toXYZ:Al,fromXYZ:wl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var Ze=Nh();function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xi,Mr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=as("canvas")),xi.width=e.width,xi.height=e.height;let s=xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=as("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(In(t[n]/255)*255):t[n]=In(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Uh=0,Ui=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Va(s[a].image)):r.push(Va(s[a]))}else r=Va(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Fh=0,Ha=new k,Ot=class i extends _n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pn,s=pn,r=vt,a=yn,l=Jt,o=Vt,c=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Ps(),this.name="",this.source=new Ui(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Co)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case li:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case li:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Co;Ot.DEFAULT_ANISOTROPY=1;var Qo=class Qo{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],h=o[4],p=o[8],f=o[1],g=o[5],x=o[9],b=o[2],m=o[6],u=o[10];if(Math.abs(h-f)<.01&&Math.abs(p-b)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+b)<.1&&Math.abs(x+m)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,E=(g+1)/2,A=(u+1)/2,S=(h+f)/4,d=(p+b)/4,M=(x+m)/4;return C>E&&C>A?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=d/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=M/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-x)*(m-x)+(p-b)*(p-b)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(p-b)/T,this.z=(f-h)/T,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qo.prototype.isVector4=!0;var tt=Qo,Sr=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ui(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ci=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var br=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gr=class Gr{constructor(e,t,n,s,r,a,l,o,c,h,p,f,g,x,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,h,p,f,g,x,b,m)}set(e,t,n,s,r,a,l,o,c,h,p,f,g,x,b,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=l,u[13]=o,u[2]=c,u[6]=h,u[10]=p,u[14]=f,u[3]=g,u[7]=x,u[11]=b,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/vi.setFromMatrixColumn(e,0).length(),r=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,g=a*p,x=l*h,b=l*p;t[0]=o*h,t[4]=-o*p,t[8]=c,t[1]=g+x*c,t[5]=f-b*c,t[9]=-l*o,t[2]=b-f*c,t[6]=x+g*c,t[10]=a*o}else if(e.order==="YXZ"){let f=o*h,g=o*p,x=c*h,b=c*p;t[0]=f+b*l,t[4]=x*l-g,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-l,t[2]=g*l-x,t[6]=b+f*l,t[10]=a*o}else if(e.order==="ZXY"){let f=o*h,g=o*p,x=c*h,b=c*p;t[0]=f-b*l,t[4]=-a*p,t[8]=x+g*l,t[1]=g+x*l,t[5]=a*h,t[9]=b-f*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let f=a*h,g=a*p,x=l*h,b=l*p;t[0]=o*h,t[4]=x*c-g,t[8]=f*c+b,t[1]=o*p,t[5]=b*c+f,t[9]=g*c-x,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,g=a*c,x=l*o,b=l*c;t[0]=o*h,t[4]=b-f*p,t[8]=x*p+g,t[1]=p,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=g*p+x,t[10]=f-b*p}else if(e.order==="XZY"){let f=a*o,g=a*c,x=l*o,b=l*c;t[0]=o*h,t[4]=-p,t[8]=c*h,t[1]=f*p+b,t[5]=a*h,t[9]=g*p-x,t[2]=x*p-g,t[6]=l*h,t[10]=b*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oh,e,Bh)}lookAt(e,t,n){let s=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Bn.crossVectors(n,Ht),Bn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Bn.crossVectors(n,Ht)),Bn.normalize(),Bs.crossVectors(Ht,Bn),s[0]=Bn.x,s[4]=Bs.x,s[8]=Ht.x,s[1]=Bn.y,s[5]=Bs.y,s[9]=Ht.y,s[2]=Bn.z,s[6]=Bs.z,s[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],p=n[5],f=n[9],g=n[13],x=n[2],b=n[6],m=n[10],u=n[14],T=n[3],C=n[7],E=n[11],A=n[15],S=s[0],d=s[4],M=s[8],L=s[12],R=s[1],P=s[5],N=s[9],U=s[13],O=s[2],G=s[6],$=s[10],V=s[14],j=s[3],X=s[7],ee=s[11],ge=s[15];return r[0]=a*S+l*R+o*O+c*j,r[4]=a*d+l*P+o*G+c*X,r[8]=a*M+l*N+o*$+c*ee,r[12]=a*L+l*U+o*V+c*ge,r[1]=h*S+p*R+f*O+g*j,r[5]=h*d+p*P+f*G+g*X,r[9]=h*M+p*N+f*$+g*ee,r[13]=h*L+p*U+f*V+g*ge,r[2]=x*S+b*R+m*O+u*j,r[6]=x*d+b*P+m*G+u*X,r[10]=x*M+b*N+m*$+u*ee,r[14]=x*L+b*U+m*V+u*ge,r[3]=T*S+C*R+E*O+A*j,r[7]=T*d+C*P+E*G+A*X,r[11]=T*M+C*N+E*$+A*ee,r[15]=T*L+C*U+E*V+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],p=e[6],f=e[10],g=e[14],x=e[3],b=e[7],m=e[11],u=e[15],T=o*g-c*f,C=l*g-c*p,E=l*f-o*p,A=a*g-c*h,S=a*f-o*h,d=a*p-l*h;return t*(b*T-m*C+u*E)-n*(x*T-m*A+u*S)+s*(x*C-b*A+u*d)-r*(x*E-b*S+m*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],p=e[9],f=e[10],g=e[11],x=e[12],b=e[13],m=e[14],u=e[15],T=t*l-n*a,C=t*o-s*a,E=t*c-r*a,A=n*o-s*l,S=n*c-r*l,d=s*c-r*o,M=h*b-p*x,L=h*m-f*x,R=h*u-g*x,P=p*m-f*b,N=p*u-g*b,U=f*u-g*m,O=T*U-C*N+E*P+A*R-S*L+d*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(l*U-o*N+c*P)*G,e[1]=(s*N-n*U-r*P)*G,e[2]=(b*d-m*S+u*A)*G,e[3]=(f*S-p*d-g*A)*G,e[4]=(o*R-a*U-c*L)*G,e[5]=(t*U-s*R+r*L)*G,e[6]=(m*E-x*d-u*C)*G,e[7]=(h*d-f*E+g*C)*G,e[8]=(a*N-l*R+c*M)*G,e[9]=(n*R-t*N-r*M)*G,e[10]=(x*S-b*E+u*T)*G,e[11]=(p*E-h*S-g*T)*G,e[12]=(l*L-a*P-o*M)*G,e[13]=(t*P-n*L+s*M)*G,e[14]=(b*C-x*A-m*T)*G,e[15]=(h*A-p*C+f*T)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,p=l+l,f=r*c,g=r*h,x=r*p,b=a*h,m=a*p,u=l*p,T=o*c,C=o*h,E=o*p,A=n.x,S=n.y,d=n.z;return s[0]=(1-(b+u))*A,s[1]=(g+E)*A,s[2]=(x-C)*A,s[3]=0,s[4]=(g-E)*S,s[5]=(1-(f+u))*S,s[6]=(m+T)*S,s[7]=0,s[8]=(x+C)*d,s[9]=(m-T)*d,s[10]=(1-(f+b))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=vi.set(s[0],s[1],s[2]).length(),l=vi.set(s[4],s[5],s[6]).length(),o=vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),tn.copy(this);let c=1/a,h=1/l,p=1/o;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=p,tn.elements[9]*=p,tn.elements[10]*=p,t.setFromRotationMatrix(tn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=Kt,o=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),f=(t+e)/(t-e),g=(n+s)/(n-s),x,b;if(o)x=r/(a-r),b=a*r/(a-r);else if(l===Kt)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===Di)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Kt,o=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),f=-(t+e)/(t-e),g=-(n+s)/(n-s),x,b;if(o)x=1/(a-r),b=a/(a-r);else if(l===Kt)x=-2/(a-r),b=-(a+r)/(a-r);else if(l===Di)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Gr.prototype.isMatrix4=!0;var ht=Gr,vi=new k,tn=new ht,Oh=new k(0,0,0),Bh=new k(1,1,1),Bn=new k,Bs=new k,Ht=new k,Rl=new ht,Cl=new xn,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],p=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zh=0,Il=new k,yi=new xn,Tn=new ht,zs=new k,ji=new k,kh=new k,Gh=new xn,Pl=new k(1,0,0),Ll=new k(0,1,0),Dl=new k(0,0,1),Nl={type:"added"},Vh={type:"removed"},Mi={type:"childadded",child:null},Wa={type:"childremoved",child:null},Xa=!0,qa=!0,Gt=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Pn,n=new xn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Oe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Xa,this.matrixWorldAutoUpdate=qa,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(Pl,e)}rotateY(e){return this.rotateOnAxis(Ll,e)}rotateZ(e){return this.rotateOnAxis(Dl,e)}translateOnAxis(e,t){return Il.copy(e).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pl,e)}translateY(e){return this.translateOnAxis(Ll,e)}translateZ(e){return this.translateOnAxis(Dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zs.copy(e):zs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ji,zs,this.up):Tn.lookAt(zs,ji,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(Tn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nl),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vh),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nl),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,kh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let p=o[c];r(e.shapes,p)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),g=a(e.animations),x=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa=e}};Gt.DEFAULT_UP=new k(0,1,0);var oi=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hh={type:"move"},Fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),u=this._getHandJoint(c,b);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),g=.02,x=.005;c.inputState.pinching&&f>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Hh)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},ni={h:0,s:0,l:0};function Ya(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=Ph(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ya(a,r,e+1/3),this.g=Ya(a,r,e),this.b=Ya(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Dc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Ze.workingToColorSpace(Pt.copy(this),e),Math.round(qe(Pt.r*255,0,255))*65536+Math.round(qe(Pt.g*255,0,255))*256+Math.round(qe(Pt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,s=Pt.g,r=Pt.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let p=a-l;switch(c=h<=.5?p/(a+l):p/(2-a-l),a){case n:o=(s-r)/p+(s<r?6:0);break;case s:o=(r-n)/p+2;break;case r:o=(n-s)/p+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Ut){Ze.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,s=Pt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(nn),this.setHSL(nn.h+e,nn.s+t,nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nn),e.getHSL(ni),nn.s===0&&(nn.h=ni.h),ni.s===0&&(ni.h=nn.h);let n=za(nn.h,ni.h,t),s=za(nn.s,ni.s,t),r=za(nn.l,ni.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Be;Be.NAMES=Dc;var Oi=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sn=new k,En=new k,Za=new k,An=new k,Si=new k,bi=new k,Ul=new k,Ja=new k,$a=new k,Ka=new k,Qa=new tt,ja=new tt,eo=new tt,ls=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),sn.subVectors(e,t),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){sn.subVectors(s,t),En.subVectors(n,t),Za.subVectors(e,t);let a=sn.dot(sn),l=sn.dot(En),o=sn.dot(Za),c=En.dot(En),h=En.dot(Za),p=a*c-l*l;if(p===0)return r.set(0,0,0),null;let f=1/p,g=(c*o-l*h)*f,x=(a*h-l*o)*f;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,An)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,An.x),o.addScaledVector(a,An.y),o.addScaledVector(l,An.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qa.setScalar(0),ja.setScalar(0),eo.setScalar(0),Qa.fromBufferAttribute(e,t),ja.fromBufferAttribute(e,n),eo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(ja,r.y),a.addScaledVector(eo,r.z),a}static isFrontFacing(e,t,n,s){return sn.subVectors(n,t),En.subVectors(e,t),sn.cross(En).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),sn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Si.subVectors(s,n),bi.subVectors(r,n),Ja.subVectors(e,n);let o=Si.dot(Ja),c=bi.dot(Ja);if(o<=0&&c<=0)return t.copy(n);$a.subVectors(e,s);let h=Si.dot($a),p=bi.dot($a);if(h>=0&&p<=h)return t.copy(s);let f=o*p-h*c;if(f<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(Si,a);Ka.subVectors(e,r);let g=Si.dot(Ka),x=bi.dot(Ka);if(x>=0&&g<=x)return t.copy(r);let b=g*c-o*x;if(b<=0&&c>=0&&x<=0)return l=c/(c-x),t.copy(n).addScaledVector(bi,l);let m=h*x-g*p;if(m<=0&&p-h>=0&&g-x>=0)return Ul.subVectors(r,s),l=(p-h)/(p-h+(g-x)),t.copy(s).addScaledVector(Ul,l);let u=1/(m+b+f);return a=b*u,l=f*u,t.copy(n).addScaledVector(Si,a).addScaledVector(bi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(es),Gs.subVectors(this.max,es),Ti.subVectors(e.a,es),Ei.subVectors(e.b,es),Ai.subVectors(e.c,es),!to(Wh,Ti,Ei,Ai,Gs)))return!1;zn.subVectors(Ei,Ti),kn.subVectors(Ai,Ei),ii.subVectors(Ti,Ai);let t=[0,-zn.z,zn.y,0,-kn.z,kn.y,0,-ii.z,ii.y,zn.z,0,-zn.x,kn.z,0,-kn.x,ii.z,0,-ii.x,-zn.y,zn.x,0,-kn.y,kn.x,0,-ii.y,ii.x,0];return to(t,Ti,Ei,Ai,Gs)?(Vs.crossVectors(zn,kn),t=[Vs.x,Vs.y,Vs.z],to(t,Ti,Ei,Ai,Gs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wn=[new k,new k,new k,new k,new k,new k,new k,new k],rn=new k,ks=new Vn,Ti=new k,Ei=new k,Ai=new k,zn=new k,kn=new k,ii=new k,es=new k,Gs=new k,Vs=new k,si=new k,Wh=[1,0,0,0,1,0,0,0,1];function to(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){si.fromArray(i,r);let l=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),o=e.dot(si),c=t.dot(si),h=n.dot(si);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var gt=new k,Hs=new Ge,Xh=0,Lt=class extends _n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=Qt,this.version=0,this._normalizationScale=e!==void 0?Wo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hs.fromBufferAttribute(this,t),Hs.applyMatrix3(e),this.setXY(t,Hs.x,Hs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dh(e,this.array)}};var cs=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hs=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},qh=new Vn,ts=new k,no=new k,Bi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);let t=ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(no)),this.expandByPoint(ts.copy(e.center).sub(no))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yh=0,$t=new ht,io=new Gt,wi=new k,Wt=new Vn,ns=new Vn,dn=new k,Ws=new k,Xs=new k,on=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rh(e)?hs:cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ws.addVectors(this.boundingBox.min,Wt.min),Xs.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(Ws),this.boundingBox.expandByPoint(Xs)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];ns.setFromBufferAttribute(l),this.morphTargetsRelative?(Ws.addVectors(Wt.min,ns.min),Xs.addVectors(Wt.max,ns.max),Wt.expandByPoint(Ws),Wt.expandByPoint(Xs)):(Wt.expandByPoint(ns.min),Wt.expandByPoint(ns.max))}Wt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)dn.fromBufferAttribute(l,c),o&&(wi.fromBufferAttribute(e,c),dn.add(wi)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new k,o[L]=new k;let h=new k,p=new k,f=new k,g=new Ge,x=new Ge,b=new Ge,m=new k,u=new k;function T(L,R,P){c[L]=c[R]=c[P]=1,h.fromBufferAttribute(n,L),p.fromBufferAttribute(n,R),f.fromBufferAttribute(n,P),g.fromBufferAttribute(r,L),x.fromBufferAttribute(r,R),b.fromBufferAttribute(r,P),p.sub(h),f.sub(h),x.sub(g),b.sub(g);let N=1/(x.x*b.y-b.x*x.y);isFinite(N)&&(m.copy(p).multiplyScalar(b.y).addScaledVector(f,-x.y).multiplyScalar(N),u.copy(f).multiplyScalar(x.x).addScaledVector(p,-b.x).multiplyScalar(N),l[L].add(m),l[R].add(m),l[P].add(m),o[L].add(u),o[R].add(u),o[P].add(u))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,R=C.length;L<R;++L){let P=C[L],N=P.start,U=P.count;for(let O=N,G=Math.min(e.count,N+U);O<G;O+=3)T(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let E=new k,A=new k,S=new k,d=new k;function M(L){S.fromBufferAttribute(s,L),d.copy(S);let R=l[L];E.copy(R),E.sub(S.multiplyScalar(S.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(d.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(d,E).normalize()),A.crossVectors(d,R);let N=A.dot(o[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,N)}for(let L=0,R=n.count;L<R;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,l=new k,o=new k,c=new k,h=new k,p=new k;if(e)for(let f=0,g=e.count;f<g;f+=3){let x=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),l.fromBufferAttribute(n,x),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,p=l.normalized,f=new c.constructor(o.length*h),g=0,x=0;for(let b=0,m=o.length;b<m;b++){l.isInterleavedBufferAttribute?g=o[b]*l.data.stride+l.offset:g=o[b]*h;for(let u=0;u<h;u++)f[x++]=c[g++]}return new Lt(f,h,p)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,p=c.length;h<p;h++){let f=c[h],g=e(f,n);o.push(g)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let p=0,f=c.length;p<f;p++){let g=c[p];h.push(g.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,g=p.length;f<g;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var so=new k,Zh=new k,Jh=new Oe,an=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=so.subVectors(n,t).cross(Zh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(so),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jh.getNormalMatrix(e),s=this.coplanarPoint(so).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$h=0,Hn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Xi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new an().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Rn=new k,ro=new k,qs=new k,Ys=new k,Tr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ro.copy(e).add(t).multiplyScalar(.5),qs.copy(t).sub(e).normalize(),Ys.copy(this.origin).sub(ro);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qs),l=Ys.dot(this.direction),o=-Ys.dot(qs),c=Ys.lengthSq(),h=Math.abs(1-a*a),p,f,g,x;if(h>0)if(p=a*o-l,f=a*l-o,x=r*h,p>=0)if(f>=-x)if(f<=x){let b=1/h;p*=b,f*=b,g=p*(p+a*f+2*l)+f*(a*p+f+2*o)+c}else f=r,p=Math.max(0,-(a*f+l)),g=-p*p+f*(f+2*o)+c;else f=-r,p=Math.max(0,-(a*f+l)),g=-p*p+f*(f+2*o)+c;else f<=-x?(p=Math.max(0,-(-a*r+l)),f=p>0?-r:Math.min(Math.max(-r,-o),r),g=-p*p+f*(f+2*o)+c):f<=x?(p=0,f=Math.min(Math.max(-r,-o),r),g=f*(f+2*o)+c):(p=Math.max(0,-(a*r+l)),f=p>0?r:Math.min(Math.max(-r,-o),r),g=-p*p+f*(f+2*o)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+l)),g=-p*p+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ro).addScaledVector(qs,f),g}intersectSphere(e,t){if(e.radius<0)return null;Rn.subVectors(e.center,this.origin);let n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(e.min.z-f.z)*p,o=(e.max.z-f.z)*p):(l=(e.max.z-f.z)*p,o=(e.min.z-f.z)*p),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,p=e.x-a.x,f=e.y-a.y,g=e.z-a.z,x=t.x-a.x,b=t.y-a.y,m=t.z-a.z,u=n.x-a.x,T=n.y-a.y,C=n.z-a.z,E=Math.abs(o),A=Math.abs(c),S=Math.abs(h),d,M,L,R,P,N,U,O,G,$,V,j;if(E>=A&&E>=S?(L=o,N=p,G=x,j=u,o>=0?(d=c,M=h,R=f,P=g,U=b,O=m,$=T,V=C):(d=h,M=c,R=g,P=f,U=m,O=b,$=C,V=T)):A>=S?(L=c,N=f,G=b,j=T,c>=0?(d=h,M=o,R=g,P=p,U=m,O=x,$=C,V=u):(d=o,M=h,R=p,P=g,U=x,O=m,$=u,V=C)):(L=h,N=g,G=m,j=C,h>=0?(d=o,M=c,R=p,P=f,U=x,O=b,$=u,V=T):(d=c,M=o,R=f,P=p,U=b,O=x,$=T,V=u)),L===0)return null;let X=d/L,ee=M/L,ge=1/L,Se=R-X*N,We=P-ee*N,Z=U-X*G,pe=O-ee*G,be=$-X*j,Ce=V-ee*j,ue=be*pe-Ce*Z,De=Se*Ce-We*be,nt=Z*We-pe*Se;if(s){if(ue<0||De<0||nt<0)return null}else if((ue<0||De<0||nt<0)&&(ue>0||De>0||nt>0))return null;let Pe=ue+De+nt;if(Pe===0)return null;let Je=ge*(ue*N+De*G+nt*j);return(Pe>0?Je<0:Je>0)?null:this.at(Je/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Er=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fl=new ht,ri=new Tr,Zs=new Bi,Ol=new k,Js=new k,$s=new k,Ks=new k,Bl=new k,zl=new k,kl=new k,Qs=new Ge,js=new Ge,er=new Ge,ao=new tt,tr=new tt,Gl=new k,nr=new k,yt=class extends Gt{constructor(e=new on,t=new Er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){tr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=o[c];p!==0&&(ao.fromBufferAttribute(a[c],t),l?tr.addScaledVector(ao,p):tr.addScaledVector(ao.sub(n),p))}n.add(tr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!(Zs.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Zs,Ol)===null||ri.origin.distanceToSquared(Ol)>(e.far-e.near)**2))&&(Fl.copy(r).invert(),ri.copy(e.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let m=f[x],u=a[m.materialIndex],T=Math.max(m.start,g.start),C=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let E=T,A=C;E<A;E+=3){let S=l.getX(E),d=l.getX(E+1),M=l.getX(E+2);s=ir(this,u,e,n,c,h,p,S,d,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let m=x,u=b;m<u;m+=3){let T=l.getX(m),C=l.getX(m+1),E=l.getX(m+2);s=ir(this,a,e,n,c,h,p,T,C,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let m=f[x],u=a[m.materialIndex],T=Math.max(m.start,g.start),C=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let E=T,A=C;E<A;E+=3){let S=E,d=E+1,M=E+2;s=ir(this,u,e,n,c,h,p,S,d,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let m=x,u=b;m<u;m+=3){let T=m,C=m+1,E=m+2;s=ir(this,a,e,n,c,h,p,T,C,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Kh(i,e,t,n,s,r,a,l){let o;if(e.side===Et?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===$n,l),o===null)return null;nr.copy(l),nr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nr);return c<t.near||c>t.far?null:{distance:c,point:nr.clone(),object:i}}function ir(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Js),i.getVertexAttribute("position",o,$s),i.getVertexAttribute("position",c,Ks);let h=Kh(i,e,t,n,Js,$s,Ks,Gl);if(h){let p=new k;ls.getBarycoord(Gl,Js,$s,Ks,p),s&&(i.getVertexAttribute("uv",l,Qs),i.getVertexAttribute("uv",o,js),i.getVertexAttribute("uv",c,er),h.uv=new Ge().addScaledVector(Qs,p.x).addScaledVector(js,p.y).addScaledVector(er,p.z)),r&&(i.getVertexAttribute("uv1",l,Qs),i.getVertexAttribute("uv1",o,js),i.getVertexAttribute("uv1",c,er),h.uv1=new Ge().addScaledVector(Qs,p.x).addScaledVector(js,p.y).addScaledVector(er,p.z)),a&&(i.getVertexAttribute("normal",l,Bl),i.getVertexAttribute("normal",o,zl),i.getVertexAttribute("normal",c,kl),h.normal=new k().addScaledVector(Bl,p.x).addScaledVector(zl,p.y).addScaledVector(kl,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new k,materialIndex:0};ls.getNormal(Js,$s,Ks,f.normal),h.face=f,h.barycoord=p}return h}var hi=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,l,o,c=ut,h=ut,p,f){super(null,a,l,o,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ai=new Bi,Qh=new Ge(.5,.5),sr=new k,Wn=class{constructor(e=new an,t=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kt,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],p=r[5],f=r[6],g=r[7],x=r[8],b=r[9],m=r[10],u=r[11],T=r[12],C=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-a,g-h,u-x,A-T).normalize(),s[1].setComponents(c+a,g+h,u+x,A+T).normalize(),s[2].setComponents(c+l,g+p,u+b,A+C).normalize(),s[3].setComponents(c-l,g-p,u-b,A-C).normalize(),n)s[4].setComponents(o,f,m,E).normalize(),s[5].setComponents(c-o,g-f,u-m,A-E).normalize();else if(s[4].setComponents(c-o,g-f,u-m,A-E).normalize(),t===Kt)s[5].setComponents(c+o,g+f,u+m,A+E).normalize();else if(t===Di)s[5].setComponents(o,f,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){ai.center.set(0,0,0);let t=Qh.distanceTo(e.center);return ai.radius=.7071067811865476+t,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sr.x=s.normal.x>0?e.max.x:e.min.x,sr.y=s.normal.y>0?e.max.y:e.min.y,sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vl=new ht,Ar=class i{constructor(){this.coordinateSystem=Kt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wn),n[s].setFromProjectionMatrix(Vl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var us=class extends Ot{constructor(e=[],t=Un,n,s,r,a,l,o,c,h){super(e,t,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ds=class extends Ot{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends Ot{constructor(e,t,n=ln,s,r,a,l=ut,o=ut,c,h=gn,p=1){if(h!==gn&&h!==Mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ui(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fs=class extends Dn{constructor(e,t=ln,n=Un,s,r,a=ut,l=ut,o,c=gn){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,o,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ps=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zi=class i extends on{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],p=[],f=0,g=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(p,2));function x(b,m,u,T,C,E,A,S,d,M,L){let R=E/d,P=A/M,N=E/2,U=A/2,O=S/2,G=d+1,$=M+1,V=0,j=0,X=new k;for(let ee=0;ee<$;ee++){let ge=ee*P-U;for(let Se=0;Se<G;Se++){let We=Se*R-N;X[b]=We*T,X[m]=ge*C,X[u]=O,c.push(X.x,X.y,X.z),X[b]=0,X[m]=0,X[u]=S>0?1:-1,h.push(X.x,X.y,X.z),p.push(Se/d),p.push(1-ee/M),V+=1}}for(let ee=0;ee<M;ee++)for(let ge=0;ge<d;ge++){let Se=f+ge+G*ee,We=f+ge+G*(ee+1),Z=f+(ge+1)+G*(ee+1),pe=f+(ge+1)+G*ee;o.push(Se,We,pe),o.push(We,Z,pe),j+=6}l.addGroup(g,j,L),g+=j,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ms=class i extends on{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],g=[],x=0,b=[],m=n/2,u=0;T(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(g,2));function T(){let E=new k,A=new k,S=0,d=(t-e)/n;for(let M=0;M<=r;M++){let L=[],R=M/r,P=R*(t-e)+e;for(let N=0;N<=s;N++){let U=N/s,O=U*o+l,G=Math.sin(O),$=Math.cos(O);A.x=P*G,A.y=-R*n+m,A.z=P*$,p.push(A.x,A.y,A.z),E.set(G,d,$).normalize(),f.push(E.x,E.y,E.z),g.push(U,1-R),L.push(x++)}b.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let R=b[L][M],P=b[L+1][M],N=b[L+1][M+1],U=b[L][M+1];(e>0||L!==0)&&(h.push(R,P,U),S+=3),(t>0||L!==r-1)&&(h.push(P,N,U),S+=3)}c.addGroup(u,S,0),u+=S}function C(E){let A=x,S=new Ge,d=new k,M=0,L=E===!0?e:t,R=E===!0?1:-1;for(let N=1;N<=s;N++)p.push(0,m*R,0),f.push(0,R,0),g.push(.5,.5),x++;let P=x;for(let N=0;N<=s;N++){let O=N/s*o+l,G=Math.cos(O),$=Math.sin(O);d.x=L*$,d.y=m*R,d.z=L*G,p.push(d.x,d.y,d.z),f.push(0,R,0),S.x=G*.5+.5,S.y=$*.5*R+.5,g.push(S.x,S.y),x++}for(let N=0;N<s;N++){let U=A+N,O=P+N;E===!0?h.push(O,O+1,U):h.push(O+1,O,U),M+=3}c.addGroup(u,M,E===!0?1:2),u+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xn=class i extends on{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,p=e/l,f=t/o,g=[],x=[],b=[],m=[];for(let u=0;u<h;u++){let T=u*f-a;for(let C=0;C<c;C++){let E=C*p-r;x.push(E,-T,0),b.push(0,0,1),m.push(C/l),m.push(1-u/o)}}for(let u=0;u<o;u++)for(let T=0;T<l;T++){let C=T+c*u,E=T+c*(u+1),A=T+1+c*(u+1),S=T+1+c*u;g.push(C,E,S),g.push(E,A,S)}this.setIndex(g),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(b,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var gs=class i extends on{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],p=new k,f=new k,g=[],x=[],b=[],m=[];for(let u=0;u<=n;u++){let T=[],C=u/n,E=a+C*l,A=e*Math.cos(E),S=Math.sqrt(e*e-A*A),d=0;u===0&&a===0?d=.5/t:u===n&&o===Math.PI&&(d=-.5/t);for(let M=0;M<=t;M++){let L=M/t,R=s+L*r;p.x=-S*Math.cos(R),p.y=A,p.z=S*Math.sin(R),x.push(p.x,p.y,p.z),f.copy(p).normalize(),b.push(f.x,f.y,f.z),m.push(L+d,1-C),T.push(c++)}h.push(T)}for(let u=0;u<n;u++)for(let T=0;T<t;T++){let C=h[u][T+1],E=h[u][T],A=h[u+1][T],S=h[u+1][T+1];(u!==0||a>0)&&g.push(C,E,S),(u!==n-1||o<Math.PI)&&g.push(E,A,S)}this.setIndex(g),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(b,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function gi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hl(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hl(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dt(i){let e={};for(let t=0;t<i.length;t++){let n=gi(i[t]);for(let s in n)e[s]=n[s]}return e}function Hl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Nc={clone:gi,merge:Dt},eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gi(e.uniforms),this.uniformsGroups=jh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wr=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nn=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ki=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rr=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ri(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cr=class extends qn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:co,endingEnd:co}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ho:r=e,l=2*t-n;break;case uo:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case ho:a=e,o=2*n-t;break;case uo:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),b=x*x,m=b*x,u=-f*m+2*f*b-f*x,T=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*x+1,C=(-1-g)*m+(1.5+g)*b+.5*x,E=g*m-g*b;for(let A=0;A!==l;++A)r[A]=u*a[h+A]+T*a[c+A]+C*a[o+A]+E*a[p+A];return r}},Ir=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(s-t),p=1-h;for(let f=0;f!==l;++f)r[f]=a[c+f]*p+a[o+f]*h;return r}},Pr=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Lr=class extends qn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-t)/(s-t),b=1-x;for(let m=0;m!==l;++m)r[m]=a[c+m]*b+a[o+m]*x;return r}let f=l*2,g=e-1;for(let x=0;x!==l;++x){let b=a[c+x],m=a[o+x],u=g*f+x*2,T=p[u],C=p[u+1],E=e*f+x*2,A=h[E],S=h[E+1],d=iu(n,t,T,A,s);r[x]=Uc(d,b,C,S,m)}return r}};function Uc(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function nu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function iu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Uc(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=nu(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Yt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ri(t,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ri(e.times,Array),values:Ri(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),rr(e.settings)&&(n.settings={inTangents:Ri(e.settings.inTangents,Array),outTangents:Ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ir(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case is:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case cr:t=this.InterpolantFactoryMethodSmooth;break;case lo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return cr;case this.InterpolantFactoryMethodBezier:return lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;rr(this.settings)&&(Wl(this.settings.inTangents,e),Wl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;rr(this.settings)&&(Xl(this.settings.inTangents,e),Xl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Ne("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Ne("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Ih(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cr,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let p=l*n,f=p-n,g=p+n;for(let x=0;x!==n;++x){let b=t[p+x];if(b!==t[f+x]||b!==t[g+x]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let p=l*n,f=a*n;for(let g=0;g!==n;++g)t[f+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,rr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yt.prototype.ValueTypeName="";Yt.prototype.TimeBufferType=Float32Array;Yt.prototype.ValueBufferType=Float32Array;Yt.prototype.DefaultInterpolation=vr;var Yn=class extends Yt{constructor(e,t,n){super(e,t,n)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=is;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}};Dr.prototype.ValueTypeName="color";var Nr=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}};Nr.prototype.ValueTypeName="number";var Ur=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)xn.slerpFlat(r,0,a,c-l,a,c,o);return r}},_s=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ur(this.times,this.values,this.getValueSize(),e)}};_s.prototype.ValueTypeName="quaternion";_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Yt{constructor(e,t,n){super(e,t,n)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=is;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends Yt{constructor(e,t,n,s){super(e,t,n,s)}};Fr.prototype.ValueTypeName="vector";var Or=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let g=c[p],x=c[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fc=new Or,Br=class{constructor(e){this.manager=e!==void 0?e:Fc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vs=class extends xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},oo=new ht,ql=new k,Yl=new k,zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Vt,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wn,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(ql),Yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(oo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Di||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ar=new k,or=new xn,fn=new k,ys=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Kt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ar,or,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ar,or,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gn=new k,Zl=new Ge,Jl=new Ge,Ft=class extends ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Zl,Jl),t.subVectors(Jl,Zl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ms=class extends ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fo=class extends zr{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new fo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Jn=class extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ci=-90,Ii=1,Vi=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Ci,Ii,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Ci,Ii,e,t);r.layers=this.layers,this.add(r);let a=new Ft(Ci,Ii,e,t);a.layers=this.layers,this.add(a);let l=new Ft(Ci,Ii,e,t);l.layers=this.layers,this.add(l);let o=new Ft(Ci,Ii,e,t);o.layers=this.layers,this.add(o);let c=new Ft(Ci,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Kt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Di)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},kr=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qo="\\[\\]\\.:\\/",su=new RegExp("["+qo+"]","g"),Yo="[^"+qo+"]",ru="[^"+qo.replace("\\.","")+"]",au=/((?:WC+[\/:])*)/.source.replace("WC",Yo),ou=/(WCOD+)?/.source.replace("WCOD",ru),lu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo),cu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo),hu=new RegExp("^"+au+ou+lu+cu+"$"),uu=["material","materials","bones","map"],lr=["__proto__","constructor","prototype"],po=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(su,"")}static parseTrackName(e){let t=hu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(lr.includes(n)||lr.includes(t.objectIndex)||lr.includes(s)||lr.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=po;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xg=new Float32Array(1);var jo=class jo{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};jo.prototype.isMatrix2=!0;var mo=jo;var Cn=du();function du(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function fu(i){Math.abs(i)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),i=qe(i,-65504,65504),Cn.floatView[0]=i;let e=Cn.uint32View[0],t=e>>23&511;return Cn.baseTable[t]+((e&8388607)>>Cn.shiftTable[t])}function pu(i){let e=i>>10;return Cn.uint32View[0]=Cn.mantissaTable[Cn.offsetTable[e]+(i&1023)]+Cn.exponentTable[e],Cn.floatView[0]}var Hi=class{static toHalfFloat(e){return fu(e)}static fromHalfFloat(e){return pu(e)}};function Zo(i,e,t,n){let s=mu(n);switch(t){case Uo:return i*e;case Oo:return i*e/s.components*s.byteLength;case qr:return i*e/s.components*s.byteLength;case Qn:return i*e*2/s.components*s.byteLength;case Yr:return i*e*2/s.components*s.byteLength;case Fo:return i*e*3/s.components*s.byteLength;case Jt:return i*e*4/s.components*s.byteLength;case Zr:return i*e*4/s.components*s.byteLength;case Es:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ws:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:case Qr:return Math.max(i,16)*Math.max(e,8)/4;case Jr:case Kr:return Math.max(i,8)*Math.max(e,8)/2;case jr:case ea:case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case Cs:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case va:case ya:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Is:case Ta:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mu(i){switch(i){case Vt:case Po:return{byteLength:1,components:1};case qi:case Lo:case Zt:return{byteLength:2,components:1};case Wr:case Xr:return{byteLength:2,components:4};case ln:case Hr:case Qt:return{byteLength:4,components:1};case Do:case No:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _u(i){let e=new WeakMap;function t(o,c){let h=o.array,p=o.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,p),o.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,h){let p=c.array,f=c.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,p);else{f.sort(s);let g=0;for(let x=1;x<f.length;x++){let b=f[g],m=f[x];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++g,f[g]=m)}f.length=g+1;for(let x=0,b=f.length;x<b;x++){let m=f[x];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Su=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Au=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Gu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ju=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ju=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,td=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,id=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,od=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ld=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,cd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ud=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,md=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,gd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_d=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pd=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,af=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,of=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,df=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ff=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ef=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Af=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Df=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ff=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Of=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$f=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:xu,alphahash_pars_fragment:vu,alphamap_fragment:yu,alphamap_pars_fragment:Mu,alphatest_fragment:Su,alphatest_pars_fragment:bu,aomap_fragment:Tu,aomap_pars_fragment:Eu,batching_pars_vertex:Au,batching_vertex:wu,begin_vertex:Ru,beginnormal_vertex:Cu,bsdfs:Iu,iridescence_fragment:Pu,bumpmap_pars_fragment:Lu,clipping_planes_fragment:Du,clipping_planes_pars_fragment:Nu,clipping_planes_pars_vertex:Uu,clipping_planes_vertex:Fu,color_fragment:Ou,color_pars_fragment:Bu,color_pars_vertex:zu,color_vertex:ku,common:Gu,defaultnormal_vertex:Vu,displacementmap_pars_vertex:Hu,displacementmap_vertex:Wu,emissivemap_fragment:Xu,emissivemap_pars_fragment:qu,colorspace_fragment:Yu,colorspace_pars_fragment:Zu,envmap_fragment:Ju,envmap_common_pars_fragment:$u,envmap_pars_fragment:Ku,envmap_pars_vertex:Qu,envmap_physical_pars_fragment:cd,envmap_vertex:ju,fog_vertex:ed,fog_pars_vertex:td,fog_fragment:nd,fog_pars_fragment:id,gradientmap_pars_fragment:sd,lightmap_pars_fragment:rd,lights_lambert_fragment:ad,lights_lambert_pars_fragment:od,lights_pars_begin:ld,lights_toon_fragment:hd,lights_toon_pars_fragment:ud,lights_phong_fragment:dd,lights_phong_pars_fragment:fd,lights_physical_fragment:pd,lights_physical_pars_fragment:md,lights_fragment_begin:gd,lights_fragment_maps:_d,lights_fragment_end:xd,lightprobes_pars_fragment:vd,logdepthbuf_fragment:yd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:bd,map_fragment:Td,map_pars_fragment:Ed,map_particle_fragment:Ad,map_particle_pars_fragment:wd,metalnessmap_fragment:Rd,metalnessmap_pars_fragment:Cd,morphinstance_vertex:Id,morphcolor_vertex:Pd,morphnormal_vertex:Ld,morphtarget_pars_vertex:Dd,morphtarget_vertex:Nd,normal_fragment_begin:Ud,normal_fragment_maps:Fd,normal_pars_fragment:Od,normal_pars_vertex:Bd,normal_vertex:zd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Gd,clearcoat_normal_fragment_maps:Vd,clearcoat_pars_fragment:Hd,iridescence_pars_fragment:Wd,opaque_fragment:Xd,packing:qd,premultiplied_alpha_fragment:Yd,project_vertex:Zd,dithering_fragment:Jd,dithering_pars_fragment:$d,roughnessmap_fragment:Kd,roughnessmap_pars_fragment:Qd,shadowmap_pars_fragment:jd,shadowmap_pars_vertex:ef,shadowmap_vertex:tf,shadowmask_pars_fragment:nf,skinbase_vertex:sf,skinning_pars_vertex:rf,skinning_vertex:af,skinnormal_vertex:of,specularmap_fragment:lf,specularmap_pars_fragment:cf,tonemapping_fragment:hf,tonemapping_pars_fragment:uf,transmission_fragment:df,transmission_pars_fragment:ff,uv_pars_fragment:pf,uv_pars_vertex:mf,uv_vertex:gf,worldpos_vertex:_f,background_vert:xf,background_frag:vf,backgroundCube_vert:yf,backgroundCube_frag:Mf,cube_vert:Sf,cube_frag:bf,depth_vert:Tf,depth_frag:Ef,distance_vert:Af,distance_frag:wf,equirect_vert:Rf,equirect_frag:Cf,linedashed_vert:If,linedashed_frag:Pf,meshbasic_vert:Lf,meshbasic_frag:Df,meshlambert_vert:Nf,meshlambert_frag:Uf,meshmatcap_vert:Ff,meshmatcap_frag:Of,meshnormal_vert:Bf,meshnormal_frag:zf,meshphong_vert:kf,meshphong_frag:Gf,meshphysical_vert:Vf,meshphysical_frag:Hf,meshtoon_vert:Wf,meshtoon_frag:Xf,points_vert:qf,points_frag:Yf,shadow_vert:Zf,shadow_frag:Jf,sprite_vert:$f,sprite_frag:Kf},Ns=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new us(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new zi(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:di});r.uniforms.tEquirect.value=t;let a=new yt(s,r),l=t.minFilter;return t.minFilter===yn&&(t.minFilter=vt),new Vi(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ca=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vi(1,10,null),this._boxMesh=new yt(new zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Un||e.mapping===Kn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ia(i,e,t){return new Ns(i,{minFilter:yn,generateMipmaps:e,type:Zt,colorSpace:ss,depthBuffer:t})}function Ji(i,e,t){return new qt({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Et,blending:di,depthTest:!1,depthWrite:!1})}function Oc(i){return Ji(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bc(i){return Ji(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qf=256,zc=256,jf=512,nl=class{constructor(e){this._cubeMapGenerator=new Ca(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Aa(6/r),16),Qf),l=Math.min(2*a,zc),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ia(a,!1,!1),n.texture.minFilter=vt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ep());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Un||e.mapping===Kn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Aa(s),zc),jf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ia(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ep(){return Ji("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var _e={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},bn={basic:{uniforms:Dt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Dt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Dt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Dt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Dt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Be(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Dt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Dt([_e.points,_e.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Dt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Dt([_e.common,_e.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Dt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Dt([_e.sprite,_e.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Dt([_e.common,_e.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Dt([_e.lights,_e.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};bn.physical={uniforms:Dt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var wa={r:0,b:0,g:0},tp=new ht,rh=new Oe;rh.set(-1,0,0,0,1,0,0,0,1);function np(i,e,t,n,s,r){let a=new Be(0),l=s===!0?0:1,o,c,h=null,p=0,f=null,g=new WeakMap,x=null;function b(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Un||d===Kn||d===bs||d===Ts)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){let S=A.background,d=g.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(A,d));let M=A.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==M){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new nl(i)),d.renderTarget=x.fromTexture(S,M,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function u(A){let S=!1,d=b(A);d===null?C(a,l):d&&d.isColor&&(C(d,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(A,S){let d=b(S);d&&d.isCubeTexture?(c===void 0&&(c=new yt(new zi(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:gi(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rh),c.material.toneMapped=Ze.getTransfer(d.colorSpace)!==je,(h!==d||p!==d.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,p=d.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(o===void 0&&(o=new yt(new Xn(2,2),new qt({name:"BackgroundMaterial",uniforms:gi(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=d,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=Ze.getTransfer(d.colorSpace)!==je,d.matrixAutoUpdate===!0&&d.updateMatrix(),o.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=d,p=d.version,f=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function C(A,S){A.getRGB(wa,Xo(i)),t.buffers.color.setClear(wa.r,wa.g,wa.b,S,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),l=S,C(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,C(a,l)},render:u,addToRenderList:T,dispose:E}}function ip(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(P,N,U,O,G){let $=!1,V=p(P,O,U,N);r!==V&&(r=V,c(r.object)),$=g(P,O,U,G),$&&x(P,O,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,E(P,N,U,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function o(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function p(P,N,U,O){let G=O.wireframe===!0,$=n[N.id];$===void 0&&($={},n[N.id]=$);let V=P.isInstancedMesh===!0?P.id:0,j=$[V];j===void 0&&(j={},$[V]=j);let X=j[U.id];X===void 0&&(X={},j[U.id]=X);let ee=X[G];return ee===void 0&&(ee=f(o()),X[G]=ee),ee}function f(P){let N=[],U=[],O=[];for(let G=0;G<t;G++)N[G]=0,U[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:O,object:P,attributes:{},index:null}}function g(P,N,U,O){let G=r.attributes,$=N.attributes,V=0,j=U.getAttributes();for(let X in j)if(j[X].location>=0){let ge=G[X],Se=$[X];if(Se===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Se=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Se=P.instanceColor)),ge===void 0||ge.attribute!==Se||Se&&ge.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function x(P,N,U,O){let G={},$=N.attributes,V=0,j=U.getAttributes();for(let X in j)if(j[X].location>=0){let ge=$[X];ge===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor));let Se={};Se.attribute=ge,ge&&ge.data&&(Se.data=ge.data),G[X]=Se,V++}r.attributes=G,r.attributesNum=V,r.index=O}function b(){let P=r.newAttributes;for(let N=0,U=P.length;N<U;N++)P[N]=0}function m(P){u(P,0)}function u(P,N){let U=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;U[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),G[P]!==N&&(i.vertexAttribDivisor(P,N),G[P]=N)}function T(){let P=r.newAttributes,N=r.enabledAttributes;for(let U=0,O=N.length;U<O;U++)N[U]!==P[U]&&(i.disableVertexAttribArray(U),N[U]=0)}function C(P,N,U,O,G,$,V){V===!0?i.vertexAttribIPointer(P,N,U,G,$):i.vertexAttribPointer(P,N,U,O,G,$)}function E(P,N,U,O){b();let G=O.attributes,$=U.getAttributes(),V=N.defaultAttributeValues;for(let j in $){let X=$[j];if(X.location>=0){let ee=G[j];if(ee===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),ee!==void 0){let ge=ee.normalized,Se=ee.itemSize,We=e.get(ee);if(We===void 0)continue;let Z=We.buffer,pe=We.type,be=We.bytesPerElement,Ce=pe===i.INT||pe===i.UNSIGNED_INT||ee.gpuType===Hr;if(ee.isInterleavedBufferAttribute){let ue=ee.data,De=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,nt=ee.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Pe=0;Pe<X.locationSize;Pe++)u(X.location+Pe,ue.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)m(X.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Pe=0;Pe<X.locationSize;Pe++)C(X.location+Pe,Se/X.locationSize,pe,ge,De*be,(nt+Se/X.locationSize*Pe)*be,Ce)}else{if(ee.isInstancedBufferAttribute){for(let ue=0;ue<X.locationSize;ue++)u(X.location+ue,ee.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ue=0;ue<X.locationSize;ue++)m(X.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ue=0;ue<X.locationSize;ue++)C(X.location+ue,Se/X.locationSize,pe,ge,Se*be,Se/X.locationSize*ue*be,Ce)}}else if(V!==void 0){let ge=V[j];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(X.location,ge);break;case 3:i.vertexAttrib3fv(X.location,ge);break;case 4:i.vertexAttrib4fv(X.location,ge);break;default:i.vertexAttrib1fv(X.location,ge)}}}}T()}function A(){L();for(let P in n){let N=n[P];for(let U in N){let O=N[U];for(let G in O){let $=O[G];for(let V in $)h($[V].object),delete $[V];delete O[G]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let U in N){let O=N[U];for(let G in O){let $=O[G];for(let V in $)h($[V].object),delete $[V];delete O[G]}}delete n[P.id]}function d(P){for(let N in n){let U=n[N];for(let O in U){let G=U[O];if(G[P.id]===void 0)continue;let $=G[P.id];for(let V in $)h($[V].object),delete $[V];delete G[P.id]}}}function M(P){for(let N in n){let U=n[N],O=P.isInstancedMesh===!0?P.id:0,G=U[O];if(G!==void 0){for(let $ in G){let V=G[$];for(let j in V)h(V[j].object),delete V[j];delete G[$]}delete U[O],Object.keys(U).length===0&&delete n[N]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:m,disableUnusedAttributes:T}}function sp(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function rp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Jt&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(d){let M=d===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Vt&&d!==Qt&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:E,maxSamples:A,samples:S}}function ap(i){let e=this,t=null,n=0,s=!1,r=!1,a=new an,l=new Oe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||n!==0||s;return s=f,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,g){let x=p.clippingPlanes,b=p.clipIntersection,m=p.clipShadows,u=i.get(p);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,C=T*4,E=u.clippingState||null;o.value=E,E=h(x,f,C,g);for(let A=0;A!==C;++A)E[A]=t[A];u.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,f,g,x){let b=p!==null?p.length:0,m=null;if(b!==0){if(m=o.value,x!==!0||m===null){let u=g+b*4,T=f.matrixWorldInverse;l.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let C=0,E=g;C!==b;++C,E+=4)a.copy(p[C]).applyMatrix4(T,l),a.normal.toArray(m,E),m[E+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var kc=256,op=3,lp=20,ah=256,oh=16,cp=3,hp=new k,up=new Be,Zi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ca(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=hp}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=o.autoClear,f=o.autoClearColor,g=o.autoClearDepth,x=o.autoClearStencil,b=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null&&(e.background=o.getClearColor(up));let m=new Vi(n,s,h);return m.position.copy(l),m.update(o,e),o.autoClear=p,o.autoClearColor=f,o.autoClearDepth=g,o.autoClearStencil=x,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kc,Aa(e))}_fromTexture(e,t){e.mapping===Un||e.mapping===Kn?this._setSize(e.image.length===0?kc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ia(e,!1,!1),n=Math.log2(e)-op;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ia(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dp(),this._integrationMaterial=fp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/oh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-cp)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(ah*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function dp(){return Ji("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ah}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fp(){return Ji("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pp(){return Ji("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===bs||g===Ts)if(e.has(f)){let x=e.get(f).texture;return l(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let b=new Ns(x.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),l(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,x=g===bs||g===Ts,b=g===Un||g===Kn;if(x||b){let m=t.get(f),u=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return n===null&&(n=new Zi(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let T=f.image;return x&&T&&T.height>0||b&&T&&o(T)?(n===null&&(n=new Zi(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,g){return g===bs?f.mapping=Un:g===Ts&&(f.mapping=Kn),f}function o(f){let g=0,x=6;for(let b=0;b<x;b++)f[b]!==void 0&&g++;return g===x}function c(f){let g=f.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function gp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mn("WebGLRenderer: "+n+" extension not supported."),s}}}function _p(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function l(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",l),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",l),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(x){let b=x.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function p(x){let b=x.index,m=x.attributes.position,u=0;if(m===void 0)return;let T=b!==null?b.count:m.count-1,C=m.count>=65535?hs:cs,E=new C(Math.ceil(T/3)*6,1),A=E.array;if(b!==null){let d=b.array;u=b.version;for(let M=0,L=0;M<T;M+=3){let R=d[M+0],P=d[M+1],N=d[M+2];A[L++]=R,A[L++]=P,A[L++]=P,A[L++]=N,A[L++]=N,A[L++]=R}}else{u=m.version;for(let d=0,M=0;d<T;d+=3){let L=d+0,R=d+1,P=d+2;A[M++]=L,A[M++]=R,A[M++]=R,A[M++]=P,A[M++]=P,A[M++]=L}}E.version=u;let S=r.get(x);S&&e.remove(S),r.set(x,E)}function f(x){let b=r.get(x);if(b){let m=x.index;m!==null&&b.version<m.version&&p(x)}else p(x);return r.get(x)}function g(){for(let x in s){let b=s[x].deref();b!==void 0&&o(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:g}}function xp(i,e,t){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function o(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*a,g),t.update(f,n,g))}function h(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let b=0;for(let m=0;m<g;m++)b+=f[m];t.update(b,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function vp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yp(i,e,t){let n=new WeakMap,s=new tt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==p){let L=function(){d.dispose(),n.delete(l),l.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let g=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],C=0;g===!0&&(C=1),x===!0&&(C=2),b===!0&&(C=3);let E=l.attributes.position.count*C,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let S=new Float32Array(E*A*4*p),d=new ci(S,E,A,p);d.type=Qt,d.needsUpdate=!0;let M=C*4;for(let R=0;R<p;R++){let P=m[R],N=u[R],U=T[R],O=E*A*4*R;for(let G=0;G<P.count;G++){let $=G*M;g===!0&&(s.fromBufferAttribute(P,G),S[O+$+0]=s.x,S[O+$+1]=s.y,S[O+$+2]=s.z,S[O+$+3]=0),x===!0&&(s.fromBufferAttribute(N,G),S[O+$+4]=s.x,S[O+$+5]=s.y,S[O+$+6]=s.z,S[O+$+7]=0),b===!0&&(s.fromBufferAttribute(U,G),S[O+$+8]=s.x,S[O+$+9]=s.y,S[O+$+10]=s.z,S[O+$+11]=U.itemSize===4?s.w:1)}}f={count:p,texture:d,size:new Ge(E,A)},n.set(l,f),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let x=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mp(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,f=e.get(c,p);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var Sp={[bo]:"LINEAR_TONE_MAPPING",[To]:"REINHARD_TONE_MAPPING",[Eo]:"CINEON_TONE_MAPPING",[Ss]:"ACES_FILMIC_TONE_MAPPING",[wo]:"AGX_TONE_MAPPING",[Ro]:"NEUTRAL_TONE_MAPPING",[Ao]:"CUSTOM_TONE_MAPPING"};function bp(i,e,t,n,s,r){let a=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new on;h.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ft([0,2,0,0,2,0],2));let p=new wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new yt(h,p),g=new Ms(-1,1,1,-1,0,1),x=null,b=null,m=!1,u,T=null,C=[],E=!1,A=performance.now();this.setSize=function(S,d){a.setSize(S,d),l!==null&&l.setSize(S,d),o!==null&&o.setSize(S,d);for(let M=0;M<C.length;M++){let L=C[M];L.setSize&&L.setSize(S,d)}},this.setEffects=function(S){C=S,E=C.length>0&&C[0].isRenderPass===!0;let d=a.width,M=a.height;C.length>0&&l===null&&(l=new Xt(d,M,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),o=new Xt(d,M,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&C.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Dn(d,M),r===!0&&(c.format=Mn,c.type=pi)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<C.length;R++){let P=C[R];P.setSize&&P.setSize(d,M),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,d){if(m||S.toneMapping===vn&&C.length===0)return!1;if(T=d,d!==null){let M=d.width,L=d.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return E===!1&&S.setRenderTarget(a),u=S.toneMapping,S.toneMapping=vn,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=u,m=!0;let d=performance.now(),M=(d-A)/1e3;A=d;let L=a,R=l;for(let P=0;P<C.length;P++){let N=C[P];N.enabled!==!1&&(N.render(S,R,L,M),N.needsSwap!==!1&&(L=R,R=R===l?o:l))}if(x!==S.outputColorSpace||b!==S.toneMapping){x=S.outputColorSpace,b=S.toneMapping,p.defines={},Ze.getTransfer(x)===je&&(p.defines.SRGB_TRANSFER="");let P=Sp[b];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(T),S.render(f,g),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var lh=new Ot,ch=new Dn(1,1),hh=new fs(1),uh=new ci,dh=new br,fh=new us,Gc=[],Vc=[],Hc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function $i(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gc[s];if(r===void 0&&(r=new Float32Array(s),Gc[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function La(i,e){let t=Vc[e];t===void 0&&(t=new Int32Array(e),Vc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function Ap(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function Rp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,n))return;Xc.set(n),i.uniformMatrix2fv(this.addr,!1,Xc),St(t,n)}}function Cp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,n))return;Wc.set(n),i.uniformMatrix3fv(this.addr,!1,Wc),St(t,n)}}function Ip(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,n))return;Hc.set(n),i.uniformMatrix4fv(this.addr,!1,Hc),St(t,n)}}function Pp(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function Up(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function Op(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function Bp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function Da(i){return i.version===0&&(i.compareFunction=Go,i.needsUpdate=!0),i}function zp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Da(ch):r=lh,t.setTexture2D(e||r,s)}function kp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dh,s)}function Gp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Da(hh):r=fh,t.setTextureCube(e||r,s)}function Vp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||uh,s)}function Hp(i){switch(i){case 5126:return Tp;case 35664:return Ep;case 35665:return Ap;case 35666:return wp;case 35674:return Rp;case 35675:return Cp;case 35676:return Ip;case 5124:case 35670:return Pp;case 35667:case 35671:return Lp;case 35668:case 35672:return Dp;case 35669:case 35673:return Np;case 5125:return Up;case 36294:return Fp;case 36295:return Op;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Vp}}function Wp(i,e){i.uniform1fv(this.addr,e)}function Xp(i,e){let t=$i(e,this.size,2);i.uniform2fv(this.addr,t)}function qp(i,e){let t=$i(e,this.size,3);i.uniform3fv(this.addr,t)}function Yp(i,e){let t=$i(e,this.size,4);i.uniform4fv(this.addr,t)}function Zp(i,e){let t=$i(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jp(i,e){let t=$i(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $p(i,e){let t=$i(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kp(i,e){i.uniform1iv(this.addr,e)}function Qp(i,e){i.uniform2iv(this.addr,e)}function jp(i,e){i.uniform3iv(this.addr,e)}function em(i,e){i.uniform4iv(this.addr,e)}function tm(i,e){i.uniform1uiv(this.addr,e)}function nm(i,e){i.uniform2uiv(this.addr,e)}function im(i,e){i.uniform3uiv(this.addr,e)}function sm(i,e){i.uniform4uiv(this.addr,e)}function rm(i,e,t){let n=this.cache,s=e.length,r=La(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Da(ch):a=lh;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function am(i,e,t){let n=this.cache,s=e.length,r=La(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||dh,r[a])}function om(i,e,t){let n=this.cache,s=e.length,r=La(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Da(hh):a=fh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function lm(i,e,t){let n=this.cache,s=e.length,r=La(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||uh,r[a])}function cm(i){switch(i){case 5126:return Wp;case 35664:return Xp;case 35665:return qp;case 35666:return Yp;case 35674:return Zp;case 35675:return Jp;case 35676:return $p;case 5124:case 35670:return Kp;case 35667:case 35671:return Qp;case 35668:case 35672:return jp;case 35669:case 35673:return em;case 5125:return tm;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return lm}}var il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hp(t.type)}},sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cm(t.type)}},rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},el=/(\w+)(\])?(\[|\.)?/g;function qc(i,e){i.seq.push(e),i.map[e.id]=e}function hm(i,e,t){let n=i.name,s=n.length;for(el.lastIndex=0;;){let r=el.exec(n),a=el.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){qc(t,c===void 0?new il(l,i,e):new sl(l,i,e));break}else{let p=t.map[l];p===void 0&&(p=new rl(l),qc(t,p)),t=p}}}var Yi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);hm(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var um=37297,dm=0;function fm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Zc=new Oe;function pm(i){Ze._getMatrix(Zc,Ze.workingColorSpace,i);let e=`mat3( ${Zc.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case rs:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fm(i.getShaderSource(e),l)}else return r}function mm(i,e){let t=pm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gm={[bo]:"Linear",[To]:"Reinhard",[Eo]:"Cineon",[Ss]:"ACESFilmic",[wo]:"AgX",[Ro]:"Neutral",[Ao]:"Custom"};function _m(i,e){let t=gm[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ra=new k;function xm(){Ze.getLuminanceCoefficients(Ra);let i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function ym(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Ds(i){return i!==""}function $c(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(Sm,bm)}function bm(i,e){let t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return al(t)}var Tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(Tm,Em)}function Em(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Am={[ui]:"SHADOWMAP_TYPE_PCF",[Wi]:"SHADOWMAP_TYPE_VSM"};function wm(i){return Am[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rm={[Kn]:"ENVMAP_MODE_REFRACTION"};function Cm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Im={[So]:"ENVMAP_BLENDING_MULTIPLY",[_c]:"ENVMAP_BLENDING_MIX",[xc]:"ENVMAP_BLENDING_ADD"};function Pm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Im[i.combine]||"ENVMAP_BLENDING_NONE"}function Lm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=wm(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cm(t),p=Pm(t),f=vm(t),g=ym(r),x=s.createProgram(),b,m,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`)):(b=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),m=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vn?"#define TONE_MAPPING":"",t.toneMapping!==vn?He.tonemapping_pars_fragment:"",t.toneMapping!==vn?_m("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,mm("linearToOutputTexel",t.outputColorSpace),xm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),a=al(a),a=$c(a,t),a=Kc(a,t),l=al(l),l=$c(l,t),l=Kc(l,t),a=Qc(a),l=Qc(l),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=u+b+a,C=u+m+l,E=Yc(s,s.VERTEX_SHADER,T),A=Yc(s,s.FRAGMENT_SHADER,C);s.attachShader(x,E),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(A)||"",O=P.trim(),G=N.trim(),$=U.trim(),V=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,A);else{let X=Jc(s,E,"vertex"),ee=Jc(s,A,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+X+`
`+ee)}else O!==""?Ue("WebGLProgram: Program Info Log:",O):(G===""||$==="")&&(j=!1);j&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:G,prefix:b},fragmentShader:{log:$,prefix:m}})}s.deleteShader(E),s.deleteShader(A),d=new Yi(s,x),M=Mm(s,x)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,um)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var Dm=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ll(e),t.set(e,n)),n}},ll=class{constructor(e){this.id=Dm++,this.code=e,this.usedTimes=0}};function Nm(i){return i===Qn||i===Cs||i===Is}function Um(i,e,t,n,s,r){let a=new os,l=new ol,o=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return o.add(d),d===0?"uv":`uv${d}`}function x(d,M,L,R,P,N){let U=R.fog,O=P.geometry,G=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,$=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,V=e.get(d.envMap||G,$),j=f[d.type],X=n.precision;d.precision!==null&&(X=n.getMaxPrecision(d.precision),X!==d.precision&&Ue("WebGLProgram.getParameters:",d.precision,"not supported, using",X,"instead."));let ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=ee!==void 0?ee.length:0,Se=0;O.morphAttributes.position!==void 0&&(Se=1),O.morphAttributes.normal!==void 0&&(Se=2),O.morphAttributes.color!==void 0&&(Se=3);let We,Z,pe,be;if(j){let me=bn[j];We=me.vertexShader,Z=me.fragmentShader}else{We=d.vertexShader,Z=d.fragmentShader;let me=l.getVertexShaderStage(d),Ve=l.getFragmentShaderStage(d);l.update(d,me,Ve),pe=me.id,be=Ve.id}let Ce=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),De=P.isInstancedMesh===!0,nt=P.isBatchedMesh===!0,Pe=!!d.map,Je=!!d.matcap,et=!!V,ze=et&&V.isPMREMTexture===!0,pt=!!d.aoMap,st=!!d.lightMap,At=!!d.bumpMap&&d.wireframe===!1,rt=!!d.normalMap,zt=!!d.displacementMap,_t=!!d.emissiveMap,Tt=!!d.metalnessMap,kt=!!d.roughnessMap,wt=d.anisotropy>0,F=d.clearcoat>0,K=d.diffuseRoughness>0,xe=d.dispersion>0,re=d.retroreflectivity>0,se=d.iridescence>0,Ke=d.sheen>0,Te=d.transmission>0,ye=wt&&!!d.anisotropyMap,y=F&&!!d.clearcoatMap,_=F&&!!d.clearcoatNormalMap,D=F&&!!d.clearcoatRoughnessMap,Q=K&&!!d.diffuseRoughnessMap,J=se&&!!d.iridescenceMap,ae=se&&!!d.iridescenceThicknessMap,he=Ke&&!!d.sheenColorMap,q=Ke&&!!d.sheenRoughnessMap,Y=!!d.specularMap,ce=!!d.specularColorMap,Me=!!d.specularIntensityMap,w=Te&&!!d.transmissionMap,W=Te&&!!d.thicknessMap,ne=!!d.gradientMap,te=!!d.alphaMap,le=d.alphaTest>0,oe=!!d.alphaHash,Le=!!d.extensions,ie=vn;d.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=i.toneMapping);let ke=ze?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,we={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:We,fragmentShader:Z,defines:d.defines,customVertexShaderID:pe,customFragmentShaderID:be,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:X,batching:nt,batchingColor:nt&&P._colorsTexture!==null,instancing:De,instancingColor:De&&P.instanceColor!==null,instancingMorph:De&&P.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Pe,matcap:Je,envMap:et,envMapMode:et&&V.mapping,envMapPMREM:ze,envMapMaxLod:ze?ke.length-1:null,envMapSize:ze?ke[0].width:null,aoMap:pt,lightMap:st,bumpMap:At,normalMap:rt,displacementMap:zt,emissiveMap:_t,normalMapObjectSpace:rt&&d.normalMapType===Mc,normalMapTangentSpace:rt&&d.normalMapType===Ea,packedNormalMap:rt&&d.normalMapType===Ea&&Nm(d.normalMap.format),metalnessMap:Tt,roughnessMap:kt,anisotropy:wt,anisotropyMap:ye,clearcoat:F,clearcoatMap:y,clearcoatNormalMap:_,clearcoatRoughnessMap:D,diffuseRoughness:K,diffuseRoughnessMap:Q,dispersion:xe,retroreflection:re,iridescence:se,iridescenceMap:J,iridescenceThicknessMap:ae,sheen:Ke,sheenColorMap:he,sheenRoughnessMap:q,specularMap:Y,specularColorMap:ce,specularIntensityMap:Me,transmission:Te,transmissionMap:w,thicknessMap:W,gradientMap:ne,opaque:d.transparent===!1&&d.blending===Xi&&d.alphaToCoverage===!1,alphaMap:te,alphaTest:le,alphaHash:oe,combine:d.combine,mapUv:Pe&&g(d.map.channel),aoMapUv:pt&&g(d.aoMap.channel),lightMapUv:st&&g(d.lightMap.channel),bumpMapUv:At&&g(d.bumpMap.channel),normalMapUv:rt&&g(d.normalMap.channel),displacementMapUv:zt&&g(d.displacementMap.channel),emissiveMapUv:_t&&g(d.emissiveMap.channel),metalnessMapUv:Tt&&g(d.metalnessMap.channel),roughnessMapUv:kt&&g(d.roughnessMap.channel),anisotropyMapUv:ye&&g(d.anisotropyMap.channel),clearcoatMapUv:y&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:J&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(d.sheenRoughnessMap.channel),specularMapUv:Y&&g(d.specularMap.channel),specularColorMapUv:ce&&g(d.specularColorMap.channel),specularIntensityMapUv:Me&&g(d.specularIntensityMap.channel),transmissionMapUv:w&&g(d.transmissionMap.channel),thicknessMapUv:W&&g(d.thicknessMap.channel),alphaMapUv:te&&g(d.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(rt||wt),vertexNormals:!!O.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Pe||te),fog:!!U,useFog:d.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||O.attributes.normal===void 0&&rt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ue,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Pe&&d.map.isVideoTexture===!0&&Ze.getTransfer(d.map.colorSpace)===je,decodeVideoTextureEmissive:_t&&d.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(d.emissiveMap.colorSpace)===je,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Bt,flipSided:d.side===Et,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Le&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&d.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return we.vertexUv1s=o.has(1),we.vertexUv2s=o.has(2),we.vertexUv3s=o.has(3),o.clear(),we}function b(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let L in d.defines)M.push(L),M.push(d.defines[L]);return d.isRawShaderMaterial===!1&&(m(M,d),u(M,d)),M.push(d.customProgramCacheKey),M.join()}function m(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function u(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function T(d){let M=f[d.type],L;if(M){let R=bn[M];L=Nc.clone(R.uniforms)}else L=d.uniforms;return L}function C(d,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new Lm(i,M,d,s),c.push(L),h.set(M,L)),L}function E(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function A(d){l.remove(d)}function S(){l.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:T,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:S}}function Fm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function eh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function th(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function l(f,g,x,b,m,u){let T=i[e];return T===void 0?(T={id:f.id,object:f,geometry:g,material:x,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:u},i[e]=T):(T.id=f.id,T.object=f,T.geometry=g,T.material=x,T.materialVariant=a(f),T.groupOrder=b,T.renderOrder=f.renderOrder,T.z=m,T.group=u),e++,T}function o(f,g,x,b,m,u,T){T.reversedDepth===!0&&(m=-m);let C=l(f,g,x,b,m,u);x.transmission>0?n.push(C):x.transparent===!0?s.push(C):t.push(C)}function c(f,g,x,b,m,u){let T=l(f,g,x,b,m,u);x.transmission>0?n.unshift(T):x.transparent===!0?s.unshift(T):t.unshift(T)}function h(f,g){t.length>1&&t.sort(f||Om),n.length>1&&n.sort(g||eh),s.length>1&&s.sort(g||eh)}function p(){for(let f=e,g=i.length;f<g;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:p,sort:h}}function Bm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new th,i.set(n,[a])):s>=r.length?(a=new th,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Be};break;case"SpotLight":t={position:new k,direction:new k,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function km(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gm=0;function Vm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hm(i){let e=new zm,t=km(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ht,a=new ht;function l(c){let h=0,p=0,f=0,g=0,x=0,b=0,m=0,u=0,T=0,C=0,E=0,A=0,S=0,d=0,M=0,L=0;c.sort(Vm);for(let P=0,N=c.length;P<N;P++){let U=c[P],O=U.color,G=U.intensity,$=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Qn?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=O.r*G,p+=O.g*G,f+=O.b*G;else if(U.isSunLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,ee=t.get(U);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=ee,n.sunShadowMap[x]=V;let ge=X.getViewportCount();for(let Se=0;Se<ge;Se++)n.sunShadowMatrix[b+Se]=X.getMatrix(Se),n.sunShadowCascade[b+Se]=X._cascadeData[Se];b+=ge,x++}n.sun[g]=j,g++}else if(U.isDirectionalLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,ee=t.get(U);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=U.shadow.matrix,A++}n.directional[m]=j,m++}else if(U.isSpotLight){let j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(O).multiplyScalar(G),j.distance=$,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,n.spot[T]=j;let X=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,X.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[T]=X.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,n.spotShadow[T]=ee,n.spotShadowMap[T]=V,d++}T++}else if(U.isRectAreaLight){let j=e.get(U);j.color.copy(O).multiplyScalar(G),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),n.rectArea[C]=j,C++}else if(U.isPointLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let X=U.shadow,ee=t.get(U);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,ee.shadowCameraNear=X.camera.near,ee.shadowCameraFar=X.camera.far,n.pointShadow[u]=ee,n.pointShadowMap[u]=V,n.pointShadowMatrix[u]=U.shadow.matrix,S++}n.point[u]=j,u++}else if(U.isHemisphereLight){let j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(G),j.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[E]=j,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let R=n.hash;(R.sunLength!==g||R.directionalLength!==m||R.pointLength!==u||R.spotLength!==T||R.rectAreaLength!==C||R.hemiLength!==E||R.numSunShadows!==x||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==d||R.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=m,n.spot.length=T,n.rectArea.length=C,n.point.length=u,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,R.sunLength=g,R.directionalLength=m,R.pointLength=u,R.spotLength=T,R.rectAreaLength=C,R.hemiLength=E,R.numSunShadows=x,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=d,R.numSpotMaps=M,n.version=Gm++)}function o(c,h){let p=0,f=0,g=0,x=0,b=0,m=0,u=h.matrixWorldInverse;for(let T=0,C=c.length;T<C;T++){let E=c[T];if(E.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(u),p++}else if(E.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),f++}else if(E.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),x++}else if(E.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(u),a.identity(),r.copy(E.matrixWorld),r.premultiply(u),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(E.isPointLight){let A=n.point[g];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(u),g++}else if(E.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(u),m++}}}return{setup:l,setupView:o,state:n}}function nh(i){let e=new Hm(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function l(p){n.push(p)}function o(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Wm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new nh(i),e.set(s,[l])):r>=a.length?(l=new nh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ym=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Zm=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],ih=new ht,Ls=new k,tl=new k;function Jm(i,e,t){let n=new Wn,s=new Ge,r=new Ge,a=new tt,l=new ki,o=new Rr,c={},h=t.maxTextureSize,p={[$n]:Et,[Et]:$n,[Bt]:Bt},f=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Xm,fragmentShader:qm}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new on;x.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new yt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ui;let u=this.type;this.render=function(S,d,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ql&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ui);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(di),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=u!==this.type;U&&d.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=S.length;O<G;O++){let $=S[O],V=$.shadow;if(V===void 0){Ue("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Wi){if($.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Xt(s.x,s.y,{format:Qn,type:Zt,minFilter:vt,magFilter:vt,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Dn(s.x,s.y,Qt),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=gn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ut,V.map.depthTexture.magFilter=ut}else $.isPointLight?(V.map=new Ns(s.x),V.map.depthTexture=new fs(s.x,ln)):(V.map=new Xt(s.x,s.y),V.map.depthTexture=new Dn(s.x,s.y,ln)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=gn,this.type===ui?(V.map.depthTexture.compareFunction=X?ko:zo,V.map.depthTexture.minFilter=vt,V.map.depthTexture.magFilter=vt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ut,V.map.depthTexture.magFilter=ut);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,M);let ge=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Se=0;Se<ee;Se++){let We=V.getCamera(Se);if($.isPointLight){let Z=V.camera,pe=V.matrix,be=$.distance||Z.far;be!==Z.far&&(Z.far=be,Z.updateProjectionMatrix()),Ls.setFromMatrixPosition($.matrixWorld),Z.position.copy(Ls),tl.copy(Z.position),tl.add(Ym[Se]),Z.up.copy(Zm[Se]),Z.lookAt(tl),Z.updateMatrixWorld(),pe.makeTranslation(-Ls.x,-Ls.y,-Ls.z),ih.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ih,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(V.map),i.clear());let Z=V.getViewport(Se);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}n=V.getFrustum(Se),E(d,M,We,$,ge,this.type)}V.isPointLightShadow!==!0&&this.type===Wi&&T(V,M),V.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,P)};function T(S,d){let M=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new Xt(s.x,s.y,{format:Qn,type:Zt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,M,f,b,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,M,g,b,null)}function C(S,d,M,L){let R=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=M.isPointLight===!0?o:l,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let N=R.uuid,U=d.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let G=O[U];G===void 0&&(G=R.clone(),O[U]=G,d.addEventListener("dispose",A)),R=G}if(R.visible=d.visible,R.wireframe=d.wireframe,L===Wi?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:p[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=M}return R}function E(S,d,M,L,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Wi)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let O=e.update(S),G=S.material;if(Array.isArray(G)){let $=O.groups;for(let V=0,j=$.length;V<j;V++){let X=$[V],ee=G[X.materialIndex];if(ee&&ee.visible){let ge=C(S,ee,L,P);S.onBeforeShadow(i,S,d,M,O,ge,X),i.renderBufferDirect(M,null,O,ge,S,X),S.onAfterShadow(i,S,d,M,O,ge,X)}}}else if(G.visible){let $=C(S,G,L,P);S.onBeforeShadow(i,S,d,M,O,$,null),i.renderBufferDirect(M,null,O,$,S,null),S.onAfterShadow(i,S,d,M,O,$,null)}}let U=S.children;for(let O=0,G=U.length;O<G;O++)E(U[O],d,M,L,R,P)}function A(S){S.target.removeEventListener("dispose",A);for(let M in c){let L=c[M],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function $m(i,e){function t(){let w=!1,W=new tt,ne=null,te=new tt(0,0,0,0);return{setMask:function(le){ne!==le&&!w&&(i.colorMask(le,le,le,le),ne=le)},setLocked:function(le){w=le},setClear:function(le,oe,Le,ie,ke){ke===!0&&(le*=ie,oe*=ie,Le*=ie),W.set(le,oe,Le,ie),te.equals(W)===!1&&(i.clearColor(le,oe,Le,ie),te.copy(W))},reset:function(){w=!1,ne=null,te.set(-1,0,0,0)}}}function n(){let w=!1,W=!1,ne=null,te=null,le=null;return{setReversed:function(oe){if(W!==oe){let Le=e.get("EXT_clip_control");oe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),W=oe;let ie=le;le=null,this.setClear(ie)}},getReversed:function(){return W},setTest:function(oe){oe?ue(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(oe){ne!==oe&&!w&&(i.depthMask(oe),ne=oe)},setFunc:function(oe){if(W&&(oe=Lc[oe]),te!==oe){switch(oe){case ur:i.depthFunc(i.NEVER);break;case dr:i.depthFunc(i.ALWAYS);break;case fr:i.depthFunc(i.LESS);break;case Li:i.depthFunc(i.LEQUAL);break;case pr:i.depthFunc(i.EQUAL);break;case mr:i.depthFunc(i.GEQUAL);break;case gr:i.depthFunc(i.GREATER);break;case _r:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=oe}},setLocked:function(oe){w=oe},setClear:function(oe){le!==oe&&(le=oe,W&&(oe=1-oe),i.clearDepth(oe))},reset:function(){w=!1,ne=null,te=null,le=null,W=!1}}}function s(){let w=!1,W=null,ne=null,te=null,le=null,oe=null,Le=null,ie=null,ke=null;return{setTest:function(we){w||(we?ue(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(we){W!==we&&!w&&(i.stencilMask(we),W=we)},setFunc:function(we,me,Ve){(ne!==we||te!==me||le!==Ve)&&(i.stencilFunc(we,me,Ve),ne=we,te=me,le=Ve)},setOp:function(we,me,Ve){(oe!==we||Le!==me||ie!==Ve)&&(i.stencilOp(we,me,Ve),oe=we,Le=me,ie=Ve)},setLocked:function(we){w=we},setClear:function(we){ke!==we&&(i.clearStencil(we),ke=we)},reset:function(){w=!1,W=null,ne=null,te=null,le=null,oe=null,Le=null,ie=null,ke=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,h={},p={},f={},g=new WeakMap,x=[],b=null,m=!1,u=null,T=null,C=null,E=null,A=null,S=null,d=null,M=new Be(0,0,0),L=0,R=!1,P=null,N=null,U=null,O=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=j>=2);let ee=null,ge={},Se=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),Z=new tt().fromArray(Se),pe=new tt().fromArray(We);function be(w,W,ne,te){let le=new Uint8Array(4),oe=i.createTexture();i.bindTexture(w,oe),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ne;Le++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(W+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return oe}let Ce={};Ce[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Li),rt(!1),zt(go),ue(i.CULL_FACE),st(di);function ue(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function De(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function nt(w,W){return w===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===W&&f[i.READ_FRAMEBUFFER]===W?!1:(i.bindFramebuffer(i.FRAMEBUFFER,W),f[i.DRAW_FRAMEBUFFER]=W,f[i.READ_FRAMEBUFFER]=W,!0):f[w]===W?!1:(i.bindFramebuffer(w,W),f[w]=W,!0)}function Pe(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),f[w]||null}function Je(w,W){let ne=x,te=!1;if(w){ne=g.get(W),ne===void 0&&(ne=[],g.set(W,ne));let le=w.textures;if(ne.length!==le.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Le=le.length;oe<Le;oe++)ne[oe]=i.COLOR_ATTACHMENT0+oe;ne.length=le.length,te=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,te=!0);te&&i.drawBuffers(ne)}function et(w){return b!==w?(i.useProgram(w),b=w,!0):!1}let ze={[fi]:i.FUNC_ADD,[ec]:i.FUNC_SUBTRACT,[tc]:i.FUNC_REVERSE_SUBTRACT};ze[nc]=i.MIN,ze[ic]=i.MAX;let pt={[sc]:i.ZERO,[rc]:i.ONE,[ac]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[dc]:i.SRC_ALPHA_SATURATE,[hc]:i.DST_COLOR,[lc]:i.DST_ALPHA,[oc]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[uc]:i.ONE_MINUS_DST_COLOR,[cc]:i.ONE_MINUS_DST_ALPHA,[fc]:i.CONSTANT_COLOR,[pc]:i.ONE_MINUS_CONSTANT_COLOR,[mc]:i.CONSTANT_ALPHA,[gc]:i.ONE_MINUS_CONSTANT_ALPHA};function st(w,W,ne,te,le,oe,Le,ie,ke,we){if(w===di){m===!0&&(De(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),w!==jl){if(w!==u||we!==R){if((T!==fi||A!==fi)&&(i.blendEquation(i.FUNC_ADD),T=fi,A=fi),we)switch(w){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",w);break}else switch(w){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xo:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vo:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",w);break}C=null,E=null,S=null,d=null,M.set(0,0,0),L=0,u=w,R=we}return}le=le||W,oe=oe||ne,Le=Le||te,(W!==T||le!==A)&&(i.blendEquationSeparate(ze[W],ze[le]),T=W,A=le),(ne!==C||te!==E||oe!==S||Le!==d)&&(i.blendFuncSeparate(pt[ne],pt[te],pt[oe],pt[Le]),C=ne,E=te,S=oe,d=Le),(ie.equals(M)===!1||ke!==L)&&(i.blendColor(ie.r,ie.g,ie.b,ke),M.copy(ie),L=ke),u=w,R=!1}function At(w,W){w.side===Bt?De(i.CULL_FACE):ue(i.CULL_FACE);let ne=w.side===Et;W&&(ne=!ne),rt(ne),w.blending===Xi&&w.transparent===!1?st(di):st(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let te=w.stencilWrite;l.setTest(te),te&&(l.setMask(w.stencilWriteMask),l.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),l.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Tt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(w){P!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),P=w)}function zt(w){w!==$l?(ue(i.CULL_FACE),w!==N&&(w===go?i.cullFace(i.BACK):w===Kl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),N=w}function _t(w){w!==U&&(V&&i.lineWidth(w),U=w)}function Tt(w,W,ne){w?(ue(i.POLYGON_OFFSET_FILL),(O!==W||G!==ne)&&(O=W,G=ne,a.getReversed()&&(W=-W,ne=-ne),i.polygonOffset(W,ne))):De(i.POLYGON_OFFSET_FILL)}function kt(w){w?ue(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function wt(w){w===void 0&&(w=i.TEXTURE0+$-1),ee!==w&&(i.activeTexture(w),ee=w)}function F(w,W,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+$-1:ne=ee);let te=ge[ne];te===void 0&&(te={type:void 0,texture:void 0},ge[ne]=te),(te.type!==w||te.texture!==W)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(w,W||Ce[w]),te.type=w,te.texture=W)}function K(){let w=ge[ee];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(w){Ne("WebGLState:",w)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(w){Ne("WebGLState:",w)}}function se(){try{i.texSubImage2D(...arguments)}catch(w){Ne("WebGLState:",w)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(w){Ne("WebGLState:",w)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(w){Ne("WebGLState:",w)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(w){Ne("WebGLState:",w)}}function y(){try{i.texStorage2D(...arguments)}catch(w){Ne("WebGLState:",w)}}function _(){try{i.texStorage3D(...arguments)}catch(w){Ne("WebGLState:",w)}}function D(){try{i.texImage2D(...arguments)}catch(w){Ne("WebGLState:",w)}}function Q(){try{i.texImage3D(...arguments)}catch(w){Ne("WebGLState:",w)}}function J(w){return p[w]!==void 0?p[w]:i.getParameter(w)}function ae(w,W){p[w]!==W&&(i.pixelStorei(w,W),p[w]=W)}function he(w){Z.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),Z.copy(w))}function q(w){pe.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),pe.copy(w))}function Y(w,W){let ne=c.get(W);ne===void 0&&(ne=new WeakMap,c.set(W,ne));let te=ne.get(w);te===void 0&&(te=i.getUniformBlockIndex(W,w.name),i.uniformBlockBinding(W,te,te),ne.set(w,te))}function ce(w,W,ne){let le=c.get(W).get(w);o[le]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,ne),o[le]=ne)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},ee=null,ge={},f={},o={},g=new WeakMap,x=[],b=null,m=!1,u=null,T=null,C=null,E=null,A=null,S=null,d=null,M=new Be(0,0,0),L=0,R=!1,P=null,N=null,U=null,O=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ue,disable:De,bindFramebuffer:nt,getBoundFramebuffer:Pe,drawBuffers:Je,useProgram:et,setBlending:st,setMaterial:At,setFlipSided:rt,setCullFace:zt,setLineWidth:_t,setPolygonOffset:Tt,setScissorTest:kt,activeTexture:wt,bindTexture:F,unbindTexture:K,compressedTexImage2D:xe,compressedTexImage3D:re,texImage2D:D,texImage3D:Q,pixelStorei:ae,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:ce,texStorage2D:y,texStorage3D:_,texSubImage2D:se,texSubImage3D:Ke,compressedTexSubImage2D:Te,compressedTexSubImage3D:ye,scissor:he,viewport:q,reset:Me}}function Km(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,p=new Set,f,g=new WeakMap,x=new Set,b=new FinalizationRegistry(y=>x.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(y,_){return m?new OffscreenCanvas(y,_):as("canvas")}function T(y,_,D){let Q=1,J=ye(y);if((J.width>D||J.height>D)&&(Q=D/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ae=Math.floor(Q*J.width),he=Math.floor(Q*J.height);f===void 0&&(f=u(ae,he));let q=_?u(ae,he):f;return q.width=ae,q.height=he,q.getContext("2d").drawImage(y,0,0,ae,he),Ue("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ae+"x"+he+")."),q}else return"data"in y&&Ue("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),y;return y}function C(y){return y.type===Qt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function E(y){i.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(y,_,D,Q,J,ae=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let he;Q&&(he=e.get("EXT_texture_norm16"),he||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=_;if(_===i.RED&&(D===i.FLOAT&&(q=i.R32F),D===i.HALF_FLOAT&&(q=i.R16F),D===i.UNSIGNED_BYTE&&(q=i.R8),D===i.UNSIGNED_SHORT&&he&&(q=he.R16_EXT),D===i.SHORT&&he&&(q=he.R16_SNORM_EXT)),_===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.R8UI),D===i.UNSIGNED_SHORT&&(q=i.R16UI),D===i.UNSIGNED_INT&&(q=i.R32UI),D===i.BYTE&&(q=i.R8I),D===i.SHORT&&(q=i.R16I),D===i.INT&&(q=i.R32I)),_===i.RG&&(D===i.FLOAT&&(q=i.RG32F),D===i.HALF_FLOAT&&(q=i.RG16F),D===i.UNSIGNED_BYTE&&(q=i.RG8),D===i.UNSIGNED_SHORT&&he&&(q=he.RG16_EXT),D===i.SHORT&&he&&(q=he.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RG8UI),D===i.UNSIGNED_SHORT&&(q=i.RG16UI),D===i.UNSIGNED_INT&&(q=i.RG32UI),D===i.BYTE&&(q=i.RG8I),D===i.SHORT&&(q=i.RG16I),D===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGB8UI),D===i.UNSIGNED_SHORT&&(q=i.RGB16UI),D===i.UNSIGNED_INT&&(q=i.RGB32UI),D===i.BYTE&&(q=i.RGB8I),D===i.SHORT&&(q=i.RGB16I),D===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),D===i.UNSIGNED_INT&&(q=i.RGBA32UI),D===i.BYTE&&(q=i.RGBA8I),D===i.SHORT&&(q=i.RGBA16I),D===i.INT&&(q=i.RGBA32I)),_===i.RGB&&(D===i.UNSIGNED_SHORT&&he&&(q=he.RGB16_EXT),D===i.SHORT&&he&&(q=he.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),_===i.RGBA){let Y=ae?rs:Ze.getTransfer(J);D===i.FLOAT&&(q=i.RGBA32F),D===i.HALF_FLOAT&&(q=i.RGBA16F),D===i.UNSIGNED_BYTE&&(q=Y===je?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&he&&(q=he.RGBA16_EXT),D===i.SHORT&&he&&(q=he.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function d(y,_){let D;return y?_===null||_===ln||_===pi?D=i.DEPTH24_STENCIL8:_===Qt?D=i.DEPTH32F_STENCIL8:_===qi&&(D=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ln||_===pi?D=i.DEPTH_COMPONENT24:_===Qt?D=i.DEPTH_COMPONENT32F:_===qi&&(D=i.DEPTH_COMPONENT16),D}function M(y,_){return C(y)===!0||y.isFramebufferTexture&&y.minFilter!==ut&&y.minFilter!==vt?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function L(y){let _=new WeakRef(y);n.get(y).__ref=_,x.add(_),b.register(y,_,_)}function R(y){let _=n.get(y).__ref;_!==void 0&&(x.delete(_),b.unregister(_))}function P(y){U(y.target)}function N(y){O(y.target)}function U(y){y.removeEventListener("dispose",P),R(y),$(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&p.delete(y)}function O(y){y.removeEventListener("dispose",N),R(y),j(y)}function G(){for(let y of x){let _=y.deref();_!==void 0&&(_.isRenderTarget===!0?O(_):U(_))}x.clear(),p.clear()}function $(y){let _=n.get(y);if(_.__webglInit===void 0)return;let D=y.source,Q=g.get(D);if(Q){let J=Q[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(y),Object.keys(Q).length===0&&g.delete(D)}n.remove(y)}function V(y){let _=n.get(y);i.deleteTexture(_.__webglTexture);let D=y.source,Q=g.get(D);delete Q[_.__cacheKey],a.memory.textures--}function j(y){let _=n.get(y);_.__depthDisposeCallback&&_.__depthDisposeCallback();let D=y.depthTexture;if(D&&D.renderTarget===y&&U(D),y.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ae=0;ae<_.__webglFramebuffer[J].length;ae++)i.deleteFramebuffer(_.__webglFramebuffer[J][ae]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let Q=y.textures;for(let J=0,ae=Q.length;J<ae;J++){let he=n.get(Q[J]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(Q[J])}n.remove(y)}let X=0;function ee(){X=0}function ge(){return X}function Se(y){X=y}function We(){let y=X;return y>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,y}function Z(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.mipmapsAutoUpdate),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function pe(y,_){let D=n.get(y);if(y.isVideoTexture&&Ke(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&D.__version!==y.version){let Q=y.image;if(Q===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{st(D,y,_);return}}else y.isExternalTexture&&(D.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+_)}function be(y,_){let D=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&D.__version!==y.version){st(D,y,_);return}else y.isExternalTexture&&(D.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+_)}function Ce(y,_){let D=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&D.__version!==y.version){st(D,y,_);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+_)}function ue(y,_){let D=n.get(y);if(y.version>0&&D.__version!==y.version){At(D,y,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+_)}let De={[li]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[xr]:i.MIRRORED_REPEAT},nt={[ut]:i.NEAREST,[Vr]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[vc]:i.LINEAR_MIPMAP_NEAREST,[yn]:i.LINEAR_MIPMAP_LINEAR},Pe={[bc]:i.NEVER,[Go]:i.ALWAYS,[Tc]:i.LESS,[zo]:i.LEQUAL,[Ec]:i.EQUAL,[ko]:i.GEQUAL,[Ac]:i.GREATER,[wc]:i.NOTEQUAL};function Je(y,_){let D=_.magFilter,Q=_.minFilter;if(_.type===Qt&&_.format!==gn&&_.format!==Mn&&e.has("OES_texture_float_linear")===!1&&((D!==ut||Q!==ut&&Q!==Vr)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=ut,Q=Q!==ut&&Q!==vt&&_.mipmaps.length>0?Vr:ut),i.texParameteri(y,i.TEXTURE_WRAP_S,De[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,De[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,De[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,nt[D]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,nt[Q]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Pe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ut||_.minFilter!==Io&&_.minFilter!==yn||_.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function et(y,_){let D=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",P),L(_));let Q=_.source,J=g.get(Q);J===void 0&&(J={},g.set(Q,J));let ae=Z(_);if(ae!==y.__cacheKey){J[ae]===void 0&&(J[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),J[ae].usedTimes++;let he=J[y.__cacheKey];he!==void 0&&(J[y.__cacheKey].usedTimes--,he.usedTimes===0&&V(_)),y.__cacheKey=ae,y.__webglTexture=J[ae].texture}return D}function ze(y,_,D){return Math.floor(Math.floor(y/D)/_)}function pt(y,_,D,Q){let ae=y.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,D,Q,_.data);else{ae.sort((Me,w)=>Me.start-w.start);let he=0;for(let Me=1;Me<ae.length;Me++){let w=ae[he],W=ae[Me],ne=w.start+w.count,te=ze(W.start,_.width,4),le=ze(w.start,_.width,4);W.start<=ne+1&&te===le&&ze(W.start+W.count-1,_.width,4)===te?w.count=Math.max(w.count,W.start+W.count-w.start):(++he,ae[he]=W)}ae.length=he+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Me=0,w=ae.length;Me<w;Me++){let W=ae[Me],ne=Math.floor(W.start/4),te=Math.ceil(W.count/4),le=ne%_.width,oe=Math.floor(ne/_.width),Le=te,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(i.TEXTURE_2D,0,le,oe,Le,ie,D,Q,_.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function st(y,_,D){let Q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=i.TEXTURE_3D);let J=et(y,_),ae=_.source;t.bindTexture(Q,y.__webglTexture,i.TEXTURE0+D);let he=n.get(ae);if(ae.version!==he.__version||J===!0){if(t.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ie=Ze.getPrimaries(Ze.workingColorSpace),ke=_.colorSpace===Fn?null:Ze.getPrimaries(_.colorSpace),we=_.colorSpace===Fn||ie===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=T(_.image,!1,s.maxTextureSize);Y=Te(_,Y);let ce=r.convert(_.format,_.colorSpace),Me=r.convert(_.type),w=S(_.internalFormat,ce,Me,_.normalized,_.colorSpace,_.isVideoTexture);Je(Q,_);let W,ne=_.mipmaps,te=_.isVideoTexture!==!0,le=he.__version===void 0||J===!0,oe=ae.dataReady,Le=M(_,Y);if(_.isDepthTexture)w=d(_.format===Mn,_.type),le&&(te?t.texStorage2D(i.TEXTURE_2D,1,w,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,w,Y.width,Y.height,0,ce,Me,null));else if(_.isDataTexture)if(ne.length>0){te&&le&&t.texStorage2D(i.TEXTURE_2D,Le,w,ne[0].width,ne[0].height);for(let ie=0,ke=ne.length;ie<ke;ie++)W=ne[ie],te?oe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,W.width,W.height,ce,Me,W.data):t.texImage2D(i.TEXTURE_2D,ie,w,W.width,W.height,0,ce,Me,W.data);_.generateMipmaps=!1}else te?(le&&t.texStorage2D(i.TEXTURE_2D,Le,w,Y.width,Y.height),oe&&pt(_,Y,ce,Me)):t.texImage2D(i.TEXTURE_2D,0,w,Y.width,Y.height,0,ce,Me,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){te&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,w,ne[0].width,ne[0].height,Y.depth);for(let ie=0,ke=ne.length;ie<ke;ie++)if(W=ne[ie],_.format!==Jt)if(ce!==null)if(te){if(oe)if(_.layerUpdates.size>0){let we=Zo(W.width,W.height,_.format,_.type);for(let me of _.layerUpdates){let Ve=W.data.subarray(me*we/W.data.BYTES_PER_ELEMENT,(me+1)*we/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,me,W.width,W.height,1,ce,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,W.width,W.height,Y.depth,ce,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,w,W.width,W.height,Y.depth,0,W.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,W.width,W.height,Y.depth,ce,Me,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,w,W.width,W.height,Y.depth,0,ce,Me,W.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{te&&le&&t.texStorage2D(i.TEXTURE_2D,Le,w,ne[0].width,ne[0].height);for(let ie=0,ke=ne.length;ie<ke;ie++)W=ne[ie],_.format!==Jt?ce!==null?te?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,W.width,W.height,ce,W.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,w,W.width,W.height,0,W.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?oe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,W.width,W.height,ce,Me,W.data):t.texImage2D(i.TEXTURE_2D,ie,w,W.width,W.height,0,ce,Me,W.data)}else if(_.isDataArrayTexture)if(te){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,w,Y.width,Y.height,Y.depth),oe)if(_.layerUpdates.size>0){let ie=Zo(Y.width,Y.height,_.format,_.type);for(let ke of _.layerUpdates){let we=Y.data.subarray(ke*ie/Y.data.BYTES_PER_ELEMENT,(ke+1)*ie/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,Y.width,Y.height,1,ce,Me,we)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ce,Me,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,w,Y.width,Y.height,Y.depth,0,ce,Me,Y.data);else if(_.isData3DTexture)te?(le&&t.texStorage3D(i.TEXTURE_3D,Le,w,Y.width,Y.height,Y.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ce,Me,Y.data)):t.texImage3D(i.TEXTURE_3D,0,w,Y.width,Y.height,Y.depth,0,ce,Me,Y.data);else if(_.isFramebufferTexture){if(le)if(te)t.texStorage2D(i.TEXTURE_2D,Le,w,Y.width,Y.height);else{let ie=Y.width,ke=Y.height;for(let we=0;we<Le;we++)t.texImage2D(i.TEXTURE_2D,we,w,ie,ke,0,ce,Me,null),ie>>=1,ke>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ie){ie.appendChild(Y),p.add(_),ie.onpaint=Ve=>{let mt=Ve.changedElements;for(let jt of p)mt.includes(jt.image)&&(jt.needsUpdate=!0)},ie.requestPaint();return}let ke;try{ke=ie.getElementImageDefaultSize(Y)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;ie.requestPaint();return}let we=Math.ceil(ke.width),me=Math.ceil(ke.height);if(we===0||me===0)return;(le||y.__width!==we||y.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,we,me,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=we,y.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:we,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(te&&le){let ie=ye(ne[0]);t.texStorage2D(i.TEXTURE_2D,Le,w,ie.width,ie.height)}for(let ie=0,ke=ne.length;ie<ke;ie++)W=ne[ie],te?oe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ce,Me,W):t.texImage2D(i.TEXTURE_2D,ie,w,ce,Me,W);_.generateMipmaps=!1}else if(te){if(le){let ie=ye(Y);t.texStorage2D(i.TEXTURE_2D,Le,w,ie.width,ie.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Me,Y)}else t.texImage2D(i.TEXTURE_2D,0,w,ce,Me,Y);C(_)&&_.mipmapsAutoUpdate===!0&&E(Q),he.__version=ae.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function At(y,_,D){if(_.image.length!==6)return;let Q=et(y,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+D);let ae=n.get(J);if(J.version!==ae.__version||Q===!0){t.activeTexture(i.TEXTURE0+D);let he=Ze.getPrimaries(Ze.workingColorSpace),q=_.colorSpace===Fn?null:Ze.getPrimaries(_.colorSpace),Y=_.colorSpace===Fn||he===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ce=_.isCompressedTexture||_.image[0].isCompressedTexture,Me=_.image[0]&&_.image[0].isDataTexture,w=[];for(let me=0;me<6;me++)!ce&&!Me?w[me]=T(_.image[me],!0,s.maxCubemapSize):w[me]=Me?_.image[me].image:_.image[me],w[me]=Te(_,w[me]);let W=w[0],ne=r.convert(_.format,_.colorSpace),te=r.convert(_.type),le=S(_.internalFormat,ne,te,_.normalized,_.colorSpace),oe=_.isVideoTexture!==!0,Le=ae.__version===void 0||Q===!0,ie=J.dataReady,ke=M(_,W);Je(i.TEXTURE_CUBE_MAP,_);let we;if(_.isDepthTexture){if(le=d(_.format===Mn,_.type),Le)if(oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,W.width,W.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,le,W.width,W.height,0,ne,te,null)}else if(ce){oe&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,le,W.width,W.height);for(let me=0;me<6;me++){we=w[me].mipmaps;for(let Ve=0;Ve<we.length;Ve++){let mt=we[Ve];_.format!==Jt?ne!==null?oe?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,0,0,mt.width,mt.height,ne,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,le,mt.width,mt.height,0,mt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,0,0,mt.width,mt.height,ne,te,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,le,mt.width,mt.height,0,ne,te,mt.data)}}}else{if(we=_.mipmaps,oe&&Le){we.length>0&&ke++;let me=ye(w[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,le,me.width,me.height)}for(let me=0;me<6;me++)if(Me){oe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,w[me].width,w[me].height,ne,te,w[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,le,w[me].width,w[me].height,0,ne,te,w[me].data);for(let Ve=0;Ve<we.length;Ve++){let jt=we[Ve].image[me].image;oe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,0,0,jt.width,jt.height,ne,te,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,le,jt.width,jt.height,0,ne,te,jt.data)}}else{oe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ne,te,w[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,le,ne,te,w[me]);for(let Ve=0;Ve<we.length;Ve++){let mt=we[Ve];oe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,0,0,ne,te,mt.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,le,ne,te,mt.image[me])}}}C(_)&&_.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ae.__version=J.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function rt(y,_,D,Q,J,ae){let he=r.convert(D.format,D.colorSpace),q=r.convert(D.type),Y=S(D.internalFormat,he,q,D.normalized,D.colorSpace),ce=n.get(_),Me=n.get(D);if(Me.__renderTarget=_,!ce.__hasExternalTextures){let w=Math.max(1,_.width>>ae),W=Math.max(1,_.height>>ae);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ae,Y,w,W,_.depth,0,he,q,null):t.texImage2D(J,ae,Y,w,W,0,he,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),se(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,J,Me.__webglTexture,0,re(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,J,Me.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(y,_,D){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){let Q=_.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,ae=d(_.stencilBuffer,J),he=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(_),ae,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(_),ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ae,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,y)}else{let Q=_.textures;for(let J=0;J<Q.length;J++){let ae=Q[J],he=r.convert(ae.format,ae.colorSpace),q=r.convert(ae.type),Y=S(ae.internalFormat,he,q,ae.normalized,ae.colorSpace);se(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(_),Y,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(_),Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(y,_,D){let Q=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(_.depthTexture);J.__renderTarget=_;let ae=Q?_.depthTexture.image[0]:_.depthTexture.image;(!J.__webglTexture||ae.width!==_.width||ae.height!==_.height)&&(ae.width=_.width,ae.height=_.height,_.depthTexture.needsUpdate=!0),Q?ue(_.depthTexture,0):pe(_.depthTexture,0);let he=J.__webglTexture,q=re(_),Y=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,ce=_.depthTexture.format===Mn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===gn)se(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Y,he,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Y,he,0);else if(_.depthTexture.format===Mn)se(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Y,he,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Y,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(y){let _=n.get(y),D=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let Q=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=Q}if(y.depthTexture&&!_.__autoAllocateDepthBuffer)if(D)for(let Q=0;Q<6;Q++)_t(_.__webglFramebuffer[Q],y,Q);else y.texture.mipmaps.length>0?_t(_.__webglFramebuffer[0],y,0):_t(_.__webglFramebuffer,y,0);else if(D){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=i.createRenderbuffer(),zt(_.__webglDepthbuffer[Q],y,!1);else{let J=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ae)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),zt(_.__webglDepthbuffer,y,!1);else{let J=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(y,_,D){let Q=n.get(y);_!==void 0&&rt(Q.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Tt(y)}function wt(y){let _=y.texture,D=n.get(y),Q=n.get(_);y.addEventListener("dispose",N),L(y);let J=y.textures,ae=y.isWebGLCubeRenderTarget===!0,he=J.length>1;if(he||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=_.version,a.memory.textures++),ae){D.__webglFramebuffer=[];for(let q=0;q<6;q++)if(_.mipmaps.length>0){D.__webglFramebuffer[q]=[];for(let Y=0;Y<_.mipmaps.length;Y++)D.__webglFramebuffer[q][Y]=i.createFramebuffer()}else D.__webglFramebuffer[q]=i.createFramebuffer()}else{if(_.mipmaps.length>0){D.__webglFramebuffer=[];for(let q=0;q<_.mipmaps.length;q++)D.__webglFramebuffer[q]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(he)for(let q=0,Y=J.length;q<Y;q++){let ce=n.get(J[q]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&se(y)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];D.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[q]);let ce=r.convert(Y.format,Y.colorSpace),Me=r.convert(Y.type),w=S(Y.internalFormat,ce,Me,Y.normalized,Y.colorSpace,y.isXRRenderTarget===!0),W=re(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,w,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,D.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(D.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Je(i.TEXTURE_CUBE_MAP,_);for(let q=0;q<6;q++)if(_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)rt(D.__webglFramebuffer[q][Y],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else rt(D.__webglFramebuffer[q],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);C(_)?E(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(he){for(let q=0,Y=J.length;q<Y;q++){let ce=J[q],Me=n.get(ce),w=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(w=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(w,Me.__webglTexture),Je(w,ce),rt(D.__webglFramebuffer,y,ce,i.COLOR_ATTACHMENT0+q,w,0),C(ce)&&E(w)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(q=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,Q.__webglTexture),Je(q,_),_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)rt(D.__webglFramebuffer[Y],y,_,i.COLOR_ATTACHMENT0,q,Y);else rt(D.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,q,0);C(_)?E(q):_.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Tt(y)}function F(y){let _=y.textures;for(let D=0,Q=_.length;D<Q;D++){let J=_[D];if(C(J)&&J.mipmapsAutoUpdate===!0){let ae=A(y),he=n.get(J).__webglTexture;t.bindTexture(ae,he),E(ae),t.unbindTexture()}}}let K=[];function xe(y){if(y.samples>0){if(se(y)===!1){let _=y.textures,D=y.width,Q=y.height,J=i.COLOR_BUFFER_BIT,ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(y),q=_.length>1;if(q)for(let ce=0;ce<_.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<_.length;ce++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Me=n.get(_[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,D,Q,0,0,D,Q,J,i.NEAREST),o===!0&&(K.length=0,K.push(i.COLOR_ATTACHMENT0+ce),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&K.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ce=0;ce<_.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Me=n.get(_[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&o){let _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function re(y){return Math.min(s.maxSamples,y.samples)}function se(y){let _=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ke(y){let _=a.render.frame;h.get(y)!==_&&(h.set(y,_),y.update())}function Te(y,_){let D=y.colorSpace,Q=y.format,J=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||D!==ss&&D!==Fn&&(Ze.getTransfer(D)===je?(Q!==Jt||J!==Vt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",D)),_}function ye(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=ee,this.getTextureUnits=ge,this.setTextureUnits=Se,this.setTexture2D=pe,this.setTexture2DArray=be,this.setTexture3D=Ce,this.setTextureCube=ue,this.rebindTextures=kt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=se,this.dispose=G}function Qm(i,e){function t(n,s=Fn){let r,a=Ze.getTransfer(s);if(n===Vt)return i.UNSIGNED_BYTE;if(n===Wr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Do)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===No)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Po)return i.BYTE;if(n===Lo)return i.SHORT;if(n===qi)return i.UNSIGNED_SHORT;if(n===Hr)return i.INT;if(n===ln)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===Zt)return i.HALF_FLOAT;if(n===Uo)return i.ALPHA;if(n===Fo)return i.RGB;if(n===Jt)return i.RGBA;if(n===gn)return i.DEPTH_COMPONENT;if(n===Mn)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===qr)return i.RED_INTEGER;if(n===Qn)return i.RG;if(n===Yr)return i.RG_INTEGER;if(n===Zr)return i.RGBA_INTEGER;if(n===Es||n===As||n===ws||n===Rs)if(a===je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Es)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Es)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jr||n===$r||n===Kr||n===Qr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jr||n===ea||n===ta||n===na||n===ia||n===Cs||n===sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jr||n===ea)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===na)return r.COMPRESSED_R11_EAC;if(n===ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Cs)return r.COMPRESSED_RG11_EAC;if(n===sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===ya||n===Ma)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===va)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sa||n===ba||n===Is||n===Ta)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Is)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ps(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:jm,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends _n{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,p=null,f=null,g=null,x=null,b=typeof XRWebGLBinding<"u",m=new cl,u={},T=t.getContextAttributes(),C=null,E=null,A=[],S=[],d=new Ge,M=null,L=null,R=new Ft;R.viewport=new tt;let P=new Ft;P.viewport=new tt;let N=[R,P],U=new kr,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=A[Z];return pe===void 0&&(pe=new Fi,A[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=A[Z];return pe===void 0&&(pe=new Fi,A[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=A[Z];return pe===void 0&&(pe=new Fi,A[Z]=pe),pe.getHandSpace()};function $(Z){let pe=S.indexOf(Z.inputSource);if(pe===-1)return;let be=A[pe];be!==void 0&&(be.update(Z.inputSource,Z.frame,c||a),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<A.length;Z++){let pe=S[Z];pe!==null&&(S[Z]=null,A[Z].disconnect(pe))}O=null,G=null,m.reset();for(let Z in u)delete u[Z];if(e.setRenderTarget(C),g=null,f=null,p=null,s=null,E=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(d.width,d.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),T.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ce=null,ue=null;T.depth&&(ue=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=T.stencil?Mn:gn,Ce=T.stencil?pi:ln);let De={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Xt(f.textureWidth,f.textureHeight,{format:Jt,type:Vt,depthTexture:new Dn(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Xt(g.framebufferWidth,g.framebufferHeight,{format:Jt,type:Vt,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let pe=0;pe<Z.removed.length;pe++){let be=Z.removed[pe],Ce=S.indexOf(be);Ce>=0&&(S[Ce]=null,A[Ce].disconnect(be))}for(let pe=0;pe<Z.added.length;pe++){let be=Z.added[pe],Ce=S.indexOf(be);if(Ce===-1){for(let De=0;De<A.length;De++)if(De>=S.length){S.push(be),Ce=De;break}else if(S[De]===null){S[De]=be,Ce=De;break}if(Ce===-1)break}let ue=A[Ce];ue&&ue.connect(be)}}function X(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pe=Z.near,be=Z.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(be=m.depthFar)),U.near=P.near=R.near=pe,U.far=P.far=R.far=be,(O!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,G=U.far),U.layers.mask=Z.layers.mask|6,R.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Ce=Z.parent,ue=U.cameras;X(U,Ce);for(let De=0;De<ue.length;De++)X(ue[De],Ce);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,U,Ce)};function ee(Z,pe,be){be===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=yr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&g===null))return o},this.setFoveation=function(Z){o=Z,f!==null&&(f.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return u[Z]};let ge=null;function Se(Z,pe){if(h=pe.getViewerPose(c||a),x=pe,h!==null){let be=h.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Ce=!1;be.length!==U.cameras.length&&(U.cameras.length=0,Ce=!0);for(let Pe=0;Pe<be.length;Pe++){let Je=be[Pe],et=null;if(g!==null)et=g.getViewport(Je);else{let pt=p.getViewSubImage(f,Je);et=pt.viewport,Pe===0&&(e.setRenderTargetTextures(E,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(E))}let ze=N[Pe];ze===void 0&&(ze=new Ft,ze.layers.enable(Pe),ze.viewport=new tt,N[Pe]=ze),ze.matrix.fromArray(Je.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Je.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(et.x,et.y,et.width,et.height),Pe===0&&(U.matrix.copy(ze.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ce===!0&&U.cameras.push(ze)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let Pe=p.getDepthInformation(be[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(ue&&ue.includes("camera-access")&&b){e.state.unbindTexture(),p=n.getBinding();for(let Pe=0;Pe<be.length;Pe++){let Je=be[Pe].camera;if(Je){let et=u[Je];et||(et=new ps,u[Je]=et);let ze=p.getCameraImage(Je);et.sourceTexture=ze}}}}for(let be=0;be<A.length;be++){let Ce=S[be],ue=A[be];Ce!==null&&ue!==void 0&&ue.update(Ce,pe,c||a)}ge&&ge(Z,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),x=null}let We=new sh;We.setAnimationLoop(Se),this.setAnimationLoop=function(Z){ge=Z},this.dispose=function(){}}},tg=new ht,ph=new Oe;ph.set(-1,0,0,0,1,0,0,0,1);function ng(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Xo(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,C,E){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),p(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&g(m,u,E)):u.isMeshMatcapMaterial?(r(m,u),x(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),b(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&l(m,u)):u.isPointsMaterial?o(m,u,T,C):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Et&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Et&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=e.get(u),C=T.envMap,E=T.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ph),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function l(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function o(m,u,T,C){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=C*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function g(m,u,T){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Et&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function b(m,u){let T=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ig(i,e,t,n){let s={},r={};function a(T,C){let E=C.program;n.uniformBlockBinding(T,E,s[T.id])}function l(T,C){let E=s[T.id];E===void 0&&(x(T),E=o(T),s[T.id]=E,T.addEventListener("dispose",m));let A=C.program;n.updateUBOMapping(T,A);let S=e.render.frame;r[T.id]!==S&&(c(T),r[T.id]=S)}function o(T){let C=i.createBuffer(),E=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(T){let C=s[T.id],E=T.uniforms,A=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let S=0,d=E.length;S<d;S++){let M=E[S];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)h(M[L],S,L,A);else h(M,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,C,E,A){if(f(T,C,E,A)===!0){let S=T.__offset,d=T.value;if(Array.isArray(d)){let M=0;for(let L=0;L<d.length;L++){let R=d[L],P=b(R,!0);p(R,T.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,T.__data)}}function p(T,C,E){typeof T=="number"||typeof T=="boolean"?C[E]=T:T.isMatrix3?(C[E]=T.elements[0],C[E+1]=T.elements[1],C[E+2]=T.elements[2],C[E+3]=0,C[E+4]=T.elements[3],C[E+5]=T.elements[4],C[E+6]=T.elements[5],C[E+7]=0,C[E+8]=T.elements[6],C[E+9]=T.elements[7],C[E+10]=T.elements[8],C[E+11]=0):ArrayBuffer.isView(T)?C.set(T.subarray(0,C.length-E),E):T.toArray(C,E)}function f(T,C,E,A){let S=T.value,d=C+"_"+E;if(Array.isArray(S)){A[d]===void 0&&(A[d]=[]);let M=A[d],L=!1;for(let R=0;R<S.length;R++)g(S[R],M,R)===!0&&(L=!0);return L}return g(S,A,d)}function g(T,C,E){if(C[E]===void 0)return typeof T=="number"||typeof T=="boolean"?C[E]=T:ArrayBuffer.isView(T)?C[E]=T.slice():C[E]=T.clone(),!0;{let A=C[E];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return C[E]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(A.equals(T)===!1)return A.copy(T),!0}}return!1}function x(T){let C=T.uniforms,E=0,A=16;for(let d=0,M=C.length;d<M;d++){let L=Array.isArray(C[d])?C[d]:[C[d]];for(let R=0,P=L.length;R<P;R++){let N=L[R],U=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(C[d])||Array.isArray(N.value),G=E;for(let V=0,j=U.length;V<j;V++){let X=U[V],ee=b(X,O),ge=E%A,Se=ge%ee.boundary,We=ge+Se;E+=Se,We!==0&&A-We<ee.storage&&(E+=A-We),V===0&&(G=E),E+=ee.storage}let $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((E-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let S=E%A;return S>0&&(E+=A-S),T.__size=E,T.__cache={},this}function b(T,C){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=16,E.storage=48):T.isMatrix4?(E.boundary=16,E.storage=64):T.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",T),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(T){let C=T.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function u(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:l,dispose:u}}var sg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function rg(){return Sn===null&&(Sn=new hi(sg,16,16,Qn,Zt),Sn.name="DFG_LUT",Sn.minFilter=vt,Sn.magFilter=vt,Sn.wrapS=pn,Sn.wrapT=pn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var Pa=class{constructor(e={}){let{canvas:t=Cc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=Vt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=g,m=new Set([Zr,Yr,qr]),u=new Set([Vt,ln,qi,pi,Wr,Xr]),T=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,d=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,N=null,U=null,O=null,G=null;this._outputColorSpace=Ut;let $=0,V=0,j=null,X=-1,ee=null,ge=new tt,Se=new tt,We=null,Z=new Be(0),pe=0,be=t.width,Ce=t.height,ue=1,De=null,nt=null,Pe=new tt(0,0,be,Ce),Je=new tt(0,0,be,Ce),et=!1,ze=new Wn,pt=new Ar,st=!1,At=!1,rt=new ht,zt=new k,_t=new tt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function wt(){return j===null?ue:1}let F=n;function K(v,I){return t.getContext(v,I)}let xe,re,se,Ke,Te,ye,y,_,D,Q,J,ae,he,q,Y,ce,Me,w,W,ne,te,le,oe;try{let v={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){let I="webgl2";if(F=K(I,v),F===null)throw K(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(v){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ne("WebGLRenderer: "+v.message),v}function Le(){xe=new gp(F),xe.init(),te=new Qm(F,xe),re=new rp(F,xe,e,te),se=new $m(F,xe),re.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),U=F.createFramebuffer(),O=F.createFramebuffer(),G=F.createFramebuffer(),Ke=new vp(F),Te=new Fm,ye=new Km(F,xe,se,Te,re,te,Ke),y=new mp(R),_=new _u(F),le=new ip(F,_),D=new _p(F,_,Ke,le),Q=new Mp(F,D,_,le,Ke),w=new yp(F,re,ye),Y=new ap(Te),J=new Um(R,y,xe,re,le,Y),ae=new ng(R,Te),he=new Bm,q=new Wm(xe),Me=new np(R,y,se,Q,x,o),ce=new Jm(R,Q,re),oe=new ig(F,Ke,re,se),W=new sp(F,xe,Ke),ne=new xp(F,xe,Ke),Ke.programs=J.programs,R.capabilities=re,R.extensions=xe,R.properties=Te,R.renderLists=he,R.shadowMap=ce,R.state=se,R.info=Ke}b!==Vt&&(L=new bp(b,t.width,t.height,l,s,r));let ie=new hl(R,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let v=xe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=xe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(v){v===void 0||v===ue||(ue=v,this.setSize(be,Ce,!1))},this.getSize=function(v){return v.set(be,Ce)},this.setSize=function(v,I,H=!0){if(ie.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}be=v,Ce=I,t.width=Math.floor(v*ue),t.height=Math.floor(I*ue),H===!0&&(t.style.width=v+"px",t.style.height=I+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(be*ue,Ce*ue).floor()},this.setDrawingBufferSize=function(v,I,H){be=v,Ce=I,ue=H,t.width=Math.floor(v*H),t.height=Math.floor(I*H),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(b===Vt){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ge)},this.getViewport=function(v){return v.copy(Pe)},this.setViewport=function(v,I,H,B){v.isVector4?Pe.set(v.x,v.y,v.z,v.w):Pe.set(v,I,H,B),se.viewport(ge.copy(Pe).multiplyScalar(wt()).round())},this.getScissor=function(v){return v.copy(Je)},this.setScissor=function(v,I,H,B){v.isVector4?Je.set(v.x,v.y,v.z,v.w):Je.set(v,I,H,B),se.scissor(Se.copy(Je).multiplyScalar(wt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(v){se.setScissorTest(et=v)},this.setOpaqueSort=function(v){De=v},this.setTransparentSort=function(v){nt=v},this.getClearColor=function(v){return v.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,H=!0){let B=0;if(v){let z=!1;if(j!==null){let de=j.texture.format;z=m.has(de)}if(z){let de=j.texture.type,Ee=u.has(de),fe=Me.getClearColor(),ve=Me.getClearAlpha(),Ie=fe.r,Fe=fe.g,Ye=fe.b;Ee?(T[0]=Ie,T[1]=Fe,T[2]=Ye,T[3]=ve,F.clearBufferuiv(F.COLOR,0,T)):(C[0]=Ie,C[1]=Fe,C[2]=Ye,C[3]=ve,F.clearBufferiv(F.COLOR,0,C))}else B|=F.COLOR_BUFFER_BIT}I&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),N=v},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L!==null&&L.dispose(),Me.dispose(),he.dispose(),q.dispose(),ye.dispose(),Te.dispose(),y.dispose(),Q.dispose(),D.dispose(),le.dispose(),oe.dispose(),J.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",pl),ie.removeEventListener("sessionend",ml),jn.stop()};function ke(v){v.preventDefault(),Ho("WebGLRenderer: Context Lost."),P=!0}function we(){Ho("WebGLRenderer: Context Restored."),P=!1;let v=Ke.autoReset,I=ce.enabled,H=ce.autoUpdate,B=ce.needsUpdate,z=ce.type;Le(),Ke.autoReset=v,ce.enabled=I,ce.autoUpdate=H,ce.needsUpdate=B,ce.type=z}function me(v){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ve(v){let I=v.target;I.removeEventListener("dispose",Ve),mt(I)}function mt(v){jt(v),Te.remove(v)}function jt(v){let I=Te.get(v).programs;I!==void 0&&(I.forEach(function(H){J.releaseProgram(H)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,H,B,z,de){I===null&&(I=Tt);let Ee=z.isMesh&&z.matrixWorld.determinantAffine()<0,fe=Eh(v,I,H,B,z);se.setMaterial(B,Ee);let ve=H.index,Ie=1;if(B.wireframe===!0){if(ve=D.getWireframeAttribute(H),ve===void 0)return;Ie=2}let Fe=H.drawRange,Ye=H.attributes.position,Re=Fe.start*Ie,Xe=(Fe.start+Fe.count)*Ie;de!==null&&(Re=Math.max(Re,de.start*Ie),Xe=Math.min(Xe,(de.start+de.count)*Ie)),ve!==null?(Re=Math.max(Re,0),Xe=Math.min(Xe,ve.count)):Ye!=null&&(Re=Math.max(Re,0),Xe=Math.min(Xe,Ye.count));let dt=Xe-Re;if(dt<0||dt===1/0)return;le.setup(z,B,fe,H,ve);let at,it=W;if(ve!==null&&(at=_.get(ve),it=ne,it.setIndex(at)),z.isMesh)B.wireframe===!0?(se.setLineWidth(B.wireframeLinewidth*wt()),it.setMode(F.LINES)):it.setMode(F.TRIANGLES);else if(z.isLine){let Rt=B.linewidth;Rt===void 0&&(Rt=1),se.setLineWidth(Rt*wt()),z.isLineSegments?it.setMode(F.LINES):z.isLineLoop?it.setMode(F.LINE_LOOP):it.setMode(F.LINE_STRIP)}else z.isPoints?it.setMode(F.POINTS):z.isSprite&&it.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))it.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Rt=z._multiDrawStarts,Ae=z._multiDrawCounts,Nt=z._multiDrawCount,Qe=ve?_.get(ve).bytesPerElement:1,ei=Te.get(B).currentProgram.getUniforms();for(let Ct=0;Ct<Nt;Ct++)ei.setValue(F,"_gl_DrawID",Ct),it.render(Rt[Ct]/Qe,Ae[Ct])}else if(z.isInstancedMesh)it.renderInstances(Re,dt,z.count);else if(H.isInstancedBufferGeometry){let Rt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ae=Math.min(H.instanceCount,Rt);it.renderInstances(Re,dt,Ae)}else it.render(Re,dt)};function fl(v,I,H,B){N!==null&&v.isNodeMaterial&&N.setObject(B,v),st===!0&&Y.setState(v,H,!1),v.transparent===!0&&v.side===Bt&&v.forceSinglePass===!1?(v.side=Et,v.needsUpdate=!0,Qi(v,I,B),v.side=$n,v.needsUpdate=!0,Qi(v,I,B),v.side=Bt):Qi(v,I,B)}this.compile=function(v,I,H=null){H===null&&(H=v),N!==null&&N.renderStart(v,I,H),S=q.get(H),S.init(I),M.push(S),H.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),v!==H&&v.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),At=this.localClippingEnabled,st=Y.init(this.clippingPlanes,At),st===!0&&Y.setGlobalState(this.clippingPlanes,I),N!==null&&ce.render(S.state.shadowsArray,H,I);let B=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let de=z.material;if(de)if(Array.isArray(de))for(let Ee=0;Ee<de.length;Ee++){let fe=de[Ee];fl(fe,H,I,z),B.add(fe)}else fl(de,H,I,z),B.add(de)}),S=M.pop(),N!==null&&N.renderEnd(),B},this.compileAsync=function(v,I,H=null){let B=this.compile(v,I,H);return new Promise(z=>{function de(){if(B.forEach(function(Ee){let ve=Te.get(Ee).currentProgram;(ve===void 0||ve.isReady())&&B.delete(Ee)}),B.size===0){z(v);return}setTimeout(de,10)}xe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Fa=null;function bh(v){Fa&&Fa(v)}function pl(){jn.stop()}function ml(){jn.start()}let jn=new sh;jn.setAnimationLoop(bh),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(v){Fa=v,ie.setAnimationLoop(v),v===null?jn.stop():jn.start()},ie.addEventListener("sessionstart",pl),ie.addEventListener("sessionend",ml),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(v,I);let H=ie.enabled===!0&&ie.isPresenting===!0,B=L!==null&&(j===null||H)&&L.begin(R,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(I),I=ie.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,j),S=q.get(v,M.length),S.init(I),S.state.textureUnits=ye.getTextureUnits(),M.push(S),rt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?pt.setFromArrayCamera(I):ze.setFromProjectionMatrix(rt,Kt,I.reversedDepth),At=this.localClippingEnabled,st=Y.init(this.clippingPlanes,At),A=he.get(v,d.length),A.init(),d.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ee=R.xr.getDepthSensingMesh();Ee!==null&&Oa(Ee,I,-1/0,R.sortObjects)}Oa(v,I,0,R.sortObjects),A.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(De,nt),kt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,kt&&Me.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),st===!0&&Y.beginShadows();let z=S.state.shadowsArray;if(ce.render(z,v,I),st===!0&&Y.endShadows(),(B&&L.hasRenderPass())===!1){let Ee=A.opaque,fe=A.transmissive;if(S.setupLights(),I.isArrayCamera){let ve=I.cameras;if(fe.length>0)for(let Ie=0,Fe=ve.length;Ie<Fe;Ie++){let Ye=ve[Ie];_l(Ee,fe,v,Ye)}kt&&Me.render(v);for(let Ie=0,Fe=ve.length;Ie<Fe;Ie++){let Ye=ve[Ie];gl(A,v,Ye,Ye.viewport)}}else fe.length>0&&_l(Ee,fe,v,I),kt&&Me.render(v),gl(A,v,I)}j!==null&&V===0&&(ye.updateMultisampleRenderTarget(j),ye.updateRenderTargetMipmap(j)),B&&L.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),le.resetDefaultState(),X=-1,ee=null,M.pop(),M.length>0?(S=M[M.length-1],ye.setTextureUnits(S.state.textureUnits),st===!0&&Y.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,N!==null&&N.renderEnd()};function Oa(v,I,H,B){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let Ee=I.isArrayCamera?pt:ze;if(!v.frustumCulled||v.intersectsFrustum(Ee)){B&&_t.setFromMatrixPosition(v.matrixWorld).applyMatrix4(rt);let fe=Q.update(v),ve=v.material;ve.visible&&A.push(v,fe,ve,H,_t.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Ee=I.isArrayCamera?pt:ze;if(!v.frustumCulled||v.intersectsFrustum(Ee)){let fe=Q.update(v),ve=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),_t.copy(v.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),_t.copy(fe.boundingSphere.center)),_t.applyMatrix4(v.matrixWorld).applyMatrix4(rt)),Array.isArray(ve)){let Ie=fe.groups;for(let Fe=0,Ye=Ie.length;Fe<Ye;Fe++){let Re=Ie[Fe],Xe=ve[Re.materialIndex];Xe&&Xe.visible&&A.push(v,fe,Xe,H,_t.z,Re,I)}}else ve.visible&&A.push(v,fe,ve,H,_t.z,null,I)}}}let de=v.children;for(let Ee=0,fe=de.length;Ee<fe;Ee++)Oa(de[Ee],I,H,B)}function gl(v,I,H,B){let{opaque:z,transmissive:de,transparent:Ee}=v;S.setupLightsView(H),st===!0&&Y.setGlobalState(R.clippingPlanes,H),B&&se.viewport(ge.copy(B)),z.length>0&&Fs(z,I,H),de.length>0&&Fs(de,I,H),Ee.length>0&&Fs(Ee,I,H),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function _l(v,I,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let Re=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new Xt(1,1,{generateMipmaps:!0,type:Re?Zt:Vt,minFilter:yn,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let de=S.state.transmissionRenderTarget[B.id],Ee=B.viewport||ge;de.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),ve=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(de),R.getClearColor(Z),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),kt&&Me.render(H);let Fe=R.toneMapping;R.toneMapping=vn;let Ye=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),st===!0&&Y.setGlobalState(R.clippingPlanes,B),Fs(v,H,B),ye.updateMultisampleRenderTarget(de),ye.updateRenderTargetMipmap(de),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Xe=0,dt=I.length;Xe<dt;Xe++){let at=I[Xe],{object:it,geometry:Rt,material:Ae,group:Nt}=at;if(Ae.side===Bt&&it.layers.test(B.layers)){let Qe=Ae.side;Ae.side=Et,Ae.needsUpdate=!0,xl(it,H,B,Rt,Ae,Nt),Ae.side=Qe,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(ye.updateMultisampleRenderTarget(de),ye.updateRenderTargetMipmap(de))}R.setRenderTarget(fe,ve,Ie),R.setClearColor(Z,pe),Ye!==void 0&&(B.viewport=Ye),R.toneMapping=Fe}function Fs(v,I,H){let B=I.isScene===!0?I.overrideMaterial:null;for(let z=0,de=v.length;z<de;z++){let Ee=v[z],{object:fe,geometry:ve,group:Ie}=Ee,Fe=Ee.material;Fe.allowOverride===!0&&B!==null&&(Fe=B),fe.layers.test(H.layers)&&xl(fe,I,H,ve,Fe,Ie)}}function xl(v,I,H,B,z,de){N!==null&&z.isNodeMaterial&&N.setObject(v,z),v.onBeforeRender(R,I,H,B,z,de),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(R,I,H,B,v,de),z.transparent===!0&&z.side===Bt&&z.forceSinglePass===!1?(z.side=Et,z.needsUpdate=!0,R.renderBufferDirect(H,I,B,z,v,de),z.side=$n,z.needsUpdate=!0,R.renderBufferDirect(H,I,B,z,v,de),z.side=Bt):R.renderBufferDirect(H,I,B,z,v,de),v.onAfterRender(R,I,H,B,z,de)}function vl(v){let I=0;for(let H of v)H.texture!==null&&I++;return I}function Qi(v,I,H){I.isScene!==!0&&(I=Tt);let B=Te.get(v),z=S.state.lights,de=S.state.shadowsArray,Ee=z.state.version,fe=J.getParameters(v,z.state,de,I,H,S.state.lightProbeGridArray),ve=J.getProgramCacheKey(fe),Ie=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Fe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=y.get(v.envMap||B.environment,Fe),B.envMapRotation=B.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Ie===void 0&&(v.addEventListener("dispose",Ve),Ie=new Map,B.programs=Ie,B.programVariants=new Map);let Ye=Ie.get(ve);if(Ye!==void 0){if(B.currentProgram===Ye&&B.lightsStateVersion===Ee)return Ml(v,fe),Ye}else fe.uniforms=J.getUniforms(v),N!==null&&v.isNodeMaterial&&N.build(v,H,fe),v.onBeforeCompile(fe,R),Ye=J.acquireProgram(fe,ve),Ie.set(ve,Ye),B.uniforms=fe.uniforms;let Re=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Re.clippingPlanes=Y.uniform),Ml(v,fe),B.needsLights=wh(v),B.lightsStateVersion=Ee,B.needsLights&&(Re.ambientLightColor.value=z.state.ambient,Re.sunLights.value=z.state.sun,Re.sunLightShadows.value=z.state.sunShadow,Re.directionalLights.value=z.state.directional,Re.directionalLightShadows.value=z.state.directionalShadow,Re.spotLights.value=z.state.spot,Re.spotLightShadows.value=z.state.spotShadow,Re.rectAreaLights.value=z.state.rectArea,Re.ltc_1.value=z.state.rectAreaLTC1,Re.ltc_2.value=z.state.rectAreaLTC2,Re.pointLights.value=z.state.point,Re.pointLightShadows.value=z.state.pointShadow,Re.hemisphereLights.value=z.state.hemi,Re.sunShadowMatrix.value=z.state.sunShadowMatrix,Re.sunShadowCascade.value=z.state.sunShadowCascade,Re.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Re.spotLightMatrix.value=z.state.spotLightMatrix,Re.spotLightMap.value=z.state.spotLightMap,Re.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=vl(S.state.lightProbeGridArray),B.currentProgram=Ye,B.uniformsList=null,Ye}function Th(v,I,H,B,z){let de=Te.get(v),Ee=de.currentProgram.id+","+B+","+z,fe=de.programVariants.get(Ee);return fe===void 0?(fe=Qi(v,I,H),de.programVariants.set(Ee,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=B,de.toneMapping=z),fe}function yl(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Yi.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Ml(v,I){let H=Te.get(v);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function Eh(v,I,H,B,z){I.isScene!==!0&&(I=Tt),ye.resetTextureUnits();let de=I.fog,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,fe=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ze.workingColorSpace,ve=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ie=y.get(B.envMap||Ee,ve),Fe=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ye=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Re=!!H.morphAttributes.position,Xe=!!H.morphAttributes.normal,dt=!!H.morphAttributes.color,at=vn;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=R.toneMapping);let it=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Rt=it!==void 0?it.length:0,Ae=Te.get(B),Nt=S.state.lights;if(st===!0&&(At===!0||v!==ee)){let lt=v===ee&&B.id===X;Y.setState(B,v,lt)}let Qe=!1,ei=!1;B.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Nt.state.version||z.isBatchedMesh&&Ae.batching===!1||!z.isBatchedMesh&&Ae.batching===!0||z.isBatchedMesh&&Ae.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ae.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ae.instancing===!1||!z.isInstancedMesh&&Ae.instancing===!0||z.isSkinnedMesh&&Ae.skinning===!1||!z.isSkinnedMesh&&Ae.skinning===!0||z.isInstancedMesh&&Ae.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ae.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ae.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ae.instancingMorph===!1&&z.morphTexture!==null||Ae.envMap!==Ie||B.fog===!0&&Ae.fog!==de||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Y.numPlanes||Ae.numIntersection!==Y.numIntersection)||Ae.vertexAlphas!==Fe||Ae.vertexTangents!==Ye||Ae.morphTargets!==Re||Ae.morphNormals!==Xe||Ae.morphColors!==dt||Ae.morphTargetsCount!==Rt||Ae.numLightProbeGrids!==vl(S.state.lightProbeGridArray)?Qe=!0:(Ae.outputColorSpace!==fe||Ae.toneMapping!==at)&&(ei=!0):(Qe=!0,Ae.__version=B.version);let Ct=Ae.currentProgram;(Qe===!0||ei===!0)&&(Ct=ei===!0?Th(B,I,z,fe,at):Qi(B,I,z),N&&B.isNodeMaterial&&N.onUpdateProgram(B,Ct,Ae));let Os=!1,On=!1,ti=!1,$e=Ct.getUniforms(),bt=Ae.uniforms;if(se.useProgram(Ct.program)&&(Os=!0,On=!0,ti=!0),B.id!==X&&(X=B.id,On=!0),Os||ee!==v){se.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),$e.setValue(F,"projectionMatrix",v.projectionMatrix),$e.setValue(F,"viewMatrix",v.matrixWorldInverse);let xt=$e.map.cameraPosition;xt!==void 0&&xt.setValue(F,zt.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&$e.setValue(F,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&$e.setValue(F,"isOrthographic",v.isOrthographicCamera===!0),ee!==v&&(ee=v,On=!0,ti=!0)}if(Ae.needsLights&&(Nt.state.sunShadowMap.length>0&&$e.setValue(F,"sunShadowMap",Nt.state.sunShadowMap,ye),Nt.state.directionalShadowMap.length>0&&$e.setValue(F,"directionalShadowMap",Nt.state.directionalShadowMap,ye),Nt.state.spotShadowMap.length>0&&$e.setValue(F,"spotShadowMap",Nt.state.spotShadowMap,ye),Nt.state.pointShadowMap.length>0&&$e.setValue(F,"pointShadowMap",Nt.state.pointShadowMap,ye)),z.isSkinnedMesh){$e.setOptional(F,z,"bindMatrix"),$e.setOptional(F,z,"bindMatrixInverse");let lt=z.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),$e.setValue(F,"boneTexture",lt.boneTexture,ye))}z.isBatchedMesh&&($e.setOptional(F,z,"batchingTexture"),$e.setValue(F,"batchingTexture",z._matricesTexture,ye),$e.setOptional(F,z,"batchingIdTexture"),$e.setValue(F,"batchingIdTexture",z._indirectTexture,ye),$e.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&$e.setValue(F,"batchingColorTexture",z._colorsTexture,ye));let en=H.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&w.update(z,H,Ct),(On||Ae.receiveShadow!==z.receiveShadow)&&(Ae.receiveShadow=z.receiveShadow,$e.setValue(F,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(bt.envMapIntensity.value=I.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=rg()),On){if($e.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&Ah(bt,ti),de&&B.fog===!0&&ae.refreshFogUniforms(bt,de),ae.refreshMaterialUniforms(bt,B,ue,Ce,S.state.transmissionRenderTarget[v.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let lt=E,xt=0;for(let un of S.state.lightProbeGridArray)un.texture!==null&&(lt.textures[xt]=un.texture,lt.min[xt]=un.boundingBox.min,lt.max[xt]=un.boundingBox.max,lt.resolution[xt]=un.resolution,lt.intensity[xt]=un.intensity,xt++);for(let un in lt)lt[un].length=xt;bt.probesSH.value=lt.textures,bt.probesMin.value=lt.min,bt.probesMax.value=lt.max,bt.probesResolution.value=lt.resolution,bt.probesIntensity.value=lt.intensity}Yi.upload(F,yl(Ae),bt,ye)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Yi.upload(F,yl(Ae),bt,ye),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&$e.setValue(F,"center",z.center),$e.setValue(F,"modelViewMatrix",z.modelViewMatrix),$e.setValue(F,"normalMatrix",z.normalMatrix),$e.setValue(F,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let lt=B.uniformsGroups;for(let xt=0,un=lt.length;xt<un;xt++){let bl=lt[xt];oe.update(bl,Ct),oe.bind(bl,Ct)}}return Ct}function Ah(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function wh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,I,H){let B=Te.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Te.get(v.texture).__webglTexture=I,Te.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let H=Te.get(v);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,H=0){j=v,$=I,V=H;let B=null,z=!1,de=!1;if(v){let fe=Te.get(v);if(fe.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(F.FRAMEBUFFER,fe.__webglFramebuffer),ge.copy(v.viewport),Se.copy(v.scissor),We=v.scissorTest,se.viewport(ge),se.scissor(Se),se.setScissorTest(We),X=-1;return}else if(fe.__webglFramebuffer===void 0)ye.setupRenderTarget(v);else if(fe.__hasExternalTextures)ye.rebindTextures(v,Te.get(v.texture).__webglTexture,Te.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Fe=v.depthTexture;if(fe.__boundDepthTexture!==Fe){if(Fe!==null&&Te.has(Fe)&&(v.width!==Fe.image.width||v.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(v)}}let ve=v.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(de=!0);let Ie=Te.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ie[I])?B=Ie[I][H]:B=Ie[I],z=!0):v.samples>0&&ye.useMultisampledRTT(v)===!1?B=Te.get(v).__webglMultisampledFramebuffer:Array.isArray(Ie)?B=Ie[H]:B=Ie,ge.copy(v.viewport),Se.copy(v.scissor),We=v.scissorTest}else ge.copy(Pe).multiplyScalar(ue).round(),Se.copy(Je).multiplyScalar(ue).round(),We=et;if(H!==0&&(B=U),se.bindFramebuffer(F.FRAMEBUFFER,B)&&se.drawBuffers(v,B),se.viewport(ge),se.scissor(Se),se.setScissorTest(We),z){let fe=Te.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,fe.__webglTexture,H)}else if(de){let fe=I;for(let ve=0;ve<v.textures.length;ve++){let Ie=Te.get(v.textures[ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ve,Ie.__webglTexture,H,fe)}}else if(v!==null&&H!==0){let fe=Te.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,H)}X=-1};function Sl(v){let I=Te.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=re.textureFormatReadable(v.format),I.__typeReadable=re.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,H,B,z,de,Ee,fe=0){if(!(v&&v.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Te.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(ve=ve[Ee]),Array.isArray(ve)&&(ve=ve[0]),ve){let Ie=se.getBoundFramebuffer(F.READ_FRAMEBUFFER);se.bindFramebuffer(F.READ_FRAMEBUFFER,ve);try{let Fe=v.textures[fe],Ye=Fe.format,Re=Fe.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let Xe=Sl(Fe);if(Xe.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-B&&H>=0&&H<=v.height-z&&F.readPixels(I,H,B,z,te.convert(Ye),te.convert(Re),de)}finally{se.bindFramebuffer(F.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(v,I,H,B,z,de,Ee,fe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Te.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(ve=ve[Ee]),Array.isArray(ve)&&(ve=ve[0]),ve)if(I>=0&&I<=v.width-B&&H>=0&&H<=v.height-z){let Ie=se.getBoundFramebuffer(F.READ_FRAMEBUFFER);se.bindFramebuffer(F.READ_FRAMEBUFFER,ve);let Fe=v.textures[fe],Ye=Fe.format,Re=Fe.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let Xe=Sl(Fe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,dt),F.bufferData(F.PIXEL_PACK_BUFFER,de.byteLength,F.STREAM_READ),F.readPixels(I,H,B,z,te.convert(Ye),te.convert(Re),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(F.READ_FRAMEBUFFER,Ie);let at=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Pc(F,at,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,dt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,de),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(dt),F.deleteSync(at),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,H=0){let B=Math.pow(2,-H),z=Math.floor(v.image.width*B),de=Math.floor(v.image.height*B),Ee=I!==null?I.x:0,fe=I!==null?I.y:0;ye.setTexture2D(v,0),se.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,Ee,fe,z,de),se.unbindTexture()},this.copyTextureToTexture=function(v,I,H=null,B=null,z=0,de=0){let Ee,fe,ve,Ie,Fe,Ye,Re,Xe,dt,at=v.isCompressedTexture?v.mipmaps[de]:v.image;if(H!==null)Ee=H.max.x-H.min.x,fe=H.max.y-H.min.y,ve=H.isBox3?H.max.z-H.min.z:1,Ie=H.min.x,Fe=H.min.y,Ye=H.isBox3?H.min.z:0;else{let $e=Math.pow(2,-z);Ee=Math.floor(v.width*$e),fe=Math.floor(v.height*$e),v.isDataArrayTexture?ve=at.depth:v.isData3DTexture?ve=Math.floor(at.depth*$e):ve=1,Ie=0,Fe=0,Ye=0}B!==null?(Re=B.x,Xe=B.y,dt=B.z):(Re=0,Xe=0,dt=0);let it=te.convert(I.format),Rt=te.convert(I.type),Ae;I.isData3DTexture?(ye.setTexture3D(I,0),Ae=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ye.setTexture2DArray(I,0),Ae=F.TEXTURE_2D_ARRAY):(ye.setTexture2D(I,0),Ae=F.TEXTURE_2D),se.activeTexture(F.TEXTURE0),se.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),se.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),se.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);let Nt=se.getParameter(F.UNPACK_ROW_LENGTH),Qe=se.getParameter(F.UNPACK_IMAGE_HEIGHT),ei=se.getParameter(F.UNPACK_SKIP_PIXELS),Ct=se.getParameter(F.UNPACK_SKIP_ROWS),Os=se.getParameter(F.UNPACK_SKIP_IMAGES);se.pixelStorei(F.UNPACK_ROW_LENGTH,at.width),se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at.height),se.pixelStorei(F.UNPACK_SKIP_PIXELS,Ie),se.pixelStorei(F.UNPACK_SKIP_ROWS,Fe),se.pixelStorei(F.UNPACK_SKIP_IMAGES,Ye);let On=v.isDataArrayTexture||v.isData3DTexture,ti=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let $e=Te.get(v),bt=Te.get(I),en=Te.get($e.__renderTarget),lt=Te.get(bt.__renderTarget);se.bindFramebuffer(F.READ_FRAMEBUFFER,en.__webglFramebuffer),se.bindFramebuffer(F.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let xt=0;xt<ve;xt++)On&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(v).__webglTexture,z,Ye+xt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(I).__webglTexture,de,dt+xt)),F.blitFramebuffer(Ie,Fe,Ie+Ee,Fe+fe,Re,Xe,Re+Ee,Xe+fe,F.DEPTH_BUFFER_BIT,F.NEAREST);se.bindFramebuffer(F.READ_FRAMEBUFFER,null),se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Te.has(v)){let $e=Te.get(v),bt=Te.get(I);se.bindFramebuffer(F.READ_FRAMEBUFFER,O),se.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let en=0;en<ve;en++)On?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,z,Ye+en):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,z),ti?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,de,dt+en):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,de),z!==0?F.blitFramebuffer(Ie,Fe,Ie+Ee,Fe+fe,Re,Xe,Re+Ee,Xe+fe,F.COLOR_BUFFER_BIT,F.NEAREST):ti?F.copyTexSubImage3D(Ae,de,Re,Xe,dt+en,Ie,Fe,Ee,fe):F.copyTexSubImage2D(Ae,de,Re,Xe,Ie,Fe,Ee,fe);se.bindFramebuffer(F.READ_FRAMEBUFFER,null),se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ti?v.isDataTexture||v.isData3DTexture?F.texSubImage3D(Ae,de,Re,Xe,dt,Ee,fe,ve,it,Rt,at.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,de,Re,Xe,dt,at.width,at.height,ve,it,at.data):F.texSubImage3D(Ae,de,Re,Xe,dt,Ee,fe,ve,it,Rt,at):v.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,de,Re,Xe,Ee,fe,it,Rt,at.data):v.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,de,Re,Xe,at.width,at.height,it,at.data):F.texSubImage2D(F.TEXTURE_2D,de,Re,Xe,Ee,fe,it,Rt,at);se.pixelStorei(F.UNPACK_ROW_LENGTH,Nt),se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qe),se.pixelStorei(F.UNPACK_SKIP_PIXELS,ei),se.pixelStorei(F.UNPACK_SKIP_ROWS,Ct),se.pixelStorei(F.UNPACK_SKIP_IMAGES,Os),de===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(Ae),se.unbindTexture()},this.initRenderTarget=function(v){Te.get(v).__webglFramebuffer===void 0&&ye.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ye.setTextureCube(v,0):v.isData3DTexture?ye.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ye.setTexture2DArray(v,0):ye.setTexture2D(v,0),se.unbindTexture()},this.resetState=function(){$=0,V=0,j=null,se.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var cn=i=>document.querySelector(i),Ki=(i,e=0,t=1)=>i<e?e:i>t?t:i,mh=(i,e,t)=>i+(e-i)*t,yh=(i,e,t)=>(t=Ki((t-i)/(e-i)),t*t*(3-2*t)),og=Math.PI*2,ul=new URLSearchParams(location.search),_i=ul.has("lab"),gh="?"+(((document.currentScript||{}).src||"").split("?")[1]||""),_h=7,ot=()=>(_h=_h*16807%2147483647)/2147483647,Na=new k(-.9,.37,-.1).normalize(),lg=new Be(.118,.114,.128),cg=new Be(.78,.37,.155),xh=[new Be(.022,.118,.135),new Be(.185,.02,.016)],hn={tAir:{value:null},tWv:{value:null},tAn:{value:null},uAn:{value:new Ge},uT:{value:0},uWi:{value:new Ge},uSun:{value:Na},uCold:{value:lg},uWarm:{value:cg},uThick:{value:.0062}},dl=`uniform sampler2D tAir;uniform float uT,uThick;uniform vec2 uWi;uniform vec3 uSun,uCold,uWarm;
vec3 haze(float s){return mix(uCold,uWarm,pow(s,9.)*.72+.12*s);}
vec3 air(vec3 c,vec3 w){vec3 e=w-cameraPosition;float d=length(e);vec3 v=e/max(d,.001);float s=max(dot(v,uSun),0.);float n=textureLod(tAir,w.xz*.0085+vec2(-uWi.x*.0052,uWi.x*.0021),0.).r,m=textureLod(tAir,w.xz*.027-vec2(uWi.x*.013,0.),0.).g;
 float low=exp(-max(w.y+.2,0.)*.60)*smoothstep(.34,.74,n*.66+m*.34);float f=1.-exp(-d*uThick*(.62+1.7*low));return mix(c,haze(s),max(clamp(f,0.,.965),smoothstep(62.,122.,d)));}`,Mh=`attribute vec4 aCol,aMat,aJoi,aWei,iPos,iAn;attribute vec2 iTw;uniform sampler2D tAn;uniform vec2 uAn;
vec4 bn(float j,float i,float f){return textureLod(tAn,vec2((j*3.+i+.5)*uAn.x,(f+.5)*uAn.y),0.);}
void bones(float f,out vec4 a,out vec4 b,out vec4 c){a=b=c=vec4(0.);for(int k=0;k<BN;k++){float w=aWei[k];if(w<.004)continue;float j=floor(aJoi[k]*255.+.5);a+=bn(j,0.,f)*w;b+=bn(j,1.,f)*w;c+=bn(j,2.,f)*w;}}
void body(vec3 p,vec3 n,out vec3 P,out vec3 N){vec4 a,b,c;bones(iAn.x,a,b,c);if(iAn.z<.999){vec4 d,e,f;bones(iAn.y,d,e,f);a=mix(d,a,iAn.z);b=mix(e,b,iAn.z);c=mix(f,c,iAn.z);}
 vec4 q=vec4(p,1.);P=vec3(dot(a,q),dot(b,q),dot(c,q));N=normalize(vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n)));
 if(aMat.z>.0085){float k=clamp((1.46-p.y)/1.1,0.,1.),s=iTw.y;P.z-=k*k*(.05+.055*min(s,6.)+.10*uWi.y);P.x+=k*k*.10*uWi.y;P+=N*(sin(uT*(3.1+s*.7)+p.y*5.5+iAn.w*40.)*.028+sin(uT*5.3+p.x*13.+iAn.w*9.)*.016)*k*(1.+.5*uWi.y+.2*s);}
 if(aMat.z>.0145&&iTw.x>.5)P=vec3(0.,1.,0.);
 float S=sin(iPos.w),C=cos(iPos.w);P=vec3(P.x*C+P.z*S,P.y,P.z*C-P.x*S)*(.97+.07*fract(iAn.w*7.3))+iPos.xyz;N=vec3(N.x*C+N.z*S,N.y,N.z*C-N.x*S);}`,Us=(i,e,t,n="",s="",r={})=>(i.onBeforeCompile=a=>{Object.assign(a.uniforms,hn,i.userData.u||{}),a.defines=Object.assign(a.defines||{},r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;uniform vec2 uWi;varying vec3 vW;`+e).replace("#include <beginnormal_vertex>",t).replace("#include <begin_vertex>","vec3 transformed=gP;vW=gP;"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;precision highp sampler2DArray;`+dl+n).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=air(gl_FragColor.rgb,vW);`),s&&(a.fragmentShader=s(a.fragmentShader))},i.customProgramCacheKey=()=>i.name,i),Sh="vec3 bump(vec3 N,vec3 P,vec2 uv,vec3 t,float k){vec3 a=dFdx(P),b=dFdy(P);vec2 c=dFdx(uv),d=dFdy(uv);vec3 p=cross(b,N),q=cross(N,a),T=p*c.x+q*d.x,B=p*c.y+q*d.y;float e=max(dot(T,T),dot(B,B));e=e==0.?0.:inversesqrt(e);vec2 m=(t.xy*2.-1.)*k;return normalize(T*(-m.x*e)+B*(-m.y*e)+N);}",hg=async()=>{let[i,e]=await Promise.all([fetch("soldiers.bin"+gh).then(u=>u.arrayBuffer()),new Promise((u,T)=>{let C=new Image;C.onload=()=>u(C),C.onerror=T,C.src="weaves.webp"+gh})]),t=new DataView(i).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),s=4+t,r=(u,[T,C])=>new u(i,s+T,C),a=document.createElement("canvas"),l=e.width,o=e.height/l;a.width=l,a.height=e.height;let c=a.getContext("2d",{willReadFrequently:!0});c.drawImage(e,0,0);let h=new ci(new Uint8Array(c.getImageData(0,0,l,e.height).data.buffer),l,l,o);h.wrapS=h.wrapT=li,h.minFilter=yn,h.magFilter=vt,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,hn.tWv.value=h;let p=r(Uint16Array,n.anim),f=new Uint16Array(n.rows*n.bones*3*4);f.set(p);let g=new hi(f,n.bones*3,n.rows,Jt,Zt);g.minFilter=g.magFilter=vt,g.needsUpdate=!0,hn.tAn.value=g,hn.uAn.value.set(1/(n.bones*3),1/n.rows);let x=Air.tile(),b=new Uint8Array(x.N*x.N*4);for(let u=0;u<x.N*x.N;u++)b[u*4]=x.r[u]*255,b[u*4+1]=x.g[u]*255,b[u*4+3]=255;let m=new hi(b,x.N,x.N);return m.wrapS=m.wrapT=li,m.minFilter=yn,m.magFilter=vt,m.generateMipmaps=!0,m.needsUpdate=!0,hn.tAir.value=m,{H:n,at:r}},Ua=420,ug=i=>{let e=new Nn({side:Bt});return e.name="men"+i,Us(e,"uniform vec3 uTeam;varying vec4 vC,vM;varying vec3 vR;varying vec2 vU;varying float vS;"+Mh,"vec3 gP,gN;body(position,normal,gP,gN);vec3 objectNormal=gN;vC=aCol;vM=aMat;vU=uv;vR=position;vS=iAn.w;","uniform sampler2DArray tWv;uniform vec3 uTeam;varying vec4 vC,vM;varying vec3 vR;varying vec2 vU;varying float vS;vec3 gT;float gA;"+Sh+`const float FAR=${i>1?"1.":"0."};`,t=>t.replace("#include <color_fragment>",`float ly=floor(vM.x*255.+.5),tm=floor(vM.z*255.+.5);vec2 du=tm==2.?vU*1.6:vU;gT=texture(tWv,vec3(du,ly)).rgb;gA=vC.a;vec3 b=pow(vC.rgb,vec3(2.2));
 if(tm==1.||tm==3.)b*=mix(vec3(1.),uTeam*(5.2+1.5*FAR),.88+.10*fract(vS*31.))*(.62+.7*texture(tAir,vR.xy*.8+vS*5.).r);if(tm==2.){float r=length(vU),a=atan(vU.y,vU.x),n=8.+4.*floor(fract(vS*5.7)*2.);float k=max(smoothstep(.045,.03,abs(r-.88)),step(.30,r)*step(r,.80)*smoothstep(.0,.03,.5+.5*cos(a*n)-(r-.30)*1.9));b=mix(uTeam*2.3,b*1.15,max(k,smoothstep(.925,.94,r))*.95);b*=.72+.5*texture(tAir,vU*.35+vS).r;}
 float dirt=smoothstep(.75,.05,vR.y+.35*(texture(tAir,vR.xy*.9+vS*3.).r-.5));b=mix(b,vec3(.085,.060,.040),dirt*(ly==4.||ly==1.?.35:.62));diffuseColor.rgb=b*mix(mix(.34,1.18,gT.b),1.12,FAR*.6);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vM.w+(1.-gT.b)*.22+.10*dirt,.12+.42*FAR,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y*(1.-.6*dirt);").replace("#include <normal_fragment_maps>",`normal=bump(normal,-vViewPosition,vU,gT,${i<2?"1.":".5"});`).replace("#include <aomap_fragment>","float ao=mix(.12,1.,gA*gA)*mix(.55,1.,gT.b);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.45,1.,gA);reflectedLight.directSpecular*=mix(.35,1.,gA);"),{BN:i?3:4})},vh=(i,e,t,n)=>e.H.models[t].map((s,r)=>{let a=new Jn,l=(E,A,S,d,M)=>a.setAttribute(E,new Lt(e.at(A,s[S]),d,M)),o=e.at(Int16Array,s.pos),c=new Float32Array(o.length);for(let E=0;E<c.length;E++)c[E]=o[E]/14e3;a.setAttribute("position",new Lt(c,3)),l("normal",Int8Array,"nor",3,!0);let h=e.at(Uint16Array,s.uv),p=new Float32Array(h.length);for(let E=0;E<p.length;E++)p[E]=Hi.fromHalfFloat(h[E]);a.setAttribute("uv",new Lt(p,2)),l("aCol",Uint8Array,"col",4,!0),l("aMat",Uint8Array,"mat",4,!0),l("aJoi",Uint8Array,"joi",4,!0),l("aWei",Uint8Array,"wei",4,!0),a.setIndex(new Lt(e.at(Uint16Array,s.idx),1));let f=(E,A)=>{let S=new Ln(new Float32Array(Ua*A),A);return S.setUsage(mi),a.setAttribute(E,S),S.array},g=ug(r);g.userData.u={uTeam:{value:n}},g.name+=t;let x=new yt(a,g),b=f("iPos",4),m=f("iAn",4),u=f("iTw",2),T=new ki({depthPacking:Bo,side:Bt});T.name="shade"+r,T.onBeforeCompile=E=>{Object.assign(E.uniforms,hn),E.defines=Object.assign(E.defines||{},{BN:2}),E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;uniform vec2 uWi;`+Mh).replace("#include <begin_vertex>","vec3 gP,gN;body(position,vec3(0.,1.,0.),gP,gN);vec3 transformed=gP;")},T.customProgramCacheKey=()=>"shade",x.receiveShadow=!0,x.frustumCulled=!1,a.instanceCount=0,i.add(x);let C=null;if(r){let E=new Jn;for(let d of["position","normal","aCol","aMat","aJoi","aWei"])E.setAttribute(d,a.attributes[d]);E.setIndex(a.index);let A=(d,M)=>{let L=new Ln(new Float32Array(Ua*M),M);return L.setUsage(mi),E.setAttribute(d,L),L.array};C={g:E,n:0,iPos:A("iPos",4),iAn:A("iAn",4),iTw:A("iTw",2)};let S=C.o=new yt(E,g);S.customDepthMaterial=T,S.castShadow=!0,S.frustumCulled=!1,E.instanceCount=0,S.onBeforeShadow=()=>{E.instanceCount=C.n},S.onAfterShadow=()=>{E.instanceCount=0},i.add(S)}return{o:x,g:a,iPos:b,iAn:m,iTw:u,n:0,sh:C}}),dg=(i,e)=>{let t=new Xn(260,260,150,150);t.rotateX(-Math.PI/2);let n=t.attributes.position,s=(l,o)=>{let c=yh(46,80,Math.hypot(l,o));return e(Ki(l,-48,48),Ki(o,-48,48))*(1-c)+c*(Air.n2(l*.012,o*.012)*2.6+Air.n2(l*.04+9,o*.04)*.7+1.2*c)};for(let l=0;l<n.count;l++)n.setY(l,s(n.getX(l),n.getZ(l)));t.computeVertexNormals();let r=new Nn({roughness:1});r.name="ground",Us(r,"","vec3 gP=position;vec3 objectNormal=normal;","uniform sampler2DArray tWv;vec3 gT;"+Sh,l=>l.replace("#include <color_fragment>",`vec2 w=vW.xz;float n=texture(tAir,w*.021).r,q=texture(tAir,w*.094+.3).g,e=texture(tAir,w*.007+.6).r;float tr=exp(-pow((w.y+1.5*sin(w.x*.12))/9.,2.))*.42;vec3 a=texture(tWv,vec3(w*.36,8.)).rgb,b=texture(tWv,vec3(w*.55+.4,9.)).rgb,a2=texture(tWv,vec3(w*.083,8.)).rgb;float k=smoothstep(.34,.68,n*.80+q*.20-tr*.55+(b.b-a.b)*.26+.05);gT=mix(a,b,k);gT.xy=mix(gT.xy,a2.xy,.34);
 vec3 c1=mix(vec3(.098,.062,.037),vec3(.165,.112,.068),a.b)*(.62+.8*e),c2=mix(vec3(.088,.066,.030),vec3(.255,.185,.088),b.b)*(.86+.30*q);diffuseColor.rgb=mix(c1,c2,k)*(.70+.6*a2.b);`).replace("#include <normal_fragment_maps>","normal=bump(normal,-vViewPosition,vW.xz,gT,.95);").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(.45,1.,gT.b);"));let a=new yt(t,r);return a.receiveShadow=!0,i.add(a),s},fg=(i,e)=>{let t=[],n=[],s=0;for(let x=0;x<8;x++){let b=x/8*og+ot(),m=ot()*.1,u=Math.cos(b)*m,T=Math.sin(b)*m,C=.16+ot()*.26,E=.05+ot()*.16,A=Math.cos(b)*E,S=Math.sin(b)*E,d=.0065,M=-Math.sin(b)*d,L=Math.cos(b)*d,R=[[u-M,0,T-L],[u+M,0,T+L],[u+A*.35-M*.8,C*.6,T+S*.35-L*.8],[u+A*.35+M*.8,C*.6,T+S*.35+L*.8],[u+A,C,T+S]];for(let P of[0,1,2,2,1,3,2,3,4])t.push(...R[P]),n.push(Math.cos(b)*.35,.9,Math.sin(b)*.35)}let r=new Jn;r.setAttribute("position",new ft(t,3)),r.setAttribute("normal",new ft(n,3));let a=66,l=.62,o=a*a,c=new Ln(new Float32Array(o*4),4);c.setUsage(mi),r.setAttribute("iG",c),r.instanceCount=0;let h=1e9,p=1e9,f=new Nn({side:Bt,roughness:.95});f.name="grass",Us(f,"attribute vec4 iG;varying float vH,vG;","float gs=.55+1.1*iG.w,ga=iG.w*40.;vec3 q=position*gs;q=vec3(q.x*cos(ga)+q.z*sin(ga),q.y,q.z*cos(ga)-q.x*sin(ga));float gw=sin(uT*2.1+iG.x*.7+iG.z*.5)*.5+sin(uT*4.7+iG.x*2.3)*.25;q.xz+=vec2(.92,-.38)*q.y*q.y*(.5+2.4*uWi.y)*(1.+gw);vec3 gP=q+iG.xyz;vec3 objectNormal=normal;vH=position.y*3.;vG=iG.w;","varying float vH,vG;",x=>x.replace("#include <color_fragment>","diffuseColor.rgb=mix(vec3(.030,.021,.010),mix(vec3(.31,.215,.095),vec3(.20,.165,.075),fract(vG*17.)),clamp(vH,0.,1.));"));let g=new yt(r,f);return g.frustumCulled=!1,g.receiveShadow=!0,i.add(g),(x,b)=>{let m=Math.round(x/l),u=Math.round(b/l);if(Math.abs(m-h)+Math.abs(u-p)<3)return;h=m,p=u;let T=0;for(let C=-a/2;C<a/2;C++)for(let E=-a/2;E<a/2;E++){let A=m+C,S=u+E,d=Math.abs(Math.sin(A*127.1+S*311.7)*43758.5453)%1,M=Math.abs(Math.sin(A*269.5+S*183.3)*43758.5453)%1,L=(A+d-.5)*l,R=(S+M-.5)*l;Air.n2(L*.055,R*.055)*.5+.5-.55*Math.exp(-((R/8)**2))+d*.3<.5||c.setXYZW(T++,L,e(L,R)-.01,R,M*.9+.05)}r.instanceCount=T,c.needsUpdate=!0}},pg=i=>{let e=new qt({side:Et,depthTest:!1,depthWrite:!1,uniforms:hn,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 vD;${dl}
 void main(){vec3 v=normalize(vD);float h=v.y,s=max(dot(v,uSun),0.),az=atan(v.x,v.z)/6.2831853;vec3 c=mix(mix(vec3(.165,.120,.110),vec3(.82,.36,.145),pow(s,3.)),vec3(.070,.074,.095),smoothstep(-.02,.20,h));c=mix(c,vec3(.016,.023,.042),smoothstep(.12,.62,h));c+=vec3(1.4,.66,.25)*pow(s,26.)*.75+vec3(7.,4.2,2.2)*smoothstep(.99982,.99990,s)+vec3(1.6,.80,.34)*pow(s,900.);
 vec2 q=v.xz/(max(h,0.)+.11);vec2 dr=vec2(uWi.x*.0035,-uWi.x*.0012);float fi=texture(tAir,q*.47-dr*3.).r,n=texture(tAir,q*.050-dr).r*.55+texture(tAir,q*.16-dr*2.1).g*.31+fi*.14,e=texture(tAir,q*.050-dr+uSun.xz*.016).r*.55+texture(tAir,q*.16-dr*2.1+uSun.xz*.03).g*.31+texture(tAir,q*.47-dr*3.+uSun.xz*.022).r*.14;float k=smoothstep(.43,.70,n)*smoothstep(.015,.13,h);vec3 cc=mix(vec3(.026,.029,.042),mix(vec3(.165,.110,.098),vec3(1.25,.52,.21),pow(s,2.5)),clamp((n-e)*3.2+.30,0.,1.));c=mix(c,cc,k*.90);
 for(int i=0;i<3;i++){float f=float(i),r=.085-.022*f+(.060-.012*f)*(textureLod(tAir,vec2(az*(2.+f*2.)+f*.31,.13+f*.27),0.).r-.42)+.012*(textureLod(tAir,vec2(az*(12.+f*5.),.7),0.).g-.5);float o=smoothstep(r+.0016,r-.0016,h);vec3 mc=mix(haze(s)*.92,vec3(.020,.022,.034),.30+.20*f);c=mix(c,mc,o);}
 float lo=smoothstep(.095,.004,h);c=mix(c,haze(s),lo);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});e.toneMapped=!0;let t=new yt(new gs(50,24,16),e);return t.renderOrder=-10,t.frustumCulled=!1,i.add(t),t},mg=i=>{let t=new Jn;t.setAttribute("position",new ft([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let n=new Ln(new Float32Array(680),4),s=new Ln(new Float32Array(680),4);n.setUsage(mi),s.setUsage(mi),t.setAttribute("iA",n),t.setAttribute("iC",s);let r=[],a=new qt({transparent:!0,depthWrite:!1,uniforms:hn,vertexShader:"attribute vec4 iA,iC;varying vec2 v;varying vec4 vC;varying vec3 vW;void main(){v=position.xy;vC=iC;vec4 q=viewMatrix*vec4(iA.xyz,1.);q.xy+=position.xy*iA.w*(iC.x>1.?vec2(1.,.22):vec2(1.));vW=iA.xyz;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec2 v;varying vec4 vC;varying vec3 vW;${dl} void main(){float r=length(v);vec3 c;float a;if(vC.x>1.){a=smoothstep(1.,.0,r);c=vec3(3.,1.5,.5)*a;a*=vC.y;}else{float n=texture(tAir,v*.13+vC.z).r*.6+texture(tAir,v*.31+vC.z*3.+uT*.02).g*.4;a=smoothstep(1.,.1,r+(n-.5)*1.1)*vC.y;vec3 d=normalize(vW-cameraPosition);float s=max(dot(d,uSun),0.);c=mix(vec3(.20,.150,.105),uWarm*.80,pow(s,5.)*.75+.10);}if(a<.004)discard;gl_FragColor=vec4(air(c,vW),a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),l=new yt(t,a);return l.frustumCulled=!1,i.add(l),{put(o,c,h,p,f,g,x=0){r.length<170&&r.push({x:o,y:c,z:h,s:p,a:f,life:g,t:0,k:x,q:ot(),vx:(ot()-.5)*.5,vy:x?1+ot()*2:.12+ot()*.2})},step(o,c){let h=0;for(let p of r.slice()){if(p.t+=o,p.t>p.life){r.splice(r.indexOf(p),1);continue}p.x+=(p.vx+.9*c)*o,p.y+=p.vy*o,p.k&&(p.vy-=9*o);let f=p.t/p.life;n.setXYZW(h,p.x,p.y,p.z,p.s*(p.k?1:.5+f*1.3)),s.setXYZW(h++,p.k?2:0,p.a*(p.k?1-f:yh(0,.16,f)*(1-f)),p.q,0)}t.instanceCount=h,n.needsUpdate=s.needsUpdate=!0}}},gg=(i,e)=>{let t=document.createElement("canvas");t.width=192,t.height=256;let n=t.getContext("2d");if(n.fillStyle=e?"#4a120e":"#123d44",n.fillRect(0,0,192,256),n.strokeStyle=e?"#94683a":"#a89c80",n.lineWidth=9,n.strokeRect(13,13,166,230),n.lineWidth=13,n.beginPath(),e)for(let h of[66,98,130])n.moveTo(h-14,176),n.lineTo(h+14,82);else n.moveTo(34,170),n.lineTo(80,92),n.lineTo(104,132),n.lineTo(122,106),n.lineTo(158,170);n.stroke();for(let h=0;h<900;h++)n.fillStyle=`rgba(${ot()<.5?"0,0,0":"255,235,200"},${ot()*.07})`,n.fillRect(ot()*192,ot()*256,2+ot()*16,1+ot()*3);let s=new ds(t);s.colorSpace=Ut;let r=new Nn({map:s,side:Bt,roughness:.9});r.name="flag",r.userData.u={uB:{value:new tt}},Us(r,"uniform vec4 uB;","vec3 q=position;float k=q.x;float fa=uB.w,wv=sin(uT*4.6-k*4.2+uB.x)*.16+sin(uT*7.9-k*8.+q.y*3.)*.05;vec3 gP=vec3(uB.x+cos(fa)*k*.92-sin(fa)*wv*k,uB.y+q.y-k*k*.16*(1.-uWi.y),uB.z-sin(fa)*k*.92-cos(fa)*wv*k);vec3 objectNormal=normalize(vec3(sin(fa),.1,cos(fa))+vec3(cos(fa),0.,-sin(fa))*cos(uT*4.6-k*4.2+uB.x)*.5);","",h=>h.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(2.6,1.5,.75)*(.10+pow(max(dot(normalize(vW-cameraPosition),uSun),0.),2.))*(.35+.65*getShadowMask1());
#include <opaque_fragment>`).replace("getShadowMask1()","1.")),r.customProgramCacheKey=()=>"flag";let a=new Xn(1.05,1.4,12,8);a.translate(.525,-.7,0);let l=new yt(a,r);l.frustumCulled=!1,l.castShadow=!1;let o=new Nn({color:2759440,roughness:.8});o.name="pole",o.userData.u=r.userData.u,Us(o,"uniform vec4 uB;","vec3 gP=position+uB.xyz;vec3 objectNormal=normal;"),o.customProgramCacheKey=()=>"pole";let c=new yt(new ms(.018,.024,3.5,7),o);return c.frustumCulled=!1,c.geometry.translate(0,-1.6,0),i.add(l,c),{b:r.userData.u.uB.value,show:h=>{l.visible=c.visible=h}}},_g=async()=>{let i=cn("#new"),e=new Pa({canvas:i,antialias:!_i,powerPreference:"high-performance",preserveDrawingBuffer:_i});e.toneMapping=Ss,e.toneMappingExposure=1.18,e.shadowMap.enabled=!0,e.shadowMap.type=ui,e.shadowMap.autoUpdate=!1;let t=0,n=_i?+ul.get("lab")||1:Math.min(devicePixelRatio||1,2),s=await hg(),r=new Oi,a=new Ft(36,1,.15,400),l=pg(r);{let K=new Oi;K.add(l);let xe=new Zi(e),re=xe.fromScene(K,0,.1,100);r.environment=re.texture,r.environmentIntensity=1.7,r.add(l)}let o=new Gi(new Be(1,.6,.32),6.4);o.castShadow=!0,o.shadow.mapSize.set(_i?1024:2048,_i?1024:2048),Object.assign(o.shadow.camera,{left:-26,right:26,top:20,bottom:-20,near:5,far:150}),o.shadow.bias=-6e-4,o.shadow.normalBias=.035,r.add(o,o.target),r.add(new vs(new Be(.36,.42,.56),new Be(.24,.16,.1),1.6));let c=new Gi(new Be(.62,.66,.78),1.7);r.add(c,c.target);let h,p,f,g=null,x,b=0,m={0:vh(r,s,"ours",xh[0]),1:vh(r,s,"host",xh[1])},u=s.H.clips,T=mg(r),C=[[],[]],E=null,A=()=>{h&&Field.duel.stop(),h=Field.duel.make({id:"duel"+(1+Math.floor(Math.random()*9e5)),land:"sssssssss",hour:18,figs:600,sides:[[{army:{id:"A",owner:"p0",look:"you",spirit:84,exp:30,troops:{sword:130,shield:90}},from:4}],[{army:{id:"K",owner:"kushan",look:"kushan",spirit:82,exp:34,troops:{axe:130,sword:90}},from:0}]]},{who:0,view:{sides:{}}}),p=h.B,g||(g=dg(r,h.h),E=fg(r,g)),x=p.men,$=0,V=0,b=G;let K=0,xe=0,re=0;for(let se of x)se.side||(xe+=se.x,re+=se.z,K++);N.x=xe/K,N.z=re/K-5},S=(K,xe)=>u[K][0]+xe,d=(K,xe,re,se=0)=>{K.c!==re&&(K.pr=S(K.c,K.f),K.b=0,K.c=re,K.f=se)},M={walk:1.75,jog:2.9,sprint:4.1},L=["cutA","cutB","cutA","cutC","cutB","bash"],R=(K,xe)=>{let re=K.g3||(K.g3={c:"stand",f:K.seed*58,pr:0,b:1,s:0,la:0,n:Math.floor(K.seed*97),d:0}),se=u[re.c];if(re.s+=(Math.min(9,K.dead?0:K.mv||0)-re.s)*Math.min(1,xe*7),re.b=Math.min(1,re.b+xe*6.5),K.dead)return/^die/.test(re.c)||(d(re,K,K.seed*7%1<.4?"die2":"die"),re.d=0),re.f=Math.min(u[re.c][1]-1,re.f+xe*26),re.d+=xe,re;let Ke=!se[2];if(K.atk>re.la+.12){let y=L[(re.n=(re.n*7+3)%97)%L.length];re.c=re.c===y?"ready":re.c,d(re,K,y),re.v=u[y][1]/Math.max(.75,(K.aT||.9)*(y==="cutC"?1.75:1.3))}else K.stun>.1&&!["hit","knock","block"].includes(re.c)&&(d(re,K,K.stun>.5?"knock":"hit"),re.v=24);re.la=K.atk;let Te=u[re.c];if(!Te[2])return re.f+=xe*(re.v||24),re.f>=Te[1]-1&&(re.f=Te[1]-1,d(re,K,re.s>.4?"jog":K.mel>0?"ready":"stand",K.seed*20)),re;let ye=re.s<.28?K.mel>.1?"ready":"stand":re.s<2?"walk":re.s<4.1?"jog":"sprint";if(ye!==re.c){let y=M[ye]&&M[re.c]?re.f/u[re.c][1]*u[ye][1]:K.seed*u[ye][1];d(re,K,ye,y)}return re.f+=M[re.c]?re.s*xe/M[re.c]*u[re.c][1]:xe*24,re.f%=u[re.c][1],re},P={T:[1.5,1.35,9],yaw:.35,pitch:.14,d:22,fov:.628},N={yaw:.35,pitch:.14,d:22,x:1.5,z:9},U=!ul.has("still"),O=-9,G=0,$=0,V=0,j=!1,X=1,ee=()=>{let K=innerWidth,xe=innerHeight;e.setPixelRatio(n),e.setSize(K,xe,!1),a.aspect=K/xe,a.updateProjectionMatrix()};addEventListener("resize",ee);let ge=K=>{let xe=0,re=0,se=0;for(let y of x)if(!y.dead&&!y.out&&y.atk>0){let _=.02+Math.exp(-((y.x-N.x)**2+(y.z-N.z)**2)/50);xe+=y.x*_,re+=y.z*_,se+=_}if(!se){let y=[0,0,0],_=[0,0,0];for(let D of x)if(!D.dead&&!D.out){let Q=D.side?_:y;Q[0]+=D.x,Q[1]+=D.z,Q[2]++}y[2]&&(xe=y[0]/y[2],re=y[1]/y[2]-(_[2]?Math.min(6,(y[1]/y[2]-_[1]/_[2])*.16):0),se=1)}se&&(N.x+=(xe/se-N.x)*Math.min(1,K*.5),N.z+=(re/se-N.z)*Math.min(1,K*.6)),U&&O<0&&(N.yaw=.35+Math.sin(G*.08)*1.15,N.pitch=.27+.17*Math.sin(G*.061-.9),N.d=14.5+7.5*Math.sin((G-b)*.11+1.5));let Ke=Math.min(1,K*3);P.yaw+=(N.yaw-P.yaw)*Ke,P.pitch+=(N.pitch-P.pitch)*Ke,P.d+=(N.d-P.d)*Ke,P.T[0]=N.x,P.T[2]=N.z,P.T[1]=g(N.x,N.z)+1.25;let Te=Math.cos(P.pitch),ye=[P.T[0]+P.d*Math.sin(P.yaw)*Te,P.T[1]+P.d*Math.sin(P.pitch),P.T[2]+P.d*Math.cos(P.yaw)*Te];ye[1]=Math.max(ye[1],g(ye[0],ye[2])+.55),a.position.set(...ye),a.lookAt(...P.T),a.fov=P.fov*180/Math.PI*(a.aspect<1?1.28:.9),a.updateProjectionMatrix()},Se=s.at(Uint16Array,s.H.anim),We=K=>{let[xe,re,se,Ke]=s.H.grip,Te=(Math.round(K)*s.H.bones+xe)*12,ye=y=>Hi.fromHalfFloat(Se[Te+y]);return[0,4,8].map(y=>ye(y)*re+ye(y+1)*se+ye(y+2)*Ke+ye(y+3))},Z=[6.5,17],pe=(K,xe)=>{let re=a.position.x,se=a.position.y,Ke=a.position.z,Te=new Map,ye=[0,0];for(let _ of p.sq||[])_.lead&&!_.lead.dead&&_.n&&Te.set(_.lead,_);for(let _ in m)for(let D of m[_])D.n=0,D.sh&&(D.sh.n=0);let y=[a.getWorldDirection(new k)][0];for(let _ of x){if(_.out||_.fled)continue;let D=R(_,K),Q=mh(_.px,_.x,xe),J=mh(_.pz,_.z,xe),ae=_.yaw-_.pyaw;ae=Math.atan2(Math.sin(ae),Math.cos(ae));let he=_.pyaw+ae*xe,q=g(Q,J),Y=Q-re,ce=J-Ke,Me=Math.hypot(Y,ce),w=Y*y.x+ce*y.z,W=Te.has(_)&&(_.s.i||0)%2===0&&!_.atk;if(D.s>2.6&&ot()<K*.8*(Me<40?1:.3)&&T.put(Q,q+.15,J,.5+ot()*.6,.2,1.6+ot()),_.dead&&D.d>.75&&D.d-K<=.75)for(let te=0;te<3;te++)T.put(Q+ot()-.5,q+.1,J+ot()-.5,.5+ot()*.5,.26,1.5+ot());let ne=te=>{let le=te.n++;if(le>=Ua){te.n=Ua;return}let oe=le*4;te.iPos[oe]=Q,te.iPos[oe+1]=q,te.iPos[oe+2]=J,te.iPos[oe+3]=he,te.iAn[oe]=u[D.c][0]+D.f,te.iAn[oe+1]=D.pr,te.iAn[oe+2]=D.b*D.b*(3-2*D.b),te.iAn[oe+3]=_.seed,te.iTw[le*2]=W&&!_.dead?1:0,te.iTw[le*2+1]=D.s};if(Math.abs(Q-N.x)<24&&Math.abs(J-N.z)<26&&ne(m[_.side][Me<8?1:2].sh),!(w<-1.2||Me<1.45)&&(ne(m[_.side][Me<Z[0]?0:Me<Z[1]?1:2]),W&&!_.dead)){let te=C[_.side],le=te[ye[_.side]]||(te[ye[_.side]]=gg(r,_.side));ye[_.side]++;let oe=Math.sin(he),Le=Math.cos(he),[ie,ke,we]=We(u[D.c][0]+D.f);le.b.set(Q+ie*Le+we*oe,q+Math.max(3.05,ke+2.05),J-ie*oe+we*Le,.38),le.show(!0)}}for(let _ of[0,1])for(let D=ye[_];D<C[_].length;D++)C[_][D].show(!1);for(let _ in m)for(let D of m[_]){D.g.instanceCount=D.n,D.o.visible=D.n>0;for(let Q of["iPos","iAn","iTw"])D.g.attributes[Q].needsUpdate=!0,D.sh&&(D.sh.g.attributes[Q].needsUpdate=!0)}T.step(K,Air.gust(G))},be=(K,xe)=>{if(hn.uT.value=G,hn.uWi.value.set(Air.way(G),Air.gust(G)),ge(K),j){Field.duel.old(cn("#old"),K,{T:P.T.slice(),yaw:P.yaw,pitch:P.pitch,d:P.d,fov:a.fov*Math.PI/180,ox:0,oy:0});for(let re of x)re.out||R(re,K);return}pe(K,xe),o.target.position.set(N.x,0,N.z),c.target.position.copy(o.target.position),c.position.copy(a.position),c.position.y+=P.d*.45,o.position.set(N.x+Na.x*70,Na.y*70,N.z+Na.z*70),E(N.x+(a.position.x-N.x)*.55,N.z+(a.position.z-N.z)*.55),(_i||(t^=1))&&(e.shadowMap.needsUpdate=!0),e.render(r,a)},Ce=K=>{for(G+=K,$+=Math.min(.1,K);$>=1/30;)if($-=1/30,p.over)++V>210&&A();else{h.step();for(let xe of p.ev||[])if(xe.k==="blade"&&ot()<.5)for(let re=0;re<4;re++)T.put(xe.x+(ot()-.5)*.3,g(xe.x,xe.z)+1.2,xe.z+(ot()-.5)*.3,.018+ot()*.02,.9,.22+ot()*.2,1);p.ev=[]}},ue=new Map,De=0,nt=cn("#touch");nt.addEventListener("pointerdown",K=>{ue.set(K.pointerId,[K.clientX,K.clientY]);try{nt.setPointerCapture(K.pointerId)}catch{}De=0});let Pe=K=>{ue.delete(K.pointerId),De=0};nt.addEventListener("pointerup",Pe),nt.addEventListener("pointercancel",Pe),nt.addEventListener("pointermove",K=>{let xe=ue.get(K.pointerId);if(!xe)return;let re=K.clientX-xe[0],se=K.clientY-xe[1];if(ue.set(K.pointerId,[K.clientX,K.clientY]),O=G,ue.size===1)N.yaw-=re*.0075,N.pitch=Ki(N.pitch+se*.005,.01,1.15);else if(ue.size===2){let[Ke,Te]=[...ue.values()],ye=Math.hypot(Ke[0]-Te[0],Ke[1]-Te[1]);De&&(N.d=Ki(N.d*De/ye,3.2,46)),De=ye}}),nt.addEventListener("wheel",K=>{O=G,N.d=Ki(N.d*(1+Math.sign(K.deltaY)*.1),3.2,46)},{passive:!0});let Je=K=>{j=K,document.body.classList.toggle("old",K),cn("#a").setAttribute("aria-pressed",!K),cn("#b").setAttribute("aria-pressed",K)};if(cn("#a").onclick=()=>Je(!1),cn("#b").onclick=()=>Je(!0),cn("#again").onclick=()=>{O=-9,A()},ee(),A(),cn("#wait").hidden=!0,_i){window.LAB={step(K,xe=1){for(let re=0;re<xe;re++){Ce(K),ge(K);for(let se of x)se.out||R(se,K)}},draw:(K=1,xe=.033)=>be(xe,K),E:P,G:N,sw:Je,R:e,get B(){return p},info:()=>e.info.render,set film(K){U=K,O=1e9},get men(){return x},jump:()=>Math.max(...x.filter(K=>!K.out&&!K.fled).map(K=>Math.hypot(K.x-K.px,K.z-K.pz))),U:hn,scene:r,sun:o,MEN:m},document.title="ready";return}let et=0,ze=16,pt=0,st=0,At=0,rt=0,zt=0,_t=n,Tt=0,kt=cn("#fps"),wt=0,F=K=>{if(requestAnimationFrame(F),document.hidden){et=K;return}let xe=Math.min(.1,(K-(et||K))/1e3);et=K,xe&&(Ce(xe),be(xe,$*30),ze+=(xe*1e3-ze)*.05,Tt++,K-wt>500&&(kt.textContent=Math.round(Tt*1e3/(K-wt))+(LNG==="fr"?" images par seconde":" pictures a second"),wt=K,Tt=0,!j&&G>3&&(ze>21&&!zt?(st=-99,++pt>4&&(pt=0,At&&ze>At*.93&&++rt>1?(zt=1,n=_t,ee()):n>1.25?(n-=.25,ee()):Z[0]>4&&(Z=[3.6,10]),At=ze)):(pt=0,ze<17.4&&++st>7&&n<Math.min(2.5,devicePixelRatio)&&(n=Math.min(2.5,devicePixelRatio),ee(),st=-99)))))};requestAnimationFrame(F)};_g().catch(i=>{console.error(i),cn("#wait").textContent=(LNG==="fr"?"\xC7a ne d\xE9marre pas ici : ":"It does not start here: ")+i.message});})();
