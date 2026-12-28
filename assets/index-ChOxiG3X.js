import{T as xi,a as Wt,b as Ys,L as wi,c as lt,F as Xs,M as ue,V as ae,C as I,d as Te,S as He,e as Qs,P as Mt,D as Ut,f as Ne,g as Z,I as ss,Q as Js,h as $t,O as Ct,i as ei,j as Mi,B as se,k as Si,l as ti,N as Ti,m as Ai,n as Ci,o as ge,p as si,R as ut,q as Ri,r as Oe,s as ki,t as xt,u as Pi,v as $,w as J,x as ye,y as _i,z as le,A as Ei,E as T,G as Bi,H as ii,J as Ii,K as qt,U,W as ai,X as N,Y as is,Z as Li,_ as Di,$ as Oi,a0 as Gi,a1 as oi,a2 as Hi,a3 as rs,a4 as ls,a5 as cs,a6 as hs,a7 as jt,a8 as as,a9 as Ni,aa as Fi,ab as zi,ac as os,ad as Vi,ae as ni,af as Ae,ag as H,ah as St,ai as je,aj as Ze,ak as Wi,al as Ui,am as j,an as $i,ao as qi,ap as ji,aq as Zi,ar as Ki,as as ri,at as Yi,au as Xi,av as ne,aw as Zt,ax as ct,ay as Tt,az as te,aA as us,aB as li,aC as At,aD as Pt,aE as _t,aF as Qi,aG as be,aH as oe,aI as Ji,aJ as ht,aK as ea,aL as ds,aM as ms,aN as nt,aO as ci,aP as ta,aQ as sa,aR as ia,aS as aa,aT as oa,aU as ps}from"./three-CSQ4bMbG.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const ie=[{id:"act_1_copper",number:1,name:"The Copper Atelier",subtitle:"Master thickness, traps, and copper-filament stitching.",twistLabel:"Pins, Rotating Arm & Gravity Slope",bgmId:"bgm_act1",voId:"vo_act1_intro",accentHex:"#e89b5a",chamberIds:["c1_1","c1_2","c1_3","c1_4","c1_5"],bossId:"boss_broodmother"},{id:"act_2_prismatic",number:2,name:"The Prismatic Conservatory",subtitle:"Focus overhead sunbeams across hexagonal & split frames.",twistLabel:"Sunbeam Caustics & Prism Sentinels",bgmId:"bgm_act2",voId:"vo_act2_intro",accentHex:"#ffd166",chamberIds:["c2_1","c2_2","c2_3","c2_4","c2_5"],bossId:"boss_helios"},{id:"act_3_cryoglass",number:3,name:"The Cryo-Glass Vault",subtitle:"Balance frost brakes, molten vents, and pressurized drops.",twistLabel:"Thermal Vents & Twin-Plane Drops",bgmId:"bgm_act3",voId:"vo_act3_intro",accentHex:"#63d8ff",chamberIds:["c3_1","c3_2","c3_3","c3_4","c3_5"],bossId:"boss_lung"},{id:"act_4_catenoid",number:4,name:"The Harmonic Catenoid",subtitle:"Duel rival skimmers across curved 3D minimal surfaces.",twistLabel:"Curved 3D Catenoids & Rival Skimmers",bgmId:"bgm_act4",voId:"vo_act4_intro",accentHex:"#f169d4",chamberIds:["c4_1","c4_2","c4_3","c4_4","c4_5"],bossId:"boss_sovereign"},{id:"act_5_obsidian",number:5,name:"The Obsidian Horizon",subtitle:"Every optical law converges at the edge of zero thickness.",twistLabel:"Full Convergence & Absolute Zero",bgmId:"bgm_act5",voId:"vo_act5_intro",accentHex:"#b88cff",chamberIds:["c5_1","c5_2","c5_3","c5_4","c5_5"],bossId:"boss_absolute_zero"}],De={boss_broodmother:{id:"boss_broodmother",actId:"act_1_copper",name:"The Capillary Broodmother",title:"Mercury-Porcelain Arachnid Matriarch",maxHp:1200,modelKey:"boss_broodmother",voId:"vo_boss_broodmother",phases:[{phase:1,hpThreshold:1,attackIntervalSec:4.5,pattern:"silk_drain",label:"Capillary Webbing"},{phase:2,hpThreshold:.66,attackIntervalSec:3.4,pattern:"silk_drain",label:"Twin Drain Strands"},{phase:3,hpThreshold:.33,attackIntervalSec:2.6,pattern:"silk_drain",label:"Frenzied Meniscus Feed"}]},boss_helios:{id:"boss_helios",actId:"act_2_prismatic",name:"Helios Refract",title:"Orbiting Brass Kaleidoscope",maxHp:1600,modelKey:"boss_helios",voId:"vo_boss_helios",phases:[{phase:1,hpThreshold:1,attackIntervalSec:4.2,pattern:"prism_sweep",label:"Solar Aperture"},{phase:2,hpThreshold:.66,attackIntervalSec:3.2,pattern:"prism_sweep",label:"Crossed Dispersion"},{phase:3,hpThreshold:.33,attackIntervalSec:2.4,pattern:"prism_sweep",label:"White-Light Overdrive"}]},boss_lung:{id:"boss_lung",actId:"act_3_cryoglass",name:"The Glassblower's Lung",title:"Molten Bellows Construct",maxHp:2e3,modelKey:"boss_lung",voId:"vo_boss_lung",phases:[{phase:1,hpThreshold:1,attackIntervalSec:4,pattern:"pressure_dome",label:"Thermal Exhale"},{phase:2,hpThreshold:.66,attackIntervalSec:3,pattern:"pressure_dome",label:"Twin Pressure Blisters"},{phase:3,hpThreshold:.33,attackIntervalSec:2.3,pattern:"pressure_dome",label:"Kiln Rupture Surge"}]},boss_sovereign:{id:"boss_sovereign",actId:"act_4_catenoid",name:"The Rival Sovereign",title:"Mirror-Blade Alchemist Duelist",maxHp:2400,modelKey:"boss_sovereign",voId:"vo_boss_sovereign",phases:[{phase:1,hpThreshold:1,attackIntervalSec:3.8,pattern:"mirror_wake",label:"Counter-Stylus Gambit"},{phase:2,hpThreshold:.66,attackIntervalSec:2.9,pattern:"mirror_wake",label:"Twin Wake Snare"},{phase:3,hpThreshold:.33,attackIntervalSec:2.2,pattern:"mirror_wake",label:"Sovereign Blitz"}]},boss_absolute_zero:{id:"boss_absolute_zero",actId:"act_5_obsidian",name:"NEWTON BLACK",title:"Absolute Zero — The Great Rupture",maxHp:3e3,modelKey:"boss_absolute_zero",voId:"vo_boss_zero",phases:[{phase:1,hpThreshold:1,attackIntervalSec:3.6,pattern:"zero_collapse",label:"Sub-20nm Draw"},{phase:2,hpThreshold:.66,attackIntervalSec:2.7,pattern:"zero_collapse",label:"Cathedral Implosion"},{phase:3,hpThreshold:.33,attackIntervalSec:2,pattern:"zero_collapse",label:"Total Destructive Interference"}]}},re=[{id:"c1_1",actId:"act_1_copper",index:1,chamberInAct:1,name:"First Touch",subtitle:"Awaken the living film inside the copper ring.",frameShape:"circle",durationSec:65,guidedOnboarding:!0,gravitySlope:{x:0,y:0},catenoidCurvature:0,features:[],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:3.4,maxEnemies:5,parScore:4500,parChain:2,essenceReward:120},{id:"c1_2",actId:"act_1_copper",index:2,chamberInAct:2,name:"Twin-Pin Bridge",subtitle:"Copper tension pins anchor waves and split pursuers.",frameShape:"circle",durationSec:65,gravitySlope:{x:0,y:0},catenoidCurvature:0,features:[{kind:"pin",x:-.34,y:0,radius:.09},{kind:"pin",x:.34,y:0,radius:.09}],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:2.9,maxEnemies:7,parScore:6800,parChain:3,essenceReward:150},{id:"c1_3",actId:"act_1_copper",index:3,chamberInAct:3,name:"Brass Sweeper",subtitle:"A rotating brass arm churns crests across the ring.",frameShape:"circle",durationSec:70,gravitySlope:{x:0,y:0},catenoidCurvature:0,features:[{kind:"rotating_arm",x:0,y:0,radius:.58,speed:.55}],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:2.6,maxEnemies:8,parScore:8500,parChain:3,essenceReward:170},{id:"c1_4",actId:"act_1_copper",index:4,chamberInAct:4,name:"Gravity Meniscus",subtitle:"Tilted chamber — film slowly drains downhill toward the south rim.",frameShape:"circle",durationSec:70,gravitySlope:{x:0,y:-.32},catenoidCurvature:.08,features:[{kind:"pin",x:0,y:.25,radius:.09},{kind:"pin",x:-.32,y:-.22,radius:.08},{kind:"pin",x:.32,y:-.22,radius:.08}],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:2.5,maxEnemies:8,parScore:9800,parChain:4,essenceReward:200},{id:"c1_5",actId:"act_1_copper",index:5,chamberInAct:5,name:"Lair of the Broodmother",subtitle:"Sever her draining silk-veins with Newton Black chain-pops.",frameShape:"crown",durationSec:150,gravitySlope:{x:0,y:0},catenoidCurvature:.1,features:[{kind:"pin",x:-.45,y:.32,radius:.08},{kind:"pin",x:.45,y:.32,radius:.08},{kind:"pin",x:0,y:-.48,radius:.08}],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:3.1,maxEnemies:7,parScore:14500,parChain:4,bossId:"boss_broodmother",essenceReward:350},{id:"c2_1",actId:"act_2_prismatic",index:6,chamberInAct:1,name:"Hex Aperture",subtitle:"Six copper walls rebound shockwaves into tight corners.",frameShape:"hex",durationSec:70,gravitySlope:{x:0,y:0},catenoidCurvature:.06,features:[{kind:"sunbeam",x:0,y:.18,radius:.24},{kind:"pin",x:-.36,y:-.25,radius:.08},{kind:"pin",x:.36,y:-.25,radius:.08}],enemyMix:["capillary_spider","prism_sentinel","meniscus_leech"],spawnIntervalSec:2.5,maxEnemies:8,parScore:10500,parChain:4,essenceReward:210},{id:"c2_2",actId:"act_2_prismatic",index:7,chamberInAct:2,name:"Caustic Focus",subtitle:"Push thick gold ridges under sunbeams to scorch armored sentinels.",frameShape:"hex",durationSec:72,gravitySlope:{x:0,y:0},catenoidCurvature:.08,features:[{kind:"sunbeam",x:-.3,y:.2,radius:.22},{kind:"sunbeam",x:.3,y:-.2,radius:.22}],enemyMix:["prism_sentinel","capillary_spider"],spawnIntervalSec:2.4,maxEnemies:9,parScore:11800,parChain:4,essenceReward:230},{id:"c2_3",actId:"act_2_prismatic",index:8,chamberInAct:3,name:"Split Frame",subtitle:"Central brass divider forces surgical tear-stitching.",frameShape:"split",durationSec:75,gravitySlope:{x:.15,y:0},catenoidCurvature:.08,features:[{kind:"pin",x:0,y:.26,radius:.1},{kind:"pin",x:0,y:-.26,radius:.1},{kind:"sunbeam",x:0,y:0,radius:.22}],enemyMix:["prism_sentinel","meniscus_leech","capillary_spider"],spawnIntervalSec:2.3,maxEnemies:9,parScore:12600,parChain:4,essenceReward:250},{id:"c2_4",actId:"act_2_prismatic",index:9,chamberInAct:4,name:"Solar Clockwork",subtitle:"Rotating arm sweeps shadows across twin caustic beams.",frameShape:"hex",durationSec:75,gravitySlope:{x:0,y:-.18},catenoidCurvature:.1,features:[{kind:"rotating_arm",x:0,y:0,radius:.62,speed:.72},{kind:"sunbeam",x:-.28,y:.28,radius:.2},{kind:"sunbeam",x:.28,y:-.28,radius:.2}],enemyMix:["prism_sentinel","meniscus_leech","capillary_spider"],spawnIntervalSec:2.2,maxEnemies:10,parScore:14e3,parChain:5,essenceReward:270},{id:"c2_5",actId:"act_2_prismatic",index:10,chamberInAct:5,name:"Sanctum of Helios",subtitle:"Shatter the orbiting kaleidoscope with Marangoni shockwaves.",frameShape:"hex",durationSec:165,gravitySlope:{x:0,y:0},catenoidCurvature:.12,features:[{kind:"sunbeam",x:0,y:.35,radius:.22},{kind:"sunbeam",x:-.32,y:-.22,radius:.2},{kind:"sunbeam",x:.32,y:-.22,radius:.2}],enemyMix:["prism_sentinel","capillary_spider"],spawnIntervalSec:2.9,maxEnemies:8,parScore:19e3,parChain:5,bossId:"boss_helios",essenceReward:450},{id:"c3_1",actId:"act_3_cryoglass",index:11,chamberInAct:1,name:"Frost & Kiln",subtitle:"Cryo vents slow tears; molten vents flash-boil thin film.",frameShape:"crown",durationSec:75,gravitySlope:{x:0,y:0},catenoidCurvature:.12,features:[{kind:"frost_vent",x:-.36,y:.18,radius:.24},{kind:"molten_vent",x:.36,y:-.18,radius:.22}],enemyMix:["thermal_mite","capillary_spider","meniscus_leech"],spawnIntervalSec:2.2,maxEnemies:10,parScore:14800,parChain:5,essenceReward:290},{id:"c3_2",actId:"act_3_cryoglass",index:12,chamberInAct:2,name:"Twin-Plane Drip",subtitle:"Pressurized droplets plunge from the upper ring onto your film.",frameShape:"crown",durationSec:75,gravitySlope:{x:0,y:-.2},catenoidCurvature:.14,features:[{kind:"twin_drop",x:0,y:.1,radius:.18,speed:4.5},{kind:"frost_vent",x:0,y:-.35,radius:.24}],enemyMix:["thermal_mite","prism_sentinel","meniscus_leech"],spawnIntervalSec:2.1,maxEnemies:10,parScore:16200,parChain:5,essenceReward:310},{id:"c3_3",actId:"act_3_cryoglass",index:13,chamberInAct:3,name:"Annealing Crucible",subtitle:"Dual molten vents threaten sudden black pockets on the flanks.",frameShape:"crucible",durationSec:78,gravitySlope:{x:0,y:0},catenoidCurvature:.16,features:[{kind:"molten_vent",x:-.4,y:0,radius:.2},{kind:"molten_vent",x:.4,y:0,radius:.2},{kind:"frost_vent",x:0,y:0,radius:.24}],enemyMix:["thermal_mite","capillary_spider","prism_sentinel"],spawnIntervalSec:2,maxEnemies:11,parScore:17500,parChain:5,essenceReward:330},{id:"c3_4",actId:"act_3_cryoglass",index:14,chamberInAct:4,name:"Glassblower Gallery",subtitle:"Twin drops, sweeping arm, and thermal extremes collide.",frameShape:"split",durationSec:80,gravitySlope:{x:.2,y:-.15},catenoidCurvature:.18,features:[{kind:"rotating_arm",x:0,y:0,radius:.56,speed:-.78},{kind:"twin_drop",x:-.25,y:.25,radius:.18,speed:4},{kind:"molten_vent",x:.34,y:-.3,radius:.2}],enemyMix:["thermal_mite","meniscus_leech","prism_sentinel"],spawnIntervalSec:1.95,maxEnemies:11,parScore:18800,parChain:6,essenceReward:350},{id:"c3_5",actId:"act_3_cryoglass",index:15,chamberInAct:5,name:"Furnace of the Lung",subtitle:"Counter-wave and rupture giant pressure domes from within.",frameShape:"crucible",durationSec:175,gravitySlope:{x:0,y:0},catenoidCurvature:.2,features:[{kind:"frost_vent",x:-.44,y:.32,radius:.2},{kind:"frost_vent",x:.44,y:-.32,radius:.2},{kind:"molten_vent",x:.44,y:.32,radius:.18},{kind:"molten_vent",x:-.44,y:-.32,radius:.18}],enemyMix:["thermal_mite","capillary_spider"],spawnIntervalSec:2.7,maxEnemies:9,parScore:24500,parChain:6,bossId:"boss_lung",essenceReward:550},{id:"c4_1",actId:"act_4_catenoid",index:16,chamberInAct:1,name:"Hyperbolic Saddle",subtitle:"Curved 3D minimal surface bends waves and lures rival skimmers.",frameShape:"catenoid",durationSec:80,gravitySlope:{x:0,y:0},catenoidCurvature:.34,features:[{kind:"pin",x:-.34,y:.24,radius:.08},{kind:"pin",x:.34,y:-.24,radius:.08}],enemyMix:["rival_skimmer","capillary_spider","prism_sentinel"],spawnIntervalSec:2,maxEnemies:10,parScore:20500,parChain:6,essenceReward:380},{id:"c4_2",actId:"act_4_catenoid",index:17,chamberInAct:2,name:"Counter-Wake Duel",subtitle:"Rival skimmers carve their own black wakes — turn their traps against them.",frameShape:"catenoid",durationSec:80,gravitySlope:{x:-.2,y:-.15},catenoidCurvature:.38,features:[{kind:"sunbeam",x:0,y:0,radius:.25},{kind:"pin",x:-.4,y:0,radius:.08},{kind:"pin",x:.4,y:0,radius:.08}],enemyMix:["rival_skimmer","meniscus_leech","thermal_mite"],spawnIntervalSec:1.9,maxEnemies:11,parScore:22200,parChain:6,essenceReward:400},{id:"c4_3",actId:"act_4_catenoid",index:18,chamberInAct:3,name:"Hourglass Resonance",subtitle:"Steep saddle curvature pulls waves into central pinch points.",frameShape:"catenoid",durationSec:82,gravitySlope:{x:0,y:.22},catenoidCurvature:.44,features:[{kind:"rotating_arm",x:0,y:0,radius:.6,speed:.88},{kind:"twin_drop",x:0,y:.3,radius:.16,speed:3.8}],enemyMix:["rival_skimmer","prism_sentinel","thermal_mite"],spawnIntervalSec:1.85,maxEnemies:12,parScore:24e3,parChain:6,essenceReward:430},{id:"c4_4",actId:"act_4_catenoid",index:19,chamberInAct:4,name:"Mirror Gauntlet",subtitle:"Twin rivals, frost/molten asymmetry, and zero breathing room.",frameShape:"hex",durationSec:85,gravitySlope:{x:.18,y:-.22},catenoidCurvature:.42,features:[{kind:"frost_vent",x:-.35,y:.28,radius:.2},{kind:"molten_vent",x:.35,y:-.28,radius:.2},{kind:"sunbeam",x:0,y:0,radius:.22}],enemyMix:["rival_skimmer","prism_sentinel","meniscus_leech"],spawnIntervalSec:1.8,maxEnemies:12,parScore:26500,parChain:7,essenceReward:460},{id:"c4_5",actId:"act_4_catenoid",index:20,chamberInAct:5,name:"Throne of the Sovereign",subtitle:"Out-carve and out-stitch an equal mirror duelist on curved glass.",frameShape:"catenoid",durationSec:180,gravitySlope:{x:0,y:0},catenoidCurvature:.46,features:[{kind:"pin",x:-.42,y:.3,radius:.08},{kind:"pin",x:.42,y:-.3,radius:.08},{kind:"sunbeam",x:0,y:0,radius:.22}],enemyMix:["rival_skimmer","prism_sentinel"],spawnIntervalSec:2.6,maxEnemies:9,parScore:31e3,parChain:7,bossId:"boss_sovereign",essenceReward:680},{id:"c5_1",actId:"act_5_obsidian",index:21,chamberInAct:1,name:"Event Meniscus",subtitle:"Every hazard converges across the obsidian crucible.",frameShape:"crucible",durationSec:85,gravitySlope:{x:0,y:-.26},catenoidCurvature:.36,features:[{kind:"sunbeam",x:-.3,y:.24,radius:.2},{kind:"molten_vent",x:.32,y:-.24,radius:.2},{kind:"twin_drop",x:0,y:0,radius:.16,speed:3.5}],enemyMix:["rival_skimmer","thermal_mite","prism_sentinel","capillary_spider"],spawnIntervalSec:1.75,maxEnemies:12,parScore:28500,parChain:7,essenceReward:500},{id:"c5_2",actId:"act_5_obsidian",index:22,chamberInAct:2,name:"Chromatic Fracture",subtitle:"Split frame with counter-rotating arm and caustic crossfire.",frameShape:"split",durationSec:85,gravitySlope:{x:.24,y:.14},catenoidCurvature:.38,features:[{kind:"rotating_arm",x:0,y:0,radius:.64,speed:-.95},{kind:"sunbeam",x:-.34,y:0,radius:.2},{kind:"sunbeam",x:.34,y:0,radius:.2}],enemyMix:["rival_skimmer","prism_sentinel","meniscus_leech"],spawnIntervalSec:1.7,maxEnemies:13,parScore:31e3,parChain:7,essenceReward:540},{id:"c5_3",actId:"act_5_obsidian",index:23,chamberInAct:3,name:"Sub-20nm Abyss",subtitle:"Film naturally thins rapidly — chain-shreds keep you alive.",frameShape:"crown",durationSec:88,gravitySlope:{x:-.18,y:-.24},catenoidCurvature:.44,features:[{kind:"molten_vent",x:-.36,y:-.28,radius:.2},{kind:"molten_vent",x:.36,y:.28,radius:.2},{kind:"frost_vent",x:0,y:0,radius:.24},{kind:"twin_drop",x:.25,y:-.2,radius:.16,speed:3.4}],enemyMix:["rival_skimmer","thermal_mite","meniscus_leech","prism_sentinel"],spawnIntervalSec:1.65,maxEnemies:13,parScore:34e3,parChain:8,essenceReward:580},{id:"c5_4",actId:"act_5_obsidian",index:24,chamberInAct:4,name:"Cathedral Finale",subtitle:"The last trial before Absolute Zero awakens.",frameShape:"catenoid",durationSec:90,gravitySlope:{x:.22,y:-.22},catenoidCurvature:.5,features:[{kind:"rotating_arm",x:0,y:0,radius:.66,speed:1.05},{kind:"sunbeam",x:0,y:.32,radius:.22},{kind:"molten_vent",x:-.35,y:-.28,radius:.2},{kind:"frost_vent",x:.35,y:-.28,radius:.2}],enemyMix:["rival_skimmer","thermal_mite","prism_sentinel","capillary_spider"],spawnIntervalSec:1.6,maxEnemies:14,parScore:38e3,parChain:8,essenceReward:640},{id:"c5_5",actId:"act_5_obsidian",index:25,chamberInAct:5,name:"Absolute Zero",subtitle:"Face NEWTON BLACK itself before the cathedral pops.",frameShape:"crucible",durationSec:210,gravitySlope:{x:0,y:0},catenoidCurvature:.52,features:[{kind:"pin",x:-.46,y:.36,radius:.08},{kind:"pin",x:.46,y:.36,radius:.08},{kind:"pin",x:-.46,y:-.36,radius:.08},{kind:"pin",x:.46,y:-.36,radius:.08},{kind:"sunbeam",x:0,y:0,radius:.24}],enemyMix:["rival_skimmer","thermal_mite","prism_sentinel"],spawnIntervalSec:2.3,maxEnemies:10,parScore:5e4,parChain:8,bossId:"boss_absolute_zero",essenceReward:1200}],Ge=[{id:"reagent_cryo_glycerin",name:"Cryo-Glycerin",tag:"TEAR CONTROL",summary:"Slows Newton Black tear expansion by 38% so you can herd massive chains.",accentHex:"#63d8ff",rarity:"common",iconSymbol:"❄",modifiers:{tearExpandScale:.62}},{id:"reagent_tesla_filament",name:"Tesla Filament",tag:"STITCH ARC",summary:"Slashing a tear shut arcs high-voltage copper lightning through nearby predators.",accentHex:"#ffd166",rarity:"rare",iconSymbol:"⚡",modifiers:{stitchLightningDamage:85}},{id:"reagent_bipolar_surfactant",name:"Bipolar Surfactant",tag:"DOUBLE WAVE",summary:"Every Surfactant Pearl detonates a second counter-pulsing rainbow shockwave.",accentHex:"#ff69d9",rarity:"rare",iconSymbol:"◎",modifiers:{pearlDoubleWave:!0,pearlRadiusScale:1.15}},{id:"reagent_mercury_crests",name:"Mercury Crests",tag:"HEAVY PLOW",summary:"Your dragged Gold ridges slam predators backward with 2× physical momentum.",accentHex:"#d5e4f5",rarity:"common",iconSymbol:"☿",modifiers:{crestPushPower:1.9}},{id:"reagent_solar_caustic",name:"Solar Caustic Lens",tag:"LIGHT BURN",summary:"Thick Gold/Magenta ridges focus light to scorch enemies crossing them.",accentHex:"#ffaa33",rarity:"rare",iconSymbol:"☀",modifiers:{causticBurnDps:42}},{id:"reagent_prism_split",name:"Prism Split",tag:"RICOCHET",summary:"Pearl shockwaves peel 3 bouncing refracted micro-pearls off magenta crests.",accentHex:"#b388ff",rarity:"sovereign",iconSymbol:"◈",modifiers:{prismRicochetCount:3}},{id:"reagent_magnetic_pins",name:"Magnetic Copper Pins",tag:"ATTRACTION",summary:"Chamber pins magnetically pull predators inward and amplify nearby wave knockback.",accentHex:"#e89b5a",rarity:"common",iconSymbol:"⌘",modifiers:{pinGravityPull:.45}},{id:"reagent_harmonic_echo",name:"Harmonic Echo",tag:"CHAIN MULT",summary:"Chain shreds scale +50% faster and echo score pulses across the membrane.",accentHex:"#ff8fab",rarity:"rare",iconSymbol:"∿",modifiers:{shredScoreMultiplier:1.5}},{id:"reagent_silver_armor",name:"Silver-Film Stabilizer",tag:"DRAIN GUARD",summary:"Film below 150nm resists enemy leeching by 40%.",accentHex:"#e2ecff",rarity:"common",iconSymbol:"⛨",modifiers:{silverDrainResist:.4}},{id:"reagent_void_siphon",name:"Void Siphon",tag:"PEARL ENGINE",summary:"Every predator shredded by a Newton Black rim restores +45% Pearl charge.",accentHex:"#a970ff",rarity:"common",iconSymbol:"◉",modifiers:{shredPearlRefill:.45}},{id:"reagent_copper_resonance",name:"Copper Resonance",tag:"WIDE STITCH",summary:"Copper-filament slashes weld tears from 45% wider sweep angles.",accentHex:"#f3b178",rarity:"common",iconSymbol:"⚔",modifiers:{stitchRadiusBonus:.45}},{id:"reagent_capillary_surge",name:"Capillary Surge",tag:"METASTABLE",summary:"Adds +0.6s to the crackling Metastable Flash window for surgical lures.",accentHex:"#80ffdb",rarity:"common",iconSymbol:"⧗",modifiers:{metaFlashBonusSec:.6}},{id:"reagent_volatile_dew",name:"Volatile Dew",tag:"DEW BLAST",summary:"Sweeping Resonance Dew triggers a mini-burst that stuns nearby leeches.",accentHex:"#ffe66d",rarity:"rare",iconSymbol:"✦",modifiers:{dewExplodeRadius:.32}},{id:"reagent_obsidian_edge",name:"Obsidian Razor Wake",tag:"FAST TRAP",summary:"Carve lethal Newton Black wakes 35% faster behind your dragging thumb.",accentHex:"#c77dff",rarity:"common",iconSymbol:"◩",modifiers:{wakeDrainEfficiency:1.35}},{id:"reagent_amber_viscosity",name:"Amber Viscosity",tag:"EMERALD BOG",summary:"Thick Emerald zones slow chasing predators an additional 35%.",accentHex:"#2ee6a6",rarity:"common",iconSymbol:"⬢",modifiers:{emeraldSlowBoost:.35}},{id:"reagent_needle_stitch",name:"Gilded Suture",tag:"HEAL WELD",summary:"Stitching any tear floods the healed zone with lush thick Emerald film.",accentHex:"#52f2b8",rarity:"common",iconSymbol:"✚",modifiers:{stitchHealAmount:190}},{id:"reagent_refraction_lens",name:"Broad Refraction",tag:"WIDE PEARL",summary:"Surfactant Pearl shockwaves expand 35% wider across the chamber.",accentHex:"#ff99f0",rarity:"common",iconSymbol:"◯",modifiers:{pearlRadiusScale:1.35}},{id:"reagent_pearl_cascade",name:"Pearl Reservoir",tag:"+1 PEARL",summary:"Increases maximum Surfactant Pearl capacity by +1 and speeds passive refill.",accentHex:"#ffa8e8",rarity:"rare",iconSymbol:"❖",modifiers:{pearlMaxChargesBonus:1,shredPearlRefill:.2}},{id:"reagent_meniscus_shield",name:"Meniscus Safeguard",tag:"RIM SAVE",summary:"Once per chamber, violently bounces a fatal copper-rim breach inward instead of popping.",accentHex:"#ffd782",rarity:"sovereign",iconSymbol:"✧",modifiers:{rimGraceShield:!0}},{id:"reagent_quantum_rim",name:"Quantum Beaded Rim",tag:"WIDE SHRED",summary:"Taylor-Culick white-hot rims shred enemies in a 40% wider fatal corona.",accentHex:"#ffffff",rarity:"rare",iconSymbol:"❂",modifiers:{rimShredRadiusBonus:.4}},{id:"reagent_thermal_balance",name:"Thermal Equilibrium",tag:"VENT SHIELD",summary:"Neutralizes molten vent flash-draining while boosting wave power near vents.",accentHex:"#70e4ff",rarity:"common",iconSymbol:"☯",modifiers:{thermalShield:!0}},{id:"reagent_gilded_wake",name:"Gilded Wake",tag:"DEW MAGNET",summary:"Gold crests magnetically surf Resonance Dew straight into your path for +35% score.",accentHex:"#f9c74f",rarity:"common",iconSymbol:"⟡",modifiers:{goldWaveSpeedBonus:.35,shredScoreMultiplier:1.15}},{id:"reagent_catenoid_flux",name:"Catenoid Breaker",tag:"BOSS BANE",summary:"Deals +45% shatter damage to Boss cores on every Newton Black rim hit.",accentHex:"#ff5d8f",rarity:"rare",iconSymbol:"⬡",modifiers:{bossDamageBonus:.45}},{id:"reagent_zero_point",name:"Zero-Point Catalyst",tag:"SOVEREIGN",summary:"Stitching a large Newton Black tear fires a free golden Marangoni shockwave!",accentHex:"#ffe184",rarity:"sovereign",iconSymbol:"★",modifiers:{zeroPointSurge:!0,stitchLightningDamage:45}}],de={theme_copper_atelier:{id:"theme_copper_atelier",name:"Copper Atelier",tagline:"Burnished Venetian copper over candlelit cathedral basalt.",unlockCost:0,bezelColor:"#c97b45",bezelEmissive:"#3d1908",bezelMetalness:.92,bezelRoughness:.24,cathedralFog:"#07050c",keyLightColor:"#ffdfb8",rimLightColor:"#9b6bff",floorTint:"#110d18",spectralShift:0,saturationBoost:1.08},theme_murano_glass:{id:"theme_murano_glass",name:"Venetian Murano Glass",tagline:"Cobalt blown-glass rim with sunlit Adriatic refractions.",unlockCost:600,bezelColor:"#5698d4",bezelEmissive:"#102b4f",bezelMetalness:.72,bezelRoughness:.14,cathedralFog:"#040a14",keyLightColor:"#d9f2ff",rimLightColor:"#ff82c4",floorTint:"#091526",spectralShift:42,saturationBoost:1.16},theme_kyoto_kintsugi:{id:"theme_kyoto_kintsugi",name:"Kyoto Gold Kintsugi",tagline:"Urushi lacquer obsidian mended with molten 24-karat gold seams.",unlockCost:1200,bezelColor:"#e8b954",bezelEmissive:"#4d3105",bezelMetalness:.96,bezelRoughness:.18,cathedralFog:"#090706",keyLightColor:"#fff0c2",rimLightColor:"#ff6d4a",floorTint:"#14100b",spectralShift:-34,saturationBoost:1.12},theme_obsidian_observatory:{id:"theme_obsidian_observatory",name:"Obsidian Observatory",tagline:"Starlit blackened platinum frame suspended over deep cosmic velvet.",unlockCost:2200,bezelColor:"#8e96b8",bezelEmissive:"#221447",bezelMetalness:.95,bezelRoughness:.2,cathedralFog:"#030208",keyLightColor:"#e0d6ff",rimLightColor:"#48e5ff",floorTint:"#090712",spectralShift:85,saturationBoost:1.2}},na={bgm_title:"./audio/bgm_title.mp3",bgm_act1:"./audio/bgm_act1.mp3",bgm_act2:"./audio/bgm_act2.mp3",bgm_act3:"./audio/bgm_act3.mp3",bgm_act4:"./audio/bgm_act4.mp3",bgm_act5:"./audio/bgm_act5.mp3",bgm_boss_standard:"./audio/bgm_boss_standard.mp3",bgm_boss_final:"./audio/bgm_boss_final.mp3",bgm_victory:"./audio/bgm_victory.mp3"},ra={vo_welcome:"./audio/vo_welcome.mp3",vo_act1_intro:"./audio/vo_act1_intro.mp3",vo_act2_intro:"./audio/vo_act2_intro.mp3",vo_act3_intro:"./audio/vo_act3_intro.mp3",vo_act4_intro:"./audio/vo_act4_intro.mp3",vo_act5_intro:"./audio/vo_act5_intro.mp3",vo_boss_broodmother:"./audio/vo_boss_broodmother.mp3",vo_boss_helios:"./audio/vo_boss_helios.mp3",vo_boss_lung:"./audio/vo_boss_lung.mp3",vo_boss_sovereign:"./audio/vo_boss_sovereign.mp3",vo_boss_zero:"./audio/vo_boss_zero.mp3",vo_victory:"./audio/vo_victory.mp3"};function Et(g){return ie.find(e=>e.id===g)??ie[0]}function fs(g){return re.find(e=>e.id===g)??re[0]}function Kt(g){return Ge.find(e=>e.id===g)??Ge[0]}const pt={sfx_drag_glide:"./audio/sfx_drag_glide.mp3",sfx_pearl_pop:"./audio/sfx_pearl_pop.mp3",sfx_meta_crackle:"./audio/sfx_meta_crackle.mp3",sfx_rupture_pop:"./audio/sfx_rupture_pop.mp3",sfx_shred_combo:"./audio/sfx_shred_combo.mp3",sfx_stitch_weld:"./audio/sfx_stitch_weld.mp3",sfx_tesla_arc:"./audio/sfx_tesla_arc.mp3",sfx_boss_hit:"./audio/sfx_boss_hit.mp3",sfx_ui_blade:"./audio/sfx_ui_blade.mp3",sfx_rim_warning:"./audio/sfx_rim_warning.mp3",sfx_rim_shatter:"./audio/sfx_rim_shatter.mp3"},la={sfx_drag_glide:.16,sfx_pearl_pop:.52,sfx_meta_crackle:.24,sfx_rupture_pop:.44,sfx_shred_combo:.62,sfx_stitch_weld:.48,sfx_tesla_arc:.56,sfx_boss_hit:.58,sfx_ui_blade:.22,sfx_rim_warning:.08,sfx_rim_shatter:.65},vs={1:[587.33,659.25,739.99,830.61,880,987.77,1108.73,1174.66],2:[587.33,659.25,698.46,783.99,880,987.77,1046.5,1174.66],3:[739.99,830.61,932.33,987.77,1108.73,1244.51,1396.91,1479.98],4:[440,466.16,554.37,587.33,659.25,698.46,783.99,880],5:[554.37,622.25,659.25,739.99,830.61,880,1046.5,1108.73]},gs={1:96,2:108,3:88,4:114,5:102},ca=[1,1.1225,1.2599,1.4983,1.6818,1.8877,2,2];class Q{ctx=null;masterGain=null;masterLimiter=null;analyser=null;fftBins=new Uint8Array(64);fftBands={bass:0,mid:0,treble:0,energy:0,beatPulse:0};smoothedBass=0;beatPulseDecay=0;activeActScale=1;musicBus=null;musicDuckGain=null;tensionFilter=null;comboShimmerEQ=null;comboIntensityGain=null;stereoMatrix=null;sfxBus=null;voBus=null;subBassBus=null;subBassFilter=null;reverbInput=null;reverbConvolver=null;reverbHighpass=null;reverbWetGain=null;dragGain=null;dragFilter=null;dragSource=null;ambienceBus=null;ambienceNodes=[];ambienceStoppables=[];currentAmbienceAct=0;pendingAmbienceAct=1;noiseBuffer=null;settings={masterVolume:.85,musicVolume:.72,sfxVolume:.9,voVolume:.85,muted:!1};bufferCache=new Map;loadingPromises=new Map;missingUrls=new Set;currentTrackId=null;pendingTrackId=null;activeMusic=null;trackBookmarks=new Map;activeVoSource=null;tension01=0;comboBoost01=0;overdriveBoost=!1;lastSfxTime=new Map;disposed=!1;unlock(){if(!this.disposed){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterLimiter=this.ctx.createDynamicsCompressor(),this.masterLimiter.threshold.value=-8,this.masterLimiter.knee.value=8,this.masterLimiter.ratio.value=6,this.masterLimiter.attack.value=.004,this.masterLimiter.release.value=.14,this.musicBus=this.ctx.createGain(),this.musicDuckGain=this.ctx.createGain(),this.tensionFilter=this.ctx.createBiquadFilter(),this.comboShimmerEQ=this.ctx.createBiquadFilter(),this.comboIntensityGain=this.ctx.createGain(),this.sfxBus=this.ctx.createGain(),this.voBus=this.ctx.createGain(),this.subBassBus=this.ctx.createGain(),this.subBassFilter=this.ctx.createBiquadFilter(),this.dragGain=this.ctx.createGain(),this.dragFilter=this.ctx.createBiquadFilter(),this.tensionFilter.type="lowpass",this.tensionFilter.frequency.value=19e3,this.tensionFilter.Q.value=.7,this.comboShimmerEQ.type="highshelf",this.comboShimmerEQ.frequency.value=3600,this.comboShimmerEQ.gain.value=0,this.comboIntensityGain.gain.value=1,this.subBassFilter.type="lowpass",this.subBassFilter.frequency.value=165,this.subBassFilter.Q.value=.8,this.dragFilter.type="bandpass",this.dragFilter.frequency.value=340,this.dragFilter.Q.value=1.65,this.dragGain.gain.value=0,this.ambienceBus=this.ctx.createGain(),this.ambienceBus.gain.value=.24,this.noiseBuffer=this.buildPinkNoiseBuffer(this.ctx);const t=this.ctx.createChannelSplitter(2),s=this.ctx.createChannelMerger(2),i=this.ctx.createGain(),a=this.ctx.createGain(),o=this.ctx.createGain(),n=this.ctx.createGain();t.connect(i,0),t.connect(a,1),t.connect(o,0),t.connect(n,1),i.connect(s,0,0),a.connect(s,0,0),o.connect(s,0,1),n.connect(s,0,1),this.stereoMatrix={input:t,output:s,ll:i,lr:a,rl:o,rr:n},this.reverbInput=this.ctx.createGain(),this.reverbInput.gain.value=1,this.reverbConvolver=this.ctx.createConvolver(),this.reverbConvolver.buffer=this.buildCathedralImpulse(this.ctx),this.reverbHighpass=this.ctx.createBiquadFilter(),this.reverbHighpass.type="highpass",this.reverbHighpass.frequency.value=185,this.reverbHighpass.Q.value=.65,this.reverbWetGain=this.ctx.createGain(),this.reverbWetGain.gain.value=.34,this.reverbInput.connect(this.reverbConvolver),this.reverbConvolver.connect(this.reverbHighpass),this.reverbHighpass.connect(this.reverbWetGain),this.reverbWetGain.connect(this.masterGain),this.musicBus.connect(this.musicDuckGain),this.ambienceBus.connect(this.musicBus),this.musicDuckGain.connect(this.tensionFilter),this.tensionFilter.connect(this.comboShimmerEQ),this.comboShimmerEQ.connect(this.comboIntensityGain),this.comboIntensityGain.connect(this.stereoMatrix.input),this.stereoMatrix.output.connect(this.masterGain),this.sfxBus.connect(this.masterGain),this.voBus.connect(this.masterGain);const r=this.ctx.createGain();r.gain.value=.13,this.voBus.connect(r),r.connect(this.reverbInput),this.subBassBus.connect(this.subBassFilter),this.subBassFilter.connect(this.masterGain),this.dragFilter.connect(this.dragGain),this.dragGain.connect(this.sfxBus);const l=this.ctx.createGain();l.gain.value=.22,this.dragGain.connect(l),l.connect(this.reverbInput),this.masterGain.connect(this.masterLimiter),this.masterLimiter.connect(this.ctx.destination),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.fftBins.length!==this.analyser.frequencyBinCount&&(this.fftBins=new Uint8Array(this.analyser.frequencyBinCount)),this.masterLimiter.connect(this.analyser),this.syncVolumes(),this.applyTensionFilter(),this.preloadCoreFoley()}catch{this.ctx=null;return}}if(this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.pendingTrackId&&this.pendingTrackId!==this.currentTrackId){const e=this.pendingTrackId;this.pendingTrackId=null,this.playMusic(e)}this.pendingAmbienceAct>0&&this.currentAmbienceAct!==this.pendingAmbienceAct&&this.setActAmbience(this.pendingAmbienceAct)}}buildPinkNoiseBuffer(e){const t=Math.floor(e.sampleRate*3),s=e.createBuffer(1,t,e.sampleRate),i=s.getChannelData(0);let a=0,o=0,n=0,r=324508639;for(let l=0;l<t;l++){r=Math.imul(r,1664525)+1013904223>>>0;const c=r/4294967296*2-1;a=.99765*a+c*.099046,o=.963*o+c*.2965164,n=.57*n+c*1.0526913,i[l]=(a+o+n+c*.1848)*.11}return s}setActScale(e){this.activeActScale=Math.max(1,Math.min(5,Math.round(e)))}getActScale(){return vs[this.activeActScale]??vs[1]}getProgressionRootOffset(){const e=gs[this.activeActScale]??100,t=this.ctx?this.ctx.currentTime:performance.now()*.001,s=Math.floor(t*(e/60)/16)%4;return[0,3,4,5][s]??0}getChordVoicedHz(e){const t=this.getActScale(),i=this.getProgressionRootOffset()+e,a=(i%7+7)%7,o=Math.floor(i/7);let n=t[a]*Math.pow(2,o);for(;n>1760;)n*=.5;for(;n<420;)n*=2;return n}getAudioBands(){const e=gs[this.activeActScale]??100,s=(this.ctx?this.ctx.currentTime:performance.now()*.001)*(e/60)%1,i=Math.pow(Math.max(0,1-s*2.15),2),a=!this.settings.muted&&(this.activeMusic!==null||this.ambienceStoppables.length>0||this.pendingTrackId!==null);if(!this.ctx||!this.analyser||this.settings.muted||this.ctx.state!=="running"){const b=a?.06+i*.22:0;return this.fftBands.bass=Math.max(this.fftBands.bass*.85,b*.85),this.fftBands.mid=Math.max(this.fftBands.mid*.85,b*.55),this.fftBands.treble=Math.max(this.fftBands.treble*.85,b*.35),this.fftBands.energy=Math.max(this.fftBands.energy*.85,b*.7),this.fftBands.beatPulse=Math.max(this.fftBands.beatPulse*.84,b),this.fftBands.bass<5e-4&&(this.fftBands.bass=0),this.fftBands.mid<5e-4&&(this.fftBands.mid=0),this.fftBands.treble<5e-4&&(this.fftBands.treble=0),this.fftBands.energy<5e-4&&(this.fftBands.energy=0),this.fftBands.beatPulse<5e-4&&(this.fftBands.beatPulse=0),this.fftBands}this.analyser.getByteFrequencyData(this.fftBins);const o=this.fftBins.length;if(o<16)return this.fftBands;const n=(this.fftBins[0]*.5+this.fftBins[1]*.35+this.fftBins[2]*.15)/255;let r=0;for(let b=3;b<=11;b++)r+=this.fftBins[b];const l=r/2295,c=Math.min(o-1,32);let h=0;for(let b=12;b<=c;b++)h+=this.fftBins[b];const u=h/(Math.max(1,c-11)*255),d=Math.min(1,n*1.25),f=Math.min(1,l*1.45),v=Math.min(1,u*1.85),m=Math.min(1,d*.46+f*.34+v*.2),p=Math.max(0,d-this.smoothedBass*1.04);this.smoothedBass=this.smoothedBass*.88+d*.12;const y=a?.08+i*(.26+m*.32):0;return this.beatPulseDecay=Math.min(1,Math.max(this.beatPulseDecay*.86,p*3.8,y)),this.beatPulseDecay<5e-4&&(this.beatPulseDecay=0),this.fftBands.bass=Math.max(d,y*.5),this.fftBands.mid=f,this.fftBands.treble=v,this.fftBands.energy=Math.max(m,y*.45),this.fftBands.beatPulse=this.beatPulseDecay,this.fftBands}setActAmbience(e){const t=Math.max(0,Math.min(5,Math.round(e)));if(t>=1&&(this.activeActScale=t),this.pendingAmbienceAct=t,this.disposed||!this.ctx||!this.ambienceBus||this.currentAmbienceAct===t&&this.ambienceStoppables.length>0||(this.stopActAmbience(),this.currentAmbienceAct=t,t===0))return;const s=this.ctx.currentTime,i=this.ctx.createGain();if(i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(.18,s+.65),i.connect(this.ambienceBus),this.reverbInput){const n=this.ctx.createGain();n.gain.value=.62,i.connect(n),n.connect(this.reverbInput),this.ambienceNodes.push(n)}this.ambienceNodes.push(i);const a=(n,r,l,c=.22,h=.025)=>{if(!this.ctx)return;const u=this.ctx.createOscillator();u.type=r,u.frequency.value=n;const d=this.ctx.createGain();if(d.gain.value=l,c>0){const f=this.ctx.createOscillator();f.type="sine",f.frequency.value=c;const v=this.ctx.createGain();v.gain.value=h,f.connect(v),v.connect(d.gain),f.start(s),this.ambienceStoppables.push(f),this.ambienceNodes.push(f,v)}u.connect(d),d.connect(i),u.start(s),this.ambienceStoppables.push(u),this.ambienceNodes.push(u,d)},o=(n,r,l,c=0,h=0)=>{if(!this.ctx||!this.noiseBuffer)return;const u=this.ctx.createBufferSource();u.buffer=this.noiseBuffer,u.loop=!0;const d=this.ctx.createBiquadFilter();if(d.type="bandpass",d.frequency.value=n,d.Q.value=r,c>0&&h>0){const v=this.ctx.createOscillator();v.frequency.value=c;const m=this.ctx.createGain();m.gain.value=h,v.connect(m),m.connect(d.frequency),v.start(s),this.ambienceStoppables.push(v),this.ambienceNodes.push(v,m)}const f=this.ctx.createGain();f.gain.value=l,u.connect(d),d.connect(f),f.connect(i),u.start(s),this.ambienceStoppables.push(u),this.ambienceNodes.push(u,d,f)};t===1?(a(587.33,"sine",.055,.19,.025),a(880,"sine",.038,.27,.02),a(1479.98,"sine",.018,.34,.014)):t===2?(o(2100,.9,.16,.18,420),a(220,"sine",.065,.14,.02),a(329.63,"sine",.04,.21,.015)):t===3?(a(493.88,"sine",.055,.16,.03),a(739.99,"triangle",.032,.23,.02),a(1108.73,"sine",.024,.31,.016)):t===4?(o(540,2.4,.22,.15,220),a(146.83,"triangle",.06,.12,.02),a(220,"sine",.045,.19,.018)):(a(73.42,"sine",.11,.11,.025),a(110,"triangle",.05,.16,.018),a(293.66,"sine",.032,.24,.015))}stopActAmbience(){const e=this.ctx?.currentTime??0;for(const t of this.ambienceStoppables)try{t.stop(e+.02)}catch{}this.ambienceStoppables=[];for(const t of this.ambienceNodes)try{t.disconnect()}catch{}this.ambienceNodes=[],this.currentAmbienceAct=0}buildCathedralImpulse(e){const t=e.sampleRate,i=Math.max(1,Math.floor(t*2.35)),a=e.createBuffer(2,i,t);let o=1369948382;const n=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296*2-1),r=[[13,.58,0],[24,-.46,2.2],[37,.41,-1.8],[53,-.35,3.1],[71,.29,-2.5],[92,-.24,1.9],[118,.19,-3]];for(let l=0;l<2;l++){const c=a.getChannelData(l);for(const[v,m,p]of r){const y=Math.max(2,v+(l===0?0:p)),b=Math.floor(y/1e3*t);b<i&&(c[b]+=m*(l===0?1:-.94),b+1<i&&(c[b+1]+=m*.32))}let h=0;const u=Math.floor(.022*t),d=Math.floor(.03*t);for(let v=u;v<i;v++){const m=(v-u)/(i-u),p=Math.pow(1-m,1.85)*Math.exp(-m*2.45),y=v-u<d?(v-u)/d:1,b=n(),x=.28+m*.58;h=h*x+b*(1-x),c[v]+=h*p*y*.42}let f=0;for(let v=0;v<i;v++){const m=Math.abs(c[v]);m>f&&(f=m)}if(f>.001){const v=.55/f;for(let m=0;m<i;m++)c[m]*=v}}return a}async preloadCoreFoley(){const e=["sfx_drag_glide","sfx_pearl_pop","sfx_meta_crackle","sfx_rupture_pop","sfx_shred_combo","sfx_stitch_weld","sfx_tesla_arc","sfx_boss_hit","sfx_ui_blade"];for(const t of e){if(this.disposed)return;this.loadBuffer(pt[t])}}applySettings(e){this.settings={...e},this.syncVolumes()}syncVolumes(){if(!this.ctx||!this.masterGain||!this.musicBus||!this.sfxBus||!this.voBus)return;const e=this.ctx.currentTime,t=this.settings.muted?0:Math.max(0,Math.min(1,this.settings.masterVolume)),s=Math.max(0,Math.min(1,this.settings.sfxVolume));this.masterGain.gain.setTargetAtTime(t,e,.04),this.musicBus.gain.setTargetAtTime(Math.max(0,Math.min(1,this.settings.musicVolume)),e,.05),this.sfxBus.gain.setTargetAtTime(s,e,.04),this.voBus.gain.setTargetAtTime(Math.max(0,Math.min(1,this.settings.voVolume)),e,.04),this.subBassBus&&this.subBassBus.gain.setTargetAtTime(s*.85,e,.04)}async loadBuffer(e){if(this.disposed||!this.ctx||this.missingUrls.has(e))return null;const t=this.bufferCache.get(e);if(t)return t;const s=this.loadingPromises.get(e);if(s)return s;const i=(async()=>{try{const a=await fetch(e);if(!a.ok)return this.missingUrls.add(e),null;const o=await a.arrayBuffer();if(!this.ctx||this.disposed)return null;const n=await this.ctx.decodeAudioData(o.slice(0));return this.bufferCache.set(e,n),n}catch{return this.missingUrls.add(e),null}finally{this.loadingPromises.delete(e)}})();return this.loadingPromises.set(e,i),i}playMusic(e){if(this.disposed||(this.pendingTrackId=e,!this.ctx||!this.musicBus)||this.currentTrackId===e&&this.activeMusic)return;const t=na[e];t&&(this.currentTrackId=e,this.loadBuffer(t).then(s=>{if(!s||!this.ctx||!this.musicBus||this.disposed||this.currentTrackId!==e)return;const i=this.ctx.currentTime,a=.85;if(this.activeMusic){const c=this.activeMusic,h=(i-c.startedAt+c.offsetSec)%Math.max(.1,c.durationSec);this.trackBookmarks.set(c.trackId,h);try{c.gain.gain.cancelScheduledValues(i),c.gain.gain.setValueAtTime(c.gain.gain.value,i),c.gain.gain.linearRampToValueAtTime(1e-4,i+a),c.source.stop(i+a+.05)}catch{}}const o=this.ctx.createBufferSource();o.buffer=s,o.loop=e!=="bgm_victory";const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,i),n.gain.linearRampToValueAtTime(1,i+a),o.connect(n),n.connect(this.musicBus);const l=(e==="bgm_victory"?0:this.trackBookmarks.get(e)??0)%Math.max(.1,s.duration);try{o.start(i,l)}catch{o.start(i,0)}this.activeMusic={trackId:e,source:o,gain:n,startedAt:i,offsetSec:l,durationSec:s.duration}}))}setTension(e){const t=Math.max(0,Math.min(1,e));Math.abs(t-this.tension01)<.01||(this.tension01=t,this.applyTensionFilter())}setComboIntensity(e,t){const s=t?1:Math.min(.85,Math.max(0,(e-1)*.22));Math.abs(s-this.comboBoost01)<.02&&t===this.overdriveBoost||(this.comboBoost01=s,this.overdriveBoost=t,this.applyTensionFilter())}applyTensionFilter(){if(!this.ctx||!this.tensionFilter)return;const e=this.ctx.currentTime,t=this.tension01,s=this.comboBoost01,i=19e3-Math.pow(t,.85)*16800,a=this.overdriveBoost?Math.max(14500,i+6500):Math.max(1800,i+s*2800),o=.7+t*3.1;if(this.tensionFilter.frequency.setTargetAtTime(Math.min(2e4,a),e,.08),this.tensionFilter.Q.setTargetAtTime(o,e,.08),this.comboShimmerEQ){const n=this.overdriveBoost?5.2:s*3.8;this.comboShimmerEQ.gain.setTargetAtTime(n,e,.12)}if(this.comboIntensityGain){const n=this.overdriveBoost?1.16:1+s*.09;this.comboIntensityGain.gain.setTargetAtTime(n,e,.12)}if(this.stereoMatrix){let n=t<.55?1.06+t/.55*.28:1.34-(t-.55)/.45*.84;this.overdriveBoost?n=Math.max(n,1.36):n+=s*.14;const r=.5*(1+n),l=.5*(1-n);this.stereoMatrix.ll.gain.setTargetAtTime(r,e,.09),this.stereoMatrix.rr.gain.setTargetAtTime(r,e,.09),this.stereoMatrix.lr.gain.setTargetAtTime(l,e,.09),this.stereoMatrix.rl.gain.setTargetAtTime(l,e,.09)}if(this.reverbWetGain){const n=this.overdriveBoost?.46:Math.max(.18,.36-t*.14+s*.06);this.reverbWetGain.gain.setTargetAtTime(n,e,.1)}if(this.ambienceBus){const n=this.overdriveBoost?.42:.24+s*.08;this.ambienceBus.gain.setTargetAtTime(n,e,.14)}}connectWithOptionalPan(e,t){if(!this.ctx||Math.abs(t)<.02||typeof this.ctx.createStereoPanner!="function")return e;const s=this.ctx.createStereoPanner();return s.pan.value=Math.max(-.85,Math.min(.85,t)),e.connect(s),s}ensureContextActive(){return this.disposed||this.settings.muted||!this.ctx||this.ctx.state==="closed"?!1:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0)}playSfx(e,t=1,s=1,i=0){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const a=performance.now(),o=e==="sfx_rim_warning"?620:e==="sfx_meta_crackle"?190:28,n=this.lastSfxTime.get(e)??0;if(a-n<o)return;this.lastSfxTime.set(e,a),e==="sfx_rupture_pop"?this.playSubThump(.76*s,118):e==="sfx_boss_hit"?this.playSubThump(.95*s,96):e==="sfx_rim_shatter"?this.playSubThump(1,82):e==="sfx_pearl_pop"&&t<1.25?this.playSubThump(.46*s,134):e==="sfx_stitch_weld"?this.playSubThump(.36*s,142):e==="sfx_meta_crackle"&&this.triggerGlassHarpNote(1174.66*t,this.ctx.currentTime,.08*s,.22,i);const r=pt[e];r&&this.loadBuffer(r).then(l=>{if(!l||!this.ctx||!this.sfxBus||this.disposed||this.settings.muted)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const c=this.ctx.createBufferSource();c.buffer=l;const h=e==="sfx_shred_combo"?.992+Math.random()*.016:.965+Math.random()*.07;c.playbackRate.value=Math.max(.55,Math.min(2.1,t*h));const u=this.ctx.createGain();u.gain.value=Math.max(.05,Math.min(1.4,s)),c.connect(u);const d=this.connectWithOptionalPan(u,i);d.connect(this.sfxBus);const f=la[e]??.25;if(this.reverbInput&&f>.01){const v=this.ctx.createGain();v.gain.value=f,d.connect(v),v.connect(this.reverbInput)}c.start()})}playComboShred(e,t=0){const s=this.getActScale(),i=Math.max(0,Math.min(s.length-1,e-1)),a=ca[i];if(this.playSfx("sfx_shred_combo",a,Math.min(1.12,.92+i*.03),t),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const o=s[i],n=this.ctx.currentTime;if(this.triggerGlassHarpNote(o,n,.22,.68,t),e>=2){const r=s[Math.min(s.length-1,i+2)];this.triggerGlassHarpNote(r,n+.042,.16,.72,t*.7+.18),this.playSubThump(.55,110)}if(e>=3&&(this.triggerGlassHarpNote(o*2,n+.082,.13,.85,t*.5-.22),this.playSubThump(.75,98)),e>=4){const r=s[Math.min(s.length-1,i+3)]*1.5;this.triggerGlassHarpNote(r,n+.125,.12,1.05,0),this.playSubThump(.95,86)}e>=5&&(this.triggerWarmBrassVoice(s[0]*.375,n,.12,.95,t*.3),this.triggerGlassHarpNote(s[7]*1.5,n+.16,.11,1.25,-t*.4))}playStitchHarmonic(e,t=0){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime;this.triggerGlassHarpNote(this.getChordVoicedHz(e?4:2),s,e?.17:.11,.55,t),e&&(this.triggerGlassHarpNote(this.getChordVoicedHz(7),s+.048,.14,.78,t*.6),this.playSubThump(.62,108))}playOnboardingChime(e){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const t=this.getActScale(),s=this.ctx.currentTime,i=Math.max(0,Math.min(4,e));this.triggerGlassHarpNote(t[i],s,.16,.65,-.15),this.triggerGlassHarpNote(t[i+2],s+.065,.15,.8,.15),e>=3&&(this.triggerGlassHarpNote(t[5],s+.13,.16,1.05,0),this.triggerGlassHarpNote(t[7],s+.195,.13,1.25,0))}playZoneCascadeNote(e,t=0){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.getActScale(),i=this.ctx.currentTime,a=Math.max(0,Math.min(s.length-1,e)),o=s[a];this.triggerGlassHarpNote(o,i,.24,.95,t),this.triggerGlassHarpNote(o*1.5,i+.032,.16,1.05,t*.5),e>=3&&(this.triggerWarmBrassVoice(o*.25,i,.14,1.1,t*.3),this.triggerGlassHarpNote(o*2,i+.06,.15,1.2,-t*.4)),this.playSubThump(Math.min(1,.65+e*.08),Math.max(76,118-e*6))}playBubbleInflate(e=.22,t=0){if(this.playSfx("sfx_pearl_pop",1.28,.65,t),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime,i=Math.max(.88,Math.min(1.12,1.08-e*.45));this.triggerGlassHarpNote(this.getChordVoicedHz(0)*i,s,.14,.72,t),this.triggerGlassHarpNote(this.getChordVoicedHz(2)*i,s+.048,.13,.8,t*.7+.1),this.triggerGlassHarpNote(this.getChordVoicedHz(4)*i,s+.095,.12,.9,t*.5-.1)}playBubblePopChord(e=1,t=0){const s=Math.min(1.75,1.15+Math.max(0,e-1)*.12);if(this.playSfx("sfx_shred_combo",s,.98,t),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const i=this.ctx.currentTime,a=[0,2,4,7];for(let o=0;o<a.length;o++)this.triggerGlassHarpNote(this.getChordVoicedHz(a[o]),i+o*.03,.18,.95+o*.08,t*.5+(o-1.5)*.15);e>=2&&(this.triggerWarmBrassVoice(this.getChordVoicedHz(0)*.25,i,.15,1.05,t*.4),this.triggerGlassHarpNote(this.getChordVoicedHz(4)*1.5,i+.12,.14,1.2,0)),this.playSubThump(Math.min(1,.72+e*.08),96)}playAirSutureChord(e=0){if(this.playSfx("sfx_stitch_weld",1.38,.96,e),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const t=this.ctx.currentTime;this.triggerGlassHarpNote(this.getChordVoicedHz(4),t,.18,.85,e-.18),this.triggerGlassHarpNote(this.getChordVoicedHz(6),t+.025,.16,.9,e+.18),this.triggerGlassHarpNote(this.getChordVoicedHz(7)*1.25,t+.055,.14,1.05,0),this.playSubThump(.76,112)}playLassoShimmer(e,t=0){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=Math.max(0,Math.min(7,Math.floor(e*8))),i=this.ctx.currentTime;this.triggerGlassHarpNote(this.getChordVoicedHz(s),i,.075+e*.045,.48,t)}playBubbleChainChord(e,t=1,s=0){const i=Math.max(1,Math.min(6,e));if(this.playSfx("sfx_shred_combo",Math.min(2,1.18+i*.14),.98,s),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const a=this.ctx.currentTime;this.triggerGlassHarpNote(this.getChordVoicedHz(i),a,.2,.92,s),this.triggerGlassHarpNote(this.getChordVoicedHz(i+2),a+.032,.17,1,s*.5+.14),this.triggerGlassHarpNote(this.getChordVoicedHz(i+4),a+.064,.15,1.18,-s*.4),(i>=2||t>=3)&&this.triggerWarmBrassVoice(this.getChordVoicedHz(0)*.25,a,.14,1.05,s*.3),this.playSubThump(Math.min(1,.72+i*.07),Math.max(78,114-i*6))}playRelicUnlockFanfare(){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const e=this.getActScale(),t=this.ctx.currentTime;this.triggerWarmBrassVoice(e[0]*.25,t,.15,1.65,-.22),this.triggerWarmBrassVoice(e[4]*.25,t+.04,.14,1.7,.22),this.triggerWarmBrassVoice(e[0]*.5,t+.08,.12,1.75,0);const s=[e[0],e[2],e[4],e[6],e[7]];for(let i=0;i<s.length;i++)this.triggerGlassHarpNote(s[i],t+.06+i*.065,.17,1.35,(i-2)*.16);this.playSubThump(.92,86)}playShutterChime(){if(this.playSfx("sfx_ui_blade",1.48,.78,0),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const e=this.getActScale(),t=this.ctx.currentTime;this.triggerGlassHarpNote(e[4],t+.015,.12,.65,-.15),this.triggerGlassHarpNote(e[7],t+.055,.13,.85,.15)}playStarEarnedChime(e){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const t=this.getActScale(),s=this.ctx.currentTime;this.triggerGlassHarpNote(t[2],s,.13,.85,-.2),this.triggerGlassHarpNote(t[4],s+.055,.14,.95,.2),e>=2&&this.triggerGlassHarpNote(t[6],s+.11,.14,1.05,0),e>=3&&(this.triggerGlassHarpNote(t[7]*1.5,s+.165,.15,1.3,0),this.triggerWarmBrassVoice(t[0]*.5,s+.04,.08,.95,0))}playBroodCrushChord(e=0){if(this.playSfx("sfx_shred_combo",1.24,.92,e),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const t=this.getActScale(),s=this.ctx.currentTime;this.triggerGlassHarpNote(t[3],s,.16,.72,e),this.triggerGlassHarpNote(t[5],s+.036,.15,.85,e*.5+.15),this.playSubThump(.72,114)}playThermalQuenchChord(e=0){if(this.playSfx("sfx_stitch_weld",1.42,.98,e),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const t=this.getActScale(),s=this.ctx.currentTime;this.triggerGlassHarpNote(t[4],s,.17,.85,e-.15),this.triggerGlassHarpNote(t[7],s+.032,.16,.95,e+.15),this.triggerGlassHarpNote(t[7]*1.5,s+.072,.14,1.15,0),this.playSubThump(.84,98)}playCryoShatter(e=0,t=1){const s=1+Math.min(.28,Math.max(0,t-1)*.055);if(this.playSfx("sfx_shred_combo",Math.min(2,1.56*s),.96,e),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const i=this.ctx.currentTime,a=[1318.51,1760,2093,2637.02];for(let o=0;o<a.length;o++)this.triggerGlassHarpNote(a[o]*s,i+o*.02,.13,.55+o*.08,e+(o-1.5)*.16);this.playSubThump(.72,134)}playTitleArpeggio(e,t){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime,i=Math.max(0,Math.min(.999,(e+t*.65+1.4)/2.8)),a=Math.floor(i*5),o=Math.max(-.75,Math.min(.75,e));this.triggerGlassHarpNote(this.getChordVoicedHz(a),s,.14,1.05,o),this.triggerGlassHarpNote(this.getChordVoicedHz(a+2),s+.055,.12,1.1,o*.6+.14),this.triggerGlassHarpNote(this.getChordVoicedHz(a+4),s+.115,.11,1.25,o*.4-.14)}playSutureChord(e=0,t=1){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime,i=1+Math.min(.24,Math.max(0,t-1)*.045);this.triggerWarmBrassVoice(220*i,s,.13,.92,e*.5),this.triggerWarmBrassVoice(329.63*i,s+.018,.11,.95,e*.5),this.triggerGlassHarpNote(880*i,s,.18,.85,e-.14),this.triggerGlassHarpNote(1108.73*i,s+.032,.15,.92,e+.14),this.triggerGlassHarpNote(1760*i,s+.064,.11,1.05,0),this.playSubThump(.74,114)}playBrinkChord(e=0){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const t=this.ctx.currentTime;this.triggerWarmBrassVoice(146.83,t,.16,1.1,e*.4),this.triggerWarmBrassVoice(220,t+.015,.14,1.12,e*.4),this.triggerWarmBrassVoice(293.66,t+.032,.12,1.15,0);const s=[587.33,880,1174.66,1479.98,1760];for(let i=0;i<s.length;i++)this.triggerGlassHarpNote(s[i],t+i*.032,.17,1.05,e*.5+(i-2)*.14);this.playSubThump(1,82)}playClutchChord(e=0,t=1){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime,i=1+Math.min(.22,Math.max(0,t-1)*.045);this.triggerWarmBrassVoice(146.83*i,s,.14,.85,e*.4),this.triggerWarmBrassVoice(220*i,s+.015,.12,.88,e*.4),this.triggerGlassHarpNote(587.33*i,s,.18,.75,e-.15),this.triggerGlassHarpNote(880*i,s+.038,.17,.82,e),this.triggerGlassHarpNote(1174.66*i,s+.078,.16,.92,e+.15),this.triggerGlassHarpNote(1318.51*i,s+.12,.13,1.05,0),this.playSubThump(.92,92)}playOverdriveSwell(){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const e=this.ctx.currentTime;this.triggerWarmBrassVoice(146.83,e,.16,1.45,-.25),this.triggerWarmBrassVoice(220,e+.03,.15,1.5,.25),this.triggerWarmBrassVoice(369.99,e+.06,.11,1.55,0);const t=[587.33,739.99,880,1174.66,1479.98];for(let s=0;s<t.length;s++)this.triggerGlassHarpNote(t[s],e+s*.045,.15,1.15,(s-2)*.18);this.playSubThump(1,84)}playTitleChime(e,t,s=.75){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const i=this.ctx.currentTime,a=Math.max(0,Math.min(.999,(e+t*.65+1.4)/2.8)),o=Math.floor(a*8),n=this.getChordVoicedHz(o),r=Math.max(.05,Math.min(.18,.12*s));this.triggerGlassHarpNote(n,i,r,.92,Math.max(-.75,Math.min(.75,e))),s>.7&&this.triggerGlassHarpNote(this.getChordVoicedHz(o+4),i+.055,r*.45,.7,e*.5)}triggerWarmBrassVoice(e,t,s,i,a){if(!this.ctx||!this.sfxBus)return;const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(e,t);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(e*1.8,t),n.frequency.exponentialRampToValueAtTime(e*4.2,t+.14),n.frequency.exponentialRampToValueAtTime(e*1.4,t+i),n.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(s,t+.075),r.gain.exponentialRampToValueAtTime(1e-4,t+i),o.connect(n),n.connect(r);const l=this.connectWithOptionalPan(r,a);if(l.connect(this.sfxBus),this.reverbInput){const c=this.ctx.createGain();c.gain.value=.72,l.connect(c),c.connect(this.reverbInput)}o.start(t),o.stop(t+i+.04)}playSubThump(e=.8,t=112){if(!this.ensureContextActive()||!this.ctx||!this.subBassBus)return;const s=this.ctx.currentTime,i=Math.max(.05,Math.min(1,e))*.52,a=.18+e*.1,o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(t,s),o.frequency.exponentialRampToValueAtTime(36,s+.11);const n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(t*1.98,s),n.frequency.exponentialRampToValueAtTime(72,s+.09);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,s),r.gain.linearRampToValueAtTime(i,s+.006),r.gain.exponentialRampToValueAtTime(1e-4,s+a);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(i*.24,s+.005),l.gain.exponentialRampToValueAtTime(1e-4,s+a*.65),o.connect(r),r.connect(this.subBassBus),n.connect(l),l.connect(this.subBassBus),o.start(s),n.start(s),o.stop(s+a+.02),n.stop(s+a+.02)}triggerGlassHarpNote(e,t,s,i,a){if(!this.ctx||!this.sfxBus)return;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(s,t+.004),o.gain.exponentialRampToValueAtTime(1e-4,t+i);const n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(e,t),n.connect(o);const r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(e*2.756,t);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s*.28,t+.003),l.gain.exponentialRampToValueAtTime(1e-4,t+i*.36),r.connect(l);const c=this.connectWithOptionalPan(o,a);if(c.connect(this.sfxBus),l.connect(this.sfxBus),this.reverbInput){const h=this.ctx.createGain();h.gain.value=.85,c.connect(h),l.connect(h),h.connect(this.reverbInput)}n.start(t),r.start(t),n.stop(t+i+.03),r.stop(t+i*.4+.03)}playVo(e){if(this.disposed||this.settings.muted||!this.ctx||!this.voBus)return;const t=ra[e];t&&this.loadBuffer(t).then(s=>{if(!s||!this.ctx||!this.voBus||this.disposed||this.settings.muted)return;const i=this.ctx.currentTime;if(this.activeVoSource){try{this.activeVoSource.stop(i)}catch{}this.activeVoSource=null}const a=this.ctx.createBufferSource();a.buffer=s,a.connect(this.voBus),this.musicDuckGain&&(this.musicDuckGain.gain.cancelScheduledValues(i),this.musicDuckGain.gain.setTargetAtTime(.62,i,.08)),a.onended=()=>{this.activeVoSource===a&&(this.activeVoSource=null,this.ctx&&this.musicDuckGain&&this.musicDuckGain.gain.setTargetAtTime(1,this.ctx.currentTime,.25))},this.activeVoSource=a,a.start(i)})}setDragHum(e,t,s){if(this.disposed||!this.ctx||!this.dragGain||!this.dragFilter)return;const i=this.ctx.currentTime;if(!e||this.settings.muted||this.ctx.state==="closed"){this.dragGain.gain.setTargetAtTime(0,i,.055);return}if(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.dragSource){const l=this.bufferCache.get(pt.sfx_drag_glide);if(l){const c=this.ctx.createBufferSource();c.buffer=l,c.loop=!0,c.connect(this.dragFilter),c.start(i),this.dragSource=c}else{this.loadBuffer(pt.sfx_drag_glide).then(c=>{if(!c||!this.ctx||!this.dragFilter||this.dragSource||this.disposed)return;const h=this.ctx.createBufferSource();h.buffer=c,h.loop=!0,h.connect(this.dragFilter),h.start(this.ctx.currentTime),this.dragSource=h});return}}const a=1-Math.max(0,Math.min(1,s/620)),o=230+a*1120,n=.8+a*.62+t*.24,r=Math.min(.36,.05+t*.28+a*.06);this.dragFilter.frequency.setTargetAtTime(o,i,.04),this.dragSource.playbackRate.setTargetAtTime(n,i,.04),this.dragGain.gain.setTargetAtTime(r,i,.04)}dispose(){this.disposed=!0,this.stopActAmbience();try{this.activeMusic?.source.stop()}catch{}try{this.activeVoSource?.stop()}catch{}try{this.dragSource?.stop()}catch{}this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}}function rt(g,e,t){return Math.max(e,Math.min(t,g))}function ha(g,e,t,s){const i=e.x-g.x,a=e.y-g.y,o=s.x-t.x,n=s.y-t.y,r=i*n-a*o;if(Math.abs(r)<1e-6)return null;const l=t.x-g.x,c=t.y-g.y,h=(l*n-c*o)/r,u=(l*a-c*i)/r;return h>=0&&h<=1&&u>=0&&u<=1?{x:g.x+h*i,y:g.y+h*a}:null}function ys(g,e,t){if(t.length<3)return!1;let s=!1;for(let i=0,a=t.length-1;i<t.length;a=i++){const o=t[i].x,n=t[i].y,r=t[a].x,l=t[a].y;n>e!=l>e&&g<(r-o)*(e-n)/(l-n+1e-9)+o&&(s=!s)}return s}function bs(g){if(g.length<3)return{area:0,cx:0,cy:0,radius:0};let e=0,t=0,s=0;for(let c=0;c<g.length;c++){const h=g[c],u=g[(c+1)%g.length],d=h.x*u.y-u.x*h.y;e+=d,t+=(h.x+u.x)*d,s+=(h.y+u.y)*d}const i=Math.abs(e)*.5;let a=0,o=0;if(Math.abs(e)>1e-6)a=t/(3*e),o=s/(3*e);else{for(const c of g)a+=c.x,o+=c.y;a/=g.length,o/=g.length}let n=0;for(const c of g)n+=Math.hypot(c.x-a,c.y-o);n/=g.length;const r=Math.sqrt(i/Math.PI),l=Math.max(n*.92,r);return{area:i,cx:a,cy:o,radius:rt(l,.14,.38)}}function ua(g,e=.28,t=.045){const s=g.length;if(s<6)return null;const i=g[s-2],a=g[s-1];for(let n=s-5;n>=0;n--){const r=ha(g[n],g[n+1],i,a);if(r){const l=[r];for(let h=n+1;h<=s-2;h++)l.push(g[h]);const c=bs(l);if(c.area>=t){const h=Math.hypot(c.cx,c.cy),u=h>.72?.72/h:1;return{closed:!0,polygon:l,cx:c.cx*u,cy:c.cy*u,radius:c.radius,area:c.area}}}}let o=0;for(let n=s-1;n>=1;n--)if(o+=Math.hypot(g[n].x-g[n-1].x,g[n].y-g[n-1].y),s-1-n>=5&&o>=.52&&Math.hypot(a.x-g[n].x,a.y-g[n].y)<=e){const c=g.slice(n),h=bs(c);if(h.area>=t){const u=Math.hypot(h.cx,h.cy),d=u>.72?.72/u:1;return{closed:!0,polygon:c,cx:h.cx*d,cy:h.cy*d,radius:h.radius,area:h.area}}}return null}function Yt(g){if(g.length<5)return!1;let e=0,t=null,s=0;for(let i=1;i<g.length;i++){const a=g[i].x-g[i-1].x,o=g[i].y-g[i-1].y,n=Math.hypot(a,o);if(n<.015)continue;s+=n;const r=Math.atan2(o,a);if(t!==null){let l=r-t;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;e+=l}t=r}return s>=.34&&Math.abs(e)>=2.15}function da(g,e,t=.72){const s=[];for(const i of e){if(!i||i.popping||i.id===g.id)continue;const a=Math.hypot(i.x-g.x,i.y-g.y),o=t+g.radius*.45+i.radius*.45;a<=o&&s.push({bubble:i,dist:a})}return s.sort((i,a)=>i.dist-a.dist),s.map(i=>i.bubble)}function ma(g){if(!Yt(g))return null;let e=0,t=0;for(const o of g)e+=o.x,t+=o.y;e/=g.length,t/=g.length;let s=0;for(const o of g)s+=Math.hypot(o.x-e,o.y-t);s/=g.length;const i=Math.hypot(g[g.length-1].x-g[0].x,g[g.length-1].y-g[0].y),a=rt(1-i/.85,.25,1);return{x:rt(e,-.78,.78),y:rt(t,-.78,.78),radius:rt(s,.14,.42),strength:a}}class pa{simWidth;simHeight;thick;thickNext;waveHeight;waveVel;surfactant;surfactantNext;packedTextureData;time=0;constructor(e=96,t=96){this.simWidth=e,this.simHeight=t;const s=e*t;this.thick=new Float32Array(s),this.thickNext=new Float32Array(s),this.waveHeight=new Float32Array(s),this.waveVel=new Float32Array(s),this.surfactant=new Float32Array(s),this.surfactantNext=new Float32Array(s),this.packedTextureData=new Float32Array(s*4),this.fillAmbient(0)}fillAmbient(e){const t=this.simWidth,s=this.simHeight;for(let i=0;i<s;i++){const a=i/(s-1)*2-1;for(let o=0;o<t;o++){const n=o/(t-1)*2-1,r=i*t+o,l=Math.hypot(n,a),c=Math.sin(n*3.2+e+Math.cos(a*2.7-e*.6))*105+Math.cos(a*3.8-e*.5+Math.sin(n*2.5))*75,h=Math.max(0,l-.65)*340,u=Math.max(130,Math.min(640,345+c+h));this.thick[r]=u,this.thickNext[r]=u,this.waveHeight[r]=0,this.waveVel[r]=0,this.surfactant[r]=0,this.surfactantNext[r]=0}}this.packOutput()}reset(e){this.time=0,this.fillAmbient(e.index*.73)}toGrid(e,t){const s=(e+1)*.5*(this.simWidth-1),i=(t+1)*.5*(this.simHeight-1);return{gx:Math.max(1,Math.min(this.simWidth-2,s)),gy:Math.max(1,Math.min(this.simHeight-2,i))}}applyStylusStroke(e,t,s,i,a,o){const{gx:n,gy:r}=this.toGrid(e,t),l=Math.hypot(s,i);if(l<5e-4)return;const c=s/l,h=i/l,u=Math.min(2.65,.9+l*24),d=9.2,f=this.simWidth,v=this.simHeight,m=Math.max(1,Math.floor(n-d)),p=Math.min(f-2,Math.ceil(n+d)),y=Math.max(1,Math.floor(r-d)),b=Math.min(v-2,Math.ceil(r+d));for(let x=y;x<=b;x++){const S=x-r,M=x*f;for(let w=m;w<=p;w++){const C=w-n,P=Math.hypot(C,S);if(P>=d)continue;const L=Math.pow(1-P/d,1.55),O=(C*c+S*h)/(P+.55),D=M+w;if(O>.06){const R=L*O*112*a*u;this.thick[D]=Math.min(685,this.thick[D]+R),this.waveVel[D]+=L*1.18*a}else{const R=O<-.25?1.35:.85,k=L*(.65+Math.abs(O)*.95)*R*215*o*u;this.thick[D]=Math.max(4,this.thick[D]-k),this.waveVel[D]-=L*.88}}}}applyPearlWave(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(4.5,s*this.simWidth*.5),r=this.simWidth,l=this.simHeight,c=Math.max(1,Math.floor(a-n)),h=Math.min(r-2,Math.ceil(a+n)),u=Math.max(1,Math.floor(o-n)),d=Math.min(l-2,Math.ceil(o+n));for(let f=u;f<=d;f++){const v=f*r;for(let m=c;m<=h;m++){const p=Math.hypot(m-a,f-o);if(p>=n)continue;const y=p/n,b=v+m,x=Math.exp(-Math.pow((y-.58)/.21,2)),S=Math.pow(1-y,1.8);this.thick[b]=Math.min(690,this.thick[b]+(x*220+S*165)*i),this.surfactant[b]=Math.min(1,this.surfactant[b]+(S*.95+x*.45)*i),this.waveVel[b]+=(x*2.35-S*.85)*i}}}applyHoleVoid(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(2.5,s*this.simWidth*.5),r=i?5.4:2.8,l=n+r,c=this.simWidth,h=this.simHeight,u=Math.max(1,Math.floor(a-l)),d=Math.min(c-2,Math.ceil(a+l)),f=Math.max(1,Math.floor(o-l)),v=Math.min(h-2,Math.ceil(o+l));for(let m=f;m<=v;m++){const p=m*c;for(let y=u;y<=d;y++){const b=Math.hypot(y-a,m-o);if(b>=l)continue;const x=p+y;if(b<n)this.thick[x]=i?0:Math.min(this.thick[x],13),this.waveHeight[x]*=.35;else if(i){const S=1-(b-n)/r;this.thick[x]=Math.min(685,Math.max(this.thick[x],130+S*235)),this.waveVel[x]+=S*.95}}}}applyHealPatch(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(3.8,s*this.simWidth*.5),r=this.simWidth,l=this.simHeight,c=Math.max(1,Math.floor(a-n)),h=Math.min(r-2,Math.ceil(a+n)),u=Math.max(1,Math.floor(o-n)),d=Math.min(l-2,Math.ceil(o+n));for(let f=u;f<=d;f++){const v=f*r;for(let m=c;m<=h;m++){const p=Math.hypot(m-a,f-o);if(p>=n)continue;const y=p/n,b=Math.pow(1-y,1.25),x=Math.exp(-Math.pow((y-.62)/.22,2)),S=v+m;this.thick[S]=Math.min(670,Math.max(this.thick[S]+i*b,285*b)),this.waveVel[S]+=b*1.1+x*1.55}}}applyLeechDrain(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(2.5,s*this.simWidth*.5),r=this.simWidth,l=this.simHeight,c=Math.max(1,Math.floor(a-n)),h=Math.min(r-2,Math.ceil(a+n)),u=Math.max(1,Math.floor(o-n)),d=Math.min(l-2,Math.ceil(o+n));for(let f=u;f<=d;f++){const v=f*r;for(let m=c;m<=h;m++){const p=Math.hypot(m-a,f-o);if(p>=n)continue;const y=1-p/n,b=v+m;this.thick[b]=Math.max(6,this.thick[b]-i*y),this.waveVel[b]-=y*.18}}}step(e,t){const s=Math.min(.033,Math.max(.001,e));this.time+=s;const i=this.simWidth,a=this.simHeight,o=t.gravitySlope.x,n=t.gravitySlope.y,r=.095*(s/.016),l=.3,c=Math.pow(.962,s/.016),h=Math.pow(.94,s/.016);for(let f=1;f<a-1;f++){const v=f*i,m=f/(a-1)*2-1;for(let p=1;p<i-1;p++){const y=v+p,b=p/(i-1)*2-1,x=this.thick[y],S=this.thick[y-1],M=this.thick[y+1],w=this.thick[y-i],C=this.thick[y+i],P=(this.surfactant[y+1]-this.surfactant[y-1])*.5,L=(this.surfactant[y+i]-this.surfactant[y-i])*.5,O=(M-S)*(P*44-o*1.45)*s,D=(C-w)*(L*44-n*1.45)*s,R=(S+M+w+C)*.25-x;let k=x+R*r+O+D;if(Math.hypot(b,m)>.78)k+=(490-k)*.018;else{const F=t.index>=21?-2.2:.45;k+=F*s}x<1.5&&(k=Math.min(k,3)),this.thickNext[y]=Math.max(0,Math.min(700,k));const A=(this.waveHeight[y-1]+this.waveHeight[y+1]+this.waveHeight[y-i]+this.waveHeight[y+i])*.25-this.waveHeight[y];this.waveVel[y]=(this.waveVel[y]+A*l*(s/.016))*c;const E=(this.surfactant[y-1]+this.surfactant[y+1]+this.surfactant[y-i]+this.surfactant[y+i])*.25;this.surfactantNext[y]=(this.surfactant[y]+(E-this.surfactant[y])*.22)*h}}for(const f of t.features)if(f.kind==="molten_vent")this.applyLeechDrain(f.x,f.y,f.radius*.75,28*s);else if(f.kind==="frost_vent")this.applyHealPatch(f.x,f.y,f.radius*.7,24*s);else if(f.kind==="rotating_arm"){const v=this.time*(f.speed??.6)+(f.phase??0),m=Math.cos(v)*f.radius*.75,p=Math.sin(v)*f.radius*.75;this.applyStylusStroke(m,p,-Math.sin(v)*.04,Math.cos(v)*.04,.55,.18)}for(let f=1;f<a-1;f++){const v=f*i;for(let m=1;m<i-1;m++){const p=v+m;this.waveHeight[p]=Math.max(-1.85,Math.min(1.85,this.waveHeight[p]+this.waveVel[p]*.38))}}for(let f=0;f<i;f++)this.thickNext[f]=520,this.thickNext[(a-1)*i+f]=520,this.waveHeight[f]=0,this.waveHeight[(a-1)*i+f]=0;for(let f=0;f<a;f++)this.thickNext[f*i]=520,this.thickNext[f*i+i-1]=520,this.waveHeight[f*i]=0,this.waveHeight[f*i+i-1]=0;const u=this.thick;this.thick=this.thickNext,this.thickNext=u;const d=this.surfactant;this.surfactant=this.surfactantNext,this.surfactantNext=d,this.packOutput()}packOutput(){const e=this.simWidth*this.simHeight,t=this.packedTextureData;for(let s=0;s<e;s++){const i=this.thick[s],a=s*4;t[a]=i/700,t[a+1]=this.waveHeight[s]*.5+.5,t[a+2]=Math.min(1,this.surfactant[s]),t[a+3]=i<20?0:1}}sampleThicknessNm(e,t){const{gx:s,gy:i}=this.toGrid(e,t),a=Math.floor(s),o=Math.floor(i),n=s-a,r=i-o,l=this.simWidth,c=o*l+a,h=this.thick[c]*(1-n)+this.thick[c+1]*n,u=this.thick[c+l]*(1-n)+this.thick[c+l+1]*n;return h*(1-r)+u*r}applyWaveRipple(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(2,s*this.simWidth*.5),r=this.simWidth,l=this.simHeight,c=Math.max(1,Math.floor(a-n)),h=Math.min(r-2,Math.ceil(a+n)),u=Math.max(1,Math.floor(o-n)),d=Math.min(l-2,Math.ceil(o+n));for(let f=u;f<=d;f++){const v=f*r;for(let m=c;m<=h;m++){const p=Math.hypot(m-a,f-o);if(p>=n)continue;const y=p/n,b=Math.pow(1-y,1.6);this.waveVel[v+m]+=i*b}}}sampleWaveHeight(e,t){const{gx:s,gy:i}=this.toGrid(e,t),a=Math.floor(s),o=Math.floor(i),n=s-a,r=i-o,l=this.simWidth,c=o*l+a,h=this.waveHeight[c]*(1-n)+this.waveHeight[c+1]*n,u=this.waveHeight[c+l]*(1-n)+this.waveHeight[c+l+1]*n;return h*(1-r)+u*r}sampleWaveSlope(e,t){const i=(this.sampleWaveHeight(e+.035,t)-this.sampleWaveHeight(e-.035,t))/.07,a=(this.sampleWaveHeight(e,t+.035)-this.sampleWaveHeight(e,t-.035))/(2*.035);return{x:i,y:a}}sampleGradient(e,t){const i=(this.sampleThicknessNm(e+.03,t)-this.sampleThicknessNm(e-.03,t))/.06,a=(this.sampleThicknessNm(e,t+.03)-this.sampleThicknessNm(e,t-.03))/(2*.03);return{x:i,y:a}}getThicknessData(){return this.packedTextureData}getVelocityData(){return this.waveVel}}const fa={tearExpandScale:1,stitchLightningDamage:0,pearlDoubleWave:!1,crestPushPower:1,causticBurnDps:0,prismRicochetCount:0,pinGravityPull:0,shredScoreMultiplier:1,silverDrainResist:0,shredPearlRefill:.28,stitchRadiusBonus:0,metaDurationSec:1.8,dewExplodeRadius:0,wakeDrainEfficiency:1,emeraldSlowBoost:0,stitchHealAmount:140,pearlRadiusScale:1,maxPearls:3,rimGraceShield:!1,rimShredRadiusBonus:0,thermalShield:!1,goldWaveSpeedBonus:0,bossDamageBonus:0,zeroPointSurge:!1},hi=[{id:"suture_harmony",name:"SUTURE HARMONY",bonusLabel:"+35% WELD & SUTURE",scoreMult:1.35,members:["reagent_tesla_filament","reagent_copper_resonance","reagent_needle_stitch","reagent_zero_point","reagent_mercury_crests"]},{id:"solar_overload",name:"SOLAR OVERLOAD",bonusLabel:"+35% SOLAR & DEW",scoreMult:1.35,members:["reagent_solar_caustic","reagent_gilded_wake","reagent_thermal_balance","reagent_volatile_dew","reagent_refraction_lens"]},{id:"prism_synergy",name:"PRISM SYNERGY",bonusLabel:"+40% ZONE & CHAIN",scoreMult:1.4,members:["reagent_bipolar_surfactant","reagent_prism_split","reagent_pearl_cascade","reagent_harmonic_echo","reagent_void_siphon"]},{id:"gravity_well",name:"GRAVITY WELL",bonusLabel:"+35% RIM & BOSS",scoreMult:1.35,members:["reagent_cryo_glycerin","reagent_magnetic_pins","reagent_catenoid_flux","reagent_obsidian_edge","reagent_quantum_rim"]},{id:"aegis_alchemy",name:"AEGIS ALCHEMY",bonusLabel:"+30% CLUTCH & HEAL",scoreMult:1.3,members:["reagent_silver_armor","reagent_amber_viscosity","reagent_meniscus_shield","reagent_capillary_surge"]}];function ve(g){if(g.length<2)return[];const e=new Set(g),t=[];for(const s of hi){let i=0;for(const a of s.members)e.has(a)&&(i+=1);i>=2&&t.push({id:s.id,name:s.name,bonusLabel:s.bonusLabel,scoreMult:s.scoreMult})}return t}function va(g){if(g.length===0)return[];const e=new Set(g),t=new Set;for(const s of hi){let i=0;for(const a of s.members)e.has(a)&&(i+=1);if(i===1)for(const a of s.members)e.has(a)||t.add(a)}return Array.from(t)}function ft(g){const e={...fa};for(const s of g){const a=Kt(s).modifiers;a.tearExpandScale!==void 0&&(e.tearExpandScale*=a.tearExpandScale),a.stitchLightningDamage!==void 0&&(e.stitchLightningDamage+=a.stitchLightningDamage),a.pearlDoubleWave&&(e.pearlDoubleWave=!0),a.crestPushPower!==void 0&&(e.crestPushPower*=a.crestPushPower),a.causticBurnDps!==void 0&&(e.causticBurnDps+=a.causticBurnDps),a.prismRicochetCount!==void 0&&(e.prismRicochetCount+=a.prismRicochetCount),a.pinGravityPull!==void 0&&(e.pinGravityPull+=a.pinGravityPull),a.shredScoreMultiplier!==void 0&&(e.shredScoreMultiplier*=a.shredScoreMultiplier),a.silverDrainResist!==void 0&&(e.silverDrainResist=Math.min(.8,e.silverDrainResist+a.silverDrainResist)),a.shredPearlRefill!==void 0&&(e.shredPearlRefill+=a.shredPearlRefill),a.stitchRadiusBonus!==void 0&&(e.stitchRadiusBonus+=a.stitchRadiusBonus),a.metaFlashBonusSec!==void 0&&(e.metaDurationSec+=a.metaFlashBonusSec),a.dewExplodeRadius!==void 0&&(e.dewExplodeRadius=Math.max(e.dewExplodeRadius,a.dewExplodeRadius)),a.wakeDrainEfficiency!==void 0&&(e.wakeDrainEfficiency*=a.wakeDrainEfficiency),a.emeraldSlowBoost!==void 0&&(e.emeraldSlowBoost=Math.min(.65,e.emeraldSlowBoost+a.emeraldSlowBoost)),a.stitchHealAmount!==void 0&&(e.stitchHealAmount+=a.stitchHealAmount),a.pearlRadiusScale!==void 0&&(e.pearlRadiusScale*=a.pearlRadiusScale),a.pearlMaxChargesBonus!==void 0&&(e.maxPearls+=a.pearlMaxChargesBonus),a.rimGraceShield&&(e.rimGraceShield=!0),a.rimShredRadiusBonus!==void 0&&(e.rimShredRadiusBonus+=a.rimShredRadiusBonus),a.thermalShield&&(e.thermalShield=!0),a.goldWaveSpeedBonus!==void 0&&(e.goldWaveSpeedBonus+=a.goldWaveSpeedBonus),a.bossDamageBonus!==void 0&&(e.bossDamageBonus+=a.bossDamageBonus),a.zeroPointSurge&&(e.zeroPointSurge=!0)}const t=ve(g);for(const s of t)s.id==="suture_harmony"?(e.stitchRadiusBonus+=.12,e.shredScoreMultiplier*=1.12):s.id==="solar_overload"?(e.shredPearlRefill+=.08,e.shredScoreMultiplier*=1.12):s.id==="prism_synergy"?e.shredScoreMultiplier*=1.18:s.id==="gravity_well"?(e.bossDamageBonus+=.22,e.rimShredRadiusBonus+=.08):s.id==="aegis_alchemy"&&(e.stitchHealAmount+=35,e.shredScoreMultiplier*=1.1);return e.tearExpandScale=Math.max(.32,e.tearExpandScale),e}function ga(g,e,t,s,i){let a=1;return(g>=s*.85||e>=i)&&(a=2),(g>=s&&e>=i||g>=s*1.35&&t&&e>=2)&&(a=3),a}function Bt(g,e){const t=Math.max(0,Math.round(g)),s=Math.max(100,e),i=Math.round(s*.55),a=Math.round(s*1),o=Math.round(s*1.55);return t>=o?{liveStars:3,nextStarScore:null}:t>=a?{liveStars:2,nextStarScore:o}:t>=i?{liveStars:1,nextStarScore:a}:{liveStars:0,nextStarScore:i}}const ui="newton_black_save_v1",di="newton_black_gyro_v1";function ya(){try{return window.localStorage.getItem(di)==="1"}catch{return!1}}function ba(g){try{window.localStorage.setItem(di,g?"1":"0")}catch{}}function xa(g,e){if(e.chamberInAct===1||e.index<=g.highestUnlockedIndex||g.chambers[e.id]?.cleared)return!0;const t=re[e.index-2];return!!(t&&g.chambers[t.id]?.cleared)}function It(){return{version:1,highestUnlockedIndex:1,essences:0,chambers:{},unlockedThemes:["theme_copper_atelier"],activeTheme:"theme_copper_atelier",endlessBestScore:0,endlessBestWave:0,dailyRecords:{},qualityPreference:"auto",audio:{masterVolume:.85,musicVolume:.72,sfxVolume:.9,voVolume:.85,muted:!1},onboardingCompleted:!1,hapticsEnabled:!0}}function wa(){try{const g=window.localStorage.getItem(ui);if(!g)return It();const e=JSON.parse(g),t=It();return{...t,...e,audio:{...t.audio,...e.audio??{}},chambers:{...e.chambers??{}},unlockedThemes:Array.isArray(e.unlockedThemes)&&e.unlockedThemes.length>0?e.unlockedThemes:t.unlockedThemes,dailyRecords:{...e.dailyRecords??{}}}}catch{return It()}}function fe(g){try{window.localStorage.setItem(ui,JSON.stringify(g))}catch{}}function Ma(g,e){const t={...g,audio:{...g.audio,...e}};return fe(t),t}function Sa(g,e){const t={...g,qualityPreference:e};return fe(t),t}function wt(g,e){return Math.max(0,Math.round(g.dailyRecords[e]??0))}function xs(g,e,t){const s=Math.max(0,Math.round(t)),i=wt(g,e),a=s>i,o=Math.max(i,s),n={...g,dailyRecords:{...g.dailyRecords,[e]:o}};return fe(n),{save:n,bestScore:o,isNewBest:a}}const Ce="nb-20261227-003";function G(g,e,t){return Math.max(e,Math.min(t,g))}function ce(g,e,t,s,i,a){const o=t-g,n=s-e,r=o*o+n*n;if(r<1e-6)return Math.hypot(i-g,a-e);const l=G(((i-g)*o+(a-e)*n)/r,0,1),c=g+l*o,h=e+l*n;return Math.hypot(i-c,a-h)}function Ta(g){let e=g>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function vt(){const g=new Date,e=g.getFullYear(),t=String(g.getMonth()+1).padStart(2,"0"),s=String(g.getDate()).padStart(2,"0");return`${e}-${t}-${s}`}function Aa(g){let e=2166136261;for(let t=0;t<g.length;t++)e^=g.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}class Ca{renderer;audio;mountEl;fluid=new pa(96,96);save;phase="title";previousMenuPhase="title";mode="campaign";chamber=re[0];act=ie[0];activeReagents=[];draftChoices=[];stats=ft([]);previewThemeId=null;previewActIndex=null;holes=[];enemies=[];dews=[];boss=null;bossTelegraphed=!1;bossInvulnTimer=0;bossDamageIcd=0;stitches=[];stitchMeta=new Map;pulses=[];callouts=[];delayedWaves=[];microPearls=[];twinDropTrackers=[];enemyTelegraphed=new Set;nextEntityId=1;simTime=0;score=0;chain=0;shredStreak=0;chainDecayTimer=0;bestChainInRun=0;timeRemaining=65;pearls=3;pearlCharge=0;rimShields=3;maxRimShields=3;rimIntegrity=1;rimDanger=0;rimBreachCooldown=0;rimGraceUsed=!1;zeroPopBonus=!0;shredsTotal=0;stitchesTotal=0;clutchWeldsTotal=0;earnedStars=0;earnedEssences=0;resonance=0;overdriveActive=!1;overdriveTimer=0;resonanceIdleTimer=0;zoneCascadeQueue=[];zoneCascadeStep=0;zoneCascadeTimer=0;titleChimeDist=0;packWaveCounter=0;focalSpot=null;actMechanicTimer=0;monsoonRings=[];frozenEnemies=new Map;desertWindActive=!1;desertWindDir={x:1,y:0};desertWindTimer=3.2;spawnTimer=.6;dewSpawnTimer=2;hitstopTimer=0;hitstopFlash=0;shakeAmount=0;cameraPunch=0;cameraZoom=0;chainBloom=0;tiltRecoil={x:0,y:0};parallaxFocus={x:0,y:0};wakeCarveCooldown=0;dragCarveDist=0;moltenSpawnCooldown=0;lastSnapPopCalloutTime=-9;crescendoTriggered=!1;endlessWave=1;rng=Math.random;activeDailyKey=vt();activeDailyTwist="";dailyNewBest=!1;pendingNextChamberId=null;bossPhaseBanner="";bossPhaseBannerTimer=0;titleAmbientPulseTimer=1.4;bubbles=[];trappedEnemyIdsSet=new Set;dragTrail=[];isZenMode=!1;zenActIndex=1;relicPreviewBoss=null;relicOrbit={yaw:.35,pitch:.12};gyroEnabled=!1;gyroTarget={x:0,y:0};gyroTilt={x:0,y:0};lastScreenX=0;lastScreenY=0;fallbackAudioBands={bass:0,mid:0,treble:0,energy:0,beatPulse:0};boundOnDeviceOrientation;silkFilaments=[];silkFilamentOwners=new Map;solarBeams=[];solarDeflectCooldown=0;rivalStylus=null;duelParryCooldown=0;gateAngle=0;catenoidBreath=0;vistaPulseTimer=2;zenAmbient=!1;zenAmbientTimer=2;zenAmbientBeatCount=0;pendingBubbleChains=[];bubbleChainArcs=[];lassoShimmerStep=0;lassoShimmerDist=0;liveStarsEarned=0;newlyUnlockedRelicBoss=null;broodEggs=[];broodEggSpawnTimer=3.2;thermalRing=null;thermalCycleTimer=2.8;thermalQuenchCooldown=0;onboarding={active:!1,step:4,stepProgress:0,promptTitle:"",promptHint:""};onboardingDragDist=0;onboardingPulseTimer=0;onboardingGuidePhase=0;pointerDown=!1;activePointerId=null;pointerDownTime=0;lastMoveTime=0;pointerDownPos={x:0,y:0};pointerPos={x:0,y:0};pointerVel={x:0,y:0};pointerTravel=0;dragDidStitch=!1;dragDidCarve=!1;lastCarvePos={x:9,y:9};welcomeVoPlayed=!1;announcedActs=new Set;listeners=new Set;hudDirty=!0;hudEmitAccum=0;boundOnPointerDown;boundOnPointerMove;boundOnPointerUp;boundOnKeyDown;constructor(e,t,s){this.renderer=e,this.audio=t,this.mountEl=s,this.save=wa(),this.audio.applySettings(this.save.audio),this.renderer.getQualityGovernor().setPreference(this.save.qualityPreference),this.boundOnPointerDown=i=>this.handlePointerDown(i),this.boundOnPointerMove=i=>this.handlePointerMove(i),this.boundOnPointerUp=i=>this.handlePointerUp(i),this.boundOnKeyDown=i=>this.handleKeyDown(i),this.boundOnDeviceOrientation=i=>this.handleDeviceOrientation(i),this.gyroEnabled=ya()}async start(){await this.renderer.init(this.mountEl),this.renderer.applyTheme(de[this.save.activeTheme]),this.renderer.setChamberGeometry(this.chamber),this.fluid.reset(this.chamber),this.mountEl.addEventListener("pointerdown",this.boundOnPointerDown,{passive:!1}),window.addEventListener("pointermove",this.boundOnPointerMove,{passive:!1}),window.addEventListener("pointerup",this.boundOnPointerUp),window.addEventListener("pointercancel",this.boundOnPointerUp),window.addEventListener("keydown",this.boundOnKeyDown),this.gyroEnabled&&typeof window<"u"&&window.addEventListener("deviceorientation",this.boundOnDeviceOrientation),this.installDiagnosticHandle(),this.audio.playMusic("bgm_title"),this.setActAmbienceAudio(1),this.notifyUI()}onHudChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notifyUI(){this.hudDirty=!1;for(const e of this.listeners)e()}playSfxSpatial(e,t=1,s=1,i=0){this.audio instanceof Q?this.audio.playSfx(e,t,s,i):this.audio.playSfx(e,t,s)}playComboAudio(e,t){this.audio instanceof Q?this.audio.playComboShred(e,t):this.audio.playSfx("sfx_shred_combo",.96+e*.08,.95)}playStitchAudio(e,t,s){this.playSfxSpatial("sfx_stitch_weld",1+Math.min(.28,t),.96,s),this.audio instanceof Q&&this.audio.playStitchHarmonic(e,s)}playSubThumpAudio(e,t=108){this.audio instanceof Q&&this.audio.playSubThump(e,t)}playOnboardingAudio(e){this.audio instanceof Q?this.audio.playOnboardingChime(e):this.audio.playSfx("sfx_ui_blade",1.2+e*.08,.85)}playClutchAudio(e){this.audio instanceof Q?this.audio.playClutchChord(e,Math.max(1,this.chain)):this.audio.playSfx("sfx_stitch_weld",1.25,1)}playBrinkAudio(e){this.audio instanceof Q?this.audio.playBrinkChord(e):this.audio.playSfx("sfx_stitch_weld",1.4,1)}playSutureAudio(e){this.audio instanceof Q?this.audio.playSutureChord(e,Math.max(1,this.chain)):this.audio.playSfx("sfx_stitch_weld",1.35,1)}playOverdriveAudio(){this.audio instanceof Q?this.audio.playOverdriveSwell():this.audio.playSfx("sfx_pearl_pop",1.2,1)}playTitleChimeAudio(e,t,s=.75){this.audio instanceof Q&&this.audio.playTitleChime(e,t,s)}playTitleArpeggioAudio(e,t){this.audio instanceof Q&&this.audio.playTitleArpeggio(e,t)}playZoneCascadeAudio(e,t){this.audio instanceof Q?this.audio.playZoneCascadeNote(e,t):this.audio.playSfx("sfx_shred_combo",1+e*.14,1)}playCryoShatterAudio(e){this.audio instanceof Q?this.audio.playCryoShatter(e,Math.max(1,this.chain)):this.audio.playSfx("sfx_shred_combo",1.6,.95)}setComboAudioIntensity(e,t){this.audio instanceof Q&&this.audio.setComboIntensity(e,t)}setActAmbienceAudio(e){this.audio instanceof Q&&this.audio.setActAmbience(e)}playBubbleInflateAudio(e,t){this.audio instanceof Q?this.audio.playBubbleInflate(e,t):this.audio.playSfx("sfx_pearl_pop",1.25,.72)}playBubblePopAudio(e,t){this.audio instanceof Q?this.audio.playBubblePopChord(e,t):this.audio.playSfx("sfx_shred_combo",1.25,.96)}playAirSutureAudio(e){this.audio instanceof Q?this.audio.playAirSutureChord(e):this.audio.playSfx("sfx_stitch_weld",1.38,.96)}playLassoShimmerAudio(e,t){this.audio instanceof Q&&this.audio.playLassoShimmer(e,t)}playBubbleChainAudio(e,t,s){this.audio instanceof Q?this.audio.playBubbleChainChord(e,t,s):this.audio.playSfx("sfx_shred_combo",1.2+e*.14,.98)}playShutterAudio(){this.audio instanceof Q?this.audio.playShutterChime():this.audio.playSfx("sfx_ui_blade",1.45,.8)}playStarEarnedAudio(e){this.audio instanceof Q?this.audio.playStarEarnedChime(e):this.audio.playSfx("sfx_pearl_pop",1.2+e*.12,.72)}playBroodCrushAudio(e){this.audio instanceof Q?this.audio.playBroodCrushChord(e):this.audio.playSfx("sfx_shred_combo",1.24,.92)}playThermalQuenchAudio(e){this.audio instanceof Q?this.audio.playThermalQuenchChord(e):this.audio.playSfx("sfx_stitch_weld",1.42,.96)}playRelicUnlockAudio(){this.audio instanceof Q?this.audio.playRelicUnlockFanfare():this.audio.playSfx("sfx_pearl_pop",1.35,.95)}getLiveAudioBands(){return this.audio instanceof Q?this.audio.getAudioBands():this.fallbackAudioBands}getRenderer(){return this.renderer}getSave(){return this.save}getMode(){return this.mode}getDailyDateKey(){return vt()}getDailyBestScore(){return wt(this.save,this.activeDailyKey)}getCallouts(){return this.callouts}getHud(){const e=this.renderer.getQualityGovernor();return{phase:this.phase,mode:this.mode,chamber:this.chamber,act:this.act,score:Math.round(this.score),chain:this.chain,bestChainInRun:this.bestChainInRun,timeRemaining:Math.max(0,this.timeRemaining),pearls:this.pearls,maxPearls:this.stats.maxPearls,pearlCharge:this.pearlCharge,rimIntegrity:this.rimIntegrity,rimDanger:this.rimDanger,activeReagents:[...this.activeReagents],draftChoices:[...this.draftChoices],boss:this.boss?{name:this.boss.def.name,title:this.boss.def.title,hp:Math.max(0,Math.round(this.boss.hp)),maxHp:this.boss.maxHp,phase:this.boss.phaseIndex+1,phaseLabel:this.boss.def.phases[this.boss.phaseIndex].label}:null,onboarding:{...this.onboarding},endlessWave:this.endlessWave,fps:e.fps,qualityTier:e.tier,earnedStars:this.earnedStars,earnedEssences:this.earnedEssences,zeroPopBonus:this.zeroPopBonus,shredsTotal:this.shredsTotal,stitchesTotal:this.stitchesTotal,soundMuted:this.save.audio.muted,resonance:this.resonance,overdriveActive:this.overdriveActive,zoneActive:this.overdriveActive,feverProgress:this.resonance,actIndex:this.isZenMode?this.zenActIndex:this.previewActIndex??(this.phase==="title"||this.phase==="atelier"?1:this.act.number),cascadeMultiplier:this.chain>0?Math.pow(2,Math.min(5,this.chain-1)):1,clutchWelds:this.clutchWeldsTotal,clutchWeldsTotal:this.clutchWeldsTotal,chainBloom:this.chainBloom,activeSynergies:ve(this.activeReagents).map(t=>t.name),bossPhaseBanner:this.bossPhaseBanner||void 0,dailyTwist:this.mode==="daily"&&this.activeDailyTwist?this.activeDailyTwist:void 0,dailyTwistLabel:this.mode==="daily"&&this.activeDailyTwist?this.activeDailyTwist:void 0,dailyBestScore:this.mode==="daily"?Math.max(wt(this.save,this.activeDailyKey),Math.round(this.score)):wt(this.save,vt()),dailyNewBest:this.mode==="daily"&&this.dailyNewBest?!0:void 0,bubbles:this.bubbles,bubbleCount:this.bubbles.length,audioBands:this.getLiveAudioBands(),isZenMode:this.isZenMode,zenActIndex:this.zenActIndex,zenAmbient:this.zenAmbient,relicPreviewBoss:this.relicPreviewBoss,gyroEnabled:this.gyroEnabled,bubbleHintReady:!this.onboarding.active&&!this.isZenMode&&this.phase==="playing"&&this.enemies.length>=2&&this.bubbles.length===0&&(this.chamber.index>=2||this.mode==="endless"),liveStars:!this.isZenMode&&this.chamber.parScore>0?Bt(this.score,this.chamber.parScore).liveStars:0,nextStarScore:!this.isZenMode&&this.chamber.parScore>0?Bt(this.score,this.chamber.parScore).nextStarScore:null,newlyUnlockedRelicBoss:this.phase==="victory"?this.newlyUnlockedRelicBoss:null}}continueCampaign(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade");const e=G(this.save.highestUnlockedIndex,1,re.length),t=re[e-1]??re[0];this.startCampaignChamber(t.id)}startCampaignChamber(e){this.audio.unlock(),this.isZenMode=!1,this.relicPreviewBoss=null,this.mode="campaign",this.rng=Math.random;const t=fs(e),s=t.actId!==this.chamber.actId||this.phase==="title"||this.phase==="atlas";(s||t.chamberInAct===1)&&(this.activeReagents=[]),this.loadChamber(t,s)}startEndless(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.isZenMode=!1,this.relicPreviewBoss=null,this.mode="endless",this.endlessWave=1,this.activeReagents=[],this.rng=Math.random;const e=this.buildEndlessChamber(1);this.loadChamber(e,!0)}startDaily(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.isZenMode=!1,this.relicPreviewBoss=null,this.mode="daily",this.activeDailyKey=vt(),this.rng=Ta(Aa(this.activeDailyKey));const e=Ge.filter(i=>i.rarity!=="common"),t=e[Math.floor(this.rng()*e.length)]??Ge[0];this.activeReagents=[t.id];const s=this.buildDailyChamber(this.activeDailyKey);this.loadChamber(s,!0)}buildEndlessChamber(e){const t=(e-1)%ie.length,s=ie[t],i=["Solar Conservatory","Monsoon Observatory","Borealis Sanctuary","Vermilion Mirage","Solar Eclipse"],a=["circle","hex","crown","catenoid","crucible"],o=e>=6&&e%2===0?"split":a[t],n=e%5===0,r=Object.keys(De),l=n?r[(Math.floor(e/5)-1)%r.length]:void 0,c=[];t===0?c.push({kind:"sunbeam",x:0,y:.14,radius:.23}):t===1?c.push({kind:"twin_drop",x:0,y:.08,radius:.18,speed:Math.max(2.6,4-e*.08)}):t===2?(c.push({kind:"frost_vent",x:-.36,y:-.24,radius:.21}),c.push({kind:"molten_vent",x:.36,y:.24,radius:.19})):t===3?(c.push({kind:"molten_vent",x:.32,y:-.24,radius:.2}),c.push({kind:"sunbeam",x:-.24,y:.2,radius:.21})):c.push({kind:"rotating_arm",x:0,y:0,radius:.58,speed:.65+e*.04}),e>=2&&(c.push({kind:"pin",x:-.36,y:.22,radius:.08}),c.push({kind:"pin",x:.36,y:-.22,radius:.08})),e>=6&&t!==4&&c.push({kind:"rotating_arm",x:0,y:0,radius:.56,speed:.62+e*.03});const h=e===1?["capillary_spider","meniscus_leech"]:e<=3?["capillary_spider","meniscus_leech","prism_sentinel"]:["capillary_spider","meniscus_leech","prism_sentinel","thermal_mite","rival_skimmer"],u=n?5:Math.floor((e-1)/ie.length)%4+1,d=i[t];return{id:`c${t+1}_${u}`,actId:s.id,index:Math.min(25,e),chamberInAct:u,name:n?`Wave ${e} · ${d} Boss`:`Wave ${e} · ${d}`,subtitle:n?"Vanquish the sovereign guardian to ascend.":"Journey across all five worlds with stacking synergies.",frameShape:o,durationSec:n?160:50+Math.min(26,e*2),gravitySlope:t===3||e>=4?{x:Math.sin(e*1.1)*.18,y:-.15}:{x:0,y:0},catenoidCurvature:t===3?Math.min(.48,.24+e*.03):Math.min(.42,e*.04),features:c,enemyMix:h,spawnIntervalSec:n?Math.max(2.1,2.9-e*.05):Math.max(1.2,2.45-e*.11),maxEnemies:n?Math.min(10,6+Math.floor(e/3)):Math.min(16,6+e),parScore:5500+e*2800,parChain:Math.min(8,3+Math.floor(e/2)),bossId:l,essenceReward:140+e*45}}buildDailyChamber(e){const t=Math.floor(this.rng()*ie.length),s=ie[t],i=[{twist:"SOLAR BLITZ",desc:"Sunbeam scorch focal spot and swift hunter packs.",shape:"circle",gravitySlope:{x:.06,y:-.06},catenoidCurvature:.14,spawnIntervalSec:1.58,maxEnemies:12,features:[{kind:"sunbeam",x:.14,y:-.1,radius:.24},{kind:"pin",x:-.36,y:.22,radius:.08},{kind:"pin",x:.36,y:-.22,radius:.08}]},{twist:"MONSOON TEMPEST",desc:"Raindrop shock rings and twin capillary drops.",shape:"hex",gravitySlope:{x:-.1,y:-.12},catenoidCurvature:.18,spawnIntervalSec:1.72,maxEnemies:11,features:[{kind:"twin_drop",x:0,y:.08,radius:.19,speed:3.4},{kind:"sunbeam",x:-.26,y:-.16,radius:.22},{kind:"pin",x:.34,y:.22,radius:.08}]},{twist:"BOREALIS GLASS",desc:"Cryo-freeze pockets and brittle thermal vents.",shape:"crown",gravitySlope:{x:0,y:-.1},catenoidCurvature:.22,spawnIntervalSec:1.78,maxEnemies:11,features:[{kind:"frost_vent",x:-.35,y:.24,radius:.22},{kind:"molten_vent",x:.35,y:-.24,radius:.2},{kind:"frost_vent",x:.08,y:.32,radius:.19}]},{twist:"MIRAGE GALE",desc:"Curved catenoid dome and shifting desert gusts.",shape:"catenoid",gravitySlope:{x:.22,y:-.16},catenoidCurvature:.38,spawnIntervalSec:1.7,maxEnemies:11,features:[{kind:"molten_vent",x:-.32,y:-.2,radius:.21},{kind:"sunbeam",x:.28,y:.18,radius:.22},{kind:"rotating_arm",x:0,y:0,radius:.56,speed:.68}]},{twist:"ECLIPSE ABYSS",desc:"Orbital event horizon and sweeping shadow arm.",shape:"crucible",gravitySlope:{x:-.12,y:.12},catenoidCurvature:.28,spawnIntervalSec:1.64,maxEnemies:12,features:[{kind:"rotating_arm",x:0,y:0,radius:.58,speed:-.74},{kind:"frost_vent",x:-.34,y:.24,radius:.2},{kind:"molten_vent",x:.34,y:-.24,radius:.2}]}],a=i[t]??i[0];return this.activeDailyTwist=a.twist,{id:`c${t+1}_3`,actId:s.id,index:t*5+3,chamberInAct:3,name:`Daily · ${a.twist}`,subtitle:`${e} · ${a.desc}`,frameShape:a.shape,durationSec:75,gravitySlope:a.gravitySlope,catenoidCurvature:a.catenoidCurvature,features:a.features,enemyMix:["capillary_spider","meniscus_leech","prism_sentinel","thermal_mite","rival_skimmer"],spawnIntervalSec:a.spawnIntervalSec,maxEnemies:a.maxEnemies,parScore:18500,parChain:6,essenceReward:400}}loadChamber(e,t){if(this.chamber=e,this.act=Et(e.actId),this.stats=ft(this.activeReagents),this.previewThemeId=null,this.previewActIndex=null,this.relicPreviewBoss=null,this.bubbles=[],this.trappedEnemyIdsSet.clear(),this.dragTrail=[],this.pendingBubbleChains=[],this.bubbleChainArcs=[],this.silkFilaments=[],this.silkFilamentOwners.clear(),this.solarBeams=[],this.solarDeflectCooldown=0,this.rivalStylus=null,this.duelParryCooldown=0,this.broodEggs=[],this.broodEggSpawnTimer=3,this.thermalRing=null,this.thermalCycleTimer=2.6,this.thermalQuenchCooldown=0,this.liveStarsEarned=0,this.newlyUnlockedRelicBoss=null,this.gateAngle=0,this.catenoidBreath=0,this.vistaPulseTimer=2,this.holes=[],this.enemies=[],this.dews=[],this.stitches=[],this.stitchMeta.clear(),this.pulses=[],this.callouts=[],this.delayedWaves=[],this.microPearls=[],this.enemyTelegraphed.clear(),this.bossTelegraphed=!1,this.bossInvulnTimer=0,this.bossDamageIcd=0,this.bossPhaseBanner="",this.bossPhaseBannerTimer=0,this.dailyNewBest=!1,this.mode!=="daily"&&(this.activeDailyTwist=""),this.twinDropTrackers=e.features.filter(s=>s.kind==="twin_drop").map(s=>({feature:s,timer:(s.speed??4)*.65})),this.simTime=0,(this.mode!=="endless"||this.endlessWave===1)&&(this.score=0),this.chain=0,this.shredStreak=0,this.chainDecayTimer=0,this.bestChainInRun=0,this.timeRemaining=e.durationSec,this.pearls=this.stats.maxPearls,this.pearlCharge=0,this.rimShields=this.maxRimShields,this.rimIntegrity=1,this.rimDanger=0,this.rimBreachCooldown=0,this.rimGraceUsed=!1,this.zeroPopBonus=!0,this.lastSnapPopCalloutTime=-9,this.shredsTotal=0,this.stitchesTotal=0,this.clutchWeldsTotal=0,this.resonance=0,this.overdriveActive=!1,this.overdriveTimer=0,this.resonanceIdleTimer=0,this.zoneCascadeQueue=[],this.zoneCascadeStep=0,this.zoneCascadeTimer=0,this.packWaveCounter=0,this.focalSpot=this.act.number===1?{x:0,y:0,radius:.24}:this.act.number===5?{x:0,y:0,radius:.28}:null,this.actMechanicTimer=1.4,this.monsoonRings=[],this.frozenEnemies.clear(),this.desertWindActive=!1,this.desertWindDir={x:1,y:0},this.desertWindTimer=3.2,this.earnedStars=0,this.earnedEssences=0,this.spawnTimer=e.guidedOnboarding?1.8:.55,this.dewSpawnTimer=1.9,this.hitstopTimer=0,this.hitstopFlash=0,this.shakeAmount=0,this.cameraPunch=0,this.cameraZoom=0,this.chainBloom=0,this.tiltRecoil={x:0,y:0},this.parallaxFocus={x:0,y:0},this.wakeCarveCooldown=0,this.dragCarveDist=0,this.moltenSpawnCooldown=0,this.crescendoTriggered=!1,this.pendingNextChamberId=null,e.bossId){const s=De[e.bossId],i=this.mode==="endless"?1+(this.endlessWave-5)*.12:1,a=Math.round(s.maxHp*1.35*i);this.boss={def:s,hp:a,maxHp:a,phaseIndex:0,x:0,y:.12,angle:0,attackTimer:1.9,hitFlash:0,vulnerableTimer:0,silkNodes:this.buildBossSilkNodes(s.id,3),domeRadius:s.id==="boss_lung"?.16:0},this.audio.playMusic(s.id==="boss_absolute_zero"?"bgm_boss_final":"bgm_boss_standard"),this.audio.playVo(s.voId)}else this.boss=null,this.audio.playMusic(this.act.bgmId),t&&!this.announcedActs.has(this.act.id)&&(this.announcedActs.add(this.act.id),this.audio.playVo(this.act.voId));this.mode==="campaign"&&e.guidedOnboarding&&!this.save.onboardingCompleted?(this.onboardingDragDist=0,this.onboardingPulseTimer=.05,this.onboardingGuidePhase=0,this.onboarding={active:!0,step:0,stepProgress:0,promptTitle:"1/4  DRAG TO CARVE A TRAP",promptHint:"Slide across the glowing path to open a black pocket."}):this.onboarding={active:!1,step:4,stepProgress:1,promptTitle:"",promptHint:""},this.fluid.reset(e),this.renderer.applyTheme(de[this.save.activeTheme]),this.renderer.setChamberGeometry(e),this.audio.setTension(0),this.setActAmbienceAudio(this.act.number),this.phase="playing",this.onboarding.active?(this.spawnDewAt(.32,.02),this.spawnPulse(-.3,.02,.24,"#ffe184",.9)):(this.spawnDewAt(.18,.14),this.spawnDewAt(-.22,-.16),this.boss?this.spawnEnemy():this.spawnPredatorPack()),this.notifyUI()}buildBossSilkNodes(e,t){if(e!=="boss_broodmother")return[];const s=[];for(let i=0;i<t;i++){const a=i/t*Math.PI*2+.4;s.push({x:Math.cos(a)*.48,y:Math.sin(a)*.48,active:!0})}return s}pause(){this.phase==="playing"&&(this.audio.playSfx("sfx_ui_blade"),this.audio.setDragHum(!1,0,350),this.phase="paused",this.notifyUI())}resume(){this.phase==="paused"&&(this.audio.playSfx("sfx_ui_blade"),this.phase="playing",this.notifyUI())}restartChamber(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.mode==="endless"?this.startEndless():this.mode==="daily"?this.startDaily():this.loadChamber(this.chamber,!1)}returnToTitle(){this.audio.playSfx("sfx_ui_blade"),this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.previewThemeId=null,this.previewActIndex=null,this.isZenMode=!1,this.relicPreviewBoss=null,this.bubbles=[],this.trappedEnemyIdsSet.clear(),this.dragTrail=[],this.pendingBubbleChains=[],this.bubbleChainArcs=[],this.silkFilaments=[],this.silkFilamentOwners.clear(),this.solarBeams=[],this.rivalStylus=null,this.broodEggs=[],this.thermalRing=null,this.liveStarsEarned=0,this.newlyUnlockedRelicBoss=null,this.boss=null,this.bossPhaseBanner="",this.bossPhaseBannerTimer=0,this.activeDailyTwist="",this.dailyNewBest=!1,this.titleAmbientPulseTimer=1.4,this.resonance=0,this.overdriveActive=!1,this.overdriveTimer=0,this.holes=[],this.enemies=[],this.dews=[],this.stitches=[],this.stitchMeta.clear(),this.pulses=[],this.callouts=[],this.chamber=re[0],this.act=ie[0],this.fluid.reset(this.chamber),this.renderer.applyTheme(de[this.save.activeTheme]),this.renderer.setChamberGeometry(this.chamber),this.phase="title",this.audio.playMusic("bgm_title"),this.setActAmbienceAudio(1),this.notifyUI()}openAtlas(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.audio.setDragHum(!1,0,350),this.previousMenuPhase=this.phase==="playing"||this.phase==="paused"?"title":this.phase,this.phase="atlas",this.notifyUI()}previewAct(e){const t=G(Math.round(e),1,5);this.previewActIndex=t,this.vistaPulseTimer=2,this.setActAmbienceAudio(t),this.renderer.previewAct?.(t),this.playSfxSpatial("sfx_ui_blade",1+(t-1)*.05,.72,0)}isChamberUnlocked(e){return xa(this.save,e)}startZen(e=1){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.isZenMode=!0,this.zenActIndex=G(Math.round(e),1,5),this.relicPreviewBoss=null,this.previewActIndex=null,this.mode="campaign",this.activeReagents=[],this.activeDailyTwist="",this.bossPhaseBanner="",this.bossPhaseBannerTimer=0;const t=this.buildZenChamber(this.zenActIndex);this.chamber=t,this.act=Et(t.actId),this.stats=ft([]),this.holes=[],this.enemies=[],this.dews=[],this.stitches=[],this.stitchMeta.clear(),this.pulses=[],this.callouts=[],this.bubbles=[],this.trappedEnemyIdsSet.clear(),this.dragTrail=[],this.pendingBubbleChains=[],this.bubbleChainArcs=[],this.silkFilaments=[],this.silkFilamentOwners.clear(),this.solarBeams=[],this.rivalStylus=null,this.vistaPulseTimer=2,this.zenAmbientTimer=1.9,this.zenAmbientBeatCount=0,this.delayedWaves=[],this.microPearls=[],this.boss=null,this.resonance=0,this.overdriveActive=!1,this.overdriveTimer=0,this.rimDanger=0,this.rimIntegrity=1,this.pearls=this.stats.maxPearls,this.onboarding={active:!1,step:4,stepProgress:1,promptTitle:"",promptHint:""},this.fluid.reset(t),this.renderer.applyTheme(de[this.save.activeTheme]),this.renderer.setChamberGeometry(t),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.audio.playMusic(this.act.bgmId),this.setActAmbienceAudio(this.zenActIndex),this.phase="playing",this.fluid.applyPearlWave(0,0,.45,.65),this.spawnPulse(0,0,.52,"#ffe699",.65),this.playTitleArpeggioAudio(0,0),this.notifyUI()}buildZenChamber(e){const t=G(Math.round(e),1,5)-1,s=ie[t]??ie[0],i=["Solar Conservatory","Monsoon Observatory","Borealis Sanctuary","Vermilion Mirage","Solar Eclipse"];return{id:`c${t+1}_1`,actId:s.id,index:t*5+1,chamberInAct:1,name:`Zen · ${i[t]}`,subtitle:"Draw loops to sculpt floating prism bubbles. Tap to chime.",frameShape:"circle",durationSec:9999,gravitySlope:{x:0,y:0},catenoidCurvature:t===3?.16:0,features:[],enemyMix:[],spawnIntervalSec:99,maxEnemies:0,parScore:0,parChain:1,essenceReward:0}}setZenAct(e){const t=G(Math.round(e),1,5);if(this.zenActIndex=t,!this.isZenMode){this.startZen(t);return}const s=this.buildZenChamber(t);this.chamber=s,this.act=Et(s.actId),this.renderer.setChamberGeometry(s),this.vistaPulseTimer=2,this.renderer.previewAct?.(t),this.audio.playMusic(this.act.bgmId),this.setActAmbienceAudio(t),this.fluid.applyPearlWave(0,0,.48,.62),this.spawnPulse(0,0,.56,this.act.accentHex,.72),this.playTitleArpeggioAudio(0,0),this.haptic(8),this.notifyUI()}clearZen(){if(this.isZenMode){for(const e of this.bubbles)this.spawnPulse(e.x,e.y,e.radius+.18,"#ffe699",.55),this.renderer.spawnBurstParticles(e.x,e.y,"#ffd86b",10);this.bubbles=[],this.trappedEnemyIdsSet.clear(),this.dragTrail=[],this.holes=[],this.stitches=[],this.stitchMeta.clear(),this.fluid.reset(this.chamber),this.playTitleArpeggioAudio(.2,.1),this.haptic(8),this.notifyUI()}}setZenAmbient(e){const t=!!e;this.zenAmbient!==t&&(this.zenAmbient=t,this.zenAmbientTimer=.65,this.audio.playSfx("sfx_ui_blade",this.zenAmbient?1.14:.94,.72),this.notifyUI())}isZenAmbient(){return this.zenAmbient}snapPostcard(){this.playShutterAudio(),this.haptic(8);const t=this.renderer.captureCleanPostcard?.()??null;if(t&&typeof document<"u")try{const s=document.createElement("a"),i=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");s.href=t,s.download=`newton-black-${i}.png`,document.body.appendChild(s),s.click(),document.body.removeChild(s)}catch{}return t}openRelics(e=0){this.openAtelier(),this.relicPreviewBoss=G(Math.round(e),0,4),this.relicOrbit={yaw:.35,pitch:.12},this.notifyUI()}setRelicPreview(e){const t=e===null?null:G(Math.round(e),0,4);this.relicPreviewBoss!==t&&(this.relicPreviewBoss=t,this.relicOrbit={yaw:.35,pitch:.12},this.audio.playSfx("sfx_ui_blade",t===null?.96:1.04+t*.04,.72),this.notifyUI())}orbitRelic(e,t){this.relicOrbit.yaw+=e*.012,this.relicOrbit.pitch=G(this.relicOrbit.pitch+t*.009,-.78,.78)}setGyroEnabled(e){const t=!!e;this.gyroEnabled!==t&&(this.gyroEnabled=t,ba(this.gyroEnabled),typeof window<"u"&&(window.removeEventListener("deviceorientation",this.boundOnDeviceOrientation),this.gyroEnabled?window.addEventListener("deviceorientation",this.boundOnDeviceOrientation):(this.gyroTarget.x=0,this.gyroTarget.y=0)),this.notifyUI())}getGyroEnabled(){return this.gyroEnabled}isGyroEnabled(){return this.gyroEnabled}handleDeviceOrientation(e){if(!this.gyroEnabled)return;const t=typeof e.gamma=="number"&&Number.isFinite(e.gamma)?e.gamma:0,s=typeof e.beta=="number"&&Number.isFinite(e.beta)?e.beta:45;this.gyroTarget.x=G(t/36,-1,1)*.22,this.gyroTarget.y=G((s-45)/36,-1,1)*.22}openAtelier(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.previousMenuPhase=this.phase==="title"||this.phase==="atlas"?this.phase:"title",this.previewActIndex=null,this.isZenMode=!1,this.relicPreviewBoss=null,this.bubbles=[],this.trappedEnemyIdsSet.clear(),this.dragTrail=[],this.boss=null,this.holes=[],this.enemies=[],this.dews=[],this.stitches=[],this.stitchMeta.clear(),this.pulses=[],this.callouts=[],this.chamber=re[0],this.act=ie[0],this.fluid.reset(this.chamber),this.renderer.setChamberGeometry(this.chamber),this.renderer.applyTheme(de[this.previewThemeId??this.save.activeTheme]),this.phase="atelier",this.setActAmbienceAudio(1),this.notifyUI()}getActiveAtelierThemeId(){return this.previewThemeId??this.save.activeTheme}openCodex(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.previousMenuPhase=this.phase==="paused"?"paused":"title",this.phase="codex",this.notifyUI()}openSettings(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.previousMenuPhase=this.phase==="paused"?"paused":"title",this.phase="settings",this.notifyUI()}closeOverlay(){if(this.audio.playSfx("sfx_ui_blade"),this.relicPreviewBoss=null,this.previewThemeId&&(this.previewThemeId=null,this.renderer.applyTheme(de[this.save.activeTheme])),this.previewActIndex!==null){this.previewActIndex=null;const e=this.previousMenuPhase==="paused"?this.act.number:1;this.setActAmbienceAudio(e),this.renderer.previewAct?.(e)}this.phase=this.previousMenuPhase==="paused"?"paused":"title",this.notifyUI()}previewTheme(e){this.previewThemeId=e,this.renderer.applyTheme(de[e]),this.audio.playSfx("sfx_ui_blade",1.08,.75),this.notifyUI()}selectTheme(e){const t=de[e];if(!t)return!1;if(this.save.unlockedThemes.includes(e))this.save={...this.save,activeTheme:e};else{if(this.save.essences<t.unlockCost)return!1;this.save={...this.save,essences:this.save.essences-t.unlockCost,unlockedThemes:[...this.save.unlockedThemes,e],activeTheme:e}}return this.previewThemeId=null,fe(this.save),this.renderer.applyTheme(t),window.NewtonAndroid?.syncWallpaperTheme?.(t.id),this.audio.playSfx("sfx_pearl_pop",1.15,.8),this.notifyUI(),!0}updateAudioSettings(e){this.audio.unlock(),this.save=Ma(this.save,e),this.audio.applySettings(this.save.audio),this.notifyUI()}setQualityPreference(e){this.save=Sa(this.save,e),this.renderer.getQualityGovernor().setPreference(e),this.notifyUI()}setHapticsEnabled(e){this.save={...this.save,hapticsEnabled:e},fe(this.save),this.notifyUI()}skipOnboarding(){this.onboarding.active&&(this.clearGuideStitches(),this.onboarding={active:!1,step:4,stepProgress:1,promptTitle:"",promptHint:""},this.save={...this.save,onboardingCompleted:!0},fe(this.save),this.enemies.length===0&&this.spawnEnemy(),this.notifyUI())}resetOnboarding(){this.save={...this.save,onboardingCompleted:!1},fe(this.save),this.notifyUI()}advanceFromVictory(){if(this.audio.playSfx("sfx_ui_blade"),this.mode==="endless"){this.openReagentDraft();return}if(this.mode==="daily"){this.returnToTitle();return}const e=this.chamber.index+1;if(e>re.length){this.openAtlas();return}const t=re[e-1];this.pendingNextChamberId=t.id,t.actId===this.chamber.actId?this.openReagentDraft():(this.activeReagents=[],this.loadChamber(t,!0))}openReagentDraft(){const e=new Set(this.activeReagents),t=Ge.filter(n=>!e.has(n.id));let a=[...t.length>=3?t:Ge].sort(()=>this.rng()-.5).slice(0,3).map(n=>n.id);const o=va(this.activeReagents).filter(n=>!a.includes(n));if(o.length>0&&this.rng()<.68){const n=o[Math.floor(this.rng()*o.length)];n&&(a=[n,a[0],a[1]].sort(()=>this.rng()-.5))}this.draftChoices=a,this.phase="reagent_draft",this.notifyUI()}pickReagent(e){this.audio.playSfx("sfx_pearl_pop",1.18,.9);const t=new Set(ve(this.activeReagents).map(i=>i.id));this.activeReagents.includes(e)||this.activeReagents.push(e),this.stats=ft(this.activeReagents);const s=ve(this.activeReagents).filter(i=>!t.has(i.id));if(this.draftChoices=[],this.mode==="endless"){this.endlessWave+=1;const i=this.buildEndlessChamber(this.endlessWave);this.loadChamber(i,!0)}else if(this.pendingNextChamberId){const i=fs(this.pendingNextChamberId);this.pendingNextChamberId=null,this.loadChamber(i,!1)}else this.phase="playing",this.notifyUI();if(s.length>0){const i=s[0];this.playOverdriveAudio(),this.renderer.spawnBurstParticles(0,0,"#ffd86b",32),this.spawnPulse(0,0,.78,"#ffd86b",1.15),this.spawnCallout(0,.18,`${i.name}!`,"#ffd86b",1.15)}}async checkForUpdates(){try{const e=await fetch("./version.json",{cache:"no-store"});if(!e.ok)return{status:"error",buildId:Ce,message:`LOCAL BUILD • ${Ce}`};const s=(await e.json()).buildId??Ce;if(s<=Ce)return{status:"up_to_date",buildId:Ce,message:`UP TO DATE • BUILD ${Ce}`};if("serviceWorker"in navigator){const i=await navigator.serviceWorker.getRegistrations();await Promise.all(i.map(a=>a.unregister()))}if("caches"in window){const i=await caches.keys();await Promise.all(i.map(a=>caches.delete(a)))}return setTimeout(()=>window.location.reload(),450),{status:"updated",buildId:s,message:`UPDATING TO BUILD ${s}…`}}catch{return{status:"up_to_date",buildId:Ce,message:`UP TO DATE • BUILD ${Ce}`}}}handleKeyDown(e){e.key==="Escape"?this.phase==="playing"?this.pause():this.phase==="paused"?this.resume():(this.phase==="atlas"||this.phase==="atelier"||this.phase==="codex"||this.phase==="settings")&&this.closeOverlay():e.key===" "&&this.phase==="playing"&&(e.preventDefault(),this.fireSurfactantPearl(this.pointerPos.x,this.pointerPos.y))}handlePointerDown(e){if(e.button!==0&&e.pointerType==="mouse")return;this.audio.unlock(),!this.welcomeVoPlayed&&this.phase==="title"&&(this.welcomeVoPlayed=!0,this.audio.playVo("vo_welcome"));const t=this.renderer.screenToArena(e.clientX,e.clientY);if(t){if(this.phase==="title"||this.phase==="atelier"){if(this.pointerDown=!0,this.activePointerId=e.pointerId,this.pointerPos={...t},this.pointerVel={x:0,y:0},this.lastScreenX=e.clientX,this.lastScreenY=e.clientY,this.titleChimeDist=0,this.phase==="atelier"&&this.relicPreviewBoss!==null||Math.hypot(t.x,t.y)>.92)return;const s=["#ffd86b","#7df9ff","#ff9fe5","#fff0b3"],i=s[Math.floor((Math.atan2(t.y,t.x)+Math.PI)/(Math.PI*2)*s.length)%s.length];this.fluid.applyPearlWave(t.x,t.y,.38,.92),this.spawnPulse(t.x,t.y,.48,i,.85),this.spawnPulse(t.x,t.y,.26,"#fff4cc",.65),this.renderer.spawnBurstParticles(t.x,t.y,"#ffd86b",12),this.playTitleArpeggioAudio(t.x,t.y),this.haptic(8);return}this.phase==="playing"&&(e.preventDefault(),this.pointerDown=!0,this.activePointerId=e.pointerId,this.pointerDownTime=performance.now(),this.lastMoveTime=this.pointerDownTime,this.pointerDownPos={...t},this.pointerPos={...t},this.pointerVel={x:0,y:0},this.lastScreenX=e.clientX,this.lastScreenY=e.clientY,this.pointerTravel=0,this.dragCarveDist=0,this.dragDidStitch=!1,this.dragDidCarve=!1,this.dragTrail=[{x:t.x,y:t.y}],this.lassoShimmerStep=0,this.lassoShimmerDist=0)}}handlePointerMove(e){if(!this.pointerDown||e.pointerId!==this.activePointerId)return;const t=this.renderer.screenToArena(e.clientX,e.clientY);if(!t)return;const s=this.pointerPos,i=t.x-s.x,a=t.y-s.y,o=Math.hypot(i,a);if(o<.001)return;const n=performance.now(),r=Math.max(.008,(n-this.lastMoveTime)/1e3);this.lastMoveTime=n;const l=o/r,c=n-this.pointerDownTime;if(this.pointerPos={...t},this.pointerVel={x:i,y:a},this.pointerTravel+=o,this.phase==="title"||this.phase==="atelier"){if(this.phase==="atelier"&&this.relicPreviewBoss!==null){const C=e.clientX-this.lastScreenX,P=e.clientY-this.lastScreenY;this.lastScreenX=e.clientX,this.lastScreenY=e.clientY,this.orbitRelic(C,P);return}if(Math.hypot(t.x,t.y)>.92){this.audio.setDragHum(!1,0,350);return}this.fluid.applyStylusStroke(t.x,t.y,i,a,1.4,.2),this.titleChimeDist+=o,this.titleChimeDist>=.13&&(this.titleChimeDist=0,this.playTitleChimeAudio(t.x,t.y,G(.5+o*6,.5,.88)),this.spawnPulse(t.x,t.y,.24,"#ffd86b",.5),this.renderer.spawnBurstParticles(t.x,t.y,"#fff0b3",4));const w=this.fluid.sampleThicknessNm(t.x,t.y);this.audio.setDragHum(!0,G(o*14,.1,.58),w);return}if(this.phase!=="playing")return;e.preventDefault();const h=this.dragTrail[this.dragTrail.length-1];if((!h||Math.hypot(t.x-h.x,t.y-h.y)>=.04)&&(this.dragTrail.push({x:t.x,y:t.y}),this.dragTrail.length>42&&this.dragTrail.shift()),!this.onboarding.active&&Yt(this.dragTrail)&&(this.lassoShimmerDist+=o,this.lassoShimmerDist>=.11&&(this.lassoShimmerDist=0,this.playLassoShimmerAudio(G(this.lassoShimmerStep/7,0,1),t.x),this.lassoShimmerStep=Math.min(7,this.lassoShimmerStep+1))),this.isZenMode){if(Math.hypot(t.x,t.y)>.94){this.audio.setDragHum(!1,0,350);return}this.fluid.applyStylusStroke(t.x,t.y,i,a,1.35,.14),this.titleChimeDist+=o,this.titleChimeDist>=.14&&(this.titleChimeDist=0,this.playTitleChimeAudio(t.x,t.y,G(.48+o*5,.48,.85)),this.spawnPulse(t.x,t.y,.22,this.act.accentHex,.48)),o>.015&&l>1.35&&this.trySlashBubbles(s,t),this.tryCloseBubbleLasso();const w=this.fluid.sampleThicknessNm(t.x,t.y);this.audio.setDragHum(!0,G(o*16,.12,.65),w);return}if(o>.01&&(this.trySlashStitch(s,t,o),this.trySlashActInteractions(s,t),(l>1.35||this.dragDidStitch)&&this.trySlashBubbles(s,t)),!this.onboarding.active&&!this.dragDidStitch&&this.tryCloseBubbleLasso()){const w=this.fluid.sampleThicknessNm(t.x,t.y);this.audio.setDragHum(!0,G(o*18,.14,.85),w);return}const u=this.onboarding.active&&this.onboarding.step===0,d=!u&&(this.dragDidStitch||c<240&&l>1.85),f=this.stats.thermalShield&&this.isNearFeatureKind(t.x,t.y,"molten_vent",1.3)?1.35:1,v=u?1.55:1,m=d||this.dragDidCarve?0:this.stats.wakeDrainEfficiency*v;this.fluid.applyStylusStroke(t.x,t.y,i,a,this.stats.crestPushPower*f,m);const p=i/o,y=a/o,b=.25+this.stats.goldWaveSpeedBonus*.09,x=(1.85+o*18)*this.stats.crestPushPower*f;for(const w of this.enemies){const C=w.x-t.x,P=w.y-t.y,L=Math.hypot(C,P);if(L<b){const O=(C*p+P*y)/(L+.05),D=(1-L/b)*(O>-.2?1.05:.48),R=this.stats.pinGravityPull>0&&this.isNearFeatureKind(w.x,w.y,"pin",2.2)?1.45:1;w.vx+=p*x*D*R*.48,w.vy+=y*x*D*R*.48}}this.boss&&this.boss.def.id==="boss_lung"&&this.boss.domeRadius>.14&&Math.hypot(t.x-this.boss.x,t.y-this.boss.y)<this.boss.domeRadius+.14&&(this.boss.domeRadius=Math.max(.12,this.boss.domeRadius-o*.52*this.stats.crestPushPower));const S=.3+this.stats.goldWaveSpeedBonus*.24;for(let w=this.dews.length-1;w>=0;w--){const C=this.dews[w],P=Math.hypot(C.x-t.x,C.y-t.y);if(P<.135)this.collectDew(w);else if(P<S){const L=this.fluid.sampleThicknessNm(C.x,C.y),O=L>=200&&L<=475?1.55:1,D=(.55+this.stats.goldWaveSpeedBonus*1.15)*(1-P/S)*O;C.vx+=(t.x-C.x)/(P+.01)*D*4.4,C.vy+=(t.y-C.y)/(P+.01)*D*4.4}}if(u){if(this.onboardingDragDist+=o,this.onboarding.stepProgress=G(this.onboardingDragDist/.26,0,1),Math.random()<.4&&this.renderer.spawnBurstParticles(t.x-p*.05,t.y-y*.05,"#dceeff",3),this.onboardingDragDist>=.26){const w=t.x-p*.08,C=t.y-y*.08,P=Math.hypot(w,C),L=P>.36?.36/P:1,O=w*L,D=C*L;this.fluid.applyHoleVoid(O,D,.068,!1);const R=this.trySpawnMetastableHole(O,D,.065,.85);this.dragDidCarve=!0,this.wakeCarveCooldown=1.05,this.lastCarvePos={x:O,y:D},R&&(this.spawnPulse(O,D,.26,"#e2f1ff",.85),this.renderer.spawnBurstParticles(O,D,"#ffffff",16),this.spawnCallout(O,D+.1,"TRAP CARVED!","#e2f1ff",1.08)),this.advanceOnboarding(1)}this.hudDirty=!0}else if(!this.onboarding.active){const w=Math.hypot(t.x-this.lastCarvePos.x,t.y-this.lastCarvePos.y),C=this.overdriveActive?.36:.58,P=this.dragDidCarve&&this.wakeCarveCooldown<=0&&w>=C;if(!d&&!this.dragDidStitch&&(!this.dragDidCarve||P)&&this.wakeCarveCooldown<=0){this.dragCarveDist+=o;const L=t.x-p*.085,O=t.y-y*.085,D=this.fluid.sampleThicknessNm(L,O),R=(this.overdriveActive?165:128)+(this.stats.wakeDrainEfficiency-1)*50,k=(this.overdriveActive?.19:.28)/Math.max(.65,this.stats.wakeDrainEfficiency),_=c>=(this.overdriveActive?70:95)&&this.pointerTravel>=(this.overdriveActive?.17:.22),A=D<R&&_,E=this.dragCarveDist>=k&&c>=(this.overdriveActive?80:110);(A||E)&&Math.hypot(L,O)<.72&&(this.fluid.applyHoleVoid(L,O,.062,!1),this.trySpawnMetastableHole(L,O,.058)&&(this.renderer.spawnBurstParticles(L,O,this.overdriveActive?"#ffd86b":"#d9eeff",10),this.dragDidCarve=!0,this.wakeCarveCooldown=this.overdriveActive?.44:.92,this.dragCarveDist=0,this.lastCarvePos={x:L,y:O}))}}const M=this.fluid.sampleThicknessNm(t.x,t.y);this.audio.setDragHum(!0,G(o*20,.14,1),M)}handlePointerUp(e){if(!this.pointerDown||e.pointerId!==this.activePointerId||(this.pointerDown=!1,this.activePointerId=null,this.dragTrail=[],this.audio.setDragHum(!1,0,350),this.phase!=="playing"))return;const t=performance.now()-this.pointerDownTime,s=this.onboarding.active&&this.onboarding.step===3?.14:.115,i=this.onboarding.active&&this.onboarding.step===3?340:290;if(t<i&&this.pointerTravel<s&&!this.dragDidStitch){if(this.tryTapBubble(this.pointerDownPos.x,this.pointerDownPos.y))return;if(this.isZenMode){if(Math.hypot(this.pointerDownPos.x,this.pointerDownPos.y)>.94)return;this.fluid.applyPearlWave(this.pointerDownPos.x,this.pointerDownPos.y,.48,.92),this.spawnPulse(this.pointerDownPos.x,this.pointerDownPos.y,.56,this.act.accentHex,.85),this.spawnPulse(this.pointerDownPos.x,this.pointerDownPos.y,.3,"#fff4cc",.65),this.renderer.spawnBurstParticles(this.pointerDownPos.x,this.pointerDownPos.y,"#ffd86b",16),this.playTitleArpeggioAudio(this.pointerDownPos.x,this.pointerDownPos.y),this.haptic(8);return}if(this.onboarding.active&&this.onboarding.step===0){this.spawnCallout(0,.16,"DRAG TO CARVE!","#ffe184",1.02),this.onboardingPulseTimer=.05;return}if(this.onboarding.active&&this.onboarding.step===1){this.spawnCallout(0,.16,"WATCH IT POP!","#e2f1ff",1),this.onboardingPulseTimer=.05;return}if(this.onboarding.active&&this.onboarding.step===2){this.spawnCallout(0,.16,"SWIPE ACROSS HOLE!","#ffd166",1.02),this.onboardingPulseTimer=.05;return}this.fireSurfactantPearl(this.pointerDownPos.x,this.pointerDownPos.y)}else this.onboarding.active&&this.onboarding.step===3&&this.pointerTravel>=s&&(this.spawnCallout(0,.16,"TAP ONCE!","#ff8fe8",1.04),this.onboardingPulseTimer=.05)}tryCloseBubbleLasso(){const e=this.isZenMode?6:4;if(this.bubbles.length>=e)return!1;const t=ua(this.dragTrail,.28,.045);if(!t)return!1;const s=[];let i=!1;if(!this.isZenMode){for(let a=this.broodEggs.length-1;a>=0;a--){const o=this.broodEggs[a],n=ys(o.x,o.y,t.polygon),r=Math.hypot(o.x-t.cx,o.y-t.cy)<=t.radius+.08;(n||r)&&(this.crushBroodEgg(a),i=!0)}for(const a of this.enemies){if(this.trappedEnemyIdsSet.has(a.id))continue;const o=ys(a.x,a.y,t.polygon),n=Math.hypot(a.x-t.cx,a.y-t.cy)<=t.radius+a.radius*.65;(o||n)&&s.push(a.id)}if(s.length===0)return i?(this.dragTrail=[],this.dragDidCarve=!0,this.dragDidStitch=!0,!0):!1}return this.spawnBubbleCage(t.cx,t.cy,t.radius,s)!==null}spawnBubbleCage(e,t,s,i){const a=G(e,-.72,.72),o=G(t,-.72,.72),n=G(s,.14,.38);for(const c of i)this.trappedEnemyIdsSet.add(c);const r={id:this.nextEntityId++,x:a,y:o,altitude:.04,radius:n,age:0,maxLife:this.isZenMode?16:5.4,trappedEnemyIds:[...i],hue:((this.act.number-1)*.19+this.bubbles.length*.17)%1,popping:!1};return this.bubbles.push(r),this.dragTrail=[],this.dragDidCarve=!0,this.dragDidStitch=!0,this.fluid.applyWaveRipple(a,o,n+.14,1.55),this.fluid.applyHealPatch(a,o,n+.12,115),this.renderer.injectBubbleLift?.(a,o,n),this.spawnPulse(a,o,n+.22,"#7df9ff",.92),this.renderer.spawnBurstParticles(a,o,"#a8e8ff",16),this.playBubbleInflateAudio(n,a),this.haptic(12),!this.isZenMode&&i.length>0&&this.spawnCallout(a,o+.12,`CAGED ×${i.length}!`,"#7df9ff",1.06),this.hudDirty=!0,r}tryTapBubble(e,t){let s=-1,i=1/0;for(let a=0;a<this.bubbles.length;a++){const o=this.bubbles[a];if(!o||o.popping)continue;const n=Math.hypot(o.x-e,o.y-t);n<=o.radius+.18&&n<i&&(i=n,s=a)}return s<0?!1:(this.popBubble(s,"tap"),!0)}trySlashBubbles(e,t){let s=!1;for(let i=this.bubbles.length-1;i>=0;i--){const a=this.bubbles[i];if(!a||a.popping||a.age<.22||a.altitude<.22)continue;ce(e.x,e.y,t.x,t.y,a.x,a.y)<=a.radius+.09&&(this.dragDidStitch=!0,this.popBubble(i,"slash",Math.atan2(t.y-e.y,t.x-e.x)),s=!0)}return s}popBubble(e,t,s=.4,i=0,a=0){const o=this.bubbles[e];if(!o)return;o.popping=!0,this.bubbles.splice(e,1);const n=o.trappedEnemyIds;for(const m of n)this.trappedEnemyIdsSet.delete(m);if(t!=="expire"){const m=da(o,this.bubbles,.72),p=a+Math.max(1,n.length);for(let y=0;y<m.length;y++){const b=m[y];this.pendingBubbleChains.some(x=>x.bubbleId===b.id)||this.pendingBubbleChains.push({bubbleId:b.id,timer:(y+1)*.12,originX:o.x,originY:o.y,originZ:o.altitude,step:i+y+1,trappedTotal:p,trigger:t})}}if(this.isZenMode||t==="expire"){this.fluid.applyPearlWave(o.x,o.y,o.radius+.28,.65),this.spawnPulse(o.x,o.y,o.radius+.34,"#7df9ff",.78),this.spawnPulse(o.x,o.y,o.radius+.16,"#ffd86b",.65),this.renderer.spawnBurstParticles(o.x,o.y,"#7df9ff",18),this.renderer.spawnBurstParticles(o.x,o.y,"#ffd86b",14),t!=="expire"?(i>0?this.playBubbleChainAudio(i,2,o.x):t==="slash"?this.playAirSutureAudio(o.x):this.playBubblePopAudio(2,o.x),this.haptic(i>0||t==="slash"?18:12)):this.playTitleChimeAudio(o.x,o.y,.65),this.hudDirty=!0;return}let r=0,l=0;for(const m of n){const p=this.enemies.findIndex(y=>y.id===m);if(p>=0){const y=this.enemies[p];this.enemies.splice(p,1),this.enemyTelegraphed.delete(y.id),this.frozenEnemies.delete(y.id),this.shredsTotal+=1,r+=1,y.ecologyRole==="mimic"&&(l+=1,this.spawnDewAt(y.x+.08,y.y-.06),this.spawnDewAt(y.x-.08,y.y+.06))}}l>0&&(this.earnedEssences+=45*l,this.score+=Math.round(450*l*this.stats.shredScoreMultiplier));const c=Math.max(1,r),h=a+c;if(i>0)for(let m=this.holes.length-1;m>=0;m--){const p=this.holes[m];p&&Math.hypot(p.x-o.x,p.y-o.y)<=.42+o.radius&&(this.fluid.applyHealPatch(p.x,p.y,p.radius+.2,this.stats.stitchHealAmount),this.holes.splice(m,1),this.stitchesTotal+=1)}this.shredStreak+=c;const u=this.shredStreak>=9?5:this.shredStreak>=6?4:this.shredStreak>=4?3:this.shredStreak>=2?2:1;this.chain=Math.max(this.chain,u),this.bestChainInRun=Math.max(this.bestChainInRun,this.chain),this.chainDecayTimer=2.8,this.chainBloom=Math.min(1,.68+c*.12+i*.1);const d=i>0?620*(i+1):t==="tap"?520:440,f=this.overdriveActive?1.5:1,v=Math.round(d*c*c*this.stats.shredScoreMultiplier*f);if(this.score+=v,this.pearlCharge=Math.min(1,this.pearlCharge+.35*c),this.checkPearlRefill(),this.addResonance(i>0?.32:t==="tap"?.36:.3),this.hitstopTimer=Math.max(this.hitstopTimer,t==="tap"?.052:.044),this.hitstopFlash=1,this.cameraPunch=Math.max(this.cameraPunch,t==="tap"?.92:.84),this.shakeAmount=Math.min(1,this.shakeAmount+.62),this.fluid.applyPearlWave(o.x,o.y,o.radius+.38,1.25),this.spawnPulse(o.x,o.y,o.radius+.44,"#ffd86b",1.32),this.spawnPulse(o.x,o.y,o.radius+.28,"#7df9ff",1.15),this.renderer.spawnBurstParticles(o.x,o.y,"#ffd86b",20),this.renderer.spawnBurstParticles(o.x,o.y,"#7df9ff",18),this.renderer.spawnBurstParticles(o.x,o.y,"#ff8fe8",14),i>0)this.playBubbleChainAudio(i,h,o.x),this.haptic(24),this.spawnCallout(o.x,o.y+.16,`CHAIN CAGE ×${h}! +${v}`,"#ff8fe8",1.22);else if(t==="slash"){const m=Math.max(.22,o.radius*1.45),p=this.nextEntityId++;this.stitches.push({id:p,x1:o.x-Math.cos(s)*m,y1:o.y-Math.sin(s)*m,x2:o.x+Math.cos(s)*m,y2:o.y+Math.sin(s)*m,life:.52,maxLife:.52,isTesla:!1}),this.stitchMeta.set(p,{cx:o.x,cy:o.y,angle:s,baseSpan:m,isGuide:!1}),this.playAirSutureAudio(o.x),this.haptic(18),this.spawnCallout(o.x,o.y+.14,`AIR SUTURE! +${v}`,"#7df9ff",1.18)}else this.playBubblePopAudio(c,o.x),this.haptic(24),this.spawnCallout(o.x,o.y+.14,`PRISM CAGE ×${c}! +${v}`,"#ffd86b",1.2);this.hudDirty=!0}updateBubbles(e){for(let t=this.bubbleChainArcs.length-1;t>=0;t--){const s=this.bubbleChainArcs[t];s.life-=e,s.life<=0&&this.bubbleChainArcs.splice(t,1)}for(let t=this.pendingBubbleChains.length-1;t>=0;t--){const s=this.pendingBubbleChains[t];if(s.timer-=e,s.timer<=0){this.pendingBubbleChains.splice(t,1);const i=this.bubbles.findIndex(a=>a.id===s.bubbleId&&!a.popping);if(i>=0){const a=this.bubbles[i];this.bubbleChainArcs.push({x1:s.originX,y1:s.originY,z1:s.originZ,x2:a.x,y2:a.y,z2:a.altitude,life:.48,maxLife:.48}),this.popBubble(i,s.trigger,.4,s.step,s.trappedTotal)}}}for(let t=this.bubbles.length-1;t>=0;t--){const s=this.bubbles[t];if(!s)continue;s.age+=e;const i=.85+Math.sin(this.simTime*2.6+s.id*1.7)*.04;s.altitude+=(i-s.altitude)*Math.min(1,e*3.8),s.x*=1-e*.05,s.y*=1-e*.05;const a=s.trappedEnemyIds.length;for(let o=0;o<a;o++){const n=s.trappedEnemyIds[o],r=this.enemies.find(h=>h.id===n);if(!r)continue;const l=this.simTime*2.4+o/Math.max(1,a)*Math.PI*2,c=a>1?s.radius*.34:0;r.x=s.x+Math.cos(l)*c,r.y=s.y+Math.sin(l)*c,r.vx=0,r.vy=0,r.stunTimer=.5,r.phase+=e*4.5}s.age>=s.maxLife&&this.popBubble(t,"expire")}}trySpawnMetastableHole(e,t,s=.058,i){if(Math.hypot(e,t)>.76)return null;const a=this.chamber.index<=5?3:4,o=this.overdriveActive?a+1:a;if(this.holes.length>=o)return null;for(const l of this.holes)if(Math.hypot(l.x-e,l.y-t)<l.radius+s+.26)return null;const n=i??Math.max(.85,this.stats.metaDurationSec*.78),r={id:this.nextEntityId++,x:e,y:t,radius:s,state:"metastable",metaTimer:n,metaDuration:n,age:0,kills:0,dangerRatio:0};return this.holes.push(r),this.playSfxSpatial("sfx_meta_crackle",1.02,.88,e),this.haptic(8),r}trySlashStitch(e,t,s){const i=this.onboarding.active&&this.onboarding.step===2?.09:0,a=.13+this.stats.stitchRadiusBonus*.24+i;for(let o=this.holes.length-1;o>=0&&this.holes.length!==0;o--){const n=this.holes[o];if(!n||this.onboarding.active&&this.onboarding.step===1||!(n.state==="ruptured"||n.age>.3||this.onboarding.active&&this.onboarding.step===2))continue;if(ce(e.x,e.y,t.x,t.y,n.x,n.y)<=n.radius+a&&s>=.01){if(this.weldHoleShut(o,e,t),this.dragDidStitch=!0,this.dragCarveDist=0,this.holes.length===0)break;o=Math.min(o,this.holes.length)}}}weldHoleShut(e,t,s){const i=this.holes[e];if(!i)return;this.holes.splice(e,1),this.stitchesTotal+=1,this.onboarding.active&&this.onboarding.step===2&&this.clearGuideStitches();const a=Math.atan2(s.y-t.y,s.x-t.x),o=Math.max(.18,i.radius*1.72),n=this.nextEntityId++;this.stitches.push({id:n,x1:i.x-Math.cos(a)*o*1.24,y1:i.y-Math.sin(a)*o*1.24,x2:i.x+Math.cos(a)*o*1.24,y2:i.y+Math.sin(a)*o*1.24,life:.46,maxLife:.46,isTesla:!1}),this.stitchMeta.set(n,{cx:i.x,cy:i.y,angle:a,baseSpan:o,isGuide:!1});const r=i.dangerRatio>=.48,l=r||i.dangerRatio>=.32||i.radius>=.24||i.kills>=1&&i.radius>=.19,c=r?1.35:1,h=this.overdriveActive?1.5:1;if(this.fluid.applyHealPatch(i.x,i.y,i.radius+.22*c,this.stats.stitchHealAmount),l){this.clutchWeldsTotal+=1,this.tiltRecoil.x=G(this.tiltRecoil.x+i.x*(r?.38:.28),-.4,.4),this.tiltRecoil.y=G(this.tiltRecoil.y+i.y*(r?.38:.28),-.4,.4),this.hitstopTimer=Math.max(this.hitstopTimer,r?.045:.038),this.hitstopFlash=1,this.cameraPunch=Math.max(this.cameraPunch,r?.96:.88),this.shakeAmount=Math.min(1,this.shakeAmount+(r?.86:.74)),this.fluid.applyPearlWave(i.x,i.y,.62*c,r?1.55:1.35),this.spawnPulse(i.x,i.y,.74*c,"#ffd86b",r?1.48:1.35),this.spawnPulse(i.x,i.y,.48*c,"#ffffff",1.18),this.renderer.spawnBurstParticles(i.x,i.y,"#ffd86b",r?42:32),this.renderer.spawnBurstParticles(i.x,i.y,"#ffffff",r?20:14),this.playSfxSpatial("sfx_stitch_weld",r?1.38:1.24,1,i.x),r?this.playBrinkAudio(i.x):this.playClutchAudio(i.x),this.haptic(r?24:18);const m=.54*c;for(const p of this.enemies){const y=p.x-i.x,b=p.y-i.y,x=Math.hypot(y,b);if(x<m){const S=1-x/m,M=1/Math.max(.01,x);p.vx+=y*M*(2.6*S),p.vy+=b*M*(2.6*S),p.stunTimer=Math.max(p.stunTimer,1.25*S),p.armorShield>0&&(p.armorShield=0,this.renderer.spawnBurstParticles(p.x,p.y,"#63e8ff",14))}}this.boss&&Math.hypot(this.boss.x-i.x,this.boss.y-i.y)<.64*c&&this.damageBoss(r?190:135,r?"BRINK BLAST":"CLUTCH BLAST"),this.addResonance(r?.52:.38)}else this.spawnPulse(i.x,i.y,i.radius+.24,"#f4b572",.65),this.renderer.spawnBurstParticles(i.x,i.y,"#ffbe6b",18),this.renderer.spawnBurstParticles(i.x,i.y,"#ffffff",8),this.playStitchAudio(!1,i.radius,i.x),this.haptic(12),this.cameraPunch=Math.max(this.cameraPunch,.22),this.shakeAmount=Math.min(1,this.shakeAmount+.14),this.addResonance(.1);const u=this.act.number===1&&this.focalSpot!==null&&Math.hypot(i.x-this.focalSpot.x,i.y-this.focalSpot.y)<=this.focalSpot.radius+i.radius*.65,d=u?2:1,v=Math.round((r?1100:l?620:240)*this.stats.shredScoreMultiplier*h*d);if(this.score+=v,this.pearlCharge=Math.min(1,this.pearlCharge+(r?.72:l?.55:.24)+(u?.3:0)),this.checkPearlRefill(),r?this.spawnCallout(i.x,i.y+.08,`BRINK WELD ×3 +${v}`,"#ffe680",1.16):u?(this.spawnPulse(i.x,i.y,.52,"#ffe066",1.1),this.renderer.spawnBurstParticles(i.x,i.y,"#ffe066",20),this.spawnCallout(i.x,i.y+.08,`2× SOLAR SCORCH +${v}`,"#ffe066",1.14)):this.spawnCallout(i.x,i.y,l?`CLUTCH WELD +${v}`:`SEALED +${v}`,l?"#ffd86b":"#f3b178",l?1.15:.95),this.act.number===3&&!this.onboarding.active){let m=!1;for(const p of this.enemies)Math.hypot(p.x-i.x,p.y-i.y)<=i.radius+.44&&(this.frozenEnemies.set(p.id,3.2),p.stunTimer=Math.max(p.stunTimer,3.2),p.vx*=.15,p.vy*=.15,this.renderer.spawnBurstParticles(p.x,p.y,"#7df9ff",12),m=!0);m&&(this.spawnPulse(i.x,i.y,i.radius+.42,"#7df9ff",.95),this.spawnCallout(i.x,i.y+.14,"CRYO FREEZE!","#7df9ff",1.05))}this.overdriveActive&&!this.onboarding.active&&(this.queueZoneCascade(i.x,i.y,l?680:380,"#ffd86b"),this.triggerPrismZoneChainLink(i.x,i.y)),this.stats.stitchLightningDamage>0&&this.fireTeslaStitchArcs(i.x,i.y,this.stats.stitchLightningDamage),this.stats.zeroPointSurge&&(i.state==="ruptured"||i.radius>=.14)&&(this.detonatePearlWaveAt(i.x,i.y,.48*this.stats.pearlRadiusScale,1.15,"#ffe184",!1),this.spawnCallout(i.x,i.y+.08,"ZERO-POINT!","#ffe184",1.15)),this.onboarding.active||this.tryTriggerDoubleSuture(i.x,i.y,a,c),this.onboarding.active&&this.onboarding.step===2&&this.advanceOnboarding(3),this.hudDirty=!0}tryTriggerDoubleSuture(e,t,s,i=1){let a=null,o=null,n=-1,r=.88*i;for(let y=0;y<this.holes.length;y++){const b=this.holes[y];if(!b)continue;const x=Math.hypot(b.x-e,b.y-t);x>.12&&x<r&&(r=x,a=b.x,o=b.y,n=y)}if(a===null){let y=.78*i;for(const b of this.chamber.features){if(b.kind!=="pin")continue;const x=Math.hypot(b.x-e,b.y-t);x>.14&&x<y&&(y=x,a=b.x,o=b.y)}}if(a===null||o===null)return;if(n>=0&&this.holes[n]){const y=this.holes[n];this.holes.splice(n,1),this.stitchesTotal+=1,this.fluid.applyHealPatch(y.x,y.y,y.radius+.18,this.stats.stitchHealAmount),this.renderer.spawnBurstParticles(y.x,y.y,"#ffd86b",18)}const l=(e+a)*.5,c=(t+o)*.5,h=Math.hypot(a-e,o-t),u=Math.atan2(o-t,a-e)||s,d=this.nextEntityId++;this.stitches.push({id:d,x1:e,y1:t,x2:a,y2:o,life:.62,maxLife:.62,isTesla:!1}),this.stitchMeta.set(d,{cx:l,cy:c,angle:u,baseSpan:h*.5,isGuide:!1}),this.fluid.applyWaveRipple(l,c,.24,1.9),this.spawnPulse(l,c,.42,"#ffd86b",1.1),this.renderer.spawnBurstParticles(l,c,"#ffd86b",22),this.playSutureAudio(l),this.hitstopTimer=Math.max(this.hitstopTimer,.036),this.hitstopFlash=Math.max(this.hitstopFlash,.92),this.cameraPunch=Math.max(this.cameraPunch,.76),this.tiltRecoil.x=G(this.tiltRecoil.x+l*.3,-.4,.4),this.tiltRecoil.y=G(this.tiltRecoil.y+c*.3,-.4,.4),this.haptic(18);let f=0;for(let y=this.enemies.length-1;y>=0;y--){const b=this.enemies[y];if(!b)continue;ce(e,t,a,o,b.x,b.y)<=b.radius+.095&&(b.armorShield=0,f+=1,this.shredEnemy(b,"#ffd86b","SUTURE"))}this.boss&&ce(e,t,a,o,this.boss.x,this.boss.y)<=.24&&this.damageBoss(145,"SUTURE SLICE");const v=ve(this.activeReagents).some(y=>y.id==="suture_harmony"),m=v?1.35:1,p=Math.round((420+f*160)*this.stats.shredScoreMultiplier*m);this.score+=p,this.addResonance(.28),this.spawnCallout(l,c+.08,v?`SUTURE HARMONY +${p}`:`DOUBLE SUTURE +${p}`,"#ffd86b",1.15)}fireTeslaStitchArcs(e,t,s){const i=this.enemies.map(o=>({enemy:o,dist:Math.hypot(o.x-e,o.y-t)})).filter(o=>o.dist<.68).sort((o,n)=>o.dist-n.dist).slice(0,3);let a=!1;for(const o of i)a=!0,this.stitches.push({id:this.nextEntityId++,x1:e,y1:t,x2:o.enemy.x,y2:o.enemy.y,life:.34,maxLife:.34,isTesla:!0}),o.enemy.armorShield=0,o.enemy.hp-=s,o.enemy.stunTimer=Math.max(o.enemy.stunTimer,.8),this.renderer.spawnBurstParticles(o.enemy.x,o.enemy.y,"#9be8ff",12),o.enemy.hp<=0&&this.shredEnemy(o.enemy,"#9be8ff","TESLA");this.boss&&Math.hypot(this.boss.x-e,this.boss.y-t)<.78&&(a=!0,this.stitches.push({id:this.nextEntityId++,x1:e,y1:t,x2:this.boss.x,y2:this.boss.y,life:.38,maxLife:.38,isTesla:!0}),this.damageBoss(s*1.4,"TESLA ARC")),a&&this.playSfxSpatial("sfx_tesla_arc",1.05,.92,e)}fireSurfactantPearl(e,t){if(this.pearls<=0){this.spawnCallout(e,t,"RECHARGING PEARL","#d4b8ff",.82);return}this.pearls-=1;const s=this.onboarding.active&&this.onboarding.step===3,i=(s?.62:.46)*this.stats.pearlRadiusScale,a=s?1.3:1.05;if(this.detonatePearlWaveAt(e,t,i,a,"#ff8fe8",!0),s&&(this.spawnPulse(e,t,i*1.15,"#63e8ff",1.05),this.cameraPunch=Math.max(this.cameraPunch,.42),this.shakeAmount=Math.min(1,this.shakeAmount+.3),this.playSubThumpAudio(.7,118)),this.stats.pearlDoubleWave&&this.delayedWaves.push({x:e,y:t,timer:.25,radius:i*1.08,strength:.92,colorHex:"#63e8ff"}),this.stats.prismRicochetCount>0){const o=this.stats.prismRicochetCount;for(let n=0;n<o;n++){const r=n/o*Math.PI*2+this.simTime;this.microPearls.push({x:e,y:t,vx:Math.cos(r)*1.15,vy:Math.sin(r)*1.15,bouncesLeft:2,life:1.9})}}s&&this.advanceOnboarding(4),this.hudDirty=!0}detonatePearlWaveAt(e,t,s,i,a,o){this.fluid.applyPearlWave(e,t,s,i),this.spawnPulse(e,t,s,a,i),this.renderer.spawnBurstParticles(e,t,a,20),this.renderer.spawnBurstParticles(e,t,"#8ceeff",10),o&&(this.playSfxSpatial("sfx_pearl_pop",1,.98,e),this.haptic(8));for(const n of this.enemies){const r=n.x-e,l=n.y-t,c=Math.hypot(r,l);if(c<s+.12){const h=1-c/(s+.12),u=c>.001?r/c:1,d=c>.001?l/c:0;n.vx+=u*(2.25*h*i),n.vy+=d*(2.25*h*i),n.stunTimer=Math.max(n.stunTimer,1.05*h),n.armorShield>0&&(n.armorShield=0,this.spawnCallout(n.x,n.y,"SHIELD BROKEN!","#63e8ff",.98),this.renderer.spawnBurstParticles(n.x,n.y,"#63e8ff",16))}}for(let n=this.holes.length-1;n>=0&&this.holes.length!==0;n--){const r=this.holes[n];if(!r)continue;Math.hypot(r.x-e,r.y-t)<s&&(r.state==="metastable"?r.metaTimer=Math.min(r.metaDuration+.5,r.metaTimer+.55):r.radius=Math.max(.05,r.radius*.82))}if(this.boss){if(this.boss.def.id==="boss_helios"&&this.solarBeams.length>0&&this.solarDeflectCooldown<=0)for(const r of this.solarBeams){const l=Math.cos(r.angle)*.92,c=Math.sin(r.angle)*.92;if(ce(this.boss.x,this.boss.y,l,c,e,t)<=s+.08){this.triggerSolarDeflect(e,t);break}}Math.hypot(this.boss.x-e,this.boss.y-t)<s+.22&&(this.bossTelegraphed?this.triggerBossCounterSlice(this.boss):this.boss.def.id==="boss_helios"?(this.boss.vulnerableTimer=3.8,this.damageBoss(95,"REFRACT CRACK")):this.boss.def.id==="boss_lung"?(this.boss.domeRadius=Math.max(.12,this.boss.domeRadius-.15),this.damageBoss(80,"PRESSURE VENT")):this.damageBoss(55,"PEARL WAVE"))}}collectDew(e){const t=this.dews[e];this.dews.splice(e,1);const s=this.overdriveActive?2:1,i=this.stats.shredScoreMultiplier*(1+this.stats.goldWaveSpeedBonus)*s,a=Math.round(t.value*i);if(this.score+=a,this.pearlCharge=Math.min(1,this.pearlCharge+.38),this.checkPearlRefill(),this.addResonance(.07),this.fluid.applyHealPatch(t.x,t.y,.17,105),this.spawnPulse(t.x,t.y,.18,"#ffe184",.55),this.renderer.spawnBurstParticles(t.x,t.y,"#ffe184",14),this.playSfxSpatial("sfx_pearl_pop",1.42,.68,t.x),this.haptic(8),this.spawnCallout(t.x,t.y,`DEW +${a}`,"#ffe184",.9),this.stats.dewExplodeRadius>0){this.spawnPulse(t.x,t.y,this.stats.dewExplodeRadius,"#ffe66d",.85);for(const o of this.enemies)Math.hypot(o.x-t.x,o.y-t.y)<this.stats.dewExplodeRadius&&(o.stunTimer=Math.max(o.stunTimer,1.4),o.hp-=45,o.hp<=0&&this.shredEnemy(o,"#ffe66d","DEW BLAST"))}this.hudDirty=!0}checkPearlRefill(){for(;this.pearlCharge>=1&&this.pearls<this.stats.maxPearls;)this.pearlCharge-=1,this.pearls+=1;this.pearls>=this.stats.maxPearls&&(this.pearlCharge=0)}stepFrame(e){const t=e*1e3,s=G(e,.001,.05);this.renderer.getQualityGovernor().recordFrame(t);const i=Math.min(1,s*6);if(this.gyroTilt.x+=((this.gyroEnabled?this.gyroTarget.x:0)-this.gyroTilt.x)*i,this.gyroTilt.y+=((this.gyroEnabled?this.gyroTarget.y:0)-this.gyroTilt.y)*i,this.vistaPulseTimer=Math.max(0,this.vistaPulseTimer-s),this.phase==="title"||this.phase==="atlas"||this.phase==="atelier"||this.phase==="codex"||this.phase==="settings"){this.simTime+=s,this.phase==="atelier"&&this.relicPreviewBoss!==null&&!this.pointerDown&&(this.relicOrbit.yaw+=s*.42);const d=this.pointerDown?this.pointerPos.x:Math.sin(this.simTime*.45)*.18,f=this.pointerDown?this.pointerPos.y:Math.cos(this.simTime*.35)*.12,v=Math.min(1,s*4.5);if(this.parallaxFocus.x+=(d-this.parallaxFocus.x)*v,this.parallaxFocus.y+=(f-this.parallaxFocus.y)*v,this.pointerDown)this.titleAmbientPulseTimer=2.4;else{if(Math.floor(this.simTime*2)!==Math.floor((this.simTime-s)*2)){const m=this.simTime*.7;this.fluid.applyStylusStroke(Math.cos(m)*.42,Math.sin(m*.8)*.36,-Math.sin(m)*.025,Math.cos(m*.8)*.025,.42,.08)}if(this.titleAmbientPulseTimer-=s,this.titleAmbientPulseTimer<=0){this.titleAmbientPulseTimer=2.6+Math.sin(this.simTime*1.1)*.25;const m=this.simTime*.82,p=Math.cos(m)*.32,y=Math.sin(m*.74)*.26;this.fluid.applyPearlWave(p,y,.28,.24),this.fluid.applyWaveRipple(p,y,.22,.55),this.spawnPulse(p,y,.34,"#ffe699",.44)}}this.fluid.step(s,this.chamber),this.updatePulses(s),this.renderNow(s);return}if(this.phase!=="playing"){if(this.phase==="victory"){if(this.simTime+=s,this.titleAmbientPulseTimer-=s,this.titleAmbientPulseTimer<=0){this.titleAmbientPulseTimer=2.4;const d=this.simTime*.9,f=Math.cos(d)*.28,v=Math.sin(d*.8)*.24;this.fluid.applyPearlWave(f,v,.3,.26),this.spawnPulse(f,v,.38,"#ffd86b",.48)}this.fluid.step(s*.65,this.chamber)}this.updatePulses(s),this.updateCallouts(s),this.renderNow(s);return}if(this.isZenMode){this.simTime+=s;const d=this.pointerDown?this.pointerPos.x:Math.sin(this.simTime*.4)*.16,f=this.pointerDown?this.pointerPos.y:Math.cos(this.simTime*.32)*.12,v=Math.min(1,s*4.2);if(this.parallaxFocus.x+=(d-this.parallaxFocus.x)*v,this.parallaxFocus.y+=(f-this.parallaxFocus.y)*v,this.zenAmbient&&!this.pointerDown&&(this.zenAmbientTimer-=s,this.zenAmbientTimer<=0)){this.zenAmbientTimer=2.05+Math.sin(this.simTime*.9)*.35,this.zenAmbientBeatCount+=1;const m=this.simTime*.95+this.zenAmbientBeatCount*1.15,p=Math.cos(m)*.36,y=Math.sin(m*.82)*.3;this.fluid.applyPearlWave(p,y,.34,.42),this.spawnPulse(p,y,.4,this.act.accentHex,.56),this.playTitleChimeAudio(p,y,.72),this.zenAmbientBeatCount%3===0&&this.bubbles.length<4&&this.spawnBubbleCage(p*.8,y*.8,.19+this.zenAmbientBeatCount%3*.03,[])}this.fluid.step(s,this.chamber),this.updateBubbles(s),this.updateStitches(s),this.updatePulses(s),this.updateCallouts(s),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.hudEmitAccum+=s,(this.hudDirty||this.hudEmitAccum>=.15)&&(this.hudEmitAccum=0,this.notifyUI()),this.renderNow(s);return}this.hitstopFlash=Math.max(0,this.hitstopFlash-s*5.8),this.shakeAmount=Math.max(0,this.shakeAmount-s*3.6),this.cameraPunch=Math.max(0,this.cameraPunch-s*5.2),this.chainBloom=Math.max(0,this.chainBloom-s*1.9);const a=Math.pow(.06,s);this.tiltRecoil.x*=a,this.tiltRecoil.y*=a;const o=this.pointerDown?this.pointerPos.x:this.boss?this.boss.x*.55:0,n=this.pointerDown?this.pointerPos.y:this.boss?this.boss.y*.55:0,r=Math.min(1,s*4.2);this.parallaxFocus.x+=(o-this.parallaxFocus.x)*r,this.parallaxFocus.y+=(n-this.parallaxFocus.y)*r;const l=this.overdriveActive?.65:this.boss&&this.boss.hitFlash>.35?.45:0;if(this.cameraZoom+=(l-this.cameraZoom)*Math.min(1,s*4.5),this.hitstopTimer>0){this.hitstopTimer=Math.max(0,this.hitstopTimer-s),this.renderNow(s*.08);return}if(this.simTime+=s,this.wakeCarveCooldown=Math.max(0,this.wakeCarveCooldown-s),this.moltenSpawnCooldown=Math.max(0,this.moltenSpawnCooldown-s),this.rimBreachCooldown=Math.max(0,this.rimBreachCooldown-s),this.solarDeflectCooldown=Math.max(0,this.solarDeflectCooldown-s),this.duelParryCooldown=Math.max(0,this.duelParryCooldown-s),this.thermalQuenchCooldown=Math.max(0,this.thermalQuenchCooldown-s),this.chamber.parScore>0&&!this.onboarding.active){const{liveStars:d}=Bt(this.score,this.chamber.parScore);d>this.liveStarsEarned&&(this.liveStarsEarned=d,this.playStarEarnedAudio(d),this.spawnPulse(0,0,.42+d*.1,"#ffd86b",.62),this.hudDirty=!0)}if(this.act.number===3&&(this.gateAngle+=s*(.44+(this.overdriveActive?.34:0))),this.act.number===4){const d=.35+Math.sin(this.simTime*1.4)*.25+(this.desertWindActive?.4:0);this.catenoidBreath+=(G(d,0,1)-this.catenoidBreath)*Math.min(1,s*3.5)}else this.catenoidBreath*=Math.max(0,1-s*4);if(this.bossPhaseBannerTimer>0&&(this.bossPhaseBannerTimer=Math.max(0,this.bossPhaseBannerTimer-s),this.bossPhaseBannerTimer<=0&&this.bossPhaseBanner&&(this.bossPhaseBanner="",this.hudDirty=!0)),this.chainDecayTimer>0&&(this.chainDecayTimer-=s,this.chainDecayTimer<=0&&(this.chain=0,this.shredStreak=0,this.hudDirty=!0)),this.overdriveActive?(this.overdriveTimer-=s,this.resonance=G(this.overdriveTimer/5.5,0,1),this.overdriveTimer<=0&&(this.overdriveActive=!1,this.overdriveTimer=0,this.resonance=0,this.zoneCascadeQueue.length>0&&(this.zoneCascadeStep=0,this.zoneCascadeTimer=.02),this.hudDirty=!0)):this.resonance>0&&(this.resonanceIdleTimer+=s,this.resonanceIdleTimer>3.5&&(this.resonance=Math.max(0,this.resonance-s*.022))),this.zoneCascadeQueue.length>0&&!this.overdriveActive&&this.stepZoneCascadeResolution(s),this.pearls<this.stats.maxPearls){const d=this.stats.maxPearls>3?.14:.105;this.pearlCharge+=s*d,this.checkPearlRefill()}this.fluid.step(s,this.chamber),this.onboarding.active?this.updateOnboardingBeats(s):this.updateActMechanics(s),this.updateChamberFeatures(s),this.updateDelayedWaves(s),this.updateMicroPearls(s),this.updateSpawners(s);const c=this.overdriveActive?s*.42:s;this.updateDews(s),this.updateEnemies(c),this.updateSilkFilaments(s),this.updateBoss(c),this.updateBubbles(s),this.updateHolesAndRims(s),this.updateStitches(s),this.updatePulses(s),this.updateCallouts(s);const h=this.boss?this.boss.phaseIndex===2?.72:this.boss.phaseIndex===1?.38:.15:0,u=this.crescendoTriggered?.32:0;this.audio.setTension(Math.max(this.rimDanger,h,u)),this.setComboAudioIntensity(this.chain,this.overdriveActive),!this.boss&&!this.onboarding.active&&!this.crescendoTriggered&&this.timeRemaining<=18&&this.timeRemaining>2&&(this.crescendoTriggered=!0,this.cameraPunch=Math.max(this.cameraPunch,.42),this.spawnPulse(0,0,.88,"#ffd86b",1),this.spawnCallout(0,.16,"FINAL CRESCENDO!","#ffd86b",1.15),this.spawnDewAt(0,0),this.spawnPredatorPack()),this.phase==="playing"&&(this.boss?(this.timeRemaining=Math.max(0,this.timeRemaining-s),this.boss.hp<=0?this.triggerVictory():this.timeRemaining<=0&&this.triggerDefeat("TIME EXPIRED")):(this.onboarding.active||(this.timeRemaining-=s),this.timeRemaining<=0&&this.triggerVictory())),this.hudEmitAccum+=s,(this.hudDirty||this.hudEmitAccum>=.1)&&(this.hudEmitAccum=0,this.notifyUI()),this.renderNow(s)}getOnboardingCuePoints(){if(!this.onboarding.active)return{target:null,pathEnd:null};if(this.onboarding.step===0)return{target:{x:-.32,y:.02},pathEnd:{x:.28,y:.02}};if(this.onboarding.step===1){const e=this.holes[0];return{target:e?{x:e.x,y:e.y}:{x:0,y:0},pathEnd:null}}if(this.onboarding.step===2){const e=this.holes[0];if(!e)return{target:{x:0,y:0},pathEnd:null};const t=Math.max(.24,e.radius*1.65);return{target:{x:e.x-t*.88,y:e.y-t*.45},pathEnd:{x:e.x+t*.88,y:e.y+t*.45}}}return this.onboarding.step===3?{target:{x:0,y:0},pathEnd:null}:{target:null,pathEnd:null}}renderNow(e){const t=this.previewThemeId??this.save.activeTheme,s=this.getOnboardingCuePoints(),i={time:this.simTime,chamber:this.chamber,theme:de[t],holes:this.holes,enemies:this.enemies,dews:this.dews,boss:this.boss,stitches:this.stitches,pulses:this.pulses,touchActive:this.pointerDown,touchPos:this.pointerPos,touchVel:this.pointerVel,rimDanger:this.rimDanger,hitstopFlash:this.hitstopFlash,shakeAmount:this.shakeAmount,fluid:this.fluid,isTitleMode:this.phase==="title"||this.phase==="atelier",cameraPunch:this.cameraPunch,cameraZoom:this.cameraZoom,chainBloom:this.chainBloom,hitstopActive:this.hitstopTimer>0,onboardingStep:this.onboarding.active?this.onboarding.step:4,onboardingTarget:s.target,onboardingPathEnd:s.pathEnd,resonance:this.resonance,overdriveActive:this.overdriveActive,zoneActive:this.overdriveActive,feverProgress:this.resonance,actIndex:this.isZenMode?this.zenActIndex:this.previewActIndex??(this.phase==="title"||this.phase==="atelier"?1:this.act.number),combo:this.chain,focalSpot:this.phase==="playing"&&!this.isZenMode?this.focalSpot:null,vesselTilt:{x:G(this.chamber.gravitySlope.x+this.tiltRecoil.x+this.gyroTilt.x+(this.desertWindActive?this.desertWindDir.x*.28:0),-.58,.58),y:G(this.chamber.gravitySlope.y+this.tiltRecoil.y+this.gyroTilt.y+(this.desertWindActive?this.desertWindDir.y*.28:0),-.58,.58)},parallaxTarget:{x:G(this.parallaxFocus.x+this.gyroTilt.x*1.4,-1,1),y:G(this.parallaxFocus.y+this.gyroTilt.y*1.4,-1,1)},isVictoryMode:this.phase==="victory",bubbles:this.bubbles,lassoPreview:this.pointerDown&&this.phase==="playing"&&Yt(this.dragTrail)?this.dragTrail:void 0,lassoGlow:this.pointerDown&&this.phase==="playing"?ma(this.dragTrail):null,bubbleChainArcs:this.bubbleChainArcs.length>0?this.bubbleChainArcs:void 0,audioBands:this.getLiveAudioBands(),isZenMode:this.isZenMode,relicPreviewBoss:this.phase==="atelier"?this.relicPreviewBoss:null,relicOrbit:{yaw:this.relicOrbit.yaw,pitch:this.relicOrbit.pitch},silkFilaments:this.silkFilaments.length>0?this.silkFilaments:void 0,solarBeams:this.solarBeams.length>0?this.solarBeams:void 0,rivalStylus:this.rivalStylus,gateAngle:this.act.number===3?this.gateAngle:void 0,catenoidBreath:this.act.number===4?this.catenoidBreath:void 0,bossPhase:this.boss?this.boss.phaseIndex:void 0,bossActive:this.boss!==null,vistaPulse:G(this.vistaPulseTimer/2,0,1),broodEggs:this.broodEggs.length>0?this.broodEggs:void 0,thermalRing:this.thermalRing};this.renderer.render(i,e)}addResonance(e){if(this.onboarding.active||this.overdriveActive)return;const t=ve(this.activeReagents).some(s=>s.id==="prism_synergy");this.resonanceIdleTimer=0,this.resonance=G(this.resonance+e*(t?1.24:1),0,1),this.resonance>=1&&this.triggerOverdrive(),this.hudDirty=!0}triggerOverdrive(){this.overdriveActive=!0,this.overdriveTimer=5.5,this.resonance=1,this.zoneCascadeQueue=[],this.zoneCascadeStep=0,this.hitstopTimer=Math.max(this.hitstopTimer,.048),this.hitstopFlash=1,this.cameraPunch=.96,this.shakeAmount=Math.min(1,this.shakeAmount+.68),this.fluid.applyPearlWave(0,0,.92,1.15),this.spawnPulse(0,0,.96,"#ffd86b",1.35),this.spawnPulse(0,0,.68,"#ff7be8",1.18),this.renderer.spawnBurstParticles(0,0,"#ffd86b",32),this.renderer.spawnBurstParticles(0,0,"#63e8ff",18),this.playOverdriveAudio(),this.haptic(24),this.callouts=[],this.spawnCallout(0,.16,"PRISM ZONE!","#ffd86b",1.16),this.hudDirty=!0}queueZoneCascade(e,t,s,i){this.zoneCascadeQueue.length<8&&this.zoneCascadeQueue.push({x:e,y:t,basePts:s,color:i})}triggerPrismZoneChainLink(e,t){for(let s=this.holes.length-1;s>=0;s--){const i=this.holes[s];i&&Math.hypot(i.x-e,i.y-t)<=1.35&&(this.holes.splice(s,1),this.stitchesTotal+=1,this.fluid.applyHealPatch(i.x,i.y,i.radius+.22,this.stats.stitchHealAmount),this.stitches.push({id:this.nextEntityId++,x1:e,y1:t,x2:i.x,y2:i.y,life:.72,maxLife:.72,isTesla:!1}),this.renderer.spawnBurstParticles(i.x,i.y,"#ffd86b",20),this.queueZoneCascade(i.x,i.y,480,"#ffd86b"))}}stepZoneCascadeResolution(e){if(this.zoneCascadeTimer-=e,this.zoneCascadeTimer>0)return;const t=this.zoneCascadeQueue.shift();if(!t)return;this.zoneCascadeStep+=1,this.zoneCascadeTimer=.14;const s=Math.min(6,this.zoneCascadeStep+1),i=Math.pow(2,s-1);this.chain=Math.max(this.chain,s),this.bestChainInRun=Math.max(this.bestChainInRun,s),this.chainDecayTimer=2.8;const a=Math.round(t.basePts*Math.min(8,i*.45)*this.stats.shredScoreMultiplier);this.score+=a,this.chainBloom=Math.min(1,.55+s*.1),this.cameraPunch=Math.max(this.cameraPunch,.45+s*.1),this.hitstopFlash=Math.max(this.hitstopFlash,.85),this.fluid.applyPearlWave(t.x,t.y,.48,.95),this.spawnPulse(t.x,t.y,.58+s*.06,s>=6?"#ff8fe8":"#ffd86b",1.25),this.renderer.spawnBurstParticles(t.x,t.y,t.color,22+s*4),this.playZoneCascadeAudio(this.zoneCascadeStep,t.x),this.haptic(18);const o=s>=6?`32× PRISM +${a}`:`${i}× CASCADE +${a}`;this.spawnCallout(t.x,t.y,o,s>=6?"#ff8fe8":"#ffd86b",1.14),this.hudDirty=!0}updateActMechanics(e){const t=this.act.number;if(t===1){const s=Math.max(0,this.simTime-10),i=s<=0?Math.sin(this.simTime*.5)*.14:Math.sin(s*.42)*.4,a=s<=0?.04+Math.cos(this.simTime*.5)*.08:Math.sin(s*.84)*.25;this.focalSpot={x:i,y:a,radius:.25},this.actMechanicTimer-=e,this.actMechanicTimer<=0&&(this.actMechanicTimer=1.25,this.spawnPulse(i,a,.27,"#ffe066",.68))}else if(t===2){if(this.focalSpot=null,this.actMechanicTimer-=e,this.actMechanicTimer<=0&&this.monsoonRings.length<3){this.actMechanicTimer=2.8;const s=this.rng()*Math.PI*2,i=.18+this.rng()*.42,a=Math.cos(s)*i,o=Math.sin(s)*i;this.monsoonRings.push({id:this.nextEntityId++,x:a,y:o,radius:.18,life:4}),this.fluid.applyWaveRipple(a,o,.22,-1.6),this.spawnPulse(a,o,.28,"#63d8ff",.85),this.playSfxSpatial("sfx_pearl_pop",1.55,.5,a)}for(let s=this.monsoonRings.length-1;s>=0;s--){const i=this.monsoonRings[s];i.life-=e,Math.floor(i.life*1.4)!==Math.floor((i.life+e)*1.4)&&this.spawnPulse(i.x,i.y,.2,"#63d8ff",.55),i.life<=0&&this.monsoonRings.splice(s,1)}}else if(t===3){this.focalSpot=null;for(const[s,i]of this.frozenEnemies.entries())i-e<=0?this.frozenEnemies.delete(s):this.frozenEnemies.set(s,i-e)}else if(t===4){if(this.focalSpot=null,this.desertWindTimer-=e,this.desertWindTimer<=0)if(this.desertWindActive=!this.desertWindActive,this.desertWindActive){this.desertWindTimer=2.2;const s=this.rng()*Math.PI*2;this.desertWindDir={x:Math.cos(s),y:Math.sin(s)},this.spawnPulse(-this.desertWindDir.x*.45,-this.desertWindDir.y*.45,.62,"#ff9a62",.8),this.spawnCallout(0,.22,"DESERT GUST!","#ffad78",1.04)}else this.desertWindTimer=4.6;if(this.desertWindActive)for(const s of this.enemies)s.vx+=this.desertWindDir.x*1.55*e,s.vy+=this.desertWindDir.y*1.55*e}else if(t===5){this.focalSpot={x:0,y:0,radius:.28};for(const s of this.enemies){const i=Math.hypot(s.x,s.y);if(i>.12&&i<.82){const a=1/i;s.vx+=(-s.y*a*.82-s.x*a*.28)*e,s.vy+=(s.x*a*.82-s.y*a*.28)*e}}}}trySlashActInteractions(e,t){if(this.act.number===2&&this.monsoonRings.length>0)for(let s=this.monsoonRings.length-1;s>=0;s--){const i=this.monsoonRings[s];ce(e.x,e.y,t.x,t.y,i.x,i.y)<=i.radius+.08&&(this.monsoonRings.splice(s,1),this.dragDidStitch=!0,this.fireTeslaStitchArcs(i.x,i.y,75),this.fluid.applyPearlWave(i.x,i.y,.42,.95),this.spawnPulse(i.x,i.y,.56,"#7df9ff",1.2),this.score+=Math.round(350*this.stats.shredScoreMultiplier),this.addResonance(.18),this.haptic(12),this.spawnCallout(i.x,i.y,"THUNDER CHAIN!","#7df9ff",1.12),this.hudDirty=!0)}if(this.act.number===3&&this.frozenEnemies.size>0)for(let s=this.enemies.length-1;s>=0;s--){const i=this.enemies[s];!i||!this.frozenEnemies.has(i.id)||ce(e.x,e.y,t.x,t.y,i.x,i.y)<=i.radius+.11&&(this.frozenEnemies.delete(i.id),this.dragDidStitch=!0,i.armorShield=0,this.renderer.spawnBurstParticles(i.x,i.y,"#7df9ff",36),this.hitstopTimer=Math.max(this.hitstopTimer,.038),this.playCryoShatterAudio(i.x),this.haptic(18),this.shredEnemy(i,"#7df9ff","CRYO SHATTER"))}if(this.silkFilaments.length>0)for(let s=this.silkFilaments.length-1;s>=0;s--){const i=this.silkFilaments[s],a=(i.x1+i.x2)*.5,o=(i.y1+i.y2)*.5,n=ce(e.x,e.y,t.x,t.y,a,o)<=.2,r=ce(i.x1,i.y1,i.x2,i.y2,t.x,t.y)<=.11;if(n||r){this.silkFilaments.splice(s,1);const l=this.silkFilamentOwners.get(i.id);this.silkFilamentOwners.delete(i.id),this.dragDidStitch=!0;const c=Math.round(420*this.stats.shredScoreMultiplier);if(this.score+=c,this.addResonance(.2),this.fluid.applyPearlWave(a,o,.44,1.05),this.spawnPulse(a,o,.52,"#ffd86b",1.15),this.renderer.spawnBurstParticles(a,o,"#ffd86b",24),this.playSutureAudio(a),this.haptic(18),this.spawnCallout(a,o+.08,`SILK SEVERED! +${c}`,"#ffd86b",1.14),l!==void 0){const h=this.enemies.find(u=>u.id===l);h&&(h.stunTimer=Math.max(h.stunTimer,1.6),h.hp-=35,h.hp<=0&&this.shredEnemy(h,"#ffd86b","SILK SNAP"))}this.hudDirty=!0}}if(this.broodEggs.length>0)for(let s=this.broodEggs.length-1;s>=0;s--){const i=this.broodEggs[s];ce(e.x,e.y,t.x,t.y,i.x,i.y)<=.14&&(this.dragDidStitch=!0,this.crushBroodEgg(s))}if(this.boss&&this.boss.def.id==="boss_lung"&&this.thermalRing&&!this.thermalRing.inhaling&&this.thermalQuenchCooldown<=0){const s=Math.hypot(e.x-this.boss.x,e.y-this.boss.y),i=Math.hypot(t.x-this.boss.x,t.y-this.boss.y),a=this.thermalRing.radius;(Math.abs(i-a)<=.14||s<a&&i>=a||s>a&&i<=a)&&(this.dragDidStitch=!0,this.triggerThermalQuench(t.x,t.y))}if(this.boss&&this.boss.def.id==="boss_helios"&&this.solarBeams.length>0&&this.solarDeflectCooldown<=0)for(const s of this.solarBeams){const i=this.boss.x,a=this.boss.y,o=i+Math.cos(s.angle)*.9,n=a+Math.sin(s.angle)*.9;if(ce(i,a,o,n,t.x,t.y)<=.12){this.dragDidStitch=!0,this.triggerSolarDeflect(t.x,t.y);break}}if(this.boss&&this.rivalStylus&&this.rivalStylus.active&&this.duelParryCooldown<=0){const s=this.rivalStylus.trail;let i=ce(e.x,e.y,t.x,t.y,this.rivalStylus.x,this.rivalStylus.y)<=.16;if(!i&&s.length>=2){for(let a=0;a<s.length-1;a+=2)if(ce(s[a].x,s[a].y,s[a+1].x,s[a+1].y,t.x,t.y)<=.12){i=!0;break}}i&&(this.dragDidStitch=!0,this.triggerDuelParry(t.x,t.y))}this.boss&&this.bossTelegraphed&&!this.onboarding.active&&ce(e.x,e.y,t.x,t.y,this.boss.x,this.boss.y)<=.24&&(this.dragDidStitch=!0,this.triggerBossCounterSlice(this.boss))}triggerBossCounterSlice(e){this.bossTelegraphed=!1,e.attackTimer+=1.65,e.vulnerableTimer=Math.max(e.vulnerableTimer,2.8),this.hitstopTimer=Math.max(this.hitstopTimer,.036),this.hitstopFlash=1,this.cameraPunch=Math.max(this.cameraPunch,.78),this.score+=Math.round(650*this.stats.shredScoreMultiplier),this.addResonance(.24),this.spawnPulse(e.x,e.y,.56,"#7df9ff",1.25),this.renderer.spawnBurstParticles(e.x,e.y,"#7df9ff",28),this.playSutureAudio(e.x),this.haptic(18),this.damageBoss(125,"COUNTER-SLICE",!0),this.spawnCallout(e.x,G(e.y+.2,-.45,.52),"COUNTER-SLICE +650","#7df9ff",1.15),this.hudDirty=!0}triggerSolarDeflect(e,t){const s=this.boss;if(!s)return;this.solarDeflectCooldown=1.25,s.vulnerableTimer=Math.max(s.vulnerableTimer,2.6);const i=Math.round(500*this.stats.shredScoreMultiplier);this.score+=i,this.addResonance(.24),this.hitstopTimer=Math.max(this.hitstopTimer,.042),this.hitstopFlash=1,this.cameraPunch=Math.max(this.cameraPunch,.8),this.fluid.applyPearlWave(e,t,.48,1.15),this.spawnPulse(e,t,.54,"#ffe066",1.25),this.renderer.spawnBurstParticles(e,t,"#ffe066",28),this.playSutureAudio(e),this.haptic(18),this.damageBoss(115,"SOLAR DEFLECT",!0),this.spawnCallout(e,G(t+.14,-.45,.52),`SOLAR DEFLECT! +${i}`,"#ffe066",1.18),this.hudDirty=!0}triggerDuelParry(e,t){const s=this.boss;if(!s)return;this.duelParryCooldown=1.4,s.vulnerableTimer=Math.max(s.vulnerableTimer,2.8),this.rivalStylus&&(this.rivalStylus.trail=[]);const i=Math.round(650*this.stats.shredScoreMultiplier);this.score+=i,this.addResonance(.28),this.hitstopTimer=Math.max(this.hitstopTimer,.04),this.hitstopFlash=1,this.cameraPunch=Math.max(this.cameraPunch,.86),this.fluid.applyPearlWave(e,t,.52,1.2),this.spawnPulse(e,t,.58,"#e288ff",1.28),this.renderer.spawnBurstParticles(e,t,"#e288ff",30),this.renderer.spawnBurstParticles(e,t,"#ffd86b",16),this.playSutureAudio(e),this.haptic(18),this.damageBoss(135,"DUEL PARRY",!0),this.spawnCallout(e,G(t+.16,-.45,.52),`DUEL PARRY! +${i}`,"#e288ff",1.18),this.hudDirty=!0}crushBroodEgg(e){const t=this.broodEggs[e];if(!t)return;this.broodEggs.splice(e,1);const s=Math.round(450*this.stats.shredScoreMultiplier);this.score+=s,this.addResonance(.18),this.hitstopTimer=Math.max(this.hitstopTimer,.036),this.hitstopFlash=Math.max(this.hitstopFlash,.92),this.cameraPunch=Math.max(this.cameraPunch,.72),this.fluid.applyPearlWave(t.x,t.y,.36,.95),this.spawnPulse(t.x,t.y,.44,"#ffb74d",1.12),this.renderer.spawnBurstParticles(t.x,t.y,"#ffb74d",24),this.renderer.spawnBurstParticles(t.x,t.y,"#ffd86b",14),this.playBroodCrushAudio(t.x),this.haptic(18),this.boss&&this.boss.def.id==="boss_broodmother"&&(this.boss.vulnerableTimer=Math.max(this.boss.vulnerableTimer,2.2),this.damageBoss(95,"BROOD CRUSH",!0)),this.spawnCallout(t.x,G(t.y+.12,-.45,.52),`BROOD CRUSH! +${s}`,"#ffb74d",1.15),this.hudDirty=!0}triggerThermalQuench(e,t){const s=this.boss;if(!s)return;this.thermalRing=null,this.thermalCycleTimer=3.2,this.thermalQuenchCooldown=1.3,s.vulnerableTimer=Math.max(s.vulnerableTimer,2.8),s.domeRadius=Math.max(.12,s.domeRadius-.18);const i=Math.round(550*this.stats.shredScoreMultiplier);this.score+=i,this.addResonance(.24),this.hitstopTimer=Math.max(this.hitstopTimer,.042),this.hitstopFlash=1,this.cameraPunch=Math.max(this.cameraPunch,.84),this.fluid.applyPearlWave(e,t,.54,1.2),this.spawnPulse(e,t,.62,"#7df9ff",1.28),this.spawnPulse(s.x,s.y,.44,"#ffd86b",1.05),this.renderer.spawnBurstParticles(e,t,"#7df9ff",30),this.renderer.spawnBurstParticles(e,t,"#ffd86b",16),this.playThermalQuenchAudio(e),this.haptic(18),this.damageBoss(125,"THERMAL QUENCH",!0),this.spawnCallout(e,G(t+.14,-.45,.52),`THERMAL QUENCH! +${i}`,"#7df9ff",1.18),this.hudDirty=!0}spawnBroodEggWave(e){const t=this.boss;if(t)for(let s=0;s<e&&this.broodEggs.length<3;s++){const i=this.simTime*1.1+s/Math.max(1,e)*Math.PI*2+.45,a=.38+s%2*.14,o=G(t.x+Math.cos(i)*a,-.62,.62),n=G(t.y+Math.sin(i)*a,-.62,.62);this.broodEggs.some(l=>Math.hypot(l.x-o,l.y-n)<.22)||(this.broodEggs.push({id:this.nextEntityId++,x:o,y:n,progress:.05}),this.spawnPulse(o,n,.2,"#ffb74d",.72))}}updateSilkFilaments(e){for(let t=this.silkFilaments.length-1;t>=0;t--){const s=this.silkFilaments[t],i=this.silkFilamentOwners.get(s.id),a=i!==void 0?this.enemies.find(r=>r.id===i):void 0;if(!a||this.trappedEnemyIdsSet.has(a.id)){this.silkFilaments.splice(t,1),this.silkFilamentOwners.delete(s.id);continue}s.x1=a.x,s.y1=a.y;const o=(s.x1+s.x2)*.5,n=(s.y1+s.y2)*.5;this.fluid.applyWaveRipple(o,n,.14,-.25*e*10)}}updateOnboardingBeats(e){if(this.onboardingPulseTimer-=e,this.onboardingGuidePhase=(this.onboardingGuidePhase+e*.72)%1,this.onboarding.step===0){if(!this.pointerDown){const t=this.onboardingGuidePhase,s=-.32+t*.6,i=.02+Math.sin(t*Math.PI)*.06;this.fluid.applyStylusStroke(s,i,.024,.002,.48,.05),this.onboardingPulseTimer<=0&&(this.onboardingPulseTimer=.95,this.spawnPulse(-.32,.02,.24,"#ffe184",.85))}return}if(this.onboarding.step===1){let t=this.holes[0];if(t||(t=this.trySpawnMetastableHole(-.04,.02,.062,.8)??this.holes[0]),this.enemies.length===0&&t){const s=Math.atan2(-t.y,-t.x)+.35;this.spawnEnemyAt("capillary_spider",G(t.x+Math.cos(s)*.16,-.6,.6),G(t.y+Math.sin(s)*.16,-.6,.6))}if(t){t.state==="metastable"?this.onboarding.stepProgress=G(1-t.metaTimer/Math.max(.1,t.metaDuration),.1,.95):this.onboarding.stepProgress=.95;const s=this.enemies[0];if(s){const i=t.x-s.x,a=t.y-s.y,o=Math.hypot(i,a)+.001,n=t.state==="ruptured"?t.radius*.85:.11;o>n&&(s.vx+=i/o*3.2*e,s.vy+=a/o*3.2*e)}this.onboardingPulseTimer<=0&&(this.onboardingPulseTimer=.7,this.spawnPulse(t.x,t.y,t.radius+.14,"#ffffff",.65))}return}if(this.onboarding.step===2){let t=this.holes[0];if(!t){const s=this.trySpawnMetastableHole(0,-.02,.09,.12);s&&(s.state="ruptured",s.radius=.14,t=s)}if(t&&this.onboardingPulseTimer<=0){this.onboardingPulseTimer=.85;const s=Math.max(.24,t.radius*1.65),i=.48,a=this.nextEntityId++;this.stitches.push({id:a,x1:t.x-Math.cos(i)*s,y1:t.y-Math.sin(i)*s,x2:t.x+Math.cos(i)*s,y2:t.y+Math.sin(i)*s,life:.68,maxLife:.68,isTesla:!1}),this.stitchMeta.set(a,{cx:t.x,cy:t.y,angle:i,baseSpan:s,isGuide:!0}),this.spawnPulse(t.x,t.y,t.radius+.16,"#ffd166",.78)}return}this.onboarding.step===3&&(this.pearls<1&&(this.pearls=this.stats.maxPearls),this.onboardingPulseTimer<=0&&(this.onboardingPulseTimer=.82,this.spawnPulse(0,0,.34,"#ff8fe8",.9),this.spawnPulse(0,0,.22,"#63e8ff",.75)))}clearGuideStitches(){for(let e=this.stitches.length-1;e>=0;e--)this.stitchMeta.get(this.stitches[e].id)?.isGuide&&(this.stitchMeta.delete(this.stitches[e].id),this.stitches.splice(e,1))}updateChamberFeatures(e){for(const t of this.chamber.features)if(t.kind==="rotating_arm"){const s=this.simTime*(t.speed??.6)+(t.phase??0),i=Math.cos(s)*t.radius,a=Math.sin(s)*t.radius,o=-Math.sin(s)*Math.sign(t.speed??1),n=Math.cos(s)*Math.sign(t.speed??1);for(const r of this.enemies)ce(0,0,i,a,r.x,r.y)<.09&&(r.vx+=o*1.4*e*10,r.vy+=n*1.4*e*10)}else t.kind==="molten_vent"&&!this.stats.thermalShield&&this.moltenSpawnCooldown<=0&&this.fluid.sampleThicknessNm(t.x,t.y)<22&&(this.trySpawnMetastableHole(t.x+(this.rng()-.5)*.08,t.y+(this.rng()-.5)*.08,.055),this.moltenSpawnCooldown=4.5);for(const t of this.twinDropTrackers)if(t.timer-=e,t.timer<=0){t.timer=t.feature.speed??4;const s=t.feature.x+(this.rng()-.5)*.24,i=t.feature.y+(this.rng()-.5)*.24;this.fluid.applyLeechDrain(s,i,.14,155),this.spawnPulse(s,i,.26,"#63d8ff",.8),this.playSfxSpatial("sfx_pearl_pop",.72,.7,s),this.spawnDewAt(s+.08,i-.06),this.fluid.sampleThicknessNm(s,i)<35&&this.trySpawnMetastableHole(s,i,.052)}}updateDelayedWaves(e){for(let t=this.delayedWaves.length-1;t>=0;t--){const s=this.delayedWaves[t];s.timer-=e,s.timer<=0&&(this.delayedWaves.splice(t,1),this.detonatePearlWaveAt(s.x,s.y,s.radius,s.strength,s.colorHex,!0))}}updateMicroPearls(e){for(let t=this.microPearls.length-1;t>=0;t--){const s=this.microPearls[t];s.life-=e,s.x+=s.vx*e,s.y+=s.vy*e;const i=Math.hypot(s.x,s.y);if(i>.84){const a=s.x/i,o=s.y/i,n=s.vx*a+s.vy*o;s.vx-=2*n*a,s.vy-=2*n*o,s.x=a*.82,s.y=o*.82,s.bouncesLeft-=1,this.detonatePearlWaveAt(s.x,s.y,.22,.55,"#c792ff",!1),this.playSfxSpatial("sfx_pearl_pop",1.45,.45,s.x)}for(const a of this.enemies)if(Math.hypot(a.x-s.x,a.y-s.y)<a.radius+.07){a.armorShield=0,a.hp-=55,a.stunTimer=Math.max(a.stunTimer,.6),a.hp<=0&&this.shredEnemy(a,"#c792ff","PRISM SPLIT"),s.life=0;break}(s.life<=0||s.bouncesLeft<0)&&this.microPearls.splice(t,1)}}updateSpawners(e){if(this.dewSpawnTimer-=e,this.dewSpawnTimer<=0&&this.dews.length<4&&!this.onboarding.active&&(this.dewSpawnTimer=3.2+this.rng()*1.6,this.spawnDew()),!this.onboarding.active&&(this.spawnTimer-=e,this.spawnTimer<=0&&this.enemies.length<this.chamber.maxEnemies)){const t=this.enemies.length<=1?.55:this.crescendoTriggered?.74:1;this.chamber.maxEnemies-this.enemies.length>=2&&!this.boss&&(this.enemies.length<=2||this.crescendoTriggered||this.packWaveCounter%2===0)?(this.spawnPredatorPack(),this.spawnTimer=this.chamber.spawnIntervalSec*1.12*t):(this.spawnEnemy(),this.spawnTimer=this.chamber.spawnIntervalSec*t*(.82+this.rng()*.26)),this.packWaveCounter+=1}}spawnPredatorPack(){const e=this.chamber.enemyMix,t=this.rng()*Math.PI*2,s=Math.max(1,this.chamber.maxEnemies-this.enemies.length),i=1-G(this.timeRemaining/Math.max(1,this.chamber.durationSec),0,1),a=.72;if(this.dews.length<4){const n=this.crescendoTriggered?.14:.24;this.spawnDewAt(Math.cos(t)*n,Math.sin(t)*n)}if((this.crescendoTriggered||i>.38)&&s>=4&&this.packWaveCounter%2===1){const n=e[0]??"capillary_spider",r=e[Math.min(e.length-1,1)]??"capillary_spider";[t-.16,t+.16,t+Math.PI-.16,t+Math.PI+.16].forEach((c,h)=>{this.spawnEnemyAt(h%2===0?n:r,Math.cos(c)*a,Math.sin(c)*a)});return}const o=Math.min(s,this.packWaveCounter%3===0||this.crescendoTriggered?3:2);if(o===3){const n=e[0]??"capillary_spider",r=e[Math.min(e.length-1,Math.floor(this.rng()*e.length))]??"capillary_spider",l=[[0,0,n],[-.22,.05,n],[.22,.05,r]];for(const[c,h,u]of l){const d=t+c,f=a+h;this.spawnEnemyAt(u,Math.cos(d)*f,Math.sin(d)*f)}}else for(let n=0;n<o;n++){const r=e[Math.floor(this.rng()*e.length)]??"capillary_spider",l=t+(n===0?-.28:.28);this.spawnEnemyAt(r,Math.cos(l)*a,Math.sin(l)*a)}}spawnEnemy(){const e=this.chamber.enemyMix,t=e[Math.floor(this.rng()*e.length)]??"capillary_spider",s=this.rng()*Math.PI*2,i=.72+this.rng()*.1;this.spawnEnemyAt(t,Math.cos(s)*i,Math.sin(s)*i)}spawnEnemyAt(e,t,s,i){const a={capillary_spider:50,meniscus_leech:65,prism_sentinel:80,rival_skimmer:70,thermal_mite:55},o={capillary_spider:.056,meniscus_leech:.062,prism_sentinel:.068,rival_skimmer:.06,thermal_mite:.052};let n=i;if(!n&&!this.onboarding.active&&(this.act.number>=2||this.mode==="endless"&&this.endlessWave>=2)){const u=this.rng();(this.act.number>=3||this.mode==="endless"&&this.endlessWave>=3)&&u<.16?n="mimic":u<.38&&(e==="capillary_spider"||e==="rival_skimmer")?n="manta":u<.56&&(e==="meniscus_leech"||e==="prism_sentinel")&&(n="weaver")}const r=this.nextEntityId++,l=n==="mimic"?G(t*.62,-.52,.52):t,c=n==="mimic"?G(s*.62,-.52,.52):s,h={id:r,kind:e,x:l,y:c,vx:n==="mimic"?0:-l*.24,vy:n==="mimic"?0:-c*.24,hp:a[e],maxHp:a[e],radius:o[e],phase:this.rng()*Math.PI*2,stunTimer:0,slowFactor:1,armorShield:e==="prism_sentinel"&&!n?1:0,trailTimer:0,ecologyRole:n,mimicRevealed:n==="mimic"?!1:void 0};return this.enemies.push(h),this.spawnPulse(l,c,.14,n==="mimic"?"#ffe184":n==="manta"?"#63e8ff":n==="weaver"?"#63f5b8":e==="prism_sentinel"?"#63e8ff":"#ff6b8b",.45),h}spawnDew(){const e=this.rng()*Math.PI*2,t=.2+this.rng()*.44;this.spawnDewAt(Math.cos(e)*t,Math.sin(e)*t)}spawnDewAt(e,t){const s=["gold","magenta","emerald"],i=s[Math.floor(this.rng()*s.length)];this.dews.push({id:this.nextEntityId++,x:G(e,-.75,.75),y:G(t,-.75,.75),vx:0,vy:0,targetBand:i,life:11.5,maxLife:11.5,value:250})}updateDews(e){for(let t=this.dews.length-1;t>=0;t--){const s=this.dews[t];if(s.life-=e,s.life<=0){this.dews.splice(t,1);continue}const i=this.fluid.sampleGradient(s.x,s.y),a=this.fluid.sampleThicknessNm(s.x,s.y),o=a>=200&&a<=475?1.45:1,n=(1+this.stats.goldWaveSpeedBonus)*o;if(s.vx=(s.vx+i.x*58e-5*n)*Math.pow(.91,e*60),s.vy=(s.vy+i.y*58e-5*n)*Math.pow(.91,e*60),this.pointerDown){const l=this.pointerPos.x-s.x,c=this.pointerPos.y-s.y,h=Math.hypot(l,c);if(h<.135){this.collectDew(t);continue}if(h<.34){const u=(1-h/.34)*2.6*o;s.vx+=l/(h+.01)*u*e,s.vy+=c/(h+.01)*u*e}}s.x+=s.vx*e,s.y+=s.vy*e;const r=Math.hypot(s.x,s.y);r>.8&&(s.x=s.x/r*.8,s.y=s.y/r*.8,s.vx*=-.5,s.vy*=-.5)}}updateEnemies(e){for(let t=this.enemies.length-1;t>=0;t--){const s=this.enemies[t];if(s.hp<=0){this.enemyTelegraphed.delete(s.id),this.trappedEnemyIdsSet.delete(s.id),this.enemies.splice(t,1);continue}if(this.trappedEnemyIdsSet.has(s.id))continue;s.phase+=e*3.6,s.stunTimer=Math.max(0,s.stunTimer-e);const i=this.fluid.sampleThicknessNm(s.x,s.y),a=i>450?.62-this.stats.emeraldSlowBoost*.5:1,o=s.kind==="thermal_mite"&&this.isNearFeatureKind(s.x,s.y,"frost_vent",1.15)?.45:1;if(s.slowFactor=G(a*o,.25,1),this.isNearFeatureKind(s.x,s.y,"sunbeam",1)&&i>260){const h=36+this.stats.causticBurnDps;s.hp-=h*e,s.armorShield>0&&(s.armorShield=0,this.spawnCallout(s.x,s.y,"CAUSTIC CRACK!","#ffd166",.9))}else this.stats.causticBurnDps>0&&i>=330&&i<=470&&(s.hp-=this.stats.causticBurnDps*e);if(s.hp<=0){this.shredEnemy(s,"#ffd166","CAUSTIC");continue}if(this.stats.pinGravityPull>0)for(const h of this.chamber.features){if(h.kind!=="pin")continue;const u=h.x-s.x,d=h.y-s.y,f=Math.hypot(u,d);f>h.radius&&f<.44&&(s.vx+=u/f*this.stats.pinGravityPull*1.4*e,s.vy+=d/f*this.stats.pinGravityPull*1.4*e)}s.stunTimer<=0&&this.stepEnemyBehavior(s,e,i);const r=Math.pow(.91,e*60);s.vx*=r,s.vy*=r,s.x+=s.vx*e,s.y+=s.vy*e;const l=Math.hypot(s.vx,s.vy);l>.14&&this.fluid.applyWaveRipple(s.x,s.y,s.radius*1.6,-Math.min(.45,l*.38)*e*14);const c=Math.hypot(s.x,s.y);if(c>.84){const h=s.x/c,u=s.y/c;s.x=h*.84,s.y=u*.84,s.vx-=h*.4,s.vy-=u*.4}for(const h of this.chamber.features){if(h.kind!=="pin")continue;const u=s.x-h.x,d=s.y-h.y,f=Math.hypot(u,d),v=h.radius+s.radius;f<v&&f>.001&&(s.x=h.x+u/f*v,s.y=h.y+d/f*v)}}}stepEnemyBehavior(e,t,s){const i=s<150?1-this.stats.silverDrainResist:1;if(e.ecologyRole==="manta"){const a=this.fluid.sampleWaveHeight(e.x,e.y),o=this.fluid.sampleWaveSlope(e.x,e.y),n=1+Math.min(1.4,Math.abs(a)*1.15),r=Math.atan2(e.y,e.x)+t*.9*n,l=.46+Math.sin(e.phase*.8)*.18;e.vx+=((Math.cos(r)*l-e.x)*1.9+o.x*1.45)*e.slowFactor*t,e.vy+=((Math.sin(r)*l-e.y)*1.9+o.y*1.45)*e.slowFactor*t;return}if(e.ecologyRole==="weaver"){const a=Math.atan2(e.y,e.x)+t*.45*e.slowFactor,o=Math.cos(a)*.54,n=Math.sin(a)*.54;if(e.vx+=(o-e.x)*1.8*t,e.vy+=(n-e.y)*1.8*t,e.trailTimer+=t,!Array.from(this.silkFilamentOwners.values()).includes(e.id)&&e.trailTimer>=1.6&&this.silkFilaments.length<3){e.trailTimer=0;const l=Math.atan2(e.y,e.x)+Math.PI*(.75+this.rng()*.5),c=this.nextEntityId++;this.silkFilaments.push({id:c,x1:e.x,y1:e.y,x2:Math.cos(l)*.62,y2:Math.sin(l)*.62,cutProgress:0}),this.silkFilamentOwners.set(c,e.id),this.spawnPulse(e.x,e.y,.2,"#ffd86b",.65)}return}if(e.ecologyRole==="mimic"){if(!e.mimicRevealed){const c=Math.abs(this.fluid.sampleWaveHeight(e.x,e.y))>.36,h=this.pointerDown&&Math.hypot(this.pointerPos.x-e.x,this.pointerPos.y-e.y)<.36;if(c||h)e.mimicRevealed=!0,this.spawnPulse(e.x,e.y,.32,"#ff5d8f",.95),this.renderer.spawnBurstParticles(e.x,e.y,"#ff5d8f",16),this.playSfxSpatial("sfx_meta_crackle",1.35,.88,e.x),this.haptic(12),this.spawnCallout(e.x,e.y+.12,"MIMIC SPRUNG!","#ff6b8b",1.08),this.hudDirty=!0;else{e.vx+=Math.cos(e.phase*.7)*.08*t,e.vy+=Math.sin(e.phase*.7)*.08*t;return}}const a=this.pointerDown?this.pointerPos.x:0,o=this.pointerDown?this.pointerPos.y:0,n=a-e.x,r=o-e.y,l=Math.hypot(n,r)+.001;e.vx+=n/l*.92*e.slowFactor*t*2.5,e.vy+=r/l*.92*e.slowFactor*t*2.5;return}if(e.kind==="capillary_spider"){let a=Math.sin(this.simTime*.95+e.id)*.34,o=Math.cos(this.simTime*.85+e.id)*.34;if(this.pointerDown)a=this.pointerPos.x,o=this.pointerPos.y;else if(this.dews.length>0){const h=this.dews[e.id%this.dews.length];a=h.x,o=h.y}const n=a-e.x,r=o-e.y,l=Math.hypot(n,r)+.001,c=.72*e.slowFactor;e.vx+=(n/l*c+Math.cos(e.phase*2.1)*.14)*t*2.6,e.vy+=(r/l*c+Math.sin(e.phase*2.1)*.14)*t*2.6}else if(e.kind==="meniscus_leech"){const a=Math.hypot(e.x,e.y);a>.46&&(e.vx+=-e.x/a*.28*e.slowFactor*t*2.3,e.vy+=-e.y/a*.28*e.slowFactor*t*2.3),this.fluid.applyLeechDrain(e.x,e.y,.11,58*i*t),e.trailTimer+=t,e.trailTimer>1.75&&s<75&&!this.enemyTelegraphed.has(e.id)&&(this.enemyTelegraphed.add(e.id),this.spawnPulse(e.x,e.y,.17,"#e642ff",.72)),e.trailTimer>2.2&&s<38&&(e.trailTimer=0,this.enemyTelegraphed.delete(e.id),this.trySpawnMetastableHole(e.x,e.y,.054))}else if(e.kind==="prism_sentinel"){const a=Math.atan2(e.y,e.x)+t*.58*e.slowFactor,o=.42+Math.sin(e.phase*.7)*.16,n=Math.cos(a)*o,r=Math.sin(a)*o;e.vx+=(n-e.x)*2*t,e.vy+=(r-e.y)*2*t,this.fluid.applyLeechDrain(e.x,e.y,.08,22*i*t)}else if(e.kind==="rival_skimmer"){const a=Math.sin(this.simTime*.9+e.id*1.7)*.62,o=Math.sin(this.simTime*1.8+e.id*1.1)*.46,n=a-e.x,r=o-e.y,l=Math.hypot(n,r)+.001;e.vx+=n/l*1.02*e.slowFactor*t*2.7,e.vy+=r/l*1.02*e.slowFactor*t*2.7,this.fluid.applyLeechDrain(e.x-e.vx*.06,e.y-e.vy*.06,.09,46*i*t),e.trailTimer+=t,e.trailTimer>2.7&&s<80&&!this.enemyTelegraphed.has(e.id)&&(this.enemyTelegraphed.add(e.id),this.spawnPulse(e.x,e.y,.16,"#ff52d9",.72)),e.trailTimer>3.15&&s<42&&(e.trailTimer=0,this.enemyTelegraphed.delete(e.id),this.trySpawnMetastableHole(e.x,e.y,.054))}else if(e.kind==="thermal_mite"){const o=!this.stats.thermalShield&&this.isNearFeatureKind(e.x,e.y,"molten_vent",1.3)?1.6:1.05,n=e.phase*1.45+Math.sin(this.simTime*2.1+e.id);e.vx+=Math.cos(n)*.8*e.slowFactor*o*t*2.5,e.vy+=Math.sin(n)*.8*e.slowFactor*o*t*2.5,this.stats.thermalShield||this.fluid.applyLeechDrain(e.x,e.y,.085,38*i*t)}}shredEnemy(e,t,s){const i=this.enemies.indexOf(e);i!==-1&&this.enemies.splice(i,1),this.enemyTelegraphed.delete(e.id),this.trappedEnemyIdsSet.delete(e.id),e.ecologyRole==="mimic"&&(this.earnedEssences+=45,this.spawnDewAt(e.x+.08,e.y-.06),this.spawnDewAt(e.x-.08,e.y+.06)),this.shredsTotal+=1,this.shredStreak=Math.min(16,this.shredStreak+1);const a=this.overdriveActive?7:9;this.chain=this.shredStreak>=a?5:this.shredStreak>=6?4:this.shredStreak>=4?3:this.shredStreak>=2?2:1,this.chainDecayTimer=this.overdriveActive?2.9:2.55,this.bestChainInRun=Math.max(this.bestChainInRun,this.chain);const o=this.act.number===1&&this.focalSpot!==null&&Math.hypot(e.x-this.focalSpot.x,e.y-this.focalSpot.y)<=this.focalSpot.radius+.08,n=[0,260,480,920,1750,3200,4800][this.chain]??260,r=this.overdriveActive?1.5:1,l=o?2:1,c=Math.round(n*this.stats.shredScoreMultiplier*r*l);if(this.score+=c,this.pearlCharge+=this.stats.shredPearlRefill+(o?.28:0),this.checkPearlRefill(),this.addResonance(.18+Math.min(.18,this.chain*.045)),this.overdriveActive&&this.queueZoneCascade(e.x,e.y,n,t),this.chain>=3&&(this.chainBloom=Math.min(1,this.chain>=5?1:this.chain===4?.85:.58),this.spawnPulse(e.x,e.y,.52+this.chain*.06,this.chain>=5?"#ff7be8":"#ffd86b",1.15),this.chain>=4&&this.spawnPulse(0,0,.92,"#63e8ff",.85)),this.overdriveActive){this.spawnPulse(e.x,e.y,.38,"#ffd86b",.95),this.renderer.spawnBurstParticles(e.x,e.y,"#ffd86b",14);const m=this.holes[0];for(const p of this.enemies){const y=Math.hypot(p.x-e.x,p.y-e.y);if(y>.01&&y<.48){const b=m?m.x-p.x:e.x-p.x,x=m?m.y-p.y:e.y-p.y,S=Math.max(.02,Math.hypot(b,x));p.vx+=b/S*1.45,p.vy+=x/S*1.45}}}const h=this.onboarding.active&&this.onboarding.step===1,u=this.chain>=2||h;this.chain>=4?(this.hitstopTimer=.088,this.cameraPunch=1,this.shakeAmount=Math.min(1,this.shakeAmount+.82)):this.chain===3?(this.hitstopTimer=.082,this.cameraPunch=Math.max(this.cameraPunch,.8),this.shakeAmount=Math.min(1,this.shakeAmount+.62)):u?(this.hitstopTimer=.08,this.cameraPunch=Math.max(this.cameraPunch,.64),this.shakeAmount=Math.min(1,this.shakeAmount+.48)):(this.hitstopTimer=.048,this.cameraPunch=Math.max(this.cameraPunch,.36),this.shakeAmount=Math.min(1,this.shakeAmount+.34)),this.hitstopFlash=u?1:.88;const d=22+Math.min(18,this.chain*4);this.renderer.spawnBurstParticles(e.x,e.y,t,d),this.renderer.spawnBurstParticles(e.x,e.y,this.chain>=3?"#ffd166":"#a8e8ff",10),this.spawnPulse(e.x,e.y,u?.28:.18,this.chain>=3?"#ffd166":"#e8f6ff",u?.9:.55);const f=h?Math.max(2,this.chain):this.chain;this.playComboAudio(f,e.x),this.haptic(u?18:12);const v=this.chain>=5?"16× TRANSCEND":this.chain===4?"8× SOVEREIGN":this.chain===3?"4× CASCADE":this.chain===2?"2× CHAIN":s??"SHRED";this.spawnCallout(e.x,e.y,`${v} +${c}`,this.chain>=3?"#ffd166":"#ffffff",.98+Math.min(.48,this.chain*.11)),h&&this.advanceOnboarding(2),this.hudDirty=!0}updateBoss(e){const t=this.boss;if(!t)return;t.hitFlash=Math.max(0,t.hitFlash-e*4.5),t.vulnerableTimer=Math.max(0,t.vulnerableTimer-e),this.bossInvulnTimer=Math.max(0,this.bossInvulnTimer-e),this.bossDamageIcd=Math.max(0,this.bossDamageIcd-e),t.angle+=e*(.55+t.phaseIndex*.28),this.fluid.applyWaveRipple(t.x,t.y,.18,-.32*e*12);const s=t.hp/t.maxHp,i=s<=.33?2:s<=.66?1:0;if(i>t.phaseIndex){t.phaseIndex=i,this.bossInvulnTimer=1.4,this.bossDamageIcd=.75,t.attackTimer=1.35,this.bossTelegraphed=!1,this.score+=Math.round(1200*this.stats.shredScoreMultiplier),this.fluid.applyPearlWave(t.x,t.y,.72,1.25);for(let l=this.holes.length-1;l>=0;l--){const c=this.holes[l];Math.hypot(c.x-t.x,c.y-t.y)<.48&&(this.fluid.applyHealPatch(c.x,c.y,c.radius+.16,175),this.holes.splice(l,1))}this.hitstopTimer=.052,this.hitstopFlash=1,this.cameraPunch=1,this.cameraZoom=1,this.shakeAmount=.96,this.spawnPulse(t.x,t.y,.86,"#ff5d8f",1.3),this.spawnPulse(t.x,t.y,.56,"#ffd86b",1.05),this.renderer.spawnBurstParticles(t.x,t.y,"#ff5d8f",36),this.renderer.spawnBurstParticles(t.x,t.y,"#ffd166",20),this.playSfxSpatial("sfx_boss_hit",.76,1.05,t.x),this.playSubThumpAudio(1,82),this.haptic(24),this.callouts=[];const o=i===1?"II":"III",n=t.def.phases[i],r=t.def.id==="boss_absolute_zero"&&i===2;this.bossPhaseBanner=r?"PHASE III · ECLIPSE FRACTURE":`PHASE ${o} · ${n.label.toUpperCase()}`,this.bossPhaseBannerTimer=2.6,r?(this.playOverdriveAudio(),this.spawnCallout(t.x,G(t.y+.24,-.45,.52),"ECLIPSE FRACTURE!","#ffd86b",1.2)):this.spawnCallout(t.x,G(t.y+.24,-.45,.52),`PHASE ${o} BREAK!`,"#ff8fab",1.16),t.def.id==="boss_broodmother"&&(t.silkNodes=this.buildBossSilkNodes(t.def.id,3+i)),this.hudDirty=!0}const a=t.def.phases[t.phaseIndex];if(t.def.id==="boss_broodmother"){this.solarBeams=[],this.rivalStylus=null,this.thermalRing=null,t.x=Math.cos(t.angle*.55)*.18,t.y=Math.sin(t.angle*.75)*.16;for(const o of t.silkNodes)o.active&&this.fluid.applyLeechDrain(o.x,o.y,.1,(26+t.phaseIndex*10)*e);this.broodEggSpawnTimer-=e,this.broodEggSpawnTimer<=0&&this.broodEggs.length<3&&(this.broodEggSpawnTimer=Math.max(3.6,5.2-t.phaseIndex*.65),this.spawnBroodEggWave(t.phaseIndex>=2?3:2));for(let o=this.broodEggs.length-1;o>=0;o--){const n=this.broodEggs[o];n.progress+=e/4.2,this.fluid.applyWaveRipple(n.x,n.y,.14,-.35*e*10),n.progress>=1&&(this.broodEggs.splice(o,1),this.spawnPulse(n.x,n.y,.26,"#ffb74d",.85),this.renderer.spawnBurstParticles(n.x,n.y,"#ffb74d",14),this.enemies.length<this.chamber.maxEnemies&&this.spawnEnemyAt("capillary_spider",n.x,n.y))}}else if(t.def.id==="boss_helios"){this.broodEggs=[],this.thermalRing=null,t.x=Math.cos(t.angle*.85)*.36,t.y=Math.sin(t.angle*.85)*.36;const o=1+t.phaseIndex;this.solarBeams=[];for(let n=0;n<o;n++){const r=t.angle*.92+n/o*Math.PI*2;this.solarBeams.push({angle:r,width:.08+t.phaseIndex*.015,intensity:.8+t.phaseIndex*.1});const l=G(t.x+Math.cos(r)*.45,-.78,.78),c=G(t.y+Math.sin(r)*.45,-.78,.78);this.fluid.applyLeechDrain(l,c,.1,(26+t.phaseIndex*10)*e)}this.rivalStylus=null}else if(t.def.id==="boss_lung"){this.solarBeams=[],this.rivalStylus=null,this.broodEggs=[],t.x=Math.sin(t.angle*.4)*.08,t.y=Math.cos(t.angle*.4)*.08,t.domeRadius=Math.min(.56,t.domeRadius+e*(.042+t.phaseIndex*.018)),this.fluid.applyLeechDrain(t.x,t.y,t.domeRadius*.9,28*e);const o=this.renderer;this.thermalRing?this.thermalRing.inhaling?(this.thermalRing.radius-=e*.52,this.thermalRing.intensity=G(.65+(.72-this.thermalRing.radius)*.6,.65,1),o.injectThermalPulse?.(this.thermalRing.radius,!0),this.thermalRing.radius<=.16&&(this.thermalRing.inhaling=!1,this.thermalRing.radius=.16,this.thermalRing.intensity=1,this.fluid.applyPearlWave(t.x,t.y,.46,.88),this.spawnPulse(t.x,t.y,.52,"#ff8a4c",1.05),this.playSfxSpatial("sfx_rupture_pop",.88,.85,t.x))):(this.thermalRing.radius+=e*(.44+t.phaseIndex*.08),this.thermalRing.intensity=G(1-(this.thermalRing.radius-.16)*.7,.3,1),o.injectThermalPulse?.(this.thermalRing.radius,!1),this.thermalRing.radius>=.88&&(this.thermalRing=null,this.thermalCycleTimer=Math.max(2.3,3.4-t.phaseIndex*.45))):(this.thermalCycleTimer-=e,this.thermalCycleTimer<=0&&(this.thermalRing={radius:.72,intensity:.72,inhaling:!0}))}else if(t.def.id==="boss_sovereign"){this.solarBeams=[],this.broodEggs=[],this.thermalRing=null;const o=this.pointerDown?-this.pointerPos.x*.72:Math.cos(t.angle)*.44,n=this.pointerDown?-this.pointerPos.y*.72:Math.sin(t.angle*1.2)*.42,r=t.x,l=t.y;t.x+=(o-t.x)*Math.min(1,e*(2.6+t.phaseIndex*.8)),t.y+=(n-t.y)*Math.min(1,e*(2.6+t.phaseIndex*.8));const c=(t.x-r)/Math.max(.005,e),h=(t.y-l)/Math.max(.005,e);this.fluid.applyStylusStroke(t.x,t.y,t.x-r,t.y-l,.55,.85+t.phaseIndex*.2),this.rivalStylus?(this.rivalStylus.x=t.x,this.rivalStylus.y=t.y,this.rivalStylus.vx=c,this.rivalStylus.vy=h,this.rivalStylus.active=!0):this.rivalStylus={x:t.x,y:t.y,vx:c,vy:h,active:!0,trail:[]};const u=this.rivalStylus.trail[this.rivalStylus.trail.length-1];(!u||Math.hypot(t.x-u.x,t.y-u.y)>=.045)&&(this.rivalStylus.trail.push({x:t.x,y:t.y}),this.rivalStylus.trail.length>20&&this.rivalStylus.trail.shift())}else if(t.def.id==="boss_absolute_zero"){this.solarBeams=[],this.rivalStylus=null,t.x=Math.sin(t.angle*.5)*.14,t.y=Math.cos(t.angle*.65)*.14,this.fluid.applyWaveRipple(t.x,t.y,.34,-.78*e*14);const o=t.angle*2.1;this.fluid.applyLeechDrain(Math.cos(o)*.45,Math.sin(o)*.45,.15,(42+t.phaseIndex*14)*e)}t.attackTimer-=e,t.attackTimer<=.75&&!this.bossTelegraphed&&(this.bossTelegraphed=!0,this.spawnPulse(t.x,t.y,.36,"#ff8fab",.88)),t.attackTimer<=0&&(t.attackTimer=a.attackIntervalSec,this.bossTelegraphed=!1,this.executeBossPattern(t,a.pattern))}executeBossPattern(e,t){if(t==="silk_drain"){for(const i of e.silkNodes)i.active||(i.active=!0);const s=e.silkNodes[Math.floor(this.rng()*Math.max(1,e.silkNodes.length))];s&&(this.trySpawnMetastableHole(s.x,s.y,.055),this.spawnPulse(s.x,s.y,.24,"#e89b5a",.7)),this.enemies.length<this.chamber.maxEnemies&&this.spawnEnemyAt("capillary_spider",e.x+.12,e.y)}else if(t==="prism_sweep"){const s=2+e.phaseIndex;for(let i=0;i<s;i++){const a=e.angle+i/s*Math.PI*2,o=Math.cos(a)*.45,n=Math.sin(a)*.45;this.spawnPulse(o,n,.26,"#ffd166",.85),this.fluid.applyLeechDrain(o,n,.14,145),i===0&&this.trySpawnMetastableHole(o,n,.055)}}else if(t==="pressure_dome"){const s=2+e.phaseIndex;for(let i=0;i<s;i++){const a=e.angle+i/s*Math.PI*2,o=e.x+Math.cos(a)*Math.max(.24,e.domeRadius),n=e.y+Math.sin(a)*Math.max(.24,e.domeRadius);this.trySpawnMetastableHole(G(o,-.66,.66),G(n,-.66,.66),.055)}this.spawnPulse(e.x,e.y,e.domeRadius+.18,"#ff7b4a",1)}else if(t==="mirror_wake")this.trySpawnMetastableHole(G(e.x,-.66,.66),G(e.y,-.66,.66),.058),this.enemies.length<this.chamber.maxEnemies&&this.spawnEnemyAt("rival_skimmer",-e.x*.6,-e.y*.6);else if(t==="zero_collapse"){const s=2+e.phaseIndex;for(let i=0;i<s;i++){const a=e.angle*1.5+i/s*Math.PI*2;this.trySpawnMetastableHole(Math.cos(a)*.46,Math.sin(a)*.46,.058)}this.spawnPulse(0,0,.78,"#b88cff",1.05),this.playSfxSpatial("sfx_meta_crackle",.82,.95,0)}}damageBoss(e,t,s=!1){const i=this.boss;if(!i||this.bossInvulnTimer>0||!s&&this.bossDamageIcd>0)return;const a=i.vulnerableTimer>0?1.55:1,o=Math.round(i.maxHp*.22),n=Math.min(o,Math.round(e*(1+this.stats.bossDamageBonus)*a));i.hp=Math.max(0,i.hp-n),i.hitFlash=1,this.bossDamageIcd=.75,this.score+=Math.round(n*3.4*this.stats.shredScoreMultiplier),this.addResonance(.26),this.hitstopTimer=Math.max(this.hitstopTimer,.06),this.hitstopFlash=Math.max(this.hitstopFlash,.9),this.cameraPunch=Math.max(this.cameraPunch,.62),this.tiltRecoil.x=G(this.tiltRecoil.x+i.x*.32,-.4,.4),this.tiltRecoil.y=G(this.tiltRecoil.y+i.y*.32,-.4,.4),this.fluid.applyWaveRipple(i.x,i.y,.28,-1.85),this.shakeAmount=Math.min(1,this.shakeAmount+.48),this.renderer.spawnBurstParticles(i.x,i.y,"#ffd166",26),this.playSfxSpatial("sfx_boss_hit",1,.98,i.x),this.haptic(18),this.spawnCallout(i.x,i.y+.1,`${t} -${n}`,"#ffd166",1.12),this.hudDirty=!0}updateHolesAndRims(e){let t=0;const s=this.getEffectiveBoundaryRadius();for(let i=this.holes.length-1;i>=0&&this.holes.length!==0;i--){const a=this.holes[i];if(!a)continue;if(a.age+=e,a.state==="metastable"){if(a.metaTimer-=e,a.radius=.056+(1-G(a.metaTimer/Math.max(.1,a.metaDuration),0,1))*.028,this.fluid.applyHoleVoid(a.x,a.y,a.radius,!1),a.metaTimer<.48){const r=a.radius+.22;for(const l of this.enemies){const c=a.x-l.x,h=a.y-l.y,u=Math.hypot(c,h);if(u>.02&&u<r){const d=1-u/r;l.vx+=c/u*(1.85*d)*e,l.vy+=h/u*(1.85*d)*e}}}a.metaTimer<=0&&(a.state="ruptured",a.radius=.098,this.shakeAmount=Math.min(1,this.shakeAmount+.28),this.cameraPunch=Math.max(this.cameraPunch,.28),this.renderer.spawnBurstParticles(a.x,a.y,"#ffffff",18),this.spawnPulse(a.x,a.y,.22,"#e8f6ff",.72),this.playSfxSpatial("sfx_rupture_pop",1,.96,a.x),this.haptic(8),this.simTime-this.lastSnapPopCalloutTime>=.65&&(!this.boss||this.callouts.length<2)&&(this.lastSnapPopCalloutTime=this.simTime,this.spawnCallout(a.x,a.y,"SNAP-POP!","#ffffff",1.02)))}else{let r=1;this.isNearFeatureKind(a.x,a.y,"frost_vent",1.15)&&(r*=.56),!this.stats.thermalShield&&this.isNearFeatureKind(a.x,a.y,"molten_vent",1.15)&&(r*=1.38),this.onboarding.active&&this.onboarding.step===2&&(r*=.24),a.radius+=.145*this.stats.tearExpandScale*r*e,this.fluid.applyHoleVoid(a.x,a.y,a.radius,!0);const l=a.radius+.088+this.stats.rimShredRadiusBonus*.14,c=l+.17;for(let h=this.enemies.length-1;h>=0&&this.enemies.length!==0;h--){const u=this.enemies[h];if(!u||this.trappedEnemyIdsSet.has(u.id))continue;const d=a.x-u.x,f=a.y-u.y,v=Math.hypot(d,f);if(v<=l+u.radius){if(u.armorShield>0)u.armorShield=0,u.stunTimer=.7,u.vx+=-d/(v+.01)*1.45,u.vy+=-f/(v+.01)*1.45,this.spawnCallout(u.x,u.y,"ARMOR BROKEN!","#63e8ff",.98),this.renderer.spawnBurstParticles(u.x,u.y,"#63e8ff",16),this.playSfxSpatial("sfx_rupture_pop",1.32,.75,u.x);else if(a.kills+=1,this.shredEnemy(u,"#ffffff"),this.holes[i]!==a)break}else if(v<=c+u.radius){const m=G(1-(v-(l+u.radius))/.17,0,1),p=1/Math.max(.01,v),y=(2.8+m*4.8)*e;u.vx+=d*p*y,u.vy+=f*p*y;const b=Math.sin(this.simTime*54+u.id*7.3)*.011*m;u.x+=-f*p*b,u.y+=d*p*b}}if(this.boss){const h=Math.hypot(this.boss.x-a.x,this.boss.y-a.y),u=this.boss.def.id==="boss_lung"?Math.max(.2,this.boss.domeRadius):.18;if(h<=l+u){const d=175+this.chain*32;this.boss.def.id==="boss_lung"&&(this.boss.domeRadius=.14),this.damageBoss(d,"RIM SHATTER"),this.fluid.applyHealPatch(a.x,a.y,a.radius+.16,180),this.holes.splice(i,1);continue}for(const d of this.boss.silkNodes)d.active&&Math.hypot(d.x-a.x,d.y-a.y)<=l+.06&&(d.active=!1,this.renderer.spawnBurstParticles(d.x,d.y,"#ff5d8f",20),this.playSfxSpatial("sfx_stitch_weld",1.32,.9,d.x),this.damageBoss(95,"VEIN SEVERED"))}}const o=Math.hypot(a.x,a.y)+a.radius,n=s-o;if(a.dangerRatio=G(1-n/.28,0,1),t=Math.max(t,a.dangerRatio),n<=0)if(this.onboarding.active)a.x*=.55,a.y*=.55,a.radius=Math.min(a.radius,.18),this.spawnCallout(a.x,a.y,"SLASH TO SEAL!","#ffd166",1.02);else if(this.stats.rimGraceShield&&!this.rimGraceUsed)this.rimGraceUsed=!0,this.rimBreachCooldown=.95,a.x*=.55,a.y*=.55,a.radius=.12,this.fluid.applyPearlWave(a.x,a.y,.52,1.25),this.spawnPulse(a.x,a.y,.6,"#ffd782",1.2),this.playStitchAudio(!0,.2,a.x),this.shakeAmount=.9,this.cameraPunch=.72,this.spawnCallout(a.x,a.y,"RIM SAFEGUARD!","#ffd782",1.12),this.hudDirty=!0;else if(this.rimBreachCooldown>0){this.fluid.applyHealPatch(a.x,a.y,a.radius+.18,175),this.holes.splice(i,1);continue}else if(this.rimShields>1){this.rimShields-=1,this.rimIntegrity=this.rimShields/this.maxRimShields,this.zeroPopBonus=!1,this.rimBreachCooldown=.95,this.fluid.applyHealPatch(a.x,a.y,a.radius+.24,210),this.fluid.applyPearlWave(0,0,.85,.9),this.holes.splice(i,1);for(const r of this.holes)r.x*=.65,r.y*=.65,r.radius=Math.min(r.radius,.14);this.hitstopTimer=.105,this.hitstopFlash=1,this.cameraPunch=.92,this.shakeAmount=.88,this.spawnPulse(0,0,.92,"#ff7b89",1.25),this.spawnPulse(0,0,.58,"#ffd166",.95),this.renderer.spawnBurstParticles(a.x*.85,a.y*.85,"#ff8fab",30),this.playSfxSpatial("sfx_rim_shatter",1.22,.88,a.x),this.playStitchAudio(!0,.25,0),this.playSubThumpAudio(.95,78),this.haptic(24),this.callouts=[],this.spawnCallout(0,.14,this.rimShields===1?"LAST SHIELD!":`SHIELD (${this.rimShields} LEFT)`,this.rimShields===1?"#ff6b8b":"#ffd166",1.15),this.hudDirty=!0;continue}else{this.rimShields=0,this.rimIntegrity=0,this.triggerDefeat("RIM RUPTURED");return}}this.rimDanger=t,this.rimDanger>.56&&this.playSfxSpatial("sfx_rim_warning",.95+this.rimDanger*.28,.78,0)}getEffectiveBoundaryRadius(){switch(this.chamber.frameShape){case"hex":return .91;case"split":case"crucible":return .92;default:return .95}}updateStitches(e){for(let t=this.stitches.length-1;t>=0;t--){const s=this.stitches[t];if(s.life-=e,s.life<=0){this.stitchMeta.delete(s.id),this.stitches.splice(t,1);continue}const i=this.stitchMeta.get(s.id);if(i){const a=s.maxLife-s.life;if(i.isGuide){const o=G(a/(s.maxLife*.55),0,1),n=Math.cos(i.angle),r=Math.sin(i.angle);s.x1=i.cx-n*i.baseSpan,s.y1=i.cy-r*i.baseSpan,s.x2=i.cx+n*i.baseSpan*(o*2-1),s.y2=i.cy+r*i.baseSpan*(o*2-1)}else{const o=G(s.life/Math.max(.05,s.maxLife),0,1),n=1+Math.exp(-a*10.5)*Math.cos(a*30)*.34-(1-o)*.26,r=Math.max(.08,i.baseSpan*n),l=Math.cos(i.angle),c=Math.sin(i.angle);s.x1=i.cx-l*r,s.y1=i.cy-c*r,s.x2=i.cx+l*r,s.y2=i.cy+c*r}}}}updatePulses(e){for(let t=this.pulses.length-1;t>=0;t--){const s=this.pulses[t];s.life-=e*2.1,s.radius=s.maxRadius*(1-G(s.life,0,1)),s.life<=0&&this.pulses.splice(t,1)}}updateCallouts(e){for(let t=this.callouts.length-1;t>=0;t--){const s=this.callouts[t];s.life-=e,s.y+=e*.11,s.life<=0&&this.callouts.splice(t,1)}}spawnPulse(e,t,s,i,a){this.pulses.push({id:this.nextEntityId++,x:e,y:t,radius:.02,maxRadius:s,life:1,strength:a,colorHex:i})}spawnCallout(e,t,s,i,a=1){const o=s.includes("OVERDRIVE")||s.includes("PRISM ZONE")||s.includes("PRISM CAGE")||s.includes("CHAIN CAGE")||s.includes("AIR SUTURE")||s.includes("SILK SEVERED")||s.includes("MIMIC SPRUNG")||s.includes("SOLAR DEFLECT")||s.includes("DUEL PARRY")||s.includes("BROOD CRUSH")||s.includes("THERMAL QUENCH")||s.includes("ECLIPSE FRACTURE")||s.includes("BRINK WELD")||s.includes("COUNTER-SLICE")||s.includes("SYNERGY")||s.includes("SOLAR OVERLOAD")||s.includes("SUTURE HARMONY")||s.includes("GRAVITY WELL")||s.includes("AEGIS ALCHEMY")||s.includes("32×")||s.includes("PHASE")||s.includes("CRESCENDO")||s.includes("CLUTCH WELD")||s.includes("DOUBLE SUTURE")||s.includes("SOLAR SCORCH")||s.includes("THUNDER CHAIN")||s.includes("16×");for(o?this.callouts=this.callouts.filter(l=>l.text.includes("OVERDRIVE")||l.text.includes("PHASE")):/^(2×|4×|8×|16×)/.test(s)&&(this.callouts=this.callouts.filter(l=>!/^(2×|4×|8×|SHRED)/.test(l.text)));this.callouts.length>=3;)this.callouts.shift();const n=G(e,-.52,.52);let r=G(t,-.58,.58);for(let l=0;l<5&&this.callouts.some(h=>Math.abs(h.x-n)<.68&&Math.abs(h.y-r)<.25);l++)r=r<.36?r+.26:r-.26;this.callouts.push({id:this.nextEntityId++,x:n,y:G(r,-.62,.62),text:s,color:i,scale:G(a,.85,1.15),life:o?1.15:.92,maxLife:o?1.15:.92})}advanceOnboarding(e){if(this.onboardingPulseTimer=.05,e===1){this.onboarding={active:!0,step:1,stepProgress:.1,promptTitle:"2/4  LET IT POP TO SHRED",promptHint:"Watch the expanding rim shatter the spider."};const t=this.holes[0]??this.trySpawnMetastableHole(-.04,.02,.062,.85);if(t){t.metaTimer=Math.min(t.metaTimer,.85);const s=G(t.x+.15,-.55,.55),i=G(t.y+.05,-.55,.55);this.spawnEnemyAt("capillary_spider",s,i)}this.playOnboardingAudio(0)}else if(e===2){if(this.onboarding={active:!0,step:2,stepProgress:0,promptTitle:"3/4  SLASH ACROSS THE HOLE",promptHint:"Swipe straight through the black tear to weld it shut."},this.holes.length===0){const t=this.trySpawnMetastableHole(0,-.02,.12,.08);t&&(t.state="ruptured",t.radius=.14)}else{const t=this.holes[0];t.state="ruptured",t.radius=G(t.radius,.13,.22),t.x=G(t.x,-.35,.35),t.y=G(t.y,-.35,.35)}this.playOnboardingAudio(1)}else if(e===3){this.clearGuideStitches();for(const t of this.holes)this.fluid.applyHealPatch(t.x,t.y,t.radius+.14,160);this.holes=[],this.onboarding={active:!0,step:3,stepProgress:0,promptTitle:"4/4  TAP FOR SHOCKWAVE",promptHint:"Tap anywhere to blast enemies back and heal the film."},this.pearls=this.stats.maxPearls,this.spawnEnemyAt("capillary_spider",-.24,.12),this.spawnEnemyAt("capillary_spider",.24,-.1),this.playOnboardingAudio(2)}else this.clearGuideStitches(),this.onboarding={active:!1,step:4,stepProgress:1,promptTitle:"",promptHint:""},this.save={...this.save,onboardingCompleted:!0},fe(this.save),this.score+=500,this.spawnTimer=1.6,this.spawnPredatorPack(),this.spawnCallout(0,.14,"READY · +500","#ffd166",1.1),this.playOnboardingAudio(3);this.notifyUI()}isNearFeatureKind(e,t,s,i){for(const a of this.chamber.features)if(a.kind===s&&Math.hypot(e-a.x,t-a.y)<=a.radius*i)return!0;return!1}triggerVictory(){if(this.mode==="endless"){this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.playOverdriveAudio(),this.renderer.spawnBurstParticles(0,0,"#ffd86b",42),this.haptic(24),this.earnedEssences=this.chamber.essenceReward,this.save={...this.save,essences:this.save.essences+this.earnedEssences,endlessBestScore:Math.max(this.save.endlessBestScore,Math.round(this.score)),endlessBestWave:Math.max(this.save.endlessBestWave,this.endlessWave)},fe(this.save),this.openReagentDraft();return}if(this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.audio.playMusic("bgm_victory"),this.audio.playVo("vo_victory"),this.renderer.spawnBurstParticles(0,0,"#ffd166",45),this.haptic(24),this.boss&&this.boss.hp<=0){const s=Math.round(this.chamber.parScore*.35)+this.rimShields*600+this.clutchWeldsTotal*500;this.score+=s;const a=["boss_broodmother","boss_helios","boss_lung","boss_sovereign","boss_absolute_zero"].indexOf(this.boss.def.id);this.newlyUnlockedRelicBoss=a>=0?a:null,this.newlyUnlockedRelicBoss!==null&&this.playRelicUnlockAudio()}else this.newlyUnlockedRelicBoss=null;let e=ga(Math.round(this.score),this.bestChainInRun,this.zeroPopBonus,this.chamber.parScore,this.chamber.parChain);if(this.boss&&this.boss.hp<=0)e<2&&this.score>=this.chamber.parScore*.72&&(e=2),this.score>=this.chamber.parScore&&(this.zeroPopBonus||this.bestChainInRun>=2||this.clutchWeldsTotal>=1)&&(e=3);else{const s=Math.max(4,this.chamber.parChain*2);e===3&&(this.shredsTotal<s||this.bestChainInRun<2&&this.clutchWeldsTotal<2)&&(e=2),e>=2&&this.shredsTotal<2&&(e=1)}this.earnedStars=e,this.earnedEssences=this.chamber.essenceReward+e*40+(this.zeroPopBonus?50:0);const t={...this.save,essences:this.save.essences+this.earnedEssences,chambers:{...this.save.chambers},dailyRecords:{...this.save.dailyRecords}};if(this.mode==="campaign"){const s=t.chambers[this.chamber.id];t.chambers[this.chamber.id]={cleared:!0,stars:Math.max(s?.stars??0,e),bestScore:Math.max(s?.bestScore??0,Math.round(this.score)),bestChain:Math.max(s?.bestChain??0,this.bestChainInRun)},t.highestUnlockedIndex=Math.min(re.length,Math.max(t.highestUnlockedIndex,this.chamber.index+1))}else if(this.mode==="daily"){const s=xs(t,this.activeDailyKey,this.score);this.dailyNewBest=s.isNewBest,this.save=s.save,this.phase="victory",this.notifyUI();return}this.save=t,fe(this.save),this.phase="victory",this.notifyUI()}triggerDefeat(e){if(this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.audio.playSfx("sfx_rim_shatter",1,1),this.renderer.spawnBurstParticles(0,0,"#ff5d8f",42),this.shakeAmount=1,this.cameraPunch=.85,this.rimIntegrity=0,this.zeroPopBonus=!1,this.haptic(24),this.spawnCallout(0,.08,e,"#ff6b8b",1.3),this.mode==="endless")this.save={...this.save,endlessBestScore:Math.max(this.save.endlessBestScore,Math.round(this.score)),endlessBestWave:Math.max(this.save.endlessBestWave,this.endlessWave)},fe(this.save);else if(this.mode==="daily"){const t=xs(this.save,this.activeDailyKey,this.score);this.dailyNewBest=t.isNewBest,this.save=t.save}this.phase="defeat",this.notifyUI()}haptic(e){if(this.save.hapticsEnabled)try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}installDiagnosticHandle(){const e=window;e.__NEWTON_BLACK__={getHud:()=>this.getHud(),getSave:()=>this.getSave(),resetOnboarding:()=>this.resetOnboarding(),startChamber:t=>this.startCampaignChamber(t),openPhase:t=>{t==="title"?this.returnToTitle():t==="atlas"?this.openAtlas():t==="atelier"?this.openAtelier():t==="codex"?this.openCodex():t==="settings"?this.openSettings():t==="reagent_draft"?this.openReagentDraft():t==="victory"?this.triggerVictory():t==="defeat"?this.triggerDefeat("DIAGNOSTIC TEST"):t==="playing"?this.continueCampaign():t==="paused"&&(this.phase="paused",this.notifyUI())},triggerDemoBurst:()=>{this.fluid.applyPearlWave(0,0,.55,1.25),this.spawnPulse(0,0,.62,"#ffd166",1.15),this.renderer.spawnBurstParticles(0,0,"#ffd166",32),this.trySpawnMetastableHole(.18,-.1,.075)},startZen:(t=1)=>this.startZen(t),setZenAct:t=>this.setZenAct(t),clearZen:()=>this.clearZen(),openRelics:()=>this.openRelics(),setRelicPreview:t=>this.setRelicPreview(t),orbitRelic:(t,s)=>this.orbitRelic(t,s),setGyroEnabled:t=>this.setGyroEnabled(t),spawnDemoBubble:(t=.06,s=.04,i=.24)=>{const a=this.isZenMode?[]:this.enemies.filter(o=>!this.trappedEnemyIdsSet.has(o.id)).slice(0,2).map(o=>o.id);return this.spawnBubbleCage(t,s,i,a)},getAudioBands:()=>this.getLiveAudioBands(),setZenAmbient:t=>this.setZenAmbient(t),snapPostcard:()=>this.snapPostcard(),triggerBubbleChainDemo:()=>{const t=this.spawnEnemyAt("capillary_spider",-.26,.08),s=this.spawnEnemyAt("capillary_spider",.12,.14),i=this.spawnEnemyAt("capillary_spider",.34,-.14),a=this.spawnBubbleCage(-.26,.08,.22,[t.id]),o=this.spawnBubbleCage(.12,.14,.22,[s.id]),n=this.spawnBubbleCage(.34,-.14,.22,[i.id]);if(a&&o&&n){a.altitude=.85,o.altitude=.85,n.altitude=.85;const r=this.bubbles.findIndex(l=>l.id===a.id);r>=0&&this.popBubble(r,"tap")}return{queuedChains:this.pendingBubbleChains.length,activeBubbles:this.bubbles.length}},spawnEcologyShowcase:()=>{const t=this.spawnEnemyAt("capillary_spider",-.34,.22,"manta"),s=this.spawnEnemyAt("meniscus_leech",.42,.24,"weaver"),i=this.spawnEnemyAt("thermal_mite",.08,-.32,"mimic"),a=this.nextEntityId++;return this.silkFilaments.push({id:a,x1:s.x,y1:s.y,x2:-.44,y2:-.26,cutProgress:0}),this.silkFilamentOwners.set(a,s.id),this.hudDirty=!0,{mantaId:t.id,weaverId:s.id,mimicId:i.id,silkFilaments:this.silkFilaments.length}},setBossPhase:t=>{if(!this.boss)return null;const s=G(Math.round(t),0,2);return s===0?(this.boss.hp=this.boss.maxHp,this.boss.phaseIndex=0):s===1?(this.boss.hp=Math.round(this.boss.maxHp*.62),this.boss.phaseIndex=0):(this.boss.hp=Math.round(this.boss.maxHp*.28),this.boss.phaseIndex=1),this.updateBoss(.016),this.hudDirty=!0,{phase:this.boss.phaseIndex,bossId:this.boss.def.id}},triggerBoss1Eggs:()=>(this.broodEggs=[{id:this.nextEntityId++,x:-.36,y:.24,progress:.42},{id:this.nextEntityId++,x:.38,y:.18,progress:.65},{id:this.nextEntityId++,x:.04,y:-.38,progress:.28}],this.hudDirty=!0,{broodEggs:this.broodEggs.length}),triggerBoss3Thermal:()=>(this.thermalRing={radius:.48,intensity:1,inhaling:!1},this.hudDirty=!0,this.thermalRing),setVictoryRelicBoss:(t=0)=>(this.newlyUnlockedRelicBoss=G(Math.round(t),0,4),this.earnedStars=3,this.phase="victory",this.notifyUI(),this.newlyUnlockedRelicBoss),getPerformance:()=>{const t=this.renderer.getQualityGovernor();return{fps:t.fps,tier:t.tier,dprCap:t.dprCap,bloomEnabled:t.bloomEnabled,meshSegments:t.meshSegments}}}}}function ws(g,e){if(e===xi)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),g;if(e===Wt||e===Ys){let t=g.getIndex();if(t===null){const o=[],n=g.getAttribute("position");if(n!==void 0){for(let r=0;r<n.count;r++)o.push(r);g.setIndex(o),t=g.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),g}const s=t.count-2,i=[];if(e===Wt)for(let o=1;o<=s;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<s;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=g.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),g}class Ra extends wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ba(t)}),this.register(function(t){return new Ia(t)}),this.register(function(t){return new Va(t)}),this.register(function(t){return new Wa(t)}),this.register(function(t){return new Ua(t)}),this.register(function(t){return new Da(t)}),this.register(function(t){return new Oa(t)}),this.register(function(t){return new Ga(t)}),this.register(function(t){return new Ha(t)}),this.register(function(t){return new Ea(t)}),this.register(function(t){return new Na(t)}),this.register(function(t){return new La(t)}),this.register(function(t){return new za(t)}),this.register(function(t){return new Fa(t)}),this.register(function(t){return new Pa(t)}),this.register(function(t){return new $a(t)}),this.register(function(t){return new qa(t)})}load(e,t,s,i){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=lt.extractUrlBase(e);o=lt.resolveURL(l,this.path)}else o=lt.extractUrlBase(e);this.manager.itemStart(e);const n=function(l){i?i(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},r=new Xs(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,function(l){try{a.parse(l,o,function(c){t(c),a.manager.itemEnd(e)},n)}catch(c){n(c)}},s,n)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,s,i){let a;const o={},n={},r=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(r.decode(new Uint8Array(e,0,4))===mi){try{o[q.KHR_BINARY_GLTF]=new ja(e)}catch(h){i&&i(h);return}a=JSON.parse(o[q.KHR_BINARY_GLTF].content)}else a=JSON.parse(r.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new no(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const h=this.pluginCallbacks[c](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),n[h.name]=h,o[h.name]=!0}if(a.extensionsUsed)for(let c=0;c<a.extensionsUsed.length;++c){const h=a.extensionsUsed[c],u=a.extensionsRequired||[];switch(h){case q.KHR_MATERIALS_UNLIT:o[h]=new _a;break;case q.KHR_DRACO_MESH_COMPRESSION:o[h]=new Za(a,this.dracoLoader);break;case q.KHR_TEXTURE_TRANSFORM:o[h]=new Ka;break;case q.KHR_MESH_QUANTIZATION:o[h]=new Ya;break;default:u.indexOf(h)>=0&&n[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(n),l.parse(s,i)}parseAsync(e,t){const s=this;return new Promise(function(i,a){s.parse(e,t,i,a)})}}function ka(){let g={};return{get:function(e){return g[e]},add:function(e,t){g[e]=t},remove:function(e){delete g[e]},removeAll:function(){g={}}}}const q={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Pa{constructor(e){this.parser=e,this.name=q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let s=0,i=t.length;s<i;s++){const a=t[s];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,s="light:"+e;let i=t.cache.get(s);if(i)return i;const a=t.json,r=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const c=new I(16777215);r.color!==void 0&&c.setRGB(r.color[0],r.color[1],r.color[2],Te);const h=r.range!==void 0?r.range:0;switch(r.type){case"directional":l=new Ut(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Mt(c),l.distance=h;break;case"spot":l=new Qs(c),l.distance=h,r.spot=r.spot||{},r.spot.innerConeAngle=r.spot.innerConeAngle!==void 0?r.spot.innerConeAngle:0,r.spot.outerConeAngle=r.spot.outerConeAngle!==void 0?r.spot.outerConeAngle:Math.PI/4,l.angle=r.spot.outerConeAngle,l.penumbra=1-r.spot.innerConeAngle/r.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+r.type)}return l.position.set(0,0,0),l.decay=2,we(l,r),r.intensity!==void 0&&(l.intensity=r.intensity),l.name=t.createUniqueName(r.name||"light_"+e),i=Promise.resolve(l),t.cache.add(s,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,s=this.parser,a=s.json.nodes[e],n=(a.extensions&&a.extensions[this.name]||{}).light;return n===void 0?null:this._loadLight(n).then(function(r){return s._getNodeRef(t.cache,n,r)})}}class _a{constructor(){this.name=q.KHR_MATERIALS_UNLIT}getMaterialType(){return ye}extendParams(e,t,s){const i=[];e.color=new I(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Te),e.opacity=o[3]}a.baseColorTexture!==void 0&&i.push(s.assignTexture(e,"map",a.baseColorTexture,He))}return Promise.all(i)}}class Ea{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class Ba{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&a.push(s.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&a.push(s.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(a.push(s.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const n=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(n,n)}return Promise.all(a)}}class Ia{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_DISPERSION}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class La{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&a.push(s.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&a.push(s.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(a)}}class Da{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_SHEEN}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new I(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const n=o.sheenColorFactor;t.sheenColor.setRGB(n[0],n[1],n[2],Te)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&a.push(s.assignTexture(t,"sheenColorMap",o.sheenColorTexture,He)),o.sheenRoughnessTexture!==void 0&&a.push(s.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(a)}}class Oa{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&a.push(s.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(a)}}class Ga{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_VOLUME}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&a.push(s.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const n=o.attenuationColor||[1,1,1];return t.attenuationColor=new I().setRGB(n[0],n[1],n[2],Te),Promise.all(a)}}class Ha{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_IOR}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Na{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_SPECULAR}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&a.push(s.assignTexture(t,"specularIntensityMap",o.specularTexture));const n=o.specularColorFactor||[1,1,1];return t.specularColor=new I().setRGB(n[0],n[1],n[2],Te),o.specularColorTexture!==void 0&&a.push(s.assignTexture(t,"specularColorMap",o.specularColorTexture,He)),Promise.all(a)}}class Fa{constructor(e){this.parser=e,this.name=q.EXT_MATERIALS_BUMP}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&a.push(s.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(a)}}class za{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:ue}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&a.push(s.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(a)}}class Va{constructor(e){this.parser=e,this.name=q.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,s=t.json,i=s.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const a=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,o)}}class Wa{constructor(e){this.parser=e,this.name=q.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,s=this.parser,i=s.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],n=i.images[o.source];let r=s.textureLoader;if(n.uri){const l=s.options.manager.getHandler(n.uri);l!==null&&(r=l)}return this.detectSupport().then(function(l){if(l)return s.loadTextureImage(e,o.source,r);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Ua{constructor(e){this.parser=e,this.name=q.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,s=this.parser,i=s.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],n=i.images[o.source];let r=s.textureLoader;if(n.uri){const l=s.options.manager.getHandler(n.uri);l!==null&&(r=l)}return this.detectSupport().then(function(l){if(l)return s.loadTextureImage(e,o.source,r);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class $a{constructor(e){this.name=q.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,s=t.bufferViews[e];if(s.extensions&&s.extensions[this.name]){const i=s.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(n){const r=i.byteOffset||0,l=i.byteLength||0,c=i.count,h=i.byteStride,u=new Uint8Array(n,r,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,h,u,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(c*h);return o.decodeGltfBuffer(new Uint8Array(d),c,h,u,i.mode,i.filter),d})})}else return null}}class qa{constructor(e){this.name=q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,s=t.nodes[e];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;const i=t.meshes[s.mesh];for(const l of i.primitives)if(l.mode!==me.TRIANGLES&&l.mode!==me.TRIANGLE_STRIP&&l.mode!==me.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=s.extensions[this.name].attributes,n=[],r={};for(const l in o)n.push(this.parser.getDependency("accessor",o[l]).then(c=>(r[l]=c,r[l])));return n.length<1?null:(n.push(this.parser.createNodeMesh(e)),Promise.all(n).then(l=>{const c=l.pop(),h=c.isGroup?c.children:[c],u=l[0].count,d=[];for(const f of h){const v=new Ne,m=new Z,p=new Js,y=new Z(1,1,1),b=new ss(f.geometry,f.material,u);for(let x=0;x<u;x++)r.TRANSLATION&&m.fromBufferAttribute(r.TRANSLATION,x),r.ROTATION&&p.fromBufferAttribute(r.ROTATION,x),r.SCALE&&y.fromBufferAttribute(r.SCALE,x),b.setMatrixAt(x,v.compose(m,p,y));for(const x in r)if(x==="_COLOR_0"){const S=r[x];b.instanceColor=new $t(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&f.geometry.setAttribute(x,r[x]);Ct.prototype.copy.call(b,f),this.parser.assignFinalMaterial(b),d.push(b)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}}const mi="glTF",et=12,Ms={JSON:1313821514,BIN:5130562};class ja{constructor(e){this.name=q.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,et),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mi)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-et,a=new DataView(e,et);let o=0;for(;o<i;){const n=a.getUint32(o,!0);o+=4;const r=a.getUint32(o,!0);if(o+=4,r===Ms.JSON){const l=new Uint8Array(e,et+o,n);this.content=s.decode(l)}else if(r===Ms.BIN){const l=et+o;this.body=e.slice(l,l+n)}o+=n}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Za{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const s=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,n={},r={},l={};for(const c in o){const h=Xt[c]||c.toLowerCase();n[h]=o[c]}for(const c in e.attributes){const h=Xt[c]||c.toLowerCase();if(o[c]!==void 0){const u=s.accessors[e.attributes[c]],d=Ke[u.componentType];l[h]=d.name,r[h]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(c){return new Promise(function(h,u){i.decodeDracoFile(c,function(d){for(const f in d.attributes){const v=d.attributes[f],m=r[f];m!==void 0&&(v.normalized=m)}h(d)},n,l,Te,u)})})}}class Ka{constructor(){this.name=q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Ya{constructor(){this.name=q.KHR_MESH_QUANTIZATION}}class pi extends Ni{constructor(e,t,s,i){super(e,t,s,i)}copySampleValue_(e){const t=this.resultBuffer,s=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let o=0;o!==i;o++)t[o]=s[a+o];return t}interpolate_(e,t,s,i){const a=this.resultBuffer,o=this.sampleValues,n=this.valueSize,r=n*2,l=n*3,c=i-t,h=(s-t)/c,u=h*h,d=u*h,f=e*l,v=f-l,m=-2*d+3*u,p=d-u,y=1-m,b=p-u+h;for(let x=0;x!==n;x++){const S=o[v+x+n],M=o[v+x+r]*c,w=o[f+x+n],C=o[f+x]*c;a[x]=y*S+b*M+m*w+p*C}return a}}const Xa=new Js;class Qa extends pi{interpolate_(e,t,s,i){const a=super.interpolate_(e,t,s,i);return Xa.fromArray(a).normalize().toArray(a),a}}const me={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ke={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ss={9728:si,9729:ge,9984:Ci,9985:Ai,9986:Ti,9987:ti},Ts={33071:Oe,33648:Ri,10497:ut},Lt={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xt={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Re={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ja={CUBICSPLINE:void 0,LINEAR:oi,STEP:Gi},Dt={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eo(g){return g.DefaultMaterial===void 0&&(g.DefaultMaterial=new $({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:as})),g.DefaultMaterial}function Be(g,e,t){for(const s in t.extensions)g[s]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[s]=t.extensions[s])}function we(g,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(g.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function to(g,e,t){let s=!1,i=!1,a=!1;for(let l=0,c=e.length;l<c;l++){const h=e[l];if(h.POSITION!==void 0&&(s=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(a=!0),s&&i&&a)break}if(!s&&!i&&!a)return Promise.resolve(g);const o=[],n=[],r=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];if(s){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):g.attributes.position;o.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):g.attributes.normal;n.push(u)}if(a){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):g.attributes.color;r.push(u)}}return Promise.all([Promise.all(o),Promise.all(n),Promise.all(r)]).then(function(l){const c=l[0],h=l[1],u=l[2];return s&&(g.morphAttributes.position=c),i&&(g.morphAttributes.normal=h),a&&(g.morphAttributes.color=u),g.morphTargetsRelative=!0,g})}function so(g,e){if(g.updateMorphTargets(),e.weights!==void 0)for(let t=0,s=e.weights.length;t<s;t++)g.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(g.morphTargetInfluences.length===t.length){g.morphTargetDictionary={};for(let s=0,i=t.length;s<i;s++)g.morphTargetDictionary[t[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function io(g){let e;const t=g.extensions&&g.extensions[q.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ot(t.attributes):e=g.indices+":"+Ot(g.attributes)+":"+g.mode,g.targets!==void 0)for(let s=0,i=g.targets.length;s<i;s++)e+=":"+Ot(g.targets[s]);return e}function Ot(g){let e="";const t=Object.keys(g).sort();for(let s=0,i=t.length;s<i;s++)e+=t[s]+":"+g[t[s]]+";";return e}function Qt(g){switch(g){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ao(g){return g.search(/\.jpe?g($|\?)/i)>0||g.search(/^data\:image\/jpeg/)===0?"image/jpeg":g.search(/\.webp($|\?)/i)>0||g.search(/^data\:image\/webp/)===0?"image/webp":g.search(/\.ktx2($|\?)/i)>0||g.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const oo=new Ne;class no{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ka,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,i=-1,a=!1,o=-1;if(typeof navigator<"u"){const n=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(n)===!0;const r=n.match(/Version\/(\d+)/);i=s&&r?parseInt(r[1],10):-1,a=n.indexOf("Firefox")>-1,o=a?n.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&i<17||a&&o<98?this.textureLoader=new ei(this.options.manager):this.textureLoader=new Mi(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const s=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(o){const n={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:s,userData:{}};return Be(a,n,i),we(n,i),Promise.all(s._invokeAll(function(r){return r.afterRoot&&r.afterRoot(n)})).then(function(){for(const r of n.scenes)r.updateMatrixWorld();e(n)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],s=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){const o=t[i].joints;for(let n=0,r=o.length;n<r;n++)e[o[n]].isBone=!0}for(let i=0,a=e.length;i<a;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(s[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,s){if(e.refs[t]<=1)return s;const i=s.clone(),a=(o,n)=>{const r=this.associations.get(o);r!=null&&this.associations.set(n,r);for(const[l,c]of o.children.entries())a(c,n.children[l])};return a(s,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let s=0;s<t.length;s++){const i=e(t[s]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const s=[];for(let i=0;i<t.length;i++){const a=e(t[i]);a&&s.push(a)}return s}getDependency(e,t){const s=e+":"+t;let i=this.cache.get(s);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(s,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const s=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,o){return s.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],s=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[q.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(a,o){s.load(lt.resolveURL(t.uri,i.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(s){const i=t.byteLength||0,a=t.byteOffset||0;return s.slice(a,a+i)})}loadAccessor(e){const t=this,s=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Lt[i.type],n=Ke[i.componentType],r=i.normalized===!0,l=new n(i.count*o);return Promise.resolve(new se(l,o,r))}const a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(o){const n=o[0],r=Lt[i.type],l=Ke[i.componentType],c=l.BYTES_PER_ELEMENT,h=c*r,u=i.byteOffset||0,d=i.bufferView!==void 0?s.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0;let v,m;if(d&&d!==h){const p=Math.floor(u/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(y);b||(v=new l(n,p*d,i.count*d/c),b=new Si(v,d/c),t.cache.add(y,b)),m=new Hi(b,r,u%d/c,f)}else n===null?v=new l(i.count*r):v=new l(n,u,i.count*r),m=new se(v,r,f);if(i.sparse!==void 0){const p=Lt.SCALAR,y=Ke[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,S=new y(o[1],b,i.sparse.count*p),M=new l(o[2],x,i.sparse.count*r);n!==null&&(m=new se(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,C=S.length;w<C;w++){const P=S[w];if(m.setX(P,M[w*r]),r>=2&&m.setY(P,M[w*r+1]),r>=3&&m.setZ(P,M[w*r+2]),r>=4&&m.setW(P,M[w*r+3]),r>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){const t=this.json,s=this.options,a=t.textures[e].source,o=t.images[a];let n=this.textureLoader;if(o.uri){const r=s.manager.getHandler(o.uri);r!==null&&(n=r)}return this.loadTextureImage(e,a,n)}loadTextureImage(e,t,s){const i=this,a=this.json,o=a.textures[e],n=a.images[t],r=(n.uri||n.bufferView)+":"+o.sampler;if(this.textureCache[r])return this.textureCache[r];const l=this.loadImageSource(t,s).then(function(c){c.flipY=!1,c.name=o.name||n.name||"",c.name===""&&typeof n.uri=="string"&&n.uri.startsWith("data:image/")===!1&&(c.name=n.uri);const u=(a.samplers||{})[o.sampler]||{};return c.magFilter=Ss[u.magFilter]||ge,c.minFilter=Ss[u.minFilter]||ti,c.wrapS=Ts[u.wrapS]||ut,c.wrapT=Ts[u.wrapT]||ut,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==si&&c.minFilter!==ge,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[r]=l,l}loadImageSource(e,t){const s=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],n=self.URL||self.webkitURL;let r=o.uri||"",l=!1;if(o.bufferView!==void 0)r=s.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:o.mimeType});return r=n.createObjectURL(u),r});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const c=Promise.resolve(r).then(function(h){return new Promise(function(u,d){let f=u;t.isImageBitmapLoader===!0&&(f=function(v){const m=new rs(v);m.needsUpdate=!0,u(m)}),t.load(lt.resolveURL(h,a.path),f,void 0,d)})}).then(function(h){return l===!0&&n.revokeObjectURL(r),we(h,o),h.userData.mimeType=o.mimeType||ao(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",r),h});return this.sourceCache[e]=c,c}assignTexture(e,t,s,i){const a=this;return this.getDependency("texture",s.index).then(function(o){if(!o)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(o=o.clone(),o.channel=s.texCoord),a.extensions[q.KHR_TEXTURE_TRANSFORM]){const n=s.extensions!==void 0?s.extensions[q.KHR_TEXTURE_TRANSFORM]:void 0;if(n){const r=a.associations.get(o);o=a.extensions[q.KHR_TEXTURE_TRANSFORM].extendTexture(o,n),a.associations.set(o,r)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let s=e.material;const i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const n="PointsMaterial:"+s.uuid;let r=this.cache.get(n);r||(r=new ki,xt.prototype.copy.call(r,s),r.color.copy(s.color),r.map=s.map,r.sizeAttenuation=!1,this.cache.add(n,r)),s=r}else if(e.isLine){const n="LineBasicMaterial:"+s.uuid;let r=this.cache.get(n);r||(r=new Pi,xt.prototype.copy.call(r,s),r.color.copy(s.color),r.map=s.map,this.cache.add(n,r)),s=r}if(i||a||o){let n="ClonedMaterial:"+s.uuid+":";i&&(n+="derivative-tangents:"),a&&(n+="vertex-colors:"),o&&(n+="flat-shading:");let r=this.cache.get(n);r||(r=s.clone(),a&&(r.vertexColors=!0),o&&(r.flatShading=!0),i&&(r.normalScale&&(r.normalScale.y*=-1),r.clearcoatNormalScale&&(r.clearcoatNormalScale.y*=-1)),this.cache.add(n,r),this.associations.set(r,this.associations.get(s))),s=r}e.material=s}getMaterialType(){return $}loadMaterial(e){const t=this,s=this.json,i=this.extensions,a=s.materials[e];let o;const n={},r=a.extensions||{},l=[];if(r[q.KHR_MATERIALS_UNLIT]){const h=i[q.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(n,a,t))}else{const h=a.pbrMetallicRoughness||{};if(n.color=new I(1,1,1),n.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;n.color.setRGB(u[0],u[1],u[2],Te),n.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(n,"map",h.baseColorTexture,He)),n.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,n.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(n,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(n,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,n)})))}a.doubleSided===!0&&(n.side=J);const c=a.alphaMode||Dt.OPAQUE;if(c===Dt.BLEND?(n.transparent=!0,n.depthWrite=!1):(n.transparent=!1,c===Dt.MASK&&(n.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==ye&&(l.push(t.assignTexture(n,"normalMap",a.normalTexture)),n.normalScale=new ae(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;n.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&o!==ye&&(l.push(t.assignTexture(n,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(n.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==ye){const h=a.emissiveFactor;n.emissive=new I().setRGB(h[0],h[1],h[2],Te)}return a.emissiveTexture!==void 0&&o!==ye&&l.push(t.assignTexture(n,"emissiveMap",a.emissiveTexture,He)),Promise.all(l).then(function(){const h=new o(n);return a.name&&(h.name=a.name),we(h,a),t.associations.set(h,{materials:e}),a.extensions&&Be(i,h,a),h})}createUniqueName(e){const t=_i.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,s=this.extensions,i=this.primitiveCache;function a(n){return s[q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(n,t).then(function(r){return As(r,n,t)})}const o=[];for(let n=0,r=e.length;n<r;n++){const l=e[n],c=io(l),h=i[c];if(h)o.push(h.promise);else{let u;l.extensions&&l.extensions[q.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=As(new le,l,t),i[c]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,s=this.json,i=this.extensions,a=s.meshes[e],o=a.primitives,n=[];for(let r=0,l=o.length;r<l;r++){const c=o[r].material===void 0?eo(this.cache):this.getDependency("material",o[r].material);n.push(c)}return n.push(t.loadGeometries(o)),Promise.all(n).then(function(r){const l=r.slice(0,r.length-1),c=r[r.length-1],h=[];for(let d=0,f=c.length;d<f;d++){const v=c[d],m=o[d];let p;const y=l[d];if(m.mode===me.TRIANGLES||m.mode===me.TRIANGLE_STRIP||m.mode===me.TRIANGLE_FAN||m.mode===void 0)p=a.isSkinnedMesh===!0?new Ei(v,y):new T(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===me.TRIANGLE_STRIP?p.geometry=ws(p.geometry,Ys):m.mode===me.TRIANGLE_FAN&&(p.geometry=ws(p.geometry,Wt));else if(m.mode===me.LINES)p=new Bi(v,y);else if(m.mode===me.LINE_STRIP)p=new ii(v,y);else if(m.mode===me.LINE_LOOP)p=new Ii(v,y);else if(m.mode===me.POINTS)p=new qt(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&so(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),we(p,a),m.extensions&&Be(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,f=h.length;d<f;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return a.extensions&&Be(i,h[0],a),h[0];const u=new U;a.extensions&&Be(i,u,a),t.associations.set(u,{meshes:e});for(let d=0,f=h.length;d<f;d++)u.add(h[d]);return u})}loadCamera(e){let t;const s=this.json.cameras[e],i=s[s.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?t=new ai(N.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):s.type==="orthographic"&&(t=new is(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),s.name&&(t.name=this.createUniqueName(s.name)),we(t,s),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],s=[];for(let i=0,a=t.joints.length;i<a;i++)s.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",t.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(i){const a=i.pop(),o=i,n=[],r=[];for(let l=0,c=o.length;l<c;l++){const h=o[l];if(h){n.push(h);const u=new Ne;a!==null&&u.fromArray(a.array,l*16),r.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Li(n,r)})}loadAnimation(e){const t=this.json,s=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,o=[],n=[],r=[],l=[],c=[];for(let h=0,u=i.channels.length;h<u;h++){const d=i.channels[h],f=i.samplers[d.sampler],v=d.target,m=v.node,p=i.parameters!==void 0?i.parameters[f.input]:f.input,y=i.parameters!==void 0?i.parameters[f.output]:f.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),n.push(this.getDependency("accessor",p)),r.push(this.getDependency("accessor",y)),l.push(f),c.push(v))}return Promise.all([Promise.all(o),Promise.all(n),Promise.all(r),Promise.all(l),Promise.all(c)]).then(function(h){const u=h[0],d=h[1],f=h[2],v=h[3],m=h[4],p=[];for(let y=0,b=u.length;y<b;y++){const x=u[y],S=d[y],M=f[y],w=v[y],C=m[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const P=s._createAnimationTracks(x,S,M,w,C);if(P)for(let L=0;L<P.length;L++)p.push(P[L])}return new Di(a,void 0,p)})}createNodeMesh(e){const t=this.json,s=this,i=t.nodes[e];return i.mesh===void 0?null:s.getDependency("mesh",i.mesh).then(function(a){const o=s._getNodeRef(s.meshCache,i.mesh,a);return i.weights!==void 0&&o.traverse(function(n){if(n.isMesh)for(let r=0,l=i.weights.length;r<l;r++)n.morphTargetInfluences[r]=i.weights[r]}),o})}loadNode(e){const t=this.json,s=this,i=t.nodes[e],a=s._loadNodeShallow(e),o=[],n=i.children||[];for(let l=0,c=n.length;l<c;l++)o.push(s.getDependency("node",n[l]));const r=i.skin===void 0?Promise.resolve(null):s.getDependency("skin",i.skin);return Promise.all([a,Promise.all(o),r]).then(function(l){const c=l[0],h=l[1],u=l[2];u!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(u,oo)});for(let d=0,f=h.length;d<f;d++)c.add(h[d]);return c})}_loadNodeShallow(e){const t=this.json,s=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],o=a.name?i.createUniqueName(a.name):"",n=[],r=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return r&&n.push(r),a.camera!==void 0&&n.push(i.getDependency("camera",a.camera).then(function(l){return i._getNodeRef(i.cameraCache,a.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){n.push(l)}),this.nodeCache[e]=Promise.all(n).then(function(l){let c;if(a.isBone===!0?c=new Oi:l.length>1?c=new U:l.length===1?c=l[0]:c=new Ct,c!==l[0])for(let h=0,u=l.length;h<u;h++)c.add(l[h]);if(a.name&&(c.userData.name=a.name,c.name=o),we(c,a),a.extensions&&Be(s,c,a),a.matrix!==void 0){const h=new Ne;h.fromArray(a.matrix),c.applyMatrix4(h)}else a.translation!==void 0&&c.position.fromArray(a.translation),a.rotation!==void 0&&c.quaternion.fromArray(a.rotation),a.scale!==void 0&&c.scale.fromArray(a.scale);return i.associations.has(c)||i.associations.set(c,{}),i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,s=this.json.scenes[e],i=this,a=new U;s.name&&(a.name=i.createUniqueName(s.name)),we(a,s),s.extensions&&Be(t,a,s);const o=s.nodes||[],n=[];for(let r=0,l=o.length;r<l;r++)n.push(i.getDependency("node",o[r]));return Promise.all(n).then(function(r){for(let c=0,h=r.length;c<h;c++)a.add(r[c]);const l=c=>{const h=new Map;for(const[u,d]of i.associations)(u instanceof xt||u instanceof rs)&&h.set(u,d);return c.traverse(u=>{const d=i.associations.get(u);d!=null&&h.set(u,d)}),h};return i.associations=l(a),a})}_createAnimationTracks(e,t,s,i,a){const o=[],n=e.name?e.name:e.uuid,r=[];Re[a.path]===Re.weights?e.traverse(function(u){u.morphTargetInfluences&&r.push(u.name?u.name:u.uuid)}):r.push(n);let l;switch(Re[a.path]){case Re.weights:l=cs;break;case Re.rotation:l=hs;break;case Re.position:case Re.scale:l=ls;break;default:switch(s.itemSize){case 1:l=cs;break;case 2:case 3:default:l=ls;break}break}const c=i.interpolation!==void 0?Ja[i.interpolation]:oi,h=this._getArrayFromAccessor(s);for(let u=0,d=r.length;u<d;u++){const f=new l(r[u]+"."+Re[a.path],t.array,h,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),o.push(f)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const s=Qt(t.constructor),i=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)i[a]=t[a]*s;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(s){const i=this instanceof hs?Qa:pi;return new i(this.times,this.values,this.getValueSize()/3,s)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ro(g,e,t){const s=e.attributes,i=new Fi;if(s.POSITION!==void 0){const n=t.json.accessors[s.POSITION],r=n.min,l=n.max;if(r!==void 0&&l!==void 0){if(i.set(new Z(r[0],r[1],r[2]),new Z(l[0],l[1],l[2])),n.normalized){const c=Qt(Ke[n.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const n=new Z,r=new Z;for(let l=0,c=a.length;l<c;l++){const h=a[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],d=u.min,f=u.max;if(d!==void 0&&f!==void 0){if(r.setX(Math.max(Math.abs(d[0]),Math.abs(f[0]))),r.setY(Math.max(Math.abs(d[1]),Math.abs(f[1]))),r.setZ(Math.max(Math.abs(d[2]),Math.abs(f[2]))),u.normalized){const v=Qt(Ke[u.componentType]);r.multiplyScalar(v)}n.max(r)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(n)}g.boundingBox=i;const o=new zi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,g.boundingSphere=o}function As(g,e,t){const s=e.attributes,i=[];function a(o,n){return t.getDependency("accessor",o).then(function(r){g.setAttribute(n,r)})}for(const o in s){const n=Xt[o]||o.toLowerCase();n in g.attributes||i.push(a(s[o],n))}if(e.indices!==void 0&&!g.index){const o=t.getDependency("accessor",e.indices).then(function(n){g.setIndex(n)});i.push(o)}return jt.workingColorSpace!==Te&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${jt.workingColorSpace}" not supported.`),we(g,e),ro(g,e,t),Promise.all(i).then(function(){return e.targets!==void 0?to(g,e.targets,t):g})}class lo extends os{constructor(){super();const e=new Vi;e.deleteAttribute("uv");const t=new $({side:ni}),s=new $,i=new Mt(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new T(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const o=new T(e,s);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const n=new T(e,s);n.position.set(-5.607,-.754,-.758),n.rotation.set(0,.994,0),n.scale.set(1.97,1.534,3.955),this.add(n);const r=new T(e,s);r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),this.add(r);const l=new T(e,s);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const c=new T(e,s);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const h=new T(e,s);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const u=new T(e,ze(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new T(e,ze(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const f=new T(e,ze(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const v=new T(e,ze(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new T(e,ze(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new T(e,ze(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ze(g){const e=new ye;return e.color.setScalar(g),e}const fi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Je{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const co=new is(-1,1,1,-1,0,1);class ho extends le{constructor(){super(),this.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ae([0,2,0,0,2,0],2))}}const uo=new ho;class ns{constructor(e){this._mesh=new T(uo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,co)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class mo extends Je{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof H?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=St.clone(e.uniforms),this.material=new H({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ns(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Cs extends Je{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,n;this.inverse?(o=0,n=1):(o=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class po extends Je{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class fo{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new ae);this._width=s.width,this._height=s.height,t=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mo(fi),this.copyPass.material.blending=Wi,this.clock=new Ui}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let i=0,a=this.passes.length;i<a;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),o.needsSwap){if(s){const n=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Cs!==void 0&&(o instanceof Cs?s=!0:o instanceof po&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class vo extends Je{constructor(e,t,s=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new I}render(e,t,s){const i=e.autoClear;e.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const go={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ye extends Je{constructor(e,t,s,i){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=i,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new I(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new je(a,o,{type:Ze}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new je(a,o,{type:Ze});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new je(a,o,{type:Ze});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),o=Math.round(o/2)}const n=go;this.highPassUniforms=St.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new H({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const r=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(r[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=fi;this.copyUniforms=St.clone(c.uniforms),this.blendMaterial=new H({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:j,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new I,this.oldClearAlpha=1,this.basic=new ye,this.fsQuad=new ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(s,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,i),this.renderTargetsVertical[a].setSize(s,i),this.separableBlurMaterials[a].uniforms.invSize.value=new ae(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(e,t,s,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let n=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this.fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[r].uniforms.direction.value=Ye.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=Ye.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this.fsQuad.render(e),n=this.renderTargetsVertical[r];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new H({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new H({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ye.BlurDirectionX=new ae(1,0);Ye.BlurDirectionY=new ae(0,1);const yo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class bo extends Je{constructor(){super();const e=yo;this.uniforms=St.clone(e.uniforms),this.material=new $i({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===qi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ji?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ki?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ri?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xi&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const gt={ultra:{dprCap:1.5,bloomEnabled:!0,meshSegments:80,simScale:1},high:{dprCap:1.25,bloomEnabled:!0,meshSegments:68,simScale:1},medium:{dprCap:1.1,bloomEnabled:!0,meshSegments:56,simScale:.85},low:{dprCap:1,bloomEnabled:!1,meshSegments:44,simScale:.7}},tt=["low","medium","high","ultra"];class xo{preference="auto";activeTier="high";emaFps=60;lowStreakSec=0;highStreakSec=0;constructor(e="auto"){if(this.preference=e,e!=="auto")this.activeTier=e;else{const t=typeof navigator<"u"&&/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),s=typeof window<"u"&&window.innerWidth>=1200;this.activeTier=t||s?"high":"ultra"}}get tier(){return this.activeTier}get fps(){return Math.round(this.emaFps)}get dprCap(){const e=gt[this.activeTier].dprCap;if(typeof window<"u"){if(window.innerWidth>=1600)return Math.min(e,1);if(window.innerWidth>=1200)return Math.min(e,1.25)}return e}get bloomEnabled(){return gt[this.activeTier].bloomEnabled}get meshSegments(){return gt[this.activeTier].meshSegments}get simScale(){return gt[this.activeTier].simScale}setPreference(e){this.preference=e,this.lowStreakSec=0,this.highStreakSec=0,e!=="auto"?this.activeTier=e:this.emaFps>=54?this.activeTier="ultra":this.emaFps>=45?this.activeTier="high":this.emaFps>=34?this.activeTier="medium":this.activeTier="low"}recordFrame(e){if(e<=0||e>250)return;const t=1e3/e;if(this.emaFps=this.emaFps*.92+t*.08,this.preference!=="auto")return;const s=e/1e3;if(this.emaFps<48){if(this.lowStreakSec+=s,this.highStreakSec=0,this.lowStreakSec>1.8){const i=tt.indexOf(this.activeTier);i>0&&(this.activeTier=tt[i-1]),this.lowStreakSec=0}}else if(this.emaFps>57){if(this.highStreakSec+=s,this.lowStreakSec=0,this.highStreakSec>5){const i=tt.indexOf(this.activeTier);i<tt.length-1&&(this.activeTier=tt[i+1]),this.highStreakSec=0}}else this.lowStreakSec=Math.max(0,this.lowStreakSec-s*.5),this.highStreakSec=Math.max(0,this.highStreakSec-s*.5)}}const Me=4,Xe=6,Qe=6,Se=6,Ee=12,yt=`
precision highp float;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,wo=`
precision highp float;
uniform float uSeed;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.53);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float ang = atan(p.y, p.x);

  // Serene, museum-grade single-sweep laminar silk streamlines:
  // calm crystal interior so 1.55x heroic 3D creatures POP like jewelry,
  // ready to erupt into razor-sharp spectral waves the instant the player touches!
  vec2 q = vec2(
    fbm(p * 0.95 + vec2(uSeed * 0.37, 1.4)),
    fbm(p * 0.95 + vec2(5.2, uSeed * 0.29))
  );
  vec2 silk = p + (q - 0.5) * 0.58;

  // Broad, tranquil optical interference bands (220nm..540nm) with silky curvature
  float flowStream =
    sin(silk.x * 1.65 + silk.y * 1.35 + uSeed) * 86.0 +
    cos((silk.x - silk.y) * 1.85 - uSeed * 0.55) * 54.0 +
    sin(ang * 2.0 + r * 2.2 + q.x * 2.0) * 22.0;

  // Lush refractive liquid meniscus hugging the sculpted Act vessel rim
  float rimMeniscus = smoothstep(0.70, 1.02, r) * 210.0;
  float nm = clamp(325.0 + flowStream + rimMeniscus, 155.0, 645.0);

  gl_FragColor = vec4(nm / 700.0, 128.0 / 255.0, 0.0, 1.0);
}
`,Mo=`
precision highp float;
uniform float uSeed;
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  // Gentle laminar rotational swirl inside the aperture
  float damp = 1.0 - smoothstep(0.65, 1.02, r);
  vec2 tang = vec2(-p.y, p.x) * (0.045 * damp);
  const float ZERO_ENC = 128.0 / 255.0;
  gl_FragColor = vec4(tang * (127.0 / 255.0) + ZERO_ENC, ZERO_ENC, ZERO_ENC);
}
`,So=`
precision highp float;

uniform sampler2D uVelTex;
uniform sampler2D uOptTex;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uTime;
uniform vec2 uGravitySlope;
uniform float uAudioBass;
uniform float uBeatPulse;
uniform vec3 uVortex; // (cx, cy, spin01) Boss 5 Phase 3 relativistic inward spiral
uniform vec3 uThermalRing; // (radius, intensity, dir: -1=inhale, +1=exhale) Boss 3 Thermal Pulse

// Stylus impulses: Pos = (x, y, strength, active), Vel = (dx, dy, speed, 0)
uniform vec4 uStylusPos[${Me}];
uniform vec4 uStylusVel[${Me}];
uniform int uStylusCount;

// Pearl Marangoni rings: (x, y, radius, strength)
uniform vec4 uPearls[${Xe}];
uniform int uPearlCount;

// Newton Black holes: (x, y, radius, stateFlag: 1=meta, 2=ruptured)
uniform vec4 uHoles[${Qe}];
uniform int uHoleCount;

// Stitch weld lines: Start=(x1,y1,isTesla,active), End=(x2,y2,0,0)
uniform vec4 uStitchA[${Se}];
uniform vec4 uStitchB[${Se}];
uniform int uStitchCount;

// Creature / hazard wakes: Pos=(x,y,radius,drain), Vel=(vx,vy,0,0)
uniform vec4 uWakePos[${Ee}];
uniform vec4 uWakeVel[${Ee}];
uniform int uWakeCount;

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.53);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// Divergence-free 2D curl-noise micro-vorticity for silky oil-on-water striations
vec2 curlMicroFlow(vec2 p, float t) {
  float e = 0.035;
  vec2 shift = vec2(t * 0.14, -t * 0.11);
  float n0 = vnoise(p * 3.1 + shift) + 0.45 * vnoise(p * 6.4 - shift * 1.3);
  float nx = vnoise((p + vec2(e, 0.0)) * 3.1 + shift) + 0.45 * vnoise((p + vec2(e, 0.0)) * 6.4 - shift * 1.3);
  float ny = vnoise((p + vec2(0.0, e)) * 3.1 + shift) + 0.45 * vnoise((p + vec2(0.0, e)) * 6.4 - shift * 1.3);
  return vec2(ny - n0, -(nx - n0)) / e;
}

const float ZERO_ENC = 128.0 / 255.0;
const float ENC_SCALE = 127.0 / 255.0;
const float DEC_SCALE = 255.0 / 127.0;

vec2 decodeVel(vec4 s) {
  return (s.rg - ZERO_ENC) * DEC_SCALE;
}

float decodeWaveH(vec4 s) {
  return (s.g - ZERO_ENC) * DEC_SCALE;
}

float sq(float x) {
  return x * x;
}

float distToSegment(vec2 p, vec2 a, vec2 b, out vec2 nearest) {
  vec2 ab = b - a;
  float len2 = max(1e-6, dot(ab, ab));
  float t = clamp(dot(p - a, ab) / len2, 0.0, 1.0);
  nearest = a + ab * t;
  return length(p - nearest);
}

void main() {
  vec2 arenaPos = vUv * 2.0 - 1.0;
  float rad = length(arenaPos);
  vec2 dx = vec2(uTexelSize.x, 0.0);
  vec2 dy = vec2(0.0, uTexelSize.y);

  // Sample current velocity + semi-Lagrangian self-advection
  vec4 vC = texture2D(uVelTex, vUv);
  vec2 vel0 = decodeVel(vC);
  vec2 prevUv = clamp(vUv - vel0 * (uDt * 0.36), uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
  vec4 vAdv = texture2D(uVelTex, prevUv);
  vec2 vel = decodeVel(vAdv);
  float waveVel = (vC.b - ZERO_ENC) * DEC_SCALE;

  // Compute local vorticity & subtle vorticity confinement to preserve gossamer fluid tendrils
  vec2 vL = decodeVel(texture2D(uVelTex, clamp(vUv - dx, 0.0, 1.0)));
  vec2 vR = decodeVel(texture2D(uVelTex, clamp(vUv + dx, 0.0, 1.0)));
  vec2 vD = decodeVel(texture2D(uVelTex, clamp(vUv - dy, 0.0, 1.0)));
  vec2 vU = decodeVel(texture2D(uVelTex, clamp(vUv + dy, 0.0, 1.0)));
  float curl = (vR.y - vL.y) - (vU.x - vD.x);

  // Hypnotic living laminar curl-drift current + gentle Marangoni rotational convection
  // so the cold-load soap dome breathes, stretches & shimmers alive like a nebula in glass!
  float interiorMask = 1.0 - smoothstep(0.76, 1.01, rad);
  vec2 microCurl = curlMicroFlow(arenaPos, uTime * 1.35) * 0.072 * interiorMask;
  vec2 orbitalDrift = vec2(-arenaPos.y, arenaPos.x) * (0.042 * (0.65 + 0.35 * sin(uTime * 0.45 + rad * 3.2)) * interiorMask);
  vel += (microCurl + orbitalDrift) * uDt;

  // Gentle ambient capillary surface shimmer + sympathetic Audio FFT Chladni standing wave
  float livingBreath = (
    sin(arenaPos.x * 4.4 + uTime * 1.75) * cos(arenaPos.y * 4.0 - uTime * 1.45) +
    0.55 * sin((arenaPos.x - arenaPos.y) * 6.2 + uTime * 2.25)
  ) * 0.022 * interiorMask;
  float audioStanding = sin(rad * 14.0 - uTime * 5.2) * (uAudioBass * 0.032 + uBeatPulse * 0.055) * interiorMask;
  waveVel += (livingBreath + audioStanding) * uDt * 12.0;

  // Gravity slope drainage velocity
  vel += uGravitySlope * (0.28 * uDt * interiorMask);

  // Optical state neighbors for Marangoni surfactant gradient & capillary wave Laplacian
  vec4 oC = texture2D(uOptTex, vUv);
  vec4 oL = texture2D(uOptTex, clamp(vUv - dx, 0.0, 1.0));
  vec4 oR = texture2D(uOptTex, clamp(vUv + dx, 0.0, 1.0));
  vec4 oD = texture2D(uOptTex, clamp(vUv - dy, 0.0, 1.0));
  vec4 oU = texture2D(uOptTex, clamp(vUv + dy, 0.0, 1.0));

  // Marangoni surface-tension force: fluid jets outward away from high-surfactant spots
  vec2 surfGrad = vec2(oR.b - oL.b, oU.b - oD.b);
  vel -= surfGrad * (2.6 * uDt);

  // Capillary surface wave equation: d(waveVel)/dt = c^2 * Laplacian(h)
  // Using wider 2-texel stencil blend keeps crisp ring dispersion at both 256 and 512 res
  float hC = decodeWaveH(oC);
  float hL = decodeWaveH(oL);
  float hR = decodeWaveH(oR);
  float hD = decodeWaveH(oD);
  float hU = decodeWaveH(oU);
  float hLap = (hL + hR + hD + hU) * 0.25 - hC;

  // Subtle thickness-coupled wave speed (thicker emerald is heavier, silver vibrates faster)
  float waveDt = min(uDt, 0.022);
  float waveSpeed = mix(34.0, 20.0, oC.r);
  waveVel += hLap * waveSpeed * (waveDt * 1.12);

  // Boss 5 Phase 3 relativistic inward spiral vortex force
  if (uVortex.z > 0.005) {
    vec2 vDelta = arenaPos - uVortex.xy;
    float vDist = length(vDelta) + 0.03;
    vec2 vTang = vec2(-vDelta.y, vDelta.x) / vDist;
    vec2 vIn = -vDelta / vDist;
    float vFall = exp(-vDist * vDist * 2.4) * interiorMask * uVortex.z;
    vel += (vTang * 0.65 + vIn * 0.24) * (vFall * uDt * 2.2);
  }

  // Boss 3 Glassblower's Lung Thermal Inhale/Exhale Fluid Wave
  if (uThermalRing.y > 0.005) {
    float tRad = max(0.05, uThermalRing.x);
    float tInt = uThermalRing.y;
    vec2 rUnit = arenaPos / max(0.02, rad);
    float band = exp(-sq((rad - tRad) / 0.085)) * interiorMask;
    if (uThermalRing.z < 0.0) {
      // Inhale: smooth centripetal capillary suction pulling film inward
      float pullEnv = (0.35 + 0.65 * band) * smoothstep(0.04, 0.24, rad) * interiorMask;
      vel -= rUnit * (pullEnv * tInt * uDt * 1.95);
      waveVel -= band * tInt * 0.62;
    } else {
      // Exhale: dramatic outward molten-to-cyan capillary shock wave crest
      vel += rUnit * (band * tInt * uDt * 2.85);
      waveVel += band * tInt * 1.18;
    }
  }

  // 1. Stylus Elastic Dimple + Directional Jet Impulses (continuous capsule segment, zero dot stepping!)
  //    sp.w == 1.0: Player Stylus | sp.w > 1.5: Boss 4 Rival Sovereign Counter-Calligraphy
  for (int i = 0; i < ${Me}; i++) {
    if (i >= uStylusCount) break;
    vec4 sp = uStylusPos[i];
    vec4 sv = uStylusVel[i];
    vec2 segA = sp.xy - sv.xy;
    vec2 segB = sp.xy;
    vec2 nearPt = segB;
    float d = distToSegment(arenaPos, segA, segB, nearPt);
    bool isRival = sp.w > 1.5;
    float rStylus = isRival ? 0.145 : 0.165;
    if (d < rStylus) {
      float f = pow(1.0 - d / rStylus, 2.0);
      float strength = sp.z;
      vec2 dir = sv.xy;
      float speed = sv.z;
      vec2 delta = arenaPos - nearPt;
      // Push liquid smoothly along continuous stroke ribbon
      vel += (dir / max(0.012, speed)) * min(speed, 0.12) * (f * 26.0 * strength);
      // Elastic surface depression under stylus + prominent 3D leading bow crest
      float align = dot(delta / (d + 0.015), dir / max(0.001, speed));
      float dimple = isRival
        ? (0.58 * f - 0.36 * exp(-d * d * 210.0)) * strength
        : (-0.64 * exp(-d * d * 175.0) + 0.56 * align * f) * strength;
      waveVel += dimple * (0.78 + min(1.5, speed * 9.5));
    }
  }

  // 2. Marangoni Pearl Shockwave Radial Jet & Capillary Ring
  for (int i = 0; i < ${Xe}; i++) {
    if (i >= uPearlCount) break;
    vec4 pl = uPearls[i];
    vec2 delta = arenaPos - pl.xy;
    float d = length(delta);
    float pr = max(0.05, pl.z);
    if (d < pr * 1.45) {
      vec2 rDir = delta / (d + 0.006);
      // Crisp radial chromatic shockwave ring + sweeping Marangoni capillary wall
      float ring = exp(-sq((d - pr * 0.66) / max(0.028, pr * 0.16)));
      float core = exp(-sq(d / max(0.04, pr * 0.34)));
      vel += rDir * (ring * 1.32 + core * 0.42) * pl.w;
      waveVel += (ring * 1.42 - core * 0.58) * pl.w;
    }
  }

  // 3. Smooth Circular Liquid Tear Retraction (Taylor-Culick Outward Rim Jet)
  for (int i = 0; i < ${Qe}; i++) {
    if (i >= uHoleCount) break;
    vec4 h = uHoles[i];
    if (h.w < 0.5) continue;
    vec2 delta = arenaPos - h.xy;
    float d = length(delta);
    float hr = max(0.018, h.z);
    vec2 rDir = delta / (d + 0.005);
    if (h.w > 1.5) {
      // Outward retracting Taylor-Culick rim velocity & towering 3D capillary lip wave
      float rimWave = exp(-sq((d - (hr + 0.024)) / 0.026));
      vel += rDir * (rimWave * 0.48 * (uDt * 60.0));
      waveVel += rimWave * 0.46 * (uDt * 60.0);
      if (d < hr) {
        vel *= 0.35;
        waveVel *= 0.35;
      }
    } else {
      // Metastable surface-tension dimple tremor
      float tremor = exp(-sq((d - hr) / 0.026));
      waveVel += tremor * sin(uTime * 28.0) * 0.14;
    }
  }

  // 4. Heated Filament Stitch Snap (sa.w == 1) OR Silk Weaver Tension Crease Ridge (sa.w > 1.5)
  for (int i = 0; i < ${Se}; i++) {
    if (i >= uStitchCount) break;
    vec4 sa = uStitchA[i];
    vec4 sb = uStitchB[i];
    vec2 nearPt = vec2(0.0);
    float dSeg = distToSegment(arenaPos, sa.xy, sb.xy, nearPt);
    bool isSilk = sa.w > 1.5;
    float reach = isSilk ? 0.105 : 0.14;
    if (dSeg < reach) {
      float f = pow(1.0 - dSeg / reach, 2.0);
      vec2 diffLine = nearPt - arenaPos;
      float dLen = length(diffLine);
      vec2 toLine = dLen > 1e-4 ? diffLine / dLen : vec2(0.0);
      if (isSilk) {
        // Pinch liquid tightly inward toward the taut Silk Weaver tension divider
        float sStr = max(0.25, sa.z);
        vel += toLine * (f * 0.42 * sStr);
        waveVel += (f * 0.44 - exp(-sq(dSeg / 0.022)) * 0.18) * sStr;
      } else {
        vel += toLine * (f * 0.55);
        waveVel += f * (sa.z > 0.5 ? 0.95 : 0.65);
      }
    }
  }

  // 5. Creature / Hazard Surface Wakes
  for (int i = 0; i < ${Ee}; i++) {
    if (i >= uWakeCount) break;
    vec4 wp = uWakePos[i];
    vec4 wv = uWakeVel[i];
    vec2 delta = arenaPos - wp.xy;
    float d = length(delta);
    float wr = max(0.04, wp.z);
    if (d < wr * 1.8) {
      float f = pow(1.0 - d / (wr * 1.8), 2.0);
      vel += wv.xy * (f * 0.38);
      float ring = exp(-sq((d - wr * 0.72) / (wr * 0.35)));
      waveVel += (ring * 0.34 - exp(-d * d / (wr * wr * 0.45)) * 0.36);
    }
  }

  // Viscous damping & smooth no-slip meniscus damping at aperture bezel
  float velDamp = pow(0.966, uDt * 60.0);
  float wVelDamp = pow(0.958, uDt * 60.0);
  vel *= velDamp * (1.0 - smoothstep(0.92, 1.03, rad) * 0.55);
  waveVel *= wVelDamp * (1.0 - smoothstep(0.88, 1.01, rad));

  vel = clamp(vel, vec2(-1.0), vec2(1.0));
  waveVel = clamp(waveVel, -1.0, 1.0);
  float curlEnc = clamp(curl * 2.5 * ENC_SCALE + ZERO_ENC, 0.0, 1.0);

  gl_FragColor = vec4(
    clamp(vel * ENC_SCALE + ZERO_ENC, 0.0, 1.0),
    clamp(waveVel * ENC_SCALE + ZERO_ENC, 0.0, 1.0),
    curlEnc
  );
}
`,To=`
precision highp float;

uniform sampler2D uOptTex;
uniform sampler2D uVelTex;
uniform sampler2D uCpuHintTex;
uniform float uCpuHintBlend;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uTime;
uniform float uEvapRate;
uniform vec3 uThermalRing; // (radius, intensity, dir: -1=inhale, +1=exhale) Boss 3 Thermal Pulse

uniform vec4 uStylusPos[${Me}];
uniform vec4 uStylusVel[${Me}];
uniform int uStylusCount;

uniform vec4 uPearls[${Xe}];
uniform int uPearlCount;

uniform vec4 uHoles[${Qe}];
uniform int uHoleCount;

uniform vec4 uStitchA[${Se}];
uniform vec4 uStitchB[${Se}];
uniform int uStitchCount;

uniform vec4 uWakePos[${Ee}];
uniform vec4 uWakeVel[${Ee}];
uniform int uWakeCount;

varying vec2 vUv;

const float ZERO_ENC = 128.0 / 255.0;
const float ENC_SCALE = 127.0 / 255.0;
const float DEC_SCALE = 255.0 / 127.0;

vec2 decodeVel(vec4 s) {
  return (s.rg - ZERO_ENC) * DEC_SCALE;
}

float sq(float x) {
  return x * x;
}

float distToSegment(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float len2 = max(1e-6, dot(ab, ab));
  float t = clamp(dot(p - a, ab) / len2, 0.0, 1.0);
  return length(p - (a + ab * t));
}

void main() {
  vec2 arenaPos = vUv * 2.0 - 1.0;
  float rad = length(arenaPos);
  vec2 dx = vec2(uTexelSize.x, 0.0);
  vec2 dy = vec2(0.0, uTexelSize.y);

  vec4 vNow = texture2D(uVelTex, vUv);
  vec2 vel = decodeVel(vNow);
  float waveVel = (vNow.b - ZERO_ENC) * DEC_SCALE;

  // Back-and-forth error-compensated (MacCormack-style) sharpness-preserving advection
  // Keeps optical interference bands razor-sharp like real macro soap photography!
  vec2 stepUv = vel * (uDt * 0.42);
  vec2 uvBack = clamp(vUv - stepUv, uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
  vec4 phiHat = texture2D(uOptTex, uvBack);

  vec2 uvFwd = clamp(uvBack + stepUv, uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
  vec4 phiBack = texture2D(uOptTex, uvFwd);
  vec4 phiOrig = texture2D(uOptTex, vUv);

  // Clamp error correction tightly to local 4-neighbor bounds so ZERO ringing occurs
  vec4 n0 = texture2D(uOptTex, clamp(uvBack - dx * 0.5, 0.0, 1.0));
  vec4 n1 = texture2D(uOptTex, clamp(uvBack + dx * 0.5, 0.0, 1.0));
  vec4 n2 = texture2D(uOptTex, clamp(uvBack - dy * 0.5, 0.0, 1.0));
  vec4 n3 = texture2D(uOptTex, clamp(uvBack + dy * 0.5, 0.0, 1.0));
  vec4 minN = min(min(n0, n1), min(n2, n3));
  vec4 maxN = max(max(n0, n1), max(n2, n3));

  vec4 advected = phiHat + 0.5 * (phiOrig - phiBack);
  advected = clamp(advected, minN, maxN);

  float thick = advected.r;
  float waveH = (phiOrig.g - ZERO_ENC) * DEC_SCALE;
  float surf = advected.b;
  float intact = phiOrig.a;

  // Ultra-low lateral thickness diffusion (preserves razor-crisp hairline fringes!)
  vec4 oL = texture2D(uOptTex, clamp(vUv - dx, 0.0, 1.0));
  vec4 oR = texture2D(uOptTex, clamp(vUv + dx, 0.0, 1.0));
  vec4 oD = texture2D(uOptTex, clamp(vUv - dy, 0.0, 1.0));
  vec4 oU = texture2D(uOptTex, clamp(vUv + dy, 0.0, 1.0));

  float tLap = (oL.r + oR.r + oD.r + oU.r) * 0.25 - thick;
  thick += tLap * (0.045 * uDt * 60.0);

  // Surfactant diffusion & gentle decay
  float sLap = (oL.b + oR.b + oD.b + oU.b) * 0.25 - surf;
  surf = (surf + sLap * (0.18 * uDt * 60.0)) * pow(0.955, uDt * 60.0);

  // Capillary surface wave height integration (CFL-guarded for 30fps spikes, lush 3D wave swells)
  float waveDt = min(uDt, 0.022);
  waveH = clamp(waveH + waveVel * (waveDt * 22.0), -1.0, 1.0);
  waveH *= pow(0.990, uDt * 60.0);

  // Mild evaporation / rim meniscus liquid reservoir replenishment
  float rimFeed = smoothstep(0.80, 1.01, rad);
  thick = mix(thick, max(thick, 0.78), rimFeed * 0.055 * (uDt * 60.0));
  thick += uEvapRate * uDt * (1.0 - rimFeed);

  // Optional subtle high-frequency-preserving coupling to gameplay CPU fluid thickness
  // (keeps GPU ribbons razor-sharp while honoring every gameplay drain/heal zone!)
  if (uCpuHintBlend > 0.001) {
    vec4 cpu = texture2D(uCpuHintTex, vUv);
    // Only pull low-frequency discrepancy gently so crisp GPU micro-curls survive intact
    float diff = cpu.r - thick;
    float weight = uCpuHintBlend * (abs(diff) > 0.14 ? 1.85 : 0.75);
    thick += diff * clamp(weight, 0.0, 0.35);
    surf = max(surf, cpu.b * 0.85);
  }

  // Smoothly heal intactMask back toward 1.0 where no active hole holds it open
  intact = min(1.0, intact + uDt * 2.8);

  // Boss 3 Thermal Inhale/Exhale chromatic wave band in optical thickness & surfactant
  if (uThermalRing.y > 0.005) {
    float tRad = max(0.05, uThermalRing.x);
    float tInt = uThermalRing.y;
    float tBand = exp(-sq((rad - tRad) / 0.075));
    if (uThermalRing.z < 0.0) {
      // Inhale: frosty silver-cyan contracting capillary tension band
      thick = mix(thick, 0.68, tBand * 0.35 * tInt);
      surf = min(1.0, surf + tBand * 0.38 * tInt);
      waveH -= tBand * 0.10 * tInt;
    } else {
      // Exhale: fiery molten champagne-gold -> icy-cyan thermal shock ridge
      float targetNmNorm = mix(0.36, 0.69, smoothstep(0.24, 0.82, tRad));
      thick = mix(thick, targetNmNorm, tBand * 0.58 * tInt);
      surf = min(1.0, surf + tBand * 0.72 * tInt);
      waveH += tBand * 0.18 * tInt;
    }
  }

  // 1. Stylus Continuous Capsule Ribbon:
  //    - Player DRAG (sp.w == 1): carves sleek silver-to-dark trap wake + golden bow crest
  //    - Player SLASH (high speed > 0.085): glides as crisp capillary slipstream
  //    - Boss 4 Rival Stylus (sp.w > 1.5): sketches electric royal-violet/magenta counter-calligraphy!
  for (int i = 0; i < ${Me}; i++) {
    if (i >= uStylusCount) break;
    vec4 sp = uStylusPos[i];
    vec4 sv = uStylusVel[i];
    vec2 segA = sp.xy - sv.xy;
    vec2 segB = sp.xy;
    float d = distToSegment(arenaPos, segA, segB);
    bool isRival = sp.w > 1.5;
    float rStylus = isRival ? 0.125 : 0.145;
    if (d < rStylus) {
      float f = pow(1.0 - d / rStylus, 2.0);
      float strength = sp.z;
      float speed = sv.z;
      if (isRival) {
        // Boss 4 Rival Sovereign calligraphy: royal-violet (~395nm = 0.565) ink ridge + bold surfactant ribbon
        float coreLine = exp(-sq(d / 0.038));
        thick = mix(thick, 0.565, coreLine * 0.84 * strength);
        surf = min(1.0, surf + (coreLine * 1.0 + f * 0.45) * strength);
        waveH += (coreLine * 0.26 - f * 0.09) * strength;
      } else {
        vec2 dir = sv.xy / max(0.001, speed);
        vec2 delta = arenaPos - segB;
        float align = dot(delta / (length(delta) + 0.02), dir);

        // Taper wake drainage smoothly to zero on fast slashes so SLASH never looks like a hole carve!
        float carveMask = 1.0 - smoothstep(0.070, 0.115, speed);
        float dragBoost = min(1.65, 0.65 + speed * 11.0);

        if (align > 0.08) {
          // Plow luminous champagne-gold bow ridge ahead of stylus
          thick += f * align * 0.11 * strength * dragBoost * (0.35 + 0.65 * carveMask);
        } else {
          // Carve smooth mercury-silver trailing wake on deliberate drags (capped >= 0.042 so only real holes punch pitch-black!)
          float wakeDrain = f * (0.45 + abs(align) * 0.72) * 0.16 * strength * dragBoost * carveMask;
          thick = max(0.042, thick - wakeDrain);
        }
        // Fast slash leaves a shimmering capillary slipstream ripple + subtle surfactant glint
        float slashMask = smoothstep(0.075, 0.125, speed);
        surf = min(1.0, surf + f * slashMask * 0.24);
        // Elastic contact meniscus dimple
        waveH -= exp(-d * d * 240.0) * 0.15 * strength;
      }
    }
  }

  // 2. Marangoni Pearl Surfactant Ring & Film Healing
  for (int i = 0; i < ${Xe}; i++) {
    if (i >= uPearlCount) break;
    vec4 pl = uPearls[i];
    vec2 delta = arenaPos - pl.xy;
    float d = length(delta);
    float pr = max(0.05, pl.z);
    if (d < pr * 1.25) {
      float norm = d / pr;
      float ring = exp(-sq((norm - 0.66) / 0.15));
      float core = exp(-norm * norm * 4.5);
      thick += (ring * 0.25 + core * 0.16) * pl.w;
      surf = min(1.0, surf + (ring * 0.85 + core * 0.92) * pl.w);
      intact = min(1.0, intact + (ring + core) * 0.6);
    }
  }

  // 3. Smooth Circular Liquid Tear Retraction & Taylor-Culick Meniscus Ridge
  for (int i = 0; i < ${Qe}; i++) {
    if (i >= uHoleCount) break;
    vec4 h = uHoles[i];
    if (h.w < 0.5) continue;
    vec2 delta = arenaPos - h.xy;
    float d = length(delta);
    float hr = max(0.016, h.z);
    if (h.w > 1.5) {
      // Smooth anti-aliased circular tear cutout (ZERO blocky or stepped edges!)
      float openMask = smoothstep(hr - 0.012, hr + 0.010, d);
      intact = min(intact, openMask);
      thick *= openMask;
      waveH *= openMask;
      // Smooth piled-up Taylor-Culick meniscus ridge gently outside the tear rim
      float rimRidge = exp(-sq((d - (hr + 0.026)) / 0.028)) * openMask;
      thick = mix(thick, max(thick, 0.26 + rimRidge * 0.30), rimRidge * 0.72);
      waveH += rimRidge * 0.18 * (uDt * 60.0);
    } else {
      // Metastable ultra-thin dark-mirror pre-pop pocket (<20nm)
      float coreThin = 1.0 - smoothstep(hr * 0.55, hr * 1.08, d);
      thick = mix(thick, min(thick, 0.022), coreThin * 0.85);
      float preRim = exp(-sq((d - hr) / 0.018));
      waveH += preRim * 0.08 * sin(uTime * 22.0);
    }
  }

  // 4. Heated Copper/Tesla Stitch Weld (sa.w == 1) OR Silk Weaver Tension Crease Ridge (sa.w > 1.5)
  for (int i = 0; i < ${Se}; i++) {
    if (i >= uStitchCount) break;
    vec4 sa = uStitchA[i];
    vec4 sb = uStitchB[i];
    float dSeg = distToSegment(arenaPos, sa.xy, sb.xy);
    bool isSilk = sa.w > 1.5;
    if (isSilk) {
      if (dSeg < 0.085) {
        // Narrow taut molten-gold tension ridge (~255nm = 0.365) pinched right into the liquid!
        float ridge = exp(-sq(dSeg / 0.022));
        float sStr = max(0.25, sa.z);
        thick = mix(thick, 0.365, ridge * 0.62 * sStr);
        surf = min(1.0, surf + ridge * 0.42 * sStr);
        waveH += ridge * 0.26 * sStr;
      }
    } else if (dSeg < 0.12) {
      float f = exp(-sq(dSeg / 0.042));
      thick = max(thick, mix(thick, 0.48, f * 0.88));
      surf = min(1.0, surf + f * (sa.z > 0.5 ? 0.85 : 0.48));
      intact = min(1.0, intact + f);
      waveH += f * 0.24;
    }
  }

  // 5. Creature / Hazard Surface Wakes & Drain Dimples
  for (int i = 0; i < ${Ee}; i++) {
    if (i >= uWakeCount) break;
    vec4 wp = uWakePos[i];
    vec2 delta = arenaPos - wp.xy;
    float d = length(delta);
    float wr = max(0.035, wp.z);
    if (d < wr * 1.4) {
      float f = exp(-d * d / (wr * wr * 0.45));
      if (wp.w > 0.001) {
        thick = max(0.015, thick - f * wp.w * uDt);
      } else if (wp.w < -0.001) {
        thick = min(0.95, thick + f * (-wp.w) * uDt);
      }
      waveH -= f * 0.06;
    }
  }

  // Soft outer rim boundary condition (rich sapphire-emerald bezel meniscus)
  if (rad > 0.995) {
    thick = max(thick, 0.78);
    waveH *= 0.25;
    intact = 1.0;
  }

  thick = clamp(thick, 0.0, 1.0);
  waveH = clamp(waveH, -1.0, 1.0);
  surf = clamp(surf, 0.0, 1.0);
  intact = clamp(intact, 0.0, 1.0);

  gl_FragColor = vec4(thick, clamp(waveH * ENC_SCALE + ZERO_ENC, 0.0, 1.0), surf, intact);
}
`;class Ao{mobileSize;desktopSize;forceUnsignedByte;renderer=null;boundCanvas=null;resolution=256;usingHalfFloat=!1;initialized=!1;contextLost=!1;simTime=0;fallbackTexture;optA=null;optB=null;velA=null;velB=null;quadScene=new os;quadCamera=new is(-1,1,1,-1,0,1);quadGeom=new ne(2,2);quadMesh;initOptMat;initVelMat;stepVelMat;stepOptMat;stylusPos=[];stylusVel=[];stylusCount=0;pearls=[];pearlCount=0;holes=[];holeCount=0;stitchA=[];stitchB=[];stitchCount=0;wakePos=[];wakeVel=[];wakeCount=0;texelSize=new ae(1/256,1/256);cpuHintTex=null;cpuHintBlend=0;lastActKey=null;worldShiftTimer=0;worldShiftDuration=.72;audioBass=0;beatPulse=0;vortexCx=0;vortexCy=0;vortexSpin=0;thermalRadius=0;thermalIntensity=0;thermalDir=1;constructor(e={}){this.mobileSize=e.mobileSize??256,this.desktopSize=e.desktopSize??512,this.forceUnsignedByte=e.forceUnsignedByte??!1;const t=new Uint8Array([128,128,0,255]);this.fallbackTexture=new Zt(t,1,1,ct,Tt),this.fallbackTexture.needsUpdate=!0;for(let s=0;s<Me;s++)this.stylusPos.push(new te),this.stylusVel.push(new te);for(let s=0;s<Xe;s++)this.pearls.push(new te);for(let s=0;s<Qe;s++)this.holes.push(new te);for(let s=0;s<Se;s++)this.stitchA.push(new te),this.stitchB.push(new te);for(let s=0;s<Ee;s++)this.wakePos.push(new te),this.wakeVel.push(new te);this.initOptMat=new H({vertexShader:yt,fragmentShader:wo,depthTest:!1,depthWrite:!1,uniforms:{uSeed:{value:.73}}}),this.initVelMat=new H({vertexShader:yt,fragmentShader:Mo,depthTest:!1,depthWrite:!1,uniforms:{uSeed:{value:.73}}}),this.stepVelMat=new H({vertexShader:yt,fragmentShader:So,depthTest:!1,depthWrite:!1,uniforms:{uVelTex:{value:this.fallbackTexture},uOptTex:{value:this.fallbackTexture},uTexelSize:{value:this.texelSize.clone()},uDt:{value:.016},uTime:{value:0},uGravitySlope:{value:new ae(0,0)},uAudioBass:{value:0},uBeatPulse:{value:0},uVortex:{value:new Z(0,0,0)},uThermalRing:{value:new Z(0,0,1)},uStylusPos:{value:this.stylusPos},uStylusVel:{value:this.stylusVel},uStylusCount:{value:0},uPearls:{value:this.pearls},uPearlCount:{value:0},uHoles:{value:this.holes},uHoleCount:{value:0},uStitchA:{value:this.stitchA},uStitchB:{value:this.stitchB},uStitchCount:{value:0},uWakePos:{value:this.wakePos},uWakeVel:{value:this.wakeVel},uWakeCount:{value:0}}}),this.stepOptMat=new H({vertexShader:yt,fragmentShader:To,depthTest:!1,depthWrite:!1,uniforms:{uOptTex:{value:this.fallbackTexture},uVelTex:{value:this.fallbackTexture},uCpuHintTex:{value:this.fallbackTexture},uCpuHintBlend:{value:0},uTexelSize:{value:this.texelSize.clone()},uDt:{value:.016},uTime:{value:0},uEvapRate:{value:0},uThermalRing:{value:new Z(0,0,1)},uStylusPos:{value:this.stylusPos},uStylusVel:{value:this.stylusVel},uStylusCount:{value:0},uPearls:{value:this.pearls},uPearlCount:{value:0},uHoles:{value:this.holes},uHoleCount:{value:0},uStitchA:{value:this.stitchA},uStitchB:{value:this.stitchB},uStitchCount:{value:0},uWakePos:{value:this.wakePos},uWakeVel:{value:this.wakeVel},uWakeCount:{value:0}}}),this.quadMesh=new T(this.quadGeom,this.initOptMat),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh)}detectDefaultResolution(){if(typeof window>"u")return this.desktopSize;const e=Math.min(window.innerWidth,window.innerHeight)<=768,t=typeof navigator<"u"&&/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);return e||t?this.mobileSize:this.desktopSize}probeHalfFloatSupport(e){if(this.forceUnsignedByte)return!1;const t=e.getContext();if(!t||!(e.capabilities.isWebGL2?!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")):!!(t.getExtension("OES_texture_half_float")&&t.getExtension("OES_texture_half_float_linear")&&t.getExtension("EXT_color_buffer_half_float"))))return!1;let a=null;try{a=new je(4,4,{type:Ze,format:ct,minFilter:ge,magFilter:ge,depthBuffer:!1,stencilBuffer:!1});const o=e.getRenderTarget();e.setRenderTarget(a);const n=t.checkFramebufferStatus(t.FRAMEBUFFER);return e.setRenderTarget(o),a.dispose(),n===t.FRAMEBUFFER_COMPLETE}catch{return a&&a.dispose(),!1}}createTarget(e,t){const s=new je(e,e,{type:t,format:ct,minFilter:ge,magFilter:ge,wrapS:Oe,wrapT:Oe,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});return s.texture.generateMipmaps=!1,s.texture.flipY=!1,s}onContextLost=e=>{e.preventDefault(),this.contextLost=!0};onContextRestored=()=>{this.contextLost=!1,this.renderer&&(this.reallocateTargets(this.renderer),this.reset())};attachContextListeners(e){this.detachContextListeners();const t=e.domElement;t&&(t.addEventListener("webglcontextlost",this.onContextLost,!1),t.addEventListener("webglcontextrestored",this.onContextRestored,!1),this.boundCanvas=t)}detachContextListeners(){this.boundCanvas&&(this.boundCanvas.removeEventListener("webglcontextlost",this.onContextLost,!1),this.boundCanvas.removeEventListener("webglcontextrestored",this.onContextRestored,!1),this.boundCanvas=null)}reallocateTargets(e){this.disposeTargets(),this.usingHalfFloat=this.probeHalfFloatSupport(e);const t=this.usingHalfFloat?Ze:Tt;this.optA=this.createTarget(this.resolution,t),this.optB=this.createTarget(this.resolution,t),this.velA=this.createTarget(this.resolution,t),this.velB=this.createTarget(this.resolution,t),this.texelSize.set(1/this.resolution,1/this.resolution),this.stepVelMat.uniforms.uTexelSize.value.copy(this.texelSize),this.stepOptMat.uniforms.uTexelSize.value.copy(this.texelSize)}init(e,t){this.renderer=e,this.contextLost=!1,this.resolution=t??this.detectDefaultResolution(),this.attachContextListeners(e),this.reallocateTargets(e),this.initialized=!0,this.reset()}reset(e){if(!this.initialized||this.contextLost||!this.renderer||!this.optA||!this.optB||!this.velA||!this.velB)return;const t=this.renderer.getContext();if(t&&t.isContextLost()){this.contextLost=!0;return}this.simTime=0,this.clearQueues(),e&&(this.lastActKey=e.actId);const s=e?e.index*.73+.41:.73;this.initOptMat.uniforms.uSeed.value=s,this.initVelMat.uniforms.uSeed.value=s;const i=this.renderer,a=i.getRenderTarget(),o=i.autoClear,n=i.toneMapping,r=i.xr.enabled;try{i.autoClear=!1,i.toneMapping=us,i.xr.enabled=!1,this.quadMesh.material=this.initOptMat,i.setRenderTarget(this.optA),i.render(this.quadScene,this.quadCamera),i.setRenderTarget(this.optB),i.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.initVelMat,i.setRenderTarget(this.velA),i.render(this.quadScene,this.quadCamera),i.setRenderTarget(this.velB),i.render(this.quadScene,this.quadCamera)}finally{i.setRenderTarget(a),i.autoClear=o,i.toneMapping=n,i.xr.enabled=r}}injectStylus(e,t,s,i,a=1){if(this.stylusCount>=Me)return;const o=Math.hypot(s,i),n=this.stylusCount++;this.stylusPos[n].set(e,t,Math.max(.15,a),1),this.stylusVel[n].set(s,i,o,0)}injectPearl(e,t,s=.34,i=1){if(this.pearlCount>=Xe)return;const a=this.pearlCount++;this.pearls[a].set(e,t,Math.max(.05,s),Math.max(.05,i))}injectHole(e,t,s,i="ruptured"){if(this.holeCount>=Qe)return;const a=typeof i=="number"?i:i==="ruptured"?2:1,o=this.holeCount++;this.holes[o].set(e,t,Math.max(.015,s),a)}injectStitch(e,t,s,i,a=!1){if(this.stitchCount>=Se)return;const o=this.stitchCount++;this.stitchA[o].set(e,t,a?1:0,1),this.stitchB[o].set(s,i,0,0)}injectTitleRipple(e,t,s,i,a=!1){if(a){this.injectPearl(e,t,.42,.92);return}const o=Math.hypot(s,i);if(o<5e-4){this.injectWake(e,t,0,0,.09,-.02);return}const n=Math.max(.125,o)/o;this.injectStylus(e,t,s*n,i*n,.95),this.injectWake(e,t,s*3.8,i*3.8,.11,-.03)}injectClutchWeld(e,t,s=.56){this.injectPearl(e,t,Math.max(.38,s*1.5),1.85),this.injectPearl(e,t,Math.max(.22,s*.85),1.5)}triggerWorldShiftBloom(){this.worldShiftTimer=this.worldShiftDuration,this.injectPearl(0,0,.58,.95)}getWorldShiftBloom(){return this.worldShiftTimer<=0?0:Math.max(0,Math.min(1,this.worldShiftTimer/this.worldShiftDuration))}injectRivalStylus(e,t,s,i,a=1){if(this.stylusCount>=Me)return;const o=Math.hypot(s,i),n=this.stylusCount++;this.stylusPos[n].set(e,t,Math.max(.25,a),2),this.stylusVel[n].set(s,i,o,0)}injectSilkCrease(e,t,s,i,a=1){if(this.stitchCount>=Se)return;const o=this.stitchCount++;this.stitchA[o].set(e,t,Math.max(.25,a),2),this.stitchB[o].set(s,i,0,0)}setVortexSpin(e,t=0,s=0){this.vortexSpin=Math.max(0,Math.min(1,e)),this.vortexCx=t,this.vortexCy=s}injectThermalPulse(e,t,s=1){this.thermalRadius=Math.max(.05,Math.min(1.15,e)),this.thermalIntensity=Math.max(0,Math.min(1.5,s)),this.thermalDir=t?-1:1}injectBroodEggDimple(e,t,s=.5){const i=Math.max(0,Math.min(1,s)),a=.085+i*.045;this.injectWake(e,t,0,0,a,.042+i*.045)}injectBroodCrush(e,t){this.injectPearl(e,t,.3,1.05)}setAudioResonance(e,t){this.audioBass=Math.max(0,Math.min(1,e)),this.beatPulse=Math.max(0,Math.min(1,t))}injectBubbleLift(e,t,s=.24,i=1){const a=Math.max(.1,s),o=Math.max(.25,i);this.injectPearl(e,t,a*1.25,o*.92),this.injectWake(e,t,0,0,a*.58,-.065*o)}injectLassoTension(e,t,s=.22,i=.65){const a=Math.max(.09,s),o=Math.max(.15,Math.min(1.2,i));this.injectWake(e,t,0,0,a*.82,-.032*o)}injectChainPop(e,t,s=.36,i=1.15){const a=Math.max(.14,s),o=Math.max(.35,Math.min(1.6,i));this.injectPearl(e,t,a,o)}injectRaindrop(e,t,s=.88){const i=Math.max(.35,s);this.injectPearl(e,t,.26,i*1.15),this.injectWake(e,t,0,0,.075,-.02)}injectWake(e,t,s,i,a=.08,o=0){if(this.wakeCount>=Ee)return;const n=this.wakeCount++;this.wakePos[n].set(e,t,Math.max(.03,a),o),this.wakeVel[n].set(s,i,0,0)}setCpuFluidHint(e,t=.08){this.cpuHintTex=e,this.cpuHintBlend=e?Math.max(0,Math.min(.45,t)):0}step(e,t){if(!this.initialized||this.contextLost||!this.renderer||!this.optA||!this.optB||!this.velA||!this.velB){this.clearQueues();return}const s=this.renderer.getContext();if(s&&s.isContextLost()){this.contextLost=!0,this.clearQueues();return}const i=Math.min(.033,Math.max(.001,e));this.simTime+=i,this.lastActKey!==null&&this.lastActKey!==t.actId&&this.triggerWorldShiftBloom(),this.lastActKey=t.actId,this.worldShiftTimer>0&&(this.worldShiftTimer=Math.max(0,this.worldShiftTimer-i));const a=t.features;for(let v=0;v<a.length;v++){const m=a[v];if(m.kind==="molten_vent")this.injectWake(m.x,m.y,0,0,m.radius*.72,.055);else if(m.kind==="frost_vent")this.injectWake(m.x,m.y,0,0,m.radius*.68,-.048);else if(m.kind==="rotating_arm"){const p=this.simTime*(m.speed??.6)+(m.phase??0),y=Math.cos(p)*m.radius*.75,b=Math.sin(p)*m.radius*.75;this.injectWake(y,b,-Math.sin(p)*.35,Math.cos(p)*.35,.09,.02)}}const o=this.stepVelMat.uniforms;o.uVelTex.value=this.velA.texture,o.uOptTex.value=this.optA.texture,o.uDt.value=i,o.uTime.value=this.simTime,o.uGravitySlope.value.set(t.gravitySlope.x,t.gravitySlope.y),o.uAudioBass.value=this.audioBass,o.uBeatPulse.value=this.beatPulse,o.uVortex.value.set(this.vortexCx,this.vortexCy,this.vortexSpin),o.uThermalRing.value.set(this.thermalRadius,this.thermalIntensity,this.thermalDir),o.uStylusCount.value=this.stylusCount,o.uPearlCount.value=this.pearlCount,o.uHoleCount.value=this.holeCount,o.uStitchCount.value=this.stitchCount,o.uWakeCount.value=this.wakeCount;const n=this.stepOptMat.uniforms;n.uOptTex.value=this.optA.texture,n.uVelTex.value=this.velB.texture,n.uCpuHintTex.value=this.cpuHintTex??this.fallbackTexture,n.uCpuHintBlend.value=this.cpuHintTex?this.cpuHintBlend:0,n.uDt.value=i,n.uTime.value=this.simTime,n.uEvapRate.value=t.index>=21?-.0032:6e-4,n.uThermalRing.value.set(this.thermalRadius,this.thermalIntensity,this.thermalDir),n.uStylusCount.value=this.stylusCount,n.uPearlCount.value=this.pearlCount,n.uHoleCount.value=this.holeCount,n.uStitchCount.value=this.stitchCount,n.uWakeCount.value=this.wakeCount;const r=this.renderer,l=r.getRenderTarget(),c=r.autoClear,h=r.toneMapping,u=r.xr.enabled;try{r.autoClear=!1,r.toneMapping=us,r.xr.enabled=!1,this.quadMesh.material=this.stepVelMat,r.setRenderTarget(this.velB),r.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.stepOptMat,r.setRenderTarget(this.optB),r.render(this.quadScene,this.quadCamera)}finally{r.setRenderTarget(l),r.autoClear=c,r.toneMapping=h,r.xr.enabled=u}const d=this.velA;this.velA=this.velB,this.velB=d;const f=this.optA;this.optA=this.optB,this.optB=f,this.clearQueues()}getOpticalTexture(){return this.optA?this.optA.texture:this.fallbackTexture}getTexelSize(){return this.texelSize}getResolution(){return this.resolution}isHalfFloat(){return this.usingHalfFloat}clearQueues(){this.stylusCount=0,this.pearlCount=0,this.holeCount=0,this.stitchCount=0,this.wakeCount=0,this.thermalIntensity=0}disposeTargets(){this.optA?.dispose(),this.optB?.dispose(),this.velA?.dispose(),this.velB?.dispose(),this.optA=null,this.optB=null,this.velA=null,this.velB=null}dispose(){this.detachContextListeners(),this.disposeTargets(),this.fallbackTexture.dispose(),this.quadGeom.dispose(),this.initOptMat.dispose(),this.initVelMat.dispose(),this.stepVelMat.dispose(),this.stepOptMat.dispose(),this.cpuHintTex=null,this.renderer=null,this.initialized=!1,this.contextLost=!1}}const Ve=320,Co=10.6,Rs=-.6,ks=.03;function Ro(){const e=[],t=[1,.78,1.12,.72,.94],s=[.06,-.05,.09,-.08,.02];for(let v=0;v<5;v++){const m=v/5*Math.PI*2+(v%2===0?.14:-.08),p=t[v]*.52;e.push([Math.cos(m)*p,s[v],Math.sin(m)*p])}const i=[.08,1.15,-.06],a=[-.06,-.82,.05],o=[],n=[],r=new Z,l=new Z,c=new Z,h=new Z,u=new Z,d=(v,m,p)=>{r.set(v[0],v[1],v[2]),l.set(m[0],m[1],m[2]),c.set(p[0],p[1],p[2]),h.subVectors(c,l),u.subVectors(r,l),h.cross(u).normalize(),o.push(v[0],v[1],v[2],m[0],m[1],m[2],p[0],p[1],p[2]),n.push(h.x,h.y,h.z,h.x,h.y,h.z,h.x,h.y,h.z)};for(let v=0;v<5;v++){const m=e[v],p=e[(v+1)%5];d(m,i,p),d(m,p,a)}const f=new le;return f.setAttribute("position",new Ae(o,3)),f.setAttribute("normal",new Ae(n,3)),f}class ko{arenaRadius;geometry;material;mesh;slots=[];cursor=0;activeCount=0;dummyObj=new Ct;zeroMatrix=new Ne().makeScale(0,0,0);tmpAccent=new I;obsidianCol=new I("#141824");mercuryCol=new I("#d8e4f4");champagneCol=new I("#e8d3b0");constructor(e){this.arenaRadius=e,this.geometry=Ro(),this.material=new $({color:"#ffffff",metalness:.9,roughness:.18,flatShading:!0,envMapIntensity:.95}),this.mesh=new ss(this.geometry,this.material,Ve),this.mesh.instanceMatrix.setUsage(li),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8;const t=new I("#141824");for(let s=0;s<Ve;s++)this.slots.push({active:!1,x:0,y:-10,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,wx:0,wy:0,wz:0,sx:.08,sy:.12,sz:.08,life:0,maxLife:1,dissolving:!1,dissolveProgress:0,bouncedRim:!1,baseColor:new I("#141824")}),this.mesh.setMatrixAt(s,this.zeroMatrix),this.mesh.setColorAt(s,t);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}getObject(){return this.mesh}collectShadowCasters(e,t=24){if(this.activeCount<=0)return;let s=0;const i=this.arenaRadius*.96;for(let a=0;a<Ve&&s<t;a++){const o=this.slots[a];!o.active||o.dissolving||o.y<.08||o.x*o.x+o.z*o.z>i*i||(e.push({x:o.x,y:o.y,z:o.z,radius:Math.max(.08,(o.sx+o.sy)*.65)}),s++)}}spawnShatter(e,t,s,i,a,o=1,n=!1){this.tmpAccent.set(i||"#c8d6ee");const r=Math.min(Math.max(4,Math.round(a)),48);for(let l=0;l<r;l++){const c=this.cursor;this.cursor=(this.cursor+1)%Ve;const h=this.slots[c];h.active||this.activeCount++;const u=l/r*Math.PI*2+(Math.random()-.5)*.55,d=(1.15+Math.random()*3.1)*o,f=(2.2+Math.random()*3.4)*o;h.active=!0,h.dissolving=!1,h.dissolveProgress=0,h.bouncedRim=!1,h.x=e+(Math.random()-.5)*.14,h.y=Math.max(.08,t+.08+Math.random()*.16),h.z=s+(Math.random()-.5)*.14,h.vx=Math.cos(u)*d,h.vy=f,h.vz=Math.sin(u)*d,h.rx=Math.random()*Math.PI*2,h.ry=Math.random()*Math.PI*2,h.rz=Math.random()*Math.PI*2;const v=6.5+Math.random()*11;h.wx=(Math.random()-.5)*v,h.wy=(Math.random()-.5)*v,h.wz=(Math.random()-.5)*v;const m=(.048+Math.random()*.068)*(.85+o*.25),p=Math.random()<.48;h.sx=m*(p?.58:.92+Math.random()*.35),h.sy=m*(p?1.85+Math.random()*.9:1.05+Math.random()*.5),h.sz=m*(p?.55:.85+Math.random()*.35),h.maxLife=.78+Math.random()*.65,h.life=h.maxLife;const y=Math.random();if(n==="rainbow"){const b=(l/r+Math.random()*.12)%1;h.baseColor.setHSL(b,.92,.68)}else n?y<.45?h.baseColor.set("#ffe59e").lerp(this.tmpAccent,.25):y<.82?h.baseColor.set("#66ebfa").lerp(this.mercuryCol,.25):h.baseColor.set("#ffffff").lerp(this.champagneCol,.35):y<.48?h.baseColor.copy(this.obsidianCol).lerp(this.tmpAccent,.14):y<.8?h.baseColor.copy(this.mercuryCol).lerp(this.champagneCol,Math.random()*.3):h.baseColor.copy(this.tmpAccent).lerp(this.mercuryCol,.28);this.mesh.setColorAt(c,h.baseColor)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e){if(this.activeCount<=0)return;const t=this.arenaRadius*.97,s=this.arenaRadius*1.15,i=Math.pow(.68,e),a=Math.pow(.05,e);let o=0;for(let n=0;n<Ve;n++){const r=this.slots[n];if(!r.active)continue;if(r.life-=e,r.life<=0){r.active=!1,this.mesh.setMatrixAt(n,this.zeroMatrix);continue}if(r.dissolving){if(r.dissolveProgress+=e*3.1,r.dissolveProgress>=1){r.active=!1,this.mesh.setMatrixAt(n,this.zeroMatrix);continue}r.vx*=a,r.vz*=a,r.x+=r.vx*e,r.z+=r.vz*e,r.y-=e*.16,r.rx+=r.wx*e*.25,r.ry+=r.wy*e*.35,r.rz+=r.wz*e*.25}else{r.vx*=i,r.vz*=i,r.vy-=Co*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.rx+=r.wx*e,r.ry+=r.wy*e,r.rz+=r.wz*e;const u=Math.hypot(r.x,r.z);if(u>=t&&u<=s&&r.y<=.24&&r.y>=-.22){const d=r.x/Math.max(.001,u),f=r.z/Math.max(.001,u),v=r.vx*d+r.vz*f;if(!r.bouncedRim&&v>0){const m=Math.max(1.1,Math.abs(r.vy)*.52+v*.28);r.vx-=d*v*1.52,r.vz-=f*v*1.52,r.vy=Math.min(3.4,m),r.y=Math.max(r.y,.18),r.wx=(Math.random()-.5)*14,r.wy=(Math.random()-.5)*14,r.wz=(Math.random()-.5)*14,r.bouncedRim=!0}else r.y<.18&&r.vy<0&&(r.y=.18,r.vy=-r.vy*.45,r.vx*=.82,r.vz*=.82)}else u<t&&r.y<=ks&&r.vy<0?(r.y=ks,r.vy=0,r.dissolving=!0,r.dissolveProgress=0):u>s&&r.y<=Rs&&r.vy<0&&(r.y=Rs,Math.abs(r.vy)>.9?(r.vy=-r.vy*.42,r.vx*=.72,r.vz*=.72,r.wx*=.65,r.wz*=.65):(r.vy=0,r.dissolving=!0,r.dissolveProgress=0))}const l=Math.min(1,r.life/Math.max(.05,r.maxLife*.35)),c=r.dissolving?Math.max(0,1-r.dissolveProgress):1,h=l*c;this.dummyObj.position.set(r.x,r.y,r.z),this.dummyObj.rotation.set(r.rx,r.ry,r.rz),this.dummyObj.scale.set(r.sx*h,r.sy*h*(r.dissolving?.55+.45*c:1),r.sz*h),this.dummyObj.updateMatrix(),this.mesh.setMatrixAt(n,this.dummyObj.matrix),o++}this.activeCount=o,this.mesh.instanceMatrix.needsUpdate=!0}clear(){for(let e=0;e<Ve;e++)this.slots[e].active=!1,this.mesh.setMatrixAt(e,this.zeroMatrix);this.activeCount=0,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Po=`
precision mediump float;

varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vViewDir = normalize(wp.xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,_o=`
precision mediump float;

uniform float uTime;
uniform vec4 uActW0; // x=Act1, y=Act2, z=Act3, w=Act4
uniform float uActW4; // Act5
uniform float uCombo;
uniform float uOverdrive;
uniform float uDanger;
uniform vec2 uParallax;
uniform float uLightning;
uniform float uAudioBass;
uniform float uAudioMid;
uniform float uAudioTreble;
uniform float uBeatPulse;
uniform float uVistaPulse;

varying vec3 vWorldPos;
varying vec3 vViewDir;

// Exact sRGB-to-Linear conversion (NaN-safe, zero milky gamma washout under OutputPass!)
vec3 lin(vec3 srgb) {
  vec3 c = max(vec3(0.0), srgb);
  return c * c * (0.75 + 0.25 * c);
}

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Fast 3-octave FBM (mobile-friendly 60 FPS)
float fbm3(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.48;
  }
  return v;
}

// ---------------------------------------------------------------------------
// ACT 1 & START SCREEN: SOLAR CONSERVATORY (Sunlit Venetian Glass Cathedral)
// Radiant Mediterranean cerulean-azure zenith (#1b66b4 -> #56b2df), warm golden
// dawn horizon (#fce0a8), and sunlit Venetian turquoise reflecting courtyard below!
// ---------------------------------------------------------------------------
vec3 renderAct1Solar(vec2 uv, float elev, float horiz, float energy) {
  vec3 lowerLagoon = lin(vec3(0.14, 0.52, 0.64)); // sunlit Venetian turquoise water reflection
  vec3 lowerGold   = lin(vec3(0.46, 0.72, 0.76)); // airy sunlit turquoise-ivory mist
  vec3 horizonGold = lin(vec3(0.99, 0.85, 0.58)); // warm golden Venetian dawn band
  vec3 midAzure    = lin(vec3(0.28, 0.68, 0.89)); // luminous Mediterranean sky blue
  vec3 zenithBlue  = lin(vec3(0.10, 0.39, 0.72)); // rich cerulean zenith

  vec3 col = mix(lowerLagoon, lowerGold, smoothstep(0.04, 0.34, uv.y));
  col = mix(col, horizonGold, smoothstep(0.28, 0.54, uv.y));
  col = mix(col, midAzure, smoothstep(0.50, 0.78, uv.y));
  col = mix(col, zenithBlue, smoothstep(0.76, 1.00, uv.y));

  // Crisp golden dawn horizon band behind upper cathedral arches
  float dH1 = (uv.y - 0.54) * 4.4;
  float horizonGlow = exp(-(dH1 * dH1));
  col += lin(vec3(1.00, 0.84, 0.50)) * horizonGlow * (0.34 + energy * 0.20 + uAudioBass * 0.14 + uBeatPulse * 0.16);

  // Radiant offset Mediterranean sun aureole (upper-right sky)
  vec2 sunPos = vec2(0.24 + sin(uTime * 0.12) * 0.025, 0.82);
  float dSun = length((uv - sunPos) * vec2(1.3, 1.0));
  float mieGlow = exp(-dSun * 3.4) * (0.42 + energy * 0.24 + uBeatPulse * 0.18 + uVistaPulse * 0.26);
  float sunCore = exp(-dSun * 14.0) * (0.55 + uBeatPulse * 0.22 + uVistaPulse * 0.24);
  col += lin(vec3(1.0, 0.86, 0.52)) * mieGlow + lin(vec3(1.0, 0.96, 0.84)) * sunCore;

  // Painterly Venetian ivory-gold cirrus clouds with clean blue sky contrast
  vec2 cloudUv = vec2(horiz * 2.5 + uTime * 0.016, uv.y * 4.6);
  float c = fbm3(cloudUv);
  float cloudMask = smoothstep(0.50, 0.82, c) * smoothstep(0.20, 0.45, uv.y) * smoothstep(0.96, 0.68, uv.y);
  vec3 cloudCol = mix(lin(vec3(1.0, 0.89, 0.68)), lin(vec3(1.0, 0.96, 0.88)), smoothstep(0.55, 0.85, uv.y));
  col = mix(col, cloudCol * (1.0 + uAudioTreble * 0.12), cloudMask * (0.48 + energy * 0.12));

  // Subtle sunlit turquoise lagoon ripples at bottom of screen (replaces flat pale haze!)
  float waterMask = smoothstep(0.32, 0.0, uv.y);
  float rip1 = 0.5 + 0.5 * sin(horiz * 12.0 + uv.y * 28.0 + uTime * 0.7);
  float rip2 = 0.5 + 0.5 * cos(horiz * 8.0 - uv.y * 22.0 - uTime * 0.5);
  col += lin(vec3(0.96, 0.82, 0.52)) * waterMask * (rip1 * rip2) * (0.22 + energy * 0.14 + uAudioMid * 0.14 + uBeatPulse * 0.12);

  // Diagonal sunlit golden light-veil sweeping gently across the sky
  float rayCoord = (horiz * 1.45 - uv.y * 0.85) * 4.4 + sin(uTime * 0.25) * 0.25;
  float rays = (0.5 + 0.5 * sin(rayCoord)) * (0.5 + 0.5 * sin(rayCoord * 1.7 + 1.1));
  col += lin(vec3(1.0, 0.86, 0.52)) * rays * (0.08 + energy * 0.14 + uAudioBass * 0.08 + uBeatPulse * 0.10) * smoothstep(0.18, 0.84, uv.y);

  return col;
}

// ---------------------------------------------------------------------------
// ACT 2: MONSOON COPPER OBSERVATORY (Indigo Twilight Rain Courtyard)
// Rich cinematic twilight cobalt-indigo sky (#0a143c -> #1c3274) with moody
// silver storm clouds, distant lightning, and warm glowing amber reflection!
// ---------------------------------------------------------------------------
vec3 renderAct2Monsoon(vec2 uv, float elev, float horiz, float energy) {
  vec3 lowerSlate  = lin(vec3(0.07, 0.15, 0.30)); // rain-slicked deep indigo-teal courtyard
  vec3 duskHorizon = lin(vec3(0.34, 0.22, 0.44)); // moody twilight plum-indigo band
  vec3 royalCobalt = lin(vec3(0.11, 0.21, 0.52)); // rich saturated twilight cobalt-indigo
  vec3 deepZenith  = lin(vec3(0.05, 0.09, 0.28)); // dramatic monsoon midnight-sapphire

  vec3 col = mix(lowerSlate, duskHorizon, smoothstep(0.08, 0.46, uv.y));
  col = mix(col, royalCobalt, smoothstep(0.42, 0.74, uv.y));
  col = mix(col, deepZenith, smoothstep(0.74, 1.00, uv.y));

  // Subtle warm copper-amber dusk seam along mid-horizon (keeps cobalt dominant!)
  float dTw = (uv.y - 0.45) * 5.2;
  float twilightBand = exp(-(dTw * dTw));
  col += lin(vec3(0.86, 0.44, 0.24)) * twilightBand * (0.22 + energy * 0.16);

  // Rolling deep storm clouds with crisp silver-blue backlit rims
  vec2 cUv1 = vec2(horiz * 2.5 + uTime * 0.045, uv.y * 4.0 + 1.1);
  vec2 cUv2 = vec2(horiz * 4.3 + uTime * 0.075, uv.y * 6.4 - 0.4);
  float c1 = fbm3(cUv1);
  float c2 = fbm3(cUv2);
  float cloudDensity = smoothstep(0.38, 0.78, c1 * 0.65 + c2 * 0.35);

  vec3 stormBody   = lin(vec3(0.08, 0.14, 0.34));
  vec3 stormSilver = lin(vec3(0.42, 0.56, 0.84));
  float rimFactor  = smoothstep(0.54, 0.82, c2);
  vec3 cloudCol = mix(stormBody, stormSilver, rimFactor * 0.65);
  col = mix(col, cloudCol, cloudDensity * 0.62 * smoothstep(0.14, 0.38, uv.y));

  // Distant electric sheet-lightning inside upper storm deck (+ subtle treble storm rim glint)
  vec2 boltCenter = vec2(-0.18 + sin(floor(uTime * 0.35) * 4.7) * 0.28, 0.80);
  float boltProx = exp(-length((uv - boltCenter) * vec2(1.4, 1.8)) * 3.0);
  float flash = (uLightning + uAudioTreble * 0.22) * (0.55 + 0.45 * c2) * boltProx;
  col += lin(vec3(0.72, 0.86, 1.00)) * flash * (1.05 + energy * 0.55);

  // Subtle warm vermilion-amber lantern shimmer reflecting in rain-wet lower courtyard (swells on beat/bass!)
  float lanternBounce = smoothstep(0.32, 0.02, uv.y) * (0.45 + 0.55 * cos(horiz * 6.0 - uTime * 0.6));
  col += lin(vec3(0.95, 0.44, 0.14)) * lanternBounce * (0.16 + energy * 0.14 + uAudioBass * 0.14 + uBeatPulse * 0.16);

  return col;
}

// ---------------------------------------------------------------------------
// ACT 3: BOREALIS PRISM SANCTUARY (Arctic Crystal Ice Cathedral)
// Deep rich arctic sapphire-teal sky (#071b40 -> #0f466e) so the undulating
// emerald (#18ffa8), turquoise (#18e6ff) & violet (#9a4aff) Aurora BLAZES!
// ---------------------------------------------------------------------------
vec3 renderAct3Borealis(vec2 uv, float elev, float horiz, float energy) {
  vec3 deepGlacier = lin(vec3(0.05, 0.22, 0.38)); // deep glacial sapphire reflection basin
  vec3 tealHorizon = lin(vec3(0.09, 0.42, 0.58)); // rich arctic teal-cobalt horizon
  vec3 arcticBlue  = lin(vec3(0.06, 0.24, 0.48)); // deep polar sapphire sky
  vec3 polarZenith = lin(vec3(0.04, 0.11, 0.30)); // crisp arctic night zenith

  vec3 col = mix(deepGlacier, tealHorizon, smoothstep(0.04, 0.44, uv.y));
  col = mix(col, arcticBlue, smoothstep(0.42, 0.72, uv.y));
  col = mix(col, polarZenith, smoothstep(0.70, 1.00, uv.y));

  // Vivid multi-curtain Aurora Borealis ribbons blazing across upper & mid polar sky
  float wave1 = sin(horiz * 4.4 + uTime * (0.58 + energy * 0.35) + sin(horiz * 2.2 - uTime * 0.3) * 1.15);
  float wave2 = cos(horiz * 5.6 - uTime * (0.44 + energy * 0.28) + 1.3);
  float bandY1 = 0.74 + wave1 * 0.085;
  float bandY2 = 0.60 + wave2 * 0.075;

  float stria1 = 0.48 + 0.52 * sin(horiz * 28.0 + wave1 * 3.8 + uTime * 1.2);
  float stria2 = 0.48 + 0.52 * sin(horiz * 36.0 - wave2 * 4.2 - uTime * 0.9);

  float dy1 = uv.y - bandY1;
  float sdy1 = dy1 * (dy1 > 0.0 ? 5.8 : 13.5);
  float cur1 = exp(-(sdy1 * sdy1)) * stria1;

  float dy2 = uv.y - bandY2;
  float sdy2 = dy2 * (dy2 > 0.0 ? 6.8 : 14.5);
  float cur2 = exp(-(sdy2 * sdy2)) * stria2;

  vec3 auroraEmerald   = lin(vec3(0.10, 0.98, 0.66));
  vec3 auroraTurquoise = lin(vec3(0.10, 0.88, 1.00));
  vec3 auroraViolet    = lin(vec3(0.66, 0.32, 1.00));

  vec3 c1Col = mix(auroraEmerald, auroraViolet, clamp(dy1 * 4.0 + 0.22, 0.0, 1.0));
  vec3 c2Col = mix(auroraTurquoise, auroraEmerald, 0.5 + 0.5 * sin(horiz * 3.2 + uTime * 0.4));

  float auroraBoost = 0.92 + energy * 0.72 + uAudioMid * 0.36 + uBeatPulse * 0.42 + uVistaPulse * 0.45;
  col += c1Col * cur1 * 0.85 * auroraBoost;
  col += c2Col * cur2 * 0.65 * auroraBoost;

  // Mirrored emerald-turquoise aurora sheen across the lower ice-cathedral floor
  float reflectMask = smoothstep(0.32, 0.0, uv.y);
  float refWave = 0.5 + 0.5 * sin(horiz * 9.0 + uTime * 0.7 + uv.y * 14.0);
  col += mix(auroraTurquoise, auroraEmerald, refWave) * reflectMask * (0.28 + energy * 0.20 + uAudioBass * 0.14 + uBeatPulse * 0.14);

  // Subtle polar starlight twinkle in upper zenith above the aurora
  vec2 starCell = floor(vec2(horiz * 38.0, uv.y * 46.0));
  vec2 starF = fract(vec2(horiz * 38.0, uv.y * 46.0)) - 0.5;
  float h = hash21(starCell);
  if (h > 0.962 && uv.y > 0.62) {
    float dStar = length(starF);
    col += lin(vec3(0.76, 0.95, 1.0)) * smoothstep(0.10, 0.02, dStar) * smoothstep(0.62, 0.86, uv.y) * 0.75;
  }

  return col;
}

// ---------------------------------------------------------------------------
// ACT 4: VERMILION MIRAGE (Monument Valley Sunset Aqueducts)
// Rich saturated Dusk-Plum zenith (#3a154e) -> Blazing Coral-Vermilion (#ea443c)
// -> Rose-Gold -> Sunlit Apricot horizon sun (#ffb658) & canyon rose-terracotta!
// ---------------------------------------------------------------------------
vec3 renderAct4Vermilion(vec2 uv, float elev, float horiz, float energy) {
  vec3 canyonDeep  = lin(vec3(0.46, 0.17, 0.26)); // rich terracotta-plum canyon shadow
  vec3 canyonWarm  = lin(vec3(0.84, 0.40, 0.32)); // warm sunlit desert vermilion mist
  vec3 apricotGold = lin(vec3(1.00, 0.70, 0.36)); // blazing golden-apricot horizon
  vec3 blazingCoral= lin(vec3(0.92, 0.30, 0.32)); // Monument Valley vermilion-coral
  vec3 rosePlum    = lin(vec3(0.58, 0.20, 0.42)); // lush rose-amethyst mid-upper sky
  vec3 duskPlum    = lin(vec3(0.24, 0.09, 0.32)); // deep velvet dusk-plum zenith

  vec3 col = mix(canyonDeep, canyonWarm, smoothstep(0.02, 0.28, uv.y));
  col = mix(col, apricotGold, smoothstep(0.24, 0.50, uv.y));
  col = mix(col, blazingCoral, smoothstep(0.48, 0.68, uv.y));
  col = mix(col, rosePlum, smoothstep(0.66, 0.84, uv.y));
  col = mix(col, duskPlum, smoothstep(0.82, 1.00, uv.y));

  // Monumental glowing stylized horizon sunset disk rising above the aqueducts (blooms on beat/bass!)
  vec2 sunPos = vec2(0.0, 0.68);
  float dSun = length((uv - sunPos) * vec2(1.18, 1.0));
  float sunDisk = smoothstep(0.11 + uBeatPulse * 0.012, 0.088, dSun);
  float sunHalo = exp(-dSun * (3.8 - uAudioBass * 0.55 - uVistaPulse * 0.45)) * (0.58 + energy * 0.35 + uBeatPulse * 0.28 + uVistaPulse * 0.36);
  col += lin(vec3(1.0, 0.76, 0.38)) * sunHalo;
  col = mix(col, lin(vec3(1.0, 0.94, 0.72)), sunDisk * 0.92);

  // Concentric mirage heat-shimmer ripples on combo / overdrive / live audio beat
  float mirageStrength = energy + uAudioMid * 0.35 + uBeatPulse * 0.55;
  if (mirageStrength > 0.02) {
    float mirage = 0.5 + 0.5 * sin(dSun * 34.0 - uTime * 3.2);
    col += lin(vec3(1.0, 0.74, 0.38)) * mirage * exp(-dSun * 4.2) * mirageStrength * 0.24;
  }

  // Stylized Alto's Odyssey layered sunset clouds with molten-gold undersides
  float bandA = fbm3(vec2(horiz * 2.2 + uTime * 0.024, uv.y * 7.6));
  float bandB = fbm3(vec2(horiz * 3.6 - uTime * 0.018 + 3.1, uv.y * 11.0));
  float cloudShape = smoothstep(0.48, 0.74, bandA * 0.7 + bandB * 0.3);
  float cloudZone  = smoothstep(0.42, 0.58, uv.y) * smoothstep(0.95, 0.72, uv.y);
  vec3 cloudTop = lin(vec3(0.40, 0.14, 0.36));
  vec3 cloudLit = lin(vec3(1.00, 0.72, 0.38)) * (1.0 + energy * 0.32);
  vec3 cloudCol = mix(cloudLit, cloudTop, smoothstep(0.54, 0.84, uv.y));
  col = mix(col, cloudCol, cloudShape * cloudZone * 0.58);

  return col;
}

// ---------------------------------------------------------------------------
// ACT 5: SOLAR ECLIPSE SINGULARITY (Astral Obsidian & Blinding White-Gold Corona)
// Deep velvet cosmic obsidian-indigo (#050614 -> #161034) with amethyst nebula
// ribbons, crisp stars (masked out around the black moon!), and HDR corona aura!
// ---------------------------------------------------------------------------
vec3 renderAct5Eclipse(vec2 uv, float elev, float horiz, float energy) {
  vec3 abyssObsidian = lin(vec3(0.03, 0.035, 0.095)); // deep velvet obsidian-indigo
  vec3 astralIndigo  = lin(vec3(0.09, 0.065, 0.215)); // rich cosmic amethyst-indigo
  vec3 zenithVoid    = lin(vec3(0.025, 0.028, 0.080)); // midnight astral zenith

  vec3 col = mix(abyssObsidian, astralIndigo, smoothstep(0.08, 0.55, uv.y));
  col = mix(col, zenithVoid, smoothstep(0.68, 1.00, uv.y));

  // Sweeping amethyst-silver starlight nebula ribbons
  vec2 nebUv = vec2(horiz * 2.5 + uTime * 0.015, uv.y * 3.6);
  float n1 = fbm3(nebUv);
  float n2 = fbm3(nebUv * 1.9 + vec2(n1 * 1.4, -uTime * 0.02));
  float dRib1 = (uv.y - 0.56 - horiz * 0.24) * 2.5;
  float dRib2 = (uv.y - 0.26 + horiz * 0.20) * 3.1;
  float ribbon = smoothstep(0.44, 0.82, n2) * exp(-(dRib1 * dRib1));
  float ribbon2 = smoothstep(0.48, 0.84, n1) * exp(-(dRib2 * dRib2));

  vec3 amethyst = lin(vec3(0.46, 0.26, 0.86));
  vec3 silver   = lin(vec3(0.72, 0.78, 0.98));
  vec3 deepViolet = lin(vec3(0.32, 0.18, 0.72));
  col += mix(amethyst, silver, n2) * ribbon * (0.44 + energy * 0.42 + uAudioMid * 0.24 + uBeatPulse * 0.26);
  col += mix(deepViolet, silver, 0.35) * ribbon2 * (0.26 + energy * 0.24 + uAudioBass * 0.18);

  // Tight upper-crown white-gold eclipse halo — strictly confined to the upper Solar Eclipse so lower abyss stays pure deep velvet indigo-black!
  vec2 eclipsePos = vec2(0.0, 0.73);
  vec2 rel = (uv - eclipsePos) * vec2(1.22, 1.0);
  float dEc = length(rel);
  float ang = atan(rel.y, rel.x);
  float streamers = 0.65 + 0.35 * sin(ang * 12.0 + uTime * 0.55) * cos(ang * 7.0 - uTime * 0.35);
  float upperCrownMask = smoothstep(0.48, 0.68, uv.y);
  float wideGlow = exp(-(dEc * dEc) * 26.0) * streamers * upperCrownMask * (0.44 + energy * 0.26 + uAudioBass * 0.20 + uBeatPulse * 0.34 + uVistaPulse * 0.32);
  col += lin(vec3(1.0, 0.94, 0.78)) * wideGlow;

  // Ultra-delicate 1-2px deep-space pinpoint stars strictly in the far outer periphery (ZERO bokeh dots, ZERO specks near the Eclipse Moon!)
  float moonClearMask = smoothstep(0.24, 0.36, dEc);
  float outerPeripheryMask = smoothstep(0.26, 0.44, length(vec2(horiz * 1.12, (uv.y - 0.52) * 1.05)));
  vec2 starCell = floor(vec2(horiz * 58.0, uv.y * 74.0));
  vec2 starF = fract(vec2(horiz * 58.0, uv.y * 74.0)) - 0.5;
  float h = hash21(starCell);
  if (h > 0.962) {
    vec2 jitter = (vec2(hash21(starCell + 7.1), hash21(starCell + 19.3)) - 0.5) * 0.52;
    float dStar = length(starF - jitter);
    float twinkle = 0.58 + 0.42 * sin(uTime * (2.4 + h * 4.2) + h * 40.0);
    float star = smoothstep(0.055, 0.012, dStar) * twinkle * moonClearMask * outerPeripheryMask;
    vec3 starTint = mix(lin(vec3(0.84, 0.90, 1.0)), lin(vec3(1.0, 0.93, 0.78)), fract(h * 17.0));
    col += starTint * star * 0.88;
  }

  return col;
}

void main() {
  vec3 dir = normalize(vViewDir);

  // Orthonormal screen-aligned world sky basis tuned for the 27-33 deg oblique camera
  vec3 skyUp = normalize(vec3(0.0, 0.48, -0.877));
  vec3 skyRight = vec3(1.0, 0.0, 0.0);

  float elev  = dot(dir, skyUp) + uParallax.y * 0.045;
  float horiz = dot(dir, skyRight) - uParallax.x * 0.055;

  // Map viewport cone cleanly into [0..1] vertical sky coordinate
  vec2 uv = vec2(horiz, clamp((elev + 0.42) / 0.84, 0.0, 1.0));

  float energy = clamp(uCombo * 0.55 + uOverdrive * 0.95, 0.0, 1.35);

  vec3 finalCol = vec3(0.0);
  if (uActW0.x > 0.002) {
    finalCol += renderAct1Solar(uv, elev, horiz, energy) * uActW0.x;
  }
  if (uActW0.y > 0.002) {
    finalCol += renderAct2Monsoon(uv, elev, horiz, energy) * uActW0.y;
  }
  if (uActW0.z > 0.002) {
    finalCol += renderAct3Borealis(uv, elev, horiz, energy) * uActW0.z;
  }
  if (uActW0.w > 0.002) {
    finalCol += renderAct4Vermilion(uv, elev, horiz, energy) * uActW0.w;
  }
  if (uActW4 > 0.002) {
    finalCol += renderAct5Eclipse(uv, elev, horiz, energy) * uActW4;
  }

  // Synesthetic Prism Zone / Overdrive harmonic golden-prismatic shimmer across the entire sky
  if (uOverdrive > 0.01) {
    float wave = 0.5 + 0.5 * sin(uv.y * 12.0 - uTime * 2.6 + horiz * 4.0);
    vec3 prismGlow = mix(lin(vec3(1.0, 0.84, 0.42)), lin(vec3(0.36, 0.90, 1.0)), wave);
    finalCol += prismGlow * uOverdrive * 0.16;
  }

  // Subtle crimson-rose peripheral tension pulse only when danger is high
  if (uDanger > 0.05) {
    float edgeMask = smoothstep(0.28, 0.62, length(vec2(horiz * 1.15, (uv.y - 0.5) * 1.1)));
    float pulse = 0.55 + 0.45 * sin(uTime * 5.2);
    finalCol = mix(finalCol, finalCol + lin(vec3(0.68, 0.10, 0.16)) * pulse, edgeMask * uDanger * 0.36);
  }

  gl_FragColor = vec4(finalCol, 1.0);
}
`,Ps=`
precision mediump float;

uniform float uTime;
uniform float uSpeed;
uniform float uWaveAmp;
uniform float uPhase;

varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 p = position;
  float xPhase = uv.x * 6.28318 * 1.6 + uPhase;
  float sway = sin(xPhase + uTime * uSpeed) * uWaveAmp
             + cos(xPhase * 1.8 - uTime * uSpeed * 0.72) * (uWaveAmp * 0.45);
  p.z += sway * (0.35 + uv.y * 0.65);
  p.y += sin(uv.x * 9.4 + uTime * uSpeed * 0.65 + uPhase) * (uWaveAmp * 0.32);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,_s=`
precision mediump float;

uniform float uTime;
uniform float uOpacity;
uniform float uIntensity;
uniform vec3 uColorLow;
uniform vec3 uColorMid;
uniform vec3 uColorHigh;
uniform float uPhase;

varying vec2 vUv;

void main() {
  // Smooth feathered edges so ZERO quad boundaries ever show
  float xFade = pow(max(0.0001, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265)), 1.85);
  float yBot  = smoothstep(0.0, 0.20, vUv.y);
  float yTop  = pow(max(0.0001, 1.0 - smoothstep(0.16, 1.0, vUv.y)), 1.65);

  // Shimmering vertical aurora rays
  float s1 = 0.5 + 0.5 * sin(vUv.x * 28.0 + uTime * 1.15 + uPhase + sin(vUv.x * 7.0 - uTime * 0.5) * 2.2);
  float s2 = 0.5 + 0.5 * sin(vUv.x * 46.0 - uTime * 0.85 + uPhase * 1.7);
  float rays = 0.42 + 0.58 * pow(max(0.0001, s1 * 0.65 + s2 * 0.35), 1.35);

  vec3 col = mix(uColorLow, uColorMid, smoothstep(0.08, 0.52, vUv.y));
  col = mix(col, uColorHigh, smoothstep(0.45, 0.92, vUv.y));

  float alpha = xFade * yBot * yTop * rays * uOpacity * (1.0 + uIntensity * 0.85);
  gl_FragColor = vec4(col * (1.15 + uIntensity * 0.55), clamp(alpha, 0.0, 0.94));
}
`,Gt=`
precision mediump float;

varying vec2 vUv;
varying vec3 vNormalDir;
varying vec3 vViewDir;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormalDir = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ht=`
precision mediump float;

uniform float uTime;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uIntensity;
uniform float uPhase;

varying vec2 vUv;
varying vec3 vNormalDir;
varying vec3 vViewDir;

void main() {
  // Silky Gaussian feather on BOTH ends & radial cylinder grazing angle -> ZERO hard edges!
  float vFade = pow(max(0.0001, sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265)), 2.25);
  float facing = pow(max(0.0001, abs(dot(normalize(vNormalDir), normalize(vViewDir)))), 1.75);
  float streak = 0.68 + 0.32 * sin(vUv.x * 18.8495 + uTime * 0.55 + uPhase);
  float shimmer = 0.82 + 0.18 * sin(vUv.y * 8.0 - uTime * 0.9 + uPhase);

  float alpha = vFade * facing * streak * shimmer * uOpacity * (1.0 + uIntensity * 0.80);
  vec3 col = uColor * (1.0 + uIntensity * 0.45);
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.65));
}
`,Eo=`
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Bo=`
precision mediump float;

uniform float uTime;
uniform float uIntensity;
uniform float uOpacity;
uniform float uPhase3;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float a = atan(p.y, p.x);
  // 12-petal Venetian stained-glass mosaic tracery
  float rotA = a + uTime * 0.05;
  float sector = floor((rotA + 3.14159265) / (6.2831853 / 12.0));
  float petalWave = 0.5 + 0.5 * cos(rotA * 12.0);
  float bandIdx = step(0.48, r) + step(0.76, r);

  // Crisp Venetian bronze-gold leadwork mullions
  float ring1 = smoothstep(0.042, 0.012, abs(r - 0.88));
  float ring2 = smoothstep(0.036, 0.010, abs(r - 0.54));
  float ring3 = smoothstep(0.030, 0.008, abs(r - 0.26));
  float spoke = smoothstep(0.052, 0.014, abs(sin(rotA * 6.0)) * max(0.15, r));
  float lead = clamp(ring1 + ring2 + ring3 + spoke * 0.85, 0.0, 1.0);

  // Rich jewel-toned linear stained-glass mosaic: sapphire, emerald-teal, Venetian amber-gold!
  vec3 sapphire = vec3(0.04, 0.24, 0.78);
  vec3 emerald  = vec3(0.04, 0.56, 0.44);
  vec3 amber    = vec3(0.95, 0.54, 0.08);
  vec3 sunCore  = vec3(1.00, 0.86, 0.42);

  float odd = mod(sector, 2.0);
  vec3 outerGlass = mix(sapphire, emerald, odd);
  vec3 midGlass   = mix(amber, sapphire, odd);
  vec3 col = mix(midGlass, outerGlass, smoothstep(0.46, 0.58, r));
  col = mix(sunCore, col, smoothstep(0.12, 0.34, r));
  col *= (0.82 + 0.32 * petalWave + bandIdx * 0.06);

  // Warm burnished gold-bronze leadwork lines
  col = mix(col, vec3(0.42, 0.28, 0.09), lead * 0.82);

  // Animated golden sunlit caustic shimmer sweeping smoothly across the Venetian stained glass
  float sweepCoord = (p.x * 1.35 - p.y * 0.95) * 2.8 - uTime * 1.05;
  float dCaustic = sin(sweepCoord);
  float causticWave = exp(-((dCaustic - 0.72) * (dCaustic - 0.72)) * 18.0);
  float prismGlint = (0.5 + 0.5 * sin(p.x * 9.0 + p.y * 7.0 + uTime * 1.9)) * causticWave;
  col += vec3(1.12, 0.90, 0.46) * (causticWave * 0.32 + prismGlint * 0.24) * (1.0 - lead * 0.55);

  float discMask = smoothstep(0.96, 0.86, r);
  float alpha = discMask * uOpacity;
  gl_FragColor = vec4(col * (1.05 + uIntensity * 0.55), clamp(alpha, 0.0, 0.96));
}
`,Es=`
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Bs=`
precision mediump float;

uniform vec3 uColorInner;
uniform vec3 uColorOuter;
uniform float uOpacity;
uniform float uIntensity;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float core = exp(-r * r * 7.5);
  float aura = exp(-r * r * 2.6) * smoothstep(1.0, 0.25, r);

  vec3 col = mix(uColorOuter, uColorInner, core);
  float alpha = (core * 0.95 + aura * 0.55) * uOpacity * (1.0 + uIntensity * 0.5);
  gl_FragColor = vec4(col * (1.25 + uIntensity * 0.45), clamp(alpha, 0.0, 0.92));
}
`,Io=`
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Lo=`
precision mediump float;

uniform float uTime;
uniform float uIntensity;
uniform float uOpacity;
uniform float uPhase3;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float a = atan(p.y, p.x);

  // Pitch-black velvet eclipsed moon core (100% opaque -> ZERO stars/glow inside!)
  float coreRadius = 0.30;
  float occultDisk = smoothstep(coreRadius + 0.012, coreRadius - 0.010, r);

  // Blinding razor-crisp HDR white-gold corona limb hugging the occulted moon
  float limbDist = max(0.0, r - coreRadius);
  float innerRing = exp(-limbDist * 28.0) * (1.85 + uIntensity * 0.95);

  // Swirling anisotropic solar plasma corona streamers
  float s1 = 0.5 + 0.5 * sin(a * 9.0 + uTime * 0.65 + sin(r * 10.0 - uTime * 1.1));
  float s2 = 0.5 + 0.5 * cos(a * 15.0 - uTime * 0.48 + r * 6.0);
  float s3 = 0.5 + 0.5 * sin(a * 4.0 + uTime * 0.25);
  float flare = 0.48 + 0.52 * (s1 * 0.5 + s2 * 0.3 + s3 * 0.2);

  float outerCorona = exp(-limbDist * (7.2 - min(1.2, uIntensity * 0.55))) * flare * (1.10 + min(0.9, uIntensity * 0.52));

  // Baily's Bead / Diamond Ring blazing flare at upper-right limb (~48 deg)
  vec2 beadPos = vec2(cos(0.84), sin(0.84)) * (coreRadius + 0.010);
  float dBead = length(p - beadPos);
  float diamond = exp(-dBead * 15.0) * (2.10 + uIntensity * 1.15);
  vec2 bp = p - beadPos;
  float spikeH = exp(-abs(bp.y) * 52.0) * exp(-abs(bp.x) * 4.6);
  float spikeV = exp(-abs(bp.x) * 52.0) * exp(-abs(bp.y) * 4.6);
  float spikes = (spikeH + spikeV) * (1.05 + uIntensity * 0.85);

  // Secondary opposite-cusp Diamond-Ring flare igniting during Boss 5 Phase 3 Totality!
  if (uPhase3 > 0.01) {
    vec2 bead2Pos = vec2(cos(3.98), sin(3.98)) * (coreRadius + 0.010);
    float dBead2 = length(p - bead2Pos);
    float diamond2 = exp(-dBead2 * 16.0) * (1.85 + uIntensity * 0.90) * uPhase3;
    vec2 bp2 = p - bead2Pos;
    float s2H = exp(-abs(bp2.y) * 54.0) * exp(-abs(bp2.x) * 4.8);
    float s2V = exp(-abs(bp2.x) * 54.0) * exp(-abs(bp2.y) * 4.8);
    float spikes2 = (s2H + s2V) * (0.95 + uIntensity * 0.70) * uPhase3;
    diamond += diamond2;
    spikes += spikes2;
  }

  vec3 whiteGold = vec3(1.20, 1.10, 0.90);
  vec3 warmGold  = vec3(1.02, 0.82, 0.48);
  vec3 amethyst  = vec3(0.46, 0.28, 0.96);

  vec3 coronaCol = whiteGold * (innerRing + diamond + spikes * 0.95);
  coronaCol += mix(warmGold, amethyst, smoothstep(0.05, 0.32, limbDist)) * outerCorona;

  float edgeFade = smoothstep(0.96, 0.62, r);
  float coronaAlpha = clamp((innerRing * 0.95 + outerCorona * 0.82 + diamond + spikes * 0.75) * edgeFade, 0.0, 1.0);

  // Composite 100% opaque pitch-black velvet core over corona
  vec3 coreCol = vec3(0.001, 0.001, 0.004);
  vec3 finalCol = mix(coronaCol, coreCol, occultDisk);
  float finalAlpha = max(occultDisk, coronaAlpha) * uOpacity;

  gl_FragColor = vec4(finalCol, clamp(finalAlpha, 0.0, 1.0));
}
`,Do=`
precision mediump float;

attribute vec3 aOrigin;
attribute vec2 aParams; // x = speed, y = phase

uniform float uTime;
uniform float uIntensity;

varying vec2 vUv;
varying float vAlpha;

void main() {
  vUv = uv;
  float speed = aParams.x * (1.0 + uIntensity * 0.42);
  float cycle = fract(aParams.y + uTime * speed * 0.14);

  vec3 pos = aOrigin;
  pos.y += (0.5 - cycle) * 12.0;
  pos.x += (0.5 - cycle) * 2.4;

  vAlpha = sin(cycle * 3.14159265);

  vec3 worldPos = pos + position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
}
`,Oo=`
precision mediump float;

uniform vec3 uColor;
uniform float uOpacity;
uniform float uLightning;

varying vec2 vUv;
varying float vAlpha;

void main() {
  float xFade = max(0.0001, 1.0 - abs(vUv.x * 2.0 - 1.0));
  float yFade = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
  float a = pow(xFade, 1.6) * yFade * vAlpha * uOpacity;
  vec3 col = uColor * (1.15 + uLightning * 0.95);
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.82));
}
`,Go=`
precision mediump float;

uniform float uTime;
uniform float uWind;
uniform float uPhase;

varying vec2 vUv;
varying float vRipple;

void main() {
  vUv = uv;
  vec3 p = position;
  // Pin top edge (uv.y = 1.0) rigidly to the copper pagoda rod; flutter freely toward lower hem (uv.y = 0.0)
  float hang = 1.0 - clamp(uv.y, 0.0, 1.0);
  float flutter = hang * hang;
  float wave = sin(hang * 6.2 - uTime * (3.6 + uWind * 1.4) + uPhase) * (0.14 + uWind * 0.10)
             + cos(hang * 11.0 - uTime * 5.2 + uPhase * 1.7) * 0.04;
  p.z += wave * flutter;
  p.x += (0.09 + uWind * 0.08 + wave * 0.35) * flutter;
  vRipple = wave;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,Ho=`
precision mediump float;

uniform float uIntensity;

varying vec2 vUv;
varying float vRipple;

void main() {
  // Swallowtail V-notch cutout at the bottom of the temple banner
  float notch = 0.14 * (1.0 - abs(vUv.x * 2.0 - 1.0));
  if (vUv.y < notch) discard;

  // Imperial crimson silk + woven gilded gold border trim & center diamond emblem
  vec3 crimsonDeep = vec3(0.36, 0.035, 0.06);
  vec3 crimsonLit  = vec3(0.68, 0.09, 0.12);
  vec3 wovenGold   = vec3(0.95, 0.72, 0.24);

  float sheen = clamp(0.5 + vRipple * 2.4, 0.0, 1.0);
  vec3 col = mix(crimsonDeep, crimsonLit, sheen);

  float edgeX = min(vUv.x, 1.0 - vUv.x);
  float border = smoothstep(0.11, 0.06, edgeX) + smoothstep(0.06, 0.02, abs(vUv.y - 0.90));
  vec2 ep = vec2((vUv.x - 0.5) * 1.6, (vUv.y - 0.56) * 2.6);
  float diamond = smoothstep(0.24, 0.18, abs(ep.x) + abs(ep.y)) * (1.0 - smoothstep(0.12, 0.08, abs(ep.x) + abs(ep.y)));
  float goldMask = clamp(border + diamond * 0.9, 0.0, 1.0);

  col = mix(col, wovenGold * (1.0 + uIntensity * 0.45), goldMask * 0.92);
  gl_FragColor = vec4(col * (1.0 + uIntensity * 0.28), 0.95);
}
`,No=`
precision mediump float;

varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying float vLocalY;

void main() {
  vLocalY = position.y;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Fo=`
precision mediump float;

uniform float uTime;
uniform float uBeatPulse;
uniform float uIntensity;
uniform vec3 uBaseColor;
uniform vec3 uEmissiveColor;
uniform float uPhase;

varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying float vLocalY;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(vViewDir);
  vec3 L1 = normalize(vec3(0.45, 0.82, 0.36));
  vec3 L2 = normalize(vec3(-0.62, 0.54, -0.58));

  float diff = max(0.0, dot(N, L1)) * 0.68 + max(0.0, dot(N, L2)) * 0.34;
  vec3 H1 = normalize(L1 + V);
  float spec = pow(max(0.0001, dot(N, H1)), 28.0) * 0.85;
  float fresnel = pow(max(0.0001, 1.0 - abs(dot(N, V))), 2.6);

  // Iridescent cyan-silver-violet specular pulse climbing smoothly UP the faceted crystal spire on beatPulse!
  float normY = clamp((vLocalY + 2.2) / 5.4, 0.0, 1.0);
  float wavePos = fract(uTime * 0.44 + uPhase);
  float dPulse = (normY - wavePos) * 5.2;
  float pulseBand = exp(-(dPulse * dPulse)) * (0.45 + uBeatPulse * 1.15 + uIntensity * 0.55);

  vec3 prismSilver = mix(vec3(0.32, 0.98, 1.00), vec3(0.92, 0.96, 1.00), 0.5 + 0.5 * sin(normY * 9.0 + uTime * 2.2));
  vec3 col = uBaseColor * (0.34 + diff * 0.82) + uEmissiveColor * (0.42 + uIntensity * 0.36);
  col += prismSilver * (fresnel * 0.65 + spec + pulseBand * 0.95);

  gl_FragColor = vec4(col, 0.84);
}
`,zo=`
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Vo=`
precision mediump float;

uniform float uTime;
uniform float uIntensity;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float a = atan(p.y, p.x);
  float rays = 0.5 + 0.5 * cos(a * 8.0 + uTime * 0.25);
  float ring = smoothstep(0.08, 0.02, abs(r - 0.72));
  float core = smoothstep(0.36, 0.18, r);

  vec3 deepAmber = vec3(0.42, 0.14, 0.10);
  vec3 warmGold  = vec3(0.98, 0.68, 0.24);
  vec3 sunWhite  = vec3(1.12, 0.92, 0.56);

  vec3 col = mix(deepAmber, warmGold, clamp(rays * 0.65 + ring, 0.0, 1.0));
  col = mix(col, sunWhite, core);
  float alpha = smoothstep(0.98, 0.86, r);
  gl_FragColor = vec4(col * (1.05 + uIntensity * 0.55), alpha);
}
`,Wo=`
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Uo=`
precision mediump float;

uniform float uTime;
uniform float uMode; // 0=Act1, 1=Act2, 2=Act3, 3=Act4, 4=Act5
uniform float uOpacity;
uniform float uAudioPulse;
uniform vec3 uColorA;
uniform vec3 uColorB;

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  // Smooth feathered edges -> ZERO quad borders anywhere!
  float xFade = pow(max(0.0001, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265)), 1.7);
  float yFade = pow(max(0.0001, sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265)), 1.6);
  float edgeMask = xFade * yFade;

  float pattern = 0.0;
  float tintMix = vUv.y;

  if (uMode < 0.5) {
    // Act 1: Sunlit Mediterranean gilded cirrus wisps drifting gracefully
    vec2 p = vec2(vUv.x * 5.2 + uTime * 0.055, vUv.y * 3.4);
    float n1 = vnoise(p);
    float n2 = vnoise(p * 2.1 - vec2(uTime * 0.03, 0.4));
    pattern = smoothstep(0.46, 0.84, n1 * 0.65 + n2 * 0.35);
    tintMix = smoothstep(0.2, 0.85, n2);
  } else if (uMode < 1.5) {
    // Act 2: Slanted misty rain-sheen veil catching lantern & storm glow
    vec2 p = vec2(vUv.x * 16.0 + vUv.y * 5.5, vUv.y * 3.2 + uTime * 1.45);
    float sheet = vnoise(p) * 0.7 + vnoise(p * 2.3 + vec2(1.4, uTime * 0.9)) * 0.3;
    pattern = smoothstep(0.42, 0.84, sheet);
    tintMix = smoothstep(0.15, 0.85, vUv.y);
  } else if (uMode < 2.5) {
    // Act 3: Drifting arctic aurora ice-glint crystalline micro-sparks
    vec2 grid = vec2(vUv.x * 26.0 + uTime * 0.25, vUv.y * 12.0 - uTime * 0.18);
    vec2 cell = floor(grid);
    vec2 f = fract(grid) - 0.5;
    float h = hash21(cell);
    float twinkle = 0.45 + 0.55 * sin(uTime * (2.6 + h * 4.2) + h * 31.0);
    float d = abs(f.x) + abs(f.y); // crisp diamond ice facet!
    float glint = smoothstep(0.24, 0.03, d) * step(0.68, h) * twinkle;
    float mist = smoothstep(0.48, 0.86, vnoise(vec2(vUv.x * 5.0 - uTime * 0.08, vUv.y * 3.0))) * 0.32;
    pattern = clamp(glint + mist, 0.0, 1.0);
    tintMix = fract(h * 7.3);
  } else if (uMode < 3.5) {
    // Act 4: Layered drifting rose-apricot Monument Valley sunset cloud ribbons
    float wave1 = sin(vUv.x * 7.5 + uTime * 0.42) * 0.13;
    float wave2 = cos(vUv.x * 11.0 - uTime * 0.28 + 1.6) * 0.10;
    float dB1 = (vUv.y - 0.56 + wave1) * 4.0;
    float dB2 = (vUv.y - 0.34 + wave2) * 4.8;
    float band1 = exp(-(dB1 * dB1));
    float band2 = exp(-(dB2 * dB2)) * 0.72;
    float grain1 = vnoise(vec2(vUv.x * 8.5 - uTime * 0.26, vUv.y * 4.8));
    float grain2 = vnoise(vec2(vUv.x * 12.0 + uTime * 0.19, vUv.y * 6.0 + 2.3));
    pattern = clamp(band1 * smoothstep(0.26, 0.78, grain1) + band2 * smoothstep(0.30, 0.80, grain2), 0.0, 1.0);
    tintMix = smoothstep(0.20, 0.82, grain1 * 0.65 + vUv.y * 0.35);
  } else {
    // Act 5: Deep swirling astral nebula dust wisps
    vec2 p = vec2(vUv.x * 6.0 - uTime * 0.09, vUv.y * 4.2);
    float n1 = vnoise(p);
    float n2 = vnoise(p * 2.2 + vec2(n1 * 1.6, uTime * 0.06));
    pattern = smoothstep(0.44, 0.86, n2);
    tintMix = smoothstep(0.25, 0.85, n1);
  }

  vec3 col = mix(uColorA, uColorB, tintMix) * (1.05 + uAudioPulse * 0.55);
  float alpha = edgeMask * pattern * uOpacity * (1.0 + uAudioPulse * 0.48);
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
}
`;function $o(){return new H({vertexShader:Po,fragmentShader:_o,side:ni,depthWrite:!1,depthTest:!0,fog:!1,uniforms:{uTime:{value:0},uActW0:{value:new te(1,0,0,0)},uActW4:{value:0},uCombo:{value:0},uOverdrive:{value:0},uDanger:{value:0},uParallax:{value:new ae(0,0)},uLightning:{value:0},uAudioBass:{value:0},uAudioMid:{value:0},uAudioTreble:{value:0},uBeatPulse:{value:0},uVistaPulse:{value:0}}})}const qo=[{skyTop:"#1b68b8",skyHorizon:"#fcd692",keyLight:"#fff2d4",rimLight:"#3cc4e0",fogColor:"#3a90b8"},{skyTop:"#0e1b4d",skyHorizon:"#d47448",keyLight:"#ffbe7a",rimLight:"#5a96ff",fogColor:"#182756"},{skyTop:"#0b2854",skyHorizon:"#24e0b8",keyLight:"#ccf4ff",rimLight:"#32f5be",fogColor:"#10466c"},{skyTop:"#441a56",skyHorizon:"#f46a4a",keyLight:"#ffca88",rimLight:"#ff6e7e",fogColor:"#8a344c"},{skyTop:"#050614",skyHorizon:"#463280",keyLight:"#fff6dc",rimLight:"#9678ff",fogColor:"#09091c"}];function jo(g){let e=g>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class Zo{scene;root=new U;parallaxRig=new U;skyMesh;skyMat;actGroups=[];actWeights=[1,0,0,0,0];targetAct=1;hasUpdatedOnce=!1;sunbeamMats=[];sunbeamMeshes=[];roseMats=[];auroraMats=[];act2BannerMats=[];act2WetPoolMats=[];act3CrystalPulseMats=[];act3PrismBeamMats=[];act4BossBeamMats=[];act4SunMedallionMats=[];eclipseNebulaMats=[];lanternHaloMats=[];atmosphereVeilEntries=[];auroraBaseAmps=[];rainMat=null;eclipseCoronaMat=null;eclipseCoronaMesh=null;act1LagoonPoolMat=null;act2LanternGlassMat=null;act3AquaCrystalMat=null;act3MintCrystalMat=null;act3FrostVeinMat=null;act4GoldMat=null;act5WhiteGoldMat=null;act5AmethystMat=null;act1LagoonBaseColor=new I("#0e4c64");act1LagoonGoldTint=new I("#2ca8a0");act2Lanterns=[];act3FloatingSpires=[];act3CrystalClusters=[];act4Monoliths=[];act5Spires=[];smoothCombo=0;smoothOverdrive=0;smoothDanger=0;smoothParallaxX=0;smoothParallaxY=0;smoothBass=0;smoothMid=0;smoothTreble=0;smoothBeat=0;smoothBossIntensity=0;smoothAct5Phase3=0;smoothVista=0;internalVistaElapsed=2.5;lightningTimer=2.2;lightningValue=0;ownedGeometries=[];ownedMaterials=[];constructor(e){this.scene=e,this.root.name="WorldEnvironmentSystemRoot",this.parallaxRig.name="WorldParallaxRig",this.skyMat=this.trackMat($o());const t=this.trackGeom(new At(40,4));this.skyMesh=new T(t,this.skyMat),this.skyMesh.name="WorldSkyDome",this.skyMesh.renderOrder=-100,this.skyMesh.frustumCulled=!1,this.root.add(this.skyMesh),this.root.add(this.parallaxRig);const s=this.buildAct1SolarConservatory(),i=this.buildAct2MonsoonObservatory(),a=this.buildAct3BorealisSanctuary(),o=this.buildAct4VermilionMirage(),n=this.buildAct5SolarEclipse();this.actGroups.push(s,i,a,o,n);for(let r=0;r<this.actGroups.length;r++)this.actGroups[r].visible=r===0,this.parallaxRig.add(this.actGroups[r]);this.scene.add(this.root)}trackGeom(e){return this.ownedGeometries.push(e),e}trackMat(e){return this.ownedMaterials.push(e),e}setAct(e){const t=Math.max(1,Math.min(5,Math.round(e||1))),s=t!==this.targetAct;this.targetAct=t;for(let i=0;i<5;i++){const a=i===t-1;this.actGroups[i].visible=a,this.hasUpdatedOnce?s&&a&&(this.actGroups[i].position.y=-.9):(this.actWeights[i]=a?1:0,this.actGroups[i].position.y=0)}(s||!this.hasUpdatedOnce)&&(this.internalVistaElapsed=0),this.hasUpdatedOnce||this.syncSkyWeights()}getActSkyPalette(e){const t=Math.max(1,Math.min(5,Math.round(e||1)))-1,s=qo[t];return{skyTop:new I(s.skyTop),skyHorizon:new I(s.skyHorizon),keyLight:new I(s.keyLight),rimLight:new I(s.rimLight),fogColor:new I(s.fogColor)}}update(e,t,s){this.hasUpdatedOnce=!0;const i=Math.min(Math.max(t,.001),.1),a=Math.min(1,i*6.5),o=Math.max(0,Math.min(1.5,s.combo||0)),n=Math.max(0,Math.min(1.2,s.overdrive||0)),r=Math.max(0,Math.min(1,s.danger||0)),l=Math.max(-1,Math.min(1,s.parallaxX||0)),c=Math.max(-1,Math.min(1,s.parallaxY||0));this.smoothCombo+=(o-this.smoothCombo)*a,this.smoothOverdrive+=(n-this.smoothOverdrive)*a,this.smoothDanger+=(r-this.smoothDanger)*a,this.smoothParallaxX+=(l-this.smoothParallaxX)*Math.min(1,i*5),this.smoothParallaxY+=(c-this.smoothParallaxY)*Math.min(1,i*5);const h=Math.max(0,Math.min(1,s.bass??0)),u=Math.max(0,Math.min(1,s.mid??0)),d=Math.max(0,Math.min(1,s.treble??0)),f=Math.max(0,Math.min(1,s.beatPulse??0)),v=Math.min(1,i*20),m=Math.min(1,i*7.5);this.smoothBass+=(h-this.smoothBass)*(h>this.smoothBass?v:m),this.smoothMid+=(u-this.smoothMid)*(u>this.smoothMid?v:m),this.smoothTreble+=(d-this.smoothTreble)*(d>this.smoothTreble?v:m),this.smoothBeat+=(f-this.smoothBeat)*(f>this.smoothBeat?Math.min(1,i*26):m);const p=Math.min(1.5,this.smoothCombo*.55+this.smoothOverdrive*.95),y=Math.min(1.2,this.smoothBass*.45+this.smoothMid*.25+this.smoothBeat*.65),b=Math.max(0,Math.min(2,s.bossPhase??0)),x=!!s.bossActive,S=x?.38+b*.31:0,M=this.targetAct===5&&x&&b>=2?1:0;this.smoothBossIntensity+=(S-this.smoothBossIntensity)*Math.min(1,i*3.8),this.smoothAct5Phase3+=(M-this.smoothAct5Phase3)*Math.min(1,i*2.6);let w=0;if(this.internalVistaElapsed<2){this.internalVistaElapsed+=i;const R=Math.min(1,this.internalVistaElapsed/2);w=Math.sin(R*Math.PI)}const C=Math.max(w,Math.max(0,Math.min(1,s.vistaPulse??0)));this.smoothVista+=(C-this.smoothVista)*Math.min(1,i*8);const P=Math.min(1,i*6.2);let L=0;for(let R=0;R<5;R++){const k=R===this.targetAct-1?1:0;let _=this.actWeights[R]+(k-this.actWeights[R])*P;Math.abs(_-k)<.004&&(_=k),this.actWeights[R]=_,L+=_}if(L>1e-4)for(let R=0;R<5;R++)this.actWeights[R]/=L;this.syncSkyWeights();for(let R=0;R<5;R++){const k=R===this.targetAct-1,_=this.actWeights[R],A=this.actGroups[R];if(A.visible=k,k){const E=_*_*(3-2*_);A.position.y=(1-E)*-1.1}}const O=s.isTitle?Math.sin(e*.28)*.22:0,D=s.isTitle?Math.cos(e*.21)*.14:0;this.parallaxRig.position.x=-this.smoothParallaxX*.42+O,this.parallaxRig.position.z=-this.smoothParallaxY*.28+D,this.parallaxRig.rotation.y=this.smoothParallaxX*.032,this.actWeights[1]>.01?(this.lightningTimer-=i*(1+p*.8),this.lightningTimer<=0&&(this.lightningValue=.78+Math.sin(e*13.7)*.22,this.lightningTimer=3+(Math.sin(e*7.3)*.5+.5)*3.6),this.lightningValue=Math.max(0,this.lightningValue-i*2.8)):this.lightningValue=0,this.skyMat.uniforms.uTime.value=e,this.skyMat.uniforms.uCombo.value=this.smoothCombo,this.skyMat.uniforms.uOverdrive.value=this.smoothOverdrive,this.skyMat.uniforms.uDanger.value=this.smoothDanger,this.skyMat.uniforms.uParallax.value.set(this.smoothParallaxX,this.smoothParallaxY),this.skyMat.uniforms.uLightning.value=this.lightningValue,this.skyMat.uniforms.uAudioBass.value=this.smoothBass,this.skyMat.uniforms.uAudioMid.value=this.smoothMid,this.skyMat.uniforms.uAudioTreble.value=this.smoothTreble,this.skyMat.uniforms.uBeatPulse.value=this.smoothBeat,this.skyMat.uniforms.uVistaPulse.value=this.smoothVista;for(let R=0;R<this.atmosphereVeilEntries.length;R++){const k=this.atmosphereVeilEntries[R];this.actWeights[k.actIdx]>.015&&(k.mat.uniforms.uTime.value=e,k.mat.uniforms.uAudioPulse.value=y+this.smoothTreble*.25+p*.35)}if(this.actWeights[0]>.015){for(let R=0;R<this.roseMats.length;R++)this.roseMats[R].uniforms.uTime.value=e,this.roseMats[R].uniforms.uIntensity.value=p+this.smoothBass*.32+this.smoothBeat*.42+this.smoothVista*.52;if(this.act1LagoonPoolMat){const R=.5+.5*Math.sin(e*1.35)*Math.cos(e*.62);this.act1LagoonPoolMat.emissive.copy(this.act1LagoonBaseColor).lerp(this.act1LagoonGoldTint,Math.min(1,R*.42+p*.25+this.smoothBeat*.35+this.smoothVista*.3)),this.act1LagoonPoolMat.emissiveIntensity=.48+R*.24+p*.36+this.smoothBass*.24+this.smoothBeat*.32+this.smoothVista*.34}}if(this.actWeights[0]>.015||this.actWeights[3]>.015){const R=p+this.smoothBass*.35+this.smoothBeat*.45+this.smoothVista*.65;for(let k=0;k<this.sunbeamMats.length;k++)this.sunbeamMats[k].uniforms.uTime.value=e,this.sunbeamMats[k].uniforms.uIntensity.value=R;for(let k=0;k<this.sunbeamMeshes.length;k++){const _=this.sunbeamMeshes[k];_.mesh.rotation.z=_.baseRotZ+Math.sin(e*.35+_.phase)*(.045+R*.045)}}if(this.actWeights[1]>.015){this.rainMat&&(this.rainMat.uniforms.uTime.value=e,this.rainMat.uniforms.uIntensity.value=p+this.smoothTreble*.45+this.smoothBossIntensity*.35,this.rainMat.uniforms.uLightning.value=this.lightningValue+this.smoothTreble*.28),this.act2LanternGlassMat&&(this.act2LanternGlassMat.emissiveIntensity=2.65+p*.85+this.smoothBass*.75+this.smoothBeat*1.1+this.smoothVista*1.15);for(let k=0;k<this.act2Lanterns.length;k++){const _=this.act2Lanterns[k],A=e*_.speed+_.phase;_.obj.position.y=_.baseY+Math.sin(A)*_.amp+p*.42+this.smoothBeat*.2+this.smoothVista*.32,_.obj.position.x=_.baseX+Math.cos(A*.7)*(_.swayAmp??.14),_.obj.rotation.z=Math.sin(A*.85)*.06}for(let k=0;k<this.lanternHaloMats.length;k++)this.lanternHaloMats[k].uniforms.uIntensity.value=p+this.smoothBass*.42+this.smoothBeat*.58+this.smoothVista*.65+Math.sin(e*2.4+k)*.08;for(let k=0;k<this.act2WetPoolMats.length;k++){const _=.16*Math.sin(e*3.1+k*1.45)*Math.cos(e*1.7-k*.8);this.act2WetPoolMats[k].uniforms.uIntensity.value=Math.max(0,p*.55+this.smoothBass*.38+this.smoothBeat*.52+_)}const R=.45+p*.55+this.smoothBeat*.55+this.smoothBossIntensity*.4;for(let k=0;k<this.act2BannerMats.length;k++){const _=this.act2BannerMats[k];_.uniforms.uTime.value=e,_.uniforms.uWind.value=R,_.uniforms.uIntensity.value=p*.55+this.smoothBeat*.42+this.smoothVista*.35}}if(this.actWeights[2]>.015){const R=p+this.smoothMid*.48+this.smoothBeat*.55+this.smoothVista*.72+this.smoothBossIntensity*.42;for(let _=0;_<this.auroraMats.length;_++){const A=this.auroraMats[_];A.uniforms.uTime.value=e;const E=.12*Math.sin(e*(.95+_*.22)+_*1.4);A.uniforms.uIntensity.value=Math.max(0,R+E);const F=this.auroraBaseAmps[_]??.68;A.uniforms.uWaveAmp.value=F*(1+this.smoothBass*.36+this.smoothBeat*.34+this.smoothVista*.28)}this.act3AquaCrystalMat&&(this.act3AquaCrystalMat.emissiveIntensity=.62+this.smoothMid*.45+this.smoothBeat*.5+p*.35+this.smoothBossIntensity*.48),this.act3MintCrystalMat&&(this.act3MintCrystalMat.emissiveIntensity=.58+this.smoothTreble*.48+this.smoothBeat*.45+p*.35+this.smoothBossIntensity*.45),this.act3FrostVeinMat&&(this.act3FrostVeinMat.emissiveIntensity=.95+this.smoothMid*.65+this.smoothBeat*.72+p*.55+this.smoothBossIntensity*.65);for(let _=0;_<this.act3CrystalPulseMats.length;_++){const A=this.act3CrystalPulseMats[_];A.uniforms.uTime.value=e,A.uniforms.uBeatPulse.value=this.smoothBeat,A.uniforms.uIntensity.value=p*.65+this.smoothMid*.45+this.smoothBossIntensity*.55+this.smoothVista*.45}for(let _=0;_<this.act3CrystalClusters.length;_++){const A=this.act3CrystalClusters[_],E=_%2===0?1:-1;A.obj.rotation.y=(A.baseRotY??0)+Math.sin(e*A.speed+A.phase)*(.14+this.smoothBossIntensity*.12)*E}for(let _=0;_<this.act3FloatingSpires.length;_++){const A=this.act3FloatingSpires[_];A.obj.position.y=A.baseY+Math.sin(e*A.speed+A.phase)*A.amp+p*.3+this.smoothBass*.22+this.smoothBossIntensity*.26}const k=Math.min(.42,.06+p*.16+this.smoothBossIntensity*.22+this.smoothVista*.14+this.smoothBeat*.1);for(let _=0;_<this.act3PrismBeamMats.length;_++){const A=this.act3PrismBeamMats[_];A.uniforms.uTime.value=e,A.uniforms.uOpacity.value=k,A.uniforms.uIntensity.value=p+this.smoothBossIntensity*.65+this.smoothBeat*.45}}if(this.actWeights[3]>.015){this.act4GoldMat&&(this.act4GoldMat.emissiveIntensity=.42+this.smoothBeat*.55+this.smoothMid*.28+p*.35+this.smoothBossIntensity*.55+this.smoothVista*.45);const R=1+this.smoothBossIntensity*1.15+p*.55;for(let A=0;A<this.act4Monoliths.length;A++){const E=this.act4Monoliths[A],F=(this.smoothBass*.22+this.smoothBeat*.34)*(A%2===0?1:.72);E.obj.position.y=E.baseY+Math.sin(e*E.speed+E.phase)*E.amp+p*.48+F+this.smoothVista*.28;const z=A%2===0?1:-1;E.pyramid&&(E.pyramid.rotation.y=Math.PI*.25+e*.65*R*z+E.phase,E.pyramid.position.y=1.34+Math.sin(e*1.6+E.phase)*(.08+this.smoothBossIntensity*.08)),E.ring&&(E.ring.rotation.z=-e*.55*R*z,E.ring.rotation.x=Math.PI*.5+Math.sin(e*.9+E.phase)*(.24+this.smoothBossIntensity*.2))}const k=Math.min(.28,.05+this.smoothBossIntensity*.14+this.smoothVista*.12+p*.08);for(let A=0;A<this.act4BossBeamMats.length;A++){const E=this.act4BossBeamMats[A];E.uniforms.uTime.value=e,E.uniforms.uOpacity.value=k,E.uniforms.uIntensity.value=p+this.smoothBossIntensity*.75+this.smoothBeat*.45}const _=p*.65+this.smoothBeat*.55+this.smoothBossIntensity*.6+this.smoothVista*.55;for(let A=0;A<this.act4SunMedallionMats.length;A++)this.act4SunMedallionMats[A].uniforms.uTime.value=e,this.act4SunMedallionMats[A].uniforms.uIntensity.value=_}if(this.actWeights[4]>.015){const R=this.smoothAct5Phase3;if(this.eclipseCoronaMat&&this.eclipseCoronaMesh){this.eclipseCoronaMat.uniforms.uTime.value=e,this.eclipseCoronaMat.uniforms.uIntensity.value=p+this.smoothBass*.48+this.smoothBeat*.75+this.smoothVista*.85+R*.95,this.eclipseCoronaMat.uniforms.uPhase3.value=R;const k=1+p*.12+this.smoothBass*.055+this.smoothBeat*.085+this.smoothVista*.08+R*.15+Math.sin(e*1.4)*.018;this.eclipseCoronaMesh.scale.setScalar(k)}this.act5WhiteGoldMat&&(this.act5WhiteGoldMat.emissiveIntensity=.95+this.smoothBeat*.85+p*.45+R*1.65+this.smoothVista*.65),this.act5AmethystMat&&(this.act5AmethystMat.emissiveIntensity=1.15+this.smoothTreble*.75+this.smoothMid*.45+p*.45+R*1.15);for(let k=0;k<this.eclipseNebulaMats.length;k++)this.eclipseNebulaMats[k].uniforms.uTime.value=e,this.eclipseNebulaMats[k].uniforms.uIntensity.value=p+this.smoothMid*.45+this.smoothBeat*.55+this.smoothVista*.65+R*.8;for(let k=0;k<this.act5Spires.length;k++){const _=this.act5Spires[k],A=1+p*.45+this.smoothBass*.18+R*1.45,E=_.angle+e*_.orbitSpeed*A,z=Math.max(4.45,_.radius*(1-R*.14))+p*.24+this.smoothBeat*.18,K=Math.cos(E)*z,Y=Math.sin(E)*z-.45,V=-(Math.max(0,-Math.sin(E))*Math.exp(-(K*K)*.22))*3.8;_.obj.position.set(K,_.baseY+V+Math.sin(e*.75+_.bobPhase)*.3+p*.24+this.smoothBass*.16+R*.45,Y),_.obj.rotation.y=-E+Math.PI*.5;const ee=-R*.56;_.obj.rotation.x=_.tiltX+ee+Math.sin(e*.5+_.bobPhase)*.06,_.obj.rotation.z=_.tiltZ+Math.cos(e*.45+_.bobPhase)*.06}}}dispose(){this.scene.remove(this.root);for(const e of this.ownedGeometries)e.dispose();for(const e of this.ownedMaterials)e.dispose();this.ownedGeometries.length=0,this.ownedMaterials.length=0}syncSkyWeights(){this.skyMat.uniforms.uActW0.value.set(this.actWeights[0],this.actWeights[1],this.actWeights[2],this.actWeights[3]),this.skyMat.uniforms.uActW4.value=this.actWeights[4]}createBeveledBlockGeometry(e,t,s,i=.025){const a=Math.max(.01,e*.5-i),o=Math.max(.01,t*.5-i),n=new Pt;n.moveTo(-a,-o),n.lineTo(a,-o),n.lineTo(a,o),n.lineTo(-a,o),n.closePath();const r=new _t(n,{depth:Math.max(.01,s-i*2),bevelEnabled:i>.001,bevelSegments:1,steps:1,bevelSize:i,bevelThickness:i});return r.center(),this.trackGeom(r)}createArchGeometry(e,t,s,i,a,o=!1){const n=e*.5,r=s*.5,l=new Pt;l.moveTo(-n,0),l.lineTo(n,0),l.lineTo(n,t),l.lineTo(-n,t),l.closePath();const c=new Qi,h=Math.max(.15,i-r*(o?1.15:.95));c.moveTo(-r,0),c.lineTo(-r,h),o?(c.quadraticCurveTo(-r*.85,i*.88,0,i),c.quadraticCurveTo(r*.85,i*.88,r,h)):c.absarc(0,h,r,Math.PI,0,!0),c.lineTo(r,0),c.closePath(),l.holes.push(c);const u=new _t(l,{depth:a,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.045,bevelThickness:.05});return u.center(),this.trackGeom(u)}createCurvedBalconyArc(e,t,s,i){const a=-i*.5,o=i*.5,n=new Pt;n.absarc(0,0,t,Math.PI*.5+a,Math.PI*.5+o,!1),n.absarc(0,0,e,Math.PI*.5+o,Math.PI*.5+a,!0),n.closePath();const r=new _t(n,{depth:s,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.04,bevelThickness:.04,curveSegments:32});return r.rotateX(-Math.PI*.5),r.translate(0,-s*.5,0),this.trackGeom(r)}createCurvedRibbonGeometry(e,t,s,i=36){const a=new le,o=[],n=[],r=[];for(let l=0;l<=i;l++){const c=l/i,h=(c-.5)*t,u=Math.sin(h)*e,d=-Math.cos(h)*e;if(o.push(u,0,d),n.push(c,0),o.push(u,s,d),n.push(c,1),l<i){const f=l*2;r.push(f,f+1,f+2),r.push(f+1,f+3,f+2)}}return a.setAttribute("position",new Ae(o,3)),a.setAttribute("uv",new Ae(n,2)),a.setIndex(r),a.computeVertexNormals(),this.trackGeom(a)}addAtmosphereVeil(e,t,s,i,a,o,n,r,l,c,h=0){const u=this.createCurvedRibbonGeometry(s,i,a,32),d=this.trackMat(new H({vertexShader:Wo,fragmentShader:Uo,transparent:!0,depthWrite:!1,blending:j,side:J,fog:!1,uniforms:{uTime:{value:0},uMode:{value:t},uOpacity:{value:c},uAudioPulse:{value:0},uColorA:{value:new I(r)},uColorB:{value:new I(l)}}})),f=new T(u,d);f.position.set(0,o,n),f.rotation.y=h,f.renderOrder=-15,e.add(f),this.atmosphereVeilEntries.push({mat:d,actIdx:Math.max(0,Math.min(4,Math.round(t)))})}addSunbeamShaft(e,t,s,i,a,o,n,r,l){const c=this.trackGeom(new be(i,a,o,20,1,!0)),h=this.trackMat(new H({vertexShader:Gt,fragmentShader:Ht,transparent:!0,depthWrite:!1,blending:j,side:J,fog:!1,uniforms:{uTime:{value:0},uColor:{value:new I(n)},uOpacity:{value:r},uIntensity:{value:0},uPhase:{value:l}}})),u=new T(c,h);u.position.set(t[0],t[1],t[2]),u.rotation.set(s[0],s[1],s[2]),u.renderOrder=1,e.add(u),this.sunbeamMats.push(h),this.sunbeamMeshes.push({mesh:u,baseRotZ:s[2],phase:l})}buildAct1SolarConservatory(){const e=new U;e.name="Act1_SolarConservatory";const t=this.trackMat(new $({color:"#f2e0be",roughness:.54,metalness:.08,emissive:"#3e2c14",emissiveIntensity:.34})),s=this.trackMat(new $({color:"#e2c494",roughness:.6,metalness:.1,emissive:"#342310",emissiveIntensity:.3})),i=this.trackMat(new $({color:"#e8b654",roughness:.22,metalness:.88,emissive:"#583b0e",emissiveIntensity:.34})),a=this.trackMat(new $({color:"#228fa6",roughness:.14,metalness:.38,emissive:"#0e4c64",emissiveIntensity:.48}));this.act1LagoonPoolMat=a;const o=this.createArchGeometry(2.75,3.8,1.82,2.75,.56,!0),n=this.createBeveledBlockGeometry(2.96,.14,.72,.02),r=this.trackGeom(new be(.16,.21,5.4,12)),l=this.trackGeom(new be(.29,.17,.24,12)),c=this.trackGeom(new oe(.19,.036,8,16));c.rotateX(Math.PI*.5);const h=this.createBeveledBlockGeometry(.56,.11,.56,.02),u=this.trackGeom(new Ji(.24,0)),d=this.trackGeom(new ne(1.72,1.72)),f=this.trackGeom(new oe(.82,.048,10,36)),v=[-1.42,-.96,-.48,0,.48,.96,1.42];for(let M=0;M<v.length;M++){const w=v[M],C=M===3?6.5:5.8+Math.abs(w)*.35,P=Math.sin(w)*C,L=-Math.cos(w)*C-.55,O=M===3?-3.1:-3.4-Math.abs(w)*.25,D=new U;D.position.set(P,O,L),D.rotation.y=-w,D.add(new T(o,M%2===0?t:s));const R=new T(n,i);if(R.position.y=1.96,D.add(R),M>=1&&M<=5){const k=this.trackMat(new H({vertexShader:Eo,fragmentShader:Bo,transparent:!0,depthWrite:!1,blending:ht,side:J,fog:!1,uniforms:{uTime:{value:0},uIntensity:{value:0},uOpacity:{value:.92}}})),_=new T(d,k);_.position.set(0,.14,.02),D.add(_),this.roseMats.push(k);const A=new T(f,i);A.position.set(0,.14,.08),D.add(A)}for(const k of[-1.25,1.25]){const _=new T(r,t);_.position.set(k,-2.9,0),D.add(_);const A=new T(c,i);A.position.set(k,-.26,0),D.add(A);const E=new T(l,i);E.position.set(k,-.11,0),D.add(E);const F=new T(h,t);F.position.set(k,.06,0),D.add(F)}if(M%2===1){const k=new T(u,i);k.position.set(0,2.38,0),k.scale.set(.8,1.5,.8),D.add(k)}e.add(D)}const m=Math.PI*.24,p=this.createCurvedBalconyArc(4.25,5.25,.42,m),y=this.createCurvedBalconyArc(4.42,5.08,.12,m*.94),b=this.createCurvedBalconyArc(4.21,4.33,.12,m),x=this.trackGeom(new oe(.26,.024,8,24));x.rotateX(Math.PI*.5);const S=this.trackGeom(new oe(.11,.018,6,16));S.rotateX(Math.PI*.5);for(const M of[-1,1]){const w=new U;w.position.set(0,-3.55,.35),w.rotation.y=M>0?Math.PI*.72:-Math.PI*.72,w.add(new T(p,t));const C=new T(y,a);C.position.y=.18,w.add(C);const P=new T(b,i);P.position.y=.23,w.add(P);for(const D of[-.14,.14]){const k=Math.sin(D)*4.75,_=-Math.cos(D)*4.75,A=new T(x,i);A.position.set(k,.245,_),w.add(A);const E=new T(S,i);E.position.set(k,.248,_),w.add(E)}e.add(w);const L=new T(this.trackGeom(new be(.48,.62,3.6,8)),s);L.position.set(M*5.65,-4.15,2.45),e.add(L);const O=new T(this.trackGeom(new oe(.54,.05,8,24)),i);O.rotation.x=Math.PI*.5,O.position.set(M*5.65,-2.38,2.45),e.add(O)}return this.addSunbeamShaft(e,[-3.8,-.8,-5.4],[.22,.2,-.46],.82,2.45,13,"#ffda80",.1,0),this.addSunbeamShaft(e,[3.9,-.6,-4.8],[.18,-.15,-.42],.75,2.3,12.5,"#ffd474",.09,1.7),this.addSunbeamShaft(e,[-5,-1.6,2.2],[-.14,.18,-.4],.72,2.1,11.5,"#ffda86",.08,4.4),this.addAtmosphereVeil(e,0,10.6,Math.PI*1.08,4.2,-2.5,-1.6,"#fff0c8","#8adcf2",.24),e}buildAct2MonsoonObservatory(){const e=new U;e.name="Act2_MonsoonObservatory";const t=this.trackMat(new $({color:"#2c7a74",roughness:.26,metalness:.68,emissive:"#0a2a2e",emissiveIntensity:.42})),s=this.trackMat(new $({color:"#202d4f",roughness:.34,metalness:.26,emissive:"#0c1630",emissiveIntensity:.4})),i=this.trackMat(new $({color:"#c87e42",roughness:.24,metalness:.86,emissive:"#4c220a",emissiveIntensity:.38})),a=this.trackMat(new $({color:"#ffb85c",roughness:.12,metalness:.04,emissive:"#ff5c12",emissiveIntensity:2.65}));this.act2LanternGlassMat=a;const o=[{innerR:5.15,outerR:6.1,y:-3.35,h:.42,arc:Math.PI*1.1,mat:s},{innerR:6.35,outerR:7.45,y:-4.25,h:.5,arc:Math.PI*1.22,mat:t},{innerR:7.7,outerR:8.95,y:-5.35,h:.6,arc:Math.PI*1.3,mat:s}];for(const x of o){const S=this.createCurvedBalconyArc(x.innerR,x.outerR,x.h,x.arc),M=new T(S,x.mat);M.position.set(0,x.y,-.45),e.add(M);const w=this.trackGeom(new oe(x.innerR+.08,.052,8,40,x.arc));w.rotateX(Math.PI*.5);const C=new T(w,i);C.position.set(0,x.y+x.h*.5+.12,-.45),C.rotation.y=Math.PI*.5+x.arc*.5,e.add(C)}const n=this.createBeveledBlockGeometry(2.55,.22,1.05,.03),r=this.createBeveledBlockGeometry(2.05,.2,.82,.025),l=this.createBeveledBlockGeometry(2.25,.09,.16,.015),c=this.trackGeom(new be(.14,.18,3.2,8)),h=this.trackGeom(new ne(.42,1.48,2,8)),u=[-1.18,-.62,0,.62,1.18];for(let x=0;x<u.length;x++){const S=u[x],M=x===2?6.85:6.45,w=new U;w.position.set(Math.sin(S)*M,-2.55-Math.abs(S)*.25,-Math.cos(S)*M-.55),w.rotation.y=-S,w.add(new T(n,t));const C=new T(r,s);C.position.y=.24,w.add(C);const P=new T(l,i);P.position.y=.4,w.add(P);for(const L of[-.92,.92]){const O=new T(c,i);O.position.set(L,-1.65,0),w.add(O);const D=this.trackMat(new H({vertexShader:Go,fragmentShader:Ho,transparent:!0,side:J,fog:!1,uniforms:{uTime:{value:0},uWind:{value:.45},uPhase:{value:x*1.15+(L>0?.7:0)},uIntensity:{value:0}}})),R=new T(h,D);R.position.set(L*.68,-.88,.46),w.add(R),this.act2BannerMats.push(D)}e.add(w)}const d=this.createBeveledBlockGeometry(2.6,.34,1.75,.03),f=this.createBeveledBlockGeometry(2.74,.09,1.88,.015),v=this.trackGeom(new be(.22,.3,4.2,8));for(const x of[-1,1]){const S=new U;S.position.set(x*4.55,-3.55,3.45),S.rotation.y=x*-.44,S.add(new T(d,s));const M=new T(f,t);M.position.y=.2,S.add(M);const w=new T(v,t);w.position.set(x*.85,-2.2,0),S.add(w),e.add(S)}const m=this.trackGeom(new At(.3,2)),p=this.trackGeom(new oe(.33,.032,8,20));p.rotateX(Math.PI*.5);const y=this.trackGeom(new ne(2.15,2.15)),b=[[-2.85,-2.55,-5.15],[2.85,-2.45,-5.2],[0,-2.75,-6.25],[-5.15,-2.35,-2.65],[5.15,-2.4,-2.55],[-5.85,-2.85,.85],[5.85,-2.75,.95],[-3.75,-2.85,3.65],[3.75,-2.75,3.75],[-2.35,-3.25,4.85],[2.35,-3.15,4.85],[-4.25,-3.35,-4.85]];for(let x=0;x<b.length;x++){const[S,M,w]=b[x],C=new U;C.position.set(S,M,w);const P=new T(m,a);P.scale.set(1,1.18,1),C.add(P);const L=new T(p,i);C.add(L);const O=new T(p,i);O.scale.setScalar(.68),O.position.y=.28,C.add(O);const D=this.trackMat(new H({vertexShader:Es,fragmentShader:Bs,transparent:!0,depthWrite:!1,blending:j,side:J,fog:!1,uniforms:{uColorInner:{value:new I("#ffd078")},uColorOuter:{value:new I("#ff4e0e")},uOpacity:{value:.78},uIntensity:{value:0}}})),R=new T(y,D);R.lookAt(0,14,7),R.renderOrder=2,C.add(R),this.lanternHaloMats.push(D),e.add(C),this.act2Lanterns.push({obj:C,baseX:S,baseY:M,baseZ:w,amp:.22+x%3*.08,speed:.85+x%4*.16,phase:x*.92,swayAmp:.12+x%3*.05});const k=Math.hypot(S,w+.45);if(k>=4.9&&k<=7.8){const _=k<6.18?-3.11:-3.97,A=this.trackMat(new H({vertexShader:Es,fragmentShader:Bs,transparent:!0,depthWrite:!1,blending:j,side:J,fog:!1,uniforms:{uColorInner:{value:new I("#ffbe60")},uColorOuter:{value:new I("#d84a12")},uOpacity:{value:.44},uIntensity:{value:0}}})),E=new T(this.trackGeom(new ne(1.75,1.75)),A);E.rotation.x=-Math.PI*.5,E.position.set(S,_,w),E.renderOrder=-2,e.add(E),this.act2WetPoolMats.push(A)}}return e.add(this.buildMonsoonRainSystem(180)),this.addAtmosphereVeil(e,1,9.8,Math.PI*1.15,5,-3.6,-1.2,"#6ea4e8","#ff984e",.18),e}buildMonsoonRainSystem(e){const t=jo(2026),s=this.trackGeom(new ne(.036,1.45));s.rotateZ(-.19);const i=this.trackGeom(new ea);i.index=s.index,i.attributes.position=s.attributes.position,i.attributes.uv=s.attributes.uv;const a=new Float32Array(e*3),o=new Float32Array(e*2);for(let r=0;r<e;r++){const l=t()*Math.PI*2,c=3.45+t()*6.2;a[r*3]=Math.cos(l)*c,a[r*3+1]=-2.2+t()*3,a[r*3+2]=Math.sin(l)*c-.8,o[r*2]=4.6+t()*3.4,o[r*2+1]=t()}i.setAttribute("aOrigin",new $t(a,3)),i.setAttribute("aParams",new $t(o,2)),i.instanceCount=e,this.rainMat=this.trackMat(new H({vertexShader:Do,fragmentShader:Oo,transparent:!0,depthWrite:!1,blending:j,side:J,fog:!1,uniforms:{uTime:{value:0},uColor:{value:new I("#c6e4ff")},uOpacity:{value:.56},uIntensity:{value:0},uLightning:{value:0}}}));const n=new T(i,this.rainMat);return n.frustumCulled=!1,n.renderOrder=3,n}buildAct3BorealisSanctuary(){const e=new U;e.name="Act3_BorealisSanctuary";const t=this.trackMat(new $({color:"#52dcff",roughness:.12,metalness:.24,emissive:"#106e92",emissiveIntensity:.62,transparent:!0,opacity:.82,flatShading:!0}));this.act3AquaCrystalMat=t;const s=this.trackMat(new $({color:"#56ffd4",roughness:.14,metalness:.2,emissive:"#0e7866",emissiveIntensity:.58,transparent:!0,opacity:.8,flatShading:!0}));this.act3MintCrystalMat=s;const i=this.trackMat(new $({color:"#88d4f0",roughness:.28,metalness:.28,emissive:"#123e64",emissiveIntensity:.45,flatShading:!0})),a=this.trackMat(new $({color:"#d8f2ff",roughness:.16,metalness:.9,emissive:"#225a80",emissiveIntensity:.38})),o=[{r:8.8,arc:Math.PI*.92,h:5.2,y:-3,zOff:-.8,c1:"#12ff9a",c2:"#14e4ff",c3:"#9a46ff",op:.76,spd:.74,amp:.68,ph:0},{r:10.4,arc:Math.PI*1.06,h:5.8,y:-2.4,zOff:-1.6,c1:"#18e6ff",c2:"#22ffc2",c3:"#b856ff",op:.66,spd:.58,amp:.85,ph:2.1},{r:7.8,arc:Math.PI*.78,h:4.2,y:-3.6,zOff:-.2,c1:"#20ffc0",c2:"#3ad8ff",c3:"#8c54ff",op:.58,spd:.88,amp:.5,ph:4},{r:11.8,arc:Math.PI*1.18,h:6.2,y:-3.4,zOff:-2.4,c1:"#38ffc4",c2:"#2cc8ff",c3:"#c868ff",op:.5,spd:.5,amp:.98,ph:5.3},{r:9.6,arc:Math.PI*.84,h:4.6,y:-2.1,zOff:-1.2,c1:"#8e4aff",c2:"#18ffa8",c3:"#c674ff",op:.48,spd:.66,amp:.74,ph:1.1}];for(const A of o){const E=this.createCurvedRibbonGeometry(A.r,A.arc,A.h,40),F=this.trackMat(new H({vertexShader:Ps,fragmentShader:_s,transparent:!0,depthWrite:!1,blending:j,side:J,fog:!1,uniforms:{uTime:{value:0},uSpeed:{value:A.spd},uWaveAmp:{value:A.amp},uPhase:{value:A.ph},uOpacity:{value:A.op},uIntensity:{value:0},uColorLow:{value:new I(A.c1)},uColorMid:{value:new I(A.c2)},uColorHigh:{value:new I(A.c3)}}})),z=new T(E,F);z.position.set(0,A.y,A.zOff),z.renderOrder=-12,e.add(z),this.auroraMats.push(F),this.auroraBaseAmps.push(A.amp)}const n=this.createArchGeometry(2.55,3.45,1.62,2.55,.52,!0),r=this.createBeveledBlockGeometry(2.74,.12,.64,.02),l=this.trackMat(new $({color:"#96fff0",roughness:.12,metalness:.35,emissive:"#34ffd8",emissiveIntensity:.95}));this.act3FrostVeinMat=l;const c=new ds(new Z(-.82,-.18,.3),new Z(-.7,.58,.3),new Z(0,.84,.3)),h=new ds(new Z(.82,-.18,.3),new Z(.7,.58,.3),new Z(0,.84,.3)),u=this.trackGeom(new ms(c,14,.036,6,!1)),d=this.trackGeom(new ms(h,14,.036,6,!1)),f=[-1.05,-.52,0,.52,1.05];for(let A=0;A<f.length;A++){const E=f[A],F=A===2?6.85:6.25+Math.abs(E)*.25,z=new U;z.position.set(Math.sin(E)*F,-3.55-Math.abs(E)*.22,-Math.cos(E)*F-.65),z.rotation.y=-E,z.add(new T(n,A%2===0?t:i));const K=new T(r,a);K.position.y=1.78,z.add(K),z.add(new T(u,l)),z.add(new T(d,l)),e.add(z)}const v=new be(.18,.54,4.2,6),m=v.toNonIndexed();v.dispose(),m.computeVertexNormals();const p=this.trackGeom(m),y=new nt(.18,1.4,6),b=y.toNonIndexed();y.dispose(),b.computeVertexNormals();const x=this.trackGeom(b),S=(A,E,F)=>{const z=this.trackMat(new H({vertexShader:No,fragmentShader:Fo,transparent:!0,side:as,fog:!1,uniforms:{uTime:{value:0},uBeatPulse:{value:0},uIntensity:{value:0},uBaseColor:{value:new I(A)},uEmissiveColor:{value:new I(E)},uPhase:{value:F}}}));return this.act3CrystalPulseMats.push(z),z},M=S("#34c4ee","#0c688c",0),w=S("#38d8f4","#10769a",.52),C=S("#36ebb8","#0a705e",.26),P=S("#42f4cc","#0e7c6a",.78),L=[{pos:[-4.2,-3.4,-5.6],scale:1.25,tilt:[.14,-.18]},{pos:[-2.5,-4,-6.7],scale:1.08,tilt:[.1,-.08],mint:!0,float:!0},{pos:[2.5,-3.9,-6.7],scale:1.12,tilt:[.12,.1],float:!0},{pos:[4.3,-3.3,-5.5],scale:1.28,tilt:[.15,.18],mint:!0},{pos:[-5.9,-3.2,-2.5],scale:1.38,tilt:[.06,-.22]},{pos:[5.9,-3.1,-2.4],scale:1.35,tilt:[.08,.22],mint:!0},{pos:[-6.6,-3.6,1.2],scale:1.22,tilt:[-.08,-.18],mint:!0},{pos:[6.6,-3.5,1.3],scale:1.26,tilt:[-.06,.18]},{pos:[-4.5,-3.9,3.85],scale:.96,tilt:[-.14,-.16],float:!0},{pos:[4.5,-3.8,3.95],scale:.98,tilt:[-.12,.16],mint:!0,float:!0},{pos:[-2.85,-4.45,5.15],scale:.84,tilt:[-.16,-.12],mint:!0},{pos:[2.85,-4.45,5.15],scale:.86,tilt:[-.16,.12]}];for(let A=0;A<L.length;A++){const E=L[A],F=new U;F.position.set(E.pos[0],E.pos[1],E.pos[2]),F.rotation.set(E.tilt[0],A*.7,E.tilt[1]),F.scale.setScalar(E.scale);const z=E.mint?A%2===0?C:P:A%2===0?M:w;F.add(new T(p,z));const K=new T(x,z);K.position.y=2.75,F.add(K);const Y=new T(p,i);Y.scale.set(.54,.56,.54),Y.position.set(.42,-.65,.22),Y.rotation.z=-.22,F.add(Y),e.add(F),this.act3CrystalClusters.push({obj:F,baseX:E.pos[0],baseY:E.pos[1],baseZ:E.pos[2],amp:.12,speed:.42+A%4*.09,phase:A*.95,baseRotY:A*.7}),E.float&&this.act3FloatingSpires.push({obj:F,baseX:E.pos[0],baseY:E.pos[1],baseZ:E.pos[2],amp:.22,speed:.65+A%3*.12,phase:A*1.3})}const O=[[0,1],[1,2],[2,3],[0,4],[3,5],[4,6]],D=new Z,R=new Z,k=new Z,_=new Z(0,1,0);for(let A=0;A<O.length;A++){const E=L[O[A][0]],F=L[O[A][1]];D.set(E.pos[0],E.pos[1]+2.5*E.scale,E.pos[2]),R.set(F.pos[0],F.pos[1]+2.5*F.scale,F.pos[2]);const z=D.distanceTo(R),K=this.trackGeom(new be(.11,.11,z,10,1,!0)),Y=this.trackMat(new H({vertexShader:Gt,fragmentShader:Ht,transparent:!0,depthWrite:!1,blending:j,side:J,fog:!1,uniforms:{uTime:{value:0},uColor:{value:new I(A%2===0?"#42ffd0":"#4ee2ff")},uOpacity:{value:.1},uIntensity:{value:0},uPhase:{value:A*1.15}}})),X=new T(K,Y);X.position.copy(D).add(R).multiplyScalar(.5),k.copy(R).sub(D).normalize(),X.quaternion.setFromUnitVectors(_,k),X.renderOrder=-6,e.add(X),this.act3PrismBeamMats.push(Y)}return this.addAtmosphereVeil(e,2,9.2,Math.PI*1.12,4.6,-3.4,-1,"#62ffe0","#b28cff",.34),e}buildAct4VermilionMirage(){const e=new U;e.name="Act4_VermilionMirage";const t=this.trackMat(new $({color:"#dc624a",roughness:.58,metalness:.08,emissive:"#4e1816",emissiveIntensity:.42})),s=this.trackMat(new $({color:"#f29c7c",roughness:.52,metalness:.08,emissive:"#4e201a",emissiveIntensity:.4})),i=this.trackMat(new $({color:"#5c2658",roughness:.62,metalness:.14,emissive:"#220c26",emissiveIntensity:.38})),a=this.trackMat(new $({color:"#f5be54",roughness:.2,metalness:.88,emissive:"#704210",emissiveIntensity:.42}));this.act4GoldMat=a;const o=this.createArchGeometry(2.2,3.1,1.38,2.15,.72,!1),n=this.createBeveledBlockGeometry(2.3,.22,.92,.025),r=this.createBeveledBlockGeometry(2.3,.08,.12,.012),l=this.createBeveledBlockGeometry(.62,4.4,.68,.03),c=this.createBeveledBlockGeometry(6.7,.24,.96,.025),h=this.createBeveledBlockGeometry(6.7,.08,.14,.012),u=this.trackGeom(new ci(.32,24)),d=this.trackGeom(new oe(.33,.032,8,24)),f=this.trackMat(new H({vertexShader:zo,fragmentShader:Vo,transparent:!0,side:J,fog:!1,uniforms:{uTime:{value:0},uIntensity:{value:0}}}));this.act4SunMedallionMats.push(f);const v=[-2,-1,0,1,2];for(const M of v){const w=M*.34,C=6.9,P=new U;P.position.set(Math.sin(w)*C,-3.55-Math.abs(M)*.18,-Math.cos(w)*C-.35),P.rotation.y=-w,P.add(new T(o,M%2===0?s:t));const L=new T(n,s);L.position.y=1.66,P.add(L);const O=new T(r,a);O.position.set(0,1.82,.36),P.add(O);const D=new T(u,f);D.position.set(0,1.12,.42),P.add(D);const R=new T(d,a);R.position.set(0,1.12,.43),P.add(R);const k=new T(l,i);k.position.set(1.06,-3.4,0),P.add(k),e.add(P)}for(const M of[-1,1]){const w=new U;w.position.set(M*5.75,-3.15,-.3),w.rotation.y=M*(Math.PI*.5-.18);for(let L=-1;L<=1;L++){const O=new T(o,L===0?s:t);O.position.set(L*2.15,0,0),w.add(O)}const C=new T(c,s);C.position.y=1.66,w.add(C);const P=new T(h,a);P.position.set(0,1.82,.42),w.add(P),e.add(w)}const m=[{pos:[-3.9,-2.9,-4.8],scale:1.05,rotY:.45,phase:0},{pos:[3.9,-2.85,-4.8],scale:1.08,rotY:-.45,phase:1.4},{pos:[-5.6,-2.7,2.8],scale:1.12,rotY:.82,phase:2.7},{pos:[5.6,-2.75,2.8],scale:1.1,rotY:-.82,phase:3.9},{pos:[-2.85,-3.55,4.65],scale:.86,rotY:.35,phase:5},{pos:[2.85,-3.55,4.65],scale:.86,rotY:-.35,phase:6.1}],p=this.createBeveledBlockGeometry(1.45,.34,1.45,.03),y=this.createBeveledBlockGeometry(1.06,.36,1.06,.03),b=this.createBeveledBlockGeometry(.68,1.35,.68,.025),x=this.trackGeom(new nt(.54,.68,4)),S=this.trackGeom(new oe(.58,.036,8,28));for(const M of m){const w=new U;w.position.set(M.pos[0],M.pos[1],M.pos[2]),w.rotation.y=M.rotY,w.scale.setScalar(M.scale);const C=new T(p,i);C.position.y=-.85,w.add(C);const P=new T(y,t);P.position.y=-.5,w.add(P);const L=new T(b,s);L.position.y=.34,w.add(L);const O=new T(x,a);O.position.y=1.34,O.rotation.y=Math.PI*.25,w.add(O);const D=new T(S,a);D.position.y=.82,D.rotation.x=Math.PI*.5,w.add(D),e.add(w),this.act4Monoliths.push({obj:w,baseX:M.pos[0],baseY:M.pos[1],baseZ:M.pos[2],amp:.24,speed:.72,phase:M.phase,pyramid:O,ring:D})}this.addSunbeamShaft(e,[-3.6,-.8,-5.6],[.24,.18,-.44],.85,2.45,13,"#ff9c4e",.11,.8),this.addSunbeamShaft(e,[3.6,-.8,-5.6],[.24,-.18,.44],.85,2.45,13,"#ff7864",.11,2.4);for(const M of[-1,1]){const w=this.trackGeom(new be(.62,1.95,11.5,16,1,!0)),C=this.trackMat(new H({vertexShader:Gt,fragmentShader:Ht,transparent:!0,depthWrite:!1,blending:j,side:J,fog:!1,uniforms:{uTime:{value:0},uColor:{value:new I("#ffd072")},uOpacity:{value:.08},uIntensity:{value:0},uPhase:{value:M>0?1.4:3.8}}})),P=new T(w,C);P.position.set(M*5.6,-1.2,-1.8),P.rotation.set(.14,M*-.22,M*.34),P.renderOrder=1,e.add(P),this.act4BossBeamMats.push(C)}return this.addAtmosphereVeil(e,3,9.4,Math.PI*1.14,4.2,-3.5,-.9,"#ffbe62","#ff7864",.28),this.addAtmosphereVeil(e,3,11.4,Math.PI*1.24,4.8,-2.2,-1.8,"#ff8478","#ffd88c",.24),e}buildAct5SolarEclipse(){const e=new U;e.name="Act5_SolarEclipse";const t=this.trackMat(new $({color:"#121426",roughness:.12,metalness:.94,emissive:"#0c0d22",emissiveIntensity:.35,flatShading:!0})),s=this.trackMat(new $({color:"#fff2cc",roughness:.1,metalness:.96,emissive:"#ffe4a2",emissiveIntensity:.95}));this.act5WhiteGoldMat=s;const i=this.trackMat(new $({color:"#a87eff",roughness:.16,metalness:.42,emissive:"#804cff",emissiveIntensity:1.15}));this.act5AmethystMat=i,this.eclipseCoronaMat=this.trackMat(new H({vertexShader:Io,fragmentShader:Lo,transparent:!0,depthWrite:!1,blending:ht,side:J,fog:!1,uniforms:{uTime:{value:0},uIntensity:{value:0},uOpacity:{value:1},uPhase3:{value:0}}}));const a=this.trackGeom(new ne(7.6,7.6));this.eclipseCoronaMesh=new T(a,this.eclipseCoronaMat),this.eclipseCoronaMesh.position.set(0,-3.55,-7.4),this.eclipseCoronaMesh.lookAt(0,12.5,6.4),this.eclipseCoronaMesh.renderOrder=-8,e.add(this.eclipseCoronaMesh);const o=new T(this.trackGeom(new oe(6.8,.032,8,72)),s);o.position.set(0,-6.1,-.4),o.rotation.x=Math.PI*.5,e.add(o);const n=[{r:9.2,arc:Math.PI*1.12,h:4.4,y:-4.4,z:-.9,c1:"#5e34c0",c2:"#9a84ff",c3:"#ffebb8",op:.42,spd:.42,ph:.5},{r:11,arc:Math.PI*1.24,h:5.2,y:-3.8,z:-1.8,c1:"#3e2c8e",c2:"#8496f0",c3:"#dec8ff",op:.34,spd:.32,ph:3.1}];for(const d of n){const f=this.createCurvedRibbonGeometry(d.r,d.arc,d.h,36),v=this.trackMat(new H({vertexShader:Ps,fragmentShader:_s,transparent:!0,depthWrite:!1,blending:j,side:J,fog:!1,uniforms:{uTime:{value:0},uSpeed:{value:d.spd},uWaveAmp:{value:.58},uPhase:{value:d.ph},uOpacity:{value:d.op},uIntensity:{value:0},uColorLow:{value:new I(d.c1)},uColorMid:{value:new I(d.c2)},uColorHigh:{value:new I(d.c3)}}})),m=new T(f,v);m.position.set(0,d.y,d.z),m.renderOrder=-13,e.add(m),this.eclipseNebulaMats.push(v)}const r=this.trackGeom(new nt(.44,3.4,5)),l=this.trackGeom(new nt(.42,1.4,5));l.rotateX(Math.PI);const c=this.trackGeom(new oe(.45,.032,6,10));c.rotateX(Math.PI*.5);const h=this.createBeveledBlockGeometry(.055,2.1,.055,.008),u=14;for(let d=0;d<u;d++){const f=d%2===1,v=d/u*Math.PI*2,m=f?7+d%3*.55:5.15+d%3*.35,p=f?-3.6-d%3*.45:-4-d%2*.4,y=new U,b=new T(r,t);b.position.y=.8,y.add(b);const x=new T(l,t);x.position.y=-1.65,y.add(x);const S=new T(c,s);S.position.y=-.9,y.add(S);const M=new T(h,d%3===0?s:i);M.position.set(0,.15,.31),y.add(M);const w=f?1+d%3*.14:.76+d%2*.16;y.scale.setScalar(w);const C=(d%3-1)*.16,P=((d+1)%3-1)*.14;e.add(y),this.act5Spires.push({obj:y,radius:m,angle:v,baseY:p,orbitSpeed:(f?-.055:.075)*(.85+d%3*.15),bobPhase:d*1.15,tiltX:C,tiltZ:P})}return this.addAtmosphereVeil(e,4,8.6,Math.PI*.95,3.8,-5.6,.6,"#5c30b8","#98a6f4",.22,Math.PI),e}}const Ko=`
precision highp float;

uniform sampler2D uOpticalTex;
uniform float uTime;
uniform float uArenaRadius;
uniform float uCatenoidCurvature;
uniform float uIsCatenoidFrame;
uniform vec4 uBossDome; // (bx, by, radius, height: >0 pressurized dome, <0 Boss 5 gravity funnel)
uniform vec4 uBubblePos; // (bx, by, radius, active01) 3D Bubble-Lift liquid pedestal
uniform vec4 uLassoGlow; // (cx, cy, radius, strength01) Closing Bubble-Lasso golden tension cup
uniform vec4 uThermalRing; // (radius, intensity, inhalingFlag, 0) Boss 3 Thermal Inhale/Exhale wave
uniform float uAudioBass;
uniform float uBeatPulse;

varying vec2 vUv;
varying vec2 vArenaPos;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vWaveHeight;

// 5-tap Gaussian cross-smoothed vertex height sample (silky organic 3D swells, ZERO sawtooth jaggies!)
vec2 sampleWaveAndThick(vec2 arenaPos) {
  vec2 uv = clamp(arenaPos * 0.5 + 0.5, 0.015, 0.985);
  float s = 0.014;
  vec4 c0 = texture2D(uOpticalTex, uv);
  vec4 cL = texture2D(uOpticalTex, uv - vec2(s, 0.0));
  vec4 cR = texture2D(uOpticalTex, uv + vec2(s, 0.0));
  vec4 cD = texture2D(uOpticalTex, uv - vec2(0.0, s));
  vec4 cU = texture2D(uOpticalTex, uv + vec2(0.0, s));
  vec4 sm = c0 * 0.40 + (cL + cR + cD + cU) * 0.15;
  float wave = (sm.g - (128.0 / 255.0)) * (255.0 / 127.0);
  return vec2(wave, sm.r);
}

float computeHeight(vec2 arenaPos, out float rawWave) {
  float r2 = dot(arenaPos, arenaPos);
  float r = sqrt(r2);
  vec2 wt = sampleWaveAndThick(arenaPos);
  rawWave = wt.x;
  float thickNorm = wt.y;

  // Smooth rim damping clamped cleanly to 0.0 at r >= 0.90 so perimeter joins bezel with zero sawtooth
  float edgeDamp = 1.0 - smoothstep(0.68, 0.90, r);

  // Silky sculpted 3D liquid wave swells (smooth ±0.24..0.30m crests/troughs, zero triangle jaggies!)
  float waveY = clamp(rawWave * 0.48, -0.28, 0.32) * edgeDamp;

  // Hydrostatic thickness-ridge relief: thick Gold crests swell UP, drained wakes dip DOWN
  float ridgeRelief = (thickNorm - 0.44) * 0.095 * edgeDamp;

  // Living studio capillary micro-swell so idle surface visibly undulates in 3D
  float breath = (
    sin(arenaPos.x * 3.4 + uTime * 1.15) * cos(arenaPos.y * 3.2 - uTime * 0.95) * 0.022 +
    sin((arenaPos.x - arenaPos.y) * 5.0 + uTime * 1.65) * 0.011
  ) * edgeDamp;

  // True 3D optical liquid vessel geometry: gentle bowl + smooth curved meniscus tucked into bezel lip
  float sag = -0.088 * (1.0 - clamp(r2, 0.0, 1.0));
  float rimCurl = smoothstep(0.82, 1.00, r) * 0.078;

  // Exaggerated 3D hyperbolic catenoid saddle (synced exact 0.22 * R with chamber_catenoid.glb!)
  float saddleBase = (arenaPos.x * arenaPos.x - arenaPos.y * arenaPos.y);
  float rimSaddle = mix(
    uCatenoidCurvature * 0.68 * (1.0 - smoothstep(0.56, 0.98, r)),
    0.22 * uArenaRadius + max(0.0, uCatenoidCurvature - 0.34) * 0.48 * (1.0 - r2 * 0.35),
    uIsCatenoidFrame
  );
  float catenoidY = saddleBase * rimSaddle;

  // Boss pressurized dome bulge (w > 0) OR Final Boss 5 gravitational black-hole funnel plunging DOWN (w < 0)!
  float domeY = 0.0;
  if (uBossDome.z > 0.01 && abs(uBossDome.w) > 0.001) {
    float dBoss = length(arenaPos - uBossDome.xy) / uBossDome.z;
    if (uBossDome.w > 0.0) {
      domeY = exp(-dBoss * dBoss * 2.4) * uBossDome.w * 1.35 * edgeDamp;
    } else {
      domeY = exp(-dBoss * dBoss * 1.85) * uBossDome.w * 1.65 * edgeDamp;
    }
  }

  // Sympathetic Audio FFT radial capillary standing wave breath
  float audioSwell = sin(r * 12.5 - uTime * 4.6) * (uAudioBass * 0.016 + uBeatPulse * 0.030) * edgeDamp;

  // 3D Bubble-Lift Liquid Pedestal: smooth catenoid meniscus crown pulled UPWARD beneath inflating bubble!
  float bubbleLiftY = 0.0;
  if (uBubblePos.w > 0.01) {
    float bRad = max(0.10, uBubblePos.z);
    float dB = length(arenaPos - uBubblePos.xy) / bRad;
    float pedestalCore = exp(-dB * dB * 1.85) * 0.22;
    float ddRim = (dB - 0.92) / 0.24;
    float meniscusCrown = exp(-(ddRim * ddRim)) * 0.14;
    bubbleLiftY = (pedestalCore + meniscusCrown) * uBubblePos.w * edgeDamp;
  }

  // Closing Bubble-Lasso surface-tension gathering rim (liquid begins cupping upward before lift-off!)
  float lassoLiftY = 0.0;
  if (uLassoGlow.w > 0.01) {
    float lRad = max(0.09, uLassoGlow.z);
    float dL = length(arenaPos - uLassoGlow.xy) / lRad;
    float ldRim = (dL - 0.95) / 0.22;
    float rimGather = exp(-(ldRim * ldRim)) * 0.055;
    float innerCup = exp(-dL * dL * 2.2) * 0.032;
    lassoLiftY = (rimGather + innerCup) * uLassoGlow.w * edgeDamp;
  }

  // Boss 3 Glassblower's Lung 3D circular Thermal Inhale/Exhale wave swell
  float thermalY = 0.0;
  if (uThermalRing.y > 0.01) {
    float tRad = max(0.05, uThermalRing.x);
    float td = (r - tRad) / 0.095;
    float tBand = exp(-(td * td));
    float dirSign = uThermalRing.z > 0.5 ? -0.075 : 0.125;
    thermalY = tBand * dirSign * uThermalRing.y * edgeDamp;
  }

  return waveY + ridgeRelief + breath + audioSwell + sag + rimCurl + catenoidY + domeY + bubbleLiftY + lassoLiftY + thermalY;
}

void main() {
  // Geometry lies in XZ plane spanning [-1.08, 1.08] * uArenaRadius
  vec2 arenaPos = vec2(position.x / uArenaRadius, -position.z / uArenaRadius);
  vArenaPos = arenaPos;
  vUv = arenaPos * 0.5 + 0.5;

  float rawWave = 0.0;
  float hC = computeHeight(arenaPos, rawWave);
  vWaveHeight = rawWave;

  // Analytic finite-difference macro surface normal
  float eps = 0.016;
  float dummy = 0.0;
  float hR = computeHeight(arenaPos + vec2(eps, 0.0), dummy);
  float hL = computeHeight(arenaPos - vec2(eps, 0.0), dummy);
  float hU = computeHeight(arenaPos + vec2(0.0, eps), dummy);
  float hD = computeHeight(arenaPos - vec2(0.0, eps), dummy);

  float dHdX = (hR - hL) / (2.0 * eps * uArenaRadius);
  float dHdZ = -(hU - hD) / (2.0 * eps * uArenaRadius);
  vec3 localNormal = normalize(vec3(-dHdX, 1.0, -dHdZ));

  vec3 displaced = vec3(position.x, hC, position.z);
  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = worldPos.xyz;
  vNormal = normalize(mat3(modelMatrix) * localNormal);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,Yo=`
precision highp float;

uniform sampler2D uOpticalTex;
uniform vec2 uTexelSize;
uniform float uTime;
uniform int uFrameShape;      // 0=circle, 1=hex, 2=crown, 3=split, 4=catenoid, 5=crucible
uniform int uActIndex;        // 1=Solar, 2=Monsoon, 3=Borealis, 4=Vermilion, 5=Eclipse
uniform vec3 uSkyTop;         // Act zenith sky tint (from WorldEnvironmentSystem)
uniform vec3 uSkyHorizon;     // Act horizon sky tint (from WorldEnvironmentSystem)
uniform vec4 uHoles[6];       // (hx, hy, radius, stateFlag: 0=off, 1=metastable, 2=ruptured)
uniform int uHoleCount;
uniform vec4 uBossDome;       // (bx, by, radius, height)
uniform float uSpectralShift;
uniform float uSaturationBoost;
uniform vec3 uKeyLightColor;
uniform vec3 uRimLightColor;
uniform float uRimDanger;
uniform float uHitstopFlash;
uniform float uResonance;     // 0..1 Prism Resonance gauge
uniform float uOverdrive;     // 0..1 Overdrive / Fever intensity
uniform float uZoneActive;    // 0..1 Tetris-Effect PRISM ZONE fever state
uniform float uWorldShift;    // 0..1 smooth 0.72s World-Shift prismatic transition bloom
uniform vec4 uReagentStyle;   // (frost, goldMetal, tesla, voidLens)
uniform vec4 uFocalSpot;      // (fx, fy, radius, active01) Act 1 Solar Scorch / Act 5 Eclipse focal spot
uniform vec4 uBubblePos;      // (bx, by, radius, active01) 3D Bubble-Lift circular meniscus crown
uniform vec4 uLassoGlow;      // (cx, cy, radius, strength01) Loop-tracing golden tension ring
uniform vec4 uThermalRing;    // (radius, intensity, inhalingFlag, 0) Boss 3 Thermal Inhale/Exhale ring
uniform float uSplitBridge;   // 0..1 Split-Film Twin-Vessel optical aqueduct meniscus highlight
uniform float uAudioBass;     // 0..1 live WebAudio FFT bass resonance
uniform float uBeatPulse;     // 0..1 live WebAudio FFT beat pulse
uniform float uVortexSpin;    // 0..1 Boss 5 Phase 3 relativistic event-horizon swirl
uniform vec4 uRivalPos;       // (rx, ry, radius, active01) Boss 4 Rival Sovereign calligraphy glow
uniform vec3 uTouchPos;       // (tx, ty, active01)

varying vec2 vUv;
varying vec2 vArenaPos;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vWaveHeight;

float sq(float x) {
  return x * x;
}

// Exact machined aperture SDF matching every sculpted .glb chamber
float frameSignedDist(vec2 p, int shape) {
  if (shape == 1) {
    vec2 a = abs(p);
    float d = max(a.y, a.x * 0.8660254 + a.y * 0.5) / 0.91365;
    return d - 1.006;
  }
  if (shape == 2) {
    float ang = atan(-p.y, p.x);
    float lim = 1.006 + 0.045 * cos(8.0 * ang);
    return length(p) - lim;
  }
  return length(p) - 1.006;
}

// =============================================================================
// Act-Matched Living Sky Dome Reflection Environment
// Physically reflects each Act's signature world directly on the liquid glass!
// =============================================================================
vec3 sampleWorldSkyReflection(
  vec3 R,
  int actIdx,
  vec3 skyTop,
  vec3 skyHorizon,
  vec3 keyCol,
  vec3 rimCol,
  float t
) {
  float ry = max(0.04, R.y);
  vec2 sky = R.xz / (ry + 0.42);
  float horizonMix = smoothstep(0.68, 0.04, R.y);

  // Smooth physical sky dome gradient matching the actual 3D Act skybox overhead
  vec3 env = mix(skyTop * 0.36, skyHorizon * 0.56, horizonMix);

  // Softly feathered primary overhead conservatory skylight arc with slow luxury breathing drift
  // (serene museum glass-lens shimmer even before touch — ZERO hard opaque sticker!)
  vec2 breathDrift = vec2(sin(t * 0.36) * 0.036, cos(t * 0.28) * 0.024);
  vec2 p1 = sky - vec2(-0.22, -0.44) - breathDrift;
  vec2 r1 = vec2(p1.x * 0.88 - p1.y * 0.47, p1.x * 0.47 + p1.y * 0.88);
  float softWindow1 = exp(-(r1.x * r1.x * 5.6 + r1.y * r1.y * 26.0));
  float softHalo1 = exp(-(r1.x * r1.x * 2.4 + r1.y * r1.y * 10.0)) * 0.26;
  float mullion1 = 0.58 + 0.42 * smoothstep(0.010, 0.056, abs(r1.x - 0.155)) *
                                 smoothstep(0.010, 0.056, abs(r1.x + 0.155));

  vec2 p2 = sky - vec2(0.34, 0.30) + breathDrift * 0.7;
  vec2 r2 = vec2(p2.x * 0.84 + p2.y * 0.54, -p2.x * 0.54 + p2.y * 0.84);
  float softWindow2 = exp(-(r2.x * r2.x * 8.0 + r2.y * r2.y * 34.0));

  if (actIdx == 2) {
    // ACT 2: MONSOON COPPER OBSERVATORY — indigo storm clouds + warm floating amber lanterns!
    float cloudBand = 0.5 + 0.5 * sin(sky.x * 3.2 + t * 0.25 + sin(sky.y * 2.4));
    env = mix(env, vec3(0.14, 0.22, 0.44), cloudBand * 0.22);
    env += mix(vec3(0.62, 0.78, 1.0), keyCol, 0.35) * (softWindow1 * 0.92 + softHalo1) * mullion1;
    // Two warm swaying vermilion-amber conservatory lantern reflections
    vec2 lant1 = sky - vec2(0.30 + sin(t * 0.7) * 0.04, 0.24);
    vec2 lant2 = sky - vec2(-0.42, 0.18 + cos(t * 0.6) * 0.03);
    env += vec3(1.15, 0.56, 0.18) * (exp(-dot(lant1, lant1) * 16.0) * 0.75 + exp(-dot(lant2, lant2) * 20.0) * 0.55);
  } else if (actIdx == 3) {
    // ACT 3: BOREALIS PRISM SANCTUARY — undulating emerald, turquoise & violet Aurora curtains!
    float wave1 = sin(sky.x * 3.8 + t * 0.65 + sin(sky.y * 2.5 - t * 0.4));
    float curtain1 = exp(-sq((sky.y + 0.32 + wave1 * 0.14) / 0.18));
    float curtain2 = exp(-sq((sky.y - 0.16 - cos(sky.x * 3.1 - t * 0.5) * 0.12) / 0.20));
    vec3 auroraA = mix(vec3(0.08, 0.92, 0.68), vec3(0.16, 0.74, 1.0), 0.5 + 0.5 * sin(sky.x * 2.2 + t * 0.5));
    vec3 auroraB = vec3(0.58, 0.30, 0.98);
    env += auroraA * curtain1 * 0.72 + auroraB * curtain2 * 0.48;
    env += vec3(0.76, 0.96, 1.0) * (softWindow1 * 0.95 + softHalo1) * mullion1;
    env += vec3(0.42, 0.88, 0.96) * softWindow2 * 0.65;
  } else if (actIdx == 4) {
    // ACT 4: VERMILION MIRAGE — blazing coral, rose-gold & apricot Monument Valley sunset sky!
    vec2 sunP = sky - vec2(0.08, -0.46);
    float sunGlow = exp(-dot(sunP, sunP) * 7.5);
    float sunCore = exp(-dot(sunP, sunP) * 42.0);
    env += vec3(1.12, 0.56, 0.32) * sunGlow * 0.62 + vec3(1.25, 0.96, 0.72) * sunCore * 0.82;
    env += mix(vec3(1.0, 0.80, 0.66), keyCol, 0.35) * (softWindow1 * 1.05 + softHalo1) * mullion1;
    env += vec3(0.95, 0.52, 0.62) * softWindow2 * 0.72;
  } else if (actIdx == 5) {
    // ACT 5: SOLAR ECLIPSE SINGULARITY — astral obsidian + blinding white-gold Eclipse Corona ring!
    env *= 0.28;
    vec2 ecP = sky - vec2(0.0, -0.34);
    float ecR = length(ecP);
    float coronaRing = exp(-sq((ecR - 0.34) / 0.055));
    float coronaHalo = exp(-sq((ecR - 0.34) / 0.22)) * 0.35;
    float rays = 0.76 + 0.24 * sin(atan(ecP.y, ecP.x) * 12.0 + t * 0.8);
    env += vec3(1.22, 1.08, 0.86) * (coronaRing * 1.15 + coronaHalo) * rays;
    env += vec3(0.84, 0.88, 1.0) * softWindow2 * 0.52;
  } else {
    // ACT 1 & START SCREEN: SOLAR CONSERVATORY — sunlit Mediterranean azure & Venetian warm gold arches!
    vec2 sunP = sky - vec2(-0.18, -0.46);
    float sunWarmth = exp(-dot(sunP, sunP) * 5.5);
    env += vec3(1.06, 0.86, 0.54) * sunWarmth * 0.55;
    env += mix(vec3(1.0, 0.95, 0.84), keyCol, 0.35) * (softWindow1 * 1.18 + softHalo1) * mullion1;
    env += mix(vec3(0.62, 0.88, 0.98), rimCol, 0.35) * softWindow2 * 0.76;
  }

  // Pinpoint studio key catch on steep 3D capillary wave crests & rolled tear rims
  vec2 p3 = sky - vec2(0.16, -0.50);
  float crestCatch = exp(-dot(p3, p3) * 20.0);
  env += mix(vec3(1.0, 0.96, 0.88), keyCol, 0.35) * crestCatch * 0.52;

  return env;
}

// =============================================================================
// Serene Optical Crystal -> Explosive Interactive Pearlescent Iridescence
// Calm film reads as silky, luminous, translucent optical crystal (so 1.55x
// heroic creatures POP like jewelry), then ERUPTS into vivid spectral prism
// waves & molten-gold crests wherever you drag, slash, weld, or enter PRISM ZONE!
// =============================================================================
vec3 macroSoapInterference(
  float dNm,
  float cosThetaView,
  float fresnel,
  float waveCurv,
  float activity,
  float fever
) {
  float nFilm = 1.333;
  float sin2Theta = max(0.0, 1.0 - cosThetaView * cosThetaView);
  float cosThetaT = sqrt(max(0.10, 1.0 - sin2Theta / (nFilm * nFilm)));

  // Slow luxury pearl-skylight iridescence breath + Audio FFT harmonic pulse + PRISM ZONE & World-Shift sweep
  float idleBreathShift = sin(uTime * 0.52 + length(vArenaPos) * 1.4) * 18.0;
  float audioOpdShift = (uAudioBass * 18.0 + uBeatPulse * 26.0) * (0.65 + 0.35 * cos(length(vArenaPos) * 7.5 - uTime * 3.8));
  float overdriveShift = sin(uTime * 5.2 - length(vArenaPos) * 5.4) * 44.0 * fever;
  float worldSweepShift = uWorldShift * 95.0;
  float opd = 2.0 * nFilm * max(0.0, dNm) * cosThetaT + uSpectralShift + idleBreathShift + audioOpdShift + overdriveShift + worldSweepShift;

  vec3 lambda = vec3(628.0, 532.0, 452.0);
  vec3 phase = (3.14159265 * opd) / lambda;
  vec3 s = sin(phase);
  vec3 airy = s * s;

  float opdDeriv = max(0.5, fwidth(opd));
  float hairlineAA = 1.0 - smoothstep(14.0, 48.0, opdDeriv);
  float primaryFringe = 0.5 + 0.5 * cos(opd * 0.021);
  float gossamerFilament = pow(0.5 + 0.5 * cos(opd * 0.072), 6.5) * hairlineAA;

  // Serene optical crystal substrate subtly harmonized to each Act's sky dome
  // (deepens cleanly during PRISM ZONE so molten-gold & sapphire ribbons NEVER bleach white!)
  vec3 actSubstrate = mix(vec3(0.008, 0.015, 0.026), uSkyTop * 0.085, 0.45);
  actSubstrate = mix(actSubstrate, vec3(0.005, 0.008, 0.022), uZoneActive * 0.68);
  vec3 cObsidian = mix(actSubstrate, vec3(0.0020, 0.0024, 0.0060), step(4.5, float(uActIndex)));
  vec3 cBlack    = vec3(0.0004, 0.0004, 0.0012);

  // Refined Gallery Pearlescent Palette (Linear HDR)
  vec3 cMercuryLow    = vec3(0.18, 0.22, 0.28);
  vec3 cPearlSilver   = vec3(0.50, 0.55, 0.62);
  vec3 cChampagneLow  = vec3(0.68, 0.48, 0.20);
  vec3 cChampagneSilk = vec3(0.94, 0.74, 0.36);
  vec3 cSmokedPlum    = vec3(0.42, 0.15, 0.46);
  vec3 cRoyalAmethyst = vec3(0.24, 0.16, 0.58);
  vec3 cOpalescentAq  = vec3(0.065, 0.34, 0.40);
  vec3 cSlateSapphire = vec3(0.028, 0.14, 0.28);

  // Reagent visual liquid mutations
  cOpalescentAq  = mix(cOpalescentAq, vec3(0.12, 0.42, 0.56), uReagentStyle.x * 0.7);
  cChampagneSilk = mix(cChampagneSilk, vec3(1.05, 0.84, 0.38), uReagentStyle.y * 0.7);
  cObsidian      = mix(cObsidian, vec3(0.0010, 0.0008, 0.0036), uReagentStyle.w * 0.75);

  vec3 band = cBlack;
  if (dNm < 20.0) {
    band = mix(cBlack, cMercuryLow * 0.20, smoothstep(13.0, 20.0, dNm));
  } else if (dNm < 150.0) {
    float t = smoothstep(20.0, 150.0, dNm);
    band = mix(cMercuryLow, cPearlSilver, smoothstep(0.0, 0.68, t));
    band = mix(band, cChampagneLow * 0.90, smoothstep(0.72, 1.0, t));
  } else if (dNm < 310.0) {
    float t = smoothstep(150.0, 310.0, dNm);
    vec3 champSilk = mix(cChampagneLow, cChampagneSilk, sin(t * 3.14159265) * 0.85);
    band = mix(champSilk, cSmokedPlum, smoothstep(0.68, 1.0, t));
  } else if (dNm < 455.0) {
    float t = smoothstep(310.0, 455.0, dNm);
    vec3 ameSilk = mix(cSmokedPlum, cRoyalAmethyst, smoothstep(0.18, 0.76, t));
    band = mix(ameSilk, cOpalescentAq, smoothstep(0.74, 1.0, t));
  } else {
    float t = smoothstep(455.0, 680.0, dNm);
    band = mix(cOpalescentAq, cSlateSapphire, t);
  }

  // Calm interior stays silky, luminous & uncluttered so 1.55x deep Ruby/Sapphire/Emerald
  // jewel creatures POP in 0.05s; interactive waves & PRISM ZONE ignite dramatic iridescence!
  float fringeDepth = mix(0.24, 0.88, clamp(activity * 0.88 + fresnel * 0.48, 0.0, 1.0));
  float fringeEnvelope = (1.0 - fringeDepth) + fringeDepth * pow(smoothstep(0.04, 0.96, primaryFringe), 1.25);

  vec3 pearlescentAiry = mix(vec3(dot(airy, vec3(0.30, 0.59, 0.11))), airy, 0.76);
  vec3 spectral = mix(band, band * (0.45 + 1.05 * pearlescentAiry), 0.24 + activity * 0.26) * fringeEnvelope;

  // Gossamer pearl-white & molten-gold optical filaments erupt along active waves & PRISM ZONE
  vec3 pearlFilamentCol = mix(
    vec3(0.76, 0.82, 0.90),
    mix(cChampagneSilk * 1.18, vec3(0.95, 0.64, 0.16), uZoneActive * 0.55),
    0.26 + fever * 0.58 + uReagentStyle.y * 0.36
  );
  spectral += pearlFilamentCol * gossamerFilament * (0.14 + activity * 0.40 + waveCurv * 0.24 + uZoneActive * 0.22) * smoothstep(24.0, 95.0, dNm);

  // During PRISM ZONE, infuse rich molten champagne-gold & deep sapphire-amethyst iridescence
  // (ZERO flat white/milky bleach — keeps submerged -1.85m astrolabe & jewel contrast razor-deep!)
  if (uZoneActive > 0.01) {
    float zoneWave = 0.5 + 0.5 * sin(length(vArenaPos) * 9.5 - uTime * 6.0 + opd * 0.014);
    vec3 richZoneTint = mix(
      vec3(0.92, 0.58, 0.12),
      mix(vec3(0.14, 0.26, 0.82), vec3(0.54, 0.14, 0.74), 0.5 + 0.5 * cos(length(vArenaPos) * 5.0 + uTime * 3.5)),
      smoothstep(0.25, 0.85, zoneWave)
    );
    spectral = mix(spectral, spectral * 0.78 + richZoneTint * 0.34, uZoneActive * 0.55);
  }

  // Calm liquid crystal clarity vs vivid grazing & active wave iridescence
  float filmReflect = clamp(0.28 + fresnel * 1.04 + activity * 0.44, 0.28, 1.08);
  vec3 jewel = mix(cObsidian, spectral, filmReflect);

  // Enforce TRUE pitch-black destructive interference below 20nm
  float newtonCut = smoothstep(11.0, 23.0, dNm);
  jewel = mix(cBlack, jewel, newtonCut);

  // Serene refined saturation at rest, explosive jewel vibrancy during interaction & Prism Zone!
  float dynSat = clamp(uSaturationBoost * (0.72 + activity * 0.36 + fever * 0.20), 0.70, 1.18);
  float luma = dot(jewel, vec3(0.299, 0.587, 0.114));
  jewel = mix(vec3(luma), jewel, dynSat);
  return max(vec3(0.0), jewel);
}

void main() {
  float sdf = frameSignedDist(vArenaPos, uFrameShape);
  if (sdf > 0.004) discard;

  vec2 uv = clamp(vUv, uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
  // Boss 5 Phase 3 relativistic event-horizon inward spiral distortion around the gravity funnel!
  float vortexShear = 0.0;
  if (uVortexSpin > 0.005) {
    vec2 vCenter = uBossDome.z > 0.01 ? uBossDome.xy : vec2(0.0);
    vec2 vRel = vArenaPos - vCenter;
    float vR = length(vRel);
    float swirlEnv = exp(-vR * 2.1) * uVortexSpin;
    float swirlAng = swirlEnv * (1.35 + 0.25 * sin(uTime * 3.0 - vR * 8.0));
    float cs = cos(swirlAng);
    float sn = sin(swirlAng);
    vec2 twistedArena = vCenter + vec2(vRel.x * cs - vRel.y * sn, vRel.x * sn + vRel.y * cs);
    uv = clamp(twistedArena * 0.5 + 0.5, uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
    vortexShear = swirlEnv;
  }
  vec2 stepX = vec2(uTexelSize.x * 1.25, 0.0);
  vec2 stepY = vec2(0.0, uTexelSize.y * 1.25);

  // 5-tap high-resolution GPU optical field sample
  vec4 fC = texture2D(uOpticalTex, uv);
  vec4 fL = texture2D(uOpticalTex, clamp(uv - stepX, 0.002, 0.998));
  vec4 fR = texture2D(uOpticalTex, clamp(uv + stepX, 0.002, 0.998));
  vec4 fD = texture2D(uOpticalTex, clamp(uv - stepY, 0.002, 0.998));
  vec4 fU = texture2D(uOpticalTex, clamp(uv + stepY, 0.002, 0.998));

  float thickNm = fC.r * 700.0;
  float waveH = (fC.g - (128.0 / 255.0)) * (255.0 / 127.0);
  float surfactant = fC.b;

  // Razor-sharp per-pixel analytic capillary + meniscus thickness micro-normals
  float dWaveX = ((fR.g - fL.g) * (255.0 / 127.0)) * 1.75;
  float dWaveY = ((fU.g - fD.g) * (255.0 / 127.0)) * 1.75;
  float dThickX = (fR.r - fL.r) * 1.35;
  float dThickY = (fU.r - fD.r) * 1.35;

  // World Z = -arenaPos.y * R
  vec3 microSlope = vec3(-(dWaveX + dThickX * 0.45), 0.0, (dWaveY + dThickY * 0.45));
  float waveCurv = clamp(length(microSlope) * 1.4, 0.0, 1.0);
  vec3 N = normalize(vNormal + microSlope * 0.56);

  // ===========================================================================
  // Active Newton Black Tears — Smooth Organic Dark-Mirror Liquid Rim +
  // Crystal-Clear Ruptured Air Windows Seeing Straight Down Into 3D Basin!
  // ===========================================================================
  float voidCut = 0.0;
  float rupturedOpen = 0.0;
  vec3 rimSpecGlow = vec3(0.0);
  vec3 rimBevelNormal = vec3(0.0);
  float rimBevelWeight = 0.0;
  float rimDarkShadow = 0.0;

  for (int i = 0; i < 6; i++) {
    if (i >= uHoleCount) break;
    vec4 h = uHoles[i];
    if (h.w < 0.5) continue;

    vec2 delta = vArenaPos - h.xy;
    float d = length(delta);
    float ang = atan(delta.y, delta.x);
    vec2 radDir = delta / max(0.0005, d);

    float organicCurve =
      0.0042 * sin(ang * 3.0 + float(i) * 1.9 + uTime * 1.35) +
      0.0020 * cos(ang * 5.0 - float(i) * 1.3 - uTime * 1.85);
    float r = max(0.016, h.z) + organicCurve * smoothstep(0.025, 0.13, h.z);

    if (h.w > 1.5) {
      float edgeAA = max(0.0022, fwidth(d) * 1.25);
      float inside = 1.0 - smoothstep(r - edgeAA, r + edgeAA, d);
      rupturedOpen = max(rupturedOpen, inside);
      voidCut = max(voidCut, inside);

      float rimDist = d - r;
      float bevel = exp(-sq((rimDist - 0.010) / 0.013)) * step(-0.003, rimDist);
      rimBevelNormal += vec3(radDir.x, 0.0, -radDir.y) * bevel * 1.15;
      rimBevelWeight = max(rimBevelWeight, bevel);
      rimDarkShadow = max(rimDarkShadow, exp(-sq((rimDist + 0.004) / 0.012)));

      // Geometric BRINK RISK sweet-spot detector (zero extra uniforms needed!):
      // as a ruptured tear grows huge or nears the chamber bezel, its rim pulses
      // molten liquid-gold with orbiting prismatic micro-sparks signaling BRINK WELD x3!
      float holeReach = length(h.xy) + h.z;
      float brinkRisk = clamp(
        smoothstep(0.56, 0.86, holeReach) * 0.85 + smoothstep(0.23, 0.40, h.z) * 0.95,
        0.0,
        1.0
      );
      float brinkPulse = 0.72 + 0.28 * sin(uTime * 11.5 - float(i) * 1.7);

      float razorLip = exp(-sq((rimDist - 0.0045) / 0.0052));
      float prismRim = exp(-sq((rimDist - 0.015) / 0.012));
      vec3 calmLipCol = vec3(0.92, 0.96, 1.06);
      vec3 moltenBrinkCol = vec3(1.34, 0.94, 0.28);
      vec3 lipCol = mix(calmLipCol, moltenBrinkCol * brinkPulse, brinkRisk);

      vec3 prismTint = mix(
        mix(vec3(0.48, 0.68, 0.94), vec3(0.66, 0.44, 0.90), 0.5 + 0.5 * sin(ang * 2.0 + uTime * 1.2)),
        mix(vec3(1.22, 0.76, 0.22), vec3(0.96, 0.42, 1.15), 0.5 + 0.5 * sin(ang * 4.0 - uTime * 5.0)),
        brinkRisk
      );

      float beadOrbit1 = pow(max(0.0, sin(ang * 9.0 + float(i) * 2.3 + uTime * (0.9 + brinkRisk * 2.2))), 20.0);
      float beadOrbit2 = pow(max(0.0, cos(ang * 14.0 - float(i) * 1.7 - uTime * (1.25 + brinkRisk * 2.8))), 26.0);
      float beadBand = exp(-sq((rimDist - 0.0055) / 0.0038));
      float microBeads = (beadOrbit1 * 0.85 + beadOrbit2 * 0.65) * beadBand;

      // Orbiting prismatic micro-sparks igniting around high-risk Brink tears
      if (brinkRisk > 0.08) {
        float brinkSparks = pow(max(0.0, sin(ang * 19.0 - uTime * 7.2 + float(i) * 2.1)), 22.0) *
                            exp(-sq((rimDist - 0.011) / 0.007));
        vec3 sparkPrism = mix(vec3(1.36, 1.08, 0.42), vec3(1.18, 0.76, 1.38), 0.5 + 0.5 * cos(ang * 5.0 + uTime * 4.0));
        rimSpecGlow += sparkPrism * brinkSparks * brinkRisk * 1.25;
      }

      // Act 3 Borealis Sanctuary OR Cryo Reagent: crystalline hexagonal ice-frost facets on tear rims!
      float cryoAmt = max(uReagentStyle.x, uActIndex == 3 ? 0.78 : 0.0);
      if (cryoAmt > 0.05) {
        float frostFacets = pow(max(0.0, cos(ang * 6.0 + float(i) * 1.1)), 10.0) *
                            exp(-sq((rimDist - 0.010) / 0.0075));
        float frostHalo = exp(-sq((rimDist - 0.018) / 0.014));
        rimSpecGlow += vec3(0.58, 0.94, 1.24) * (frostFacets * 0.95 + frostHalo * 0.32) * cryoAmt;
      }
      if (uReagentStyle.z > 0.05) {
        float arcFlicker = pow(max(0.0, sin(ang * 17.0 - uTime * 24.0 + float(i) * 3.0)), 18.0) *
                           exp(-sq((rimDist - 0.010) / 0.007));
        rimSpecGlow += vec3(0.55, 0.92, 1.25) * arcFlicker * uReagentStyle.z * 0.95;
      }

      rimSpecGlow += lipCol * razorLip * (0.96 + brinkRisk * 0.36);
      rimSpecGlow += prismTint * prismRim * (0.42 + brinkRisk * 0.42);
      rimSpecGlow += mix(vec3(1.22, 1.26, 1.38), vec3(1.38, 1.16, 0.62), brinkRisk) * microBeads * (1.05 + brinkRisk * 0.30);
    } else {
      float edgeAA = max(0.003, fwidth(d) * 1.4);
      float inside = 1.0 - smoothstep(r * 0.72, r + edgeAA, d);
      voidCut = max(voidCut, inside * 0.92);

      float rimDist = d - r;
      float tremble = 0.72 + 0.28 * sin(uTime * 22.0 + ang * 4.0);
      float hairline = exp(-sq(rimDist / 0.0065));
      rimSpecGlow += vec3(0.80, 0.90, 1.06) * hairline * tremble * 0.82;
    }
  }

  if (rimBevelWeight > 0.001) {
    N = normalize(N + rimBevelNormal);
  }

  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(dot(N, V), 0.05, 1.0);
  float fresnel = 0.045 + 0.955 * pow(1.0 - NdotV, 4.0);

  // Unified Fever & Interactive Activity Energy
  float fever = max(uOverdrive, uZoneActive);
  float activity = clamp(
    abs(waveH) * 1.55 + waveCurv * 0.95 + surfactant * 1.45 + rimBevelWeight * 1.15 + fever * 0.85,
    0.0,
    1.0
  );

  // Core serene crystal -> explosive interactive pearlescent iridescence
  vec3 filmCol = macroSoapInterference(thickNm, NdotV, fresnel, waveCurv, activity, fever);

  // 3D wave slope shading (illuminated front crests, deeper sculpted troughs)
  float waveShade = clamp(0.86 + waveH * 0.38, 0.56, 1.26);
  filmCol *= waveShade;

  float radial = length(vArenaPos);
  float domeDepth = 0.82 + 0.18 * smoothstep(0.15, 0.92, radial);
  filmCol *= domeDepth;

  // Cold pearl-silver warning shimmer between 20nm and 135nm (icy crystal-cyan in Act 3 Borealis!)
  float silverWarn = smoothstep(20.0, 34.0, thickNm) * (1.0 - smoothstep(88.0, 140.0, thickNm));
  float silverBreath = 0.5 + 0.5 * sin(uTime * 6.5 - thickNm * 0.14);
  vec3 warnTint = uActIndex == 3 ? vec3(0.22, 0.52, 0.76) : vec3(0.14, 0.18, 0.24);
  filmCol += warnTint * silverWarn * (0.22 + 0.24 * silverBreath);

  // Act 3 Borealis crystalline frost sheen on newly welded/frozen high-surfactant zones
  if (uActIndex == 3 && surfactant > 0.04) {
    float hexAng = atan(vArenaPos.y, vArenaPos.x);
    float iceLattice = 0.65 + 0.35 * cos(hexAng * 12.0 + radial * 18.0 - uTime * 3.0);
    filmCol += vec3(0.32, 0.86, 1.18) * surfactant * iceLattice * 0.36;
  }

  // Deep jewel chromatic dispersion front on Clutch/Brink Welds & Pearl shockwaves (zero white bleach!)
  float surfFront = clamp(length(vec2(fR.b - fL.b, fU.b - fD.b)) * 4.0, 0.0, 1.1);
  float surfPhase = uTime * 2.8 + radial * 8.2 + surfFront * 2.4;
  vec3 chromaticWave = vec3(
    0.46 + 0.42 * sin(surfPhase),
    0.22 + 0.36 * sin(surfPhase + 2.094),
    0.50 + 0.40 * sin(surfPhase + 4.188)
  );
  if (uActIndex == 2) {
    // Crisp silver-cyan monsoon raindrop ring flash on expanding waves
    vec3 rainGlint = vec3(0.36, 0.72, 1.02);
    float ringFlash = clamp(waveCurv * 0.75 + surfactant * 0.75 + surfFront * 0.55, 0.0, 1.0);
    filmCol += mix(chromaticWave, rainGlint, 0.62) * ringFlash * 0.32 * (0.45 + fresnel * 0.75);
  } else if (uActIndex == 4 && (uBossDome.z > 0.01 || uRivalPos.w > 0.01)) {
    // Boss 4 Rival Sovereign electric royal-amethyst/magenta ink calligraphy on liquid gold!
    float inkMask = clamp(surfactant * 0.52 + surfFront * 0.65, 0.0, 1.0);
    // Subtle dark-amethyst under-contrast makes the violet calligraphy pop unmistakably over sunlit gold
    filmCol *= (1.0 - inkMask * 0.24);
    vec3 rivalInk = mix(vec3(0.76, 0.12, 1.24), vec3(1.22, 0.24, 0.86), 0.5 + 0.5 * sin(surfPhase * 1.25));
    filmCol += mix(chromaticWave, rivalInk, 0.82) * clamp(surfactant * 0.42 + surfFront * 0.56, 0.0, 0.82) * (0.55 + fresnel * 0.85);
  } else {
    filmCol += chromaticWave * clamp(surfactant * 0.22 + surfFront * 0.34, 0.0, 0.52) * (0.42 + fresnel * 0.85);
  }

  // Boss 4 Spectral Rival Stylus calligraphy nib aura (high-contrast royal amethyst-magenta filigree!)
  if (uRivalPos.w > 0.01) {
    vec2 rDelta = vArenaPos - uRivalPos.xy;
    float rRad = max(0.06, uRivalPos.z);
    float rDist = length(rDelta) / rRad;
    float rAng = atan(rDelta.y, rDelta.x);
    float rGlow = exp(-rDist * rDist * 3.0);
    float rRing = exp(-sq((rDist - 0.92) / 0.16));
    float rInnerRing = exp(-sq((rDist - 0.52) / 0.14));
    float rSparks = pow(max(0.0, sin(rAng * 8.0 - uTime * 5.6)), 12.0) * rRing;
    vec3 violetInkCol = mix(vec3(0.78, 0.16, 1.26), vec3(1.24, 0.32, 0.92), 0.5 + 0.5 * sin(rAng * 2.0 + uTime * 3.5));
    filmCol *= (1.0 - rGlow * 0.22 * uRivalPos.w);
    filmCol += (violetInkCol * (rGlow * 0.55 + rRing * 0.82 + rInnerRing * 0.38) +
                vec3(1.28, 0.92, 1.38) * rSparks * 0.95) * uRivalPos.w * (1.0 - voidCut * 0.6);
  }

  // Boss 3 Glassblower's Lung Thermal Inhale/Exhale Shock Ring (fiery molten orange-gold -> icy cyan!)
  if (uThermalRing.y > 0.01) {
    float tRad = max(0.05, uThermalRing.x);
    float tInt = uThermalRing.y;
    float tAng = atan(vArenaPos.y, vArenaPos.x);
    float tBand = exp(-sq((radial - tRad) / 0.068));
    float tCore = exp(-sq((radial - tRad) / 0.024));
    if (uThermalRing.z > 0.5) {
      // Inhale: tense crystalline frost-cyan inward suction ring
      float ribs = 0.72 + 0.28 * sin(tAng * 12.0 + uTime * 6.5);
      vec3 frostPull = mix(vec3(0.28, 0.86, 1.18), vec3(0.86, 0.96, 1.26), tCore);
      filmCol += frostPull * (tBand * 0.52 * ribs + tCore * 0.58) * tInt * (1.0 - voidCut * 0.55);
    } else {
      // Exhale: fiery molten orange-gold inner fire quenching into crisp icy cyan outer rim!
      float quenchMix = smoothstep(0.26, 0.82, tRad);
      vec3 moltenGold = vec3(1.28, 0.58, 0.14);
      vec3 quenchCyan = vec3(0.32, 0.98, 1.22);
      vec3 ringCol = mix(moltenGold, quenchCyan, quenchMix * 0.78);
      float glassEdge = exp(-sq((radial - (tRad + 0.042)) / 0.026));
      float heatShimmer = 0.76 + 0.24 * sin(tAng * 14.0 - uTime * 8.0);
      filmCol += (ringCol * (tBand * 0.64 * heatShimmer + tCore * 0.78) +
                  quenchCyan * glassEdge * 0.56) * tInt * (1.0 - voidCut * 0.55);
    }
  }

  // Boss 5 Phase 3 Relativistic Event-Horizon Spiral Filaments around the white-gold funnel!
  if (vortexShear > 0.01) {
    vec2 vCenter = uBossDome.z > 0.01 ? uBossDome.xy : vec2(0.0);
    vec2 vRel = vArenaPos - vCenter;
    float vR = length(vRel);
    float vAng = atan(vRel.y, vRel.x);
    float spiralArms = pow(max(0.0, 0.5 + 0.5 * sin(vAng * 4.0 + vR * 16.0 - uTime * 5.2)), 4.0);
    vec3 eclipseGold = mix(vec3(1.18, 0.96, 0.58), vec3(0.86, 0.90, 1.18), 0.5 + 0.5 * sin(vAng * 2.0 - uTime * 2.5));
    filmCol += eclipseGold * spiralArms * vortexShear * 0.42 * (1.0 - voidCut * 0.5);
  }

  // ===========================================================================
  // Act 1 Moving Golden Sunbeam Focal Spot (UNMISTAKABLE 2x SOLAR SCORCH optical lens!)
  // ===========================================================================
  if (uFocalSpot.w > 0.01) {
    float focRad = max(0.14, uFocalSpot.z);
    vec2 fDelta = vArenaPos - uFocalSpot.xy;
    float dFoc = length(fDelta);
    float normD = dFoc / focRad;
    float fAng = atan(fDelta.y, fDelta.x);

    // Warm sunlit caustic core + rotating sunbeam prism spokes + crisp double lens rings!
    float focCore = exp(-normD * normD * 1.9);
    float rays = 0.65 + 0.35 * sin(fAng * 8.0 - uTime * 3.4) * cos(normD * 9.0 - uTime * 4.2);
    float outerLens = exp(-sq((normD - 0.96) / 0.075));
    float innerLens = exp(-sq((normD - 0.64) / 0.065));
    float lensSparks = pow(max(0.0, sin(fAng * 12.0 + uTime * 2.6)), 14.0) * outerLens;

    vec3 focGold = uActIndex == 5 ? vec3(0.96, 0.94, 1.24) : vec3(1.26, 0.92, 0.34);
    vec3 focWhite = vec3(1.32, 1.22, 0.96);
    vec3 focalGlow =
      focGold * (focCore * 0.38 * rays + outerLens * 0.92 + innerLens * 0.42) +
      focWhite * lensSparks * 0.95;
    filmCol += focalGlow * uFocalSpot.w * (1.0 - voidCut * 0.55);
  }

  // ===========================================================================
  // 3D Bubble-Lift Meniscus Pedestal Crown (glistening circular detachment ring!)
  // ===========================================================================
  if (uBubblePos.w > 0.01) {
    float bRad = max(0.10, uBubblePos.z);
    vec2 bDelta = vArenaPos - uBubblePos.xy;
    float dB = length(bDelta) / bRad;
    float bAng = atan(bDelta.y, bDelta.x);
    float crownRing = exp(-sq((dB - 0.96) / 0.11));
    float innerNeck = exp(-sq((dB - 0.62) / 0.28)) * 0.24;
    float tensionBeads = pow(max(0.0, sin(bAng * 10.0 + uTime * 3.2)), 14.0) * crownRing;
    vec3 prismCrown = mix(
      vec3(0.76, 0.92, 1.15),
      vec3(1.16, 0.88, 0.44),
      0.5 + 0.5 * sin(bAng * 3.0 - uTime * 2.8)
    );
    filmCol += (prismCrown * (crownRing * 0.78 + innerNeck) + vec3(1.24, 1.22, 1.32) * tensionBeads * 0.85) *
               uBubblePos.w * (1.0 - voidCut * 0.6);
  }

  // ===========================================================================
  // Loop-Tracing Golden Tension Halo (gathers beneath finger as Bubble-Lasso closes!)
  // ===========================================================================
  if (uLassoGlow.w > 0.01) {
    float lRad = max(0.09, uLassoGlow.z);
    vec2 lDelta = vArenaPos - uLassoGlow.xy;
    float dL = length(lDelta) / lRad;
    float lAng = atan(lDelta.y, lDelta.x);
    float outerTension = exp(-sq((dL - 0.96) / 0.12));
    float innerHalo = exp(-sq((dL - 0.72) / 0.20)) * 0.22;
    float gatherCore = exp(-dL * dL * 2.2) * 0.15;
    float shimmerBeads = pow(max(0.0, sin(lAng * 12.0 - uTime * 4.8)), 16.0) * outerTension;
    float harmonicPulse = 0.78 + 0.22 * sin(uTime * 8.5 + lAng * 3.0);
    vec3 goldTension = mix(
      vec3(1.16, 0.84, 0.30),
      vec3(0.78, 0.94, 1.12),
      0.24 + 0.24 * sin(lAng * 2.0 + uTime * 3.4)
    );
    filmCol += (goldTension * (outerTension * 0.74 * harmonicPulse + innerHalo + gatherCore) +
                vec3(1.28, 1.14, 0.76) * shimmerBeads * 0.82) *
               uLassoGlow.w * (1.0 - voidCut * 0.65);
  }

  // ===========================================================================
  // Split-Film Twin-Vessel Optical Aqueduct Meniscus Seam (auto-active on uFrameShape == 3!)
  // ===========================================================================
  float splitBridgeAmt = clamp(max(uSplitBridge, uFrameShape == 3 ? 1.0 : 0.0), 0.0, 1.0);
  if (splitBridgeAmt > 0.01) {
    float ax = abs(vArenaPos.x);
    float meniscusRail = exp(-sq((ax - 0.056) / 0.015)) * (1.0 - smoothstep(0.78, 0.98, abs(vArenaPos.y)));
    float centerShadow = exp(-sq(ax / 0.036)) * (1.0 - smoothstep(0.84, 0.99, abs(vArenaPos.y)));
    float bridgeShimmer = 0.72 + 0.28 * sin(vArenaPos.y * 12.0 - uTime * 2.6);
    filmCol *= (1.0 - centerShadow * 0.26 * splitBridgeAmt);
    filmCol += mix(vec3(1.06, 0.84, 0.42), uKeyLightColor, 0.42) *
               meniscusRail * bridgeShimmer * 0.46 * splitBridgeAmt * (1.0 - voidCut * 0.7);
  }

  // ===========================================================================
  // Act-Matched Living Sky Dome Reflections (Dual Fresnel Curved Liquid Lens)
  // ===========================================================================
  vec3 domeCurveN = vec3(vArenaPos.x * 0.44, 0.0, -vArenaPos.y * 0.44) * smoothstep(0.04, 1.0, radial);
  vec3 Nglass = normalize(N + domeCurveN + microSlope * 1.08);
  float NglassDotV = clamp(dot(Nglass, V), 0.06, 1.0);
  float glassFresnel = 0.065 + 0.935 * pow(1.0 - NglassDotV, 2.75);

  vec3 R = reflect(-V, Nglass);
  vec3 skyEnv = sampleWorldSkyReflection(
    R,
    uActIndex,
    uSkyTop,
    uSkyHorizon,
    uKeyLightColor,
    uRimLightColor,
    uTime
  );
  vec3 reflTint = mix(vec3(1.0), normalize(filmCol + vec3(0.60)), 0.14 * smoothstep(22.0, 140.0, thickNm));
  float reflectWeight = glassFresnel * 1.42 + waveCurv * 0.24;
  vec3 glassReflect = skyEnv * reflTint * reflectWeight;

  // Razor-sharp wet-glass studio speculars
  vec3 L1 = normalize(vec3(2.8, 6.2, 3.4));
  vec3 L2 = normalize(vec3(-3.8, 4.4, -2.8));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float specTight1 = pow(max(dot(Nglass, H1), 0.0), 210.0);
  float specMid1   = pow(max(dot(Nglass, H1), 0.0), 46.0) * 0.10;
  float specTight2 = pow(max(dot(Nglass, H2), 0.0), 135.0);
  vec3 goldMetalTint = mix(uKeyLightColor, vec3(1.0, 0.84, 0.40), clamp(uReagentStyle.y * 0.75 + fever * 0.55, 0.0, 1.0));
  vec3 studioSpec =
    goldMetalTint * (specTight1 * (0.98 + uReagentStyle.y * 0.45 + fever * 0.35) + specMid1) +
    uRimLightColor * (specTight2 * 0.48);

  // Subtle golden optical glint under active stylus touch
  if (uTouchPos.z > 0.01) {
    float dTouch = length(vArenaPos - uTouchPos.xy);
    float glint = exp(-dTouch * dTouch * 86.0) * uTouchPos.z;
    float ring = exp(-sq((dTouch - 0.085) / 0.015)) * uTouchPos.z;
    filmCol += vec3(1.0, 0.84, 0.46) * (glint * 0.24 + ring * 0.30);
  }

  float naturalVoid = 1.0 - smoothstep(9.0, 20.0, thickNm);
  voidCut = max(voidCut, naturalVoid * 0.96);

  // Glossy wet inner-bezel meniscus highlight + PRISM ZONE / Resonance fire
  float edgeMeniscus = smoothstep(-0.074, -0.002, sdf);
  float razorBezelLip = exp(-sq((sdf + 0.014) / 0.011));
  vec2 radNorm2 = vArenaPos / max(0.001, radial);
  vec3 meniscusN = normalize(vec3(-radNorm2.x * 0.65, 0.76, radNorm2.y * 0.65));
  float meniscusSpec = pow(max(dot(meniscusN, H1), 0.0), 36.0) * 0.72 +
                       pow(max(dot(meniscusN, H2), 0.0), 26.0) * 0.45;
  float dangerPulse = 0.65 + 0.35 * sin(uTime * 13.0);
  float resAng = atan(vArenaPos.y, vArenaPos.x);
  float resWave = 0.65 + 0.35 * sin(resAng * 6.0 - uTime * (4.5 + fever * 7.0));
  vec3 zoneFire = mix(
    vec3(1.04, 0.80, 0.30),
    vec3(0.76, 0.56, 1.05),
    0.5 + 0.5 * sin(resAng * 3.0 + uTime * 4.5)
  );
  vec3 baseRimTint = mix(mix(uSkyHorizon, vec3(0.45, 0.56, 0.72), 0.5), zoneFire, clamp(uResonance * 0.55 + fever * 0.90, 0.0, 1.0));
  vec3 rimTint = mix(baseRimTint, vec3(1.18, 0.14, 0.12), uRimDanger);
  vec3 wetLipSpec = mix(vec3(0.92, 0.95, 1.0), uKeyLightColor, 0.35) * razorBezelLip * (0.36 + meniscusSpec * 0.85);
  // Monumental Specular Crown Resonance strictly hugging the outer meniscus during Boss climaxes, Audio Beats & Prism Zone
  // (keeps central 85% crystal-clear so deep jewel enemies remain 100% readable!)
  float bossClimax = clamp(step(0.01, abs(uBossDome.w)) * 0.45 + fever * 0.90 + uResonance * 0.35 + uBeatPulse * 0.42, 0.0, 1.0);
  float crownStanding = pow(max(0.0, 0.5 + 0.5 * cos(resAng * 12.0 - uTime * (3.2 + fever * 5.5))), 3.0);
  vec3 crownResonance = mix(uKeyLightColor, zoneFire, 0.55 + fever * 0.35) *
                        razorBezelLip * (0.18 + crownStanding * 0.65) * bossClimax;
  vec3 zoneRim = zoneFire * edgeMeniscus * resWave * (uResonance * 0.26 + fever * 0.85);
  vec3 rimHighlight = rimTint * edgeMeniscus * (0.16 + uRimDanger * 0.85 * dangerPulse) +
                      wetLipSpec * (1.0 - uRimDanger * 0.5) +
                      (zoneRim + crownResonance) * (1.0 - uRimDanger * 0.65);

  // Rich molten champagne-gold & royal amethyst crest gleam STRICTLY on steep 3D waves during PRISM ZONE
  // (zero flat additive white floor across calm interior!)
  float crestGleam = pow(clamp(abs(waveH) * 1.35 + waveCurv * 0.55, 0.0, 1.0), 1.75);
  vec3 richZoneCrest = mix(vec3(0.98, 0.68, 0.18), vec3(0.56, 0.24, 0.92), 0.5 + 0.5 * sin(resAng * 3.0 - uTime * 4.2));
  vec3 zoneCrest = richZoneCrest * crestGleam * 0.36 * fever * (1.0 - voidCut);

  // Smooth 0.72s World-Shift luminous prismatic sheen curtain sweeping radially across the glass!
  vec3 shiftBloom = vec3(0.0);
  if (uWorldShift > 0.005) {
    float shiftProgress = 1.0 - uWorldShift;
    float shiftWave = exp(-sq((radial - shiftProgress * 1.18) / 0.19));
    float shiftEnv = sin(uWorldShift * 3.14159265);
    vec3 worldTint = mix(vec3(0.98, 0.82, 0.44), uSkyHorizon * 1.05, 0.48);
    shiftBloom = worldTint * (shiftWave * 0.62 + 0.08) * shiftEnv * (1.0 - voidCut * 0.7);
  }

  vec3 normalRgb =
    filmCol +
    (glassReflect + studioSpec) * (1.0 - voidCut * 0.94) +
    rimHighlight +
    zoneCrest +
    shiftBloom;

  // Discipline peak HDR so UnrealBloom kisses skylight glints, Prism Zone fire & tear beads cleanly without whiteout
  float maxComp = max(normalRgb.r, max(normalRgb.g, normalRgb.b));
  float hdrCap = 1.14 + fever * 0.08;
  if (maxComp > hdrCap) {
    normalRgb *= (hdrCap / maxComp);
  }

  vec3 pitchObsidian = vec3(0.0004, 0.0004, 0.0014);
  vec3 finalRgb = mix(normalRgb, pitchObsidian, voidCut * 0.99);

  rimSpecGlow = min(rimSpecGlow, vec3(1.38, 1.42, 1.50));
  finalRgb += rimSpecGlow;
  finalRgb += vec3(0.36, 0.42, 0.64) * uHitstopFlash * 0.22;

  // Serene optical glass translucency (0.48..0.72 calm interior -> 0.82 on bright Fresnel edges)
  // preserves submerged -1.85m astrolabe depth even during intense PRISM ZONE cascades!
  float specLuma = clamp(length(glassReflect + studioSpec) * 0.42 + activity * 0.16, 0.0, 0.36);
  float alpha = mix(
    0.48,
    0.78,
    clamp(glassFresnel * 0.70 + smoothstep(120.0, 480.0, thickNm) * 0.12 + specLuma, 0.0, 1.0)
  );
  float metastableOnly = max(0.0, voidCut - rupturedOpen);
  alpha = mix(alpha, 0.82, metastableOnly);
  // Ruptured open-air tears punch a CRYSTAL-CLEAR WINDOW (0.10) straight into the deep illuminated 3D well!
  alpha = mix(alpha, 0.10 + rimDarkShadow * 0.48, rupturedOpen);
  alpha = max(alpha, clamp(length(rimSpecGlow) * 0.88 + rimBevelWeight * 0.55, 0.0, 0.96));

  float sdfAA = max(0.0025, fwidth(sdf) * 1.25);
  alpha *= smoothstep(sdfAA, -sdfAA * 2.2, sdf);

  gl_FragColor = vec4(finalRgb, alpha);
}
`;function Xo(g){const e=Array.from({length:6},()=>new te(0,0,0,0));return new H({vertexShader:Ko,fragmentShader:Yo,transparent:!0,depthWrite:!1,side:J,uniforms:{uOpticalTex:{value:g},uFluidTex:{value:g},uTexelSize:{value:new ae(1/256,1/256)},uTime:{value:0},uArenaRadius:{value:2.6},uCatenoidCurvature:{value:0},uIsCatenoidFrame:{value:0},uBossDome:{value:new te(0,0,0,0)},uFrameShape:{value:0},uActIndex:{value:1},uSkyTop:{value:new I("#1c6b9c")},uSkyHorizon:{value:new I("#f4d29b")},uHoles:{value:e},uHoleCount:{value:0},uSpectralShift:{value:0},uSaturationBoost:{value:1.04},uKeyLightColor:{value:new I("#fff2de")},uRimLightColor:{value:new I("#86b0f5")},uRimDanger:{value:0},uHitstopFlash:{value:0},uResonance:{value:0},uOverdrive:{value:0},uZoneActive:{value:0},uWorldShift:{value:0},uReagentStyle:{value:new te(0,0,0,0)},uFocalSpot:{value:new te(0,0,.24,0)},uBubblePos:{value:new te(0,0,.22,0)},uLassoGlow:{value:new te(0,0,.22,0)},uThermalRing:{value:new te(0,0,0,0)},uSplitBridge:{value:0},uAudioBass:{value:0},uBeatPulse:{value:0},uVortexSpin:{value:0},uRivalPos:{value:new te(0,0,.14,0)},uTouchPos:{value:new Z(0,0,0)}}})}const Qo=`
precision highp float;

varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Jo=`
precision highp float;

uniform sampler2D uOpticalTex;
uniform vec2 uTexelSize;
uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform float uHasAlbedo;
uniform float uHasNormal;
uniform float uTime;
uniform float uArenaRadius;
uniform int uFrameShape; // 0=circle, 1=hex, 2=crown, 3=split, 4=catenoid, 5=crucible
uniform int uActIndex;   // 1=Solar, 2=Monsoon, 3=Borealis, 4=Vermilion, 5=Eclipse
uniform vec3 uSkyTop;
uniform vec3 uSkyHorizon;
uniform vec3 uFloorTint;
uniform vec3 uKeyLightColor;
uniform vec3 uRimLightColor;
uniform float uSpectralShift;
uniform float uOverdrive;
uniform float uZoneActive;
uniform float uAudioBass;
uniform float uBeatPulse;
uniform float uVortexSpin; // 0..1 Boss 5 Phase 3 deep-basin relativistic caustic vortex swirl
uniform float uSplitBridge; // 0..1 Twin-Vessel dual condenser lenses (also auto-active on uFrameShape == 3)
uniform vec4 uLassoGlow; // (cx, cy, radius, strength01) projected golden tension caustic beneath closing lasso
uniform vec4 uThermalRing; // (radius, intensity, inhalingFlag, 0) Boss 3 deep-basin thermal illumination
uniform vec4 uFocalSpot; // (fx, fy, radius, active01) projected onto deep -1.85m condenser basin!

varying vec2 vUv;
varying vec3 vWorldPos;

float sq(float x) {
  return x * x;
}

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// Refined pearlescent 3-channel Airy spectrum for refracted caustics
vec3 causticSpectrum(float rNm, float gNm, float bNm) {
  vec3 opd = 2.666 * vec3(rNm, gNm, bNm) + uSpectralShift;
  vec3 s = sin((3.14159265 * opd) / vec3(628.0, 532.0, 452.0));
  vec3 airy = s * s;
  // Pearlescent gallery jewel balance (luminous champagne / aqua / amethyst, zero acid neon!)
  float l = dot(airy, vec3(0.299, 0.587, 0.114));
  vec3 pearl = mix(vec3(l), airy, 0.88);
  return clamp(pearl * vec3(1.04, 0.96, 1.08), 0.0, 1.15);
}

// High-resolution Jacobian curvature focusing + chromatic dispersion from uOpticalTex
vec3 sampleRefractedCaustics(vec2 arenaPos) {
  vec2 fuv = arenaPos * 0.5 + 0.5;
  if (fuv.x <= 0.005 || fuv.x >= 0.995 || fuv.y <= 0.005 || fuv.y >= 0.995) {
    return vec3(0.0);
  }

  // Multi-scale stencil using uTexelSize so caustic filaments stay razor-crisp on 256 & 512 FBOs
  vec2 e1 = uTexelSize * 1.5;
  vec2 e2 = uTexelSize * 3.5;

  vec4 c0 = texture2D(uOpticalTex, fuv);
  float hL1 = texture2D(uOpticalTex, clamp(fuv - vec2(e1.x, 0.0), 0.004, 0.996)).g;
  float hR1 = texture2D(uOpticalTex, clamp(fuv + vec2(e1.x, 0.0), 0.004, 0.996)).g;
  float hD1 = texture2D(uOpticalTex, clamp(fuv - vec2(0.0, e1.y), 0.004, 0.996)).g;
  float hU1 = texture2D(uOpticalTex, clamp(fuv + vec2(0.0, e1.y), 0.004, 0.996)).g;

  float hL2 = texture2D(uOpticalTex, clamp(fuv - vec2(e2.x, 0.0), 0.004, 0.996)).g;
  float hR2 = texture2D(uOpticalTex, clamp(fuv + vec2(e2.x, 0.0), 0.004, 0.996)).g;
  float hD2 = texture2D(uOpticalTex, clamp(fuv - vec2(0.0, e2.y), 0.004, 0.996)).g;
  float hU2 = texture2D(uOpticalTex, clamp(fuv + vec2(0.0, e2.y), 0.004, 0.996)).g;

  // Fine & medium wave slope + curvature focusing (convex crests converge rays into bright needles!)
  vec2 gradFine = vec2(hR1 - hL1, hU1 - hD1) * (255.0 / 127.0) * 0.5;
  vec2 gradBroad = vec2(hR2 - hL2, hU2 - hD2) * (255.0 / 127.0) * 0.5;
  vec2 grad = gradFine * 0.65 + gradBroad * 0.35;

  float lapFine = (hL1 + hR1 + hD1 + hU1) - 4.0 * c0.g;
  float lapBroad = (hL2 + hR2 + hD2 + hU2) - 4.0 * c0.g;
  // Positive convergence spikes form razor-crisp optical caustic lines
  float converge = max(0.0, -(lapFine * 22.0 + lapBroad * 12.0));
  float ridgeFocus = clamp(pow(converge, 1.35) * 0.95 + length(grad) * 6.5, 0.0, 2.2);

  // Chromatic dispersion: R, G, B rays refract at slightly different offsets along wave normal
  vec2 dispOff = grad * 0.095 + vec2(0.004, -0.003);
  vec4 sR = texture2D(uOpticalTex, clamp(fuv + dispOff * 1.15, 0.004, 0.996));
  vec4 sG = c0;
  vec4 sB = texture2D(uOpticalTex, clamp(fuv - dispOff * 1.15, 0.004, 0.996));

  vec3 prism = causticSpectrum(sR.r * 700.0, sG.r * 700.0, sB.r * 700.0);

  // Fine refractive caustic micro-web advected by live GPU capillary gradients
  vec2 refractP = arenaPos * 5.2 + grad * 9.5;
  float w1 = vnoise(refractP + vec2(uTime * 0.22, -uTime * 0.16));
  float w2 = vnoise(refractP * 1.85 - grad * 7.0 + vec2(-uTime * 0.26, uTime * 0.19));
  float sharpFilament = pow(clamp(1.0 - abs(w1 - w2) * 4.2, 0.0, 1.0), 4.0);

  // Razor-bright meniscus caustic ring around ruptured Newton Black tear edges
  float aL = texture2D(uOpticalTex, clamp(fuv - vec2(e2.x, 0.0), 0.004, 0.996)).a;
  float aR = texture2D(uOpticalTex, clamp(fuv + vec2(e2.x, 0.0), 0.004, 0.996)).a;
  float aD = texture2D(uOpticalTex, clamp(fuv - vec2(0.0, e2.y), 0.004, 0.996)).a;
  float aU = texture2D(uOpticalTex, clamp(fuv + vec2(0.0, e2.y), 0.004, 0.996)).a;
  float tearEdge = clamp(length(vec2(aR - aL, aU - aD)) * 2.8, 0.0, 1.0);
  float tearInside = 1.0 - c0.a;

  // Direct conservatory skylight shaft passing cleanly through open Newton Black tears
  vec3 tearRimCaustic = mix(uKeyLightColor, prism * 1.25, 0.55) * tearEdge * 1.15;
  vec3 directShaft = mix(uRimLightColor, uKeyLightColor, 0.65) * tearInside * 0.22;

  // Full-membrane chromatic dispersion shockwave projected onto the deep -1.85m condenser basin
  // (disciplined cap so PRISM ZONE keeps rich golden-sapphire depth instead of bleaching white!)
  vec3 dispShock = vec3(sR.b, sG.b, sB.b) * prism;
  float shockFront = clamp(length(vec2(sR.b - sB.b, sG.b - c0.b)) * 3.5, 0.0, 1.0);
  vec3 surfCaustic = min(vec3(0.55), prism * c0.b * 0.38 + dispShock * (0.35 + shockFront * 0.62));

  float filmTrans = smoothstep(0.02, 0.12, c0.r) * c0.a;
  return prism * (0.12 + ridgeFocus * 0.52 + sharpFilament * 0.44) * filmTrans +
         tearRimCaustic +
         directShaft +
         surfCaustic;
}

float frameApertureDist(vec2 p, int shape) {
  if (shape == 1) {
    // Matches chamber_hex.glb apothem (0.91365) so zero caustic leaks past flat hex sides!
    vec2 a = abs(p);
    return max(a.y, a.x * 0.8660254 + a.y * 0.5) / 0.895;
  }
  if (shape == 2) {
    float ang = atan(-p.y, p.x);
    float lim = 0.99 + 0.042 * cos(8.0 * ang);
    return length(p) / lim;
  }
  return length(p);
}

void main() {
  // Project world XZ strictly inside the suspended optical aperture basin (y = -1.85m).
  // Discard outside r > 0.985 immediately so zero dark floor pixels ever peek beneath the vessel's lower bevel!
  vec2 arenaPos = vec2(vWorldPos.x, -vWorldPos.z) / (uArenaRadius * 1.01);
  float r = frameApertureDist(arenaPos, uFrameShape);
  if (r > 0.985) discard;
  float distM = length(vWorldPos.xz);

  // ===========================================================================
  // Honed Cool Obsidian-Slate Optical Conservatory Workbench Base
  // ===========================================================================
  vec2 tileUv = vWorldPos.xz * 0.24;
  float fineGrain =
    vnoise(tileUv * 16.0) * 0.50 +
    vnoise(tileUv * 38.0) * 0.30 +
    vnoise(tileUv * 84.0) * 0.20;

  // Act-Matched Illuminated Deep Optical Condenser Basin at y = -1.85m!
  // Looking DOWN through the translucent soap film reveals each Act's distinct sunken sanctuary!
  float splitAmt = clamp(max(uSplitBridge, uFrameShape == 3 ? 1.0 : 0.0), 0.0, 1.0);
  vec3 actWellTint = mix(uSkyTop * 0.14, uSkyHorizon * 0.12, 0.45);
  if (uActIndex == 5) {
    actWellTint = vec3(0.008, 0.009, 0.018);
  }
  vec3 coolSlate = mix(vec3(0.018, 0.024, 0.038), uFloorTint * vec3(0.58, 0.68, 0.86), 0.36);
  float wellMask = 1.0 - smoothstep(0.68, 1.02, r);
  float centerLens = exp(-r * r * 3.0);

  // Twin-Basin Dual Condenser Lenses on Split-Film Chambers (Left -0.46, Right +0.46)
  vec2 leftRel = arenaPos - vec2(-0.46, 0.0);
  vec2 rightRel = arenaPos - vec2(0.46, 0.0);
  float dLeft = length(leftRel);
  float dRight = length(rightRel);
  float dualLensGlow = (exp(-dLeft * dLeft * 8.8) + exp(-dRight * dRight * 8.8)) * 0.92;
  float bridgeDividerShadow = exp(-sq(arenaPos.x / 0.095)) * (1.0 - smoothstep(0.84, 0.99, abs(arenaPos.y)));
  float lensCore = mix(centerLens, dualLensGlow * (1.0 - bridgeDividerShadow * 0.72), splitAmt);

  vec3 condenserWell = mix(
    coolSlate,
    actWellTint + uKeyLightColor * (0.042 + lensCore * 0.078),
    wellMask
  );
  // Subtle warm-gold vs cool-sapphire dual optical lens tint on twin basins!
  if (splitAmt > 0.01) {
    vec3 twinLensTint =
      mix(uKeyLightColor, vec3(0.98, 0.76, 0.34), 0.45) * exp(-dLeft * dLeft * 11.0) * 0.085 +
      mix(uRimLightColor, vec3(0.42, 0.78, 1.04), 0.45) * exp(-dRight * dRight * 11.0) * 0.085;
    condenserWell += twinLensTint * wellMask * splitAmt;
    condenserWell *= (1.0 - bridgeDividerShadow * 0.42 * splitAmt);
  }
  vec3 slateBase = condenserWell * (0.78 + fineGrain * 0.34);

  if (uHasAlbedo > 0.5) {
    vec3 texCol = texture2D(uAlbedoMap, fract(tileUv)).rgb;
    float texLuma = dot(texCol, vec3(0.299, 0.587, 0.114));
    vec3 honedStone = mix(vec3(texLuma), texCol, 0.30) * vec3(0.76, 0.86, 1.04);
    slateBase = mix(slateBase, honedStone * 0.12 + condenserWell * 0.62, 0.42);
  }

  // Submerged precision brass/titanium condenser reticle rings inside the deep 3D basin!
  // Viewed in real 3D parallax 1.85m beneath the translucent soap film!
  float ang = atan(vWorldPos.z, vWorldPos.x);
  float singleFade = 1.0 - splitAmt * 0.82;
  float subRingA = smoothstep(0.024, 0.003, abs(distM - uArenaRadius * 0.38)) * wellMask * singleFade;
  float subRingB = smoothstep(0.022, 0.003, abs(distM - uArenaRadius * 0.68)) * wellMask * singleFade;
  float subTicks = smoothstep(0.010, 0.0, abs(sin(ang * 18.0))) *
                   smoothstep(uArenaRadius * 0.62, uArenaRadius * 0.66, distM) *
                   smoothstep(uArenaRadius * 0.74, uArenaRadius * 0.70, distM) * wellMask * singleFade;
  float subCross = smoothstep(0.008, 0.0, abs(sin(ang * 2.0))) *
                   smoothstep(uArenaRadius * 0.88, uArenaRadius * 0.36, distM) *
                   smoothstep(uArenaRadius * 0.14, uArenaRadius * 0.22, distM) * wellMask * singleFade;

  // Dual counter-rotating mini astrolabe condenser rings on Split-Film chambers!
  float twinRings = 0.0;
  float twinTicks = 0.0;
  if (splitAmt > 0.01) {
    float angL = atan(leftRel.y, leftRel.x) + uTime * 0.22;
    float angR = atan(rightRel.y, rightRel.x) - uTime * 0.22;
    float lOuter = smoothstep(0.016, 0.002, abs(dLeft - 0.36));
    float lInner = smoothstep(0.014, 0.002, abs(dLeft - 0.21));
    float rOuter = smoothstep(0.016, 0.002, abs(dRight - 0.36));
    float rInner = smoothstep(0.014, 0.002, abs(dRight - 0.21));
    float lTick = smoothstep(0.014, 0.0, abs(sin(angL * 12.0))) *
                  smoothstep(0.31, 0.34, dLeft) * smoothstep(0.41, 0.38, dLeft);
    float rTick = smoothstep(0.014, 0.0, abs(sin(angR * 12.0))) *
                  smoothstep(0.31, 0.34, dRight) * smoothstep(0.41, 0.38, dRight);
    float bridgeRail = smoothstep(0.014, 0.002, abs(abs(arenaPos.x) - 0.072)) *
                       (1.0 - smoothstep(0.76, 0.94, abs(arenaPos.y)));
    twinRings = (lOuter + lInner * 0.85 + rOuter + rInner * 0.85 + bridgeRail * 0.72) * wellMask * splitAmt;
    twinTicks = (lTick + rTick) * wellMask * splitAmt;
  }

  float rTrack1 = smoothstep(0.022, 0.002, abs(distM - uArenaRadius * 1.18));
  float rTrack2 = smoothstep(0.018, 0.002, abs(distM - uArenaRadius * 1.54));
  float rTrack3 = smoothstep(0.015, 0.002, abs(distM - uArenaRadius * 1.98));

  float tickZone = smoothstep(uArenaRadius * 1.20, uArenaRadius * 1.24, distM) *
                   smoothstep(uArenaRadius * 1.36, uArenaRadius * 1.32, distM);
  float majorTicks = smoothstep(0.012, 0.0, abs(sin(ang * 12.0))) * tickZone;
  float minorTicks = smoothstep(0.008, 0.0, abs(sin(ang * 36.0))) *
                     smoothstep(uArenaRadius * 1.20, uArenaRadius * 1.23, distM) *
                     smoothstep(uArenaRadius * 1.29, uArenaRadius * 1.26, distM);

  float cardinals = smoothstep(0.007, 0.0, abs(sin(ang * 2.0))) *
                    smoothstep(uArenaRadius * 2.04, uArenaRadius * 1.18, distM) *
                    smoothstep(uArenaRadius * 1.14, uArenaRadius * 1.20, distM);

  vec3 satinTitanium = vec3(0.22, 0.26, 0.34);
  vec3 warmChampagne = vec3(0.46, 0.36, 0.22);
  vec3 inlayCol =
    warmChampagne * (subRingA * 0.55 + subRingB * 0.48 + subTicks * 0.42 + twinRings * 0.58 + twinTicks * 0.46 + rTrack2 * 0.34 + majorTicks * 0.30) +
    satinTitanium * (subCross * 0.32 + rTrack1 * 0.38 + rTrack3 * 0.24 + minorTicks * 0.22 + cardinals * 0.20);

  // Studio directional + honed-slate specular lighting
  vec3 N = vec3(0.0, 1.0, 0.0);
  if (uHasNormal > 0.5) {
    vec3 nm = texture2D(uNormalMap, fract(tileUv)).xyz * 2.0 - 1.0;
    N = normalize(vec3(nm.x * 0.38, 1.0, nm.y * 0.38));
  }
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L1 = normalize(vec3(3.2, 6.8, 3.6));
  vec3 L2 = normalize(vec3(-4.2, 4.6, -3.2));
  vec3 H1 = normalize(L1 + V);

  float ndl = clamp(dot(N, L1) * 0.72 + dot(N, L2) * 0.28, 0.30, 1.0);
  float slateSpec = pow(max(dot(N, H1), 0.0), 42.0) * 0.065;
  float inlaySpec = pow(max(dot(N, H1), 0.0), 76.0) * (subRingA + subRingB + twinRings + rTrack1 + rTrack2 + majorTicks) * 0.32;

  vec3 tableCol = (slateBase + inlayCol) * ndl + uKeyLightColor * (slateSpec + inlaySpec);

  // Soft studio contact shadow cast downward by the suspended machined chamber aperture wall
  float bs = (r - 0.94) / 0.14;
  float bezelShadow = 1.0 - 0.65 * exp(-(bs * bs));
  tableCol *= bezelShadow;

  // ===========================================================================
  // Refracted Pearlescent Rainbow Caustics — Shape-Masked Strictly Inside Deep Basin!
  // Shimmers vividly 1.85m below the translucent liquid film with true 3D parallax!
  // ===========================================================================
  vec3 caustics = vec3(0.0);
  if (r < 0.94) {
    float apertureMask = 1.0 - smoothstep(0.56, 0.91, r);
    if (apertureMask > 0.001) {
      vec2 samplePos = arenaPos;
      if (uVortexSpin > 0.005) {
        float vR = length(arenaPos);
        float swirlAng = uVortexSpin * 1.45 * exp(-vR * 1.9) + uTime * 0.35 * uVortexSpin;
        float cs = cos(swirlAng);
        float sn = sin(swirlAng);
        samplePos = vec2(arenaPos.x * cs - arenaPos.y * sn, arenaPos.x * sn + arenaPos.y * cs);
      }
      caustics += sampleRefractedCaustics(samplePos) * apertureMask;
      if (uVortexSpin > 0.005) {
        float vR = length(arenaPos);
        float arms = pow(max(0.0, 0.5 + 0.5 * sin(ang * 4.0 + vR * 15.0 - uTime * 5.0)), 4.0);
        caustics += vec3(1.08, 0.92, 0.62) * arms * exp(-vR * 1.5) * uVortexSpin * apertureMask * 0.38;
      }
    }
    // Projected golden optical caustic disc directly beneath Act 1's Solar Focal Spot!
    if (uFocalSpot.w > 0.01) {
      float fDist = length(arenaPos - uFocalSpot.xy) / max(0.14, uFocalSpot.z);
      float fGlow = exp(-fDist * fDist * 2.2) * uFocalSpot.w * apertureMask;
      caustics += vec3(1.15, 0.84, 0.30) * fGlow * 0.45;
    }
    // Projected golden tension-ring caustic beneath a closing Bubble-Lasso!
    if (uLassoGlow.w > 0.01) {
      float lDist = length(arenaPos - uLassoGlow.xy) / max(0.09, uLassoGlow.z);
      float lRing = exp(-sq((lDist - 0.94) / 0.16)) * uLassoGlow.w * apertureMask;
      caustics += vec3(1.12, 0.84, 0.34) * lRing * 0.42;
    }
    // Projected Boss 3 Glassblower's Lung molten-gold -> icy-cyan thermal ring on deep condenser basin!
    if (uThermalRing.y > 0.01) {
      float tRad = max(0.05, uThermalRing.x);
      float tBand = exp(-sq((r - tRad) / 0.095)) * uThermalRing.y * apertureMask;
      vec3 tCol = uThermalRing.z > 0.5
        ? vec3(0.32, 0.86, 1.18)
        : mix(vec3(1.22, 0.58, 0.16), vec3(0.32, 0.96, 1.18), smoothstep(0.24, 0.80, tRad) * 0.78);
      caustics += tCol * tBand * 0.52;
    }
    // Twin-Basin dual optical condenser caustic halos flanking the central aqueduct bridge!
    if (splitAmt > 0.01) {
      float lLensRing = exp(-sq((dLeft - 0.34) / 0.09));
      float rLensRing = exp(-sq((dRight - 0.34) / 0.09));
      float pulseL = 0.72 + 0.28 * sin(uTime * 2.4 + dLeft * 9.0);
      float pulseR = 0.72 + 0.28 * sin(uTime * 2.4 - dRight * 9.0 + 1.57);
      vec3 twinCaustic =
        mix(uKeyLightColor, vec3(1.06, 0.82, 0.38), 0.5) * lLensRing * pulseL * 0.26 +
        mix(uRimLightColor, vec3(0.46, 0.84, 1.12), 0.5) * rLensRing * pulseR * 0.26;
      caustics = caustics * (1.0 - bridgeDividerShadow * 0.48 * splitAmt) + twinCaustic * apertureMask * splitAmt;
    }
  }

  float fever = max(uOverdrive, uZoneActive);
  // Deepened -1.85m condenser basin perimeter rim glow + sympathetic Audio FFT astrolabe heartbeat
  float basinRimRing = smoothstep(0.66, 0.88, r) * (1.0 - smoothstep(0.90, 0.98, r));
  float rimHarmonic = 0.68 + 0.32 * sin(ang * 8.0 - uTime * (2.6 + fever * 4.5));
  vec3 basinRimCol = mix(uKeyLightColor * 0.55 + uRimLightColor * 0.45, vec3(1.18, 0.90, 0.38), clamp(fever * 0.72 + uBeatPulse * 0.35, 0.0, 1.0));
  vec3 climaxRimGlow = basinRimCol * basinRimRing * rimHarmonic * (0.12 + fever * 0.44 + uBeatPulse * 0.24);

  // Subtle musical beat shimmer pulsing along submerged astrolabe condenser rings
  vec3 audioAstrolabeGlow = mix(uKeyLightColor, vec3(0.76, 0.90, 1.12), 0.45) *
                            (subRingA + subRingB + twinRings * 0.85) * (uAudioBass * 0.16 + uBeatPulse * 0.26);

  float tableFalloff = smoothstep(13.5, 2.6, distM);
  vec3 conservatoryAmbient = mix(vec3(0.010, 0.014, 0.024), uSkyTop * 0.08, 0.45);
  vec3 zoneGoldBoost = mix(vec3(1.0), vec3(1.16, 0.96, 0.56), uZoneActive * 0.55);
  float causticGain = 0.92 + fever * 0.42 + uAudioBass * 0.16 + uBeatPulse * 0.18;
  vec3 col = mix(conservatoryAmbient, tableCol + climaxRimGlow + audioAstrolabeGlow + min(vec3(0.95), caustics * zoneGoldBoost * causticGain), tableFalloff);

  gl_FragColor = vec4(col, 1.0);
}
`;function en(g){return new H({vertexShader:Qo,fragmentShader:Jo,uniforms:{uOpticalTex:{value:g},uFluidTex:{value:g},uTexelSize:{value:new ae(1/256,1/256)},uAlbedoMap:{value:null},uNormalMap:{value:null},uHasAlbedo:{value:0},uHasNormal:{value:0},uTime:{value:0},uArenaRadius:{value:2.6},uFrameShape:{value:0},uActIndex:{value:1},uSkyTop:{value:new I("#1c6b9c")},uSkyHorizon:{value:new I("#f4d29b")},uFloorTint:{value:new I("#131926")},uKeyLightColor:{value:new I("#fff1dc")},uRimLightColor:{value:new I("#7ca8ff")},uSpectralShift:{value:0},uOverdrive:{value:0},uZoneActive:{value:0},uAudioBass:{value:0},uBeatPulse:{value:0},uVortexSpin:{value:0},uSplitBridge:{value:0},uLassoGlow:{value:new te(0,0,.22,0)},uThermalRing:{value:new te(0,0,0,0)},uFocalSpot:{value:new te(0,0,.24,0)}}})}const tn={BASE_URL:"/newton-black/"},B=2.6,We=-1.85,ke=360,sn=12,an=10,bt=96,Is=10,Ie=48,Ls=8,Ds=6,Pe=28,Os=6,Gs=6,Nt=["boss_broodmother","boss_helios","boss_lung","boss_sovereign","boss_absolute_zero"],Hs=[{scale:.92,centerY:.733},{scale:.94,centerY:.78},{scale:1.06,centerY:.8},{scale:.9,centerY:.916},{scale:.9,centerY:.92}],on={circle:0,hex:1,crown:2,split:3,catenoid:4,crucible:5},nn={capillary_spider:"enemy_spider",meniscus_leech:"enemy_leech",prism_sentinel:"enemy_sentinel",rival_skimmer:"enemy_skimmer",thermal_mite:"enemy_mite",wave_manta:"enemy_manta",manta:"enemy_manta",silk_weaver:"enemy_weaver",weaver:"enemy_weaver",dew_mimic:"enemy_mimic",mimic:"enemy_mimic"},rn=["chamber_circle","chamber_hex","chamber_crown","chamber_split","chamber_catenoid","chamber_crucible","tension_pin","cathedral_vault","rotating_arm","dew_orb","enemy_spider","enemy_leech","enemy_sentinel","enemy_skimmer","enemy_mite","enemy_manta","enemy_weaver","enemy_mimic","boss_broodmother","boss_helios","boss_lung","boss_sovereign","boss_absolute_zero"],Ns={act_1_copper:1,act_2_prismatic:2,act_3_cryoglass:3,act_4_catenoid:4,act_5_obsidian:5},Fs={1:{bezelColor:"#e4d6be",bezelEmissive:"#1e1608",bezelMetalness:.24,bezelRoughness:.34,hullColor:"#ccbba0",hullMetalness:.22,hullRoughness:.42,trimColor:"#e6b85a",trimEmissive:"#422c08",trimEmissiveIntensity:.08,crownColor:"#dcd2c0",glassColor:"#164568",underLight:"#ffd284",floorTint:"#14263b",skyTopFallback:"#1a689e",skyHorizonFallback:"#f5d29a",keyLightFallback:"#fff0d4",rimLightFallback:"#7cc6f5",fogFallback:"#ebd0a2"},2:{bezelColor:"#3b7b74",bezelEmissive:"#081e1c",bezelMetalness:.7,bezelRoughness:.36,hullColor:"#244d4c",hullMetalness:.68,hullRoughness:.4,trimColor:"#eb9648",trimEmissive:"#5a2a06",trimEmissiveIntensity:.14,crownColor:"#486e74",glassColor:"#102846",underLight:"#ff9a46",floorTint:"#101d32",skyTopFallback:"#141e44",skyHorizonFallback:"#425684",keyLightFallback:"#ffd8a4",rimLightFallback:"#74a8f0",fogFallback:"#28385c"},3:{bezelColor:"#7edcf6",bezelEmissive:"#124a64",bezelMetalness:.24,bezelRoughness:.14,hullColor:"#367ba4",hullMetalness:.3,hullRoughness:.2,trimColor:"#ddeaf7",trimEmissive:"#1e4e68",trimEmissiveIntensity:.12,crownColor:"#b8dcf0",glassColor:"#0c384e",underLight:"#46f2c8",floorTint:"#0b2234",skyTopFallback:"#081b30",skyHorizonFallback:"#227282",keyLightFallback:"#d8f6ff",rimLightFallback:"#4af0c4",fogFallback:"#163c52"},4:{bezelColor:"#d47f66",bezelEmissive:"#28100a",bezelMetalness:.2,bezelRoughness:.42,hullColor:"#a45846",hullMetalness:.22,hullRoughness:.46,trimColor:"#f5be66",trimEmissive:"#58280a",trimEmissiveIntensity:.1,crownColor:"#dfb098",glassColor:"#361c38",underLight:"#ff9468",floorTint:"#261428",skyTopFallback:"#48245c",skyHorizonFallback:"#f48e66",keyLightFallback:"#ffe0c0",rimLightFallback:"#f282a4",fogFallback:"#d47e68"},5:{bezelColor:"#0b0e18",bezelEmissive:"#080b18",bezelMetalness:.94,bezelRoughness:.12,hullColor:"#070912",hullMetalness:.92,hullRoughness:.16,trimColor:"#fff2d0",trimEmissive:"#ffd886",trimEmissiveIntensity:.28,crownColor:"#1b2030",glassColor:"#080a1c",underLight:"#b8c4ff",floorTint:"#0a0d1a",skyTopFallback:"#050712",skyHorizonFallback:"#282644",keyLightFallback:"#fff6e4",rimLightFallback:"#9cb0ff",fogFallback:"#101222"}},Fe={capillary_spider:{bodyHex:"#a80d30",bodyEmissive:"#380310",bodyMetalness:.34,bodyRoughness:.14,limbHex:"#3b0614",limbMetalness:.72,limbRoughness:.2,trimHex:"#ffd876"},meniscus_leech:{bodyHex:"#cc430c",bodyEmissive:"#3d1202",bodyMetalness:.7,bodyRoughness:.16,limbHex:"#220c05",limbMetalness:.8,limbRoughness:.22,trimHex:"#ffd668"},prism_sentinel:{bodyHex:"#103cb8",bodyEmissive:"#051446",bodyMetalness:.56,bodyRoughness:.14,limbHex:"#0a194d",limbMetalness:.84,limbRoughness:.18,trimHex:"#eaf6ff"},rival_skimmer:{bodyHex:"#191626",bodyEmissive:"#080612",bodyMetalness:.94,bodyRoughness:.12,limbHex:"#ffd269",limbMetalness:.96,limbRoughness:.14,trimHex:"#fff0c2"},thermal_mite:{bodyHex:"#0a7052",bodyEmissive:"#02261b",bodyMetalness:.42,bodyRoughness:.15,limbHex:"#06261d",limbMetalness:.72,limbRoughness:.22,trimHex:"#ffd264"},wave_manta:{bodyHex:"#0f3cc4",bodyEmissive:"#051854",bodyMetalness:.6,bodyRoughness:.14,limbHex:"#ffd868",limbMetalness:.95,limbRoughness:.14,trimHex:"#fff0bc"},silk_weaver:{bodyHex:"#0a7554",bodyEmissive:"#03291d",bodyMetalness:.45,bodyRoughness:.15,limbHex:"#ffd466",limbMetalness:.94,limbRoughness:.16,trimHex:"#ffebaa"},dew_mimic:{bodyHex:"#f2c458",bodyEmissive:"#422c06",bodyMetalness:.94,bodyRoughness:.14,limbHex:"#c90e38",limbMetalness:.48,limbRoughness:.12,trimHex:"#ffe696"}};Fe.manta=Fe.wave_manta;Fe.weaver=Fe.silk_weaver;Fe.mimic=Fe.dew_mimic;const zs={theme_copper_atelier:{bgFog:"#0a0e16",keyLight:"#ffebd0",rimLight:"#7cb2f2",hemiSky:"#9ebce0",hemiGround:"#101520",bezelColor:"#5c6678",bezelEmissive:"#060a12",trimColor:"#c2a274",floorTint:"#0e1420",workbenchSlate:"#181e2a",workbenchTitanium:"#404b5e",workbenchChampagne:"#8c7656",condenserGlass:"#0e1b2d"},theme_murano_glass:{bgFog:"#071224",keyLight:"#dff2ff",rimLight:"#84c4ff",hemiSky:"#9cc8f0",hemiGround:"#0c182c",bezelColor:"#3a70a8",bezelEmissive:"#081830",trimColor:"#a2b8d0",floorTint:"#0c1a30",workbenchSlate:"#132238",workbenchTitanium:"#3b5472",workbenchChampagne:"#7c96b4",condenserGlass:"#0f2844"},theme_kyoto_kintsugi:{bgFog:"#0c0e14",keyLight:"#ffefd4",rimLight:"#8ca6d6",hemiSky:"#a2b0cc",hemiGround:"#11141c",bezelColor:"#242936",bezelEmissive:"#0c0906",trimColor:"#d2ac5e",floorTint:"#11151e",workbenchSlate:"#171b26",workbenchTitanium:"#42495a",workbenchChampagne:"#9a8048",condenserGlass:"#121f30"},theme_obsidian_observatory:{bgFog:"#070a14",keyLight:"#e4e9ff",rimLight:"#66ccff",hemiSky:"#90a4d8",hemiGround:"#0c1020",bezelColor:"#4c5874",bezelEmissive:"#0a0d1e",trimColor:"#96a8cc",floorTint:"#0c1020",workbenchSlate:"#13182b",workbenchTitanium:"#3e4a69",workbenchChampagne:"#7d8eb4",condenserGlass:"#0e1e36"}},Vs={capillary_spider:{deep:"#4a0616",edge:"#ff325e"},meniscus_leech:{deep:"#3c1404",edge:"#ffae28"},prism_sentinel:{deep:"#062654",edge:"#28ebff"},rival_skimmer:{deep:"#320642",edge:"#ff56ec"},thermal_mite:{deep:"#042e20",edge:"#2effb4"},wave_manta:{deep:"#05245c",edge:"#38f2ff"},manta:{deep:"#05245c",edge:"#38f2ff"},silk_weaver:{deep:"#063220",edge:"#ffe468"},weaver:{deep:"#063220",edge:"#ffe468"},dew_mimic:{deep:"#420412",edge:"#ff2e58"},mimic:{deep:"#420412",edge:"#ff2e58"}},Ue={boss_broodmother:{deep:"#24030c",edge:"#ff2e58"},boss_helios:{deep:"#240f02",edge:"#ffb42b"},boss_lung:{deep:"#2b0802",edge:"#ff521a"},boss_sovereign:{deep:"#16042e",edge:"#c068ff"},boss_absolute_zero:{deep:"#020208",edge:"#ffe6b0"}};function ln(){const g=[0,.24,0],e=[0,-.22,0],t=.105,s=[[t,.02,0],[0,.02,t],[-t,.02,0],[0,.02,-t]],i=[],a=(n,r,l)=>{i.push(n[0],n[1],n[2],r[0],r[1],r[2],l[0],l[1],l[2])};for(let n=0;n<4;n++){const r=s[n],l=s[(n+1)%4];a(g,l,r),a(e,r,l)}const o=new le;return o.setAttribute("position",new Ae(i,3)),o.computeVertexNormals(),o}function cn(){const g=[0,-.44,0],e=[0,.56,0],t=[[.14,.04,0],[0,.08,.09],[-.14,.04,0],[0,.08,-.09]],s=[],i=(o,n,r)=>{s.push(o[0],o[1],o[2],n[0],n[1],n[2],r[0],r[1],r[2])};for(let o=0;o<4;o++){const n=t[o],r=t[(o+1)%4];i(e,r,n),i(g,n,r)}const a=new le;return a.setAttribute("position",new Ae(s,3)),a.computeVertexNormals(),a}function hn(){const g=[[-.58,0,0],[.58,0,0],[.44,.24,.055],[-.44,.24,.055],[.44,.24,-.055],[-.44,.24,-.055],[0,.36,0]],e=[[0,1,2],[0,2,3],[1,0,5],[1,5,4],[3,2,6],[2,4,6],[4,5,6],[5,3,6],[1,4,2],[0,3,5]],t=[];for(const[i,a,o]of e)t.push(...g[i],...g[a],...g[o]);const s=new le;return s.setAttribute("position",new Ae(t,3)),s.computeVertexNormals(),s}const un=`
varying vec3 vLocalPos;
varying vec3 vWorldPos;
void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,dn=`
precision highp float;
uniform float uTime;
uniform float uFlare;
varying vec3 vLocalPos;
varying vec3 vWorldPos;

void main() {
  float r = length(vLocalPos.xz);
  // Radial envelope spanning disk inner edge (0.64) to outer corona feather (1.68)
  float innerFade = smoothstep(0.62, 0.80, r);
  float outerFade = 1.0 - smoothstep(1.18, 1.66, r);
  float band = innerFade * outerFade;
  if (band < 0.005) discard;

  float ang = atan(vLocalPos.z, vLocalPos.x);
  // Relativistic Keplerian spiral plasma filaments whipping faster near the event horizon
  float spiralA = 0.5 + 0.5 * sin(ang * 5.0 - r * 14.0 - uTime * 5.2);
  float spiralB = 0.5 + 0.5 * cos(ang * 9.0 - r * 22.0 - uTime * 7.8);
  float photonRing = exp(-pow((r - 0.78) / 0.085, 2.0));
  float filaments = pow(spiralA * 0.65 + spiralB * 0.35, 1.55);

  vec3 whiteGold = vec3(1.32, 1.24, 1.02);
  vec3 moltenChampagne = vec3(1.18, 0.78, 0.34);
  vec3 uvCorona = vec3(0.54, 0.62, 1.15);

  vec3 col = mix(moltenChampagne, whiteGold, clamp(photonRing * 0.92 + filaments * 0.45, 0.0, 1.0));
  col = mix(col, uvCorona, smoothstep(1.12, 1.58, r) * 0.62);
  col *= (0.72 + filaments * 0.78 + photonRing * 0.95) * (1.0 + uFlare * 0.55);

  float alpha = clamp((band * (0.48 + filaments * 0.44) + photonRing * 0.52) * (0.86 + uFlare * 0.14), 0.0, 0.96);
  gl_FragColor = vec4(col, alpha);
}
`,mn=`
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,pn=`
precision highp float;
uniform float uArenaRadius;
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  // Clip cleanly inside the submerged circular optical condenser basin
  float basinR = length(vWorldPos.xz) / (uArenaRadius * 0.96);
  if (basinR > 1.0) discard;
  float basinFade = 1.0 - smoothstep(0.84, 1.0, basinR);

  vec2 p = vUv * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float soft = exp(-r2 * 3.1) * (1.0 - r2);
  float a = soft * 0.64 * basinFade;
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.006, 0.009, 0.018, a);
}
`,Le=`
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,$e=`
precision highp float;
uniform vec3 uDeepColor;
uniform vec3 uEdgeColor;
uniform float uTime;
uniform float uFlare;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  // Smooth blown-glass dichroic optical lens normal (ZERO chunky low-poly pyramid triangles!)
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.03, 1.0);

  // Physical blown-glass Fresnel & razor-crisp curved studio reflections
  float fresnel = pow(1.0 - NdotV, 2.6);
  vec3 L1 = normalize(vec3(3.6, 7.2, 4.0));
  vec3 L2 = normalize(vec3(-4.2, 5.0, -3.5));
  float specKey = pow(max(dot(N, normalize(L1 + V)), 0.0), 190.0);
  float specRim = pow(max(dot(N, normalize(L2 + V)), 0.0), 90.0);

  // Swirling internal plasma/mercury caustic filament suspended inside pitch-dark blown glass
  float swirl =
    sin(vLocalPos.x * 11.0 + vLocalPos.y * 8.0 + uTime * 2.8) *
    cos(vLocalPos.z * 11.0 - uTime * 2.2) * 0.5 + 0.5;
  float innerCore = pow(swirl, 2.8) * (0.28 + uFlare * 0.65) * smoothstep(0.15, 0.92, NdotV);

  // Subtle chromatic dispersion along the grazing glass rim
  vec3 rainbow = vec3(
    0.58 + 0.42 * sin(NdotV * 7.5 + swirl * 2.0 + uTime * 1.8),
    0.52 + 0.42 * sin(NdotV * 7.5 + swirl * 2.0 + uTime * 1.8 + 2.094),
    0.66 + 0.34 * sin(NdotV * 7.5 + swirl * 2.0 + uTime * 1.8 + 4.188)
  );

  // Abyssal smoked-obsidian glass depth -> glowing internal jewel core -> blazing chromatic rim + pinpoint speculars
  vec3 obsidianGlass = vec3(0.008, 0.010, 0.018);
  vec3 jewelBody = mix(obsidianGlass, uDeepColor, 0.55) + uEdgeColor * innerCore * 0.88;
  vec3 rimFire = mix(uEdgeColor, rainbow, 0.28) * (fresnel * (1.28 + uFlare * 1.05));
  vec3 speculars = vec3(1.0, 0.98, 0.94) * specKey * 1.85 + vec3(0.76, 0.92, 1.0) * specRim * 0.85;

  vec3 col = jewelBody + rimFire + speculars + uEdgeColor * (uFlare * 0.22);
  gl_FragColor = vec4(col, 1.0);
}
`,fn=`
precision highp float;
uniform float uTime;
uniform float uFlare;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  // Smooth sphere normal for true gravitational-lensing Einstein Ring!
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.02, 1.0);

  // Absolute pitch-black event horizon (#000003) swallowing all light in center
  vec3 voidCore = vec3(0.001, 0.0015, 0.004);

  // Blinding razor-crisp silver-white Einstein gravitational lensing ring + faint ultraviolet corona
  float einsteinRing = pow(1.0 - NdotV, 4.2);
  float uvHalo = pow(1.0 - NdotV, 2.2) * 0.22;
  float ang = atan(vLocalPos.z, vLocalPos.x);
  float warp = 0.84 + 0.16 * sin(ang * 6.0 - uTime * 3.8);

  vec3 silverWhite = vec3(0.96, 0.98, 1.0);
  vec3 uvViolet = vec3(0.45, 0.52, 1.0);

  vec3 col =
    voidCore +
    uvViolet * uvHalo * (1.0 + uFlare * 0.6) +
    silverWhite * einsteinRing * (2.1 + uFlare * 1.1) * warp;
  gl_FragColor = vec4(col, 1.0);
}
`,vn=`
precision highp float;
uniform float uArenaRadius;
uniform int uFrameShape;
varying float vAngleNorm; // 0..1 symmetrically from 12 o'clock (North, -Z) around both sides
varying float vRadial;    // 0..1 across ring width
varying float vRawAngle;

void main() {
  // Input plane ring encoded via uv.x = angle [0..1], uv.y = radial [0..1]
  float theta = uv.x * 6.28318530718;
  vRawAngle = theta;
  // Symmetrical fill from top (12 o'clock = -Z -> theta = -PI/2 -> 3*PI/2)
  float dNorth = abs(atan(sin(theta + 1.5707963), cos(theta + 1.5707963))) / 3.14159265;
  vAngleNorm = dNorth;
  vRadial = uv.y;

  // Sleek precision-embedded optical groove width seated physically inside the machined vernier channel!
  float baseR = mix(1.054, 1.092, uv.y);
  float rScale = 1.0;
  float yOff = 0.059;
  float r = baseR * uArenaRadius;

  if (uFrameShape == 1) {
    // Exact 1:1 match to chamber_hex.glb (vertices at 0, 60, 120 deg; flat apothems at 30, 90, 150 deg!)
    float sector = mod(theta, 1.04719755) - 0.52359877;
    float hexGrooveApothem = 0.913656 + mix(0.052, 0.086, uv.y);
    r = (hexGrooveApothem / max(0.5, cos(sector))) * uArenaRadius;
    yOff = 0.058;
  } else if (uFrameShape == 2) {
    // Match 8-lobed crown chamber_crown.glb
    rScale = 1.0 + 0.045 * cos(8.0 * theta);
    r = baseR * rScale * uArenaRadius;
    yOff += 0.022 * cos(8.0 * theta);
  // Match 3D hyperbolic saddle chamber_catenoid.glb (0.22 * cos(2*theta))
  } else if (uFrameShape == 4) {
    yOff += 0.22 * cos(2.0 * theta);
  } else if (uFrameShape == 5) {
    // Match chamber_crucible.glb recessed vernier channel (r = 1.088, y = 0.064)
    r = mix(1.070, 1.106, uv.y) * uArenaRadius;
    yOff = 0.066;
  }

  vec3 pos = vec3(cos(theta) * r, yOff * uArenaRadius, sin(theta) * r);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,gn=`
precision highp float;
uniform float uTime;
uniform float uResonance;  // 0..1 fill gauge
uniform float uOverdrive;  // 0..1 Prism Overdrive intensity
varying float vAngleNorm;
varying float vRadial;
varying float vRawAngle;

void main() {
  float across = abs(vRadial * 2.0 - 1.0);
  float coreBand = exp(-pow(across / 0.42, 2.0));
  float outerGlow = exp(-pow(across / 0.85, 2.0)) * 0.45;

  // Progressively fills smoothly around the machined bezel from 12 o'clock down both sides
  float fillMask = 1.0 - smoothstep(uResonance - 0.025, uResonance + 0.015, vAngleNorm);
  float leadingTip = exp(-pow((vAngleNorm - uResonance) / 0.032, 2.0)) * step(0.02, uResonance) * (1.0 - uOverdrive * 0.5);

  // Animated liquid-gold & prismatic chromatic flame during Prism Overdrive!
  float shimmer = 0.78 + 0.22 * sin(vRawAngle * 14.0 - uTime * 9.5) * cos(vRawAngle * 7.0 + uTime * 5.2);
  vec3 liquidGold = vec3(1.18, 0.86, 0.34);
  vec3 prismFire = vec3(
    0.85 + 0.45 * sin(vRawAngle * 3.0 - uTime * 6.5),
    0.65 + 0.40 * sin(vRawAngle * 3.0 - uTime * 6.5 + 2.094),
    0.85 + 0.45 * sin(vRawAngle * 3.0 - uTime * 6.5 + 4.188)
  );

  vec3 gaugeCol = mix(vec3(0.92, 0.72, 0.36), liquidGold * 1.15, clamp(uResonance, 0.0, 1.0));
  vec3 activeCol = mix(gaugeCol, mix(liquidGold * 1.25, prismFire * 1.35, 0.48), uOverdrive);

  float visibleAmt = max(fillMask * (0.28 + uResonance * 0.72), uOverdrive);
  float intensity = (coreBand * 0.92 + outerGlow) * visibleAmt * shimmer + leadingTip * coreBand * 1.1;

  float alpha = clamp(intensity * (0.72 + uOverdrive * 0.28), 0.0, 0.96);
  if (alpha < 0.012 || (uResonance < 0.01 && uOverdrive < 0.01)) discard;

  gl_FragColor = vec4(activeCol * (0.95 + leadingTip * 0.65 + uOverdrive * 0.28), alpha);
}
`,pe=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,xe=`
precision highp float;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;
uniform float uMode; // 0=boss/sunbeam ring, 1=frost, 2=molten, 3=thumb/guide ring, 4=marangoni pulse
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float ang = atan(p.y, p.x);

  if (uMode > 3.5) {
    // Iridescent Marangoni Pearl shockwave ring
    float ring = exp(-pow((r - 0.86) / 0.085, 2.0));
    float inner = exp(-pow((r - 0.68) / 0.14, 2.0)) * 0.28;
    vec3 prism = vec3(
      0.62 + 0.38 * sin(ang * 3.0 + uTime * 7.0),
      0.62 + 0.38 * sin(ang * 3.0 + uTime * 7.0 + 2.094),
      0.68 + 0.32 * sin(ang * 3.0 + uTime * 7.0 + 4.188)
    );
    vec3 col = mix(uColor, prism * 1.28, 0.55) * (1.1 + 0.22 * sin(ang * 10.0 - uTime * 11.0));
    float a = (ring + inner) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
    return;
  }

  if (uMode > 2.5) {
    // Precision machined reticle ring for active stylus / onboarding beacon
    float outerRing = exp(-pow((r - 0.86) / 0.062, 2.0));
    float tickMarks = 0.78 + 0.22 * cos(ang * 12.0 + uTime * 3.2);
    float innerHalo = exp(-pow((r - 0.64) / 0.12, 2.0)) * 0.20;
    float a = (outerRing * tickMarks + innerHalo) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor * 1.22, a);
    return;
  }

  if (uMode > 1.5) {
    // Molten kiln vent core
    float core = smoothstep(1.0, 0.12, r);
    float ring = exp(-pow((r - 0.76) / 0.13, 2.0));
    float pulse = 0.74 + 0.26 * sin(uTime * 6.5 - r * 8.0 + sin(ang * 6.0));
    vec3 col = mix(vec3(1.0, 0.28, 0.06), vec3(1.25, 0.84, 0.34), core * pulse);
    float a = (core * 0.34 + ring * 0.72) * uOpacity * pulse;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
    return;
  }

  if (uMode > 0.5) {
    // Sapphire frost vent ring
    float hex = 0.84 + 0.07 * cos(ang * 6.0 + uTime * 1.1);
    float ring = exp(-pow((r - hex) / 0.10, 2.0));
    float core = smoothstep(0.95, 0.05, r) * 0.22;
    float shimmer = 0.80 + 0.20 * sin(ang * 12.0 - uTime * 3.5);
    vec3 col = mix(vec3(0.32, 0.80, 1.0), vec3(0.86, 0.98, 1.0), ring) * shimmer;
    float a = (ring * 0.78 + core) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
    return;
  }

  // Precision volumetric caustic rim-glow + animated telegraph iris ring (boss / sunbeam)
  float innerCaustic = exp(-pow((r - 0.74) / 0.14, 2.0)) * 0.32;
  float razorIris = exp(-pow((r - 0.86) / 0.042, 2.0)) * (0.78 + 0.22 * cos(ang * 12.0 - uTime * 5.0));
  float a = (razorIris + innerCaustic) * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor * 1.08, a);
}
`,yn=`
precision highp float;
uniform float uTime;
uniform float uSpeed;
uniform float uStun;
uniform float uOpacity;
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  // Deep crisp dark-obsidian contact shadow disc directly beneath the jewel creature
  // so every enemy pops in 0.05s across ALL 5 bright sunlit & dark eclipse worlds!
  float contactCore = smoothstep(0.68, 0.10, r) * 0.94;
  float dimpleShadow = smoothstep(0.88, 0.22, r) * 0.68;
  float silhouetteRing = exp(-pow((r - 0.56) / 0.11, 2.0)) * 0.48;

  // Subtle concentric expanding liquid-surface capillary meniscus ripples
  float phase1 = fract(uTime * (0.65 + uSpeed * 0.55));
  float phase2 = fract(phase1 + 0.5);
  float rWave1 = 0.46 + phase1 * 0.48;
  float rWave2 = 0.46 + phase2 * 0.48;

  float ripple1 = exp(-pow((r - rWave1) / 0.040, 2.0)) * (1.0 - phase1) * 0.30;
  float ripple2 = exp(-pow((r - rWave2) / 0.040, 2.0)) * (1.0 - phase2) * 0.30;

  // Grazing specular silver-gold highlight on the outer capillary ripple only
  float highlight = clamp(ripple1 + ripple2, 0.0, 0.54);
  vec3 darkMeniscus = vec3(0.002, 0.004, 0.010);
  vec3 silverGlint = mix(vec3(0.84, 0.78, 0.64), vec3(0.76, 0.96, 1.0), uStun);

  float specBias = 0.55 + 0.45 * clamp(dot(normalize(p + vec2(0.0001)), normalize(vec2(0.65, 0.76))), -1.0, 1.0);
  vec3 col = mix(darkMeniscus, silverGlint * specBias, highlight * (0.56 + uStun * 0.44) * smoothstep(0.42, 0.66, r));

  float alpha = clamp(max(contactCore, dimpleShadow) + silhouetteRing * 0.45 + highlight * 0.45, 0.0, 0.95) * uOpacity;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`,bn=`
precision highp float;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;
  float coreShadow = smoothstep(0.94, 0.12, r) * 0.78;
  float meniscusRim = exp(-pow((r - 0.74) / 0.13, 2.0)) * 0.44;
  float a = clamp(coreShadow + meniscusRim, 0.0, 0.86) * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.010, 0.012, 0.024, a);
}
`,xn=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,wn=`
precision highp float;
uniform float uTime;
uniform float uOpacity;
uniform vec3 uBaseColor;
uniform vec3 uHotColor;
varying vec2 vUv;
void main() {
  if (uOpacity <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.12, 1.0, across);
  float endFade = smoothstep(0.0, 0.10, vUv.x) * smoothstep(1.0, 0.90, vUv.x);

  float head = fract(uTime * 0.62);
  float dAhead = head - vUv.x;
  float cometTrail = smoothstep(0.48, 0.0, dAhead) * step(0.0, dAhead);
  float cometHead = exp(-pow((vUv.x - head) / 0.048, 2.0));

  float dashes = 0.55 + 0.45 * sin(vUv.x * 36.0 - uTime * 3.8);
  float baseLine = 0.26 * dashes * endFade;
  float intensity = baseLine + cometTrail * 0.65 + cometHead * 1.15;

  vec3 col = mix(uBaseColor, uHotColor, clamp(cometHead * 0.92 + cometTrail * 0.35, 0.0, 1.0));
  float a = clamp(edge * intensity * uOpacity, 0.0, 0.94);
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`,Ws=`
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormal = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Us=`
precision highp float;
uniform vec3 uColor;
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  // Silky Gaussian radial & vertical feathering — ZERO hard cone edges!
  float edge = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 2.35);
  float verticalFade = pow(max(0.0, sin(vUv.y * 3.14159265)), 2.2);
  float rays = 0.80 + 0.20 * sin(vUv.x * 25.1327 + uTime * 1.4);
  float alpha = edge * verticalFade * rays * 0.26;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(uColor * 1.18, alpha);
}
`,Mn=`
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
varying float vAlpha;
varying vec3 vColor;
void main() {
  vAlpha = aAlpha;
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(aSize * (220.0 / max(1.0, -mv.z)), 1.0, 26.0);
  gl_Position = projectionMatrix * mv;
}
`,Sn=`
precision highp float;
varying float vAlpha;
varying vec3 vColor;
void main() {
  if (vAlpha <= 0.005) discard;
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d2 = dot(c, c);
  if (d2 > 1.0) discard;
  float glow = exp(-d2 * 5.2);
  gl_FragColor = vec4(vColor * (0.9 + glow * 1.1), glow * vAlpha);
}
`,Tn=`
precision highp float;
uniform float uTime;
uniform float uHue;
uniform float uPop;
uniform float uBeatPulse;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  vec3 p = position;
  float ph = uHue * 6.2831853;
  float w1 = sin(p.x * 3.8 + uTime * 3.6 + ph) * cos(p.y * 4.0 - uTime * 3.1);
  float w2 = sin((p.z - p.x) * 5.4 + uTime * 4.9 - ph) * 0.5;
  float wobbleAmp = (0.044 + uBeatPulse * 0.026 + uPop * 0.055);
  float disp = (w1 * 0.68 + w2 * 0.32) * wobbleAmp;

  vec3 displaced = p * (1.0 + disp + uPop * 0.14);
  displaced.y *= 1.0 - 0.032 * sin(uTime * 4.4 + ph);
  vLocalPos = p;

  // Perturbed analytic surface normal for liquid-glass reflection shimmer
  vec3 gradW = vec3(
    cos(p.x * 3.8 + uTime * 3.6 + ph) * cos(p.y * 4.0 - uTime * 3.1),
    -sin(p.x * 3.8 + uTime * 3.6 + ph) * sin(p.y * 4.0 - uTime * 3.1),
    cos((p.z - p.x) * 5.4 + uTime * 4.9 - ph) * 0.5
  ) * wobbleAmp * 2.2;
  vec3 localN = normalize(normal - gradW);

  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * localN);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,An=`
precision highp float;
uniform float uTime;
uniform float uHue;
uniform float uPop;
uniform float uHasTrapped;
uniform float uBeatPulse;
uniform vec3 uSkyTop;
uniform vec3 uSkyHorizon;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.02, 1.0);
  float oneMinus = max(0.0, 1.0 - NdotV);
  float fresnel = oneMinus * oneMinus * sqrt(oneMinus);

  // Swirling soap-film thin-film rainbow interference across the curved glass shell
  float filmPhase =
    NdotV * 6.8 +
    uHue * 6.2831853 +
    sin(vLocalPos.y * 5.0 - uTime * 2.5 + vLocalPos.x * 3.6) * 1.15 +
    cos(vLocalPos.z * 4.4 + uTime * 2.0) * 0.85;
  vec3 rainbow = vec3(
    0.58 + 0.42 * sin(filmPhase),
    0.58 + 0.42 * sin(filmPhase + 2.094395),
    0.64 + 0.36 * sin(filmPhase + 4.18879)
  );

  // Dual overhead conservatory skylight catchlights + reflected sky tint
  vec3 R = reflect(-V, N);
  vec3 skyRefl = mix(uSkyHorizon, uSkyTop, clamp(R.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 L1 = normalize(vec3(3.4, 7.6, 3.8));
  vec3 L2 = normalize(vec3(-4.2, 5.2, -3.4));
  float specKey = pow(max(dot(N, normalize(L1 + V)), 0.0), 120.0);
  float specRim = pow(max(dot(N, normalize(L2 + V)), 0.0), 56.0);
  float skyWindow = smoothstep(0.58, 0.90, dot(N, normalize(vec3(-0.34, 0.84, 0.40))));

  // Pulsing molten-gold equatorial tap-target halo when enemies are caged inside!
  float eq = vLocalPos.y;
  float tapBand = exp(-eq * eq * 42.0) * uHasTrapped * (0.58 + 0.42 * sin(uTime * 8.4 + uBeatPulse * 3.0));
  vec3 goldTap = vec3(1.25, 0.94, 0.42) * tapBand * (0.48 + fresnel * 0.90);

  vec3 iridescentShell = mix(skyRefl * 0.65, rainbow * 1.18, 0.62 + fresnel * 0.32);
  vec3 col =
    iridescentShell * (0.34 + fresnel * 1.18 + uBeatPulse * 0.16) +
    vec3(1.0, 0.98, 0.92) * (specKey * 1.65 + skyWindow * 0.48) +
    vec3(0.76, 0.94, 1.0) * specRim * 0.72 +
    goldTap +
    vec3(1.15, 1.08, 1.25) * uPop * 0.55;

  // Crystal-clear center (0.11) so trapped deep-jewel creatures shine vividly -> iridescent rim (0.90)!
  float alpha = clamp(
    0.11 + fresnel * 0.80 + specKey * 0.58 + skyWindow * 0.22 + tapBand * 0.30 + uPop * 0.25,
    0.0,
    0.95
  );
  gl_FragColor = vec4(col, alpha);
}
`,$s=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Cn=`
precision highp float;
uniform float uTime;
uniform float uClosing;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  if (uOpacity <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float core = exp(-across * across * 6.5);
  float endFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);
  float shimmer = 0.76 + 0.24 * sin(vUv.x * 28.0 - uTime * 9.5);
  vec3 pearl = vec3(0.76, 0.95, 1.0);
  vec3 moltenGold = vec3(1.22, 0.92, 0.44);
  vec3 col = mix(pearl, moltenGold, clamp(uClosing, 0.0, 1.0)) * (0.95 + shimmer * 0.30);
  float a = core * endFade * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`,Rn=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,kn=`
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
void main() {
  if (uIntensity <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float razorCore = exp(-across * across * 32.0);
  float innerGlow = exp(-across * across * 9.0) * 0.65;
  float edgeRail = exp(-pow(across - 0.42, 2.0) * 30.0) * 0.46;
  float outerHalo = exp(-across * across * 2.6) * 0.34;
  float alongFade = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
  float shimmer = 0.84 + 0.16 * sin(vUv.x * 32.0 - uTime * 13.5);

  vec3 whiteCore = vec3(1.42, 1.34, 1.08);
  vec3 venetianGold = vec3(1.24, 0.86, 0.28);
  vec3 warmAmber = vec3(1.08, 0.48, 0.14);

  vec3 col = warmAmber * outerHalo + venetianGold * (innerGlow + edgeRail) + whiteCore * razorCore;
  col *= shimmer;
  float a = clamp((razorCore * 0.96 + innerGlow * 0.72 + edgeRail * 0.58 + outerHalo) * alongFade * uIntensity, 0.0, 0.96);
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`,Pn=`
precision highp float;
uniform float uTime;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  if (uOpacity <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float core = exp(-across * across * 11.0);
  float halo = exp(-across * across * 2.8) * 0.58;
  float tailFade = smoothstep(0.0, 0.12, vUv.x);
  float headBoost = smoothstep(0.75, 1.0, vUv.x) * 0.45;
  float pulse = 0.84 + 0.16 * sin(vUv.x * 24.0 - uTime * 12.0);
  vec3 royalAmethyst = vec3(0.68, 0.22, 1.18);
  vec3 electricOrchid = vec3(1.22, 0.54, 1.38);
  vec3 whiteViolet = vec3(1.32, 0.96, 1.42);
  vec3 col = mix(royalAmethyst, electricOrchid, core) * (0.95 + pulse * 0.25) + whiteViolet * (core * headBoost);
  float a = clamp((core * 0.92 + halo) * tailFade * uOpacity, 0.0, 0.96);
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`,_n=`
uniform float uTime;
uniform float uProgress;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
void main() {
  float pulseRate = 5.0 + uProgress * 14.0;
  float throb = 1.0 + sin(uTime * pulseRate) * (0.04 + uProgress * 0.08);
  vec3 p = position * vec3(throb, 1.28 * (2.0 - throb), throb);
  vLocalPos = p;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,En=`
precision highp float;
uniform float uTime;
uniform float uProgress;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.03, 1.0);
  float oneMinus = max(0.0, 1.0 - NdotV);
  float fresnel = oneMinus * oneMinus;

  vec3 L1 = normalize(vec3(3.4, 7.6, 3.8));
  float spec = pow(max(dot(N, normalize(L1 + V)), 0.0), 96.0);
  float pulse = 0.5 + 0.5 * sin(uTime * (6.0 + uProgress * 14.0));

  vec3 deepHoney = vec3(0.46, 0.16, 0.02);
  vec3 amberGold = vec3(1.16, 0.68, 0.16);
  vec3 rubyEmbryo = vec3(1.24, 0.18, 0.24);
  vec3 rimGold = vec3(1.32, 0.96, 0.42);

  float embryoMask = smoothstep(0.18, 0.92, NdotV) * (0.35 + uProgress * 0.65);
  vec3 col =
    mix(deepHoney, amberGold, 0.48 + fresnel * 0.52) +
    rubyEmbryo * embryoMask * (0.45 + pulse * 0.55) +
    rimGold * fresnel * (0.95 + uProgress * 0.55) +
    vec3(1.0, 0.96, 0.86) * spec * 1.45;

  float alpha = clamp(0.76 + fresnel * 0.22 + spec * 0.18, 0.0, 0.96);
  gl_FragColor = vec4(col, alpha);
}
`,Bn=`
uniform float uTime;
uniform float uInhaling;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vAngle;
void main() {
  vAngle = atan(position.z, position.x);
  float wave = sin(vAngle * 10.0 - uTime * (uInhaling > 0.5 ? -8.0 : 10.0)) * 0.028;
  vec3 p = position + vec3(0.0, wave, 0.0);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,In=`
precision highp float;
uniform float uTime;
uniform float uIntensity;
uniform float uInhaling;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vAngle;
void main() {
  if (uIntensity <= 0.005) discard;
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.04, 1.0);
  float oneMinus = max(0.0, 1.0 - NdotV);
  float fresnel = oneMinus * oneMinus;

  float shimmer = 0.78 + 0.22 * sin(vAngle * 14.0 - uTime * 11.0);
  // Exhale: blazing molten orange-gold core with iridescent icy-cyan quench rim!
  // Inhale: crystalline sapphire-cyan vacuum suction ring!
  vec3 moltenCore = vec3(1.32, 0.62, 0.14);
  vec3 whiteGold = vec3(1.36, 1.12, 0.66);
  vec3 cryoCyan = vec3(0.32, 0.94, 1.32);

  vec3 exhaleCol = mix(moltenCore, whiteGold, NdotV * 0.65) + cryoCyan * fresnel * 0.95;
  vec3 inhaleCol = mix(vec3(0.18, 0.56, 1.12), cryoCyan, 0.55 + fresnel * 0.45);
  vec3 col = mix(exhaleCol, inhaleCol, uInhaling) * shimmer;

  float a = clamp((0.48 + fresnel * 0.52) * uIntensity, 0.0, 0.95);
  gl_FragColor = vec4(col, a);
}
`;class Ln{container=null;renderer=null;scene=new os;camera=new ai(40,1,.1,100);composer=null;bloomPass=null;pmremEnvTarget=null;quality;lastAppliedTier="";lastMeshSegments=0;viewportW=1280;viewportH=800;keyLight=new Ut("#fff0d4",1.75);rimLight=new Ut("#7cc6f5",1.25);spotLight=new Qs("#fff4de",2.8,26,Math.PI*.42,.85,1.2);underLight=new Mt("#ffd284",1.05,12,1.5);ambientLight=new ta("#d6e8ff","#2a221c",.68);worldEnv=null;activeActIndex=1;previewActOverride=null;monsoonRainAccum=0;modelTemplates=new Map;textures={basaltAlbedo:null,basaltNormal:null,copperAlbedo:null,copperNormal:null,copperRoughness:null,muranoAlbedo:null,kintsugiAlbedo:null};gpuFluid=new Ao({mobileSize:256,desktopSize:512});fluidWidth=96;fluidHeight=96;fluidUint8=new Uint8Array(9216*4);fluidTexture;lastChamberId="";prevTouchActive=!1;prevTouchPos={x:0,y:0};seenPulseIds=new Set;seenStitchIds=new Set;shatterSystem=new ko(B);vesselPivot=new U;membraneMesh=null;membraneMat;floorMesh=null;floorMat;workbenchRoot=null;submergedAstrolabeGroup=new U;submergedOuterRing=null;submergedInnerRing=null;splitMiniAstrolabeLeft=null;splitMiniAstrolabeRight=null;submergedOuterMat=null;submergedInnerMat=null;astrolabeAngleOuter=0;astrolabeAngleInner=0;bubbleGroup=new U;bubbleGeom=null;bubbleSlots=[];trappedEnemyMap=new Map;prevBubbleMap=new Map;lassoRibbonMesh=null;lassoRibbonMat=null;lassoRibbonPositions=null;relicStageGroup=new U;relicPivot=new U;relicModel=null;relicBossIndex=-1;relicCoreMats=[];relicPedestalRing=null;relicHaloMesh=null;relicHaloMat=null;relicLight=null;relicOverrideBoss=null;relicYaw=0;relicPitch=.14;spectacleGroup=new U;silkFilamentRibbons=[];solarBeamSlots=[];rivalNibGroup=new U;rivalNibMat=null;rivalHaloMesh=null;rivalHaloMat=null;rivalTrailMesh=null;rivalTrailMat=null;rivalTrailPositions=null;act3GateGroup=new U;act3GateMat=null;broodEggGeom=null;broodEggSlots=[];prevBroodEggMap=new Map;thermalRingMesh=null;thermalRingMat=null;bubbleChainRibbons=[];smoothVortexSpin=0;smoothAudioBass=0;smoothBeatPulse=0;isCurrentlyZenMode=!1;worldIntensityState={combo:0,overdrive:0,danger:0,parallaxX:0,parallaxY:0,isTitle:!0,bass:0,mid:0,treble:0,beatPulse:0,bossPhase:0,bossActive:!1,vistaPulse:0};focalSpotMesh=null;focalSpotMat=null;deepShadowMesh=null;deepShadowMat;shadowDummy=new Ct;shadowZeroMat=new Ne().makeScale(0,0,0);shardShadowBuf=[];chamberRoot=new U;activeChamberMesh=null;activeFrameShape=null;activeActId="act_1_copper";activeTheme=de.theme_copper_atelier;hazardGroup=new U;hazards=[];enemyGroup=new U;enemyVisuals=new Map;dewGroup=new U;dewVisuals=new Map;bossGroup=new U;activeBossModelKey=null;activeBossModel=null;activeBossCoreMats=[];bossArmorGroup=new U;bossArmorNodes=[];bossArmorMat=null;lastBossPhase=-1;bossAuraRing=null;bossAuraMat=null;bossShadowRing=null;silkLinesGroup=new U;resonanceRingMesh=null;resonanceRingMat=null;smoothResonance=0;smoothOverdrive=0;smoothZoneActive=0;guideArcMesh=null;guideArcMat=null;guideArcPositions=null;guideCometRing=null;guideCometMat=null;guideFade=0;guideStart={x:-.52,y:-.08};guideEnd={x:.52,y:.08};guideMode="curve";unitPlaneGeom;tmpActiveIds=new Set;contextLost=!1;onContextLostBound=null;onContextRestoredBound=null;contactShadowMat;thumbRingMesh=null;thumbRingMat=null;pulseMeshes=[];stitchRibbons=[];silkRibbons=[];particles=[];particleGeom=null;particlePosAttr=null;particleColAttr=null;particleSizeAttr=null;particleAlphaAttr=null;particleCursor=0;raycaster=new sa;arenaPlane=new ia(new Z(0,1,0),0);tmpVec3=new Z;tmpNormal3=new Z;tmpMat4=new Ne;tmpNdc=new ae;tmpColor=new I;baseFovDeg=40;baseCamDist=11.2;diveProgress=1;diveTimer=.85;diveStartVal=1;diveTargetVal=1;prevIsTitleMode=!0;victoryModeFlag=!1;victoryOrbitBlend=0;victorySparkAccum=0;worldShiftFlash=0;vistaSweepTimer=1.9;vistaSweepSign=1;vistaSweepBlend=0;prevVistaPulse=0;currentTiltRad=N.degToRad(35);tiltVelocity=0;targetTiltRad=N.degToRad(35);orbitPhase=0;parallaxYaw=0;parallaxPitch=0;vesselTiltX=0;vesselTiltZ=0;punchPos=0;punchVel=0;smoothExternalZoom=0;prevHitstopFlash=0;constructor(e="auto"){this.quality=new xo(e),this.fluidTexture=new Zt(this.fluidUint8,this.fluidWidth,this.fluidHeight,ct,Tt),this.fluidTexture.magFilter=ge,this.fluidTexture.minFilter=ge,this.fluidTexture.wrapS=Oe,this.fluidTexture.wrapT=Oe,this.fluidTexture.generateMipmaps=!1,this.fluidTexture.flipY=!1,this.fluidTexture.needsUpdate=!0,this.unitPlaneGeom=new ne(1,1),this.unitPlaneGeom.rotateX(-Math.PI/2),this.membraneMat=Xo(this.fluidTexture),this.floorMat=en(this.fluidTexture),this.deepShadowMat=new H({vertexShader:mn,fragmentShader:pn,transparent:!0,depthWrite:!1,blending:ht,uniforms:{uArenaRadius:{value:B}}}),this.contactShadowMat=new H({vertexShader:pe,fragmentShader:bn,transparent:!0,depthWrite:!1,blending:ht,uniforms:{uOpacity:{value:.86}}})}computeEffectiveDpr(){const e=window.devicePixelRatio||1,t=this.viewportW>=1600?1:this.viewportW>=1200?1.15:2;return Math.min(e,t,this.quality.dprCap)}computeBloomSize(){const e=Math.max(1,Math.floor(this.viewportW*.5)),t=Math.max(1,Math.floor(this.viewportH*.5)),s=Math.max(e,t);if(s<=640)return{w:e,h:t};const i=640/s;return{w:Math.max(1,Math.floor(e*i)),h:Math.max(1,Math.floor(t*i))}}triggerCameraPunch(e){const t=Math.max(0,Math.min(1,e));this.punchVel=Math.max(this.punchVel,t*11.5)}previewAct(e){if(e===null||e<1||e>5){this.previewActOverride=null;return}const t=Math.round(e);this.previewActOverride=t,this.activeActIndex!==t&&(this.activeActIndex=t,this.worldShiftFlash=1,this.gpuFluid.triggerWorldShiftBloom(),this.worldEnv?.setAct(t),this.applyVisualAtmosphere())}setVictoryMode(e){this.victoryModeFlag=e}setRelicPreview(e){if(e===null||e<0||e>=Nt.length){this.relicOverrideBoss=null;return}this.relicOverrideBoss=Math.round(e)}orbitRelic(e,t){this.relicYaw+=e*.012,this.relicPitch=N.clamp(this.relicPitch+t*.009,-.78,.78)}injectThermalPulse(e,t,s=1){this.gpuFluid.injectThermalPulse(e,t,s)}captureCleanPostcard(){return this.renderer?(this.composer&&this.quality.bloomEnabled?this.composer.render():this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")):""}async init(e){this.container=e,this.viewportW=Math.max(1,e.clientWidth||window.innerWidth),this.viewportH=Math.max(1,e.clientHeight||window.innerHeight);const t=new aa({antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});t.toneMapping=ri,t.toneMappingExposure=.94,t.outputColorSpace=He,t.setPixelRatio(this.computeEffectiveDpr()),t.setSize(this.viewportW,this.viewportH,!1),t.domElement.style.width="100%",t.domElement.style.height="100%",t.domElement.style.display="block",t.domElement.style.touchAction="none",e.innerHTML="",e.appendChild(t.domElement),this.renderer=t,this.onContextLostBound=u=>{u.preventDefault(),this.contextLost=!0},this.onContextRestoredBound=()=>{this.contextLost=!1},t.domElement.addEventListener("webglcontextlost",this.onContextLostBound,!1),t.domElement.addEventListener("webglcontextrestored",this.onContextRestoredBound,!1);const s=Math.min(this.viewportW,this.viewportH)<760?256:320;this.gpuFluid.init(t,s),this.bindGpuOpticalTexture();const i=new oa(t);i.compileEquirectangularShader();const a=new lo;this.pmremEnvTarget=i.fromScene(a,.04),this.scene.environment=this.pmremEnvTarget.texture,this.scene.environmentIntensity=.62,a.dispose(),i.dispose(),this.scene.background=null,this.scene.fog=new ps("#ebd0a2",.0018),this.worldEnv=new Zo(this.scene),this.worldEnv.setAct(1),this.keyLight.position.set(4.8,9.4,5.2),this.rimLight.position.set(-5.8,6.8,-5),this.spotLight.position.set(1.2,8.6,2.2),this.spotLight.target.position.set(0,-.3,0),this.underLight.position.set(0,-1.45,0),this.scene.add(this.ambientLight,this.keyLight,this.rimLight,this.spotLight,this.spotLight.target,this.underLight),this.scene.add(this.vesselPivot),this.buildCausticsFloor(),this.buildSubmergedAstrolabe(),this.buildDeepShadowLayer(),this.buildMembraneMesh(this.quality.meshSegments),this.buildInteractiveEffects(),this.buildBubbleAndRelicLayers(),this.buildMilestone2Spectacles(),this.vesselPivot.add(this.chamberRoot,this.hazardGroup,this.enemyGroup,this.dewGroup,this.bossGroup,this.silkLinesGroup,this.bubbleGroup,this.spectacleGroup,this.shatterSystem.getObject()),this.scene.add(this.relicStageGroup);const o=new fo(t);o.setPixelRatio(this.computeEffectiveDpr());const n=new vo(this.scene,this.camera),r=this.computeBloomSize(),l=new Ye(new ae(r.w,r.h),.16,.3,1.06),c=new bo;o.addPass(n),o.addPass(l),o.addPass(c),this.composer=o,this.bloomPass=l,await Promise.all([this.loadAllModels(),this.loadOptionalTextures()]);const h=this.modelTemplates.get("cathedral_vault");h&&(this.workbenchRoot=this.cloneWithUniqueMaterials(h),this.workbenchRoot.position.set(0,0,0),this.styleWorkbenchMaterials(),this.scene.add(this.workbenchRoot)),this.applyTheme(this.activeTheme),this.resize(this.viewportW,this.viewportH),this.lastAppliedTier=this.quality.tier}bindGpuOpticalTexture(){const e=this.gpuFluid.getOpticalTexture(),t=this.gpuFluid.getTexelSize();this.membraneMat.uniforms.uOpticalTex&&(this.membraneMat.uniforms.uOpticalTex.value=e),this.membraneMat.uniforms.uFluidTex&&(this.membraneMat.uniforms.uFluidTex.value=e),this.membraneMat.uniforms.uTexelSize&&this.membraneMat.uniforms.uTexelSize.value.copy(t),this.floorMat.uniforms.uOpticalTex&&(this.floorMat.uniforms.uOpticalTex.value=e),this.floorMat.uniforms.uFluidTex&&(this.floorMat.uniforms.uFluidTex.value=e),this.floorMat.uniforms.uTexelSize&&this.floorMat.uniforms.uTexelSize.value.copy(t)}assetUrl(e){const s=tn?.BASE_URL;return`${s.endsWith("/")?s:`${s}/`}${e.replace(/^\/+/,"")}`}async loadAllModels(){const e=new Ra;await Promise.all(rn.map(async t=>{try{const s=await e.loadAsync(this.assetUrl(`models/${t}.glb`)),i=new U;i.name=t,i.add(s.scene),this.modelTemplates.set(t,i)}catch(s){console.warn(`[NewtonRenderer] Could not load model ${t}.glb:`,s)}}))}async loadOptionalTextures(){const e=new ei,t=(h,u)=>new Promise(d=>{e.load(this.assetUrl(`textures/${h}`),f=>{f.wrapS=ut,f.wrapT=ut,u&&(f.colorSpace=He),d(f)},void 0,()=>d(null))}),[s,i,a,o,n,r,l]=await Promise.all([t("basalt_albedo.jpg",!0),t("basalt_normal.jpg",!1),t("copper_albedo.jpg",!0),t("copper_normal.jpg",!1),t("copper_roughness.jpg",!1),t("murano_albedo.jpg",!0),t("kintsugi_albedo.jpg",!0)]);this.textures={basaltAlbedo:s,basaltNormal:i,copperAlbedo:a,copperNormal:o,copperRoughness:n,muranoAlbedo:r,kintsugiAlbedo:l};const c=this.renderer?Math.min(4,this.renderer.capabilities.getMaxAnisotropy()):1;for(const h of[a,o,n,r,l])h&&(h.repeat.set(2,2),h.anisotropy=c,h.needsUpdate=!0);for(const h of[s,i])h&&(h.repeat.set(5,5),h.anisotropy=c,h.needsUpdate=!0);s&&(this.floorMat.uniforms.uAlbedoMap.value=s,this.floorMat.uniforms.uHasAlbedo.value=1),i&&(this.floorMat.uniforms.uNormalMap.value=i,this.floorMat.uniforms.uHasNormal.value=1)}buildCausticsFloor(){const e=new ci(B*.96,64);e.rotateX(-Math.PI/2);const t=new T(e,this.floorMat);t.position.y=We,t.renderOrder=-10,this.floorMesh=t,this.scene.add(t)}buildSubmergedAstrolabe(){const e=new oe(1.78,.032,8,64);e.rotateX(Math.PI/2);const t=new $({color:"#a88a58",metalness:.92,roughness:.24,emissive:"#382a14",emissiveIntensity:.35});this.submergedOuterMat=t,this.submergedOuterRing=new T(e,t),this.submergedOuterRing.position.y=We+.08,this.submergedOuterRing.renderOrder=-8,this.submergedAstrolabeGroup.add(this.submergedOuterRing);const s=new oe(1.06,.024,8,48);s.rotateX(Math.PI/2);const i=new $({color:"#7c96b8",metalness:.9,roughness:.22,emissive:"#1e324a",emissiveIntensity:.4});this.submergedInnerMat=i,this.submergedInnerRing=new T(s,i),this.submergedInnerRing.position.y=We+.14,this.submergedInnerRing.renderOrder=-8,this.submergedAstrolabeGroup.add(this.submergedInnerRing);const a=new oe(.68,.024,8,40);a.rotateX(Math.PI/2),this.splitMiniAstrolabeLeft=new T(a,t),this.splitMiniAstrolabeLeft.position.set(-1.14,We+.14,0),this.splitMiniAstrolabeLeft.visible=!1,this.splitMiniAstrolabeLeft.renderOrder=-8,this.submergedAstrolabeGroup.add(this.splitMiniAstrolabeLeft),this.splitMiniAstrolabeRight=new T(a,i),this.splitMiniAstrolabeRight.position.set(1.14,We+.14,0),this.splitMiniAstrolabeRight.visible=!1,this.splitMiniAstrolabeRight.renderOrder=-8,this.submergedAstrolabeGroup.add(this.splitMiniAstrolabeRight),this.scene.add(this.submergedAstrolabeGroup)}buildDeepShadowLayer(){const e=new ne(1,1);e.rotateX(-Math.PI/2);const t=new ss(e,this.deepShadowMat,bt);t.instanceMatrix.setUsage(li),t.frustumCulled=!1,t.renderOrder=-5;for(let s=0;s<bt;s++)t.setMatrixAt(s,this.shadowZeroMat);t.instanceMatrix.needsUpdate=!0,this.deepShadowMesh=t,this.scene.add(t)}buildMembraneMesh(e){this.membraneMesh&&(this.vesselPivot.remove(this.membraneMesh),this.membraneMesh.geometry.dispose());const t=B*2.16,s=new ne(t,t,e,e);s.rotateX(-Math.PI/2);const i=new T(s,this.membraneMat);i.renderOrder=2,this.membraneMesh=i,this.lastMeshSegments=e,this.vesselPivot.add(i)}buildInteractiveEffects(){const e=new ne(.92,.92);e.rotateX(-Math.PI/2),this.thumbRingMat=new H({vertexShader:pe,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:j,uniforms:{uColor:{value:new I("#e8f2ff")},uOpacity:{value:0},uTime:{value:0},uMode:{value:3}}}),this.thumbRingMesh=new T(e,this.thumbRingMat),this.thumbRingMesh.visible=!1,this.thumbRingMesh.renderOrder=10,this.vesselPivot.add(this.thumbRingMesh);const t=new ne(2,2);t.rotateX(-Math.PI/2);for(let f=0;f<sn;f++){const v=new H({vertexShader:pe,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:j,uniforms:{uColor:{value:new I("#9ad8ff")},uOpacity:{value:0},uTime:{value:0},uMode:{value:4}}}),m=new T(t,v);m.visible=!1,m.renderOrder=9,this.vesselPivot.add(m),this.pulseMeshes.push({mesh:m,mat:v})}for(let f=0;f<an;f++){const m=new Float32Array(102),p=[];for(let S=0;S<16;S++){const M=S*2,w=M+1,C=M+2,P=M+3;p.push(M,w,C,w,P,C)}const y=new le;y.setAttribute("position",new se(m,3)),y.setIndex(p);const b=new ye({color:"#f5dfaa",transparent:!0,opacity:0,blending:j,depthWrite:!1,side:J}),x=new T(y,b);x.visible=!1,x.frustumCulled=!1,x.renderOrder=12,this.vesselPivot.add(x),this.stitchRibbons.push({mesh:x,mat:b,positions:m})}for(let f=0;f<6;f++){const m=new Float32Array(78),p=[];for(let S=0;S<12;S++){const M=S*2,w=M+1,C=M+2,P=M+3;p.push(M,w,C,w,P,C)}const y=new le;y.setAttribute("position",new se(m,3)),y.setIndex(p);const b=new ye({color:"#ff427a",transparent:!0,opacity:.85,blending:j,depthWrite:!1,side:J}),x=new T(y,b);x.visible=!1,x.frustumCulled=!1,x.renderOrder=11,this.silkLinesGroup.add(x),this.silkRibbons.push({mesh:x,mat:b,positions:m})}const s=new ne(2.3,2.3);s.rotateX(-Math.PI/2),this.bossShadowRing=new T(s,this.contactShadowMat),this.bossShadowRing.visible=!1,this.bossShadowRing.renderOrder=4,this.bossGroup.add(this.bossShadowRing);const i=new ne(2,2);i.rotateX(-Math.PI/2),this.bossAuraMat=new H({vertexShader:pe,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:j,uniforms:{uColor:{value:new I("#ff4d79")},uOpacity:{value:.58},uTime:{value:0},uMode:{value:0}}}),this.bossAuraRing=new T(i,this.bossAuraMat),this.bossAuraRing.visible=!1,this.bossAuraRing.renderOrder=6,this.bossGroup.add(this.bossAuraRing);const a=ln();this.bossArmorMat=new H({vertexShader:Le,fragmentShader:$e,uniforms:{uDeepColor:{value:new I("#24030c")},uEdgeColor:{value:new I("#ff4266")},uTime:{value:0},uFlare:{value:.25}}});for(let f=0;f<6;f++){const v=new T(a,this.bossArmorMat);v.visible=!1,v.renderOrder=7,this.bossArmorGroup.add(v),this.bossArmorNodes.push(v)}this.bossGroup.add(this.bossArmorGroup);const o=new be(.45,.72,4.8,28,1,!0);this.focalSpotMat=new H({vertexShader:Ws,fragmentShader:Us,transparent:!0,depthWrite:!1,blending:j,side:J,uniforms:{uColor:{value:new I("#ffe094")},uTime:{value:0}}}),this.focalSpotMesh=new T(o,this.focalSpotMat),this.focalSpotMesh.visible=!1,this.focalSpotMesh.renderOrder=7,this.vesselPivot.add(this.focalSpotMesh),this.buildOnboardingGuideArc(),this.buildResonanceBezelRing();const n=new Float32Array(ke*3),r=new Float32Array(ke*3),l=new Float32Array(ke),c=new Float32Array(ke);for(let f=0;f<ke;f++)this.particles.push({active:!1,x:0,y:-10,z:0,vx:0,vy:0,vz:0,r:1,g:.94,b:.85,life:0,maxLife:.45,size:.4});const h=new le;this.particlePosAttr=new se(n,3),this.particleColAttr=new se(r,3),this.particleSizeAttr=new se(l,1),this.particleAlphaAttr=new se(c,1),h.setAttribute("position",this.particlePosAttr),h.setAttribute("aColor",this.particleColAttr),h.setAttribute("aSize",this.particleSizeAttr),h.setAttribute("aAlpha",this.particleAlphaAttr),this.particleGeom=h;const u=new H({vertexShader:Mn,fragmentShader:Sn,transparent:!0,depthWrite:!1,blending:j}),d=new qt(h,u);d.frustumCulled=!1,d.renderOrder=14,this.vesselPivot.add(d)}sampleGuidePath(e){if(this.guideMode==="line")return{ax:this.guideStart.x+(this.guideEnd.x-this.guideStart.x)*e,ay:this.guideStart.y+(this.guideEnd.y-this.guideStart.y)*e};const t=this.guideStart.x+(this.guideEnd.x-this.guideStart.x)*e,s=this.guideStart.y+(this.guideEnd.y-this.guideStart.y)*e,i=Math.sin(e*Math.PI*1.25)*.16,a=this.guideEnd.x-this.guideStart.x,o=this.guideEnd.y-this.guideStart.y,n=Math.max(.01,Math.hypot(a,o));return{ax:t+-o/n*i,ay:s+a/n*i}}rebuildGuideArcGeometry(){if(!this.guideArcMesh||!this.guideArcPositions)return;const e=36,t=this.guideArcPositions,s=this.guideMode==="line"?.082:.092,i=.095;for(let o=0;o<=e;o++){const n=o/e,r=this.sampleGuidePath(Math.max(0,n-.01)),l=this.sampleGuidePath(Math.min(1,n+.01)),c=(l.ax-r.ax)*B,h=-(l.ay-r.ay)*B,u=Math.max(.001,Math.hypot(c,h)),d=-h/u,f=c/u,v=this.sampleGuidePath(n),m=v.ax*B,p=-v.ay*B,y=o*6;t[y]=m-d*s,t[y+1]=i,t[y+2]=p-f*s,t[y+3]=m+d*s,t[y+4]=i,t[y+5]=p+f*s}const a=this.guideArcMesh.geometry.getAttribute("position");a.needsUpdate=!0}buildOnboardingGuideArc(){const t=new Float32Array(222),s=new Float32Array(148),i=[];for(let n=0;n<=36;n++){const r=n/36,l=n*4;s[l]=r,s[l+1]=0,s[l+2]=r,s[l+3]=1}for(let n=0;n<36;n++){const r=n*2,l=r+1,c=r+2,h=r+3;i.push(r,l,c,l,h,c)}const a=new le;a.setAttribute("position",new se(t,3)),a.setAttribute("uv",new se(s,2)),a.setIndex(i),this.guideArcPositions=t,this.guideArcMat=new H({vertexShader:xn,fragmentShader:wn,transparent:!0,depthWrite:!1,blending:j,side:J,uniforms:{uTime:{value:0},uOpacity:{value:0},uBaseColor:{value:new I("#c8e4ff")},uHotColor:{value:new I("#ffffff")}}}),this.guideArcMesh=new T(a,this.guideArcMat),this.guideArcMesh.visible=!1,this.guideArcMesh.frustumCulled=!1,this.guideArcMesh.renderOrder=10,this.vesselPivot.add(this.guideArcMesh),this.rebuildGuideArcGeometry();const o=new ne(.66,.66);o.rotateX(-Math.PI/2),this.guideCometMat=new H({vertexShader:pe,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:j,uniforms:{uColor:{value:new I("#e8f4ff")},uOpacity:{value:0},uTime:{value:0},uMode:{value:3}}}),this.guideCometRing=new T(o,this.guideCometMat),this.guideCometRing.visible=!1,this.guideCometRing.renderOrder=11,this.vesselPivot.add(this.guideCometRing)}buildResonanceBezelRing(){const t=new Float32Array(774),s=new Float32Array(258*2),i=[];for(let o=0;o<=128;o++){const n=o/128,r=o*4;s[r]=n,s[r+1]=0,s[r+2]=n,s[r+3]=1}for(let o=0;o<128;o++){const n=o*2,r=n+1,l=n+2,c=n+3;i.push(n,r,l,r,c,l)}const a=new le;a.setAttribute("position",new se(t,3)),a.setAttribute("uv",new se(s,2)),a.setIndex(i),this.resonanceRingMat=new H({vertexShader:vn,fragmentShader:gn,transparent:!0,depthWrite:!1,blending:j,side:J,uniforms:{uArenaRadius:{value:B},uFrameShape:{value:0},uTime:{value:0},uResonance:{value:0},uOverdrive:{value:0}}}),this.resonanceRingMesh=new T(a,this.resonanceRingMat),this.resonanceRingMesh.visible=!1,this.resonanceRingMesh.frustumCulled=!1,this.resonanceRingMesh.renderOrder=8,this.vesselPivot.add(this.resonanceRingMesh)}buildBubbleAndRelicLayers(){this.bubbleGeom=new At(1,4);for(let n=0;n<Is;n++){const r=new H({vertexShader:Tn,fragmentShader:An,transparent:!0,depthWrite:!1,side:as,uniforms:{uTime:{value:0},uHue:{value:0},uPop:{value:0},uHasTrapped:{value:0},uBeatPulse:{value:0},uSkyTop:{value:new I("#1a689e")},uSkyHorizon:{value:new I("#f5d29a")}}}),l=new T(this.bubbleGeom,r);l.visible=!1,l.renderOrder=13,this.bubbleGroup.add(l),this.bubbleSlots.push({mesh:l,mat:r})}const e=new Float32Array((Ie+1)*2*3),t=new Float32Array((Ie+1)*2*2),s=[];for(let n=0;n<=Ie;n++){const r=n/Ie;t[n*4]=r,t[n*4+1]=0,t[n*4+2]=r,t[n*4+3]=1}for(let n=0;n<Ie;n++){const r=n*2,l=r+1,c=r+2,h=r+3;s.push(r,l,c,l,h,c)}const i=new le;i.setAttribute("position",new se(e,3)),i.setAttribute("uv",new se(t,2)),i.setIndex(s),this.lassoRibbonPositions=e,this.lassoRibbonMat=new H({vertexShader:$s,fragmentShader:Cn,transparent:!0,depthWrite:!1,blending:j,side:J,uniforms:{uTime:{value:0},uClosing:{value:0},uOpacity:{value:0}}}),this.lassoRibbonMesh=new T(i,this.lassoRibbonMat),this.lassoRibbonMesh.visible=!1,this.lassoRibbonMesh.frustumCulled=!1,this.lassoRibbonMesh.renderOrder=12,this.bubbleGroup.add(this.lassoRibbonMesh),this.relicStageGroup.visible=!1,this.relicStageGroup.position.set(0,1.08,.1),this.relicStageGroup.add(this.relicPivot),this.relicLight=new Mt("#fff2d4",0,7.5,1.4),this.relicLight.position.set(1.5,1.8,2.2),this.relicStageGroup.add(this.relicLight);const a=new oe(1.22,.026,12,64);a.rotateX(Math.PI/2);const o=new $({color:"#e8bc62",metalness:.95,roughness:.16,emissive:"#6e4a12",emissiveIntensity:.35});this.relicPedestalRing=new T(a,o),this.relicPedestalRing.position.y=-.96,this.relicPedestalRing.renderOrder=8,this.relicStageGroup.add(this.relicPedestalRing),this.relicHaloMat=new H({vertexShader:pe,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:j,uniforms:{uColor:{value:new I("#ffd878")},uOpacity:{value:.62},uTime:{value:0},uMode:{value:0}}}),this.relicHaloMesh=new T(this.unitPlaneGeom,this.relicHaloMat),this.relicHaloMesh.position.y=-.94,this.relicHaloMesh.scale.setScalar(2.85),this.relicHaloMesh.renderOrder=7,this.relicStageGroup.add(this.relicHaloMesh)}buildMilestone2Spectacles(){for(let f=0;f<Ls;f++){const m=new Float32Array(90),p=[];for(let S=0;S<14;S++){const M=S*2,w=M+1,C=M+2,P=M+3;p.push(M,w,C,w,P,C)}const y=new le;y.setAttribute("position",new se(m,3)),y.setIndex(p);const b=new ye({color:"#ffe278",transparent:!0,opacity:.9,blending:j,depthWrite:!1,side:J}),x=new T(y,b);x.visible=!1,x.frustumCulled=!1,x.renderOrder=11,this.spectacleGroup.add(x),this.silkFilamentRibbons.push({mesh:x,mat:b,positions:m})}const e=new ne(B*1.04,.48);e.rotateX(-Math.PI/2),e.translate(B*.52,0,0);const t=new ne(B*1.04,.34);t.translate(B*.52,0,0);for(let f=0;f<Ds;f++){const v=new H({vertexShader:Rn,fragmentShader:kn,transparent:!0,depthWrite:!1,blending:j,side:J,uniforms:{uTime:{value:0},uIntensity:{value:0}}}),m=new U,p=new T(e,v),y=new T(t,v);p.renderOrder=10,y.renderOrder=10,m.add(p,y),m.visible=!1,this.spectacleGroup.add(m),this.solarBeamSlots.push({group:m,mat:v})}const s=cn();this.rivalNibMat=new H({vertexShader:Le,fragmentShader:$e,uniforms:{uDeepColor:{value:new I("#280646")},uEdgeColor:{value:new I("#e878ff")},uTime:{value:0},uFlare:{value:.72}}});const i=new T(s,this.rivalNibMat);i.renderOrder=12,this.rivalNibGroup.add(i);const a=new oe(.155,.028,8,24);a.rotateX(Math.PI/2);const o=new $({color:"#ffd86e",metalness:.96,roughness:.14,emissive:"#b87616",emissiveIntensity:.55}),n=new T(a,o);n.position.y=.06,n.renderOrder=12,this.rivalNibGroup.add(n),this.rivalNibGroup.scale.setScalar(1.38),this.rivalNibGroup.visible=!1,this.spectacleGroup.add(this.rivalNibGroup),this.rivalHaloMat=new H({vertexShader:pe,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:j,uniforms:{uColor:{value:new I("#e068ff")},uOpacity:{value:.85},uTime:{value:0},uMode:{value:3}}}),this.rivalHaloMesh=new T(this.unitPlaneGeom,this.rivalHaloMat),this.rivalHaloMesh.scale.setScalar(.92),this.rivalHaloMesh.visible=!1,this.rivalHaloMesh.renderOrder=11,this.spectacleGroup.add(this.rivalHaloMesh);const r=new Float32Array((Pe+1)*2*3),l=new Float32Array((Pe+1)*2*2),c=[];for(let f=0;f<=Pe;f++){const v=f/Pe;l[f*4]=v,l[f*4+1]=0,l[f*4+2]=v,l[f*4+3]=1}for(let f=0;f<Pe;f++){const v=f*2,m=v+1,p=v+2,y=v+3;c.push(v,m,p,m,y,p)}const h=new le;h.setAttribute("position",new se(r,3)),h.setAttribute("uv",new se(l,2)),h.setIndex(c),this.rivalTrailPositions=r,this.rivalTrailMat=new H({vertexShader:$s,fragmentShader:Pn,transparent:!0,depthWrite:!1,blending:j,side:J,uniforms:{uTime:{value:0},uOpacity:{value:0}}}),this.rivalTrailMesh=new T(h,this.rivalTrailMat),this.rivalTrailMesh.visible=!1,this.rivalTrailMesh.frustumCulled=!1,this.rivalTrailMesh.renderOrder=11,this.spectacleGroup.add(this.rivalTrailMesh);const u=hn();this.act3GateMat=new H({vertexShader:Le,fragmentShader:$e,transparent:!0,uniforms:{uDeepColor:{value:new I("#083448")},uEdgeColor:{value:new I("#4cf5ff")},uTime:{value:0},uFlare:{value:.35}}});for(let f=0;f<2;f++){const v=new T(u,this.act3GateMat),m=f*Math.PI,p=B*.89;v.position.set(Math.cos(m)*p,.04,Math.sin(m)*p),v.rotation.y=-m+Math.PI/2,v.renderOrder=8,this.act3GateGroup.add(v)}this.act3GateGroup.visible=!1,this.spectacleGroup.add(this.act3GateGroup);for(let f=0;f<Os;f++){const m=new Float32Array(78),p=[];for(let S=0;S<12;S++){const M=S*2,w=M+1,C=M+2,P=M+3;p.push(M,w,C,w,P,C)}const y=new le;y.setAttribute("position",new se(m,3)),y.setIndex(p);const b=new ye({color:"#8cf6ff",transparent:!0,opacity:0,blending:j,depthWrite:!1,side:J}),x=new T(y,b);x.visible=!1,x.frustumCulled=!1,x.renderOrder=14,this.spectacleGroup.add(x),this.bubbleChainRibbons.push({mesh:x,mat:b,positions:m})}this.broodEggGeom=new At(.18,2);for(let f=0;f<Gs;f++){const v=new H({vertexShader:_n,fragmentShader:En,transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uProgress:{value:0}}}),m=new U,p=new T(this.broodEggGeom,v);p.position.y=.18,p.renderOrder=7,m.add(p);const y=new T(this.unitPlaneGeom,this.contactShadowMat);y.position.y=.015,y.scale.setScalar(.68),y.renderOrder=4,m.add(y),m.visible=!1,this.spectacleGroup.add(m),this.broodEggSlots.push({root:m,mat:v})}const d=new oe(1,.052,14,96);d.rotateX(Math.PI/2),this.thermalRingMat=new H({vertexShader:Bn,fragmentShader:In,transparent:!0,depthWrite:!1,blending:j,uniforms:{uTime:{value:0},uIntensity:{value:0},uInhaling:{value:0}}}),this.thermalRingMesh=new T(d,this.thermalRingMat),this.thermalRingMesh.visible=!1,this.thermalRingMesh.renderOrder=10,this.spectacleGroup.add(this.thermalRingMesh)}resize(e,t){this.viewportW=Math.max(1,e),this.viewportH=Math.max(1,t);const s=this.viewportW/this.viewportH;this.camera.aspect=s;const i=s<.78?42:s>1.85?36:38;this.baseFovDeg=i,this.camera.fov=i,this.camera.updateProjectionMatrix();const a=N.degToRad(i),o=2*Math.atan(Math.tan(a*.5)*s),n=B*(s<.78?1.32:1.36),l=B*(s>1.85?1.44:s<.78?1.34:1.42)/Math.tan(a*.5),c=n/Math.tan(o*.5);if(this.baseCamDist=Math.max(l,c),this.updateCameraTransform(0,0,this.diveProgress>.5,!1,.016,0,0,0),this.renderer){const h=this.computeEffectiveDpr();this.renderer.setPixelRatio(h),this.renderer.setSize(this.viewportW,this.viewportH,!1),this.composer&&(this.composer.setPixelRatio(h),this.composer.setSize(this.viewportW,this.viewportH))}if(this.bloomPass){const h=this.computeBloomSize();this.bloomPass.setSize(h.w,h.h)}}updateCameraTransform(e,t,s,i,a,o,n,r){s!==this.prevIsTitleMode&&(this.prevIsTitleMode=s,this.diveStartVal=this.diveProgress,this.diveTargetVal=s?1:0,this.diveTimer=0);const l=.85;if(this.diveTimer<l){this.diveTimer=Math.min(l,this.diveTimer+a);const kt=this.diveTimer/l,bi=1-Math.pow(1-kt,3);this.diveProgress=N.lerp(this.diveStartVal,this.diveTargetVal,bi)}else this.diveProgress=this.diveTargetVal;const c=i&&!s?1:0;this.victoryOrbitBlend+=(c-this.victoryOrbitBlend)*Math.min(1,a*3.2);let h=0;if(!s&&!i&&this.vistaSweepTimer<1.9){this.vistaSweepTimer=Math.min(1.9,this.vistaSweepTimer+a);const kt=this.vistaSweepTimer/1.9;h=Math.pow(1-kt,3)}this.vistaSweepBlend+=(h-this.vistaSweepBlend)*Math.min(1,a*(h>this.vistaSweepBlend?12:9));const u=Math.min(1,a*5.2);this.parallaxYaw+=(N.clamp(n,-1,1)*.115-this.parallaxYaw)*u,this.parallaxPitch+=(N.clamp(r,-1,1)*.042-this.parallaxPitch)*u;const d=N.clamp(this.diveProgress,0,1),f=N.degToRad(35),v=N.degToRad(38),m=N.degToRad(32),p=this.targetTiltRad-this.parallaxPitch,y=N.lerp(p,v,this.vistaSweepBlend),b=N.lerp(y,m,this.victoryOrbitBlend),x=N.lerp(b,f,d),w=(x-this.currentTiltRad)*26-this.tiltVelocity*10.4;this.tiltVelocity+=w*a,this.currentTiltRad+=this.tiltVelocity*a;const C=this.diveTimer<l?x:this.currentTiltRad,P=Math.max(0,Math.min(1,o)),L=(P-this.punchPos)*145-this.punchVel*19;this.punchVel+=L*a,this.punchPos=N.clamp(this.punchPos+this.punchVel*a,0,1.15);const O=Math.max(this.punchPos,P*.65),D=this.baseFovDeg-O*2.15;Math.abs(this.camera.fov-D)>.01&&(this.camera.fov=D,this.camera.updateProjectionMatrix());const R=this.viewportW/Math.max(1,this.viewportH),_=1+Math.max(0,C-N.degToRad(24))*(R<.78?.11:.28),A=N.lerp(1,R<.78?1.055:1.045,d),E=N.lerp(1,1.05,this.vistaSweepBlend),F=N.lerp(1,1.04,this.victoryOrbitBlend),z=1-Math.max(this.smoothOverdrive*.045,this.smoothExternalZoom*.065),K=this.baseCamDist*_*A*E*F*z-O*.42;s?this.orbitPhase=Math.sin(e*.24)*.2:this.orbitPhase*=Math.max(0,1-a*6.5);const Y=Math.sin(e*.48)*N.degToRad(14)*this.victoryOrbitBlend,X=this.vistaSweepSign*N.degToRad(16)*this.vistaSweepBlend,V=this.orbitPhase*d+Y+X+this.parallaxYaw*(1-d*.65)*(1-this.victoryOrbitBlend)*(1-this.vistaSweepBlend);let ee=0,he=0;t>.001&&(ee=(Math.sin(e*63)+Math.cos(e*91))*.13*t,he=(Math.cos(e*77)-Math.sin(e*53))*.13*t);const dt=Math.sin(C)*K,Rt=Math.cos(C)*K;this.camera.position.set(Math.sin(V)*dt+ee,Rt,Math.cos(V)*dt+he);const mt=R<.78?-.1:0,vi=R<.78?.12:.04,gi=N.lerp(mt,vi,d),yi=N.lerp(-.18,-.22,d);this.camera.lookAt(ee*.25,yi,gi+he*.25)}getActivePalette(){return zs[this.activeTheme.id]??zs.theme_copper_atelier}getActiveActVesselStyle(){return Fs[this.activeActIndex]??Fs[1]}getActiveSkyPalette(){if(this.worldEnv)return this.worldEnv.getActSkyPalette(this.activeActIndex);const e=this.getActiveActVesselStyle();return{skyTop:new I(e.skyTopFallback),skyHorizon:new I(e.skyHorizonFallback),keyLight:new I(e.keyLightFallback),rimLight:new I(e.rimLightFallback),fogColor:new I(e.fogFallback)}}applyVisualAtmosphere(){const e=this.getActiveActVesselStyle(),t=this.getActiveSkyPalette(),s=this.activeActIndex===5;this.scene.background=null,this.scene.fog instanceof ps&&(this.scene.fog.color.copy(t.fogColor),this.scene.fog.density=s?.0022:.0018);const i=t.keyLight.clone(),a=t.rimLight.clone(),o=t.skyTop.clone().lerp(new I("#ffffff"),s?.25:.45),n=t.skyHorizon.clone().multiplyScalar(s?.22:.36);this.keyLight.color.copy(i),this.keyLight.intensity=s?1.55:1.8,this.rimLight.color.copy(a),this.rimLight.intensity=s?1.15:1.28,this.spotLight.color.copy(i),this.underLight.color.set(e.underLight),this.underLight.intensity=s?.92:1.05,this.ambientLight.color.copy(o),this.ambientLight.groundColor.copy(n),this.ambientLight.intensity=s?.45:.72;const r=this.membraneMat.uniforms;r.uSpectralShift.value=this.activeTheme.spectralShift,r.uSaturationBoost.value=this.activeTheme.saturationBoost,r.uKeyLightColor.value.copy(i),r.uRimLightColor.value.copy(a),r.uActIndex&&(r.uActIndex.value=this.activeActIndex),r.uSkyTop&&r.uSkyTop.value.copy(t.skyTop),r.uSkyHorizon&&r.uSkyHorizon.value.copy(t.skyHorizon);const l=this.floorMat.uniforms;l.uFloorTint.value.set(e.floorTint),l.uKeyLightColor.value.copy(i),l.uRimLightColor.value.copy(a),l.uSpectralShift.value=this.activeTheme.spectralShift,l.uActIndex&&(l.uActIndex.value=this.activeActIndex),l.uSkyTop&&l.uSkyTop.value.copy(t.skyTop),l.uSkyHorizon&&l.uSkyHorizon.value.copy(t.skyHorizon),this.styleChamberBezelMaterials(),this.styleWorkbenchMaterials()}applyTheme(e){this.activeTheme=e,this.applyVisualAtmosphere()}styleWorkbenchMaterials(){if(!this.workbenchRoot)return;const e=this.getActiveActVesselStyle(),t=this.getActivePalette(),s=this.activeTheme.id!=="theme_copper_atelier";this.workbenchRoot.traverse(i=>{if(!(i instanceof T))return;const a=i.name.toLowerCase(),o=i.material;o instanceof $&&(a.includes("vessel_hull")||a.includes("slate")||a.includes("basalt")?(o.color.set(e.hullColor),s&&o.color.lerp(this.tmpColor.set(t.bezelColor),.35),o.metalness=e.hullMetalness,o.roughness=e.hullRoughness,o.envMapIntensity=.85,o.normalMap=this.textures.basaltNormal,o.normalScale.set(.14,.14),o.needsUpdate=!0):a.includes("crown")||a.includes("titanium")?(o.color.set(e.crownColor),s&&o.color.lerp(this.tmpColor.set(t.workbenchTitanium),.35),o.roughness=.24,o.metalness=this.activeActIndex===1||this.activeActIndex===4?.42:.86,o.envMapIntensity=.84,o.normalMap=this.textures.copperNormal,o.normalScale.set(.1,.1),o.needsUpdate=!0):a.includes("ribs")||a.includes("champagne")||a.includes("astrolabe")||a.includes("bronze")||a.includes("brass")?(o.color.set(e.trimColor),o.emissive.set(e.trimEmissive),o.emissiveIntensity=e.trimEmissiveIntensity,o.roughness=.2,o.metalness=.94,o.envMapIntensity=.9,o.needsUpdate=!0):a.includes("well_depth")?(o.color.set(e.trimColor),o.emissive.set(e.underLight),o.emissiveIntensity=.48,o.roughness=.22,o.metalness=.86,o.needsUpdate=!0):a.includes("glass")&&(o.color.set(e.glassColor),o.emissive.set(e.underLight),o.emissiveIntensity=.14,o.roughness=.06,o.metalness=.28,o.envMapIntensity=.88,o.needsUpdate=!0))})}styleChamberBezelMaterials(){if(!this.activeChamberMesh)return;const e=this.activeTheme,t=this.getActivePalette(),s=this.getActiveActVesselStyle(),i=e.id!=="theme_copper_atelier";let a=null;e.id==="theme_murano_glass"&&this.textures.muranoAlbedo?a=this.textures.muranoAlbedo:e.id==="theme_kyoto_kintsugi"&&this.textures.kintsugiAlbedo&&(a=this.textures.kintsugiAlbedo),this.activeChamberMesh.traverse(o=>{if(!(o instanceof T))return;const n=o.material;if(!(n instanceof $))return;const r=o.name.toLowerCase();if(r.includes("bezel"))n.color.set(s.bezelColor),n.emissive.set(s.bezelEmissive),n.emissiveIntensity=this.activeActIndex===3?.22:.06,n.metalness=s.bezelMetalness,n.roughness=s.bezelRoughness,i&&(n.color.lerp(this.tmpColor.set(t.bezelColor),.58),n.metalness=e.id==="theme_murano_glass"?.62:.86,n.roughness=e.id==="theme_murano_glass"?.15:.26),n.envMapIntensity=.82,n.map=a,n.normalMap=this.textures.copperNormal,n.normalScale.set(.14,.14),n.roughnessMap=null,n.needsUpdate=!0;else if(r.includes("hex_adapter")||r.includes("obsidian_armor"))n.color.set(s.hullColor).multiplyScalar(this.activeActIndex===5?.85:.55),n.emissive.set(this.activeActIndex===5?"#121828":"#000000"),n.emissiveIntensity=this.activeActIndex===5?.14:0,n.metalness=Math.max(.55,s.hullMetalness),n.roughness=.24,n.envMapIntensity=.72,n.needsUpdate=!0;else if(r.includes("brass")){const l=this.activeFrameShape==="split";n.color.set(s.trimColor),i&&n.color.lerp(this.tmpColor.set(t.trimColor),.45),n.emissive.set(s.trimEmissive),n.emissiveIntensity=l?Math.max(.16,s.trimEmissiveIntensity):s.trimEmissiveIntensity,n.metalness=l?.96:.94,n.roughness=l?.14:.18,n.envMapIntensity=l?1.06:.88,n.needsUpdate=!0}else r.includes("rim_glow")&&(n.color.set(s.trimColor),n.emissive.set(s.underLight),n.emissiveIntensity=.24,n.needsUpdate=!0)})}setChamberGeometry(e){const t=on[e.frameShape];this.membraneMat.uniforms.uFrameShape.value=t,this.membraneMat.uniforms.uIsCatenoidFrame.value=e.frameShape==="catenoid"?1:0,this.membraneMat.uniforms.uCatenoidCurvature.value=e.catenoidCurvature,this.floorMat.uniforms.uFrameShape&&(this.floorMat.uniforms.uFrameShape.value=t),this.floorMat.uniforms.uSplitBridge&&(this.floorMat.uniforms.uSplitBridge.value=e.frameShape==="split"?1:0);const s=e.frameShape==="split";this.submergedInnerRing&&(this.submergedInnerRing.visible=!s),this.splitMiniAstrolabeLeft&&(this.splitMiniAstrolabeLeft.visible=s),this.splitMiniAstrolabeRight&&(this.splitMiniAstrolabeRight.visible=s),this.resonanceRingMat&&(this.resonanceRingMat.uniforms.uFrameShape.value=t);const i=Ns[e.actId]??1;if((this.activeActId!==e.actId||this.activeActIndex!==i)&&(this.activeActId=e.actId,this.activeActIndex=i,this.worldEnv?.setAct(i),this.applyVisualAtmosphere()),this.lastChamberId!==e.id&&(this.lastChamberId=e.id,this.seenPulseIds.clear(),this.seenStitchIds.clear(),this.shatterSystem.clear(),this.renderer&&(this.gpuFluid.reset(e),this.bindGpuOpticalTexture())),this.activeFrameShape!==e.frameShape||!this.activeChamberMesh){this.activeChamberMesh&&(this.chamberRoot.remove(this.activeChamberMesh),this.disposeObject(this.activeChamberMesh));const a=`chamber_${e.frameShape}`,o=this.modelTemplates.get(a)??this.modelTemplates.get("chamber_circle");if(o){const n=this.cloneWithUniqueMaterials(o);n.scale.setScalar(B),this.chamberRoot.add(n),this.activeChamberMesh=n,this.activeFrameShape=e.frameShape,this.styleChamberBezelMaterials()}}this.clearHazards();for(const a of e.features)this.spawnHazardVisual(a)}clearHazards(){for(const e of this.hazards)if(this.hazardGroup.remove(e.root),this.disposeObject(e.root),e.disposableGeoms)for(const t of e.disposableGeoms)t.dispose();this.hazards=[]}spawnHazardVisual(e){const t=e.x*B,s=-e.y*B,i=e.radius*B;if(e.kind==="pin"){const a=this.modelTemplates.get("tension_pin");if(!a)return;const o=this.cloneWithUniqueMaterials(a);o.traverse(n=>{if(!(n instanceof T)||!(n.material instanceof $))return;const r=n.name.toLowerCase();if(r==="crystal_tip"){const l=new H({vertexShader:Le,fragmentShader:$e,uniforms:{uDeepColor:{value:new I("#241404")},uEdgeColor:{value:new I("#e8be70")},uTime:{value:0},uFlare:{value:.25}}});n.material.dispose(),n.material=l}else r==="spindle"?(n.material.color.set("#0b0f18"),n.material.metalness=.9,n.material.roughness=.18,n.material.envMapIntensity=.72):r==="collar"&&(n.material.color.set("#b8945c"),n.material.metalness=.94,n.material.roughness=.18,n.material.envMapIntensity=.85)}),o.position.set(t,0,s),o.scale.setScalar(Math.max(.26,i*1.5)),this.hazardGroup.add(o),this.hazards.push({feature:e,root:o});return}if(e.kind==="rotating_arm"){const a=this.modelTemplates.get("rotating_arm");if(!a)return;const o=this.cloneWithUniqueMaterials(a);o.traverse(n=>{if(!(n instanceof T)||!(n.material instanceof $))return;const r=n.name.toLowerCase();r.includes("blade")?(n.material.color.set("#b89254"),n.material.emissive.set("#000000"),n.material.emissiveIntensity=0,n.material.metalness=.94,n.material.roughness=.22,n.material.envMapIntensity=.78):r.includes("hub")?(n.material.color.set("#0b0f18"),n.material.emissive.set("#000000"),n.material.emissiveIntensity=0,n.material.metalness=.9,n.material.roughness=.16,n.material.envMapIntensity=.72):r.includes("plow")&&(n.material.color.set("#d9b066"),n.material.emissive.set("#a87424"),n.material.emissiveIntensity=.35,n.material.metalness=.85,n.material.roughness=.18),n.material.needsUpdate=!0}),o.position.set(t,.03,s),o.scale.set(i,B*.34,i),this.hazardGroup.add(o),this.hazards.push({feature:e,root:o});return}if(e.kind==="sunbeam"){const a=new U;a.position.set(t,0,s);const o=this.activeActId==="act_5_obsidian",n=o?"#a4b8ff":"#ffe8a8",r=new nt(i*1.22,4.4,32,1,!0),l=new H({vertexShader:Ws,fragmentShader:Us,transparent:!0,depthWrite:!1,blending:j,side:J,uniforms:{uColor:{value:new I(n)},uTime:{value:0}}}),c=new T(r,l);c.position.y=2.05,c.renderOrder=7,a.add(c);const h=new H({vertexShader:pe,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:j,uniforms:{uColor:{value:new I(n)},uOpacity:{value:o?.32:.48},uTime:{value:0},uMode:{value:0}}}),u=new T(this.unitPlaneGeom,h);u.position.y=.04,u.scale.setScalar(i*2.3),u.renderOrder=6,a.add(u),this.hazardGroup.add(a),this.hazards.push({feature:e,root:a,mat:l,disposableGeoms:[r]});return}if(e.kind==="frost_vent"||e.kind==="molten_vent"){const a=e.kind==="molten_vent",o=new H({vertexShader:pe,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:j,uniforms:{uColor:{value:new I(a?"#ff571a":"#58dcff")},uOpacity:{value:.78},uTime:{value:0},uMode:{value:a?2:1}}}),n=new T(this.unitPlaneGeom,o);n.position.set(t,.045,s),n.scale.setScalar(i*2.2),n.renderOrder=6,this.hazardGroup.add(n),this.hazards.push({feature:e,root:n,mat:o});return}if(e.kind==="twin_drop"){const a=new U;a.position.set(t,0,s);const o=this.modelTemplates.get("dew_orb");let n;o&&(n=this.cloneWithUniqueMaterials(o),n.scale.setScalar(.2),n.position.y=1.6,a.add(n));const r=new H({vertexShader:pe,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:j,uniforms:{uColor:{value:new I("#9deeff")},uOpacity:{value:.52},uTime:{value:0},uMode:{value:1}}}),l=new T(this.unitPlaneGeom,r);l.position.y=.04,l.scale.setScalar(i*2),l.renderOrder=6,a.add(l),this.hazardGroup.add(a),this.hazards.push({feature:e,root:a,mat:r,extra:n})}}screenToArena(e,t){if(!this.renderer)return null;const s=this.renderer.domElement.getBoundingClientRect();if(s.width<=0||s.height<=0)return null;this.tmpNdc.x=(e-s.left)/s.width*2-1,this.tmpNdc.y=-((t-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.tmpNdc,this.camera),this.vesselPivot.updateMatrixWorld(),this.tmpNormal3.set(0,1,0).transformDirection(this.vesselPivot.matrixWorld).normalize(),this.tmpVec3.setFromMatrixPosition(this.vesselPivot.matrixWorld),this.arenaPlane.setFromNormalAndCoplanarPoint(this.tmpNormal3,this.tmpVec3);const i=this.raycaster.ray.intersectPlane(this.arenaPlane,this.tmpVec3);return i?(this.vesselPivot.worldToLocal(i),{x:i.x/B,y:-i.z/B}):null}arenaToScreen(e,t){if(!this.renderer)return{x:this.viewportW*.5,y:this.viewportH*.5};const s=this.renderer.domElement.getBoundingClientRect();return this.vesselPivot.updateMatrixWorld(),this.tmpVec3.set(e*B,.12,-t*B),this.vesselPivot.localToWorld(this.tmpVec3),this.tmpVec3.project(this.camera),{x:s.left+(this.tmpVec3.x*.5+.5)*s.width,y:s.top+(-this.tmpVec3.y*.5+.5)*s.height}}spawnBurstParticles(e,t,s,i){const a=this.prevIsTitleMode;if(a&&Math.hypot(e,t)>.95)return;const o=this.isCurrentlyZenMode,n=a?Math.random()<.55?"#ffe39b":"#64ebfa":s;this.tmpColor.set(n);const r=e*B,l=-t*B,c=a?Math.min(12,Math.max(5,Math.round(i*.45))):Math.min(44,Math.max(8,Math.round(i*.72))),h=a?.62:i>=30?1.28:i>=18?1.05:.85,u=o?"rainbow":a;this.shatterSystem.spawnShatter(r,.14,l,n,c,h,u),!a&&!o&&i>=18&&this.triggerCameraPunch(Math.min(.85,(i-10)/38));const d=Math.min(Math.round(i*.55),32);for(let f=0;f<d;f++){const v=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%ke;const m=Math.random()*Math.PI*2,p=.8+Math.random()*2.9;v.active=!0,v.x=r+(Math.random()-.5)*.08,v.y=.12+Math.random()*.12,v.z=l+(Math.random()-.5)*.08,v.vx=Math.cos(m)*p,v.vy=1.5+Math.random()*2.5,v.vz=Math.sin(m)*p,v.r=this.tmpColor.r,v.g=this.tmpColor.g,v.b=this.tmpColor.b,v.maxLife=.28+Math.random()*.34,v.life=v.maxLife,v.size=.18+Math.random()*.3}}render(e,t){if(!this.renderer||this.contextLost)return;const s=e,i=Math.min(.05,Math.max(.001,t));if(this.quality.recordFrame(i*1e3),this.quality.tier!==this.lastAppliedTier){this.lastAppliedTier=this.quality.tier;const V=this.computeEffectiveDpr();this.renderer.setPixelRatio(V),this.renderer.setSize(this.viewportW,this.viewportH,!1),this.composer&&(this.composer.setPixelRatio(V),this.composer.setSize(this.viewportW,this.viewportH)),this.bloomPass&&this.bloomPass.setSize(Math.max(1,Math.floor(this.viewportW*.5)),Math.max(1,Math.floor(this.viewportH*.5))),this.quality.meshSegments!==this.lastMeshSegments&&this.buildMembraneMesh(this.quality.meshSegments)}if(s.isTitleMode&&!this.prevIsTitleMode){this.shatterSystem.clear(),this.prevBubbleMap.clear();for(let V=0;V<ke;V++)this.particles[V].active=!1}this.isCurrentlyZenMode=!!s.isZenMode,s.theme.id!==this.activeTheme.id&&this.applyTheme(s.theme),(s.chamber.frameShape!==this.activeFrameShape||s.chamber.id!==this.lastChamberId)&&this.setChamberGeometry(s.chamber),!s.isTitleMode&&this.previewActOverride!==null&&(this.previewActOverride=null);const a=typeof s.previewActIndex=="number"&&s.previewActIndex>=1&&s.previewActIndex<=5?Math.round(s.previewActIndex):null,o=typeof s.actIndex=="number"&&s.actIndex>=1&&s.actIndex<=5?Math.round(s.actIndex):null,n=s.isTitleMode?a??this.previewActOverride??1:o??Ns[s.chamber.actId]??1;n!==this.activeActIndex&&(this.activeActIndex=n,this.worldShiftFlash=1,this.gpuFluid.triggerWorldShiftBloom(),this.worldEnv?.setAct(n),this.applyVisualAtmosphere()),this.worldShiftFlash>0&&(this.worldShiftFlash=Math.max(0,this.worldShiftFlash-i/.7));const r=s.audioBands,l=r?N.clamp(r.bass,0,1):0,c=r?N.clamp(r.mid,0,1):0,h=r?N.clamp(r.treble,0,1):0,u=r?N.clamp(r.beatPulse,0,1):0,d=Math.min(1,i*14);this.smoothAudioBass+=(l-this.smoothAudioBass)*d,this.smoothBeatPulse+=(u-this.smoothBeatPulse)*d,this.gpuFluid.setAudioResonance(this.smoothAudioBass,this.smoothBeatPulse),this.uploadFluidTexture(s),this.stepGpuOpticalFluid(s,i),this.bindGpuOpticalTexture();const f=this.membraneMat.uniforms;f.uTime.value=s.time;const v=typeof s.catenoidBreath=="number"?s.catenoidBreath:0;f.uCatenoidCurvature.value=s.chamber.catenoidCurvature+v*.18,this.activeChamberMesh&&s.chamber.frameShape==="catenoid"?this.activeChamberMesh.scale.set(B,B*(1+v*.2),B):this.activeChamberMesh&&this.activeChamberMesh.scale.setScalar(B),f.uRimDanger.value=s.rimDanger,f.uHitstopFlash.value=s.hitstopFlash,f.uTouchPos.value.set(s.touchPos.x,s.touchPos.y,s.touchActive?1:0);const m=s.focalSpot;if(m&&!s.isTitleMode){if(f.uFocalSpot&&f.uFocalSpot.value.set(m.x,m.y,m.radius,1),this.floorMat.uniforms.uFocalSpot&&this.floorMat.uniforms.uFocalSpot.value.set(m.x,m.y,m.radius,1),this.focalSpotMesh&&this.focalSpotMat){this.focalSpotMesh.visible=!0,this.focalSpotMesh.position.set(m.x*B,2.35,-m.y*B);const V=Math.max(.55,m.radius*B*1.45);this.focalSpotMesh.scale.set(V,1,V),this.focalSpotMat.uniforms.uTime.value=s.time}}else f.uFocalSpot&&f.uFocalSpot.value.set(0,0,0,0),this.floorMat.uniforms.uFocalSpot&&this.floorMat.uniforms.uFocalSpot.value.set(0,0,0,0),this.focalSpotMesh&&(this.focalSpotMesh.visible=!1);const p=f.uHoles.value,y=Math.min(6,s.holes.length);f.uHoleCount.value=y;for(let V=0;V<6;V++)if(V<y){const ee=s.holes[V];p[V].set(ee.x,ee.y,ee.radius,ee.state==="ruptured"?2:1)}else p[V].set(0,0,0,0);s.boss&&s.boss.def.id==="boss_absolute_zero"?f.uBossDome.value.set(s.boss.x,s.boss.y,.54,-.44):s.boss&&s.boss.domeRadius>.01?f.uBossDome.value.set(s.boss.x,s.boss.y,s.boss.domeRadius,.42):f.uBossDome.value.set(0,0,0,0),this.floorMat.uniforms.uTime.value=s.time,s.hitstopFlash>this.prevHitstopFlash+.18&&this.triggerCameraPunch(Math.min(.95,s.hitstopFlash*.92)),this.prevHitstopFlash=s.hitstopFlash;const b=typeof s.feverProgress=="number"?s.feverProgress:typeof s.resonance=="number"?s.resonance:0,x=N.clamp(b,0,1),S=s.zoneActive?1:0,M=s.overdriveActive||s.zoneActive?1:0;if(this.smoothResonance+=(x-this.smoothResonance)*Math.min(1,i*10),this.smoothOverdrive+=(M-this.smoothOverdrive)*Math.min(1,i*8),this.smoothZoneActive+=(S-this.smoothZoneActive)*Math.min(1,i*8),f.uResonance&&(f.uResonance.value=this.smoothResonance),f.uOverdrive&&(f.uOverdrive.value=this.smoothOverdrive),f.uZoneActive&&(f.uZoneActive.value=this.smoothZoneActive),f.uReagentStyle){const V=this.activeActIndex===3?.78:0,ee=Math.min(1,this.smoothOverdrive*.92+(this.activeActIndex===1?.28:0)),dt=s.stitches.some(mt=>mt.life>0&&mt.isTesla)?1:this.activeActIndex===2?.35:0,Rt=this.activeActIndex===5?.85:0;f.uReagentStyle.value.set(V,ee,dt,Rt)}this.floorMat.uniforms.uOverdrive&&(this.floorMat.uniforms.uOverdrive.value=this.smoothOverdrive),this.floorMat.uniforms.uZoneActive&&(this.floorMat.uniforms.uZoneActive.value=this.smoothZoneActive);const w=typeof s.chainBloom=="number"?N.clamp(s.chainBloom,0,1):0,C=typeof s.cameraZoom=="number"?N.clamp(s.cameraZoom,0,1):0;this.smoothExternalZoom+=(C-this.smoothExternalZoom)*Math.min(1,i*7.5);const P=Math.max(this.worldShiftFlash,this.gpuFluid.getWorldShiftBloom());f.uWorldShift&&(f.uWorldShift.value=P),f.uAudioBass&&(f.uAudioBass.value=this.smoothAudioBass),f.uBeatPulse&&(f.uBeatPulse.value=this.smoothBeatPulse),this.floorMat.uniforms.uAudioBass&&(this.floorMat.uniforms.uAudioBass.value=this.smoothAudioBass),this.floorMat.uniforms.uBeatPulse&&(this.floorMat.uniforms.uBeatPulse.value=this.smoothBeatPulse),this.bloomPass&&(this.bloomPass.strength=.16+this.smoothOverdrive*.12+w*.12+s.hitstopFlash*.08+P*.07+this.smoothBeatPulse*.035),this.updateChamberDangerGlow(s.time,s.rimDanger,this.smoothResonance,this.smoothOverdrive),this.updateResonanceBezelRing(s.time,this.smoothResonance,this.smoothOverdrive,s.isTitleMode);const L=s.vesselTilt?s.vesselTilt.x:s.chamber.gravitySlope.x*.35,O=s.vesselTilt?s.vesselTilt.y:s.chamber.gravitySlope.y*.35,D=N.clamp(-L*.34,-.14,.14),R=N.clamp(O*.34,-.14,.14),k=Math.min(1,i*7.5);this.vesselTiltX+=(R-this.vesselTiltX)*k,this.vesselTiltZ+=(D-this.vesselTiltZ)*k,this.vesselPivot.rotation.set(this.vesselTiltX,0,this.vesselTiltZ);const _=typeof s.vistaPulse=="number"?s.vistaPulse:0;!s.isTitleMode&&_>.72&&this.prevVistaPulse<=.72&&(this.vistaSweepTimer=0,this.vistaSweepSign=this.activeActIndex%2===0?-1:1),s.touchActive&&this.vistaSweepTimer<1.9&&(this.vistaSweepTimer=1.9),this.prevVistaPulse=_,this.astrolabeAngleOuter+=i*(.12+this.smoothBeatPulse*.28+this.smoothOverdrive*.18),this.astrolabeAngleInner-=i*(.21+this.smoothAudioBass*.36+this.smoothOverdrive*.25),this.submergedOuterRing&&(this.submergedOuterRing.rotation.z=this.astrolabeAngleOuter),this.submergedInnerRing&&(this.submergedInnerRing.rotation.z=this.astrolabeAngleInner),this.splitMiniAstrolabeLeft&&(this.splitMiniAstrolabeLeft.rotation.z=this.astrolabeAngleInner*1.15),this.splitMiniAstrolabeRight&&(this.splitMiniAstrolabeRight.rotation.z=-this.astrolabeAngleInner*1.15),this.submergedOuterMat&&(this.submergedOuterMat.emissiveIntensity=.35+this.smoothBeatPulse*.42),this.submergedInnerMat&&(this.submergedInnerMat.emissiveIntensity=.4+this.smoothAudioBass*.48),this.underLight.intensity=(this.activeActIndex===5?.92:1.05)+this.smoothBeatPulse*.35,this.updateBubblesAndLasso(s,i),this.updateMilestone2Spectacles(s,i),this.updateHazards(s),this.updateEnemies(s,i),this.updateDews(s),this.updateBoss(s,i),this.updateRelicGallery(s,i),this.updateThumbRing(s),this.updateOnboardingGuide(s,i),this.updatePulses(s.pulses,s.time),this.updateStitches(s.stitches,s.time),this.updateParticles(i),this.shatterSystem.update(i),this.updateDeepShadows(s);const A=s.mode==="victory"||!!s.isVictoryMode||this.victoryModeFlag;if(A&&!s.isTitleMode){if(this.victorySparkAccum+=i,this.victorySparkAccum>=1.05){this.victorySparkAccum=0;const V=Math.random()*Math.PI*2,ee=.45+Math.random()*.4,he=this.getActiveActVesselStyle();this.shatterSystem.spawnShatter(Math.cos(V)*ee*B,.18,-Math.sin(V)*ee*B,he.trimColor,10,.78,!0)}}else this.victorySparkAccum=0;const E=s.chamber.frameShape==="catenoid"||s.chamber.catenoidCurvature>=.18||s.boss!==null;this.targetTiltRad=N.degToRad(s.isZenMode?29:E?31:27);const F=typeof s.cameraPunch=="number"?s.cameraPunch:0,z=s.parallaxTarget?s.parallaxTarget.x:s.touchActive?s.touchPos.x:0,K=s.parallaxTarget?s.parallaxTarget.y:s.touchActive?s.touchPos.y:0;this.updateCameraTransform(s.time,s.shakeAmount,s.isTitleMode,A,i,F,z,K);const Y=typeof s.combo=="number"?N.clamp(s.combo/4,0,1.5):0,X=typeof s.bossPhase=="number"?s.bossPhase:s.boss?s.boss.phaseIndex:0;this.worldIntensityState.combo=Y,this.worldIntensityState.overdrive=this.smoothOverdrive,this.worldIntensityState.danger=N.clamp(s.rimDanger,0,1),this.worldIntensityState.parallaxX=z,this.worldIntensityState.parallaxY=K,this.worldIntensityState.isTitle=s.isTitleMode,this.worldIntensityState.bass=this.smoothAudioBass,this.worldIntensityState.mid=c,this.worldIntensityState.treble=h,this.worldIntensityState.beatPulse=this.smoothBeatPulse,this.worldIntensityState.bossPhase=X,this.worldIntensityState.bossActive=s.boss!==null,this.worldIntensityState.vistaPulse=typeof s.vistaPulse=="number"?s.vistaPulse:0,this.worldEnv?.update(s.time,i,this.worldIntensityState),this.composer&&this.quality.bloomEnabled?this.composer.render():this.renderer.render(this.scene,this.camera)}stepGpuOpticalFluid(e,t){if(this.gpuFluid.setCpuFluidHint(this.fluidTexture,e.isTitleMode?.04:.09),e.touchActive){const a=this.prevTouchActive?e.touchPos.x-this.prevTouchPos.x:e.touchVel.x*t,o=this.prevTouchActive?e.touchPos.y-this.prevTouchPos.y:e.touchVel.y*t;e.isTitleMode?this.gpuFluid.injectTitleRipple(e.touchPos.x,e.touchPos.y,a,o,!this.prevTouchActive):this.gpuFluid.injectStylus(e.touchPos.x,e.touchPos.y,a,o,1),this.prevTouchPos.x=e.touchPos.x,this.prevTouchPos.y=e.touchPos.y,this.prevTouchActive=!0}else this.prevTouchActive=!1;this.tmpActiveIds.clear();for(const a of e.pulses)if(!(a.life<=0)&&(this.tmpActiveIds.add(a.id),!this.seenPulseIds.has(a.id))){this.seenPulseIds.add(a.id);const o=(a.colorHex||"").toLowerCase(),n=a.strength>=1.28||o.includes("ffd")||o.includes("ffe")||o.includes("f5c")||o.includes("ffc");e.isTitleMode?this.gpuFluid.injectTitleRipple(a.x,a.y,0,0,!0):n?this.gpuFluid.injectClutchWeld(a.x,a.y,Math.max(.45,a.maxRadius*.72)):this.gpuFluid.injectPearl(a.x,a.y,Math.max(.24,a.maxRadius*.65),a.strength)}for(const a of this.seenPulseIds)this.tmpActiveIds.has(a)||this.seenPulseIds.delete(a);for(let a=0;a<Math.min(6,e.holes.length);a++){const o=e.holes[a];this.gpuFluid.injectHole(o.x,o.y,o.radius,o.state)}this.tmpActiveIds.clear();for(const a of e.stitches)a.life<=0||(this.tmpActiveIds.add(a.id),this.seenStitchIds.has(a.id)||(this.seenStitchIds.add(a.id),this.gpuFluid.injectStitch(a.x1,a.y1,a.x2,a.y2,a.isTesla)));for(const a of this.seenStitchIds)this.tmpActiveIds.has(a)||this.seenStitchIds.delete(a);const s=Math.min(10,e.enemies.length);for(let a=0;a<s;a++){const o=e.enemies[a],n=o.kind==="meniscus_leech"?.35:.08;this.gpuFluid.injectWake(o.x,o.y,o.vx,o.vy,Math.max(.06,o.radius*.95),n)}if(e.boss&&this.gpuFluid.injectWake(e.boss.x,e.boss.y,0,0,.16,.2),this.activeActIndex===2&&!e.isTitleMode&&(this.monsoonRainAccum+=t,this.monsoonRainAccum>=.62)){this.monsoonRainAccum=0;const a=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*.72;typeof this.gpuFluid.injectRaindrop=="function"&&this.gpuFluid.injectRaindrop(Math.cos(a)*o,Math.sin(a)*o,.78)}const i=e.hitstopActive?t*.25:t;this.gpuFluid.step(i,e.chamber)}uploadFluidTexture(e){const t=e.fluid,s=t.simWidth,i=t.simHeight;(s!==this.fluidWidth||i!==this.fluidHeight)&&(this.fluidWidth=s,this.fluidHeight=i,this.fluidUint8=new Uint8Array(s*i*4),this.fluidTexture.dispose(),this.fluidTexture=new Zt(this.fluidUint8,s,i,ct,Tt),this.fluidTexture.magFilter=ge,this.fluidTexture.minFilter=ge,this.fluidTexture.wrapS=Oe,this.fluidTexture.wrapT=Oe,this.fluidTexture.generateMipmaps=!1,this.fluidTexture.flipY=!1);const a=t.getThicknessData(),o=this.fluidUint8,n=o.length;for(let r=0;r<n;r++){const l=a[r];o[r]=l<=0?0:l>=1?255:l*255+.5|0}this.fluidTexture.needsUpdate=!0}sampleSurfaceHeight(e,t,s){const i=e*e+t*t,a=Math.sqrt(i),o=1-N.smoothstep(a,.68,.9),n=s.fluid;let r=0;if(typeof n.sampleWaveHeight=="function")r=N.clamp(n.sampleWaveHeight(e,t),-1,1)*.46;else{const v=s.fluid.simWidth,m=s.fluid.simHeight,p=Math.max(0,Math.min(v-1,Math.round((e*.5+.5)*(v-1)))),y=Math.max(0,Math.min(m-1,Math.round((t*.5+.5)*(m-1))));r=((s.fluid.getThicknessData()[(y*v+p)*4+1]??.5)-.5)*2}const l=N.clamp(r*.48,-.28,.32)*o,c=-.088*(1-Math.min(1,i)),h=N.smoothstep(a,.82,1)*.078,u=e*e-t*t,f=s.chamber.frameShape==="catenoid"?.22*B:s.chamber.catenoidCurvature*.62*Math.max(0,1-Math.max(0,(a-.58)/.4));return l+c+h+u*f}sampleSurfaceSlope(e,t,s){const i=s.fluid;if(typeof i.sampleWaveSlope=="function")return i.sampleWaveSlope(e,t);const a=.04,o=this.sampleSurfaceHeight(e+a,t,s),n=this.sampleSurfaceHeight(e-a,t,s),r=this.sampleSurfaceHeight(e,t+a,s),l=this.sampleSurfaceHeight(e,t-a,s);return{x:(o-n)/(2*a*B),y:(r-l)/(2*a*B)}}updateDeepShadows(e){if(!this.deepShadowMesh)return;this.vesselPivot.updateMatrixWorld();const t=-4.8/9.4,s=-5.2/9.4,i=We+.04;let a=0;const o=(n,r,l,c)=>{if(a>=bt)return;this.tmpVec3.set(n,r,l),this.vesselPivot.localToWorld(this.tmpVec3);const h=Math.max(.25,this.tmpVec3.y-i),u=this.tmpVec3.x+h*t,d=this.tmpVec3.z+h*s,f=c*(1+h*.16);this.shadowDummy.position.set(u,i,d),this.shadowDummy.rotation.set(0,0,0),this.shadowDummy.scale.set(f*2.2,1,f*2.2),this.shadowDummy.updateMatrix(),this.deepShadowMesh.setMatrixAt(a++,this.shadowDummy.matrix)};if(e.boss&&this.activeBossModel&&this.activeBossModel.visible){const n=this.activeBossModel.position;o(n.x,n.y+.35,n.z,.92)}for(const n of e.enemies){const r=this.enemyVisuals.get(n.id);if(!r)continue;const l=r.root.position;o(l.x,l.y+.14,l.z,Math.max(.38,n.radius*B*2.15))}for(const n of this.hazards)if(n.feature.kind==="pin")o(n.root.position.x,n.root.position.y+.16,n.root.position.z,.24);else if(n.feature.kind==="rotating_arm"){const r=n.root.rotation.y,l=n.feature.radius*B;for(const c of[0,.45,.85])o(n.root.position.x+Math.cos(-r)*l*c,n.root.position.y+.08,n.root.position.z+Math.sin(-r)*l*c,c===0?.24:.16)}for(const[,n]of this.dewVisuals)o(n.position.x,n.position.y+.16,n.position.z,.18);for(let n=0;n<this.bubbleSlots.length;n++){const r=this.bubbleSlots[n].mesh;r.visible&&o(r.position.x,r.position.y,r.position.z,Math.max(.28,r.scale.x*.92))}for(let n=0;n<this.broodEggSlots.length;n++){const r=this.broodEggSlots[n].root;r.visible&&o(r.position.x,r.position.y+.18,r.position.z,.28)}this.relicStageGroup.visible&&this.relicModel&&o(0,1,.12,.96),this.shardShadowBuf.length=0,this.shatterSystem.collectShadowCasters(this.shardShadowBuf,24);for(let n=0;n<this.shardShadowBuf.length;n++){const r=this.shardShadowBuf[n];o(r.x,r.y,r.z,r.radius)}for(let n=a;n<bt;n++)this.deepShadowMesh.setMatrixAt(n,this.shadowZeroMat);this.deepShadowMesh.instanceMatrix.needsUpdate=!0}updateChamberDangerGlow(e,t,s,i){if(!this.activeChamberMesh)return;const a=this.getActivePalette(),o=.65+.35*Math.sin(e*13),n=.78+.22*Math.sin(e*9);this.activeChamberMesh.traverse(r=>{if(!(r instanceof T))return;const l=r.name.toLowerCase();l.includes("rim_glow")&&r.material instanceof $?t>.05?(r.material.emissive.setRGB(1,.2*(1-t),.16),r.material.emissiveIntensity=.72+t*1.45*o):i>.05?(r.material.emissive.setRGB(1,.78,.34),r.material.emissiveIntensity=.55+i*.95*n):s>.08?(r.material.emissive.set(a.rimLight).lerp(this.tmpColor.set("#ffd478"),s*.85),r.material.emissiveIntensity=.18+s*.42):(r.material.emissive.set(a.rimLight),r.material.emissiveIntensity=.18):l.includes("brass")&&r.material instanceof $&&(i>.04?(r.material.emissive.set("#d99830"),r.material.emissiveIntensity=i*.58*n):s>.25?(r.material.emissive.set("#966820"),r.material.emissiveIntensity=(s-.25)*.24):(r.material.emissive.set("#000000"),r.material.emissiveIntensity=0))})}updateResonanceBezelRing(e,t,s,i){if(!(!this.resonanceRingMesh||!this.resonanceRingMat)){if(i||t<.015&&s<.015){this.resonanceRingMesh.visible=!1;return}this.resonanceRingMesh.visible=!0,this.resonanceRingMat.uniforms.uTime.value=e,this.resonanceRingMat.uniforms.uResonance.value=t,this.resonanceRingMat.uniforms.uOverdrive.value=s}}upgradeSculptureMaterials(e,t,s,i,a){const o=[],n=a?Fe[a]??null:null;return e.traverse(r=>{if(!(r instanceof T))return;const l=r.material;if(!(l instanceof $))return;const c=r.name.toLowerCase();if(c.includes("accretion_disk")){const m=new H({vertexShader:un,fragmentShader:dn,transparent:!0,depthWrite:!1,blending:j,side:J,uniforms:{uTime:{value:0},uFlare:{value:0}}});l.dispose(),r.material=m,r.renderOrder=8,o.push(m);return}if(c==="core"||c==="prism_core"||c==="siphon_core"||c==="wake_core"||c==="lens_core"||c==="magma_spines"){const m=new H({vertexShader:Le,fragmentShader:$e,uniforms:{uDeepColor:{value:new I(t)},uEdgeColor:{value:new I(s)},uTime:{value:0},uFlare:{value:0}}});l.dispose(),r.material=m,o.push(m);return}if(c.includes("singularity")){const m=new H({vertexShader:Le,fragmentShader:fn,depthWrite:!0,uniforms:{uTime:{value:0},uFlare:{value:0}}});l.dispose(),r.material=m,r.renderOrder=9,o.push(m);return}if(!i&&n){const m=c.includes("body")||c.includes("carapace")||c.includes("siphon_shell")||c.includes("twin_hulls")||c.includes("shell_upper")||c.includes("shell_lower"),p=c.includes("crest")||c.includes("gold")||c.includes("ring_outer")||c.includes("spinneret_crown"),y=new I(m?n.bodyHex:p?n.trimHex:n.limbHex),b=new ue({color:y,emissive:new I(m?n.bodyEmissive:p?n.trimHex:"#000000"),emissiveIntensity:m?.28:p?.14:0,metalness:m?n.bodyMetalness:p?.94:n.limbMetalness,roughness:m?n.bodyRoughness:p?.15:n.limbRoughness,clearcoat:1,clearcoatRoughness:.06,iridescence:m?.26:.3,iridescenceIOR:1.42,envMapIntensity:.96});l.dispose(),r.material=b;return}const u=c.includes("body")||c.includes("carapace")||c.includes("siphon_shell")||c.includes("twin_hulls")||c.includes("void_gem")||c.includes("furnace_iron")||c.includes("bellows_copper")||i&&c.includes("ring_inner"),d=c.includes("crest_brass")||c.includes("ring_outer")||c.includes("gold_bridge"),f=u?new I("#090d18"):d?new I("#d4ab62"):new I("#222b3e"),v=new ue({color:f,metalness:.92,roughness:u?.13:.18,clearcoat:1,clearcoatRoughness:u?.05:.12,iridescence:u?.36:.24,iridescenceIOR:1.38,iridescenceThicknessRange:[280,400],envMapIntensity:u?.85:.82});l.dispose(),r.material=v}),o}updateHazards(e){for(const t of this.hazards)if(t.mat&&(t.mat.uniforms.uTime.value=e.time),t.feature.kind==="rotating_arm"){const s=e.time*(t.feature.speed??.6)+(t.feature.phase??0);t.root.rotation.y=s}else if(t.feature.kind==="pin"){const s=this.sampleSurfaceHeight(t.feature.x,t.feature.y,e);t.root.position.y=s}else if(t.feature.kind==="twin_drop"&&t.extra){const s=t.feature.speed??4,i=(e.time+(t.feature.phase??0))%s/s,a=i<.78?1.8-i*.35:(1-(i-.78)/.22)*1.5;t.extra.position.y=Math.max(.08,a),t.extra.rotation.y=e.time*2.2}}updateEnemies(e,t){this.tmpActiveIds.clear();for(const s of e.enemies){this.tmpActiveIds.add(s.id);let i=this.enemyVisuals.get(s.id);if(!i){if(i=this.createEnemyVisual(s),!i)continue;this.enemyVisuals.set(s.id,i),this.enemyGroup.add(i.root)}const a=this.trappedEnemyMap.get(s.id),o=Math.max(.4,s.radius*B*2.52);if(a){const d=Math.max(.26,a.radius*B),v=this.sampleSurfaceHeight(a.x,a.y,e)+a.altitude+d*.78,m=Math.max(0,a.trappedEnemyIds.indexOf(s.id)),p=Math.max(1,a.trappedEnemyIds.length),y=p>1?d*.34:0,b=e.time*2.2+m/p*Math.PI*2,x=a.x*B+Math.cos(b)*y,S=-a.y*B+Math.sin(b)*y,M=Math.sin(e.time*3.8+s.phase)*.05;i.root.position.set(x,v+M,S),i.root.rotation.x=Math.sin(e.time*2.6+s.phase)*.55,i.root.rotation.z=Math.cos(e.time*2.1+s.phase)*.48,i.model.rotation.y=e.time*2.8+s.phase,i.model.scale.setScalar(o*.88),i.wakeMesh.visible=!1}else{const d=s.x*B,f=-s.y*B,v=this.sampleSurfaceHeight(s.x,s.y,e),m=this.sampleSurfaceSlope(s.x,s.y,e),p=Math.hypot(s.vx,s.vy);i.gaitPhase+=t*(7.5+p*24);const y=Math.sin(e.time*5.2+s.phase)*.028;i.root.position.set(d,v+.032+y,f),i.wakeMesh.visible=!0;const b=N.clamp(m.y*.55,-.34,.34),x=N.clamp(-m.x*.55,-.34,.34);i.root.rotation.x+=(b-i.root.rotation.x)*Math.min(1,t*10),i.root.rotation.z+=(x-i.root.rotation.z)*Math.min(1,t*10),i.model.scale.setScalar(o);const M=s.ecologyRole??s.kind;if(M==="capillary_spider"||M==="rival_skimmer"||M==="thermal_mite"||M==="wave_manta"||M==="manta"||M==="silk_weaver"||M==="weaver"){if(p>.015){const C=Math.atan2(s.vx,-s.vy);i.model.rotation.y=C}const w=M==="wave_manta"||M==="manta";i.model.rotation.z=w?N.clamp(-s.vx*.55,-.42,.42):Math.sin(i.gaitPhase)*(M==="capillary_spider"?.13:.08)}else i.model.rotation.y=e.time*(M==="prism_sentinel"?1.55:.92)+s.phase}const n=Math.hypot(s.vx,s.vy),r=s,l=!!(r.mimicRevealed||r.state==="revealed"||r.state==="chasing"),c=Math.sin(i.gaitPhase),h=Math.cos(i.gaitPhase),u=Math.sin(e.time*(5.8+n*6.5)+s.phase)*.38;i.model.traverse(d=>{if(d.name==="legs_a")d.position.y=Math.max(0,c)*.075,d.rotation.x=h*.14;else if(d.name==="legs_b")d.position.y=Math.max(0,-c)*.075,d.rotation.x=-h*.14;else if(d.name==="legs")d.position.y=Math.sin(i.gaitPhase)*.04;else if(d.name==="wing_left")d.rotation.z=u;else if(d.name==="wing_right")d.rotation.z=-u;else if(d.name==="spinneret_crown")d.rotation.y=e.time*3.4+s.phase;else if(d.name==="shell_upper"){const f=l?-.88:0;d.rotation.x+=(f-d.rotation.x)*Math.min(1,t*11),d.position.y=l?.12:0}else if(d.name==="shell_lower"){const f=l?.68:0;d.rotation.x+=(f-d.rotation.x)*Math.min(1,t*11),d.position.y=l?-.08:0}else if(d.name==="jaws_ruby")d.visible=l,l&&d.scale.setScalar(1+Math.sin(e.time*16+s.phase)*.1);else if(d.name==="ring_inner")d.rotation.x=e.time*3.1+s.phase,d.rotation.z=e.time*2.1;else if(d.name==="ring_outer")d.rotation.y=-e.time*1.8;else if(d.name==="skimmer_blades")d.rotation.y=e.time*5.8+s.phase;else if(d.name==="siphon_shell"){const f=1+Math.sin(e.time*6.5+s.phase)*.12;d.scale.set(1+(1-f)*.35,f,1+(1-f)*.35)}else if(d.name==="siphon_ribs")d.rotation.y=-e.time*1.1;else if(d.name==="prism_core"||d.name==="siphon_core"||d.name==="wake_core"||d.name==="lens_core"){const f=1+Math.sin(e.time*7.2+s.phase)*.11;d.scale.setScalar(f)}});for(const d of i.coreMats)d.uniforms.uTime.value=e.time+s.phase,d.uniforms.uFlare.value=s.stunTimer>0?.95:.15+.15*Math.sin(e.time*5.2+s.phase);i.wakeMat.uniforms.uTime.value=e.time+s.phase,i.wakeMat.uniforms.uSpeed.value=Math.min(1.8,n*3.2),i.wakeMat.uniforms.uStun.value=s.stunTimer>0?1:0,i.wakeMat.uniforms.uOpacity.value=.88}for(const[s,i]of this.enemyVisuals.entries())this.tmpActiveIds.has(s)||(this.enemyGroup.remove(i.root),this.disposeObject(i.root),this.enemyVisuals.delete(s))}createEnemyVisual(e){const s=e.ecologyRole??e.kind,i=nn[s]??"enemy_spider",a=this.modelTemplates.get(i)??this.modelTemplates.get("enemy_spider");if(!a)return;const o=new U,n=this.cloneWithUniqueMaterials(a),r=Vs[s]??Vs.capillary_spider,l=this.upgradeSculptureMaterials(n,r.deep,r.edge,!1,s);o.add(n);const c=Math.max(.96,e.radius*B*4.85),h=new H({vertexShader:pe,fragmentShader:yn,transparent:!0,depthWrite:!1,blending:ht,uniforms:{uTime:{value:0},uSpeed:{value:0},uStun:{value:0},uOpacity:{value:.88}}}),u=new T(this.unitPlaneGeom,h);return u.position.y=.01,u.scale.setScalar(c),u.renderOrder=4,o.add(u),{kind:e.kind,root:o,model:n,wakeMesh:u,wakeMat:h,coreMats:l,gaitPhase:e.phase}}updateBubblesAndLasso(e,t){this.trappedEnemyMap.clear();const s=e.bubbles??[],i=this.getActiveSkyPalette();this.tmpActiveIds.clear();let a=null;for(let o=0;o<Is;o++){const n=this.bubbleSlots[o],r=s[o];if(!r){n.mesh.visible=!1;continue}this.tmpActiveIds.add(r.id);for(let y=0;y<r.trappedEnemyIds.length;y++)this.trappedEnemyMap.set(r.trappedEnemyIds[y],r);const l=r.x*B,c=-r.y*B,h=this.sampleSurfaceHeight(r.x,r.y,e),u=Math.max(.28,r.radius*B),d=Math.min(1,Math.sqrt(Math.max(.05,r.age/.24))),f=Math.sin(e.time*2.8+r.id*1.7)*.045,v=h+r.altitude+u*.78+f;n.mesh.visible=!0,n.mesh.position.set(l,v,c),n.mesh.scale.setScalar(u*d);const m=n.mat.uniforms;m.uTime.value=e.time,m.uHue.value=r.hue,m.uPop.value=r.popping?1:0,m.uHasTrapped.value=r.trappedEnemyIds.length>0?1:0,m.uBeatPulse.value=this.smoothBeatPulse,m.uSkyTop.value.copy(i.skyTop),m.uSkyHorizon.value.copy(i.skyHorizon);const p=this.prevBubbleMap.get(r.id);p||this.gpuFluid.injectBubbleLift(r.x,r.y,Math.max(.16,r.radius),1.05),(!a||r.age<a.age)&&(a=r),r.popping&&(!p||!p.popped)&&(this.tmpColor.setHSL(r.hue%1,.92,.68),this.shatterSystem.spawnShatter(l,v,c,`#${this.tmpColor.getHexString()}`,36,1.32,"rainbow"),this.gpuFluid.injectChainPop(r.x,r.y,Math.max(.24,r.radius*1.45),1.15),r.trappedEnemyIds.length>0&&this.triggerCameraPunch(Math.min(.92,.45+r.trappedEnemyIds.length*.18))),this.prevBubbleMap.set(r.id,{wx:l,wy:v,wz:c,hue:r.hue,trapped:r.trappedEnemyIds.length,popped:r.popping||!!p?.popped})}for(const[o,n]of this.prevBubbleMap.entries())this.tmpActiveIds.has(o)||(n.popped||(this.tmpColor.setHSL(n.hue%1,.92,.68),this.shatterSystem.spawnShatter(n.wx,n.wy,n.wz,`#${this.tmpColor.getHexString()}`,36,1.28,"rainbow"),n.trapped>0&&this.triggerCameraPunch(Math.min(.88,.4+n.trapped*.16))),this.prevBubbleMap.delete(o));if(this.membraneMat.uniforms.uBubblePos){const o=this.membraneMat.uniforms.uBubblePos.value;if(a){const n=Math.max(0,1-a.altitude*.85);o.set(a.x,a.y,Math.max(.14,a.radius),N.clamp(n,.15,1))}else o.set(0,0,0,0)}if(this.lassoRibbonMesh&&this.lassoRibbonMat&&this.lassoRibbonPositions){const o=e.lassoPreview;if(!o||o.length<3||e.isTitleMode)this.lassoRibbonMesh.visible=!1,this.membraneMat.uniforms.uLassoGlow&&this.membraneMat.uniforms.uLassoGlow.value.set(0,0,0,0),this.floorMat.uniforms.uLassoGlow&&this.floorMat.uniforms.uLassoGlow.value.set(0,0,0,0);else{this.lassoRibbonMesh.visible=!0;const n=this.lassoRibbonPositions,r=o.length-1,l=Math.hypot(o[r].x-o[0].x,o[r].y-o[0].y),c=N.clamp(1-(l-.12)/.42,0,1),h=.042+c*.022;let u=0,d=0;for(let M=0;M<o.length;M++)u+=o[M].x,d+=o[M].y;const f=u/o.length,v=d/o.length;let m=.12;for(let M=0;M<o.length;M++){const w=Math.hypot(o[M].x-f,o[M].y-v);w>m&&(m=w)}const p=e.lassoGlow,y=p&&p.strength>.01?p.x:f,b=p&&p.strength>.01?p.y:v,x=p&&p.strength>.01?Math.min(.45,Math.max(.1,p.radius)):Math.min(.45,m),S=p&&p.strength>.01?N.clamp(p.strength,0,1):.35+c*.65;this.membraneMat.uniforms.uLassoGlow&&this.membraneMat.uniforms.uLassoGlow.value.set(y,b,x,S),this.floorMat.uniforms.uLassoGlow&&this.floorMat.uniforms.uLassoGlow.value.set(y,b,x,S),this.gpuFluid.injectLassoTension(y,b,x,S*.65);for(let M=0;M<=Ie;M++){const w=M/Ie*r,C=Math.min(r,Math.floor(w)),P=Math.min(r,C+1),L=w-C,O=o[C].x+(o[P].x-o[C].x)*L,D=o[C].y+(o[P].y-o[C].y)*L,R=o[Math.max(0,C-1)],k=o[Math.min(r,P+1)],_=(k.x-R.x)*B,A=-(k.y-R.y)*B,E=Math.max(.001,Math.hypot(_,A)),F=-A/E,z=_/E,K=O*B,Y=-D*B,X=.11+c*.04,V=M*6;n[V]=K-F*h,n[V+1]=X,n[V+2]=Y-z*h,n[V+3]=K+F*h,n[V+4]=X,n[V+5]=Y+z*h}this.lassoRibbonMesh.geometry.getAttribute("position").needsUpdate=!0,this.lassoRibbonMat.uniforms.uTime.value=e.time,this.lassoRibbonMat.uniforms.uClosing.value=c,this.lassoRibbonMat.uniforms.uOpacity.value=.72+c*.25}}}updateRelicGallery(e,t){const s=typeof e.relicPreviewBoss=="number"?e.relicPreviewBoss:this.relicOverrideBoss,i=s!==null&&s>=0&&s<Nt.length?Math.round(s):null;if(i===null||!e.isTitleMode){this.relicStageGroup.visible=!1,this.relicLight&&(this.relicLight.intensity=0);return}if(this.relicBossIndex!==i||!this.relicModel){this.relicModel&&(this.relicPivot.remove(this.relicModel),this.disposeObject(this.relicModel),this.relicModel=null);const r=Nt[i],l=this.modelTemplates.get(r);if(l){const c=this.cloneWithUniqueMaterials(l),h=Ue[r]??Ue.boss_broodmother,u=Hs[i]??Hs[0];this.relicCoreMats=this.upgradeSculptureMaterials(c,h.deep,h.edge,!0),c.scale.setScalar(u.scale),c.position.set(0,-u.centerY*u.scale,0),this.relicPivot.add(c),this.relicModel=c,this.relicBossIndex=i,this.relicHaloMat&&this.relicHaloMat.uniforms.uColor.value.set(h.edge)}}this.relicStageGroup.visible=!0,this.relicLight&&(this.relicLight.intensity=1.95);const a=Math.sin(e.time*1.9)*.065,o=e.relicOrbit?e.relicOrbit.yaw:this.relicYaw,n=e.relicOrbit?e.relicOrbit.pitch:this.relicPitch;if(this.relicPivot.position.y=a,this.relicPivot.rotation.y=o+e.time*.42,this.relicPivot.rotation.x=N.clamp(n,-.78,.78),this.relicModel){this.relicModel.traverse(r=>{r.name==="ring_outer"?r.rotation.y=e.time*.95:r.name==="ring_inner"?(r.rotation.x=e.time*1.35,r.rotation.z=-e.time*.95):r.name==="accretion_disk"&&(r.rotation.x=.28+Math.sin(e.time*.8)*.05,r.rotation.z=-.18,r.rotation.y=e.time*1.75)});for(const r of this.relicCoreMats)r.uniforms.uTime.value=e.time,r.uniforms.uFlare.value=.25+.18*Math.sin(e.time*2.6)+this.smoothBeatPulse*.35}this.relicPedestalRing&&(this.relicPedestalRing.rotation.z=e.time*.32),this.relicHaloMat&&(this.relicHaloMat.uniforms.uTime.value=e.time,this.relicHaloMat.uniforms.uOpacity.value=.56+this.smoothBeatPulse*.24)}updateMilestone2Spectacles(e,t){const s=e.silkFilaments??[];for(let v=0;v<Ls;v++){const m=this.silkFilamentRibbons[v],p=s[v];if(!p||e.isTitleMode){m.mesh.visible=!1;continue}m.mesh.visible=!0;const y=N.clamp(p.cutProgress,0,1);m.mat.color.set(y>.25?"#ffffff":"#ffe278"),m.mat.opacity=.88-y*.35,this.gpuFluid.injectSilkCrease(p.x1,p.y1,p.x2,p.y2,.85);const b=p.x1*B,x=-p.y1*B,S=p.x2*B,M=-p.y2*B,w=S-b,C=M-x,P=Math.max(.01,Math.hypot(w,C)),L=-C/P,O=w/P,D=14,R=m.positions,k=(.018+y*.075)*Math.sin(e.time*48+p.id*2.1),_=.032+y*.025;for(let A=0;A<=D;A++){const E=A/D,F=Math.sin(E*Math.PI),z=b+w*E+L*k*F,K=.08+F*.14,Y=x+C*E+O*k*F,X=_*(.45+.55*F),V=A*6;R[V]=z-L*X,R[V+1]=K,R[V+2]=Y-O*X,R[V+3]=z+L*X,R[V+4]=K,R[V+5]=Y+O*X}m.mesh.geometry.getAttribute("position").needsUpdate=!0}const i=e.solarBeams??[],a=e.boss?e.boss.x*B:0,o=e.boss?-e.boss.y*B:0,n=e.boss?this.sampleSurfaceHeight(e.boss.x,e.boss.y,e):0;for(let v=0;v<Ds;v++){const m=this.solarBeamSlots[v],p=i[v];if(!p||p.intensity<=.01||e.isTitleMode){m.group.visible=!1;continue}m.group.visible=!0,m.group.position.set(a,n+.24,o),m.group.rotation.y=p.angle;const y=Math.max(.55,p.width*4.2);m.group.scale.set(1,1,y),m.mat.uniforms.uTime.value=e.time,m.mat.uniforms.uIntensity.value=N.clamp(p.intensity*1.15,0,1.25)}const r=e.rivalStylus;if(r&&r.active&&!e.isTitleMode){const v=r.x*B,m=-r.y*B,p=this.sampleSurfaceHeight(r.x,r.y,e);if(this.rivalNibGroup.visible=!0,this.rivalNibGroup.position.set(v,p+.52+Math.sin(e.time*6.5)*.04,m),this.rivalNibGroup.rotation.z=N.clamp(-r.vx*.45,-.35,.35),this.rivalNibGroup.rotation.x=N.clamp(r.vy*.45,-.35,.35),this.rivalNibGroup.rotation.y=e.time*2.2,this.rivalNibMat&&(this.rivalNibMat.uniforms.uTime.value=e.time,this.rivalNibMat.uniforms.uFlare.value=.72+this.smoothBeatPulse*.45),this.rivalHaloMesh&&this.rivalHaloMat&&(this.rivalHaloMesh.visible=!0,this.rivalHaloMesh.position.set(v,p+.09,m),this.rivalHaloMat.uniforms.uTime.value=e.time,this.rivalHaloMat.uniforms.uOpacity.value=.84+this.smoothBeatPulse*.16),this.gpuFluid.injectRivalStylus(r.x,r.y,r.vx,r.vy,1),this.membraneMat.uniforms.uRivalPos&&this.membraneMat.uniforms.uRivalPos.value.set(r.x,r.y,.18,1),this.rivalTrailMesh&&this.rivalTrailMat&&this.rivalTrailPositions&&r.trail.length>=2){this.rivalTrailMesh.visible=!0;const y=r.trail,b=y.length-1,x=this.rivalTrailPositions;for(let S=0;S<=Pe;S++){const M=S/Pe*b,w=Math.min(b,Math.floor(M)),C=Math.min(b,w+1),P=M-w,L=y[w].x+(y[C].x-y[w].x)*P,O=y[w].y+(y[C].y-y[w].y)*P,D=y[Math.max(0,w-1)],R=y[Math.min(b,C+1)],k=(R.x-D.x)*B,_=-(R.y-D.y)*B,A=Math.max(.001,Math.hypot(k,_)),E=-_/A,F=k/A,z=L*B,K=-O*B,Y=.088*(.38+.62*(S/Pe)),X=S*6;x[X]=z-E*Y,x[X+1]=.11,x[X+2]=K-F*Y,x[X+3]=z+E*Y,x[X+4]=.11,x[X+5]=K+F*Y}this.rivalTrailMesh.geometry.getAttribute("position").needsUpdate=!0,this.rivalTrailMat.uniforms.uTime.value=e.time,this.rivalTrailMat.uniforms.uOpacity.value=.94}else this.rivalTrailMesh&&(this.rivalTrailMesh.visible=!1)}else this.rivalNibGroup.visible=!1,this.rivalHaloMesh&&(this.rivalHaloMesh.visible=!1),this.rivalTrailMesh&&(this.rivalTrailMesh.visible=!1),this.membraneMat.uniforms.uRivalPos&&this.membraneMat.uniforms.uRivalPos.value.set(0,0,0,0);const l=typeof e.bossPhase=="number"?e.bossPhase:e.boss?e.boss.phaseIndex:0,h=!e.isTitleMode&&e.boss!==null&&this.activeActIndex===5&&l>=2?1:0;this.smoothVortexSpin+=(h-this.smoothVortexSpin)*Math.min(1,t*3.5),this.gpuFluid.setVortexSpin(this.smoothVortexSpin,e.boss?e.boss.x:0,e.boss?e.boss.y:0),this.membraneMat.uniforms.uVortexSpin&&(this.membraneMat.uniforms.uVortexSpin.value=this.smoothVortexSpin),this.floorMat.uniforms.uVortexSpin&&(this.floorMat.uniforms.uVortexSpin.value=this.smoothVortexSpin),this.activeChamberMesh&&this.activeChamberMesh.traverse(v=>{if(!(v instanceof T))return;const m=v.name.toLowerCase();if(m.includes("obsidian_armor")||m.includes("brass"))if(this.smoothVortexSpin>.01){const p=this.smoothVortexSpin*(.042+.016*Math.sin(e.time*3.2)),y=1+this.smoothVortexSpin*.032;v.position.y=p,v.scale.set(y,1,y)}else(v.position.y!==0||v.scale.x!==1)&&(v.position.y=0,v.scale.set(1,1,1))}),this.activeActIndex===3&&!e.isTitleMode&&typeof e.gateAngle=="number"?(this.act3GateGroup.visible=!0,this.act3GateGroup.rotation.y=e.gateAngle,this.act3GateMat&&(this.act3GateMat.uniforms.uTime.value=e.time,this.act3GateMat.uniforms.uFlare.value=.35+this.smoothBeatPulse*.45)):this.act3GateGroup.visible=!1;const u=e.bubbleChainArcs??[];for(let v=0;v<Os;v++){const m=this.bubbleChainRibbons[v],p=u[v];if(!p||p.life<=.01||e.isTitleMode){m.mesh.visible=!1;continue}m.mesh.visible=!0;const y=N.clamp(p.life*2.4,0,1);m.mat.opacity=y,m.mat.color.setHSL((e.time*.8+v*.19)%1,.92,.72);const b=p.x1*B,x=Math.max(.28,p.z1+.34),S=-p.y1*B,M=p.x2*B,w=Math.max(.28,p.z2+.34),C=-p.y2*B,P=M-b,L=w-x,O=C-S,D=Math.max(.01,Math.hypot(P,O)),R=-O/D,k=P/D,_=12,A=m.positions;for(let E=0;E<=_;E++){const F=E/_,z=Math.sin(F*Math.PI),K=(Math.sin(E*11.3+e.time*68+v*2.7)*.65+Math.cos(E*19.1-e.time*82)*.35)*.14*z,Y=b+P*F+R*K,X=x+L*F+z*.24+Math.abs(K)*.35,V=S+O*F+k*K,ee=(.044+.025*z)*y,he=E*6;A[he]=Y-R*ee,A[he+1]=X,A[he+2]=V-k*ee,A[he+3]=Y+R*ee,A[he+4]=X,A[he+5]=V+k*ee}m.mesh.geometry.getAttribute("position").needsUpdate=!0}const d=e.broodEggs??[];this.tmpActiveIds.clear();for(let v=0;v<Gs;v++){const m=this.broodEggSlots[v],p=d[v];if(!p||e.isTitleMode){m.root.visible=!1;continue}this.tmpActiveIds.add(p.id);const y=p.x*B,b=-p.y*B,x=this.sampleSurfaceHeight(p.x,p.y,e);m.root.visible=!0,m.root.position.set(y,x+.02,b),m.root.rotation.y=e.time*(.9+p.progress*1.4)+p.id;const S=.92+p.progress*.34;m.root.scale.setScalar(S),m.mat.uniforms.uTime.value=e.time,m.mat.uniforms.uProgress.value=N.clamp(p.progress,0,1),this.gpuFluid.injectBroodEggDimple(p.x,p.y,p.progress),this.prevBroodEggMap.set(p.id,{ax:p.x,ay:p.y,wx:y,wy:x+.22,wz:b,progress:p.progress})}for(const[v,m]of this.prevBroodEggMap.entries())this.tmpActiveIds.has(v)||(!e.isTitleMode&&m.progress<.96&&(this.shatterSystem.spawnShatter(m.wx,m.wy,m.wz,"#ffb838",26,1.25,!0),this.gpuFluid.injectBroodCrush(m.ax,m.ay),this.triggerCameraPunch(.45)),this.prevBroodEggMap.delete(v));const f=e.thermalRing;if(this.thermalRingMesh&&this.thermalRingMat)if(f&&f.intensity>.01&&!e.isTitleMode){this.thermalRingMesh.visible=!0;const v=Math.max(.24,f.radius*B),m=e.boss?this.sampleSurfaceHeight(e.boss.x,e.boss.y,e):0;this.thermalRingMesh.position.set(a,m+.14+f.intensity*.12,o),this.thermalRingMesh.scale.set(v,1+f.intensity*.55,v),this.thermalRingMat.uniforms.uTime.value=e.time,this.thermalRingMat.uniforms.uIntensity.value=N.clamp(f.intensity,0,1.2),this.thermalRingMat.uniforms.uInhaling.value=f.inhaling?1:0,f.inhaling||(this.underLight.color.set("#ff9238"),this.underLight.intensity=1.45),this.membraneMat.uniforms.uThermalRing&&this.membraneMat.uniforms.uThermalRing.value.set(f.radius,f.intensity,f.inhaling?1:0,0),this.floorMat.uniforms.uThermalRing&&this.floorMat.uniforms.uThermalRing.value.set(f.radius,f.intensity,f.inhaling?1:0,0),this.gpuFluid.injectThermalPulse(f.radius,f.inhaling,f.intensity)}else this.thermalRingMesh.visible=!1,this.membraneMat.uniforms.uThermalRing&&this.membraneMat.uniforms.uThermalRing.value.set(0,0,0,0),this.floorMat.uniforms.uThermalRing&&this.floorMat.uniforms.uThermalRing.value.set(0,0,0,0)}updateDews(e){this.tmpActiveIds.clear();const t=this.modelTemplates.get("dew_orb");for(const s of e.dews){this.tmpActiveIds.add(s.id);let i=this.dewVisuals.get(s.id);if(!i&&t&&(i=this.createDewVisual(s,t),this.dewVisuals.set(s.id,i),this.dewGroup.add(i)),!i)continue;const a=s.x*B,o=-s.y*B,n=this.sampleSurfaceHeight(s.x,s.y,e),r=Math.sin(e.time*4.5+s.id)*.04;i.position.set(a,n+.02,o);const l=i.children[0];l&&(l.position.y=.16+r,l.rotation.y=e.time*2.1+s.id);const c=Math.min(1,s.life/.8);i.scale.setScalar(.22*(.72+.28*c))}for(const[s,i]of this.dewVisuals.entries())this.tmpActiveIds.has(s)||(this.dewGroup.remove(i),this.disposeObject(i),this.dewVisuals.delete(s))}createDewVisual(e,t){const s=new U,i=this.cloneWithUniqueMaterials(t),a=e.targetBand==="emerald"?{deep:"#062b22",edge:"#34e8be"}:e.targetBand==="magenta"?{deep:"#2b0726",edge:"#f062d8"}:{deep:"#2b1b04",edge:"#ffd670"};i.traverse(n=>{if(n instanceof T&&n.name==="dew_core"&&n.material instanceof $){const r=new H({vertexShader:Le,fragmentShader:$e,uniforms:{uDeepColor:{value:new I(a.deep)},uEdgeColor:{value:new I(a.edge)},uTime:{value:e.id*1.3},uFlare:{value:.35}}});n.material.dispose(),n.material=r}}),i.position.y=.16,s.add(i);const o=new T(this.unitPlaneGeom,this.contactShadowMat);return o.position.y=.01,o.scale.setScalar(2.6),o.renderOrder=4,s.add(o),s}updateBoss(e,t){const s=e.boss;if(!s){this.activeBossModel&&(this.activeBossModel.visible=!1),this.bossAuraRing&&(this.bossAuraRing.visible=!1),this.bossShadowRing&&(this.bossShadowRing.visible=!1),this.bossArmorGroup.visible=!1,this.lastBossPhase=-1;for(const h of this.silkRibbons)h.mesh.visible=!1;return}if(this.activeBossModelKey!==s.def.modelKey||!this.activeBossModel){this.activeBossModel&&(this.bossGroup.remove(this.activeBossModel),this.disposeObject(this.activeBossModel));const h=this.modelTemplates.get(s.def.modelKey);if(h){const u=this.cloneWithUniqueMaterials(h),d=Ue[s.def.modelKey]??Ue.boss_broodmother;this.activeBossCoreMats=this.upgradeSculptureMaterials(u,d.deep,d.edge,!0),this.bossArmorMat&&(this.bossArmorMat.uniforms.uDeepColor.value.set(d.deep),this.bossArmorMat.uniforms.uEdgeColor.value.set(d.edge)),this.bossGroup.add(u),this.activeBossModel=u,this.activeBossModelKey=s.def.modelKey,this.lastBossPhase=s.phaseIndex}}const i=s.x*B,a=-s.y*B,o=this.sampleSurfaceHeight(s.x,s.y,e),n=this.sampleSurfaceSlope(s.x,s.y,e),r=1+s.phaseIndex*.55,l=s.attackTimer<.85?1-Math.max(0,s.attackTimer)/.85:0,c=Math.min(1.2,s.hitFlash*1.15+l*.85);if(this.activeBossModel){this.activeBossModel.visible=!0,this.activeBossModel.position.set(i,o+.08+Math.sin(e.time*2.4)*.055,a),this.activeBossModel.scale.setScalar(.74),this.activeBossModel.rotation.y=s.angle,this.activeBossModel.rotation.x=N.clamp(n.y*.35,-.22,.22),this.activeBossModel.rotation.z=N.clamp(-n.x*.35,-.22,.22);const h=s.hitFlash;this.activeBossModel.traverse(v=>{if(v.name==="ring_outer"?v.rotation.y=e.time*(.9+l*1.4)*r:v.name==="ring_inner"?(v.rotation.x=e.time*(1.4+l*1.6)*r,v.rotation.z=-e.time*1.1*r):v.name==="accretion_disk"&&(v.rotation.x=.28+Math.sin(e.time*.9)*.06,v.rotation.z=-.18+Math.cos(e.time*.7)*.05,v.rotation.y=e.time*(1.8+l*1.5)),v instanceof T&&v.material instanceof ue){const m=v.name==="ring_outer"||v.name==="crest_brass";h>.02&&m?(v.material.emissive.set("#ff9a52"),v.material.emissiveIntensity=h*.45):l>.15&&m?(v.material.emissive.set("#d98438"),v.material.emissiveIntensity=l*.38):(v.material.emissive.set("#000000"),v.material.emissiveIntensity=0)}});for(const v of this.activeBossCoreMats)v.uniforms.uTime.value=e.time,v.uniforms.uFlare.value=c;const u=Math.max(2,6-s.phaseIndex*2),d=Ue[s.def.modelKey]??Ue.boss_broodmother;if(this.lastBossPhase>=0&&s.phaseIndex>this.lastBossPhase){const v=Math.max(2,6-this.lastBossPhase*2);for(let m=u;m<v;m++){const p=this.bossArmorNodes[m];p&&this.shatterSystem.spawnShatter(i+p.position.x,o+.45+p.position.y,a+p.position.z,d.edge,22,1.35)}this.triggerCameraPunch(.88)}this.lastBossPhase=s.phaseIndex,this.bossArmorGroup.visible=!0,this.bossArmorGroup.position.set(i,o+.42,a),this.bossArmorMat&&(this.bossArmorMat.uniforms.uTime.value=e.time,this.bossArmorMat.uniforms.uFlare.value=Math.min(1,c*.85+.25));const f=.92+l*.14;for(let v=0;v<this.bossArmorNodes.length;v++){const m=this.bossArmorNodes[v],p=v<u;if(m.visible=p,!p)continue;const y=v/u*Math.PI*2+e.time*(1.25*r),b=Math.sin(y*2+e.time*2.1)*.18;m.position.set(Math.cos(y)*f,b,Math.sin(y)*f),m.rotation.set(e.time*1.8+v,y,e.time*1.4),m.scale.setScalar(.95+l*.24)}}if(this.bossShadowRing){this.bossShadowRing.visible=!0,this.bossShadowRing.position.set(i,o+.025,a);const h=1.42+s.phaseIndex*.16;this.bossShadowRing.scale.setScalar(h)}if(this.bossAuraRing&&this.bossAuraMat){this.bossAuraRing.visible=!0,this.bossAuraRing.position.set(i,o+.048,a);const h=1.24+s.phaseIndex*.18+l*.18+Math.sin(e.time*5)*.04;this.bossAuraRing.scale.setScalar(h),this.bossAuraMat.uniforms.uTime.value=e.time,this.bossAuraMat.uniforms.uOpacity.value=.42+l*.46+s.hitFlash*.3,this.bossAuraMat.uniforms.uColor.value.set(s.hitFlash>.1?"#fff0d0":l>.25?"#ff4d72":s.phaseIndex===2?"#ff4266":"#c9b082")}for(let h=0;h<this.silkRibbons.length;h++){const u=this.silkRibbons[h],d=s.silkNodes[h];if(!d||!d.active){u.mesh.visible=!1;continue}u.mesh.visible=!0;const f=d.x*B,v=-d.y*B,m=f-i,p=v-a,y=Math.max(.01,Math.hypot(m,p)),b=-p/y,x=m/y,S=12,M=u.positions;for(let w=0;w<=S;w++){const C=w/S,P=Math.sin(C*Math.PI),L=i+m*C+b*Math.sin(C*14-e.time*16+h)*.045*P,O=o+.42*(1-C)+P*.22,D=a+p*C+x*Math.sin(C*14-e.time*16+h)*.045*P,R=.028*(.45+.55*P),k=w*6;M[k]=L-b*R,M[k+1]=O,M[k+2]=D-x*R,M[k+3]=L+b*R,M[k+4]=O,M[k+5]=D+x*R}u.mesh.geometry.getAttribute("position").needsUpdate=!0}}updateThumbRing(e){if(!this.thumbRingMesh||!this.thumbRingMat)return;if(!e.touchActive||e.isTitleMode){this.thumbRingMesh.visible=!1;return}this.thumbRingMesh.visible=!0;const t=e.touchPos.x*B,s=-e.touchPos.y*B,i=this.sampleSurfaceHeight(e.touchPos.x,e.touchPos.y,e),a=Math.hypot(e.touchVel.x,e.touchVel.y),o=1+Math.min(.45,a*6.5);this.thumbRingMesh.position.set(t,i+.07,s),this.thumbRingMesh.scale.setScalar(o),this.thumbRingMat.uniforms.uTime.value=e.time,this.thumbRingMat.uniforms.uOpacity.value=.85}updateOnboardingGuide(e,t){if(!this.guideArcMesh||!this.guideArcMat||!this.guideCometRing||!this.guideCometMat)return;const s=e.onboardingStep,i=typeof s=="number"&&s<4,a=!!e.chamber.guidedOnboarding&&!e.isTitleMode&&!e.touchActive&&e.holes.length===0,n=!e.isTitleMode&&(i||a)?1:0;if(this.guideFade+=(n-this.guideFade)*Math.min(1,t*7.5),this.guideFade<.01){this.guideArcMesh.visible=!1,this.guideCometRing.visible=!1;return}const r=i?s:0;if(r===0){this.guideMode="curve";const l=e.onboardingTarget??{x:-.46,y:-.06},c=e.onboardingPathEnd??{x:.46,y:.08};(Math.hypot(l.x-this.guideStart.x,l.y-this.guideStart.y)>.01||Math.hypot(c.x-this.guideEnd.x,c.y-this.guideEnd.y)>.01)&&(this.guideStart={...l},this.guideEnd={...c},this.rebuildGuideArcGeometry()),this.guideArcMesh.visible=!0,this.guideCometRing.visible=!0,this.guideArcMat.uniforms.uBaseColor.value.set("#b8dcff"),this.guideArcMat.uniforms.uHotColor.value.set("#ffffff"),this.guideCometMat.uniforms.uColor.value.set("#e8f4ff"),this.guideArcMat.uniforms.uTime.value=e.time,this.guideArcMat.uniforms.uOpacity.value=this.guideFade*.9;const h=e.time*.62%1,u=this.sampleGuidePath(h),d=this.sampleSurfaceHeight(u.ax,u.ay,e);this.guideCometRing.position.set(u.ax*B,d+.095,-u.ay*B),this.guideCometRing.scale.setScalar(.84+.2*Math.sin(e.time*6.5)),this.guideCometMat.uniforms.uTime.value=e.time,this.guideCometMat.uniforms.uOpacity.value=this.guideFade*(.48+.52*Math.sin(h*Math.PI))}else if(r===2){this.guideMode="line";const l=e.holes[0],c=e.onboardingTarget??(l?{x:l.x-.42,y:l.y-.24}:{x:-.42,y:-.24}),h=e.onboardingPathEnd??(l?{x:l.x+.42,y:l.y+.24}:{x:.42,y:.24});this.guideStart={...c},this.guideEnd={...h},this.rebuildGuideArcGeometry(),this.guideArcMesh.visible=!0,this.guideCometRing.visible=!0,this.guideArcMat.uniforms.uBaseColor.value.set("#74eeff"),this.guideArcMat.uniforms.uHotColor.value.set("#fff2cc"),this.guideCometMat.uniforms.uColor.value.set("#9cf6ff"),this.guideArcMat.uniforms.uTime.value=e.time*1.35,this.guideArcMat.uniforms.uOpacity.value=this.guideFade*.96;const u=e.time*.84%1,d=this.sampleGuidePath(u),f=this.sampleSurfaceHeight(d.ax,d.ay,e);this.guideCometRing.position.set(d.ax*B,f+.1,-d.ay*B),this.guideCometRing.scale.setScalar(.76+.22*Math.sin(e.time*9)),this.guideCometMat.uniforms.uTime.value=e.time,this.guideCometMat.uniforms.uOpacity.value=this.guideFade*(.55+.45*Math.sin(u*Math.PI))}else{this.guideMode="pulse",this.guideArcMesh.visible=!1,this.guideCometRing.visible=!0;const l=e.onboardingTarget??{x:0,y:0},c=this.sampleSurfaceHeight(l.x,l.y,e),h=e.time*(r===3?1.45:1.1)%1;this.guideCometRing.position.set(l.x*B,c+.095,-l.y*B),this.guideCometRing.scale.setScalar(r===3?.65+h*1.45:.95+.24*Math.sin(e.time*6)),this.guideCometMat.uniforms.uColor.value.set(r===3?"#d8a8ff":"#f2d9a0"),this.guideCometMat.uniforms.uTime.value=e.time,this.guideCometMat.uniforms.uOpacity.value=this.guideFade*(r===3?(1-h)*.95:.72)}}updatePulses(e,t){for(let s=0;s<this.pulseMeshes.length;s++){const i=this.pulseMeshes[s],a=e[s];if(!a||a.life<=0||this.prevIsTitleMode&&Math.hypot(a.x,a.y)>.95){i.mesh.visible=!1;continue}i.mesh.visible=!0,i.mesh.position.set(a.x*B,.06,-a.y*B),i.mesh.scale.setScalar(Math.max(.05,a.radius*B)),i.mat.uniforms.uColor.value.set(a.colorHex||"#a8dcff"),i.mat.uniforms.uOpacity.value=Math.min(1,a.life*1.6),i.mat.uniforms.uTime.value=t}}updateStitches(e,t){for(let s=0;s<this.stitchRibbons.length;s++){const i=this.stitchRibbons[s],a=e[s];if(!a||a.life<=0){i.mesh.visible=!1;continue}i.mesh.visible=!0;const o=Math.max(0,Math.min(1,a.life/Math.max(.05,a.maxLife)));i.mat.color.set(a.isTesla?"#9ef6ff":"#f5e2b2"),i.mat.opacity=Math.min(1,o*1.25);const n=a.x1*B,r=-a.y1*B,l=a.x2*B,c=-a.y2*B,h=l-n,u=c-r,d=Math.max(.01,Math.hypot(h,u)),f=-u/d,v=h/d,m=16,p=i.positions,y=a.maxLife>=.55;y&&i.mat.color.set(a.isTesla?"#9ef8ff":"#ffd876");const b=(a.isTesla?.21:y?.085:.12)*(.35+.65*o),x=(a.isTesla?.054:y?.05:.038)*(.4+.6*o);for(let S=0;S<=m;S++){const M=S/m,w=Math.sin(M*Math.PI),C=y?Math.sin(M*Math.PI*2)*Math.sin(t*92+a.id*2.3)*b*w:(Math.sin(S*9.7+t*55+a.id*3.1)*.6+Math.cos(S*17.3-t*72+a.id)*.4)*b*w,P=n+h*M+f*C,L=.09+w*(a.isTesla?.34:y?.24:.2)+Math.abs(C)*.28,O=r+u*M+v*C,D=x*(.35+.65*w),R=S*6;p[R]=P-f*D,p[R+1]=L,p[R+2]=O-v*D,p[R+3]=P+f*D,p[R+4]=L,p[R+5]=O+v*D}i.mesh.geometry.getAttribute("position").needsUpdate=!0}}updateParticles(e){if(!this.particlePosAttr||!this.particleColAttr||!this.particleSizeAttr||!this.particleAlphaAttr)return;const t=this.particlePosAttr.array,s=this.particleColAttr.array,i=this.particleSizeAttr.array,a=this.particleAlphaAttr.array,o=Math.pow(.18,e);for(let n=0;n<ke;n++){const r=this.particles[n];if(!r.active){a[n]=0;continue}if(r.life-=e,r.life<=0){r.active=!1,a[n]=0;continue}r.vx*=o,r.vz*=o,r.vy-=5.8*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.y<-1.2&&(r.active=!1);const l=r.life/r.maxLife;t[n*3]=r.x,t[n*3+1]=r.y,t[n*3+2]=r.z,s[n*3]=r.r,s[n*3+1]=r.g,s[n*3+2]=r.b,i[n]=r.size*(.45+.55*l),a[n]=Math.min(1,l*1.4)}this.particlePosAttr.needsUpdate=!0,this.particleColAttr.needsUpdate=!0,this.particleSizeAttr.needsUpdate=!0,this.particleAlphaAttr.needsUpdate=!0}cloneWithUniqueMaterials(e){const t=e.clone(!0);return t.traverse(s=>{s instanceof T&&(Array.isArray(s.material)?s.material=s.material.map(i=>i.clone()):s.material&&(s.material=s.material.clone()))}),t}disposeObject(e){e.traverse(t=>{if((t instanceof T||t instanceof ii||t instanceof qt)&&t.material)if(Array.isArray(t.material))for(const s of t.material)s!==this.contactShadowMat&&s.dispose();else t.material!==this.contactShadowMat&&t.material.dispose()})}getQualityGovernor(){return this.quality}dispose(){this.clearHazards();for(const[,e]of this.enemyVisuals)this.enemyGroup.remove(e.root),this.disposeObject(e.root);this.enemyVisuals.clear();for(const[,e]of this.dewVisuals)this.dewGroup.remove(e),this.disposeObject(e);this.dewVisuals.clear(),this.worldEnv?.dispose(),this.worldEnv=null,this.gpuFluid.dispose(),this.shatterSystem.dispose(),this.fluidTexture.dispose(),this.membraneMat.dispose(),this.floorMat.dispose(),this.deepShadowMat.dispose(),this.contactShadowMat.dispose();for(const e of this.silkFilamentRibbons)e.mesh.geometry.dispose(),e.mat.dispose();if(this.silkFilamentRibbons=[],this.solarBeamSlots.length>0){this.solarBeamSlots[0].group.traverse(e=>{e instanceof T&&e.geometry.dispose()});for(const e of this.solarBeamSlots)e.mat.dispose();this.solarBeamSlots=[]}this.rivalHaloMat&&this.rivalHaloMat.dispose(),this.broodEggGeom&&this.broodEggGeom.dispose();for(const e of this.broodEggSlots)e.mat.dispose();this.broodEggSlots=[],this.thermalRingMesh&&this.thermalRingMesh.geometry.dispose(),this.thermalRingMat&&this.thermalRingMat.dispose(),this.rivalNibGroup.traverse(e=>{e instanceof T&&(e.geometry.dispose(),e.material instanceof xt&&e.material.dispose())}),this.rivalTrailMesh&&this.rivalTrailMesh.geometry.dispose(),this.rivalTrailMat&&this.rivalTrailMat.dispose(),this.act3GateGroup.traverse(e=>{e instanceof T&&e.geometry.dispose()}),this.act3GateMat&&this.act3GateMat.dispose();for(const e of this.bubbleChainRibbons)e.mesh.geometry.dispose(),e.mat.dispose();this.bubbleChainRibbons=[],this.splitMiniAstrolabeLeft&&(this.splitMiniAstrolabeLeft.geometry.dispose(),this.splitMiniAstrolabeLeft=null,this.splitMiniAstrolabeRight=null),this.bubbleGeom&&this.bubbleGeom.dispose();for(const e of this.bubbleSlots)e.mat.dispose();this.bubbleSlots=[],this.lassoRibbonMesh&&this.lassoRibbonMesh.geometry.dispose(),this.lassoRibbonMat&&this.lassoRibbonMat.dispose(),this.relicModel&&(this.relicPivot.remove(this.relicModel),this.disposeObject(this.relicModel),this.relicModel=null),this.relicPedestalRing&&(this.relicPedestalRing.geometry.dispose(),this.relicPedestalRing.material.dispose()),this.relicHaloMat&&this.relicHaloMat.dispose(),this.bossArmorNodes.length>0&&(this.bossArmorNodes[0].geometry.dispose(),this.bossArmorNodes=[]),this.bossArmorMat&&this.bossArmorMat.dispose(),this.focalSpotMesh&&this.focalSpotMesh.geometry.dispose(),this.focalSpotMat&&this.focalSpotMat.dispose(),this.deepShadowMesh&&this.deepShadowMesh.geometry.dispose(),this.submergedOuterRing&&(this.submergedOuterRing.geometry.dispose(),this.submergedOuterRing.material.dispose()),this.submergedInnerRing&&(this.submergedInnerRing.geometry.dispose(),this.submergedInnerRing.material.dispose()),this.guideArcMesh&&this.guideArcMesh.geometry.dispose(),this.guideArcMat&&this.guideArcMat.dispose(),this.guideCometRing&&this.guideCometRing.geometry.dispose(),this.guideCometMat&&this.guideCometMat.dispose(),this.resonanceRingMesh&&this.resonanceRingMesh.geometry.dispose(),this.resonanceRingMat&&this.resonanceRingMat.dispose(),this.membraneMesh&&this.membraneMesh.geometry.dispose(),this.floorMesh&&this.floorMesh.geometry.dispose(),this.particleGeom&&this.particleGeom.dispose(),this.pmremEnvTarget&&this.pmremEnvTarget.dispose();for(const e of Object.values(this.textures))e&&e.dispose();this.unitPlaneGeom.dispose(),this.composer&&(this.composer.dispose(),this.composer=null),this.renderer&&(this.onContextLostBound&&(this.renderer.domElement.removeEventListener("webglcontextlost",this.onContextLostBound,!1),this.onContextLostBound=null),this.onContextRestoredBound&&(this.renderer.domElement.removeEventListener("webglcontextrestored",this.onContextRestoredBound,!1),this.onContextRestoredBound=null),this.renderer.dispose(),this.renderer.domElement.parentElement&&this.renderer.domElement.parentElement.removeChild(this.renderer.domElement),this.renderer=null),this.container=null}}const Dn={theme_copper_atelier:"Copper",theme_murano_glass:"Murano",theme_kyoto_kintsugi:"Kintsugi",theme_obsidian_observatory:"Obsidian"},st=`
<svg class="essence-prism-icon" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">
  <polygon points="8,1.5 13.8,8 8,14.5 2.2,8" />
  <polyline points="2.2,8 8,6.2 13.8,8" opacity="0.55" />
  <line x1="8" y1="1.5" x2="8" y2="14.5" opacity="0.45" />
</svg>
`,On=`
<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="3.2,8.4 6.6,11.6 12.8,4.6" />
</svg>
`,Gn=`
<svg class="seal-ring-svg" viewBox="0 0 112 112" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="nbSealGold" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#fffdf4" />
      <stop offset="32%" stop-color="#f6dda1" />
      <stop offset="68%" stop-color="#c9a568" />
      <stop offset="100%" stop-color="#eef4ff" />
    </linearGradient>
    <linearGradient id="nbSealPrism" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7be8ff" />
      <stop offset="35%" stop-color="#f7e2b0" />
      <stop offset="70%" stop-color="#ff9ad8" />
      <stop offset="100%" stop-color="#7be8ff" />
    </linearGradient>
  </defs>
  <g class="seal-vernier-ring">
    <circle cx="56" cy="56" r="53.5" stroke="url(#nbSealGold)" stroke-width="1.2" opacity="0.82" />
    <circle cx="56" cy="56" r="49.5" stroke="rgba(255,255,255,0.28)" stroke-width="1" stroke-dasharray="1.8 11.15" />
    <line x1="56" y1="1.5" x2="56" y2="6.5" stroke="#fff7e2" stroke-width="1.5" stroke-linecap="round" />
    <line x1="56" y1="105.5" x2="56" y2="110.5" stroke="#fff7e2" stroke-width="1.5" stroke-linecap="round" />
    <line x1="1.5" y1="56" x2="6.5" y2="56" stroke="#fff7e2" stroke-width="1.5" stroke-linecap="round" />
    <line x1="105.5" y1="56" x2="110.5" y2="56" stroke="#fff7e2" stroke-width="1.5" stroke-linecap="round" />
  </g>
  <circle class="seal-prism-ring" cx="56" cy="56" r="45.5" stroke="url(#nbSealPrism)" stroke-width="1.85" opacity="0.92" />
  <circle cx="56" cy="56" r="41" stroke="rgba(255,255,255,0.2)" stroke-width="0.9" />
</svg>
`,Hn=`
<svg class="seal-play-chevron" viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
  <polygon points="6.2,3.4 16.6,10 6.2,16.6" fill="currentColor" />
</svg>
`,Nn=`
<svg class="ceremony-star-svg" viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="nbStarGold" x1="18%" y1="8%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#fffdf4" />
      <stop offset="38%" stop-color="#f7df9e" />
      <stop offset="78%" stop-color="#d8a852" />
      <stop offset="100%" stop-color="#fcebc0" />
    </linearGradient>
  </defs>
  <path class="star-fill" d="M20 3.2 L24.6 14.2 L36.4 15.1 L27.3 22.8 L30.1 34.5 L20 28.2 L9.9 34.5 L12.7 22.8 L3.6 15.1 L15.4 14.2 Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" />
  <path class="star-facet" d="M20 8.5 L22.2 15.5 L29.2 16.2 L23.8 20.8 L25.5 27.6 L20 23.8 L14.5 27.6 L16.2 20.8 L10.8 16.2 L17.8 15.5 Z" fill="rgba(255,255,255,0.42)" />
</svg>
`,Fn=`
<svg class="title-reticle-svg" viewBox="0 0 220 20" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="nbReticleLineL" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="65%" stop-color="#d8e4f5" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#7be8ff" stop-opacity="0.85" />
    </linearGradient>
    <linearGradient id="nbReticleLineR" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#f5e2c4" stop-opacity="0.85" />
      <stop offset="35%" stop-color="#d8e4f5" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="nbReticlePrism" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7be8ff" />
      <stop offset="50%" stop-color="#e9e0ff" />
      <stop offset="100%" stop-color="#f5e2c4" />
    </linearGradient>
  </defs>
  <line x1="6" y1="10" x2="94" y2="10" stroke="url(#nbReticleLineL)" stroke-width="1" />
  <line x1="126" y1="10" x2="214" y2="10" stroke="url(#nbReticleLineR)" stroke-width="1" />
  <line x1="64" y1="7" x2="64" y2="13" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
  <line x1="156" y1="7" x2="156" y2="13" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
  <polygon points="110,2.5 117.5,10 110,17.5 102.5,10" stroke="url(#nbReticlePrism)" stroke-width="1.2" fill="rgba(6, 9, 16, 0.7)" />
  <circle cx="110" cy="10" r="1.8" fill="#ffffff" />
</svg>
`,Jt=`
<svg class="verb-glyph verb-glyph-drag" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle class="vg-pocket" cx="11" cy="24" r="6.2" fill="rgba(5, 7, 14, 0.9)" stroke="#b59dff" stroke-width="1.3" stroke-dasharray="2.5 2" />
  <path class="vg-arc" d="M11 24 C14 14 20 11 28 12" stroke="url(#nbMicroPrism)" stroke-width="2.2" stroke-linecap="round" />
  <polyline points="24.5,8.8 28.5,12.1 24.4,15.2" stroke="#f4f7fc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <circle class="vg-cursor" cx="28" cy="12" r="3" fill="#ffffff" />
  <defs>
    <linearGradient id="nbMicroPrism" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b59dff" />
      <stop offset="55%" stop-color="#7be8ff" />
      <stop offset="100%" stop-color="#ffffff" />
    </linearGradient>
  </defs>
</svg>
`,zn=`
<svg class="verb-glyph verb-glyph-pop" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle cx="18" cy="18" r="6.5" fill="rgba(5, 7, 14, 0.92)" stroke="#ffffff" stroke-width="1.6" />
  <circle class="vg-shock" cx="18" cy="18" r="11.5" stroke="#c8a8ff" stroke-width="1.5" stroke-dasharray="3.2 2.4" />
  <line class="vg-ray" x1="18" y1="3" x2="18" y2="7.5" stroke="#7be8ff" stroke-width="1.7" stroke-linecap="round" />
  <line class="vg-ray" x1="18" y1="28.5" x2="18" y2="33" stroke="#7be8ff" stroke-width="1.7" stroke-linecap="round" />
  <line class="vg-ray" x1="3" y1="18" x2="7.5" y2="18" stroke="#ff94d8" stroke-width="1.7" stroke-linecap="round" />
  <line class="vg-ray" x1="28.5" y1="18" x2="33" y2="18" stroke="#ff94d8" stroke-width="1.7" stroke-linecap="round" />
</svg>
`,es=`
<svg class="verb-glyph verb-glyph-slash" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle class="vg-hole" cx="18" cy="18" r="9.5" fill="rgba(5, 7, 14, 0.92)" stroke="rgba(220, 232, 255, 0.72)" stroke-width="1.5" stroke-dasharray="3.2 2.4" />
  <path class="vg-blade" d="M6.5 29.5 L15.5 20.5 L17.5 16.5 L21 19 L29.5 6.5" stroke="url(#nbMicroSlash)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  <circle class="vg-spark" cx="13.5" cy="12" r="1.4" fill="#7be8ff" />
  <circle class="vg-spark" cx="23.5" cy="24.5" r="1.4" fill="#f5e2c4" />
  <defs>
    <linearGradient id="nbMicroSlash" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7be8ff" />
      <stop offset="50%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#f5e2c4" />
    </linearGradient>
  </defs>
</svg>
`,ts=`
<svg class="verb-glyph verb-glyph-tap" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle class="vg-wave-outer" cx="18" cy="18" r="13.5" stroke="#7be8ff" stroke-width="1.3" opacity="0.55" />
  <circle class="vg-wave-mid" cx="18" cy="18" r="9.2" stroke="#ff94d8" stroke-width="1.6" opacity="0.88" />
  <circle class="vg-core" cx="18" cy="18" r="4.6" fill="url(#nbMicroPearl)" stroke="#ffffff" stroke-width="1.2" />
  <defs>
    <radialGradient id="nbMicroPearl" cx="35%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="52%" stop-color="#9eeeff" />
      <stop offset="100%" stop-color="#8b6eff" />
    </radialGradient>
  </defs>
</svg>
`,qs=`
<svg class="verb-glyph verb-glyph-loop" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="nbMicroLoop" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b59dff" />
      <stop offset="50%" stop-color="#7be8ff" />
      <stop offset="100%" stop-color="#f5e2c4" />
    </linearGradient>
    <radialGradient id="nbMicroBubble" cx="34%" cy="30%" r="66%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92" />
      <stop offset="45%" stop-color="#7be8ff" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#b59dff" stop-opacity="0.14" />
    </radialGradient>
  </defs>
  <path class="vg-loop-path" d="M18.5 7.5 C25 7.5 29.5 12 29.5 18 C29.5 24 24.8 28.5 18.5 28.5 C12.2 28.5 7.5 24 7.5 18 C7.5 12.6 11.4 8.4 16.6 7.7" stroke="url(#nbMicroLoop)" stroke-width="2" stroke-linecap="round" stroke-dasharray="64" />
  <g class="vg-bubble-float">
    <circle cx="18.5" cy="17.5" r="6.4" fill="url(#nbMicroBubble)" stroke="#ffffff" stroke-width="1.25" />
    <ellipse cx="16.3" cy="15.2" rx="2.1" ry="1.15" transform="rotate(-28 16.3 15.2)" fill="#ffffff" opacity="0.9" />
  </g>
</svg>
`,Vn={circle:`
    <circle cx="20" cy="20" r="14.5" stroke-width="1.8"/>
    <circle cx="20" cy="20" r="10.2" stroke-width="1" stroke-dasharray="2.5 2.5" opacity="0.62"/>
    <line x1="20" y1="2.5" x2="20" y2="7.5" stroke-width="1.4"/>
    <line x1="20" y1="32.5" x2="20" y2="37.5" stroke-width="1.4"/>
    <line x1="2.5" y1="20" x2="7.5" y2="20" stroke-width="1.4"/>
    <line x1="32.5" y1="20" x2="37.5" y2="20" stroke-width="1.4"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,hex:`
    <polygon points="20,4 33.8,12 33.8,28 20,36 6.2,28 6.2,12" stroke-width="1.8"/>
    <polygon points="20,9.5 29,14.7 29,25.3 20,30.5 11,25.3 11,14.7" stroke-width="1" opacity="0.6"/>
    <circle cx="20" cy="4" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="33.8" cy="28" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="6.2" cy="28" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="20" r="2.1" fill="currentColor" stroke="none"/>
  `,crown:`
    <path d="M20 4 C23 8 27 6 30 10 C34 13 32 17 36 20 C32 23 34 27 30 30 C27 34 23 32 20 36 C17 32 13 34 10 30 C6 27 8 23 4 20 C8 17 6 13 10 10 C13 6 17 8 20 4 Z" stroke-width="1.8"/>
    <circle cx="20" cy="20" r="8.2" stroke-width="1.1" stroke-dasharray="2 2" opacity="0.65"/>
    <polygon points="20,14 22.2,18.2 26.5,20 22.2,21.8 20,26 17.8,21.8 13.5,20 17.8,18.2" fill="currentColor" stroke="none" opacity="0.88"/>
  `,split:`
    <circle cx="20" cy="20" r="14.5" stroke-width="1.8"/>
    <line x1="20" y1="4.5" x2="20" y2="35.5" stroke-width="1.8"/>
    <circle cx="13" cy="20" r="3" stroke-width="1.3" opacity="0.78"/>
    <circle cx="27" cy="20" r="3" stroke-width="1.3" opacity="0.78"/>
    <line x1="17" y1="12" x2="23" y2="12" stroke-width="1.3"/>
    <line x1="17" y1="28" x2="23" y2="28" stroke-width="1.3"/>
  `,catenoid:`
    <ellipse cx="20" cy="8.5" rx="12.5" ry="4" stroke-width="1.7"/>
    <ellipse cx="20" cy="31.5" rx="12.5" ry="4" stroke-width="1.7"/>
    <path d="M7.8 9.2 C14.2 15.5 14.2 24.5 7.8 30.8" stroke-width="1.7"/>
    <path d="M32.2 9.2 C25.8 15.5 25.8 24.5 32.2 30.8" stroke-width="1.7"/>
    <ellipse cx="20" cy="20" rx="7.2" ry="2.4" stroke-width="1.1" stroke-dasharray="2.2 2" opacity="0.7"/>
  `,crucible:`
    <polygon points="20,3.5 31.8,8.2 36.5,20 31.8,31.8 20,36.5 8.2,31.8 3.5,20 8.2,8.2" stroke-width="1.8"/>
    <polygon points="20,9.5 30.5,20 20,30.5 9.5,20" stroke-width="1.2" opacity="0.72"/>
    <circle cx="20" cy="20" r="3.4" stroke-width="1.4"/>
    <line x1="20" y1="3.5" x2="20" y2="9.5" stroke-width="1.2"/>
    <line x1="20" y1="30.5" x2="20" y2="36.5" stroke-width="1.2"/>
  `};function Wn(g,e=!1){const t=e?"#ff6f94":"#dbe3f2";return`<svg class="chamber-sigil-svg" viewBox="0 0 40 40" fill="none" stroke="${t}" color="${t}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Vn[g]}</svg>`}const Un={reagent_cryo_glycerin:`
    <line x1="20" y1="5" x2="20" y2="35" stroke-width="1.8"/>
    <line x1="7" y1="12.5" x2="33" y2="27.5" stroke-width="1.8"/>
    <line x1="33" y1="12.5" x2="7" y2="27.5" stroke-width="1.8"/>
    <polygon points="20,13 26,16.5 26,23.5 20,27 14,23.5 14,16.5" stroke-width="1.3" opacity="0.82"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,reagent_tesla_filament:`
    <circle cx="20" cy="20" r="14" stroke-width="1.1" stroke-dasharray="2.5 2.5" opacity="0.55"/>
    <polyline points="23,5 12,21 21,21 17,35 28,19 19,19 23,5" stroke-width="1.9"/>
    <circle cx="20" cy="20" r="2" fill="currentColor" stroke="none"/>
  `,reagent_bipolar_surfactant:`
    <circle cx="15" cy="20" r="8.5" stroke-width="1.8"/>
    <circle cx="25" cy="20" r="8.5" stroke-width="1.8"/>
    <circle cx="15" cy="20" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="25" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,reagent_mercury_crests:`
    <path d="M5 24 Q12 10 20 20 T35 16" stroke-width="2.1"/>
    <path d="M7 30 Q14 19 22 27 T35 24" stroke-width="1.3" opacity="0.72"/>
    <circle cx="20" cy="11" r="3" stroke-width="1.5"/>
    <line x1="20" y1="5" x2="20" y2="8" stroke-width="1.4"/>
  `,reagent_solar_caustic:`
    <circle cx="20" cy="20" r="6.5" stroke-width="2"/>
    <path d="M20 5 V10 M20 30 V35 M5 20 H10 M30 20 H35 M9.5 9.5 L13 13 M27 27 L30.5 30.5 M30.5 9.5 L27 13 M13 27 L9.5 30.5" stroke-width="1.7"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,reagent_prism_split:`
    <polygon points="20,6 34,31 6,31" stroke-width="1.9"/>
    <line x1="4" y1="21" x2="14" y2="19" stroke-width="1.6"/>
    <line x1="26" y1="18" x2="36" y2="12" stroke-width="1.5"/>
    <line x1="27" y1="21" x2="36" y2="21" stroke-width="1.5"/>
    <line x1="26" y1="24" x2="36" y2="29" stroke-width="1.5"/>
  `,reagent_magnetic_pins:`
    <path d="M11 8 V21 A9 9 0 0 0 29 21 V8" stroke-width="2.2"/>
    <line x1="8" y1="12" x2="14" y2="12" stroke-width="1.6"/>
    <line x1="26" y1="12" x2="32" y2="12" stroke-width="1.6"/>
    <circle cx="20" cy="18" r="2.4" fill="currentColor" stroke="none"/>
    <path d="M16 14 Q20 10 24 14" stroke-width="1.2" opacity="0.75"/>
  `,reagent_harmonic_echo:`
    <path d="M5 20 C9 8 13 8 17 20 C21 32 25 32 29 20 C31 14 33 14 35 20" stroke-width="2"/>
    <path d="M5 20 C9 13 13 13 17 20 C21 27 25 27 29 20 C31 16.5 33 16.5 35 20" stroke-width="1.1" opacity="0.58"/>
    <line x1="4" y1="20" x2="36" y2="20" stroke-width="0.9" stroke-dasharray="2 2" opacity="0.55"/>
  `,reagent_silver_armor:`
    <path d="M20 5 L32 10 V20 C32 27.5 26.5 32.5 20 35.5 C13.5 32.5 8 27.5 8 20 V10 Z" stroke-width="1.9"/>
    <path d="M20 10 L27.5 13.2 V20 C27.5 24.8 24 28.4 20 30.5 C16 28.4 12.5 24.8 12.5 20 V13.2 Z" stroke-width="1.1" opacity="0.68"/>
    <line x1="20" y1="10" x2="20" y2="30.5" stroke-width="1.2"/>
  `,reagent_void_siphon:`
    <circle cx="20" cy="20" r="13.5" stroke-width="1.4" stroke-dasharray="4 2.5"/>
    <path d="M20 7 A13 13 0 0 1 32 22 M33 20 A13 13 0 0 1 18 32 M20 33 A13 13 0 0 1 8 18" stroke-width="1.7"/>
    <circle cx="20" cy="20" r="5.2" fill="currentColor" stroke="none" opacity="0.92"/>
  `,reagent_copper_resonance:`
    <line x1="8" y1="32" x2="32" y2="8" stroke-width="2.2"/>
    <path d="M11 17 A12 12 0 0 1 23 11" stroke-width="1.4"/>
    <path d="M17 29 A12 12 0 0 0 29 23" stroke-width="1.4"/>
    <polygon points="32,8 25,9.5 30.5,15" fill="currentColor" stroke="none"/>
  `,reagent_capillary_surge:`
    <polygon points="10,6 30,6 22,20 30,34 10,34 18,20" stroke-width="1.8"/>
    <line x1="14" y1="10" x2="26" y2="10" stroke-width="1.2" opacity="0.72"/>
    <circle cx="20" cy="26.5" r="2.4" fill="currentColor" stroke="none"/>
  `,reagent_volatile_dew:`
    <path d="M20 6 C20 6 29 17 29 23.5 A9 9 0 1 1 11 23.5 C11 17 20 6 20 6 Z" stroke-width="1.9"/>
    <polygon points="20,16 21.8,21 26.5,22.5 21.8,24 20,29 18.2,24 13.5,22.5 18.2,21" fill="currentColor" stroke="none" opacity="0.9"/>
  `,reagent_obsidian_edge:`
    <polygon points="20,4 33,20 20,36 7,20" stroke-width="1.9"/>
    <line x1="20" y1="4" x2="20" y2="36" stroke-width="1.5"/>
    <polygon points="20,11 27,20 20,29" fill="currentColor" stroke="none" opacity="0.55"/>
  `,reagent_amber_viscosity:`
    <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" stroke-width="1.9"/>
    <polygon points="20,12 26.5,15.8 26.5,24.2 20,28 13.5,24.2 13.5,15.8" stroke-width="1.3" opacity="0.78"/>
    <circle cx="20" cy="20" r="2.8" fill="currentColor" stroke="none"/>
  `,reagent_needle_stitch:`
    <path d="M7 20 H33 M20 7 V33" stroke-width="2.1"/>
    <circle cx="20" cy="20" r="10.5" stroke-width="1.3" stroke-dasharray="3 2.5"/>
    <circle cx="20" cy="20" r="3" fill="currentColor" stroke="none"/>
  `,reagent_refraction_lens:`
    <path d="M8 20 Q20 6 32 20 Q20 34 8 20 Z" stroke-width="1.9"/>
    <circle cx="20" cy="20" r="5" stroke-width="1.6"/>
    <circle cx="20" cy="20" r="1.8" fill="currentColor" stroke="none"/>
  `,reagent_pearl_cascade:`
    <circle cx="20" cy="12" r="4.5" stroke-width="1.8"/>
    <circle cx="12.5" cy="26" r="4.5" stroke-width="1.8"/>
    <circle cx="27.5" cy="26" r="4.5" stroke-width="1.8"/>
    <line x1="17.5" y1="16" x2="14.5" y2="21.5" stroke-width="1.2" opacity="0.75"/>
    <line x1="22.5" y1="16" x2="25.5" y2="21.5" stroke-width="1.2" opacity="0.75"/>
    <line x1="17" y1="26" x2="23" y2="26" stroke-width="1.2" opacity="0.75"/>
  `,reagent_meniscus_shield:`
    <circle cx="20" cy="20" r="14.2" stroke-width="2"/>
    <path d="M11 24 A10 10 0 0 1 29 24" stroke-width="1.9"/>
    <polyline points="16,17 20,12 24,17" stroke-width="1.8"/>
    <line x1="20" y1="12" x2="20" y2="24" stroke-width="1.6"/>
  `,reagent_quantum_rim:`
    <circle cx="20" cy="20" r="12.5" stroke-width="1.6" stroke-dasharray="2 3"/>
    <circle cx="20" cy="7.5" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="32.5" cy="20" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="32.5" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="7.5" cy="20" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="20" r="5.5" stroke-width="1.8"/>
  `,reagent_thermal_balance:`
    <circle cx="20" cy="20" r="13.5" stroke-width="1.8"/>
    <path d="M20 6.5 A6.75 6.75 0 0 1 20 20 A6.75 6.75 0 0 0 20 33.5" stroke-width="1.7"/>
    <circle cx="20" cy="13.2" r="2.1" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="26.8" r="2.1" stroke-width="1.4"/>
  `,reagent_gilded_wake:`
    <path d="M7 29 C13 24 17 15 20 7 C23 15 27 24 33 29" stroke-width="1.9"/>
    <path d="M12 31 C16 26 18.5 20 20 14 C21.5 20 24 26 28 31" stroke-width="1.2" opacity="0.72"/>
    <circle cx="20" cy="24" r="2.8" fill="currentColor" stroke="none"/>
  `,reagent_catenoid_flux:`
    <polygon points="20,4 33,12 33,28 20,36 7,28 7,12" stroke-width="1.6"/>
    <line x1="12" y1="12" x2="28" y2="28" stroke-width="2"/>
    <line x1="28" y1="12" x2="12" y2="28" stroke-width="2"/>
    <circle cx="20" cy="20" r="3.2" fill="currentColor" stroke="none"/>
  `,reagent_zero_point:`
    <circle cx="20" cy="20" r="14" stroke-width="1.5"/>
    <polygon points="20,5 23.2,16.8 35,20 23.2,23.2 20,35 16.8,23.2 5,20 16.8,16.8" stroke-width="1.7"/>
    <circle cx="20" cy="20" r="2.8" fill="currentColor" stroke="none"/>
  `};function Ft(g,e=34,t="reagent-sigil-svg"){return`<svg class="${t}" width="${e}" height="${e}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Un[g]}</svg>`}const $n={boss_broodmother:`
    <circle cx="20" cy="20" r="6" stroke-width="1.9"/>
    <path d="M14 17 L6 10 M14 20 L5 20 M14 23 L6 30 M26 17 L34 10 M26 20 L35 20 M26 23 L34 30" stroke-width="1.6"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,boss_helios:`
    <polygon points="20,4 25,15 36,20 25,25 20,36 15,25 4,20 15,15" stroke-width="1.7"/>
    <circle cx="20" cy="20" r="6.5" stroke-width="1.6"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,boss_lung:`
    <ellipse cx="20" cy="20" rx="13" ry="10.5" stroke-width="1.9"/>
    <ellipse cx="20" cy="20" rx="7.5" ry="5.5" stroke-width="1.4" stroke-dasharray="3 2"/>
    <path d="M12 10 L20 5 L28 10 M12 30 L20 35 L28 30" stroke-width="1.5"/>
  `,boss_sovereign:`
    <polygon points="20,4 32,20 20,36 8,20" stroke-width="1.8"/>
    <line x1="20" y1="4" x2="20" y2="36" stroke-width="1.4"/>
    <line x1="8" y1="20" x2="32" y2="20" stroke-width="1.4"/>
    <circle cx="20" cy="20" r="4" stroke-width="1.6"/>
  `,boss_absolute_zero:`
    <circle cx="20" cy="20" r="14" stroke-width="2" stroke-dasharray="4 2.5"/>
    <circle cx="20" cy="20" r="8.5" fill="currentColor" stroke="none" opacity="0.9"/>
    <circle cx="20" cy="20" r="4.5" fill="#06080f" stroke="none"/>
  `};function zt(g,e=24){return`<svg class="boss-sigil-svg" width="${e}" height="${e}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$n[g]}</svg>`}const qn=`
<svg class="gesture-diagram-svg" viewBox="0 0 180 68" aria-hidden="true">
  <defs>
    <linearGradient id="nbWaveArc" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#9e7bff" stop-opacity="0.45"/>
      <stop offset="50%" stop-color="#7be8ff" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="1"/>
    </linearGradient>
    <radialGradient id="nbWakePocket" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#04060c" stop-opacity="0.98"/>
      <stop offset="72%" stop-color="#191636" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#b59dff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="nbThumbGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#7be8ff" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#7be8ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="42" cy="43" rx="22" ry="13" fill="url(#nbWakePocket)"/>
  <ellipse cx="42" cy="43" rx="14" ry="8" fill="#05070e" stroke="#b59dff" stroke-width="1.3" stroke-dasharray="3 2.5"/>
  <path d="M28 48 C62 12 104 12 146 31" fill="none" stroke="url(#nbWaveArc)" stroke-width="6.5" stroke-linecap="round" opacity="0.24"/>
  <path d="M28 48 C62 12 104 12 146 31" fill="none" stroke="url(#nbWaveArc)" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M138 14 C153 20 156 36 144 49" fill="none" stroke="#e2ecff" stroke-width="2.1" stroke-linecap="round"/>
  <path d="M148 18 C160 24 162 36 153 46" fill="none" stroke="#ff94d8" stroke-width="1.4" stroke-linecap="round" opacity="0.78"/>
  <polygon points="154,34 139,24 142,38" fill="#ffffff"/>
  <circle cx="136" cy="29" r="11" fill="url(#nbThumbGlow)"/>
  <circle cx="136" cy="29" r="5.8" fill="none" stroke="#ffffff" stroke-width="1.6"/>
</svg>
`,jn=`
<svg class="gesture-diagram-svg" viewBox="0 0 180 68" aria-hidden="true">
  <defs>
    <radialGradient id="nbVoidHole" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#03050a"/>
      <stop offset="76%" stop-color="#0d1120"/>
      <stop offset="100%" stop-color="#9e80ff" stop-opacity="0.35"/>
    </radialGradient>
    <linearGradient id="nbPlatinumSlash" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7be8ff"/>
      <stop offset="50%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f5e2c4"/>
    </linearGradient>
  </defs>
  <circle cx="90" cy="34" r="24" fill="url(#nbVoidHole)"/>
  <circle cx="90" cy="34" r="19" fill="#05070e" stroke="#e8effc" stroke-width="1.8" stroke-dasharray="4.5 3"/>
  <circle cx="90" cy="34" r="22.5" fill="none" stroke="#b59dff" stroke-width="1.1" opacity="0.65"/>
  <path d="M32 54 L76 39 L84 30 L96 38 L104 29 L148 14" fill="none" stroke="#7be8ff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.22"/>
  <path d="M32 54 L76 39 L84 30 L96 38 L104 29 L148 14" fill="none" stroke="url(#nbPlatinumSlash)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="77" cy="24" r="2" fill="#7be8ff"/>
  <circle cx="105" cy="44" r="2" fill="#f5e2c4"/>
  <circle cx="92" cy="18" r="1.5" fill="#ffffff"/>
  <polygon points="154,12 140,12 146,23" fill="#ffffff"/>
</svg>
`,Zn=`
<svg class="gesture-diagram-svg" viewBox="0 0 180 68" aria-hidden="true">
  <defs>
    <radialGradient id="nbPearlCore" cx="35%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="32%" stop-color="#ffc0f5"/>
      <stop offset="68%" stop-color="#7be8ff"/>
      <stop offset="100%" stop-color="#5d42c4"/>
    </radialGradient>
    <linearGradient id="nbRainbowRing" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff94d8"/>
      <stop offset="50%" stop-color="#7be8ff"/>
      <stop offset="100%" stop-color="#f5e2c4"/>
    </linearGradient>
  </defs>
  <circle cx="90" cy="34" r="29" fill="none" stroke="url(#nbRainbowRing)" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.68"/>
  <circle cx="90" cy="34" r="21" fill="none" stroke="url(#nbRainbowRing)" stroke-width="2.2" opacity="0.92"/>
  <circle cx="90" cy="34" r="14" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.7"/>
  <line x1="90" y1="10" x2="90" y2="3" stroke="#f5e2c4" stroke-width="1.6" stroke-linecap="round"/>
  <line x1="90" y1="58" x2="90" y2="65" stroke="#f5e2c4" stroke-width="1.6" stroke-linecap="round"/>
  <line x1="56" y1="34" x2="48" y2="34" stroke="#7be8ff" stroke-width="1.6" stroke-linecap="round"/>
  <line x1="124" y1="34" x2="132" y2="34" stroke="#ff94d8" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="90" cy="34" r="9" fill="url(#nbPearlCore)" stroke="#ffffff" stroke-width="1.2"/>
  <ellipse cx="87" cy="30.5" rx="3" ry="1.8" transform="rotate(-25 87 30.5)" fill="#ffffff" opacity="0.92"/>
</svg>
`,Kn=`
<svg class="gesture-diagram-svg" viewBox="0 0 180 68" aria-hidden="true">
  <defs>
    <linearGradient id="nbLoopStroke" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b59dff"/>
      <stop offset="50%" stop-color="#7be8ff"/>
      <stop offset="100%" stop-color="#f5e2c4"/>
    </linearGradient>
    <radialGradient id="nbBubbleDome" cx="35%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.88"/>
      <stop offset="40%" stop-color="#7be8ff" stop-opacity="0.3"/>
      <stop offset="78%" stop-color="#ff94d8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#b59dff" stop-opacity="0.1"/>
    </radialGradient>
  </defs>
  <ellipse cx="90" cy="49" rx="38" ry="11" fill="none" stroke="url(#nbLoopStroke)" stroke-width="2.1" stroke-dasharray="6 3.5" opacity="0.85"/>
  <path d="M52 49 C52 38 72 34 90 34 C112 34 128 40 128 49" fill="none" stroke="url(#nbLoopStroke)" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="90" cy="28" r="18.5" fill="url(#nbBubbleDome)" stroke="url(#nbLoopStroke)" stroke-width="1.8"/>
  <circle cx="84" cy="30" r="3.4" fill="#ff94d8" opacity="0.88"/>
  <circle cx="96" cy="27" r="2.8" fill="#f5e2c4" opacity="0.9"/>
  <ellipse cx="83" cy="19.5" rx="6" ry="2.6" transform="rotate(-24 83 19.5)" fill="#ffffff" opacity="0.88"/>
  <path d="M121 44 L131 48 L124 55" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,it='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',at='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',Yn='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c0 .66.39 1.26 1 1.51.2.09.42.14.65.14H21a2 2 0 1 1 0 4h-.09c-.66 0-1.26.39-1.51 1z"/></svg>',Xn='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path d="M9.4 9.3a2.8 2.8 0 0 1 5.2 1.3c0 1.9-2.6 2.4-2.6 4.2"/><circle cx="12" cy="17.8" r="0.8" fill="currentColor"/></svg>',Qn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 0 1-15.4 6.3"/><path d="M3 12a9 9 0 0 1 15.4-6.3"/><polyline points="17 2 19 6 15 6"/><polyline points="7 22 5 18 9 18"/></svg>',Jn='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>',js='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2.1l1.2-2h4.4l1.2 2h2.1A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.4"/><circle cx="17.2" cy="9.2" r="0.7" fill="currentColor" stroke="none"/></svg>',er='<svg class="hud-mini-star-svg" viewBox="0 0 16 16" aria-hidden="true"><polygon points="8,1.3 9.9,5.5 14.5,6.1 11.1,9.2 12,13.8 8,11.5 4,13.8 4.9,9.2 1.5,6.1 6.1,5.5"/></svg>',_e=[{index:0,bossId:"boss_broodmother",chamberId:"c1_5",shortLabel:"Brood",actRoman:"I",lore:"Forged from spun Venetian mercury and crimson cabochon glass. Its silk needles drink thin film until only silence remains."},{index:1,bossId:"boss_helios",chamberId:"c2_5",shortLabel:"Helios",actRoman:"II",lore:"An orbiting brass astrolabe tuned to monsoon lightning. Each lens ring bends stormlight into twin caustic blades."},{index:2,bossId:"boss_lung",chamberId:"c3_5",shortLabel:"Lung",actRoman:"III",lore:"A dual-chamber kiln turbine rescued from the arctic glassworks. One breath freezes the meniscus, the next boils it dry."},{index:3,bossId:"boss_sovereign",chamberId:"c4_5",shortLabel:"Rival",actRoman:"IV",lore:"Twin mirror-obsidian blades balanced on a hyperbolic saddle. It copies every stylus curve and dares you to out-carve it."},{index:4,bossId:"boss_absolute_zero",chamberId:"c5_5",shortLabel:"Zero",actRoman:"V",lore:"The final limit of destructive interference at zero nanometers. A velvet void ringed by relativistic white-gold fire."}],tr={0:{badge:"1/4",headline:"DRAG TO CARVE A TRAP",hint:"Glide across the film to pull a dark pocket behind your wake.",icon:Jt},1:{badge:"2/4",headline:"LET IT POP TO SHRED",hint:"Wait for the violet flash. Its expanding rim shreds nearby foes.",icon:zn},2:{badge:"3/4",headline:"SLASH ACROSS THE HOLE",hint:"Swipe fast through an open tear to seal it before it hits the rim.",icon:es},3:{badge:"4/4",headline:"TAP FOR SHOCKWAVE",hint:"Short-tap anywhere to burst a Pearl wave and heal thin film.",icon:ts}},qe={act_1_copper:{roman:"I",worldName:"Solar Conservatory",shortName:"SOLAR",mechanicBadge:"SUNBEAM FOCAL SPOT",shortMechanic:"Trap inside sunbeams for 2× scorch",subtitle:"Sunlit Venetian glass cathedral. Trap inside sunbeams for 2× scorch.",swatchGradient:"linear-gradient(135deg, #2d95b0 0%, #f4cd7e 100%)",accent:"#f5cf80"},act_2_prismatic:{roman:"II",worldName:"Monsoon Observatory",shortName:"MONSOON",mechanicBadge:"THUNDER RAIN RINGS",shortMechanic:"Slash rain rings for thunder arcs",subtitle:"Indigo twilight rain courtyard. Slash rain rings to trigger thunder waves.",swatchGradient:"linear-gradient(135deg, #25418e 0%, #eb8a48 100%)",accent:"#82b6ff"},act_3_cryoglass:{roman:"III",worldName:"Borealis Sanctuary",shortName:"BOREALIS",mechanicBadge:"CRYO-FREEZE SHATTER",shortMechanic:"Seal holes to freeze, slash to shatter",subtitle:"Glacial crystal ice cathedral. Seal holes to freeze foes, then shatter them.",swatchGradient:"linear-gradient(135deg, #1d5799 0%, #44f0ce 100%)",accent:"#52f0d4"},act_4_catenoid:{roman:"IV",worldName:"Vermilion Mirage",shortName:"MIRAGE",mechanicBadge:"DESERT GIMBAL WINDS",shortMechanic:"Ride wind-tilted saddles into chains",subtitle:"Sunset sandstone aqueducts. Ride wind-tilted saddles into multi-shreds.",swatchGradient:"linear-gradient(135deg, #d95d54 0%, #f7bc88 100%)",accent:"#ff96a8"},act_5_obsidian:{roman:"V",worldName:"Solar Eclipse",shortName:"ECLIPSE",mechanicBadge:"EVENT HORIZON SPIRAL",shortMechanic:"Curve orbital swarms into Double Sutures",subtitle:"Obsidian corona singularity. Curve orbital swarms into Double Sutures.",swatchGradient:"linear-gradient(135deg, #14192b 0%, #f8edd6 100%)",accent:"#f4e8ce"}},sr={1:"act_1_copper",2:"act_2_prismatic",3:"act_3_cryoglass",4:"act_4_catenoid",5:"act_5_obsidian"},Vt={1:"SOLAR BLITZ",2:"MONSOON TEMPEST",3:"BOREALIS GLASS",4:"MIRAGE GALE",5:"ECLIPSE ABYSS"};function ot(g){const e=g.actIndex??g.act.number,t=sr[e]??g.act.id;return qe[t]??qe.act_1_copper}function ir(g,e){if(e.length===0)return null;const t=new Set(ve(e).map(a=>a.id)),i=ve([...e,g]).find(a=>!t.has(a.id));return i?i.name.split(" ")[0]:null}const ar={theme_copper_atelier:"Brushed copper bezel over dark obsidian slate.",theme_murano_glass:"Cobalt blown-glass rim with bright oceanic refraction.",theme_kyoto_kintsugi:"Black lacquer bezel inlaid with warm gold seams.",theme_obsidian_observatory:"Blackened platinum housing with cool silver reflections."},Zs={reagent_cryo_glycerin:{badge:"−35% EXPAND",copy:"Holes expand slower, giving wider trap and seal windows."},reagent_tesla_filament:{badge:"ARC WELD",copy:"Sealing a hole discharges a chain arc into nearby foes."},reagent_bipolar_surfactant:{badge:"DOUBLE WAVE",copy:"Every Pearl tap fires a second rebound shockwave."},reagent_mercury_crests:{badge:"2× FORCE",copy:"Dragged Gold waves slam enemies back with double force."},reagent_solar_caustic:{badge:"CREST BURN",copy:"Thick Gold and Magenta ridges scorch enemies crossing them."},reagent_prism_split:{badge:"3× RICOCHET",copy:"Pearl waves launch 3 bouncing micro-pearls off thick crests."},reagent_magnetic_pins:{badge:"PULL PINS",copy:"Chamber pins pull nearby enemies inward toward your traps."},reagent_harmonic_echo:{badge:"+50% CHAIN",copy:"Chain shred multipliers climb 50% faster per kill."},reagent_silver_armor:{badge:"−40% DRAIN",copy:"Thin silver film resists enemy leeching by 40%."},reagent_void_siphon:{badge:"+45% PEARL",copy:"Every shredded enemy refills nearly half a Pearl charge."},reagent_copper_resonance:{badge:"+45% SLASH",copy:"Tear-sealing slashes connect from 45% wider sweep angles."},reagent_capillary_surge:{badge:"+0.6S LURE",copy:"Extends violet pre-pop flash for cleaner enemy lures."},reagent_volatile_dew:{badge:"STUN BLAST",copy:"Sweeping Dew triggers a shock burst that stuns nearby foes."},reagent_obsidian_edge:{badge:"+35% CARVE",copy:"Drags carve dark trap pockets 35% faster."},reagent_amber_viscosity:{badge:"−35% SPEED",copy:"Thick emerald film slows chasing enemies 35% harder."},reagent_needle_stitch:{badge:"DEEP HEAL",copy:"Sealing a tear floods the zone with thick emerald film."},reagent_refraction_lens:{badge:"+35% WAVE",copy:"Pearl shockwaves expand 35% wider across the chamber."},reagent_pearl_cascade:{badge:"+1 PEARL",copy:"Adds +1 maximum Pearl slot and faster shred recharge."},reagent_meniscus_shield:{badge:"RIM REBOUND",copy:"Bounces one extra fatal rim breach safely inward."},reagent_quantum_rim:{badge:"+40% SHRED",copy:"Expanding hole rims shred enemies in a 40% wider ring."},reagent_thermal_balance:{badge:"VENT SHIELD",copy:"Negates molten drain and boosts wave power near vents."},reagent_gilded_wake:{badge:"DEW MAGNET",copy:"Gold crests pull Dew straight into your path for +35% score."},reagent_catenoid_flux:{badge:"+45% BOSS",copy:"Rim pops deal 45% more shatter damage to Boss cores."},reagent_zero_point:{badge:"FREE WAVE",copy:"Sealing a large tear fires a free shockwave and arc."}},or={auto:"AUTO",ultra:"ULTRA",high:"HIGH",medium:"MED",low:"LOW"},nr=/PHASE|BREAK|OVERDRIVE|PRISM ZONE|ZONE|CHAIN CAGE|PRISM CAGE|AIR SUTURE|CAGE|SILK SEVERED|MIMIC SPRUNG|SOLAR DEFLECT|DUEL PARRY|ECLIPSE FRACTURE|BROOD CRUSH|THERMAL QUENCH|SYNERGY|OVERLOAD|HARMONY|GRAVITY WELL|AEGIS ALCHEMY|CLUTCH|BRINK|COUNTER-SLICE|SUTURE|SCORCH|THUNDER|CRYO|SHATTER|SYMPHONIC|CRESCENDO|TRANSCEND|SOVEREIGN|32×|×32|SHIELD|SAVED|SURGE/i;function rr(g){return/ECLIPSE FRACTURE/i.test(g)?"eclipse":/DUEL PARRY/i.test(g)?"duel":/SOLAR DEFLECT|SCORCH/i.test(g)?"solar":/BROOD CRUSH/i.test(g)?"brood":/THERMAL QUENCH/i.test(g)?"thermal":/MIMIC SPRUNG/i.test(g)?"mimic":/SILK SEVERED/i.test(g)?"silk":/CHAIN CAGE|PRISM CAGE|AIR SUTURE|CAGE/i.test(g)?"prism":"default"}const Ks="newton-black:lasso-hint-seen";function lr(g){const e=Math.max(0,Math.ceil(g)),t=Math.floor(e/60),s=e%60;return`${t}:${String(s).padStart(2,"0")}`}function W(g){return g.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}class cr{root;controller;screenContainer;calloutContainer;calloutPool=[];renderedPhase=null;renderedZenMode=!1;lastEntryVeilKey="";lastBossPhaseKey="";bossPhaseBannerUntil=0;selectedAtlasAct="act_1_copper";atelierTab="themes";selectedRelicIndex=0;relicSpun=!1;zenTouched=!1;zenAmbient=!0;lassoHintDismissed=!1;lassoHintStartedAt=0;updateStatusText="";checkingUpdates=!1;titleTouched=!1;titleTouchCleanup=null;relicDragCleanup=null;unsubscribe=null;hudRefs={shell:null,vignette:null,prismBloom:null,veilSlot:null,bossPhaseSlot:null,chamberLabel:null,scoreValue:null,chainBadge:null,liveStars:null,reagentStrip:null,timerReadout:null,resonanceFill:null,zoneBadge:null,rimPips:null,bossWrap:null,bossName:null,bossHpText:null,bossFill:null,bossPhase:null,onboardingBanner:null,onboardingIcon:null,onboardingStep:null,onboardingTitle:null,onboardingHint:null,onboardingProgress:null,lassoWhisper:null,pearlRow:null,pearlCue:null,muteBtn:null};constructor(e,t){this.root=e,this.controller=t;try{this.lassoHintDismissed=window.localStorage.getItem(Ks)==="1"}catch{this.lassoHintDismissed=!1}this.root.innerHTML="",this.screenContainer=document.createElement("div"),this.screenContainer.style.cssText="position:absolute;inset:0;pointer-events:none;",this.calloutContainer=document.createElement("div"),this.calloutContainer.className="callout-layer",this.root.appendChild(this.screenContainer),this.root.appendChild(this.calloutContainer);for(let s=0;s<16;s++){const i=document.createElement("div");i.className="world-callout",i.style.display="none",this.calloutContainer.appendChild(i),this.calloutPool.push(i)}this.unsubscribe=this.controller.onHudChange(()=>this.sync()),this.sync()}sync(){const e=this.controller.getHud(),t=!!e.isZenMode;if(e.phase==="playing"&&this.renderedPhase==="playing"&&t===this.renderedZenMode){this.updateLiveHud(e);return}switch(this.titleTouchCleanup&&(this.titleTouchCleanup(),this.titleTouchCleanup=null),this.relicDragCleanup&&(this.relicDragCleanup(),this.relicDragCleanup=null),(e.phase==="title"||e.phase==="victory"||e.phase==="defeat"||e.phase==="reagent_draft")&&(this.lastEntryVeilKey="",this.lastBossPhaseKey="",this.bossPhaseBannerUntil=0),this.renderedPhase=e.phase,this.renderedZenMode=t,e.phase){case"title":this.renderTitleScreen(e);break;case"playing":t?this.renderZenHud(e):(this.renderPlayingHud(e),this.updateLiveHud(e));break;case"atlas":this.renderAtlas(e);break;case"reagent_draft":this.renderReagentDraft(e);break;case"codex":this.renderCodex();break;case"atelier":this.renderAtelier(e);break;case"settings":this.renderSettings(e);break;case"paused":this.renderPause(e);break;case"victory":this.renderVictory(e);break;case"defeat":this.renderDefeat(e);break}}updateCalloutsOverlay(){if(this.controller.getHud().phase!=="playing"){for(const l of this.calloutPool)l.style.display!=="none"&&(l.style.display="none");return}const t=this.controller.getCallouts(),s=this.controller.getRenderer(),i=[],a=window.innerHeight-94,n=performance.now()<this.bossPhaseBannerUntil;let r=92;if(n&&this.hudRefs.bossPhaseSlot){const l=this.hudRefs.bossPhaseSlot.querySelector(".boss-phase-cinema-banner");if(l){const c=l.getBoundingClientRect();c.height>0&&(r=Math.min(a-24,Math.round(c.bottom+34)))}}for(let l=0;l<this.calloutPool.length;l++){const c=this.calloutPool[l],h=t[l];if(!h){c.style.display!=="none"&&(c.style.display="none");continue}if(n&&/^PHASE\s+(II|III|2|3)\b/i.test(h.text)){c.style.display!=="none"&&(c.style.display="none");continue}const u=s.arenaToScreen(h.x,h.y),d=nr.test(h.text),f=d?.14:.42,v=Math.min(1,h.life/Math.max(.18,h.maxLife*f)),m=Math.min(1.1,h.scale);if(c.className=d?"world-callout world-callout-banner":"world-callout",d){this.hudRefs.veilSlot&&this.hudRefs.veilSlot.childElementCount>0&&(this.hudRefs.veilSlot.innerHTML="");const M=rr(h.text);c.dataset.tone=M,M==="prism"&&!this.lassoHintDismissed&&this.markLassoHintSeen()}else c.dataset.tone&&delete c.dataset.tone;c.style.display="block",c.textContent!==h.text&&(c.textContent=h.text);const p=Math.max(58,c.offsetWidth*m*.5+14),y=d?window.innerWidth*.5:Math.max(p,Math.min(window.innerWidth-p,u.x)),b=d&&n?r:92;let x=Math.max(b,Math.min(a,u.y));const S=d?50:40;for(let M=0;M<6&&i.some(L=>Math.abs(L.x-y)<185&&Math.abs(L.y-x)<S);M++){const C=M%2===0?-1:1,P=Math.floor(M/2)+1;x=Math.max(b,Math.min(a,x+C*P*S))}i.push({x:y,y:x}),c.style.color=d?"#fffaf0":h.color,c.style.borderColor=d&&c.dataset.tone==="default"?h.color:"",c.style.opacity=v.toFixed(2),c.style.transform=`translate3d(${Math.round(y)}px, ${Math.round(x)}px, 0) translate(-50%, -50%) scale(${m.toFixed(2)})`}}markLassoHintSeen(){this.lassoHintDismissed=!0,this.lassoHintStartedAt=0,this.hudRefs.lassoWhisper&&(this.hudRefs.lassoWhisper.style.display="none",this.hudRefs.lassoWhisper.classList.remove("fading"));try{window.localStorage.setItem(Ks,"1")}catch{}}renderTitleScreen(e){const t=this.controller.getSave(),s=t.highestUnlockedIndex>1||Object.keys(t.chambers).length>0,i=re[Math.min(re.length-1,Math.max(0,t.highestUnlockedIndex-1))],a=ie.find(c=>c.id===i.actId)??ie[0],o=s?"RESUME":"PLAY",n=s?`ACT ${a.number}-${i.chamberInAct} · ${i.name.toUpperCase()}`:"TOUCH THE FILM",r=t.essences>0?`<div class="title-essence-whisper" aria-label="Essence Balance">${st}<span class="tabular-num">${t.essences.toLocaleString()}</span></div>`:'<div class="title-essence-spacer" aria-hidden="true"></div>';this.screenContainer.innerHTML=`
      <div class="title-stage">
        <div class="title-top-scrim" aria-hidden="true"></div>
        <div class="title-bottom-scrim" aria-hidden="true"></div>
        <div class="title-top-utilities">
          ${r}
          <div class="utility-row">
            <button class="glyph-btn" data-action="codex" title="Field Guide" aria-label="Field Guide">${Xn}</button>
            <button class="glyph-btn" data-action="check-updates" title="Check for Updates" aria-label="Check for Updates">${Qn}</button>
            <button class="glyph-btn" data-action="toggle-mute" title="${e.soundMuted?"Unmute Audio":"Mute Audio"}" aria-label="Toggle Sound">
              ${e.soundMuted?at:it}
            </button>
            <button class="glyph-btn" data-action="settings" title="Settings" aria-label="Settings">${Yn}</button>
          </div>
        </div>

        <div class="title-emblem-block">
          <h1 class="hero-wordmark">
            <span class="wordmark-light">NEWTON</span>
            <span class="wordmark-bold">BLACK</span>
          </h1>
          <div class="title-reticle">${Fn}</div>
          <div class="title-verb-micro-row" aria-label="Controls: Drag to trap, Slash to seal, Tap to heal">
            <span class="verb-micro-item">${Jt}<span>DRAG</span></span>
            <span class="verb-sep" aria-hidden="true">·</span>
            <span class="verb-micro-item">${es}<span>SLASH</span></span>
            <span class="verb-sep" aria-hidden="true">·</span>
            <span class="verb-micro-item">${ts}<span>TAP</span></span>
          </div>
        </div>

        <div class="title-command-dock">
          <div class="title-touch-whisper ${!s&&this.titleTouched?"touched":""}" data-role="touch-whisper">
            ${W(n)}
          </div>

          <button class="aperture-seal-btn" data-action="continue" aria-label="${W(o)}">
            ${Gn}
            <span class="aperture-seal-core">
              ${Hn}
              <span class="aperture-seal-label">${W(o)}</span>
            </span>
          </button>

          <nav class="title-editorial-nav" aria-label="Game Modes">
            <button class="editorial-nav-link" data-action="atlas">CHAMBERS</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="endless">ENDLESS</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="daily">DAILY</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="zen">ZEN</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="atelier">ATELIER</button>
          </nav>

          <div class="update-whisper" data-role="update-whisper">${W(this.updateStatusText)}</div>
        </div>
      </div>
    `;const l=document.getElementById("webgl-mount");if(l){const c=()=>{this.titleTouched=!0;const h=this.screenContainer.querySelector('[data-role="touch-whisper"]');h&&h.classList.add("touched")};l.addEventListener("pointerdown",c,{passive:!0}),this.titleTouchCleanup=()=>l.removeEventListener("pointerdown",c)}this.bindAction("continue",()=>this.controller.continueCampaign()),this.bindAction("atlas",()=>this.controller.openAtlas()),this.bindAction("endless",()=>this.controller.startEndless()),this.bindAction("daily",()=>this.controller.startDaily()),this.bindAction("zen",()=>{const c=this.controller;c.startZen?c.startZen(1):this.controller.continueCampaign()}),this.bindAction("atelier",()=>{this.atelierTab="themes",this.controller.openAtelier()}),this.bindAction("codex",()=>this.controller.openCodex()),this.bindAction("settings",()=>this.controller.openSettings()),this.bindAction("toggle-mute",()=>{const c=!this.controller.getSave().audio.muted;this.controller.updateAudioSettings({muted:c}),this.renderTitleScreen(this.controller.getHud())}),this.bindAction("check-updates",()=>{this.runUpdateCheck()})}async runUpdateCheck(){if(this.checkingUpdates)return;this.checkingUpdates=!0,this.updateStatusText="Checking build manifest…";const e=this.screenContainer.querySelector('[data-role="update-whisper"]');e&&(e.textContent=this.updateStatusText);const t=await this.controller.checkForUpdates();this.updateStatusText=t.message,this.checkingUpdates=!1;const s=this.screenContainer.querySelector('[data-role="update-whisper"]');s&&(s.textContent=this.updateStatusText)}buildEntryVeilMarkup(e){const t=e.actIndex??e.act.number,s=ot(e),i=e.dailyTwistLabel??Vt[t]??s.mechanicBadge,a=e.mode==="endless"?`WAVE ${e.endlessWave} · ACT ${s.roman}`:e.mode==="daily"?`DAILY · ${i.toUpperCase()}`:`ACT ${s.roman} · ${e.chamber.name.toUpperCase()}`,o=e.mode==="daily"?`${s.mechanicBadge} · ${i.toUpperCase()}`:s.mechanicBadge;return`
      <div class="world-entry-veil" style="--world-grad:${s.swatchGradient};--world-accent:${s.accent}" aria-hidden="true">
        <div class="veil-kicker">${W(a)}</div>
        <div class="veil-title">${W(s.worldName.toUpperCase())}</div>
        <div class="veil-rule"></div>
        <div class="veil-mechanic">${W(o)}</div>
      </div>
    `}renderPlayingHud(e){const t=e.actIndex??e.act.number,s=`${e.mode}|${t}|${e.chamber.id}|${e.endlessWave}`,i=s!==this.lastEntryVeilKey;i&&(this.lastEntryVeilKey=s),this.screenContainer.innerHTML=`
      <div class="rim-danger-vignette" data-ref="vignette"></div>
      <div class="prism-bloom-vignette" data-ref="prismBloom"></div>
      <div class="veil-slot" data-ref="veilSlot">${i?this.buildEntryVeilMarkup(e):""}</div>
      <div class="boss-phase-slot" data-ref="bossPhaseSlot"></div>
      <div class="hud-shell" data-ref="shell" data-act="${t}">
        <div class="hud-top-scrim" aria-hidden="true"></div>

        <div class="hud-top-zone">
          <div class="hud-top">
            <div class="hud-score-cluster">
              <div class="hud-chamber-label" data-ref="chamberLabel"></div>
              <div class="hud-score-row">
                <div class="hud-score-value tabular-num" data-ref="scoreValue">0</div>
                <div class="hud-chain-badge tabular-num" data-ref="chainBadge" style="display:none"></div>
              </div>
              <div class="hud-live-stars" data-ref="liveStars" style="display:none" aria-label="Live Chamber Mastery Stars"></div>
            </div>

            <div class="hud-center-cluster">
              <div class="hud-timer-readout tabular-num" data-ref="timerReadout">
                <span data-role="timerText">1:05</span>
                <span class="hud-resonance-track" aria-hidden="true">
                  <span class="hud-resonance-fill" data-ref="resonanceFill" style="width:0%"></span>
                </span>
              </div>
              <div class="hud-zone-badge" data-ref="zoneBadge" style="display:none">PRISM ZONE</div>
              <div class="hud-rim-pips" data-ref="rimPips" aria-label="Meniscus Integrity Shields">
                <span class="rim-pip lit"></span>
                <span class="rim-pip lit"></span>
                <span class="rim-pip lit"></span>
              </div>
            </div>

            <div class="hud-right-utilities">
              <button class="glyph-btn hud-util-btn" data-action="hud-mute" data-ref="muteBtn" aria-label="Toggle Mute">
                ${e.soundMuted?at:it}
              </button>
              <button class="glyph-btn hud-util-btn" data-action="hud-pause" aria-label="Pause">${Jn}</button>
            </div>
          </div>

          <div class="onboarding-header" data-ref="onboardingBanner" style="display:none">
            <div class="onboarding-icon-well" data-ref="onboardingIcon"></div>
            <div class="onboarding-copy">
              <div class="onboarding-headline-row">
                <span class="onboarding-step-pill tabular-num" data-ref="onboardingStep">1/4</span>
                <span class="onboarding-title" data-ref="onboardingTitle"></span>
              </div>
              <p class="onboarding-hint" data-ref="onboardingHint"></p>
            </div>
            <button class="onboarding-skip" data-action="skip-onboarding" aria-label="Skip Tutorial">SKIP</button>
            <div class="onboarding-progress-track" aria-hidden="true">
              <div class="onboarding-progress-fill" data-ref="onboardingProgress" style="width:0%"></div>
            </div>
          </div>

          <div class="hud-boss-bar-wrap" data-ref="bossWrap" style="display:none">
            <div class="hud-boss-head">
              <div class="hud-boss-name" data-ref="bossName"></div>
              <div class="hud-boss-hp tabular-num" data-ref="bossHpText"></div>
            </div>
            <div class="hud-boss-track">
              <div class="hud-boss-fill" data-ref="bossFill" style="width:100%"></div>
              <span class="hud-boss-tick" style="left:33.3%"></span>
              <span class="hud-boss-tick" style="left:66.6%"></span>
            </div>
            <div class="hud-boss-phase" data-ref="bossPhase"></div>
          </div>

          <div class="hud-reagent-strip" data-ref="reagentStrip"></div>
        </div>

        <div class="hud-bottom">
          <div class="hud-lasso-whisper" data-ref="lassoWhisper" style="display:none" aria-hidden="true">
            <span class="hud-lasso-icon">${qs}</span>
            <span class="hud-lasso-text">DRAW A LOOP TO CAGE IN A 3D BUBBLE</span>
          </div>
          <div class="hud-pearl-dock">
            <div class="pearl-tray">
              <div class="pearl-orbs-row" data-ref="pearlRow"></div>
              <span class="hud-pearl-cue" data-ref="pearlCue">TAP · PEARL</span>
            </div>
          </div>
        </div>
      </div>
    `;const a=o=>this.screenContainer.querySelector(`[data-ref="${o}"]`);this.hudRefs={shell:a("shell"),vignette:a("vignette"),prismBloom:a("prismBloom"),veilSlot:a("veilSlot"),bossPhaseSlot:a("bossPhaseSlot"),chamberLabel:a("chamberLabel"),scoreValue:a("scoreValue"),chainBadge:a("chainBadge"),liveStars:a("liveStars"),reagentStrip:a("reagentStrip"),timerReadout:this.screenContainer.querySelector('[data-role="timerText"]'),resonanceFill:a("resonanceFill"),zoneBadge:a("zoneBadge"),rimPips:a("rimPips"),bossWrap:a("bossWrap"),bossName:a("bossName"),bossHpText:a("bossHpText"),bossFill:a("bossFill"),bossPhase:a("bossPhase"),onboardingBanner:a("onboardingBanner"),onboardingIcon:a("onboardingIcon"),onboardingStep:a("onboardingStep"),onboardingTitle:a("onboardingTitle"),onboardingHint:a("onboardingHint"),onboardingProgress:a("onboardingProgress"),lassoWhisper:a("lassoWhisper"),pearlRow:a("pearlRow"),pearlCue:a("pearlCue"),muteBtn:a("muteBtn")},this.bindAction("hud-pause",()=>this.controller.pause()),this.bindAction("skip-onboarding",()=>this.controller.skipOnboarding()),this.bindAction("hud-mute",()=>{const o=!this.controller.getSave().audio.muted;this.controller.updateAudioSettings({muted:o}),this.hudRefs.muteBtn&&(this.hudRefs.muteBtn.innerHTML=o?at:it)})}renderZenHud(e){const t=e.actIndex??e.act.number,s=ot(e),i=this.controller,a=e.zenAmbient??i.isZenAmbient?.();typeof a=="boolean"&&(this.zenAmbient=a);const o=ie.map(r=>{const l=qe[r.id];return`
        <button
          class="zen-world-btn ${r.number===t?"active":""}"
          style="--act-accent:${l.accent};--world-grad:${l.swatchGradient}"
          data-zen-act="${r.number}"
          aria-label="World ${l.roman}: ${l.worldName}"
        >
          <span class="zen-world-swatch" aria-hidden="true"></span>
          <span>${l.roman}</span>
        </button>
      `}).join("");this.screenContainer.innerHTML=`
      <div class="zen-stage" data-act="${t}">
        <div class="zen-topbar">
          <div class="zen-title-cluster">
            <span class="zen-kicker">ZEN SANDBOX</span>
            <span class="zen-world-name">${W(s.worldName)}</span>
          </div>
          <div class="utility-row">
            <button class="glyph-btn" data-action="zen-snap" title="Save 3D Postcard" aria-label="Save 3D Postcard">${js}</button>
            <button class="glyph-btn" data-action="zen-mute" data-ref="muteBtn" aria-label="Toggle Mute">
              ${e.soundMuted?at:it}
            </button>
            <button class="pill-btn pill-secondary pill-compact" data-action="zen-exit">EXIT</button>
          </div>
        </div>

        <div class="zen-bottom-dock">
          <div class="zen-whisper ${this.zenTouched?"touched":""}" data-role="zen-whisper">
            LOOP TO BLOW · TAP TO POP · SWIRL FOR HARP
          </div>
          <div class="zen-control-bar">
            <div class="zen-world-strip" role="tablist" aria-label="Zen Worlds">${o}</div>
            <div class="zen-control-actions">
              <button
                class="pill-btn pill-secondary zen-chimes-btn ${this.zenAmbient?"active":""}"
                data-action="zen-ambient"
                data-role="zen-ambient"
                aria-pressed="${this.zenAmbient?"true":"false"}"
                aria-label="Toggle Ambient Glass Harp Chimes"
              >
                <span class="zen-chimes-dot" aria-hidden="true"></span>
                <span>CHIMES</span>
              </button>
              <button class="pill-btn pill-secondary zen-clear-btn" data-action="zen-clear">CLEAR</button>
            </div>
          </div>
        </div>
      </div>
    `,this.hudRefs.muteBtn=this.screenContainer.querySelector('[data-ref="muteBtn"]');const n=document.getElementById("webgl-mount");if(n){const r=()=>{this.zenTouched=!0;const l=this.screenContainer.querySelector('[data-role="zen-whisper"]');l&&l.classList.add("touched")};n.addEventListener("pointerdown",r,{passive:!0}),this.titleTouchCleanup=()=>n.removeEventListener("pointerdown",r)}this.screenContainer.querySelectorAll("[data-zen-act]").forEach(r=>{r.addEventListener("click",()=>{const l=Number(r.dataset.zenAct);l>=1&&l<=5&&(i.setZenAct?.(l),this.renderZenHud(this.controller.getHud()))})}),this.bindAction("zen-ambient",()=>{this.zenAmbient=!this.zenAmbient,i.setZenAmbient?.(this.zenAmbient);const r=this.screenContainer.querySelector('[data-role="zen-ambient"]');r&&(r.classList.toggle("active",this.zenAmbient),r.setAttribute("aria-pressed",this.zenAmbient?"true":"false"))}),this.bindAction("zen-snap",()=>this.triggerSnapPostcard()),this.bindAction("zen-clear",()=>i.clearZen?.()),this.bindAction("zen-exit",()=>this.controller.returnToTitle()),this.bindAction("zen-mute",()=>{const r=!this.controller.getSave().audio.muted;this.controller.updateAudioSettings({muted:r}),this.hudRefs.muteBtn&&(this.hudRefs.muteBtn.innerHTML=r?at:it)})}updateLiveHud(e){if(e.isZenMode){const o=e.actIndex??e.act.number,n=this.screenContainer.querySelector(".zen-stage");n&&n.dataset.act!==String(o)&&this.renderZenHud(e);return}const t=this.hudRefs,s=!!(e.zoneActive??e.overdriveActive),i=typeof e.feverProgress=="number"?e.feverProgress:typeof e.resonance=="number"?e.resonance:0;if(t.shell&&(t.shell.dataset.act=String(e.actIndex??e.act.number),t.shell.classList.toggle("overdrive-active",s)),t.vignette&&(t.vignette.style.opacity=e.rimDanger>.25?((e.rimDanger-.25)/.75).toFixed(2):"0"),t.prismBloom){const o=typeof e.chainBloom=="number"?Math.max(0,Math.min(1,e.chainBloom)):0,n=s?.38:0;t.prismBloom.style.opacity=Math.max(o,n).toFixed(2)}const a=e.actIndex??e.act.number;if(t.veilSlot){const o=`${e.mode}|${a}|${e.chamber.id}|${e.endlessWave}`;o!==this.lastEntryVeilKey&&(this.lastEntryVeilKey=o,t.veilSlot.innerHTML=this.buildEntryVeilMarkup(e))}if(t.chamberLabel){const o=ot(e),n=e.dailyTwistLabel??Vt[a]??o.shortName,r=`${e.mode}|${a}|${e.chamber.chamberInAct}|${e.chamber.name}|${e.endlessWave}|${n}`;t.chamberLabel.dataset.key!==r&&(t.chamberLabel.dataset.key=r,e.mode==="endless"?t.chamberLabel.innerHTML=`WAVE ${e.endlessWave}<span class="hud-chamber-sub"> · ${W(o.worldName)}</span>`:e.mode==="daily"?t.chamberLabel.innerHTML=`DAILY<span class="hud-chamber-sub"> · ${W(n)}</span>`:t.chamberLabel.innerHTML=`ACT ${a}-${e.chamber.chamberInAct}<span class="hud-chamber-sub"> · ${W(e.chamber.name)}</span>`)}if(t.scoreValue&&(t.scoreValue.textContent=e.score.toLocaleString()),t.chainBadge){const o=e.cascadeMultiplier??e.multiplier,n=typeof o=="number"&&o>=2?Math.min(32,Math.round(o)):e.chain>=2?Math.pow(2,Math.min(5,e.chain-1)):1;if(n>=2){const r=String(n);t.chainBadge.style.display="inline-flex",t.chainBadge.dataset.mult!==r&&(t.chainBadge.dataset.mult=r,t.chainBadge.textContent=`×${n}`,t.chainBadge.classList.toggle("transcend",n>=8),t.chainBadge.classList.toggle("mythic",n>=16),t.chainBadge.classList.remove("pop"),t.chainBadge.offsetWidth,t.chainBadge.classList.add("pop"))}else t.chainBadge.dataset.mult="1",t.chainBadge.style.display="none"}if(t.liveStars)if(e.mode==="campaign"){const o=Math.max(1,e.chamber.parScore),n=e.score>=o*1.55?3:e.score>=o?2:e.score>=o*.55?1:0,r=Math.max(0,Math.min(3,e.liveStars??n)),l=Number(t.liveStars.dataset.stars??"-1");if(t.liveStars.style.display="inline-flex",l!==r){t.liveStars.dataset.stars=String(r);let c="";for(let h=1;h<=3;h++){const u=r>=h,d=l>=0&&h>l&&u;c+=`<span class="hud-live-star ${u?"earned":""} ${d?"ignite":""}">${er}</span>`}t.liveStars.innerHTML=c}}else t.liveStars.style.display="none",t.liveStars.dataset.stars="-1";if(t.reagentStrip){const o=e.activeSynergies&&e.activeSynergies.length>0?e.activeSynergies:ve(e.activeReagents).map(r=>r.name),n=`${e.activeReagents.join(",")}|${o.join(",")}`;if(t.reagentStrip.dataset.key!==n){t.reagentStrip.dataset.key=n;const r=o.map(c=>`<span class="hud-synergy-pip" title="Active Synergy">${st}<span>${W(c)}</span></span>`).join(""),l=e.activeReagents.map(c=>{const h=Kt(c);return`<span class="hud-reagent-chip" style="--chip-accent:${h.accentHex}">${Ft(h.id,14,"hud-reagent-svg")}<span class="hud-reagent-chip-name">${W(h.name)}</span></span>`}).join("");t.reagentStrip.innerHTML=`${r}${l}`}}if(t.timerReadout&&(t.timerReadout.textContent=lr(e.timeRemaining)),t.resonanceFill){const o=Math.max(0,Math.min(1,i));t.resonanceFill.style.width=`${Math.round((s?1:o)*100)}%`}if(t.zoneBadge&&(t.zoneBadge.style.display=s?"inline-flex":"none"),t.rimPips){const o=Math.max(1,e.maxRimShields??3),n=typeof e.rimShields=="number"?Math.max(0,Math.min(o,e.rimShields)):Math.max(0,Math.min(o,Math.round(e.rimIntegrity*o))),r=`${n}/${o}`;if(t.rimPips.dataset.key!==r){t.rimPips.dataset.key=r,t.rimPips.classList.toggle("critical",n<=1);let l="";for(let c=0;c<o;c++)l+=`<span class="rim-pip ${c<n?"lit":"spent"}"></span>`;t.rimPips.innerHTML=l}}if(t.bossWrap&&t.bossName&&t.bossHpText&&t.bossFill&&t.bossPhase)if(e.boss){t.bossWrap.style.display="flex",t.bossName.textContent=e.boss.name;const o=Math.max(0,Math.min(100,e.boss.hp/Math.max(1,e.boss.maxHp)*100));if(t.bossHpText.textContent=`${Math.ceil(o)}%`,t.bossFill.style.width=`${o.toFixed(1)}%`,t.bossPhase.textContent=`PHASE ${e.boss.phase}/3 · ${e.boss.phaseLabel}`,t.bossPhaseSlot){const n=e.bossPhaseBanner?`banner|${e.bossPhaseBanner}`:e.boss.phase>=2?`phase|${e.boss.name}|${e.boss.phase}`:"";if(n&&n!==this.lastBossPhaseKey){this.lastBossPhaseKey=n,this.bossPhaseBannerUntil=performance.now()+2600;const r=e.boss.phase===3?"III":"II",l=e.bossPhaseBanner??`PHASE ${r} · ${e.boss.phaseLabel.toUpperCase()}`;t.bossPhaseSlot.innerHTML=`
              <div class="boss-phase-cinema-banner" aria-hidden="true">
                <span class="boss-phase-kicker">${W(e.boss.name.toUpperCase())}</span>
                <span class="boss-phase-headline">${W(l)}</span>
              </div>
            `}}}else t.bossWrap.style.display="none",this.lastBossPhaseKey&&(this.lastBossPhaseKey="",this.bossPhaseBannerUntil=0,t.bossPhaseSlot&&(t.bossPhaseSlot.innerHTML=""));if(t.onboardingBanner&&t.onboardingIcon&&t.onboardingStep&&t.onboardingTitle&&t.onboardingHint)if(e.onboarding.active&&e.onboarding.step<4){t.onboardingBanner.style.display="grid";const o=String(e.onboarding.step);if(t.onboardingBanner.dataset.step!==o){t.onboardingBanner.dataset.step=o;const n=tr[e.onboarding.step];t.onboardingIcon.innerHTML=n.icon,t.onboardingStep.textContent=n.badge,t.onboardingTitle.textContent=n.headline,t.onboardingHint.textContent=n.hint}if(t.onboardingProgress){const n=Math.max(0,Math.min(100,Math.round(e.onboarding.stepProgress*100)));t.onboardingProgress.style.width=`${n}%`}}else t.onboardingBanner.style.display="none";if(t.lassoWhisper)if(e.bubbles&&e.bubbles.length>0&&!this.lassoHintDismissed)this.markLassoHintSeen();else if(!this.lassoHintDismissed&&!e.onboarding.active&&!e.isZenMode){const o=Math.max(0,e.chamber.durationSec-e.timeRemaining),n=(e.enemiesAlive??0)>=3,r=e.mode!=="campaign"||e.chamber.index>=2;if(this.lassoHintStartedAt===0&&o>=3.2&&(r||n))this.lassoHintStartedAt=performance.now(),t.lassoWhisper.classList.remove("fading"),t.lassoWhisper.style.display="inline-flex";else if(this.lassoHintStartedAt>0){const l=performance.now()-this.lassoHintStartedAt;l>=6800?this.markLassoHintSeen():l>=6e3&&t.lassoWhisper.classList.add("fading")}}else t.lassoWhisper.style.display!=="none"&&(t.lassoWhisper.style.display="none");if(t.pearlRow){const o=`${e.pearls}/${e.maxPearls}/${Math.round(e.pearlCharge*20)}`;if(t.pearlRow.dataset.key!==o){t.pearlRow.dataset.key=o;let n="";for(let r=0;r<e.maxPearls;r++)if(r<e.pearls)n+='<div class="pearl-socket ready"><div class="pearl-orb ready"></div></div>';else if(r===e.pearls){const l=Math.round(e.pearlCharge*100);n+=`<div class="pearl-socket charging"><div class="pearl-orb"><div class="pearl-orb-charge" style="height:${l}%"></div></div></div>`}else n+='<div class="pearl-socket"><div class="pearl-orb empty"></div></div>';t.pearlRow.innerHTML=n,t.pearlCue&&(t.pearlCue.textContent=e.pearls>0?"TAP · PEARL":"CHARGING",t.pearlCue.classList.toggle("ready",e.pearls>0))}}}renderAtlas(e){const t=this.controller.getSave(),s=Object.values(t.chambers).reduce((h,u)=>h+(u?.stars??0),0),i=ie.find(h=>h.id===this.selectedAtlasAct)??ie[0],a=re.filter(h=>h.actId===i.id),o=this.controller.getDailyDateKey(),n=t.dailyRecords[o]??0,r=qe[i.id];this.controller.previewAct(i.number);const l=ie.map(h=>{const u=h.id===i.id,d=qe[h.id],f=re.filter(m=>m.actId===h.id).reduce((m,p)=>m+(t.chambers[p.id]?.stars??0),0),v=f>=15?"complete":f>0?"has-stars":"";return`
        <button class="act-tab ${u?"active":""}" style="--act-accent:${d.accent};--world-grad:${d.swatchGradient}" data-act="${h.id}" aria-label="Act ${h.number}: ${d.worldName}, ${f} of 15 stars">
          <span class="act-tab-swatch" aria-hidden="true"></span>
          <span class="act-tab-label"><span class="act-tab-roman">${d.roman}</span><span class="act-tab-world"> · ${d.shortName}</span></span>
          <span class="act-tab-stars tabular-num ${v}" aria-hidden="true">★ ${f}/15</span>
        </button>
      `}).join(""),c=a.map(h=>{const u=t.chambers[h.id],d=this.controller.isChamberUnlocked(h),f=u?.stars??0,v=[1,2,3].map(p=>`<span class="${f>=p?"lit":""}">★</span>`).join(""),m=h.bossId?De[h.bossId]:null;return`
          <button
            class="chamber-plate ${m?"boss-plate":""} ${d?"":"locked"}"
            style="--act-accent:${m?"#ff6f94":i.accentHex}"
            data-chamber="${h.id}"
            ${d?"":"disabled"}
          >
            <div class="chamber-sigil-well ${m?"boss":""}">
              ${Wn(h.frameShape,!!m)}
            </div>
            <div class="chamber-plate-body">
              <div class="chamber-plate-top">
                <span class="chamber-index">${m?`BOSS · ${h.index}`:`CH ${h.index} · ${h.frameShape.toUpperCase()}`}</span>
                <span class="star-row">${v}</span>
              </div>
              <div class="chamber-name">${W(h.name)}</div>
              <div class="chamber-desc">${W(h.subtitle.replace(/\s*—\s*([a-z])?/g,(p,y)=>y?`. ${y.toUpperCase()}`:". "))}</div>
              <div class="chamber-meta">
                <span class="tabular-num">${u?.bestScore?`BEST ${u.bestScore.toLocaleString()}`:`PAR ${h.parScore.toLocaleString()}`}</span>
                <span class="chamber-essence tabular-num">${d?`+${h.essenceReward} ESSENCE`:"LOCKED"}</span>
              </div>
            </div>
          </button>
        `}).join("");this.screenContainer.innerHTML=`
      <div class="overlay-backdrop atlas-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker tabular-num">FIVE WORLDS · ★ ${s} / 75</span>
              <h2 class="overlay-title">ACT ${r.roman} · ${W(r.worldName)}</h2>
            </div>
            <button class="pill-btn pill-secondary pill-compact" data-action="close">BACK</button>
          </div>

          <div class="act-tab-row" role="tablist" aria-label="Campaign Worlds">${l}</div>

          <div class="act-banner" style="--act-accent:${r.accent};--world-grad:${r.swatchGradient}">
            <span class="act-banner-sub">${W(r.subtitle)}</span>
            <div class="act-banner-meta">
              <span class="act-banner-twist">${W(r.mechanicBadge)}</span>
              <button class="act-zen-pill" data-action="atlas-zen" aria-label="Explore ${W(r.worldName)} in Zen Sandbox">ZEN</button>
            </div>
          </div>

          <div class="overlay-scroll">
            <div class="chamber-grid">${c}</div>

            <div class="atlas-mode-row">
              <button class="aperture-play-btn aperture-compact" data-action="atlas-endless">
                <span class="aperture-play-sheen" aria-hidden="true"></span>
                <span class="aperture-play-label">ENDLESS ${t.endlessBestWave>0?`· WAVE ${t.endlessBestWave}`:""}</span>
              </button>
              <button class="pill-btn pill-secondary pill-compact" data-action="atlas-daily">
                DAILY · ${o} ${n>0?`(BEST ${n.toLocaleString()})`:""}
              </button>
            </div>
          </div>
        </div>
      </div>
    `,this.bindAction("close",()=>this.controller.closeOverlay()),this.bindAction("atlas-endless",()=>this.controller.startEndless()),this.bindAction("atlas-daily",()=>this.controller.startDaily()),this.bindAction("atlas-zen",()=>{const h=this.controller;h.startZen&&h.startZen(i.number)}),this.screenContainer.querySelectorAll("[data-act]").forEach(h=>{h.addEventListener("click",()=>{const u=h.dataset.act;u&&(this.selectedAtlasAct=u,this.renderAtlas(e))})}),this.screenContainer.querySelectorAll("[data-chamber]").forEach(h=>{h.addEventListener("click",()=>{const u=h.dataset.chamber;u&&this.controller.startCampaignChamber(u)})})}renderReagentDraft(e){const t=e.draftChoices.map(i=>{const a=Kt(i),o=Zs[a.id],n=a.rarity.toUpperCase(),r=o?.badge??a.tag.toUpperCase(),l=o?.copy??a.summary,c=ir(a.id,e.activeReagents),h=!c&&r.toUpperCase()!==n;return`
          <button class="specimen-plate rarity-${a.rarity} ${c?"has-synergy":""}" style="--accent:${a.accentHex}" data-reagent="${a.id}">
            ${c?'<span class="specimen-synergy-sheen" aria-hidden="true"></span>':""}
            <span class="specimen-corner tl" aria-hidden="true"></span>
            <span class="specimen-corner br" aria-hidden="true"></span>
            <div class="specimen-lens">
              ${Ft(a.id,30)}
            </div>
            <div class="specimen-body">
              <div class="specimen-badge-row">
                <span class="specimen-hero-badge"><span class="specimen-dot" aria-hidden="true"></span>${W(r)}</span>
                ${c?`<span class="specimen-synergy-tag">SYNERGY · ${c}</span>`:""}
                ${h?`<span class="specimen-rarity">${n}</span>`:""}
              </div>
              <div class="specimen-name">${W(a.name)}</div>
              <div class="specimen-copy">${W(l)}</div>
            </div>
          </button>
        `}).join(""),s=e.mode==="endless"?`WAVE ${e.endlessWave} CLEARED · PICK ONE`:"OPTICAL SPECIMENS · PICK ONE";this.screenContainer.innerHTML=`
      <div class="overlay-backdrop draft-backdrop">
        <div class="overlay-sheet draft-sheet">
          <div class="draft-header">
            <span class="overlay-kicker">${s}</span>
            <h2 class="draft-title">CHOOSE A REAGENT</h2>
          </div>
          <div class="overlay-scroll">
            <div class="specimen-stack">${t}</div>
          </div>
        </div>
      </div>
    `,this.screenContainer.querySelectorAll("[data-reagent]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.reagent;a&&this.controller.pickReagent(a)})})}renderCodex(){const e=Object.values(De).map(i=>`
          <div class="codex-entry codex-boss-entry" style="--accent:#ff6f94">
            <div class="codex-sigil-badge boss">${zt(i.id,24)}</div>
            <div class="codex-entry-body">
              <div class="codex-entry-head">
                <span>${W(i.name)}</span>
                <span class="codex-entry-tag tabular-num">${i.maxHp} HP</span>
              </div>
              <div class="codex-entry-desc">${i.phases.map(a=>a.label).join(" → ")}</div>
            </div>
          </div>
        `).join(""),t=Ge.map(i=>{const a=Zs[i.id];return`
        <div class="codex-entry" style="--accent:${i.accentHex}">
          <div class="codex-sigil-badge">${Ft(i.id,22)}</div>
          <div class="codex-entry-body">
            <div class="codex-entry-head">
              <span>${W(i.name)}</span>
              <span class="codex-entry-tag" style="color:${i.accentHex}">${W(a?.badge??i.tag)}</span>
            </div>
            <div class="codex-entry-desc">${W(a?.copy??i.summary)}</div>
          </div>
        </div>
      `}).join(""),s=ie.map(i=>{const a=qe[i.id];return`
        <div class="codex-world-card" style="--act-accent:${a.accent};--world-grad:${a.swatchGradient}">
          <span class="codex-world-swatch" aria-hidden="true"></span>
          <div class="codex-world-body">
            <div class="codex-world-head">
              <span class="codex-world-name">ACT ${a.roman} · ${W(a.worldName)}</span>
              <span class="codex-world-badge">${W(a.mechanicBadge)}</span>
            </div>
            <div class="codex-world-desc">${W(a.shortMechanic)}</div>
          </div>
        </div>
      `}).join("");this.screenContainer.innerHTML=`
      <div class="overlay-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker">FIELD GUIDE</span>
              <h2 class="overlay-title">OPTICAL PHYSICS</h2>
            </div>
            <button class="pill-btn pill-secondary pill-compact" data-action="close">CLOSE</button>
          </div>

          <div class="overlay-scroll">
            <div class="gesture-grid">
              <div class="gesture-panel">
                <div class="gesture-diagram-open">${qn}</div>
                <div class="gesture-head-row">${Jt}<h3>01 · DRAG TO TRAP</h3></div>
                <p>Plow a Gold wave ahead while draining a dark trap behind.</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-open">${jn}</div>
                <div class="gesture-head-row">${es}<h3>02 · SLASH TO SEAL</h3></div>
                <p>Swipe across any open hole. Late seals trigger Clutch Waves.</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-open">${Zn}</div>
                <div class="gesture-head-row">${ts}<h3>03 · TAP TO HEAL</h3></div>
                <p>Tap anywhere to fire a Pearl wave and heal thin film.</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-open">${Kn}</div>
                <div class="gesture-head-row">${qs}<h3>04 · LOOP TO CAGE</h3></div>
                <p>Draw a closed loop around foes to lift a 3D bubble. Tap to implode or slash mid-air.</p>
              </div>
            </div>

            <h3 class="codex-section-heading">FIVE ARCHITECTURAL WORLDS</h3>
            <div class="codex-world-grid">${s}</div>

            <div class="spectrum-bar-wrap">
              <div class="spectrum-bar" aria-label="Optical Film Thickness Spectrum"></div>
              <div class="spectrum-legend">
                <div class="spectrum-item" style="--swatch:#7d68b8">
                  <strong>&lt; 20nm · NEWTON BLACK</strong>
                  Expanding rim shreds foes. Seal before it hits the ring.
                </div>
                <div class="spectrum-item" style="--swatch:#b59dff">
                  <strong>1.8s · VIOLET FLASH</strong>
                  Pre-pop warning. Lure enemies in or slash shut early.
                </div>
                <div class="spectrum-item" style="--swatch:#e2ecff">
                  <strong>20–180nm · SILVER</strong>
                  Critical thin film. One more wake pass opens a dark trap.
                </div>
                <div class="spectrum-item" style="--swatch:#f5d07a">
                  <strong>180–340nm · GOLD</strong>
                  High-tension wave crest. Pushes enemies and sweeps Dew.
                </div>
                <div class="spectrum-item" style="--swatch:#ff7ce0">
                  <strong>340–460nm · MAGENTA</strong>
                  Focuses sunbeams and ricochets Prism Split shockwaves.
                </div>
                <div class="spectrum-item" style="--swatch:#3ee8b5">
                  <strong>460+ nm · EMERALD</strong>
                  Thick refuge film. Slows chasers and cushions the rim.
                </div>
              </div>
            </div>

            <h3 class="codex-section-heading">FIVE BOSS ENCOUNTERS</h3>
            <div class="codex-list-grid">${e}</div>

            <h3 class="codex-section-heading">24 REAGENT SPECIMENS</h3>
            <div class="codex-list-grid">${t}</div>
          </div>
        </div>
      </div>
    `,this.bindAction("close",()=>this.controller.closeOverlay())}renderAtelier(e){this.relicDragCleanup&&(this.relicDragCleanup(),this.relicDragCleanup=null);const t=e??this.controller.getHud(),s=this.controller.getSave(),i=this.controller;typeof t.relicPreviewBoss=="number"?(this.atelierTab="relics",this.selectedRelicIndex=Math.max(0,Math.min(_e.length-1,t.relicPreviewBoss))):t.relicPreviewBoss===null&&(this.atelierTab="themes");const a=this.atelierTab==="relics",o=this.controller.getActiveAtelierThemeId(),n=de[o],r=s.unlockedThemes.includes(n.id),l=s.activeTheme===n.id,c=s.essences>=n.unlockCost,h=l?"EQUIPPED":r?"EQUIP":c?`UNLOCK · ${n.unlockCost}`:`NEEDS ${n.unlockCost}`,u=Object.values(de).map(b=>{const x=b.id===n.id,S=s.activeTheme===b.id,M=s.unlockedThemes.includes(b.id),w=S?`<span class="swatch-badge equipped" aria-label="Equipped">${On}</span>`:M?"":'<span class="swatch-badge locked" aria-label="Locked"><svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.2"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';return`
          <button
            class="atelier-swatch-tab ${x?"selected":""} ${S?"equipped":""}"
            style="--swatch-color:${b.bezelColor};--swatch-glow:${b.rimLightColor}"
            data-theme-preview="${b.id}"
          >
            <span class="atelier-swatch-orb swatch-${b.id}">
              ${w}
            </span>
            <span class="atelier-swatch-label">${Dn[b.id]}</span>
          </button>
        `}).join(""),d=_e[Math.max(0,Math.min(_e.length-1,this.selectedRelicIndex))],f=De[d.bossId],v=!!s.chambers[d.chamberId]?.cleared,m=_e.filter(b=>!!s.chambers[b.chamberId]?.cleared).length,p=_e.map(b=>{const x=b.index===d.index,S=!!s.chambers[b.chamberId]?.cleared;return`
        <button
          class="atelier-swatch-tab relic-tab ${x?"selected":""} ${S?"equipped":""}"
          data-relic-index="${b.index}"
          aria-label="${W(De[b.bossId].name)}"
        >
          <span class="relic-tab-icon">${zt(b.bossId,22)}</span>
          <span class="atelier-swatch-label">${b.shortLabel}</span>
        </button>
      `}).join(""),y=a?`
        <div class="atelier-bottom-dock relic-dock">
          <div class="relic-swatch-strip" role="tablist" aria-label="Boss Relic Sculptures">
            ${p}
          </div>
          <div class="atelier-active-bar relic-lore-bar">
            <div class="atelier-active-info">
              <div class="relic-name-row">
                <span class="atelier-active-name">${W(f.name)}</span>
                <span class="relic-status-tag ${v?"cleared":""}">${v?"VANQUISHED":`ACT ${d.actRoman} BOSS`}</span>
              </div>
              <div class="atelier-active-tagline relic-lore-text">${W(d.lore)}</div>
            </div>
          </div>
        </div>
      `:`
        <div class="atelier-bottom-dock" style="--bezel:${n.bezelColor}">
          <div class="atelier-swatch-strip" role="tablist" aria-label="Optical Frame Themes">
            ${u}
          </div>
          <div class="atelier-active-bar">
            <div class="atelier-active-info">
              <div class="atelier-active-name">${W(n.name)}</div>
              <div class="atelier-active-tagline">${W(ar[n.id]??n.tagline)}</div>
            </div>
            <button
              class="${l||!r&&!c?"pill-btn pill-secondary atelier-cta-btn":"aperture-play-btn aperture-compact atelier-cta-btn"}"
              data-theme-select="${n.id}"
              ${l||!r&&!c?"disabled":""}
            >
              ${l||!r&&!c?h:`<span class="aperture-play-sheen" aria-hidden="true"></span><span class="aperture-play-label">${h}</span>`}
            </button>
          </div>
        </div>
      `;if(this.screenContainer.innerHTML=`
      <div class="atelier-stage">
        <div class="atelier-topbar">
          <div class="atelier-top-left">
            <div class="atelier-mode-switch" role="tablist" aria-label="Atelier Mode">
              <button class="atelier-mode-tab ${a?"":"active"}" data-atelier-tab="themes">THEMES</button>
              <button class="atelier-mode-tab ${a?"active":""}" data-atelier-tab="relics">RELICS</button>
            </div>
            ${a?"":`<span class="atelier-essence tabular-num">${st}${s.essences.toLocaleString()}</span>`}
          </div>
          <div class="utility-row">
            ${a?`<button class="glyph-btn" data-action="relic-snap" title="Save 3D Relic Postcard" aria-label="Save 3D Relic Postcard">${js}</button>`:""}
            ${!a&&window.NewtonAndroid?.openLiveWallpaperPicker?'<button class="pill-btn hero-primary pill-compact" data-action="android-wallpaper">WALLPAPER</button>':""}
            <button class="pill-btn pill-secondary pill-compact" data-action="close">DONE</button>
          </div>
        </div>

        <div class="atelier-showcase-window ${a?"relic-orbit-zone":""}" data-role="relic-orbit-zone" aria-label="${a?"Drag to rotate 3D Boss Relic":""}">
          ${a?`<span class="atelier-relic-counter tabular-num" aria-label="Boss Relics Collected">${m} / ${_e.length} RELICS</span>`:""}
          ${a?`<span class="relic-orbit-whisper ${this.relicSpun?"is-spun":""}" data-role="relic-orbit-whisper">DRAG TO ORBIT 3D RELIC</span>`:""}
        </div>

        ${y}
      </div>
    `,this.bindAction("relic-snap",()=>this.triggerSnapPostcard()),this.bindAction("close",()=>{this.atelierTab="themes",this.relicSpun=!1,this.controller.closeOverlay(),i.setRelicPreview?.(null)}),this.bindAction("android-wallpaper",()=>{const b=window.NewtonAndroid;b?.syncWallpaperTheme?.(n.id),b?.openLiveWallpaperPicker?.()}),this.screenContainer.querySelectorAll("[data-atelier-tab]").forEach(b=>{b.addEventListener("click",()=>{const x=b.dataset.atelierTab;x&&x!==this.atelierTab&&(this.atelierTab=x,x==="relics"?i.setRelicPreview?.(this.selectedRelicIndex):i.setRelicPreview?.(null),this.renderAtelier())})}),a){this.screenContainer.querySelectorAll("[data-relic-index]").forEach(x=>{x.addEventListener("click",()=>{const S=Number(x.dataset.relicIndex);Number.isNaN(S)||(this.selectedRelicIndex=S,i.setRelicPreview?.(S),this.renderAtelier())})});const b=this.screenContainer.querySelector('[data-role="relic-orbit-zone"]');if(b){let x=!1,S=0,M=0,w=0;const C=O=>{x=!0,S=O.clientX,M=O.clientY,b.setPointerCapture?.(O.pointerId)},P=O=>{if(!x)return;const D=O.clientX-S,R=O.clientY-M;if(S=O.clientX,M=O.clientY,w+=Math.hypot(D,R),!this.relicSpun&&w>12){this.relicSpun=!0;const k=this.screenContainer.querySelector('[data-role="relic-orbit-whisper"]');k&&k.classList.add("is-spun")}i.orbitRelic?.(D,R)},L=()=>{x=!1};b.addEventListener("pointerdown",C),window.addEventListener("pointermove",P),window.addEventListener("pointerup",L),window.addEventListener("pointercancel",L),this.relicDragCleanup=()=>{b.removeEventListener("pointerdown",C),window.removeEventListener("pointermove",P),window.removeEventListener("pointerup",L),window.removeEventListener("pointercancel",L)}}}else this.screenContainer.querySelectorAll("[data-theme-preview]").forEach(b=>{b.addEventListener("click",()=>{const x=b.dataset.themePreview;x&&this.controller.previewTheme(x)})}),this.screenContainer.querySelectorAll("[data-theme-select]").forEach(b=>{b.addEventListener("click",()=>{const x=b.dataset.themeSelect;x&&(this.controller.selectTheme(x),this.renderAtelier())})})}renderSettings(e){const t=this.controller.getSave(),s=this.controller,i=!!(e.gyroEnabled??s.isGyroEnabled?.()??t.gyroEnabled),o=["auto","ultra","high","medium","low"].map(r=>`<button class="tier-btn ${t.qualityPreference===r?"active":""}" data-tier="${r}">${or[r]}</button>`).join(""),n=t.qualityPreference==="auto"?`AUTO (${e.qualityTier.toUpperCase()})`:t.qualityPreference.toUpperCase();this.screenContainer.innerHTML=`
      <div class="overlay-backdrop settings-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker tabular-num">SYSTEM · ${e.fps} FPS · ${n}</span>
              <h2 class="overlay-title">SETTINGS</h2>
            </div>
            <button class="pill-btn pill-secondary pill-compact" data-action="close">CLOSE</button>
          </div>

          <div class="overlay-scroll">
            <div class="settings-grid">
              <div class="settings-section">
                <h3>AUDIO MIX</h3>
                ${this.renderSlider("masterVolume","Master Volume",t.audio.masterVolume)}
                ${this.renderSlider("musicVolume","Music",t.audio.musicVolume)}
                ${this.renderSlider("sfxVolume","Sound Effects",t.audio.sfxVolume)}
                ${this.renderSlider("voVolume","Voiceover",t.audio.voVolume)}
                <div class="settings-actions-row">
                  <button class="pill-btn pill-secondary pill-compact" data-action="settings-mute">
                    ${t.audio.muted?"UNMUTE AUDIO":"MUTE AUDIO"}
                  </button>
                </div>
              </div>

              <div class="settings-section">
                <h3>DISPLAY &amp; CONTROLS</h3>
                <p class="settings-note">
                  Auto targets 60 FPS and adapts dynamically across devices.
                </p>
                <div class="tier-segmented" role="radiogroup" aria-label="Graphics Quality">${o}</div>

                <div class="settings-actions-row">
                  <button class="pill-btn pill-secondary pill-compact" data-action="toggle-haptics">
                    HAPTICS · ${t.hapticsEnabled?"ON":"OFF"}
                  </button>
                  <button class="pill-btn pill-secondary pill-compact" data-action="toggle-gyro">
                    GYRO TILT · ${i?"ON":"OFF"}
                  </button>
                  <button class="pill-btn pill-secondary pill-compact" data-action="reset-tutorial">
                    ${t.onboardingCompleted?"REPLAY TUTORIAL":"TUTORIAL READY"}
                  </button>
                </div>

                <div class="settings-update-block">
                  <button class="pill-btn pill-secondary pill-compact" data-action="settings-updates">CHECK FOR UPDATES</button>
                  <div class="update-whisper settings-whisper" data-role="update-whisper">${W(this.updateStatusText)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.bindAction("close",()=>this.controller.closeOverlay()),this.bindAction("settings-mute",()=>{this.controller.updateAudioSettings({muted:!this.controller.getSave().audio.muted}),this.renderSettings(this.controller.getHud())}),this.bindAction("toggle-haptics",()=>{this.controller.setHapticsEnabled(!this.controller.getSave().hapticsEnabled),this.renderSettings(this.controller.getHud())}),this.bindAction("toggle-gyro",()=>{this.toggleGyroSetting(i)}),this.bindAction("reset-tutorial",()=>{this.controller.resetOnboarding(),this.renderSettings(this.controller.getHud())}),this.bindAction("settings-updates",()=>{this.runUpdateCheck()}),this.screenContainer.querySelectorAll("input[data-audio-key]").forEach(r=>{r.addEventListener("input",()=>{const l=r.dataset.audioKey,c=parseFloat(r.value),h=r.parentElement?.querySelector("[data-val]");h&&(h.textContent=`${Math.round(c*100)}%`),this.controller.updateAudioSettings({[l]:c})})}),this.screenContainer.querySelectorAll("[data-tier]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.tier;l&&(this.controller.setQualityPreference(l),this.renderSettings(this.controller.getHud()))})})}async toggleGyroSetting(e){const t=this.controller,s=!e;if(s)try{const i=window.DeviceOrientationEvent;if(i&&typeof i.requestPermission=="function"&&await i.requestPermission()!=="granted"){t.setGyroEnabled?.(!1),this.renderSettings(this.controller.getHud());return}}catch{}t.setGyroEnabled?.(s),this.renderSettings(this.controller.getHud())}renderSlider(e,t,s){return`
      <label class="slider-row">
        <span class="slider-row-head">
          <span>${t}</span>
          <span class="tabular-num" data-val>${Math.round(s*100)}%</span>
        </span>
        <input type="range" min="0" max="1" step="0.05" value="${s.toFixed(2)}" data-audio-key="${e}" />
      </label>
    `}renderPause(e){this.screenContainer.innerHTML=`
      <div class="overlay-backdrop ceremony-backdrop">
        <div class="ceremony-stage">
          <div class="ceremony-kicker">ACT ${e.act.number}-${e.chamber.chamberInAct} · ${W(e.chamber.name)}</div>
          <h2 class="ceremony-display-title">PAUSED</h2>
          <div class="ceremony-rule" aria-hidden="true"></div>
          <div class="ceremony-actions ceremony-stack">
            <button class="aperture-play-btn" data-action="resume">
              <span class="aperture-play-sheen" aria-hidden="true"></span>
              <span class="aperture-play-label">RESUME</span>
            </button>
            <nav class="title-editorial-nav pause-editorial-nav" aria-label="Pause Actions">
              <button class="editorial-nav-link" data-action="restart">RESTART</button>
              <span class="editorial-nav-dot" aria-hidden="true">·</span>
              <button class="editorial-nav-link" data-action="codex">GUIDE</button>
              <span class="editorial-nav-dot" aria-hidden="true">·</span>
              <button class="editorial-nav-link" data-action="settings">SETTINGS</button>
              <span class="editorial-nav-dot" aria-hidden="true">·</span>
              <button class="editorial-nav-link" data-action="title">TITLE</button>
            </nav>
          </div>
        </div>
      </div>
    `,this.bindAction("resume",()=>this.controller.resume()),this.bindAction("restart",()=>this.controller.restartChamber()),this.bindAction("codex",()=>this.controller.openCodex()),this.bindAction("settings",()=>this.controller.openSettings()),this.bindAction("title",()=>this.controller.returnToTitle())}renderVictory(e){const t=ot(e),s=e.actIndex??e.act.number,i=e.dailyTwistLabel??Vt[s]??t.shortName,a=[1,2,3].map(S=>`<span class="ceremony-star-slot ${e.earnedStars>=S?"earned":""}">${Nn}</span>`).join(""),o=e.mode==="campaign"&&e.chamber.index>=re.length,n=e.mode==="endless"?"NEXT WAVE":e.mode==="daily"?"DONE":o?"PLAY ENDLESS":e.chamber.chamberInAct<5?"DRAFT REAGENT":"NEXT WORLD",r=e.mode==="endless"?'<button class="pill-btn pill-secondary" data-action="title">TITLE</button>':'<button class="pill-btn pill-secondary" data-action="atlas">CHAMBERS</button>',l=e.bestChainInRun>0?`×${Math.pow(2,Math.min(5,e.bestChainInRun-1))}`:"×1",c=e.clutchWelds??e.clutchWeldsTotal,h=typeof c=="number",u=h?"CLUTCH":"SHREDS",d=h?`${c}`:`${e.shredsTotal}`,f=e.activeSynergies&&e.activeSynergies.length>0?e.activeSynergies:ve(e.activeReagents).map(S=>S.name),v=f.length>0?`<div class="ceremony-synergy-row">${f.map(S=>`<span class="hud-synergy-pip">${st}<span>${W(S)}</span></span>`).join("")}</div>`:"",m=e.mode==="daily"?e.dailyNewBest?`DAILY · ${i} · NEW BEST`:e.dailyBestScore?`DAILY · ${i} · BEST ${e.dailyBestScore.toLocaleString()}`:`DAILY · ${i} · ${t.worldName}`:`${t.worldName} · ${e.chamber.name}`,p=typeof e.newlyUnlockedRelicBoss=="number"&&e.newlyUnlockedRelicBoss>=0&&e.newlyUnlockedRelicBoss<_e.length?e.newlyUnlockedRelicBoss:null,y=p!==null?_e[p]:null,b=y?De[y.bossId]:null,x=y&&b?`
          <div class="victory-relic-banner">
            <span class="victory-relic-icon">${zt(y.bossId,24)}</span>
            <div class="victory-relic-copy">
              <span class="victory-relic-kicker">RELIC UNLOCKED</span>
              <span class="victory-relic-name">${W(b.name)}</span>
            </div>
            <button class="pill-btn pill-secondary pill-compact victory-relic-btn" data-action="inspect-relic">INSPECT IN 3D</button>
          </div>
        `:"";this.screenContainer.innerHTML=`
      <div class="overlay-backdrop victory-backdrop">
        <div class="ceremony-stage" style="--world-grad:${t.swatchGradient};--world-accent:${t.accent}">
          <div class="ceremony-kicker">${W(m)}</div>
          <h2 class="ceremony-display-title">${o?"CAMPAIGN COMPLETE":"CHAMBER CLEARED"}</h2>
          <div class="ceremony-world-rule" aria-hidden="true"></div>
          <div class="ceremony-stars" aria-label="${e.earnedStars} of 3 Mastery Stars">${a}</div>

          <div class="editorial-stat-ribbon" role="list" aria-label="Run Highlights">
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${e.score.toLocaleString()}</span>
              <span class="ribbon-stat-label">SCORE</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val ribbon-accent tabular-num">+${e.earnedEssences.toLocaleString()}</span>
              <span class="ribbon-stat-label">ESSENCE</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${l}</span>
              <span class="ribbon-stat-label">CHAIN</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${d}</span>
              <span class="ribbon-stat-label">${u}</span>
            </div>
          </div>

          ${x}
          ${v}

          <div class="ceremony-actions">
            <button class="aperture-play-btn" data-action="victory-next">
              <span class="aperture-play-sheen" aria-hidden="true"></span>
              <span class="aperture-play-label">${n}</span>
            </button>
            <div class="ceremony-sub-actions">
              <button class="pill-btn pill-secondary" data-action="restart">REPLAY</button>
              ${r}
            </div>
          </div>
        </div>
      </div>
    `,this.bindAction("victory-next",()=>{o?this.controller.startEndless():this.controller.advanceFromVictory()}),p!==null&&this.bindAction("inspect-relic",()=>{const S=this.controller;this.atelierTab="relics",this.selectedRelicIndex=p,S.openRelics?S.openRelics(p):(this.controller.openAtelier(),S.setRelicPreview?.(p))}),this.bindAction("restart",()=>this.controller.restartChamber()),this.bindAction("atlas",()=>this.controller.openAtlas()),this.bindAction("title",()=>this.controller.returnToTitle())}renderDefeat(e){const t=ot(e),s=e.bestChainInRun>0?`×${Math.pow(2,Math.min(5,e.bestChainInRun-1))}`:"×1",i=e.activeSynergies&&e.activeSynergies.length>0?e.activeSynergies:ve(e.activeReagents).map(o=>o.name),a=i.length>0?`<div class="ceremony-synergy-row">${i.map(o=>`<span class="hud-synergy-pip">${st}<span>${W(o)}</span></span>`).join("")}</div>`:"";this.screenContainer.innerHTML=`
      <div class="overlay-backdrop ceremony-backdrop defeat-backdrop">
        <div class="ceremony-stage ceremony-defeat" style="--world-grad:${t.swatchGradient}">
          <div class="ceremony-kicker defeat-kicker">${W(`${t.worldName} · ${e.chamber.name}`)}</div>
          <h2 class="ceremony-display-title defeat-title">FILM BROKEN</h2>

          <div class="editorial-stat-ribbon" role="list" aria-label="Run Highlights">
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${e.score.toLocaleString()}</span>
              <span class="ribbon-stat-label">SCORE</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${s}</span>
              <span class="ribbon-stat-label">CHAIN</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${e.shredsTotal}</span>
              <span class="ribbon-stat-label">SHREDS</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${e.stitchesTotal}</span>
              <span class="ribbon-stat-label">SEALS</span>
            </div>
          </div>

          ${a}

          <div class="ceremony-actions">
            <button class="aperture-play-btn" data-action="retry">
              <span class="aperture-play-sheen" aria-hidden="true"></span>
              <span class="aperture-play-label">RETRY</span>
            </button>
            <div class="ceremony-sub-actions">
              <button class="pill-btn pill-secondary" data-action="atlas">CHAMBERS</button>
              <button class="pill-btn pill-secondary" data-action="title">TITLE</button>
            </div>
          </div>
        </div>
      </div>
    `,this.bindAction("retry",()=>this.controller.restartChamber()),this.bindAction("atlas",()=>this.controller.openAtlas()),this.bindAction("title",()=>this.controller.returnToTitle())}triggerSnapPostcard(){this.controller.snapPostcard?.();const t=document.createElement("div");t.className="optical-shutter-flash",t.setAttribute("aria-hidden","true"),this.root.appendChild(t),window.setTimeout(()=>t.remove(),220),this.root.querySelectorAll(".postcard-toast").forEach(i=>i.remove());const s=document.createElement("div");s.className="postcard-toast",s.textContent="POSTCARD SAVED",this.root.appendChild(s),window.setTimeout(()=>s.remove(),1750)}bindAction(e,t){const s=this.screenContainer.querySelector(`[data-action="${e}"]`);s&&s.addEventListener("click",t)}dispose(){this.titleTouchCleanup&&(this.titleTouchCleanup(),this.titleTouchCleanup=null),this.relicDragCleanup&&(this.relicDragCleanup(),this.relicDragCleanup=null),this.unsubscribe&&(this.unsubscribe(),this.unsubscribe=null)}}async function hr(){const g=document.getElementById("webgl-mount"),e=document.getElementById("ui-layer");if(!g||!e)throw new Error("Missing #webgl-mount or #ui-layer container in index.html");const t=new Ln,s=new Q,i=new Ca(t,s,g);await i.start();const a=new cr(e,i),o=()=>{t.resize(window.innerWidth,window.innerHeight)};window.addEventListener("resize",o),o(),window.addEventListener("gesturestart",l=>{l.preventDefault()},{passive:!1}),"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});let n=performance.now();const r=l=>{const c=Math.min(.05,Math.max(.001,(l-n)/1e3));n=l,i.stepFrame(c),a.updateCalloutsOverlay(),requestAnimationFrame(r)};requestAnimationFrame(r)}hr();
