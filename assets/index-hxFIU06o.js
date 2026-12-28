import{T as Hs,a as Mt,b as us,L as Ns,c as Ve,F as ms,M as Q,V as U,C as k,d as ce,S as Ae,e as ps,P as Dt,D as Tt,f as Ce,g as W,I as Bt,Q as fs,h as At,O as lt,i as vs,j as Gs,B as $,k as Fs,l as gs,N as zs,m as Ws,n as Vs,o as ae,p as ys,R as Ke,q as Us,r as Me,s as $s,t as dt,u as qs,v as G,w as Y,x as le,y as Ks,z as se,A as js,E as T,G as Ys,H as bs,J as Zs,K as at,U as N,W as xs,X as H,Y as Ot,Z as Xs,_ as Qs,$ as Js,a0 as ei,a1 as ws,a2 as ti,a3 as Ft,a4 as zt,a5 as Wt,a6 as Vt,a7 as Ct,a8 as si,a9 as ii,aa as ai,ab as oi,ac as Ht,ad as ni,ae as Ss,af as ke,ag as L,ah as ot,ai as Ee,aj as Ie,ak as ri,al as li,am as z,an as ci,ao as hi,ap as di,aq as ui,ar as mi,as as Ms,at as pi,au as fi,av as X,aw as kt,ax as Ue,ay as nt,az as Z,aA as Ut,aB as Ts,aC as $t,aD as ut,aE as mt,aF as vi,aG as pe,aH as gi,aI as ne,aJ as $e,aK as yi,aL as We,aM as bi,aN as xi,aO as wi,aP as Si,aQ as Mi,aR as qt,aS as Ti}from"./three-8NErW9Du.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const j=[{id:"act_1_copper",number:1,name:"The Copper Atelier",subtitle:"Master thickness, traps, and copper-filament stitching.",twistLabel:"Pins, Rotating Arm & Gravity Slope",bgmId:"bgm_act1",voId:"vo_act1_intro",accentHex:"#e89b5a",chamberIds:["c1_1","c1_2","c1_3","c1_4","c1_5"],bossId:"boss_broodmother"},{id:"act_2_prismatic",number:2,name:"The Prismatic Conservatory",subtitle:"Focus overhead sunbeams across hexagonal & split frames.",twistLabel:"Sunbeam Caustics & Prism Sentinels",bgmId:"bgm_act2",voId:"vo_act2_intro",accentHex:"#ffd166",chamberIds:["c2_1","c2_2","c2_3","c2_4","c2_5"],bossId:"boss_helios"},{id:"act_3_cryoglass",number:3,name:"The Cryo-Glass Vault",subtitle:"Balance frost brakes, molten vents, and pressurized drops.",twistLabel:"Thermal Vents & Twin-Plane Drops",bgmId:"bgm_act3",voId:"vo_act3_intro",accentHex:"#63d8ff",chamberIds:["c3_1","c3_2","c3_3","c3_4","c3_5"],bossId:"boss_lung"},{id:"act_4_catenoid",number:4,name:"The Harmonic Catenoid",subtitle:"Duel rival skimmers across curved 3D minimal surfaces.",twistLabel:"Curved 3D Catenoids & Rival Skimmers",bgmId:"bgm_act4",voId:"vo_act4_intro",accentHex:"#f169d4",chamberIds:["c4_1","c4_2","c4_3","c4_4","c4_5"],bossId:"boss_sovereign"},{id:"act_5_obsidian",number:5,name:"The Obsidian Horizon",subtitle:"Every optical law converges at the edge of zero thickness.",twistLabel:"Full Convergence & Absolute Zero",bgmId:"bgm_act5",voId:"vo_act5_intro",accentHex:"#b88cff",chamberIds:["c5_1","c5_2","c5_3","c5_4","c5_5"],bossId:"boss_absolute_zero"}],rt={boss_broodmother:{id:"boss_broodmother",actId:"act_1_copper",name:"The Capillary Broodmother",title:"Mercury-Porcelain Arachnid Matriarch",maxHp:1200,modelKey:"boss_broodmother",voId:"vo_boss_broodmother",phases:[{phase:1,hpThreshold:1,attackIntervalSec:4.5,pattern:"silk_drain",label:"Capillary Webbing"},{phase:2,hpThreshold:.66,attackIntervalSec:3.4,pattern:"silk_drain",label:"Twin Drain Strands"},{phase:3,hpThreshold:.33,attackIntervalSec:2.6,pattern:"silk_drain",label:"Frenzied Meniscus Feed"}]},boss_helios:{id:"boss_helios",actId:"act_2_prismatic",name:"Helios Refract",title:"Orbiting Brass Kaleidoscope",maxHp:1600,modelKey:"boss_helios",voId:"vo_boss_helios",phases:[{phase:1,hpThreshold:1,attackIntervalSec:4.2,pattern:"prism_sweep",label:"Solar Aperture"},{phase:2,hpThreshold:.66,attackIntervalSec:3.2,pattern:"prism_sweep",label:"Crossed Dispersion"},{phase:3,hpThreshold:.33,attackIntervalSec:2.4,pattern:"prism_sweep",label:"White-Light Overdrive"}]},boss_lung:{id:"boss_lung",actId:"act_3_cryoglass",name:"The Glassblower's Lung",title:"Molten Bellows Construct",maxHp:2e3,modelKey:"boss_lung",voId:"vo_boss_lung",phases:[{phase:1,hpThreshold:1,attackIntervalSec:4,pattern:"pressure_dome",label:"Thermal Exhale"},{phase:2,hpThreshold:.66,attackIntervalSec:3,pattern:"pressure_dome",label:"Twin Pressure Blisters"},{phase:3,hpThreshold:.33,attackIntervalSec:2.3,pattern:"pressure_dome",label:"Kiln Rupture Surge"}]},boss_sovereign:{id:"boss_sovereign",actId:"act_4_catenoid",name:"The Rival Sovereign",title:"Mirror-Blade Alchemist Duelist",maxHp:2400,modelKey:"boss_sovereign",voId:"vo_boss_sovereign",phases:[{phase:1,hpThreshold:1,attackIntervalSec:3.8,pattern:"mirror_wake",label:"Counter-Stylus Gambit"},{phase:2,hpThreshold:.66,attackIntervalSec:2.9,pattern:"mirror_wake",label:"Twin Wake Snare"},{phase:3,hpThreshold:.33,attackIntervalSec:2.2,pattern:"mirror_wake",label:"Sovereign Blitz"}]},boss_absolute_zero:{id:"boss_absolute_zero",actId:"act_5_obsidian",name:"NEWTON BLACK",title:"Absolute Zero — The Great Rupture",maxHp:3e3,modelKey:"boss_absolute_zero",voId:"vo_boss_zero",phases:[{phase:1,hpThreshold:1,attackIntervalSec:3.6,pattern:"zero_collapse",label:"Sub-20nm Draw"},{phase:2,hpThreshold:.66,attackIntervalSec:2.7,pattern:"zero_collapse",label:"Cathedral Implosion"},{phase:3,hpThreshold:.33,attackIntervalSec:2,pattern:"zero_collapse",label:"Total Destructive Interference"}]}},K=[{id:"c1_1",actId:"act_1_copper",index:1,chamberInAct:1,name:"First Touch",subtitle:"Awaken the living film inside the copper ring.",frameShape:"circle",durationSec:65,guidedOnboarding:!0,gravitySlope:{x:0,y:0},catenoidCurvature:0,features:[],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:3.4,maxEnemies:5,parScore:4500,parChain:2,essenceReward:120},{id:"c1_2",actId:"act_1_copper",index:2,chamberInAct:2,name:"Twin-Pin Bridge",subtitle:"Copper tension pins anchor waves and split pursuers.",frameShape:"circle",durationSec:65,gravitySlope:{x:0,y:0},catenoidCurvature:0,features:[{kind:"pin",x:-.34,y:0,radius:.09},{kind:"pin",x:.34,y:0,radius:.09}],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:2.9,maxEnemies:7,parScore:6800,parChain:3,essenceReward:150},{id:"c1_3",actId:"act_1_copper",index:3,chamberInAct:3,name:"Brass Sweeper",subtitle:"A rotating brass arm churns crests across the ring.",frameShape:"circle",durationSec:70,gravitySlope:{x:0,y:0},catenoidCurvature:0,features:[{kind:"rotating_arm",x:0,y:0,radius:.58,speed:.55}],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:2.6,maxEnemies:8,parScore:8500,parChain:3,essenceReward:170},{id:"c1_4",actId:"act_1_copper",index:4,chamberInAct:4,name:"Gravity Meniscus",subtitle:"Tilted chamber — film slowly drains downhill toward the south rim.",frameShape:"circle",durationSec:70,gravitySlope:{x:0,y:-.32},catenoidCurvature:.08,features:[{kind:"pin",x:0,y:.25,radius:.09},{kind:"pin",x:-.32,y:-.22,radius:.08},{kind:"pin",x:.32,y:-.22,radius:.08}],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:2.5,maxEnemies:8,parScore:9800,parChain:4,essenceReward:200},{id:"c1_5",actId:"act_1_copper",index:5,chamberInAct:5,name:"Lair of the Broodmother",subtitle:"Sever her draining silk-veins with Newton Black chain-pops.",frameShape:"crown",durationSec:150,gravitySlope:{x:0,y:0},catenoidCurvature:.1,features:[{kind:"pin",x:-.45,y:.32,radius:.08},{kind:"pin",x:.45,y:.32,radius:.08},{kind:"pin",x:0,y:-.48,radius:.08}],enemyMix:["capillary_spider","meniscus_leech"],spawnIntervalSec:3.1,maxEnemies:7,parScore:14500,parChain:4,bossId:"boss_broodmother",essenceReward:350},{id:"c2_1",actId:"act_2_prismatic",index:6,chamberInAct:1,name:"Hex Aperture",subtitle:"Six copper walls rebound shockwaves into tight corners.",frameShape:"hex",durationSec:70,gravitySlope:{x:0,y:0},catenoidCurvature:.06,features:[{kind:"sunbeam",x:0,y:.18,radius:.24},{kind:"pin",x:-.36,y:-.25,radius:.08},{kind:"pin",x:.36,y:-.25,radius:.08}],enemyMix:["capillary_spider","prism_sentinel","meniscus_leech"],spawnIntervalSec:2.5,maxEnemies:8,parScore:10500,parChain:4,essenceReward:210},{id:"c2_2",actId:"act_2_prismatic",index:7,chamberInAct:2,name:"Caustic Focus",subtitle:"Push thick gold ridges under sunbeams to scorch armored sentinels.",frameShape:"hex",durationSec:72,gravitySlope:{x:0,y:0},catenoidCurvature:.08,features:[{kind:"sunbeam",x:-.3,y:.2,radius:.22},{kind:"sunbeam",x:.3,y:-.2,radius:.22}],enemyMix:["prism_sentinel","capillary_spider"],spawnIntervalSec:2.4,maxEnemies:9,parScore:11800,parChain:4,essenceReward:230},{id:"c2_3",actId:"act_2_prismatic",index:8,chamberInAct:3,name:"Split Frame",subtitle:"Central brass divider forces surgical tear-stitching.",frameShape:"split",durationSec:75,gravitySlope:{x:.15,y:0},catenoidCurvature:.08,features:[{kind:"pin",x:0,y:.26,radius:.1},{kind:"pin",x:0,y:-.26,radius:.1},{kind:"sunbeam",x:0,y:0,radius:.22}],enemyMix:["prism_sentinel","meniscus_leech","capillary_spider"],spawnIntervalSec:2.3,maxEnemies:9,parScore:12600,parChain:4,essenceReward:250},{id:"c2_4",actId:"act_2_prismatic",index:9,chamberInAct:4,name:"Solar Clockwork",subtitle:"Rotating arm sweeps shadows across twin caustic beams.",frameShape:"hex",durationSec:75,gravitySlope:{x:0,y:-.18},catenoidCurvature:.1,features:[{kind:"rotating_arm",x:0,y:0,radius:.62,speed:.72},{kind:"sunbeam",x:-.28,y:.28,radius:.2},{kind:"sunbeam",x:.28,y:-.28,radius:.2}],enemyMix:["prism_sentinel","meniscus_leech","capillary_spider"],spawnIntervalSec:2.2,maxEnemies:10,parScore:14e3,parChain:5,essenceReward:270},{id:"c2_5",actId:"act_2_prismatic",index:10,chamberInAct:5,name:"Sanctum of Helios",subtitle:"Shatter the orbiting kaleidoscope with Marangoni shockwaves.",frameShape:"hex",durationSec:165,gravitySlope:{x:0,y:0},catenoidCurvature:.12,features:[{kind:"sunbeam",x:0,y:.35,radius:.22},{kind:"sunbeam",x:-.32,y:-.22,radius:.2},{kind:"sunbeam",x:.32,y:-.22,radius:.2}],enemyMix:["prism_sentinel","capillary_spider"],spawnIntervalSec:2.9,maxEnemies:8,parScore:19e3,parChain:5,bossId:"boss_helios",essenceReward:450},{id:"c3_1",actId:"act_3_cryoglass",index:11,chamberInAct:1,name:"Frost & Kiln",subtitle:"Cryo vents slow tears; molten vents flash-boil thin film.",frameShape:"crown",durationSec:75,gravitySlope:{x:0,y:0},catenoidCurvature:.12,features:[{kind:"frost_vent",x:-.36,y:.18,radius:.24},{kind:"molten_vent",x:.36,y:-.18,radius:.22}],enemyMix:["thermal_mite","capillary_spider","meniscus_leech"],spawnIntervalSec:2.2,maxEnemies:10,parScore:14800,parChain:5,essenceReward:290},{id:"c3_2",actId:"act_3_cryoglass",index:12,chamberInAct:2,name:"Twin-Plane Drip",subtitle:"Pressurized droplets plunge from the upper ring onto your film.",frameShape:"crown",durationSec:75,gravitySlope:{x:0,y:-.2},catenoidCurvature:.14,features:[{kind:"twin_drop",x:0,y:.1,radius:.18,speed:4.5},{kind:"frost_vent",x:0,y:-.35,radius:.24}],enemyMix:["thermal_mite","prism_sentinel","meniscus_leech"],spawnIntervalSec:2.1,maxEnemies:10,parScore:16200,parChain:5,essenceReward:310},{id:"c3_3",actId:"act_3_cryoglass",index:13,chamberInAct:3,name:"Annealing Crucible",subtitle:"Dual molten vents threaten sudden black pockets on the flanks.",frameShape:"crucible",durationSec:78,gravitySlope:{x:0,y:0},catenoidCurvature:.16,features:[{kind:"molten_vent",x:-.4,y:0,radius:.2},{kind:"molten_vent",x:.4,y:0,radius:.2},{kind:"frost_vent",x:0,y:0,radius:.24}],enemyMix:["thermal_mite","capillary_spider","prism_sentinel"],spawnIntervalSec:2,maxEnemies:11,parScore:17500,parChain:5,essenceReward:330},{id:"c3_4",actId:"act_3_cryoglass",index:14,chamberInAct:4,name:"Glassblower Gallery",subtitle:"Twin drops, sweeping arm, and thermal extremes collide.",frameShape:"split",durationSec:80,gravitySlope:{x:.2,y:-.15},catenoidCurvature:.18,features:[{kind:"rotating_arm",x:0,y:0,radius:.56,speed:-.78},{kind:"twin_drop",x:-.25,y:.25,radius:.18,speed:4},{kind:"molten_vent",x:.34,y:-.3,radius:.2}],enemyMix:["thermal_mite","meniscus_leech","prism_sentinel"],spawnIntervalSec:1.95,maxEnemies:11,parScore:18800,parChain:6,essenceReward:350},{id:"c3_5",actId:"act_3_cryoglass",index:15,chamberInAct:5,name:"Furnace of the Lung",subtitle:"Counter-wave and rupture giant pressure domes from within.",frameShape:"crucible",durationSec:175,gravitySlope:{x:0,y:0},catenoidCurvature:.2,features:[{kind:"frost_vent",x:-.44,y:.32,radius:.2},{kind:"frost_vent",x:.44,y:-.32,radius:.2},{kind:"molten_vent",x:.44,y:.32,radius:.18},{kind:"molten_vent",x:-.44,y:-.32,radius:.18}],enemyMix:["thermal_mite","capillary_spider"],spawnIntervalSec:2.7,maxEnemies:9,parScore:24500,parChain:6,bossId:"boss_lung",essenceReward:550},{id:"c4_1",actId:"act_4_catenoid",index:16,chamberInAct:1,name:"Hyperbolic Saddle",subtitle:"Curved 3D minimal surface bends waves and lures rival skimmers.",frameShape:"catenoid",durationSec:80,gravitySlope:{x:0,y:0},catenoidCurvature:.34,features:[{kind:"pin",x:-.34,y:.24,radius:.08},{kind:"pin",x:.34,y:-.24,radius:.08}],enemyMix:["rival_skimmer","capillary_spider","prism_sentinel"],spawnIntervalSec:2,maxEnemies:10,parScore:20500,parChain:6,essenceReward:380},{id:"c4_2",actId:"act_4_catenoid",index:17,chamberInAct:2,name:"Counter-Wake Duel",subtitle:"Rival skimmers carve their own black wakes — turn their traps against them.",frameShape:"catenoid",durationSec:80,gravitySlope:{x:-.2,y:-.15},catenoidCurvature:.38,features:[{kind:"sunbeam",x:0,y:0,radius:.25},{kind:"pin",x:-.4,y:0,radius:.08},{kind:"pin",x:.4,y:0,radius:.08}],enemyMix:["rival_skimmer","meniscus_leech","thermal_mite"],spawnIntervalSec:1.9,maxEnemies:11,parScore:22200,parChain:6,essenceReward:400},{id:"c4_3",actId:"act_4_catenoid",index:18,chamberInAct:3,name:"Hourglass Resonance",subtitle:"Steep saddle curvature pulls waves into central pinch points.",frameShape:"catenoid",durationSec:82,gravitySlope:{x:0,y:.22},catenoidCurvature:.44,features:[{kind:"rotating_arm",x:0,y:0,radius:.6,speed:.88},{kind:"twin_drop",x:0,y:.3,radius:.16,speed:3.8}],enemyMix:["rival_skimmer","prism_sentinel","thermal_mite"],spawnIntervalSec:1.85,maxEnemies:12,parScore:24e3,parChain:6,essenceReward:430},{id:"c4_4",actId:"act_4_catenoid",index:19,chamberInAct:4,name:"Mirror Gauntlet",subtitle:"Twin rivals, frost/molten asymmetry, and zero breathing room.",frameShape:"hex",durationSec:85,gravitySlope:{x:.18,y:-.22},catenoidCurvature:.42,features:[{kind:"frost_vent",x:-.35,y:.28,radius:.2},{kind:"molten_vent",x:.35,y:-.28,radius:.2},{kind:"sunbeam",x:0,y:0,radius:.22}],enemyMix:["rival_skimmer","prism_sentinel","meniscus_leech"],spawnIntervalSec:1.8,maxEnemies:12,parScore:26500,parChain:7,essenceReward:460},{id:"c4_5",actId:"act_4_catenoid",index:20,chamberInAct:5,name:"Throne of the Sovereign",subtitle:"Out-carve and out-stitch an equal mirror duelist on curved glass.",frameShape:"catenoid",durationSec:180,gravitySlope:{x:0,y:0},catenoidCurvature:.46,features:[{kind:"pin",x:-.42,y:.3,radius:.08},{kind:"pin",x:.42,y:-.3,radius:.08},{kind:"sunbeam",x:0,y:0,radius:.22}],enemyMix:["rival_skimmer","prism_sentinel"],spawnIntervalSec:2.6,maxEnemies:9,parScore:31e3,parChain:7,bossId:"boss_sovereign",essenceReward:680},{id:"c5_1",actId:"act_5_obsidian",index:21,chamberInAct:1,name:"Event Meniscus",subtitle:"Every hazard converges across the obsidian crucible.",frameShape:"crucible",durationSec:85,gravitySlope:{x:0,y:-.26},catenoidCurvature:.36,features:[{kind:"sunbeam",x:-.3,y:.24,radius:.2},{kind:"molten_vent",x:.32,y:-.24,radius:.2},{kind:"twin_drop",x:0,y:0,radius:.16,speed:3.5}],enemyMix:["rival_skimmer","thermal_mite","prism_sentinel","capillary_spider"],spawnIntervalSec:1.75,maxEnemies:12,parScore:28500,parChain:7,essenceReward:500},{id:"c5_2",actId:"act_5_obsidian",index:22,chamberInAct:2,name:"Chromatic Fracture",subtitle:"Split frame with counter-rotating arm and caustic crossfire.",frameShape:"split",durationSec:85,gravitySlope:{x:.24,y:.14},catenoidCurvature:.38,features:[{kind:"rotating_arm",x:0,y:0,radius:.64,speed:-.95},{kind:"sunbeam",x:-.34,y:0,radius:.2},{kind:"sunbeam",x:.34,y:0,radius:.2}],enemyMix:["rival_skimmer","prism_sentinel","meniscus_leech"],spawnIntervalSec:1.7,maxEnemies:13,parScore:31e3,parChain:7,essenceReward:540},{id:"c5_3",actId:"act_5_obsidian",index:23,chamberInAct:3,name:"Sub-20nm Abyss",subtitle:"Film naturally thins rapidly — chain-shreds keep you alive.",frameShape:"crown",durationSec:88,gravitySlope:{x:-.18,y:-.24},catenoidCurvature:.44,features:[{kind:"molten_vent",x:-.36,y:-.28,radius:.2},{kind:"molten_vent",x:.36,y:.28,radius:.2},{kind:"frost_vent",x:0,y:0,radius:.24},{kind:"twin_drop",x:.25,y:-.2,radius:.16,speed:3.4}],enemyMix:["rival_skimmer","thermal_mite","meniscus_leech","prism_sentinel"],spawnIntervalSec:1.65,maxEnemies:13,parScore:34e3,parChain:8,essenceReward:580},{id:"c5_4",actId:"act_5_obsidian",index:24,chamberInAct:4,name:"Cathedral Finale",subtitle:"The last trial before Absolute Zero awakens.",frameShape:"catenoid",durationSec:90,gravitySlope:{x:.22,y:-.22},catenoidCurvature:.5,features:[{kind:"rotating_arm",x:0,y:0,radius:.66,speed:1.05},{kind:"sunbeam",x:0,y:.32,radius:.22},{kind:"molten_vent",x:-.35,y:-.28,radius:.2},{kind:"frost_vent",x:.35,y:-.28,radius:.2}],enemyMix:["rival_skimmer","thermal_mite","prism_sentinel","capillary_spider"],spawnIntervalSec:1.6,maxEnemies:14,parScore:38e3,parChain:8,essenceReward:640},{id:"c5_5",actId:"act_5_obsidian",index:25,chamberInAct:5,name:"Absolute Zero",subtitle:"Face NEWTON BLACK itself before the cathedral pops.",frameShape:"crucible",durationSec:210,gravitySlope:{x:0,y:0},catenoidCurvature:.52,features:[{kind:"pin",x:-.46,y:.36,radius:.08},{kind:"pin",x:.46,y:.36,radius:.08},{kind:"pin",x:-.46,y:-.36,radius:.08},{kind:"pin",x:.46,y:-.36,radius:.08},{kind:"sunbeam",x:0,y:0,radius:.24}],enemyMix:["rival_skimmer","thermal_mite","prism_sentinel"],spawnIntervalSec:2.3,maxEnemies:10,parScore:5e4,parChain:8,bossId:"boss_absolute_zero",essenceReward:1200}],Te=[{id:"reagent_cryo_glycerin",name:"Cryo-Glycerin",tag:"TEAR CONTROL",summary:"Slows Newton Black tear expansion by 38% so you can herd massive chains.",accentHex:"#63d8ff",rarity:"common",iconSymbol:"❄",modifiers:{tearExpandScale:.62}},{id:"reagent_tesla_filament",name:"Tesla Filament",tag:"STITCH ARC",summary:"Slashing a tear shut arcs high-voltage copper lightning through nearby predators.",accentHex:"#ffd166",rarity:"rare",iconSymbol:"⚡",modifiers:{stitchLightningDamage:85}},{id:"reagent_bipolar_surfactant",name:"Bipolar Surfactant",tag:"DOUBLE WAVE",summary:"Every Surfactant Pearl detonates a second counter-pulsing rainbow shockwave.",accentHex:"#ff69d9",rarity:"rare",iconSymbol:"◎",modifiers:{pearlDoubleWave:!0,pearlRadiusScale:1.15}},{id:"reagent_mercury_crests",name:"Mercury Crests",tag:"HEAVY PLOW",summary:"Your dragged Gold ridges slam predators backward with 2× physical momentum.",accentHex:"#d5e4f5",rarity:"common",iconSymbol:"☿",modifiers:{crestPushPower:1.9}},{id:"reagent_solar_caustic",name:"Solar Caustic Lens",tag:"LIGHT BURN",summary:"Thick Gold/Magenta ridges focus light to scorch enemies crossing them.",accentHex:"#ffaa33",rarity:"rare",iconSymbol:"☀",modifiers:{causticBurnDps:42}},{id:"reagent_prism_split",name:"Prism Split",tag:"RICOCHET",summary:"Pearl shockwaves peel 3 bouncing refracted micro-pearls off magenta crests.",accentHex:"#b388ff",rarity:"sovereign",iconSymbol:"◈",modifiers:{prismRicochetCount:3}},{id:"reagent_magnetic_pins",name:"Magnetic Copper Pins",tag:"ATTRACTION",summary:"Chamber pins magnetically pull predators inward and amplify nearby wave knockback.",accentHex:"#e89b5a",rarity:"common",iconSymbol:"⌘",modifiers:{pinGravityPull:.45}},{id:"reagent_harmonic_echo",name:"Harmonic Echo",tag:"CHAIN MULT",summary:"Chain shreds scale +50% faster and echo score pulses across the membrane.",accentHex:"#ff8fab",rarity:"rare",iconSymbol:"∿",modifiers:{shredScoreMultiplier:1.5}},{id:"reagent_silver_armor",name:"Silver-Film Stabilizer",tag:"DRAIN GUARD",summary:"Film below 150nm resists enemy leeching by 40%.",accentHex:"#e2ecff",rarity:"common",iconSymbol:"⛨",modifiers:{silverDrainResist:.4}},{id:"reagent_void_siphon",name:"Void Siphon",tag:"PEARL ENGINE",summary:"Every predator shredded by a Newton Black rim restores +45% Pearl charge.",accentHex:"#a970ff",rarity:"common",iconSymbol:"◉",modifiers:{shredPearlRefill:.45}},{id:"reagent_copper_resonance",name:"Copper Resonance",tag:"WIDE STITCH",summary:"Copper-filament slashes weld tears from 45% wider sweep angles.",accentHex:"#f3b178",rarity:"common",iconSymbol:"⚔",modifiers:{stitchRadiusBonus:.45}},{id:"reagent_capillary_surge",name:"Capillary Surge",tag:"METASTABLE",summary:"Adds +0.6s to the crackling Metastable Flash window for surgical lures.",accentHex:"#80ffdb",rarity:"common",iconSymbol:"⧗",modifiers:{metaFlashBonusSec:.6}},{id:"reagent_volatile_dew",name:"Volatile Dew",tag:"DEW BLAST",summary:"Sweeping Resonance Dew triggers a mini-burst that stuns nearby leeches.",accentHex:"#ffe66d",rarity:"rare",iconSymbol:"✦",modifiers:{dewExplodeRadius:.32}},{id:"reagent_obsidian_edge",name:"Obsidian Razor Wake",tag:"FAST TRAP",summary:"Carve lethal Newton Black wakes 35% faster behind your dragging thumb.",accentHex:"#c77dff",rarity:"common",iconSymbol:"◩",modifiers:{wakeDrainEfficiency:1.35}},{id:"reagent_amber_viscosity",name:"Amber Viscosity",tag:"EMERALD BOG",summary:"Thick Emerald zones slow chasing predators an additional 35%.",accentHex:"#2ee6a6",rarity:"common",iconSymbol:"⬢",modifiers:{emeraldSlowBoost:.35}},{id:"reagent_needle_stitch",name:"Gilded Suture",tag:"HEAL WELD",summary:"Stitching any tear floods the healed zone with lush thick Emerald film.",accentHex:"#52f2b8",rarity:"common",iconSymbol:"✚",modifiers:{stitchHealAmount:190}},{id:"reagent_refraction_lens",name:"Broad Refraction",tag:"WIDE PEARL",summary:"Surfactant Pearl shockwaves expand 35% wider across the chamber.",accentHex:"#ff99f0",rarity:"common",iconSymbol:"◯",modifiers:{pearlRadiusScale:1.35}},{id:"reagent_pearl_cascade",name:"Pearl Reservoir",tag:"+1 PEARL",summary:"Increases maximum Surfactant Pearl capacity by +1 and speeds passive refill.",accentHex:"#ffa8e8",rarity:"rare",iconSymbol:"❖",modifiers:{pearlMaxChargesBonus:1,shredPearlRefill:.2}},{id:"reagent_meniscus_shield",name:"Meniscus Safeguard",tag:"RIM SAVE",summary:"Once per chamber, violently bounces a fatal copper-rim breach inward instead of popping.",accentHex:"#ffd782",rarity:"sovereign",iconSymbol:"✧",modifiers:{rimGraceShield:!0}},{id:"reagent_quantum_rim",name:"Quantum Beaded Rim",tag:"WIDE SHRED",summary:"Taylor-Culick white-hot rims shred enemies in a 40% wider fatal corona.",accentHex:"#ffffff",rarity:"rare",iconSymbol:"❂",modifiers:{rimShredRadiusBonus:.4}},{id:"reagent_thermal_balance",name:"Thermal Equilibrium",tag:"VENT SHIELD",summary:"Neutralizes molten vent flash-draining while boosting wave power near vents.",accentHex:"#70e4ff",rarity:"common",iconSymbol:"☯",modifiers:{thermalShield:!0}},{id:"reagent_gilded_wake",name:"Gilded Wake",tag:"DEW MAGNET",summary:"Gold crests magnetically surf Resonance Dew straight into your path for +35% score.",accentHex:"#f9c74f",rarity:"common",iconSymbol:"⟡",modifiers:{goldWaveSpeedBonus:.35,shredScoreMultiplier:1.15}},{id:"reagent_catenoid_flux",name:"Catenoid Breaker",tag:"BOSS BANE",summary:"Deals +45% shatter damage to Boss cores on every Newton Black rim hit.",accentHex:"#ff5d8f",rarity:"rare",iconSymbol:"⬡",modifiers:{bossDamageBonus:.45}},{id:"reagent_zero_point",name:"Zero-Point Catalyst",tag:"SOVEREIGN",summary:"Stitching a large Newton Black tear fires a free golden Marangoni shockwave!",accentHex:"#ffe184",rarity:"sovereign",iconSymbol:"★",modifiers:{zeroPointSurge:!0,stitchLightningDamage:45}}],ee={theme_copper_atelier:{id:"theme_copper_atelier",name:"Copper Atelier",tagline:"Burnished Venetian copper over candlelit cathedral basalt.",unlockCost:0,bezelColor:"#c97b45",bezelEmissive:"#3d1908",bezelMetalness:.92,bezelRoughness:.24,cathedralFog:"#07050c",keyLightColor:"#ffdfb8",rimLightColor:"#9b6bff",floorTint:"#110d18",spectralShift:0,saturationBoost:1.08},theme_murano_glass:{id:"theme_murano_glass",name:"Venetian Murano Glass",tagline:"Cobalt blown-glass rim with sunlit Adriatic refractions.",unlockCost:600,bezelColor:"#5698d4",bezelEmissive:"#102b4f",bezelMetalness:.72,bezelRoughness:.14,cathedralFog:"#040a14",keyLightColor:"#d9f2ff",rimLightColor:"#ff82c4",floorTint:"#091526",spectralShift:42,saturationBoost:1.16},theme_kyoto_kintsugi:{id:"theme_kyoto_kintsugi",name:"Kyoto Gold Kintsugi",tagline:"Urushi lacquer obsidian mended with molten 24-karat gold seams.",unlockCost:1200,bezelColor:"#e8b954",bezelEmissive:"#4d3105",bezelMetalness:.96,bezelRoughness:.18,cathedralFog:"#090706",keyLightColor:"#fff0c2",rimLightColor:"#ff6d4a",floorTint:"#14100b",spectralShift:-34,saturationBoost:1.12},theme_obsidian_observatory:{id:"theme_obsidian_observatory",name:"Obsidian Observatory",tagline:"Starlit blackened platinum frame suspended over deep cosmic velvet.",unlockCost:2200,bezelColor:"#8e96b8",bezelEmissive:"#221447",bezelMetalness:.95,bezelRoughness:.2,cathedralFog:"#030208",keyLightColor:"#e0d6ff",rimLightColor:"#48e5ff",floorTint:"#090712",spectralShift:85,saturationBoost:1.2}},Ai={bgm_title:"./audio/bgm_title.mp3",bgm_act1:"./audio/bgm_act1.mp3",bgm_act2:"./audio/bgm_act2.mp3",bgm_act3:"./audio/bgm_act3.mp3",bgm_act4:"./audio/bgm_act4.mp3",bgm_act5:"./audio/bgm_act5.mp3",bgm_boss_standard:"./audio/bgm_boss_standard.mp3",bgm_boss_final:"./audio/bgm_boss_final.mp3",bgm_victory:"./audio/bgm_victory.mp3"},Ci={vo_welcome:"./audio/vo_welcome.mp3",vo_act1_intro:"./audio/vo_act1_intro.mp3",vo_act2_intro:"./audio/vo_act2_intro.mp3",vo_act3_intro:"./audio/vo_act3_intro.mp3",vo_act4_intro:"./audio/vo_act4_intro.mp3",vo_act5_intro:"./audio/vo_act5_intro.mp3",vo_boss_broodmother:"./audio/vo_boss_broodmother.mp3",vo_boss_helios:"./audio/vo_boss_helios.mp3",vo_boss_lung:"./audio/vo_boss_lung.mp3",vo_boss_sovereign:"./audio/vo_boss_sovereign.mp3",vo_boss_zero:"./audio/vo_boss_zero.mp3",vo_victory:"./audio/vo_victory.mp3"};function ki(g){return j.find(e=>e.id===g)??j[0]}function Kt(g){return K.find(e=>e.id===g)??K[0]}function _t(g){return Te.find(e=>e.id===g)??Te[0]}const je={sfx_drag_glide:"./audio/sfx_drag_glide.mp3",sfx_pearl_pop:"./audio/sfx_pearl_pop.mp3",sfx_meta_crackle:"./audio/sfx_meta_crackle.mp3",sfx_rupture_pop:"./audio/sfx_rupture_pop.mp3",sfx_shred_combo:"./audio/sfx_shred_combo.mp3",sfx_stitch_weld:"./audio/sfx_stitch_weld.mp3",sfx_tesla_arc:"./audio/sfx_tesla_arc.mp3",sfx_boss_hit:"./audio/sfx_boss_hit.mp3",sfx_ui_blade:"./audio/sfx_ui_blade.mp3",sfx_rim_warning:"./audio/sfx_rim_warning.mp3",sfx_rim_shatter:"./audio/sfx_rim_shatter.mp3"},_i={sfx_drag_glide:.16,sfx_pearl_pop:.52,sfx_meta_crackle:.24,sfx_rupture_pop:.44,sfx_shred_combo:.62,sfx_stitch_weld:.48,sfx_tesla_arc:.56,sfx_boss_hit:.58,sfx_ui_blade:.22,sfx_rim_warning:.08,sfx_rim_shatter:.65},V=[587.33,659.25,739.99,880,987.77,1174.66,1318.51,1479.98],Ri=[1,1.1225,1.2599,1.4983,1.6818,1.8877,2,2];class q{ctx=null;masterGain=null;masterLimiter=null;musicBus=null;musicDuckGain=null;tensionFilter=null;comboShimmerEQ=null;comboIntensityGain=null;stereoMatrix=null;sfxBus=null;voBus=null;subBassBus=null;subBassFilter=null;reverbInput=null;reverbConvolver=null;reverbHighpass=null;reverbWetGain=null;dragGain=null;dragFilter=null;dragSource=null;ambienceBus=null;ambienceNodes=[];ambienceStoppables=[];currentAmbienceAct=0;pendingAmbienceAct=1;noiseBuffer=null;settings={masterVolume:.85,musicVolume:.72,sfxVolume:.9,voVolume:.85,muted:!1};bufferCache=new Map;loadingPromises=new Map;missingUrls=new Set;currentTrackId=null;pendingTrackId=null;activeMusic=null;trackBookmarks=new Map;activeVoSource=null;tension01=0;comboBoost01=0;overdriveBoost=!1;lastSfxTime=new Map;disposed=!1;unlock(){if(!this.disposed){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterLimiter=this.ctx.createDynamicsCompressor(),this.masterLimiter.threshold.value=-5.5,this.masterLimiter.knee.value=10,this.masterLimiter.ratio.value=4.5,this.masterLimiter.attack.value=.004,this.masterLimiter.release.value=.14,this.musicBus=this.ctx.createGain(),this.musicDuckGain=this.ctx.createGain(),this.tensionFilter=this.ctx.createBiquadFilter(),this.comboShimmerEQ=this.ctx.createBiquadFilter(),this.comboIntensityGain=this.ctx.createGain(),this.sfxBus=this.ctx.createGain(),this.voBus=this.ctx.createGain(),this.subBassBus=this.ctx.createGain(),this.subBassFilter=this.ctx.createBiquadFilter(),this.dragGain=this.ctx.createGain(),this.dragFilter=this.ctx.createBiquadFilter(),this.tensionFilter.type="lowpass",this.tensionFilter.frequency.value=19e3,this.tensionFilter.Q.value=.7,this.comboShimmerEQ.type="highshelf",this.comboShimmerEQ.frequency.value=3600,this.comboShimmerEQ.gain.value=0,this.comboIntensityGain.gain.value=1,this.subBassFilter.type="lowpass",this.subBassFilter.frequency.value=165,this.subBassFilter.Q.value=.8,this.dragFilter.type="bandpass",this.dragFilter.frequency.value=340,this.dragFilter.Q.value=1.65,this.dragGain.gain.value=0,this.ambienceBus=this.ctx.createGain(),this.ambienceBus.gain.value=.24,this.noiseBuffer=this.buildPinkNoiseBuffer(this.ctx);const t=this.ctx.createChannelSplitter(2),s=this.ctx.createChannelMerger(2),i=this.ctx.createGain(),a=this.ctx.createGain(),o=this.ctx.createGain(),n=this.ctx.createGain();t.connect(i,0),t.connect(a,1),t.connect(o,0),t.connect(n,1),i.connect(s,0,0),a.connect(s,0,0),o.connect(s,0,1),n.connect(s,0,1),this.stereoMatrix={input:t,output:s,ll:i,lr:a,rl:o,rr:n},this.reverbInput=this.ctx.createGain(),this.reverbInput.gain.value=1,this.reverbConvolver=this.ctx.createConvolver(),this.reverbConvolver.buffer=this.buildCathedralImpulse(this.ctx),this.reverbHighpass=this.ctx.createBiquadFilter(),this.reverbHighpass.type="highpass",this.reverbHighpass.frequency.value=185,this.reverbHighpass.Q.value=.65,this.reverbWetGain=this.ctx.createGain(),this.reverbWetGain.gain.value=.34,this.reverbInput.connect(this.reverbConvolver),this.reverbConvolver.connect(this.reverbHighpass),this.reverbHighpass.connect(this.reverbWetGain),this.reverbWetGain.connect(this.masterGain),this.musicBus.connect(this.musicDuckGain),this.ambienceBus.connect(this.musicBus),this.musicDuckGain.connect(this.tensionFilter),this.tensionFilter.connect(this.comboShimmerEQ),this.comboShimmerEQ.connect(this.comboIntensityGain),this.comboIntensityGain.connect(this.stereoMatrix.input),this.stereoMatrix.output.connect(this.masterGain),this.sfxBus.connect(this.masterGain),this.voBus.connect(this.masterGain);const r=this.ctx.createGain();r.gain.value=.13,this.voBus.connect(r),r.connect(this.reverbInput),this.subBassBus.connect(this.subBassFilter),this.subBassFilter.connect(this.masterGain),this.dragFilter.connect(this.dragGain),this.dragGain.connect(this.sfxBus);const l=this.ctx.createGain();l.gain.value=.22,this.dragGain.connect(l),l.connect(this.reverbInput),this.masterGain.connect(this.masterLimiter),this.masterLimiter.connect(this.ctx.destination),this.syncVolumes(),this.applyTensionFilter(),this.preloadCoreFoley()}catch{this.ctx=null;return}}if(this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.pendingTrackId&&this.pendingTrackId!==this.currentTrackId){const e=this.pendingTrackId;this.pendingTrackId=null,this.playMusic(e)}this.pendingAmbienceAct>0&&this.currentAmbienceAct!==this.pendingAmbienceAct&&this.setActAmbience(this.pendingAmbienceAct)}}buildPinkNoiseBuffer(e){const t=Math.floor(e.sampleRate*3),s=e.createBuffer(1,t,e.sampleRate),i=s.getChannelData(0);let a=0,o=0,n=0,r=324508639;for(let l=0;l<t;l++){r=Math.imul(r,1664525)+1013904223>>>0;const h=r/4294967296*2-1;a=.99765*a+h*.099046,o=.963*o+h*.2965164,n=.57*n+h*1.0526913,i[l]=(a+o+n+h*.1848)*.11}return s}setActAmbience(e){const t=Math.max(0,Math.min(5,Math.round(e)));if(this.pendingAmbienceAct=t,this.disposed||!this.ctx||!this.ambienceBus||this.currentAmbienceAct===t&&this.ambienceStoppables.length>0||(this.stopActAmbience(),this.currentAmbienceAct=t,t===0))return;const s=this.ctx.currentTime,i=this.ctx.createGain();if(i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(.18,s+.65),i.connect(this.ambienceBus),this.reverbInput){const n=this.ctx.createGain();n.gain.value=.62,i.connect(n),n.connect(this.reverbInput),this.ambienceNodes.push(n)}this.ambienceNodes.push(i);const a=(n,r,l,h=.22,c=.025)=>{if(!this.ctx)return;const u=this.ctx.createOscillator();u.type=r,u.frequency.value=n;const f=this.ctx.createGain();if(f.gain.value=l,h>0){const m=this.ctx.createOscillator();m.type="sine",m.frequency.value=h;const v=this.ctx.createGain();v.gain.value=c,m.connect(v),v.connect(f.gain),m.start(s),this.ambienceStoppables.push(m),this.ambienceNodes.push(m,v)}u.connect(f),f.connect(i),u.start(s),this.ambienceStoppables.push(u),this.ambienceNodes.push(u,f)},o=(n,r,l,h=0,c=0)=>{if(!this.ctx||!this.noiseBuffer)return;const u=this.ctx.createBufferSource();u.buffer=this.noiseBuffer,u.loop=!0;const f=this.ctx.createBiquadFilter();if(f.type="bandpass",f.frequency.value=n,f.Q.value=r,h>0&&c>0){const v=this.ctx.createOscillator();v.frequency.value=h;const d=this.ctx.createGain();d.gain.value=c,v.connect(d),d.connect(f.frequency),v.start(s),this.ambienceStoppables.push(v),this.ambienceNodes.push(v,d)}const m=this.ctx.createGain();m.gain.value=l,u.connect(f),f.connect(m),m.connect(i),u.start(s),this.ambienceStoppables.push(u),this.ambienceNodes.push(u,f,m)};t===1?(a(587.33,"sine",.055,.19,.025),a(880,"sine",.038,.27,.02),a(1479.98,"sine",.018,.34,.014)):t===2?(o(2100,.9,.16,.18,420),a(220,"sine",.065,.14,.02),a(329.63,"sine",.04,.21,.015)):t===3?(a(493.88,"sine",.055,.16,.03),a(739.99,"triangle",.032,.23,.02),a(1108.73,"sine",.024,.31,.016)):t===4?(o(540,2.4,.22,.15,220),a(146.83,"triangle",.06,.12,.02),a(220,"sine",.045,.19,.018)):(a(73.42,"sine",.11,.11,.025),a(110,"triangle",.05,.16,.018),a(293.66,"sine",.032,.24,.015))}stopActAmbience(){const e=this.ctx?.currentTime??0;for(const t of this.ambienceStoppables)try{t.stop(e+.02)}catch{}this.ambienceStoppables=[];for(const t of this.ambienceNodes)try{t.disconnect()}catch{}this.ambienceNodes=[],this.currentAmbienceAct=0}buildCathedralImpulse(e){const t=e.sampleRate,i=Math.max(1,Math.floor(t*2.35)),a=e.createBuffer(2,i,t);let o=1369948382;const n=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296*2-1),r=[[13,.58,0],[24,-.46,2.2],[37,.41,-1.8],[53,-.35,3.1],[71,.29,-2.5],[92,-.24,1.9],[118,.19,-3]];for(let l=0;l<2;l++){const h=a.getChannelData(l);for(const[v,d,p]of r){const y=Math.max(2,v+(l===0?0:p)),x=Math.floor(y/1e3*t);x<i&&(h[x]+=d*(l===0?1:-.94),x+1<i&&(h[x+1]+=d*.32))}let c=0;const u=Math.floor(.022*t),f=Math.floor(.03*t);for(let v=u;v<i;v++){const d=(v-u)/(i-u),p=Math.pow(1-d,1.85)*Math.exp(-d*2.45),y=v-u<f?(v-u)/f:1,x=n(),b=.28+d*.58;c=c*b+x*(1-b),h[v]+=c*p*y*.42}let m=0;for(let v=0;v<i;v++){const d=Math.abs(h[v]);d>m&&(m=d)}if(m>.001){const v=.55/m;for(let d=0;d<i;d++)h[d]*=v}}return a}async preloadCoreFoley(){const e=["sfx_drag_glide","sfx_pearl_pop","sfx_meta_crackle","sfx_rupture_pop","sfx_shred_combo","sfx_stitch_weld","sfx_tesla_arc","sfx_boss_hit","sfx_ui_blade"];for(const t of e){if(this.disposed)return;this.loadBuffer(je[t])}}applySettings(e){this.settings={...e},this.syncVolumes()}syncVolumes(){if(!this.ctx||!this.masterGain||!this.musicBus||!this.sfxBus||!this.voBus)return;const e=this.ctx.currentTime,t=this.settings.muted?0:Math.max(0,Math.min(1,this.settings.masterVolume)),s=Math.max(0,Math.min(1,this.settings.sfxVolume));this.masterGain.gain.setTargetAtTime(t,e,.04),this.musicBus.gain.setTargetAtTime(Math.max(0,Math.min(1,this.settings.musicVolume)),e,.05),this.sfxBus.gain.setTargetAtTime(s,e,.04),this.voBus.gain.setTargetAtTime(Math.max(0,Math.min(1,this.settings.voVolume)),e,.04),this.subBassBus&&this.subBassBus.gain.setTargetAtTime(s*.85,e,.04)}async loadBuffer(e){if(this.disposed||!this.ctx||this.missingUrls.has(e))return null;const t=this.bufferCache.get(e);if(t)return t;const s=this.loadingPromises.get(e);if(s)return s;const i=(async()=>{try{const a=await fetch(e);if(!a.ok)return this.missingUrls.add(e),null;const o=await a.arrayBuffer();if(!this.ctx||this.disposed)return null;const n=await this.ctx.decodeAudioData(o.slice(0));return this.bufferCache.set(e,n),n}catch{return this.missingUrls.add(e),null}finally{this.loadingPromises.delete(e)}})();return this.loadingPromises.set(e,i),i}playMusic(e){if(this.disposed||(this.pendingTrackId=e,!this.ctx||!this.musicBus)||this.currentTrackId===e&&this.activeMusic)return;const t=Ai[e];t&&(this.currentTrackId=e,this.loadBuffer(t).then(s=>{if(!s||!this.ctx||!this.musicBus||this.disposed||this.currentTrackId!==e)return;const i=this.ctx.currentTime,a=.85;if(this.activeMusic){const h=this.activeMusic,c=(i-h.startedAt+h.offsetSec)%Math.max(.1,h.durationSec);this.trackBookmarks.set(h.trackId,c);try{h.gain.gain.cancelScheduledValues(i),h.gain.gain.setValueAtTime(h.gain.gain.value,i),h.gain.gain.linearRampToValueAtTime(1e-4,i+a),h.source.stop(i+a+.05)}catch{}}const o=this.ctx.createBufferSource();o.buffer=s,o.loop=e!=="bgm_victory";const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,i),n.gain.linearRampToValueAtTime(1,i+a),o.connect(n),n.connect(this.musicBus);const l=(e==="bgm_victory"?0:this.trackBookmarks.get(e)??0)%Math.max(.1,s.duration);try{o.start(i,l)}catch{o.start(i,0)}this.activeMusic={trackId:e,source:o,gain:n,startedAt:i,offsetSec:l,durationSec:s.duration}}))}setTension(e){const t=Math.max(0,Math.min(1,e));Math.abs(t-this.tension01)<.01||(this.tension01=t,this.applyTensionFilter())}setComboIntensity(e,t){const s=t?1:Math.min(.85,Math.max(0,(e-1)*.22));Math.abs(s-this.comboBoost01)<.02&&t===this.overdriveBoost||(this.comboBoost01=s,this.overdriveBoost=t,this.applyTensionFilter())}applyTensionFilter(){if(!this.ctx||!this.tensionFilter)return;const e=this.ctx.currentTime,t=this.tension01,s=this.comboBoost01,i=19e3-Math.pow(t,.85)*16800,a=this.overdriveBoost?Math.max(14500,i+6500):Math.max(1800,i+s*2800),o=.7+t*3.1;if(this.tensionFilter.frequency.setTargetAtTime(Math.min(2e4,a),e,.08),this.tensionFilter.Q.setTargetAtTime(o,e,.08),this.comboShimmerEQ){const n=this.overdriveBoost?5.2:s*3.8;this.comboShimmerEQ.gain.setTargetAtTime(n,e,.12)}if(this.comboIntensityGain){const n=this.overdriveBoost?1.16:1+s*.09;this.comboIntensityGain.gain.setTargetAtTime(n,e,.12)}if(this.stereoMatrix){let n=t<.55?1.06+t/.55*.28:1.34-(t-.55)/.45*.84;this.overdriveBoost?n=Math.max(n,1.36):n+=s*.14;const r=.5*(1+n),l=.5*(1-n);this.stereoMatrix.ll.gain.setTargetAtTime(r,e,.09),this.stereoMatrix.rr.gain.setTargetAtTime(r,e,.09),this.stereoMatrix.lr.gain.setTargetAtTime(l,e,.09),this.stereoMatrix.rl.gain.setTargetAtTime(l,e,.09)}if(this.reverbWetGain){const n=this.overdriveBoost?.46:Math.max(.18,.36-t*.14+s*.06);this.reverbWetGain.gain.setTargetAtTime(n,e,.1)}if(this.ambienceBus){const n=this.overdriveBoost?.42:.24+s*.08;this.ambienceBus.gain.setTargetAtTime(n,e,.14)}}connectWithOptionalPan(e,t){if(!this.ctx||Math.abs(t)<.02||typeof this.ctx.createStereoPanner!="function")return e;const s=this.ctx.createStereoPanner();return s.pan.value=Math.max(-.85,Math.min(.85,t)),e.connect(s),s}ensureContextActive(){return this.disposed||this.settings.muted||!this.ctx||this.ctx.state==="closed"?!1:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0)}playSfx(e,t=1,s=1,i=0){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const a=performance.now(),o=e==="sfx_rim_warning"?620:e==="sfx_meta_crackle"?190:28,n=this.lastSfxTime.get(e)??0;if(a-n<o)return;this.lastSfxTime.set(e,a),e==="sfx_rupture_pop"?this.playSubThump(.76*s,118):e==="sfx_boss_hit"?this.playSubThump(.95*s,96):e==="sfx_rim_shatter"?this.playSubThump(1,82):e==="sfx_pearl_pop"&&t<1.25?this.playSubThump(.46*s,134):e==="sfx_stitch_weld"?this.playSubThump(.36*s,142):e==="sfx_meta_crackle"&&this.triggerGlassHarpNote(1174.66*t,this.ctx.currentTime,.08*s,.22,i);const r=je[e];r&&this.loadBuffer(r).then(l=>{if(!l||!this.ctx||!this.sfxBus||this.disposed||this.settings.muted)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const h=this.ctx.createBufferSource();h.buffer=l;const c=e==="sfx_shred_combo"?.992+Math.random()*.016:.965+Math.random()*.07;h.playbackRate.value=Math.max(.55,Math.min(2.1,t*c));const u=this.ctx.createGain();u.gain.value=Math.max(.05,Math.min(1.4,s)),h.connect(u);const f=this.connectWithOptionalPan(u,i);f.connect(this.sfxBus);const m=_i[e]??.25;if(this.reverbInput&&m>.01){const v=this.ctx.createGain();v.gain.value=m,f.connect(v),v.connect(this.reverbInput)}h.start()})}playComboShred(e,t=0){const s=Math.max(0,Math.min(V.length-1,e-1)),i=Ri[s];if(this.playSfx("sfx_shred_combo",i,Math.min(1.12,.92+s*.03),t),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const a=V[s],o=this.ctx.currentTime;if(this.triggerGlassHarpNote(a,o,.22,.68,t),e>=2){const n=V[Math.min(V.length-1,s+2)];this.triggerGlassHarpNote(n,o+.042,.16,.72,t*.7+.18),this.playSubThump(.55,110)}if(e>=3&&(this.triggerGlassHarpNote(a*2,o+.082,.13,.85,t*.5-.22),this.playSubThump(.75,98)),e>=4){const n=V[Math.min(V.length-1,s+3)]*1.5;this.triggerGlassHarpNote(n,o+.125,.12,1.05,0),this.playSubThump(.95,86)}e>=5&&(this.triggerWarmBrassVoice(220,o,.12,.95,t*.3),this.triggerGlassHarpNote(1760,o+.16,.11,1.25,-t*.4))}playStitchHarmonic(e,t=0){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime;this.triggerGlassHarpNote(e?880:659.25,s,e?.17:.11,.55,t),e&&(this.triggerGlassHarpNote(1318.51,s+.048,.14,.78,t*.6),this.playSubThump(.62,108))}playOnboardingChime(e){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const t=this.ctx.currentTime,s=Math.max(0,Math.min(4,e));this.triggerGlassHarpNote(V[s],t,.16,.65,-.15),this.triggerGlassHarpNote(V[s+2],t+.065,.15,.8,.15),e>=3&&(this.triggerGlassHarpNote(V[5],t+.13,.16,1.05,0),this.triggerGlassHarpNote(V[7],t+.195,.13,1.25,0))}playZoneCascadeNote(e,t=0){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime,i=Math.max(0,Math.min(V.length-1,e)),a=V[i];this.triggerGlassHarpNote(a,s,.24,.95,t),this.triggerGlassHarpNote(a*1.5,s+.032,.16,1.05,t*.5),e>=3&&(this.triggerWarmBrassVoice(a*.25,s,.14,1.1,t*.3),this.triggerGlassHarpNote(a*2,s+.06,.15,1.2,-t*.4)),this.playSubThump(Math.min(1,.65+e*.08),Math.max(76,118-e*6))}playCryoShatter(e=0,t=1){const s=1+Math.min(.28,Math.max(0,t-1)*.055);if(this.playSfx("sfx_shred_combo",Math.min(2,1.56*s),.96,e),!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const i=this.ctx.currentTime,a=[1318.51,1760,2093,2637.02];for(let o=0;o<a.length;o++)this.triggerGlassHarpNote(a[o]*s,i+o*.02,.13,.55+o*.08,e+(o-1.5)*.16);this.playSubThump(.72,134)}playTitleArpeggio(e,t){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime,i=Math.max(0,Math.min(.999,(e+t*.65+1.4)/2.8)),a=Math.min(V.length-3,Math.floor(i*(V.length-2))),o=Math.max(-.75,Math.min(.75,e));this.triggerGlassHarpNote(V[a],s,.14,1.05,o),this.triggerGlassHarpNote(V[a+1],s+.055,.12,1.1,o*.6+.14),this.triggerGlassHarpNote(V[a+2],s+.115,.11,1.25,o*.4-.14)}playSutureChord(e=0,t=1){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime,i=1+Math.min(.24,Math.max(0,t-1)*.045);this.triggerWarmBrassVoice(220*i,s,.13,.92,e*.5),this.triggerWarmBrassVoice(329.63*i,s+.018,.11,.95,e*.5),this.triggerGlassHarpNote(880*i,s,.18,.85,e-.14),this.triggerGlassHarpNote(1108.73*i,s+.032,.15,.92,e+.14),this.triggerGlassHarpNote(1760*i,s+.064,.11,1.05,0),this.playSubThump(.74,114)}playBrinkChord(e=0){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const t=this.ctx.currentTime;this.triggerWarmBrassVoice(146.83,t,.16,1.1,e*.4),this.triggerWarmBrassVoice(220,t+.015,.14,1.12,e*.4),this.triggerWarmBrassVoice(293.66,t+.032,.12,1.15,0);const s=[587.33,880,1174.66,1479.98,1760];for(let i=0;i<s.length;i++)this.triggerGlassHarpNote(s[i],t+i*.032,.17,1.05,e*.5+(i-2)*.14);this.playSubThump(1,82)}playClutchChord(e=0,t=1){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const s=this.ctx.currentTime,i=1+Math.min(.22,Math.max(0,t-1)*.045);this.triggerWarmBrassVoice(146.83*i,s,.14,.85,e*.4),this.triggerWarmBrassVoice(220*i,s+.015,.12,.88,e*.4),this.triggerGlassHarpNote(587.33*i,s,.18,.75,e-.15),this.triggerGlassHarpNote(880*i,s+.038,.17,.82,e),this.triggerGlassHarpNote(1174.66*i,s+.078,.16,.92,e+.15),this.triggerGlassHarpNote(1318.51*i,s+.12,.13,1.05,0),this.playSubThump(.92,92)}playOverdriveSwell(){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const e=this.ctx.currentTime;this.triggerWarmBrassVoice(146.83,e,.16,1.45,-.25),this.triggerWarmBrassVoice(220,e+.03,.15,1.5,.25),this.triggerWarmBrassVoice(369.99,e+.06,.11,1.55,0);const t=[587.33,739.99,880,1174.66,1479.98];for(let s=0;s<t.length;s++)this.triggerGlassHarpNote(t[s],e+s*.045,.15,1.15,(s-2)*.18);this.playSubThump(1,84)}playTitleChime(e,t,s=.75){if(!this.ensureContextActive()||!this.ctx||!this.sfxBus)return;const i=this.ctx.currentTime,a=Math.max(0,Math.min(.999,(e+t*.65+1.4)/2.8)),o=Math.floor(a*V.length),n=V[o],r=Math.max(.05,Math.min(.18,.12*s));this.triggerGlassHarpNote(n,i,r,.92,Math.max(-.75,Math.min(.75,e))),s>.7&&this.triggerGlassHarpNote(n*2,i+.055,r*.45,.7,e*.5)}triggerWarmBrassVoice(e,t,s,i,a){if(!this.ctx||!this.sfxBus)return;const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(e,t);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(e*1.8,t),n.frequency.exponentialRampToValueAtTime(e*4.2,t+.14),n.frequency.exponentialRampToValueAtTime(e*1.4,t+i),n.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(s,t+.075),r.gain.exponentialRampToValueAtTime(1e-4,t+i),o.connect(n),n.connect(r);const l=this.connectWithOptionalPan(r,a);if(l.connect(this.sfxBus),this.reverbInput){const h=this.ctx.createGain();h.gain.value=.72,l.connect(h),h.connect(this.reverbInput)}o.start(t),o.stop(t+i+.04)}playSubThump(e=.8,t=112){if(!this.ensureContextActive()||!this.ctx||!this.subBassBus)return;const s=this.ctx.currentTime,i=Math.max(.05,Math.min(1,e))*.52,a=.18+e*.1,o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(t,s),o.frequency.exponentialRampToValueAtTime(36,s+.11);const n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(t*1.98,s),n.frequency.exponentialRampToValueAtTime(72,s+.09);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,s),r.gain.linearRampToValueAtTime(i,s+.006),r.gain.exponentialRampToValueAtTime(1e-4,s+a);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(i*.24,s+.005),l.gain.exponentialRampToValueAtTime(1e-4,s+a*.65),o.connect(r),r.connect(this.subBassBus),n.connect(l),l.connect(this.subBassBus),o.start(s),n.start(s),o.stop(s+a+.02),n.stop(s+a+.02)}triggerGlassHarpNote(e,t,s,i,a){if(!this.ctx||!this.sfxBus)return;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(s,t+.004),o.gain.exponentialRampToValueAtTime(1e-4,t+i);const n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(e,t),n.connect(o);const r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(e*2.756,t);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s*.28,t+.003),l.gain.exponentialRampToValueAtTime(1e-4,t+i*.36),r.connect(l);const h=this.connectWithOptionalPan(o,a);if(h.connect(this.sfxBus),l.connect(this.sfxBus),this.reverbInput){const c=this.ctx.createGain();c.gain.value=.85,h.connect(c),l.connect(c),c.connect(this.reverbInput)}n.start(t),r.start(t),n.stop(t+i+.03),r.stop(t+i*.4+.03)}playVo(e){if(this.disposed||this.settings.muted||!this.ctx||!this.voBus)return;const t=Ci[e];t&&this.loadBuffer(t).then(s=>{if(!s||!this.ctx||!this.voBus||this.disposed||this.settings.muted)return;const i=this.ctx.currentTime;if(this.activeVoSource){try{this.activeVoSource.stop(i)}catch{}this.activeVoSource=null}const a=this.ctx.createBufferSource();a.buffer=s,a.connect(this.voBus),this.musicDuckGain&&(this.musicDuckGain.gain.cancelScheduledValues(i),this.musicDuckGain.gain.setTargetAtTime(.62,i,.08)),a.onended=()=>{this.activeVoSource===a&&(this.activeVoSource=null,this.ctx&&this.musicDuckGain&&this.musicDuckGain.gain.setTargetAtTime(1,this.ctx.currentTime,.25))},this.activeVoSource=a,a.start(i)})}setDragHum(e,t,s){if(this.disposed||!this.ctx||!this.dragGain||!this.dragFilter)return;const i=this.ctx.currentTime;if(!e||this.settings.muted||this.ctx.state==="closed"){this.dragGain.gain.setTargetAtTime(0,i,.055);return}if(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.dragSource){const l=this.bufferCache.get(je.sfx_drag_glide);if(l){const h=this.ctx.createBufferSource();h.buffer=l,h.loop=!0,h.connect(this.dragFilter),h.start(i),this.dragSource=h}else{this.loadBuffer(je.sfx_drag_glide).then(h=>{if(!h||!this.ctx||!this.dragFilter||this.dragSource||this.disposed)return;const c=this.ctx.createBufferSource();c.buffer=h,c.loop=!0,c.connect(this.dragFilter),c.start(this.ctx.currentTime),this.dragSource=c});return}}const a=1-Math.max(0,Math.min(1,s/620)),o=230+a*1120,n=.8+a*.62+t*.24,r=Math.min(.36,.05+t*.28+a*.06);this.dragFilter.frequency.setTargetAtTime(o,i,.04),this.dragSource.playbackRate.setTargetAtTime(n,i,.04),this.dragGain.gain.setTargetAtTime(r,i,.04)}dispose(){this.disposed=!0,this.stopActAmbience();try{this.activeMusic?.source.stop()}catch{}try{this.activeVoSource?.stop()}catch{}try{this.dragSource?.stop()}catch{}this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}}class Pi{simWidth;simHeight;thick;thickNext;waveHeight;waveVel;surfactant;surfactantNext;packedTextureData;time=0;constructor(e=96,t=96){this.simWidth=e,this.simHeight=t;const s=e*t;this.thick=new Float32Array(s),this.thickNext=new Float32Array(s),this.waveHeight=new Float32Array(s),this.waveVel=new Float32Array(s),this.surfactant=new Float32Array(s),this.surfactantNext=new Float32Array(s),this.packedTextureData=new Float32Array(s*4),this.fillAmbient(0)}fillAmbient(e){const t=this.simWidth,s=this.simHeight;for(let i=0;i<s;i++){const a=i/(s-1)*2-1;for(let o=0;o<t;o++){const n=o/(t-1)*2-1,r=i*t+o,l=Math.hypot(n,a),h=Math.sin(n*3.2+e+Math.cos(a*2.7-e*.6))*105+Math.cos(a*3.8-e*.5+Math.sin(n*2.5))*75,c=Math.max(0,l-.65)*340,u=Math.max(130,Math.min(640,345+h+c));this.thick[r]=u,this.thickNext[r]=u,this.waveHeight[r]=0,this.waveVel[r]=0,this.surfactant[r]=0,this.surfactantNext[r]=0}}this.packOutput()}reset(e){this.time=0,this.fillAmbient(e.index*.73)}toGrid(e,t){const s=(e+1)*.5*(this.simWidth-1),i=(t+1)*.5*(this.simHeight-1);return{gx:Math.max(1,Math.min(this.simWidth-2,s)),gy:Math.max(1,Math.min(this.simHeight-2,i))}}applyStylusStroke(e,t,s,i,a,o){const{gx:n,gy:r}=this.toGrid(e,t),l=Math.hypot(s,i);if(l<5e-4)return;const h=s/l,c=i/l,u=Math.min(2.65,.9+l*24),f=9.2,m=this.simWidth,v=this.simHeight,d=Math.max(1,Math.floor(n-f)),p=Math.min(m-2,Math.ceil(n+f)),y=Math.max(1,Math.floor(r-f)),x=Math.min(v-2,Math.ceil(r+f));for(let b=y;b<=x;b++){const w=b-r,M=b*m;for(let S=d;S<=p;S++){const A=S-n,C=Math.hypot(A,w);if(C>=f)continue;const _=Math.pow(1-C/f,1.55),E=(A*h+w*c)/(C+.55),O=M+S;if(E>.06){const P=_*E*112*a*u;this.thick[O]=Math.min(685,this.thick[O]+P),this.waveVel[O]+=_*1.18*a}else{const P=E<-.25?1.35:.85,F=_*(.65+Math.abs(E)*.95)*P*215*o*u;this.thick[O]=Math.max(4,this.thick[O]-F),this.waveVel[O]-=_*.88}}}}applyPearlWave(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(4.5,s*this.simWidth*.5),r=this.simWidth,l=this.simHeight,h=Math.max(1,Math.floor(a-n)),c=Math.min(r-2,Math.ceil(a+n)),u=Math.max(1,Math.floor(o-n)),f=Math.min(l-2,Math.ceil(o+n));for(let m=u;m<=f;m++){const v=m*r;for(let d=h;d<=c;d++){const p=Math.hypot(d-a,m-o);if(p>=n)continue;const y=p/n,x=v+d,b=Math.exp(-Math.pow((y-.58)/.21,2)),w=Math.pow(1-y,1.8);this.thick[x]=Math.min(690,this.thick[x]+(b*220+w*165)*i),this.surfactant[x]=Math.min(1,this.surfactant[x]+(w*.95+b*.45)*i),this.waveVel[x]+=(b*2.35-w*.85)*i}}}applyHoleVoid(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(2.5,s*this.simWidth*.5),r=i?5.4:2.8,l=n+r,h=this.simWidth,c=this.simHeight,u=Math.max(1,Math.floor(a-l)),f=Math.min(h-2,Math.ceil(a+l)),m=Math.max(1,Math.floor(o-l)),v=Math.min(c-2,Math.ceil(o+l));for(let d=m;d<=v;d++){const p=d*h;for(let y=u;y<=f;y++){const x=Math.hypot(y-a,d-o);if(x>=l)continue;const b=p+y;if(x<n)this.thick[b]=i?0:Math.min(this.thick[b],13),this.waveHeight[b]*=.35;else if(i){const w=1-(x-n)/r;this.thick[b]=Math.min(685,Math.max(this.thick[b],130+w*235)),this.waveVel[b]+=w*.95}}}}applyHealPatch(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(3.8,s*this.simWidth*.5),r=this.simWidth,l=this.simHeight,h=Math.max(1,Math.floor(a-n)),c=Math.min(r-2,Math.ceil(a+n)),u=Math.max(1,Math.floor(o-n)),f=Math.min(l-2,Math.ceil(o+n));for(let m=u;m<=f;m++){const v=m*r;for(let d=h;d<=c;d++){const p=Math.hypot(d-a,m-o);if(p>=n)continue;const y=p/n,x=Math.pow(1-y,1.25),b=Math.exp(-Math.pow((y-.62)/.22,2)),w=v+d;this.thick[w]=Math.min(670,Math.max(this.thick[w]+i*x,285*x)),this.waveVel[w]+=x*1.1+b*1.55}}}applyLeechDrain(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(2.5,s*this.simWidth*.5),r=this.simWidth,l=this.simHeight,h=Math.max(1,Math.floor(a-n)),c=Math.min(r-2,Math.ceil(a+n)),u=Math.max(1,Math.floor(o-n)),f=Math.min(l-2,Math.ceil(o+n));for(let m=u;m<=f;m++){const v=m*r;for(let d=h;d<=c;d++){const p=Math.hypot(d-a,m-o);if(p>=n)continue;const y=1-p/n,x=v+d;this.thick[x]=Math.max(6,this.thick[x]-i*y),this.waveVel[x]-=y*.18}}}step(e,t){const s=Math.min(.033,Math.max(.001,e));this.time+=s;const i=this.simWidth,a=this.simHeight,o=t.gravitySlope.x,n=t.gravitySlope.y,r=.095*(s/.016),l=.3,h=Math.pow(.962,s/.016),c=Math.pow(.94,s/.016);for(let m=1;m<a-1;m++){const v=m*i,d=m/(a-1)*2-1;for(let p=1;p<i-1;p++){const y=v+p,x=p/(i-1)*2-1,b=this.thick[y],w=this.thick[y-1],M=this.thick[y+1],S=this.thick[y-i],A=this.thick[y+i],C=(this.surfactant[y+1]-this.surfactant[y-1])*.5,_=(this.surfactant[y+i]-this.surfactant[y-i])*.5,E=(M-w)*(C*44-o*1.45)*s,O=(A-S)*(_*44-n*1.45)*s,P=(w+M+S+A)*.25-b;let F=b+P*r+E+O;if(Math.hypot(x,d)>.78)F+=(490-F)*.018;else{const be=t.index>=21?-2.2:.45;F+=be*s}b<1.5&&(F=Math.min(F,3)),this.thickNext[y]=Math.max(0,Math.min(700,F));const he=(this.waveHeight[y-1]+this.waveHeight[y+1]+this.waveHeight[y-i]+this.waveHeight[y+i])*.25-this.waveHeight[y];this.waveVel[y]=(this.waveVel[y]+he*l*(s/.016))*h;const _e=(this.surfactant[y-1]+this.surfactant[y+1]+this.surfactant[y-i]+this.surfactant[y+i])*.25;this.surfactantNext[y]=(this.surfactant[y]+(_e-this.surfactant[y])*.22)*c}}for(const m of t.features)if(m.kind==="molten_vent")this.applyLeechDrain(m.x,m.y,m.radius*.75,28*s);else if(m.kind==="frost_vent")this.applyHealPatch(m.x,m.y,m.radius*.7,24*s);else if(m.kind==="rotating_arm"){const v=this.time*(m.speed??.6)+(m.phase??0),d=Math.cos(v)*m.radius*.75,p=Math.sin(v)*m.radius*.75;this.applyStylusStroke(d,p,-Math.sin(v)*.04,Math.cos(v)*.04,.55,.18)}for(let m=1;m<a-1;m++){const v=m*i;for(let d=1;d<i-1;d++){const p=v+d;this.waveHeight[p]=Math.max(-1.85,Math.min(1.85,this.waveHeight[p]+this.waveVel[p]*.38))}}for(let m=0;m<i;m++)this.thickNext[m]=520,this.thickNext[(a-1)*i+m]=520,this.waveHeight[m]=0,this.waveHeight[(a-1)*i+m]=0;for(let m=0;m<a;m++)this.thickNext[m*i]=520,this.thickNext[m*i+i-1]=520,this.waveHeight[m*i]=0,this.waveHeight[m*i+i-1]=0;const u=this.thick;this.thick=this.thickNext,this.thickNext=u;const f=this.surfactant;this.surfactant=this.surfactantNext,this.surfactantNext=f,this.packOutput()}packOutput(){const e=this.simWidth*this.simHeight,t=this.packedTextureData;for(let s=0;s<e;s++){const i=this.thick[s],a=s*4;t[a]=i/700,t[a+1]=this.waveHeight[s]*.5+.5,t[a+2]=Math.min(1,this.surfactant[s]),t[a+3]=i<20?0:1}}sampleThicknessNm(e,t){const{gx:s,gy:i}=this.toGrid(e,t),a=Math.floor(s),o=Math.floor(i),n=s-a,r=i-o,l=this.simWidth,h=o*l+a,c=this.thick[h]*(1-n)+this.thick[h+1]*n,u=this.thick[h+l]*(1-n)+this.thick[h+l+1]*n;return c*(1-r)+u*r}applyWaveRipple(e,t,s,i){const{gx:a,gy:o}=this.toGrid(e,t),n=Math.max(2,s*this.simWidth*.5),r=this.simWidth,l=this.simHeight,h=Math.max(1,Math.floor(a-n)),c=Math.min(r-2,Math.ceil(a+n)),u=Math.max(1,Math.floor(o-n)),f=Math.min(l-2,Math.ceil(o+n));for(let m=u;m<=f;m++){const v=m*r;for(let d=h;d<=c;d++){const p=Math.hypot(d-a,m-o);if(p>=n)continue;const y=p/n,x=Math.pow(1-y,1.6);this.waveVel[v+d]+=i*x}}}sampleWaveHeight(e,t){const{gx:s,gy:i}=this.toGrid(e,t),a=Math.floor(s),o=Math.floor(i),n=s-a,r=i-o,l=this.simWidth,h=o*l+a,c=this.waveHeight[h]*(1-n)+this.waveHeight[h+1]*n,u=this.waveHeight[h+l]*(1-n)+this.waveHeight[h+l+1]*n;return c*(1-r)+u*r}sampleWaveSlope(e,t){const i=(this.sampleWaveHeight(e+.035,t)-this.sampleWaveHeight(e-.035,t))/.07,a=(this.sampleWaveHeight(e,t+.035)-this.sampleWaveHeight(e,t-.035))/(2*.035);return{x:i,y:a}}sampleGradient(e,t){const i=(this.sampleThicknessNm(e+.03,t)-this.sampleThicknessNm(e-.03,t))/.06,a=(this.sampleThicknessNm(e,t+.03)-this.sampleThicknessNm(e,t-.03))/(2*.03);return{x:i,y:a}}getThicknessData(){return this.packedTextureData}getVelocityData(){return this.waveVel}}const Ei={tearExpandScale:1,stitchLightningDamage:0,pearlDoubleWave:!1,crestPushPower:1,causticBurnDps:0,prismRicochetCount:0,pinGravityPull:0,shredScoreMultiplier:1,silverDrainResist:0,shredPearlRefill:.28,stitchRadiusBonus:0,metaDurationSec:1.8,dewExplodeRadius:0,wakeDrainEfficiency:1,emeraldSlowBoost:0,stitchHealAmount:140,pearlRadiusScale:1,maxPearls:3,rimGraceShield:!1,rimShredRadiusBonus:0,thermalShield:!1,goldWaveSpeedBonus:0,bossDamageBonus:0,zeroPointSurge:!1},As=[{id:"suture_harmony",name:"SUTURE HARMONY",bonusLabel:"+35% WELD & SUTURE",scoreMult:1.35,members:["reagent_tesla_filament","reagent_copper_resonance","reagent_needle_stitch","reagent_zero_point","reagent_mercury_crests"]},{id:"solar_overload",name:"SOLAR OVERLOAD",bonusLabel:"+35% SOLAR & DEW",scoreMult:1.35,members:["reagent_solar_caustic","reagent_gilded_wake","reagent_thermal_balance","reagent_volatile_dew","reagent_refraction_lens"]},{id:"prism_synergy",name:"PRISM SYNERGY",bonusLabel:"+40% ZONE & CHAIN",scoreMult:1.4,members:["reagent_bipolar_surfactant","reagent_prism_split","reagent_pearl_cascade","reagent_harmonic_echo","reagent_void_siphon"]},{id:"gravity_well",name:"GRAVITY WELL",bonusLabel:"+35% RIM & BOSS",scoreMult:1.35,members:["reagent_cryo_glycerin","reagent_magnetic_pins","reagent_catenoid_flux","reagent_obsidian_edge","reagent_quantum_rim"]},{id:"aegis_alchemy",name:"AEGIS ALCHEMY",bonusLabel:"+30% CLUTCH & HEAL",scoreMult:1.3,members:["reagent_silver_armor","reagent_amber_viscosity","reagent_meniscus_shield","reagent_capillary_surge"]}];function ie(g){if(g.length<2)return[];const e=new Set(g),t=[];for(const s of As){let i=0;for(const a of s.members)e.has(a)&&(i+=1);i>=2&&t.push({id:s.id,name:s.name,bonusLabel:s.bonusLabel,scoreMult:s.scoreMult})}return t}function Ii(g){if(g.length===0)return[];const e=new Set(g),t=new Set;for(const s of As){let i=0;for(const a of s.members)e.has(a)&&(i+=1);if(i===1)for(const a of s.members)e.has(a)||t.add(a)}return Array.from(t)}function pt(g){const e={...Ei};for(const s of g){const a=_t(s).modifiers;a.tearExpandScale!==void 0&&(e.tearExpandScale*=a.tearExpandScale),a.stitchLightningDamage!==void 0&&(e.stitchLightningDamage+=a.stitchLightningDamage),a.pearlDoubleWave&&(e.pearlDoubleWave=!0),a.crestPushPower!==void 0&&(e.crestPushPower*=a.crestPushPower),a.causticBurnDps!==void 0&&(e.causticBurnDps+=a.causticBurnDps),a.prismRicochetCount!==void 0&&(e.prismRicochetCount+=a.prismRicochetCount),a.pinGravityPull!==void 0&&(e.pinGravityPull+=a.pinGravityPull),a.shredScoreMultiplier!==void 0&&(e.shredScoreMultiplier*=a.shredScoreMultiplier),a.silverDrainResist!==void 0&&(e.silverDrainResist=Math.min(.8,e.silverDrainResist+a.silverDrainResist)),a.shredPearlRefill!==void 0&&(e.shredPearlRefill+=a.shredPearlRefill),a.stitchRadiusBonus!==void 0&&(e.stitchRadiusBonus+=a.stitchRadiusBonus),a.metaFlashBonusSec!==void 0&&(e.metaDurationSec+=a.metaFlashBonusSec),a.dewExplodeRadius!==void 0&&(e.dewExplodeRadius=Math.max(e.dewExplodeRadius,a.dewExplodeRadius)),a.wakeDrainEfficiency!==void 0&&(e.wakeDrainEfficiency*=a.wakeDrainEfficiency),a.emeraldSlowBoost!==void 0&&(e.emeraldSlowBoost=Math.min(.65,e.emeraldSlowBoost+a.emeraldSlowBoost)),a.stitchHealAmount!==void 0&&(e.stitchHealAmount+=a.stitchHealAmount),a.pearlRadiusScale!==void 0&&(e.pearlRadiusScale*=a.pearlRadiusScale),a.pearlMaxChargesBonus!==void 0&&(e.maxPearls+=a.pearlMaxChargesBonus),a.rimGraceShield&&(e.rimGraceShield=!0),a.rimShredRadiusBonus!==void 0&&(e.rimShredRadiusBonus+=a.rimShredRadiusBonus),a.thermalShield&&(e.thermalShield=!0),a.goldWaveSpeedBonus!==void 0&&(e.goldWaveSpeedBonus+=a.goldWaveSpeedBonus),a.bossDamageBonus!==void 0&&(e.bossDamageBonus+=a.bossDamageBonus),a.zeroPointSurge&&(e.zeroPointSurge=!0)}const t=ie(g);for(const s of t)s.id==="suture_harmony"?(e.stitchRadiusBonus+=.12,e.shredScoreMultiplier*=1.12):s.id==="solar_overload"?(e.shredPearlRefill+=.08,e.shredScoreMultiplier*=1.12):s.id==="prism_synergy"?e.shredScoreMultiplier*=1.18:s.id==="gravity_well"?(e.bossDamageBonus+=.22,e.rimShredRadiusBonus+=.08):s.id==="aegis_alchemy"&&(e.stitchHealAmount+=35,e.shredScoreMultiplier*=1.1);return e.tearExpandScale=Math.max(.32,e.tearExpandScale),e}function Li(g,e,t,s,i){let a=1;return(g>=s*.85||e>=i)&&(a=2),(g>=s&&e>=i||g>=s*1.35&&t&&e>=2)&&(a=3),a}const Cs="newton_black_save_v1";function Di(g,e){if(e.chamberInAct===1||e.index<=g.highestUnlockedIndex||g.chambers[e.id]?.cleared)return!0;const t=K[e.index-2];return!!(t&&g.chambers[t.id]?.cleared)}function ft(){return{version:1,highestUnlockedIndex:1,essences:0,chambers:{},unlockedThemes:["theme_copper_atelier"],activeTheme:"theme_copper_atelier",endlessBestScore:0,endlessBestWave:0,dailyRecords:{},qualityPreference:"auto",audio:{masterVolume:.85,musicVolume:.72,sfxVolume:.9,voVolume:.85,muted:!1},onboardingCompleted:!1,hapticsEnabled:!0}}function Bi(){try{const g=window.localStorage.getItem(Cs);if(!g)return ft();const e=JSON.parse(g),t=ft();return{...t,...e,audio:{...t.audio,...e.audio??{}},chambers:{...e.chambers??{}},unlockedThemes:Array.isArray(e.unlockedThemes)&&e.unlockedThemes.length>0?e.unlockedThemes:t.unlockedThemes,dailyRecords:{...e.dailyRecords??{}}}}catch{return ft()}}function te(g){try{window.localStorage.setItem(Cs,JSON.stringify(g))}catch{}}function Oi(g,e){const t={...g,audio:{...g.audio,...e}};return te(t),t}function Hi(g,e){const t={...g,qualityPreference:e};return te(t),t}function it(g,e){return Math.max(0,Math.round(g.dailyRecords[e]??0))}function jt(g,e,t){const s=Math.max(0,Math.round(t)),i=it(g,e),a=s>i,o=Math.max(i,s),n={...g,dailyRecords:{...g.dailyRecords,[e]:o}};return te(n),{save:n,bestScore:o,isNewBest:a}}const de="nb-20261227-002";function I(g,e,t){return Math.max(e,Math.min(t,g))}function xe(g,e,t,s,i,a){const o=t-g,n=s-e,r=o*o+n*n;if(r<1e-6)return Math.hypot(i-g,a-e);const l=I(((i-g)*o+(a-e)*n)/r,0,1),h=g+l*o,c=e+l*n;return Math.hypot(i-h,a-c)}function Ni(g){let e=g>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ye(){const g=new Date,e=g.getFullYear(),t=String(g.getMonth()+1).padStart(2,"0"),s=String(g.getDate()).padStart(2,"0");return`${e}-${t}-${s}`}function Gi(g){let e=2166136261;for(let t=0;t<g.length;t++)e^=g.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}class Fi{renderer;audio;mountEl;fluid=new Pi(96,96);save;phase="title";previousMenuPhase="title";mode="campaign";chamber=K[0];act=j[0];activeReagents=[];draftChoices=[];stats=pt([]);previewThemeId=null;previewActIndex=null;holes=[];enemies=[];dews=[];boss=null;bossTelegraphed=!1;bossInvulnTimer=0;bossDamageIcd=0;stitches=[];stitchMeta=new Map;pulses=[];callouts=[];delayedWaves=[];microPearls=[];twinDropTrackers=[];enemyTelegraphed=new Set;nextEntityId=1;simTime=0;score=0;chain=0;shredStreak=0;chainDecayTimer=0;bestChainInRun=0;timeRemaining=65;pearls=3;pearlCharge=0;rimShields=3;maxRimShields=3;rimIntegrity=1;rimDanger=0;rimBreachCooldown=0;rimGraceUsed=!1;zeroPopBonus=!0;shredsTotal=0;stitchesTotal=0;clutchWeldsTotal=0;earnedStars=0;earnedEssences=0;resonance=0;overdriveActive=!1;overdriveTimer=0;resonanceIdleTimer=0;zoneCascadeQueue=[];zoneCascadeStep=0;zoneCascadeTimer=0;titleChimeDist=0;packWaveCounter=0;focalSpot=null;actMechanicTimer=0;monsoonRings=[];frozenEnemies=new Map;desertWindActive=!1;desertWindDir={x:1,y:0};desertWindTimer=3.2;spawnTimer=.6;dewSpawnTimer=2;hitstopTimer=0;hitstopFlash=0;shakeAmount=0;cameraPunch=0;cameraZoom=0;chainBloom=0;tiltRecoil={x:0,y:0};parallaxFocus={x:0,y:0};wakeCarveCooldown=0;dragCarveDist=0;moltenSpawnCooldown=0;lastSnapPopCalloutTime=-9;crescendoTriggered=!1;endlessWave=1;rng=Math.random;activeDailyKey=Ye();activeDailyTwist="";dailyNewBest=!1;pendingNextChamberId=null;bossPhaseBanner="";bossPhaseBannerTimer=0;titleAmbientPulseTimer=1.4;onboarding={active:!1,step:4,stepProgress:0,promptTitle:"",promptHint:""};onboardingDragDist=0;onboardingPulseTimer=0;onboardingGuidePhase=0;pointerDown=!1;activePointerId=null;pointerDownTime=0;lastMoveTime=0;pointerDownPos={x:0,y:0};pointerPos={x:0,y:0};pointerVel={x:0,y:0};pointerTravel=0;dragDidStitch=!1;dragDidCarve=!1;lastCarvePos={x:9,y:9};welcomeVoPlayed=!1;announcedActs=new Set;listeners=new Set;hudDirty=!0;hudEmitAccum=0;boundOnPointerDown;boundOnPointerMove;boundOnPointerUp;boundOnKeyDown;constructor(e,t,s){this.renderer=e,this.audio=t,this.mountEl=s,this.save=Bi(),this.audio.applySettings(this.save.audio),this.renderer.getQualityGovernor().setPreference(this.save.qualityPreference),this.boundOnPointerDown=i=>this.handlePointerDown(i),this.boundOnPointerMove=i=>this.handlePointerMove(i),this.boundOnPointerUp=i=>this.handlePointerUp(i),this.boundOnKeyDown=i=>this.handleKeyDown(i)}async start(){await this.renderer.init(this.mountEl),this.renderer.applyTheme(ee[this.save.activeTheme]),this.renderer.setChamberGeometry(this.chamber),this.fluid.reset(this.chamber),this.mountEl.addEventListener("pointerdown",this.boundOnPointerDown,{passive:!1}),window.addEventListener("pointermove",this.boundOnPointerMove,{passive:!1}),window.addEventListener("pointerup",this.boundOnPointerUp),window.addEventListener("pointercancel",this.boundOnPointerUp),window.addEventListener("keydown",this.boundOnKeyDown),this.installDiagnosticHandle(),this.audio.playMusic("bgm_title"),this.setActAmbienceAudio(1),this.notifyUI()}onHudChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notifyUI(){this.hudDirty=!1;for(const e of this.listeners)e()}playSfxSpatial(e,t=1,s=1,i=0){this.audio instanceof q?this.audio.playSfx(e,t,s,i):this.audio.playSfx(e,t,s)}playComboAudio(e,t){this.audio instanceof q?this.audio.playComboShred(e,t):this.audio.playSfx("sfx_shred_combo",.96+e*.08,.95)}playStitchAudio(e,t,s){this.playSfxSpatial("sfx_stitch_weld",1+Math.min(.28,t),.96,s),this.audio instanceof q&&this.audio.playStitchHarmonic(e,s)}playSubThumpAudio(e,t=108){this.audio instanceof q&&this.audio.playSubThump(e,t)}playOnboardingAudio(e){this.audio instanceof q?this.audio.playOnboardingChime(e):this.audio.playSfx("sfx_ui_blade",1.2+e*.08,.85)}playClutchAudio(e){this.audio instanceof q?this.audio.playClutchChord(e,Math.max(1,this.chain)):this.audio.playSfx("sfx_stitch_weld",1.25,1)}playBrinkAudio(e){this.audio instanceof q?this.audio.playBrinkChord(e):this.audio.playSfx("sfx_stitch_weld",1.4,1)}playSutureAudio(e){this.audio instanceof q?this.audio.playSutureChord(e,Math.max(1,this.chain)):this.audio.playSfx("sfx_stitch_weld",1.35,1)}playOverdriveAudio(){this.audio instanceof q?this.audio.playOverdriveSwell():this.audio.playSfx("sfx_pearl_pop",1.2,1)}playTitleChimeAudio(e,t,s=.75){this.audio instanceof q&&this.audio.playTitleChime(e,t,s)}playTitleArpeggioAudio(e,t){this.audio instanceof q&&this.audio.playTitleArpeggio(e,t)}playZoneCascadeAudio(e,t){this.audio instanceof q?this.audio.playZoneCascadeNote(e,t):this.audio.playSfx("sfx_shred_combo",1+e*.14,1)}playCryoShatterAudio(e){this.audio instanceof q?this.audio.playCryoShatter(e,Math.max(1,this.chain)):this.audio.playSfx("sfx_shred_combo",1.6,.95)}setComboAudioIntensity(e,t){this.audio instanceof q&&this.audio.setComboIntensity(e,t)}setActAmbienceAudio(e){this.audio instanceof q&&this.audio.setActAmbience(e)}getRenderer(){return this.renderer}getSave(){return this.save}getMode(){return this.mode}getDailyDateKey(){return Ye()}getDailyBestScore(){return it(this.save,this.activeDailyKey)}getCallouts(){return this.callouts}getHud(){const e=this.renderer.getQualityGovernor();return{phase:this.phase,mode:this.mode,chamber:this.chamber,act:this.act,score:Math.round(this.score),chain:this.chain,bestChainInRun:this.bestChainInRun,timeRemaining:Math.max(0,this.timeRemaining),pearls:this.pearls,maxPearls:this.stats.maxPearls,pearlCharge:this.pearlCharge,rimIntegrity:this.rimIntegrity,rimDanger:this.rimDanger,activeReagents:[...this.activeReagents],draftChoices:[...this.draftChoices],boss:this.boss?{name:this.boss.def.name,title:this.boss.def.title,hp:Math.max(0,Math.round(this.boss.hp)),maxHp:this.boss.maxHp,phase:this.boss.phaseIndex+1,phaseLabel:this.boss.def.phases[this.boss.phaseIndex].label}:null,onboarding:{...this.onboarding},endlessWave:this.endlessWave,fps:e.fps,qualityTier:e.tier,earnedStars:this.earnedStars,earnedEssences:this.earnedEssences,zeroPopBonus:this.zeroPopBonus,shredsTotal:this.shredsTotal,stitchesTotal:this.stitchesTotal,soundMuted:this.save.audio.muted,resonance:this.resonance,overdriveActive:this.overdriveActive,zoneActive:this.overdriveActive,feverProgress:this.resonance,actIndex:this.previewActIndex??(this.phase==="title"||this.phase==="atelier"?1:this.act.number),cascadeMultiplier:this.chain>0?Math.pow(2,Math.min(5,this.chain-1)):1,clutchWelds:this.clutchWeldsTotal,clutchWeldsTotal:this.clutchWeldsTotal,chainBloom:this.chainBloom,activeSynergies:ie(this.activeReagents).map(t=>t.name),bossPhaseBanner:this.bossPhaseBanner||void 0,dailyTwist:this.mode==="daily"&&this.activeDailyTwist?this.activeDailyTwist:void 0,dailyTwistLabel:this.mode==="daily"&&this.activeDailyTwist?this.activeDailyTwist:void 0,dailyBestScore:this.mode==="daily"?Math.max(it(this.save,this.activeDailyKey),Math.round(this.score)):it(this.save,Ye()),dailyNewBest:this.mode==="daily"&&this.dailyNewBest?!0:void 0}}continueCampaign(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade");const e=I(this.save.highestUnlockedIndex,1,K.length),t=K[e-1]??K[0];this.startCampaignChamber(t.id)}startCampaignChamber(e){this.audio.unlock(),this.mode="campaign",this.rng=Math.random;const t=Kt(e),s=t.actId!==this.chamber.actId||this.phase==="title"||this.phase==="atlas";(s||t.chamberInAct===1)&&(this.activeReagents=[]),this.loadChamber(t,s)}startEndless(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.mode="endless",this.endlessWave=1,this.activeReagents=[],this.rng=Math.random;const e=this.buildEndlessChamber(1);this.loadChamber(e,!0)}startDaily(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.mode="daily",this.activeDailyKey=Ye(),this.rng=Ni(Gi(this.activeDailyKey));const e=Te.filter(i=>i.rarity!=="common"),t=e[Math.floor(this.rng()*e.length)]??Te[0];this.activeReagents=[t.id];const s=this.buildDailyChamber(this.activeDailyKey);this.loadChamber(s,!0)}buildEndlessChamber(e){const t=(e-1)%j.length,s=j[t],i=["Solar Conservatory","Monsoon Observatory","Borealis Sanctuary","Vermilion Mirage","Solar Eclipse"],a=["circle","hex","crown","catenoid","crucible"],o=e>=6&&e%2===0?"split":a[t],n=e%5===0,r=Object.keys(rt),l=n?r[(Math.floor(e/5)-1)%r.length]:void 0,h=[];t===0?h.push({kind:"sunbeam",x:0,y:.14,radius:.23}):t===1?h.push({kind:"twin_drop",x:0,y:.08,radius:.18,speed:Math.max(2.6,4-e*.08)}):t===2?(h.push({kind:"frost_vent",x:-.36,y:-.24,radius:.21}),h.push({kind:"molten_vent",x:.36,y:.24,radius:.19})):t===3?(h.push({kind:"molten_vent",x:.32,y:-.24,radius:.2}),h.push({kind:"sunbeam",x:-.24,y:.2,radius:.21})):h.push({kind:"rotating_arm",x:0,y:0,radius:.58,speed:.65+e*.04}),e>=2&&(h.push({kind:"pin",x:-.36,y:.22,radius:.08}),h.push({kind:"pin",x:.36,y:-.22,radius:.08})),e>=6&&t!==4&&h.push({kind:"rotating_arm",x:0,y:0,radius:.56,speed:.62+e*.03});const c=e===1?["capillary_spider","meniscus_leech"]:e<=3?["capillary_spider","meniscus_leech","prism_sentinel"]:["capillary_spider","meniscus_leech","prism_sentinel","thermal_mite","rival_skimmer"],u=n?5:Math.floor((e-1)/j.length)%4+1,f=i[t];return{id:`c${t+1}_${u}`,actId:s.id,index:Math.min(25,e),chamberInAct:u,name:n?`Wave ${e} · ${f} Boss`:`Wave ${e} · ${f}`,subtitle:n?"Vanquish the sovereign guardian to ascend.":"Journey across all five worlds with stacking synergies.",frameShape:o,durationSec:n?160:50+Math.min(26,e*2),gravitySlope:t===3||e>=4?{x:Math.sin(e*1.1)*.18,y:-.15}:{x:0,y:0},catenoidCurvature:t===3?Math.min(.48,.24+e*.03):Math.min(.42,e*.04),features:h,enemyMix:c,spawnIntervalSec:n?Math.max(2.1,2.9-e*.05):Math.max(1.2,2.45-e*.11),maxEnemies:n?Math.min(10,6+Math.floor(e/3)):Math.min(16,6+e),parScore:5500+e*2800,parChain:Math.min(8,3+Math.floor(e/2)),bossId:l,essenceReward:140+e*45}}buildDailyChamber(e){const t=Math.floor(this.rng()*j.length),s=j[t],i=[{twist:"SOLAR BLITZ",desc:"Sunbeam scorch focal spot and swift hunter packs.",shape:"circle",gravitySlope:{x:.06,y:-.06},catenoidCurvature:.14,spawnIntervalSec:1.58,maxEnemies:12,features:[{kind:"sunbeam",x:.14,y:-.1,radius:.24},{kind:"pin",x:-.36,y:.22,radius:.08},{kind:"pin",x:.36,y:-.22,radius:.08}]},{twist:"MONSOON TEMPEST",desc:"Raindrop shock rings and twin capillary drops.",shape:"hex",gravitySlope:{x:-.1,y:-.12},catenoidCurvature:.18,spawnIntervalSec:1.72,maxEnemies:11,features:[{kind:"twin_drop",x:0,y:.08,radius:.19,speed:3.4},{kind:"sunbeam",x:-.26,y:-.16,radius:.22},{kind:"pin",x:.34,y:.22,radius:.08}]},{twist:"BOREALIS GLASS",desc:"Cryo-freeze pockets and brittle thermal vents.",shape:"crown",gravitySlope:{x:0,y:-.1},catenoidCurvature:.22,spawnIntervalSec:1.78,maxEnemies:11,features:[{kind:"frost_vent",x:-.35,y:.24,radius:.22},{kind:"molten_vent",x:.35,y:-.24,radius:.2},{kind:"frost_vent",x:.08,y:.32,radius:.19}]},{twist:"MIRAGE GALE",desc:"Curved catenoid dome and shifting desert gusts.",shape:"catenoid",gravitySlope:{x:.22,y:-.16},catenoidCurvature:.38,spawnIntervalSec:1.7,maxEnemies:11,features:[{kind:"molten_vent",x:-.32,y:-.2,radius:.21},{kind:"sunbeam",x:.28,y:.18,radius:.22},{kind:"rotating_arm",x:0,y:0,radius:.56,speed:.68}]},{twist:"ECLIPSE ABYSS",desc:"Orbital event horizon and sweeping shadow arm.",shape:"crucible",gravitySlope:{x:-.12,y:.12},catenoidCurvature:.28,spawnIntervalSec:1.64,maxEnemies:12,features:[{kind:"rotating_arm",x:0,y:0,radius:.58,speed:-.74},{kind:"frost_vent",x:-.34,y:.24,radius:.2},{kind:"molten_vent",x:.34,y:-.24,radius:.2}]}],a=i[t]??i[0];return this.activeDailyTwist=a.twist,{id:`c${t+1}_3`,actId:s.id,index:t*5+3,chamberInAct:3,name:`Daily · ${a.twist}`,subtitle:`${e} · ${a.desc}`,frameShape:a.shape,durationSec:75,gravitySlope:a.gravitySlope,catenoidCurvature:a.catenoidCurvature,features:a.features,enemyMix:["capillary_spider","meniscus_leech","prism_sentinel","thermal_mite","rival_skimmer"],spawnIntervalSec:a.spawnIntervalSec,maxEnemies:a.maxEnemies,parScore:18500,parChain:6,essenceReward:400}}loadChamber(e,t){if(this.chamber=e,this.act=ki(e.actId),this.stats=pt(this.activeReagents),this.previewThemeId=null,this.previewActIndex=null,this.holes=[],this.enemies=[],this.dews=[],this.stitches=[],this.stitchMeta.clear(),this.pulses=[],this.callouts=[],this.delayedWaves=[],this.microPearls=[],this.enemyTelegraphed.clear(),this.bossTelegraphed=!1,this.bossInvulnTimer=0,this.bossDamageIcd=0,this.bossPhaseBanner="",this.bossPhaseBannerTimer=0,this.dailyNewBest=!1,this.mode!=="daily"&&(this.activeDailyTwist=""),this.twinDropTrackers=e.features.filter(s=>s.kind==="twin_drop").map(s=>({feature:s,timer:(s.speed??4)*.65})),this.simTime=0,(this.mode!=="endless"||this.endlessWave===1)&&(this.score=0),this.chain=0,this.shredStreak=0,this.chainDecayTimer=0,this.bestChainInRun=0,this.timeRemaining=e.durationSec,this.pearls=this.stats.maxPearls,this.pearlCharge=0,this.rimShields=this.maxRimShields,this.rimIntegrity=1,this.rimDanger=0,this.rimBreachCooldown=0,this.rimGraceUsed=!1,this.zeroPopBonus=!0,this.lastSnapPopCalloutTime=-9,this.shredsTotal=0,this.stitchesTotal=0,this.clutchWeldsTotal=0,this.resonance=0,this.overdriveActive=!1,this.overdriveTimer=0,this.resonanceIdleTimer=0,this.zoneCascadeQueue=[],this.zoneCascadeStep=0,this.zoneCascadeTimer=0,this.packWaveCounter=0,this.focalSpot=this.act.number===1?{x:0,y:0,radius:.24}:this.act.number===5?{x:0,y:0,radius:.28}:null,this.actMechanicTimer=1.4,this.monsoonRings=[],this.frozenEnemies.clear(),this.desertWindActive=!1,this.desertWindDir={x:1,y:0},this.desertWindTimer=3.2,this.earnedStars=0,this.earnedEssences=0,this.spawnTimer=e.guidedOnboarding?1.8:.55,this.dewSpawnTimer=1.9,this.hitstopTimer=0,this.hitstopFlash=0,this.shakeAmount=0,this.cameraPunch=0,this.cameraZoom=0,this.chainBloom=0,this.tiltRecoil={x:0,y:0},this.parallaxFocus={x:0,y:0},this.wakeCarveCooldown=0,this.dragCarveDist=0,this.moltenSpawnCooldown=0,this.crescendoTriggered=!1,this.pendingNextChamberId=null,e.bossId){const s=rt[e.bossId],i=this.mode==="endless"?1+(this.endlessWave-5)*.12:1,a=Math.round(s.maxHp*1.35*i);this.boss={def:s,hp:a,maxHp:a,phaseIndex:0,x:0,y:.12,angle:0,attackTimer:1.9,hitFlash:0,vulnerableTimer:0,silkNodes:this.buildBossSilkNodes(s.id,3),domeRadius:s.id==="boss_lung"?.16:0},this.audio.playMusic(s.id==="boss_absolute_zero"?"bgm_boss_final":"bgm_boss_standard"),this.audio.playVo(s.voId)}else this.boss=null,this.audio.playMusic(this.act.bgmId),t&&!this.announcedActs.has(this.act.id)&&(this.announcedActs.add(this.act.id),this.audio.playVo(this.act.voId));this.mode==="campaign"&&e.guidedOnboarding&&!this.save.onboardingCompleted?(this.onboardingDragDist=0,this.onboardingPulseTimer=.05,this.onboardingGuidePhase=0,this.onboarding={active:!0,step:0,stepProgress:0,promptTitle:"1/4  DRAG TO CARVE A TRAP",promptHint:"Slide across the glowing path to open a black pocket."}):this.onboarding={active:!1,step:4,stepProgress:1,promptTitle:"",promptHint:""},this.fluid.reset(e),this.renderer.applyTheme(ee[this.save.activeTheme]),this.renderer.setChamberGeometry(e),this.audio.setTension(0),this.setActAmbienceAudio(this.act.number),this.phase="playing",this.onboarding.active?(this.spawnDewAt(.32,.02),this.spawnPulse(-.3,.02,.24,"#ffe184",.9)):(this.spawnDewAt(.18,.14),this.spawnDewAt(-.22,-.16),this.boss?this.spawnEnemy():this.spawnPredatorPack()),this.notifyUI()}buildBossSilkNodes(e,t){if(e!=="boss_broodmother")return[];const s=[];for(let i=0;i<t;i++){const a=i/t*Math.PI*2+.4;s.push({x:Math.cos(a)*.48,y:Math.sin(a)*.48,active:!0})}return s}pause(){this.phase==="playing"&&(this.audio.playSfx("sfx_ui_blade"),this.audio.setDragHum(!1,0,350),this.phase="paused",this.notifyUI())}resume(){this.phase==="paused"&&(this.audio.playSfx("sfx_ui_blade"),this.phase="playing",this.notifyUI())}restartChamber(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.mode==="endless"?this.startEndless():this.mode==="daily"?this.startDaily():this.loadChamber(this.chamber,!1)}returnToTitle(){this.audio.playSfx("sfx_ui_blade"),this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.previewThemeId=null,this.previewActIndex=null,this.boss=null,this.bossPhaseBanner="",this.bossPhaseBannerTimer=0,this.activeDailyTwist="",this.dailyNewBest=!1,this.titleAmbientPulseTimer=1.4,this.resonance=0,this.overdriveActive=!1,this.overdriveTimer=0,this.holes=[],this.enemies=[],this.dews=[],this.stitches=[],this.stitchMeta.clear(),this.pulses=[],this.callouts=[],this.chamber=K[0],this.act=j[0],this.fluid.reset(this.chamber),this.renderer.applyTheme(ee[this.save.activeTheme]),this.renderer.setChamberGeometry(this.chamber),this.phase="title",this.audio.playMusic("bgm_title"),this.setActAmbienceAudio(1),this.notifyUI()}openAtlas(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.audio.setDragHum(!1,0,350),this.previousMenuPhase=this.phase==="playing"||this.phase==="paused"?"title":this.phase,this.phase="atlas",this.notifyUI()}previewAct(e){const t=I(Math.round(e),1,5);this.previewActIndex=t,this.setActAmbienceAudio(t),this.renderer.previewAct?.(t),this.playSfxSpatial("sfx_ui_blade",1+(t-1)*.05,.72,0)}isChamberUnlocked(e){return Di(this.save,e)}openAtelier(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.previousMenuPhase=this.phase==="title"||this.phase==="atlas"?this.phase:"title",this.previewActIndex=null,this.boss=null,this.holes=[],this.enemies=[],this.dews=[],this.stitches=[],this.stitchMeta.clear(),this.pulses=[],this.callouts=[],this.chamber=K[0],this.act=j[0],this.fluid.reset(this.chamber),this.renderer.setChamberGeometry(this.chamber),this.renderer.applyTheme(ee[this.previewThemeId??this.save.activeTheme]),this.phase="atelier",this.setActAmbienceAudio(1),this.notifyUI()}getActiveAtelierThemeId(){return this.previewThemeId??this.save.activeTheme}openCodex(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.previousMenuPhase=this.phase==="paused"?"paused":"title",this.phase="codex",this.notifyUI()}openSettings(){this.audio.unlock(),this.audio.playSfx("sfx_ui_blade"),this.previousMenuPhase=this.phase==="paused"?"paused":"title",this.phase="settings",this.notifyUI()}closeOverlay(){if(this.audio.playSfx("sfx_ui_blade"),this.previewThemeId&&(this.previewThemeId=null,this.renderer.applyTheme(ee[this.save.activeTheme])),this.previewActIndex!==null){this.previewActIndex=null;const e=this.previousMenuPhase==="paused"?this.act.number:1;this.setActAmbienceAudio(e),this.renderer.previewAct?.(e)}this.phase=this.previousMenuPhase==="paused"?"paused":"title",this.notifyUI()}previewTheme(e){this.previewThemeId=e,this.renderer.applyTheme(ee[e]),this.audio.playSfx("sfx_ui_blade",1.08,.75),this.notifyUI()}selectTheme(e){const t=ee[e];if(!t)return!1;if(this.save.unlockedThemes.includes(e))this.save={...this.save,activeTheme:e};else{if(this.save.essences<t.unlockCost)return!1;this.save={...this.save,essences:this.save.essences-t.unlockCost,unlockedThemes:[...this.save.unlockedThemes,e],activeTheme:e}}return this.previewThemeId=null,te(this.save),this.renderer.applyTheme(t),window.NewtonAndroid?.syncWallpaperTheme?.(t.id),this.audio.playSfx("sfx_pearl_pop",1.15,.8),this.notifyUI(),!0}updateAudioSettings(e){this.audio.unlock(),this.save=Oi(this.save,e),this.audio.applySettings(this.save.audio),this.notifyUI()}setQualityPreference(e){this.save=Hi(this.save,e),this.renderer.getQualityGovernor().setPreference(e),this.notifyUI()}setHapticsEnabled(e){this.save={...this.save,hapticsEnabled:e},te(this.save),this.notifyUI()}skipOnboarding(){this.onboarding.active&&(this.clearGuideStitches(),this.onboarding={active:!1,step:4,stepProgress:1,promptTitle:"",promptHint:""},this.save={...this.save,onboardingCompleted:!0},te(this.save),this.enemies.length===0&&this.spawnEnemy(),this.notifyUI())}resetOnboarding(){this.save={...this.save,onboardingCompleted:!1},te(this.save),this.notifyUI()}advanceFromVictory(){if(this.audio.playSfx("sfx_ui_blade"),this.mode==="endless"){this.openReagentDraft();return}if(this.mode==="daily"){this.returnToTitle();return}const e=this.chamber.index+1;if(e>K.length){this.openAtlas();return}const t=K[e-1];this.pendingNextChamberId=t.id,t.actId===this.chamber.actId?this.openReagentDraft():(this.activeReagents=[],this.loadChamber(t,!0))}openReagentDraft(){const e=new Set(this.activeReagents),t=Te.filter(n=>!e.has(n.id));let a=[...t.length>=3?t:Te].sort(()=>this.rng()-.5).slice(0,3).map(n=>n.id);const o=Ii(this.activeReagents).filter(n=>!a.includes(n));if(o.length>0&&this.rng()<.68){const n=o[Math.floor(this.rng()*o.length)];n&&(a=[n,a[0],a[1]].sort(()=>this.rng()-.5))}this.draftChoices=a,this.phase="reagent_draft",this.notifyUI()}pickReagent(e){this.audio.playSfx("sfx_pearl_pop",1.18,.9);const t=new Set(ie(this.activeReagents).map(i=>i.id));this.activeReagents.includes(e)||this.activeReagents.push(e),this.stats=pt(this.activeReagents);const s=ie(this.activeReagents).filter(i=>!t.has(i.id));if(this.draftChoices=[],this.mode==="endless"){this.endlessWave+=1;const i=this.buildEndlessChamber(this.endlessWave);this.loadChamber(i,!0)}else if(this.pendingNextChamberId){const i=Kt(this.pendingNextChamberId);this.pendingNextChamberId=null,this.loadChamber(i,!1)}else this.phase="playing",this.notifyUI();if(s.length>0){const i=s[0];this.playOverdriveAudio(),this.renderer.spawnBurstParticles(0,0,"#ffd86b",32),this.spawnPulse(0,0,.78,"#ffd86b",1.15),this.spawnCallout(0,.18,`${i.name}!`,"#ffd86b",1.15)}}async checkForUpdates(){try{const e=await fetch("./version.json",{cache:"no-store"});if(!e.ok)return{status:"error",buildId:de,message:`LOCAL BUILD • ${de}`};const s=(await e.json()).buildId??de;if(s<=de)return{status:"up_to_date",buildId:de,message:`UP TO DATE • BUILD ${de}`};if("serviceWorker"in navigator){const i=await navigator.serviceWorker.getRegistrations();await Promise.all(i.map(a=>a.unregister()))}if("caches"in window){const i=await caches.keys();await Promise.all(i.map(a=>caches.delete(a)))}return setTimeout(()=>window.location.reload(),450),{status:"updated",buildId:s,message:`UPDATING TO BUILD ${s}…`}}catch{return{status:"up_to_date",buildId:de,message:`UP TO DATE • BUILD ${de}`}}}handleKeyDown(e){e.key==="Escape"?this.phase==="playing"?this.pause():this.phase==="paused"?this.resume():(this.phase==="atlas"||this.phase==="atelier"||this.phase==="codex"||this.phase==="settings")&&this.closeOverlay():e.key===" "&&this.phase==="playing"&&(e.preventDefault(),this.fireSurfactantPearl(this.pointerPos.x,this.pointerPos.y))}handlePointerDown(e){if(e.button!==0&&e.pointerType==="mouse")return;this.audio.unlock(),!this.welcomeVoPlayed&&this.phase==="title"&&(this.welcomeVoPlayed=!0,this.audio.playVo("vo_welcome"));const t=this.renderer.screenToArena(e.clientX,e.clientY);if(t){if(this.phase==="title"||this.phase==="atelier"){this.pointerDown=!0,this.activePointerId=e.pointerId,this.pointerPos={...t},this.pointerVel={x:0,y:0},this.titleChimeDist=0;const s=["#ffd86b","#7df9ff","#ff9fe5","#fff0b3"],i=s[Math.floor((Math.atan2(t.y,t.x)+Math.PI)/(Math.PI*2)*s.length)%s.length];this.fluid.applyPearlWave(t.x,t.y,.38,.92),this.spawnPulse(t.x,t.y,.48,i,.85),this.spawnPulse(t.x,t.y,.26,"#fff4cc",.65),this.renderer.spawnBurstParticles(t.x,t.y,"#ffd86b",12),this.playTitleArpeggioAudio(t.x,t.y),this.haptic(8);return}this.phase==="playing"&&(e.preventDefault(),this.pointerDown=!0,this.activePointerId=e.pointerId,this.pointerDownTime=performance.now(),this.lastMoveTime=this.pointerDownTime,this.pointerDownPos={...t},this.pointerPos={...t},this.pointerVel={x:0,y:0},this.pointerTravel=0,this.dragCarveDist=0,this.dragDidStitch=!1,this.dragDidCarve=!1)}}handlePointerMove(e){if(!this.pointerDown||e.pointerId!==this.activePointerId)return;const t=this.renderer.screenToArena(e.clientX,e.clientY);if(!t)return;const s=this.pointerPos,i=t.x-s.x,a=t.y-s.y,o=Math.hypot(i,a);if(o<.001)return;const n=performance.now(),r=Math.max(.008,(n-this.lastMoveTime)/1e3);this.lastMoveTime=n;const l=o/r,h=n-this.pointerDownTime;if(this.pointerPos={...t},this.pointerVel={x:i,y:a},this.pointerTravel+=o,this.phase==="title"||this.phase==="atelier"){this.fluid.applyStylusStroke(t.x,t.y,i,a,1.4,.2),this.titleChimeDist+=o,this.titleChimeDist>=.13&&(this.titleChimeDist=0,this.playTitleChimeAudio(t.x,t.y,I(.5+o*6,.5,.88)),this.spawnPulse(t.x,t.y,.24,"#ffd86b",.5),this.renderer.spawnBurstParticles(t.x,t.y,"#fff0b3",4));const M=this.fluid.sampleThicknessNm(t.x,t.y);this.audio.setDragHum(!0,I(o*14,.1,.58),M);return}if(this.phase!=="playing")return;e.preventDefault(),o>.01&&(this.trySlashStitch(s,t,o),this.trySlashActInteractions(s,t));const c=this.onboarding.active&&this.onboarding.step===0,u=!c&&(this.dragDidStitch||h<240&&l>1.85),f=this.stats.thermalShield&&this.isNearFeatureKind(t.x,t.y,"molten_vent",1.3)?1.35:1,m=c?1.55:1,v=u||this.dragDidCarve?0:this.stats.wakeDrainEfficiency*m;this.fluid.applyStylusStroke(t.x,t.y,i,a,this.stats.crestPushPower*f,v);const d=i/o,p=a/o,y=.25+this.stats.goldWaveSpeedBonus*.09,x=(1.85+o*18)*this.stats.crestPushPower*f;for(const M of this.enemies){const S=M.x-t.x,A=M.y-t.y,C=Math.hypot(S,A);if(C<y){const _=(S*d+A*p)/(C+.05),E=(1-C/y)*(_>-.2?1.05:.48),O=this.stats.pinGravityPull>0&&this.isNearFeatureKind(M.x,M.y,"pin",2.2)?1.45:1;M.vx+=d*x*E*O*.48,M.vy+=p*x*E*O*.48}}this.boss&&this.boss.def.id==="boss_lung"&&this.boss.domeRadius>.14&&Math.hypot(t.x-this.boss.x,t.y-this.boss.y)<this.boss.domeRadius+.14&&(this.boss.domeRadius=Math.max(.12,this.boss.domeRadius-o*.52*this.stats.crestPushPower));const b=.3+this.stats.goldWaveSpeedBonus*.24;for(let M=this.dews.length-1;M>=0;M--){const S=this.dews[M],A=Math.hypot(S.x-t.x,S.y-t.y);if(A<.135)this.collectDew(M);else if(A<b){const C=this.fluid.sampleThicknessNm(S.x,S.y),_=C>=200&&C<=475?1.55:1,E=(.55+this.stats.goldWaveSpeedBonus*1.15)*(1-A/b)*_;S.vx+=(t.x-S.x)/(A+.01)*E*4.4,S.vy+=(t.y-S.y)/(A+.01)*E*4.4}}if(c){if(this.onboardingDragDist+=o,this.onboarding.stepProgress=I(this.onboardingDragDist/.26,0,1),Math.random()<.4&&this.renderer.spawnBurstParticles(t.x-d*.05,t.y-p*.05,"#dceeff",3),this.onboardingDragDist>=.26){const M=t.x-d*.08,S=t.y-p*.08,A=Math.hypot(M,S),C=A>.36?.36/A:1,_=M*C,E=S*C;this.fluid.applyHoleVoid(_,E,.068,!1);const O=this.trySpawnMetastableHole(_,E,.065,.85);this.dragDidCarve=!0,this.wakeCarveCooldown=1.05,this.lastCarvePos={x:_,y:E},O&&(this.spawnPulse(_,E,.26,"#e2f1ff",.85),this.renderer.spawnBurstParticles(_,E,"#ffffff",16),this.spawnCallout(_,E+.1,"TRAP CARVED!","#e2f1ff",1.08)),this.advanceOnboarding(1)}this.hudDirty=!0}else if(!this.onboarding.active){const M=Math.hypot(t.x-this.lastCarvePos.x,t.y-this.lastCarvePos.y),S=this.overdriveActive?.36:.58,A=this.dragDidCarve&&this.wakeCarveCooldown<=0&&M>=S;if(!u&&!this.dragDidStitch&&(!this.dragDidCarve||A)&&this.wakeCarveCooldown<=0){this.dragCarveDist+=o;const C=t.x-d*.085,_=t.y-p*.085,E=this.fluid.sampleThicknessNm(C,_),O=(this.overdriveActive?165:128)+(this.stats.wakeDrainEfficiency-1)*50,P=(this.overdriveActive?.19:.28)/Math.max(.65,this.stats.wakeDrainEfficiency),F=h>=(this.overdriveActive?70:95)&&this.pointerTravel>=(this.overdriveActive?.17:.22),ye=E<O&&F,he=this.dragCarveDist>=P&&h>=(this.overdriveActive?80:110);(ye||he)&&Math.hypot(C,_)<.72&&(this.fluid.applyHoleVoid(C,_,.062,!1),this.trySpawnMetastableHole(C,_,.058)&&(this.renderer.spawnBurstParticles(C,_,this.overdriveActive?"#ffd86b":"#d9eeff",10),this.dragDidCarve=!0,this.wakeCarveCooldown=this.overdriveActive?.44:.92,this.dragCarveDist=0,this.lastCarvePos={x:C,y:_}))}}const w=this.fluid.sampleThicknessNm(t.x,t.y);this.audio.setDragHum(!0,I(o*20,.14,1),w)}handlePointerUp(e){if(!this.pointerDown||e.pointerId!==this.activePointerId||(this.pointerDown=!1,this.activePointerId=null,this.audio.setDragHum(!1,0,350),this.phase!=="playing"))return;const t=performance.now()-this.pointerDownTime,s=this.onboarding.active&&this.onboarding.step===3?.14:.115,i=this.onboarding.active&&this.onboarding.step===3?340:290;if(t<i&&this.pointerTravel<s&&!this.dragDidStitch){if(this.onboarding.active&&this.onboarding.step===0){this.spawnCallout(0,.16,"DRAG TO CARVE!","#ffe184",1.02),this.onboardingPulseTimer=.05;return}if(this.onboarding.active&&this.onboarding.step===1){this.spawnCallout(0,.16,"WATCH IT POP!","#e2f1ff",1),this.onboardingPulseTimer=.05;return}if(this.onboarding.active&&this.onboarding.step===2){this.spawnCallout(0,.16,"SWIPE ACROSS HOLE!","#ffd166",1.02),this.onboardingPulseTimer=.05;return}this.fireSurfactantPearl(this.pointerDownPos.x,this.pointerDownPos.y)}else this.onboarding.active&&this.onboarding.step===3&&this.pointerTravel>=s&&(this.spawnCallout(0,.16,"TAP ONCE!","#ff8fe8",1.04),this.onboardingPulseTimer=.05)}trySpawnMetastableHole(e,t,s=.058,i){if(Math.hypot(e,t)>.76)return null;const a=this.chamber.index<=5?3:4,o=this.overdriveActive?a+1:a;if(this.holes.length>=o)return null;for(const l of this.holes)if(Math.hypot(l.x-e,l.y-t)<l.radius+s+.26)return null;const n=i??Math.max(.85,this.stats.metaDurationSec*.78),r={id:this.nextEntityId++,x:e,y:t,radius:s,state:"metastable",metaTimer:n,metaDuration:n,age:0,kills:0,dangerRatio:0};return this.holes.push(r),this.playSfxSpatial("sfx_meta_crackle",1.02,.88,e),this.haptic(8),r}trySlashStitch(e,t,s){const i=this.onboarding.active&&this.onboarding.step===2?.09:0,a=.13+this.stats.stitchRadiusBonus*.24+i;for(let o=this.holes.length-1;o>=0&&this.holes.length!==0;o--){const n=this.holes[o];if(!n||this.onboarding.active&&this.onboarding.step===1||!(n.state==="ruptured"||n.age>.3||this.onboarding.active&&this.onboarding.step===2))continue;if(xe(e.x,e.y,t.x,t.y,n.x,n.y)<=n.radius+a&&s>=.01){if(this.weldHoleShut(o,e,t),this.dragDidStitch=!0,this.dragCarveDist=0,this.holes.length===0)break;o=Math.min(o,this.holes.length)}}}weldHoleShut(e,t,s){const i=this.holes[e];if(!i)return;this.holes.splice(e,1),this.stitchesTotal+=1,this.onboarding.active&&this.onboarding.step===2&&this.clearGuideStitches();const a=Math.atan2(s.y-t.y,s.x-t.x),o=Math.max(.18,i.radius*1.72),n=this.nextEntityId++;this.stitches.push({id:n,x1:i.x-Math.cos(a)*o*1.24,y1:i.y-Math.sin(a)*o*1.24,x2:i.x+Math.cos(a)*o*1.24,y2:i.y+Math.sin(a)*o*1.24,life:.46,maxLife:.46,isTesla:!1}),this.stitchMeta.set(n,{cx:i.x,cy:i.y,angle:a,baseSpan:o,isGuide:!1});const r=i.dangerRatio>=.48,l=r||i.dangerRatio>=.32||i.radius>=.24||i.kills>=1&&i.radius>=.19,h=r?1.35:1,c=this.overdriveActive?1.5:1;if(this.fluid.applyHealPatch(i.x,i.y,i.radius+.22*h,this.stats.stitchHealAmount),l){this.clutchWeldsTotal+=1,this.tiltRecoil.x=I(this.tiltRecoil.x+i.x*(r?.38:.28),-.4,.4),this.tiltRecoil.y=I(this.tiltRecoil.y+i.y*(r?.38:.28),-.4,.4),this.hitstopTimer=Math.max(this.hitstopTimer,r?.045:.038),this.hitstopFlash=1,this.cameraPunch=Math.max(this.cameraPunch,r?.96:.88),this.shakeAmount=Math.min(1,this.shakeAmount+(r?.86:.74)),this.fluid.applyPearlWave(i.x,i.y,.62*h,r?1.55:1.35),this.spawnPulse(i.x,i.y,.74*h,"#ffd86b",r?1.48:1.35),this.spawnPulse(i.x,i.y,.48*h,"#ffffff",1.18),this.renderer.spawnBurstParticles(i.x,i.y,"#ffd86b",r?42:32),this.renderer.spawnBurstParticles(i.x,i.y,"#ffffff",r?20:14),this.playSfxSpatial("sfx_stitch_weld",r?1.38:1.24,1,i.x),r?this.playBrinkAudio(i.x):this.playClutchAudio(i.x),this.haptic(r?24:18);const d=.54*h;for(const p of this.enemies){const y=p.x-i.x,x=p.y-i.y,b=Math.hypot(y,x);if(b<d){const w=1-b/d,M=1/Math.max(.01,b);p.vx+=y*M*(2.6*w),p.vy+=x*M*(2.6*w),p.stunTimer=Math.max(p.stunTimer,1.25*w),p.armorShield>0&&(p.armorShield=0,this.renderer.spawnBurstParticles(p.x,p.y,"#63e8ff",14))}}this.boss&&Math.hypot(this.boss.x-i.x,this.boss.y-i.y)<.64*h&&this.damageBoss(r?190:135,r?"BRINK BLAST":"CLUTCH BLAST"),this.addResonance(r?.52:.38)}else this.spawnPulse(i.x,i.y,i.radius+.24,"#f4b572",.65),this.renderer.spawnBurstParticles(i.x,i.y,"#ffbe6b",18),this.renderer.spawnBurstParticles(i.x,i.y,"#ffffff",8),this.playStitchAudio(!1,i.radius,i.x),this.haptic(12),this.cameraPunch=Math.max(this.cameraPunch,.22),this.shakeAmount=Math.min(1,this.shakeAmount+.14),this.addResonance(.1);const u=this.act.number===1&&this.focalSpot!==null&&Math.hypot(i.x-this.focalSpot.x,i.y-this.focalSpot.y)<=this.focalSpot.radius+i.radius*.65,f=u?2:1,v=Math.round((r?1100:l?620:240)*this.stats.shredScoreMultiplier*c*f);if(this.score+=v,this.pearlCharge=Math.min(1,this.pearlCharge+(r?.72:l?.55:.24)+(u?.3:0)),this.checkPearlRefill(),r?this.spawnCallout(i.x,i.y+.08,`BRINK WELD ×3 +${v}`,"#ffe680",1.16):u?(this.spawnPulse(i.x,i.y,.52,"#ffe066",1.1),this.renderer.spawnBurstParticles(i.x,i.y,"#ffe066",20),this.spawnCallout(i.x,i.y+.08,`2× SOLAR SCORCH +${v}`,"#ffe066",1.14)):this.spawnCallout(i.x,i.y,l?`CLUTCH WELD +${v}`:`SEALED +${v}`,l?"#ffd86b":"#f3b178",l?1.15:.95),this.act.number===3&&!this.onboarding.active){let d=!1;for(const p of this.enemies)Math.hypot(p.x-i.x,p.y-i.y)<=i.radius+.44&&(this.frozenEnemies.set(p.id,3.2),p.stunTimer=Math.max(p.stunTimer,3.2),p.vx*=.15,p.vy*=.15,this.renderer.spawnBurstParticles(p.x,p.y,"#7df9ff",12),d=!0);d&&(this.spawnPulse(i.x,i.y,i.radius+.42,"#7df9ff",.95),this.spawnCallout(i.x,i.y+.14,"CRYO FREEZE!","#7df9ff",1.05))}this.overdriveActive&&!this.onboarding.active&&(this.queueZoneCascade(i.x,i.y,l?680:380,"#ffd86b"),this.triggerPrismZoneChainLink(i.x,i.y)),this.stats.stitchLightningDamage>0&&this.fireTeslaStitchArcs(i.x,i.y,this.stats.stitchLightningDamage),this.stats.zeroPointSurge&&(i.state==="ruptured"||i.radius>=.14)&&(this.detonatePearlWaveAt(i.x,i.y,.48*this.stats.pearlRadiusScale,1.15,"#ffe184",!1),this.spawnCallout(i.x,i.y+.08,"ZERO-POINT!","#ffe184",1.15)),this.onboarding.active||this.tryTriggerDoubleSuture(i.x,i.y,a,h),this.onboarding.active&&this.onboarding.step===2&&this.advanceOnboarding(3),this.hudDirty=!0}tryTriggerDoubleSuture(e,t,s,i=1){let a=null,o=null,n=-1,r=.88*i;for(let y=0;y<this.holes.length;y++){const x=this.holes[y];if(!x)continue;const b=Math.hypot(x.x-e,x.y-t);b>.12&&b<r&&(r=b,a=x.x,o=x.y,n=y)}if(a===null){let y=.78*i;for(const x of this.chamber.features){if(x.kind!=="pin")continue;const b=Math.hypot(x.x-e,x.y-t);b>.14&&b<y&&(y=b,a=x.x,o=x.y)}}if(a===null||o===null)return;if(n>=0&&this.holes[n]){const y=this.holes[n];this.holes.splice(n,1),this.stitchesTotal+=1,this.fluid.applyHealPatch(y.x,y.y,y.radius+.18,this.stats.stitchHealAmount),this.renderer.spawnBurstParticles(y.x,y.y,"#ffd86b",18)}const l=(e+a)*.5,h=(t+o)*.5,c=Math.hypot(a-e,o-t),u=Math.atan2(o-t,a-e)||s,f=this.nextEntityId++;this.stitches.push({id:f,x1:e,y1:t,x2:a,y2:o,life:.62,maxLife:.62,isTesla:!1}),this.stitchMeta.set(f,{cx:l,cy:h,angle:u,baseSpan:c*.5,isGuide:!1}),this.fluid.applyWaveRipple(l,h,.24,1.9),this.spawnPulse(l,h,.42,"#ffd86b",1.1),this.renderer.spawnBurstParticles(l,h,"#ffd86b",22),this.playSutureAudio(l),this.hitstopTimer=Math.max(this.hitstopTimer,.036),this.hitstopFlash=Math.max(this.hitstopFlash,.92),this.cameraPunch=Math.max(this.cameraPunch,.76),this.tiltRecoil.x=I(this.tiltRecoil.x+l*.3,-.4,.4),this.tiltRecoil.y=I(this.tiltRecoil.y+h*.3,-.4,.4),this.haptic(18);let m=0;for(let y=this.enemies.length-1;y>=0;y--){const x=this.enemies[y];if(!x)continue;xe(e,t,a,o,x.x,x.y)<=x.radius+.095&&(x.armorShield=0,m+=1,this.shredEnemy(x,"#ffd86b","SUTURE"))}this.boss&&xe(e,t,a,o,this.boss.x,this.boss.y)<=.24&&this.damageBoss(145,"SUTURE SLICE");const v=ie(this.activeReagents).some(y=>y.id==="suture_harmony"),d=v?1.35:1,p=Math.round((420+m*160)*this.stats.shredScoreMultiplier*d);this.score+=p,this.addResonance(.28),this.spawnCallout(l,h+.08,v?`SUTURE HARMONY +${p}`:`DOUBLE SUTURE +${p}`,"#ffd86b",1.15)}fireTeslaStitchArcs(e,t,s){const i=this.enemies.map(o=>({enemy:o,dist:Math.hypot(o.x-e,o.y-t)})).filter(o=>o.dist<.68).sort((o,n)=>o.dist-n.dist).slice(0,3);let a=!1;for(const o of i)a=!0,this.stitches.push({id:this.nextEntityId++,x1:e,y1:t,x2:o.enemy.x,y2:o.enemy.y,life:.34,maxLife:.34,isTesla:!0}),o.enemy.armorShield=0,o.enemy.hp-=s,o.enemy.stunTimer=Math.max(o.enemy.stunTimer,.8),this.renderer.spawnBurstParticles(o.enemy.x,o.enemy.y,"#9be8ff",12),o.enemy.hp<=0&&this.shredEnemy(o.enemy,"#9be8ff","TESLA");this.boss&&Math.hypot(this.boss.x-e,this.boss.y-t)<.78&&(a=!0,this.stitches.push({id:this.nextEntityId++,x1:e,y1:t,x2:this.boss.x,y2:this.boss.y,life:.38,maxLife:.38,isTesla:!0}),this.damageBoss(s*1.4,"TESLA ARC")),a&&this.playSfxSpatial("sfx_tesla_arc",1.05,.92,e)}fireSurfactantPearl(e,t){if(this.pearls<=0){this.spawnCallout(e,t,"RECHARGING PEARL","#d4b8ff",.82);return}this.pearls-=1;const s=this.onboarding.active&&this.onboarding.step===3,i=(s?.62:.46)*this.stats.pearlRadiusScale,a=s?1.3:1.05;if(this.detonatePearlWaveAt(e,t,i,a,"#ff8fe8",!0),s&&(this.spawnPulse(e,t,i*1.15,"#63e8ff",1.05),this.cameraPunch=Math.max(this.cameraPunch,.42),this.shakeAmount=Math.min(1,this.shakeAmount+.3),this.playSubThumpAudio(.7,118)),this.stats.pearlDoubleWave&&this.delayedWaves.push({x:e,y:t,timer:.25,radius:i*1.08,strength:.92,colorHex:"#63e8ff"}),this.stats.prismRicochetCount>0){const o=this.stats.prismRicochetCount;for(let n=0;n<o;n++){const r=n/o*Math.PI*2+this.simTime;this.microPearls.push({x:e,y:t,vx:Math.cos(r)*1.15,vy:Math.sin(r)*1.15,bouncesLeft:2,life:1.9})}}s&&this.advanceOnboarding(4),this.hudDirty=!0}detonatePearlWaveAt(e,t,s,i,a,o){this.fluid.applyPearlWave(e,t,s,i),this.spawnPulse(e,t,s,a,i),this.renderer.spawnBurstParticles(e,t,a,20),this.renderer.spawnBurstParticles(e,t,"#8ceeff",10),o&&(this.playSfxSpatial("sfx_pearl_pop",1,.98,e),this.haptic(8));for(const n of this.enemies){const r=n.x-e,l=n.y-t,h=Math.hypot(r,l);if(h<s+.12){const c=1-h/(s+.12),u=h>.001?r/h:1,f=h>.001?l/h:0;n.vx+=u*(2.25*c*i),n.vy+=f*(2.25*c*i),n.stunTimer=Math.max(n.stunTimer,1.05*c),n.armorShield>0&&(n.armorShield=0,this.spawnCallout(n.x,n.y,"SHIELD BROKEN!","#63e8ff",.98),this.renderer.spawnBurstParticles(n.x,n.y,"#63e8ff",16))}}for(let n=this.holes.length-1;n>=0&&this.holes.length!==0;n--){const r=this.holes[n];if(!r)continue;Math.hypot(r.x-e,r.y-t)<s&&(r.state==="metastable"?r.metaTimer=Math.min(r.metaDuration+.5,r.metaTimer+.55):r.radius=Math.max(.05,r.radius*.82))}this.boss&&Math.hypot(this.boss.x-e,this.boss.y-t)<s+.22&&(this.bossTelegraphed?this.triggerBossCounterSlice(this.boss):this.boss.def.id==="boss_helios"?(this.boss.vulnerableTimer=3.8,this.damageBoss(95,"REFRACT CRACK")):this.boss.def.id==="boss_lung"?(this.boss.domeRadius=Math.max(.12,this.boss.domeRadius-.15),this.damageBoss(80,"PRESSURE VENT")):this.damageBoss(55,"PEARL WAVE"))}collectDew(e){const t=this.dews[e];this.dews.splice(e,1);const s=this.overdriveActive?2:1,i=this.stats.shredScoreMultiplier*(1+this.stats.goldWaveSpeedBonus)*s,a=Math.round(t.value*i);if(this.score+=a,this.pearlCharge=Math.min(1,this.pearlCharge+.38),this.checkPearlRefill(),this.addResonance(.07),this.fluid.applyHealPatch(t.x,t.y,.17,105),this.spawnPulse(t.x,t.y,.18,"#ffe184",.55),this.renderer.spawnBurstParticles(t.x,t.y,"#ffe184",14),this.playSfxSpatial("sfx_pearl_pop",1.42,.68,t.x),this.haptic(8),this.spawnCallout(t.x,t.y,`DEW +${a}`,"#ffe184",.9),this.stats.dewExplodeRadius>0){this.spawnPulse(t.x,t.y,this.stats.dewExplodeRadius,"#ffe66d",.85);for(const o of this.enemies)Math.hypot(o.x-t.x,o.y-t.y)<this.stats.dewExplodeRadius&&(o.stunTimer=Math.max(o.stunTimer,1.4),o.hp-=45,o.hp<=0&&this.shredEnemy(o,"#ffe66d","DEW BLAST"))}this.hudDirty=!0}checkPearlRefill(){for(;this.pearlCharge>=1&&this.pearls<this.stats.maxPearls;)this.pearlCharge-=1,this.pearls+=1;this.pearls>=this.stats.maxPearls&&(this.pearlCharge=0)}stepFrame(e){const t=e*1e3,s=I(e,.001,.05);if(this.renderer.getQualityGovernor().recordFrame(t),this.phase==="title"||this.phase==="atlas"||this.phase==="atelier"||this.phase==="codex"||this.phase==="settings"){this.simTime+=s;const u=this.pointerDown?this.pointerPos.x:Math.sin(this.simTime*.45)*.18,f=this.pointerDown?this.pointerPos.y:Math.cos(this.simTime*.35)*.12,m=Math.min(1,s*4.5);if(this.parallaxFocus.x+=(u-this.parallaxFocus.x)*m,this.parallaxFocus.y+=(f-this.parallaxFocus.y)*m,this.pointerDown)this.titleAmbientPulseTimer=2.4;else{if(Math.floor(this.simTime*2)!==Math.floor((this.simTime-s)*2)){const v=this.simTime*.7;this.fluid.applyStylusStroke(Math.cos(v)*.42,Math.sin(v*.8)*.36,-Math.sin(v)*.025,Math.cos(v*.8)*.025,.42,.08)}if(this.titleAmbientPulseTimer-=s,this.titleAmbientPulseTimer<=0){this.titleAmbientPulseTimer=2.6+Math.sin(this.simTime*1.1)*.25;const v=this.simTime*.82,d=Math.cos(v)*.32,p=Math.sin(v*.74)*.26;this.fluid.applyPearlWave(d,p,.28,.24),this.fluid.applyWaveRipple(d,p,.22,.55),this.spawnPulse(d,p,.34,"#ffe699",.44)}}this.fluid.step(s,this.chamber),this.updatePulses(s),this.renderNow(s);return}if(this.phase!=="playing"){if(this.phase==="victory"){if(this.simTime+=s,this.titleAmbientPulseTimer-=s,this.titleAmbientPulseTimer<=0){this.titleAmbientPulseTimer=2.4;const u=this.simTime*.9,f=Math.cos(u)*.28,m=Math.sin(u*.8)*.24;this.fluid.applyPearlWave(f,m,.3,.26),this.spawnPulse(f,m,.38,"#ffd86b",.48)}this.fluid.step(s*.65,this.chamber)}this.updatePulses(s),this.updateCallouts(s),this.renderNow(s);return}this.hitstopFlash=Math.max(0,this.hitstopFlash-s*5.8),this.shakeAmount=Math.max(0,this.shakeAmount-s*3.6),this.cameraPunch=Math.max(0,this.cameraPunch-s*5.2),this.chainBloom=Math.max(0,this.chainBloom-s*1.9);const i=Math.pow(.06,s);this.tiltRecoil.x*=i,this.tiltRecoil.y*=i;const a=this.pointerDown?this.pointerPos.x:this.boss?this.boss.x*.55:0,o=this.pointerDown?this.pointerPos.y:this.boss?this.boss.y*.55:0,n=Math.min(1,s*4.2);this.parallaxFocus.x+=(a-this.parallaxFocus.x)*n,this.parallaxFocus.y+=(o-this.parallaxFocus.y)*n;const r=this.overdriveActive?.65:this.boss&&this.boss.hitFlash>.35?.45:0;if(this.cameraZoom+=(r-this.cameraZoom)*Math.min(1,s*4.5),this.hitstopTimer>0){this.hitstopTimer=Math.max(0,this.hitstopTimer-s),this.renderNow(s*.08);return}if(this.simTime+=s,this.wakeCarveCooldown=Math.max(0,this.wakeCarveCooldown-s),this.moltenSpawnCooldown=Math.max(0,this.moltenSpawnCooldown-s),this.rimBreachCooldown=Math.max(0,this.rimBreachCooldown-s),this.bossPhaseBannerTimer>0&&(this.bossPhaseBannerTimer=Math.max(0,this.bossPhaseBannerTimer-s),this.bossPhaseBannerTimer<=0&&this.bossPhaseBanner&&(this.bossPhaseBanner="",this.hudDirty=!0)),this.chainDecayTimer>0&&(this.chainDecayTimer-=s,this.chainDecayTimer<=0&&(this.chain=0,this.shredStreak=0,this.hudDirty=!0)),this.overdriveActive?(this.overdriveTimer-=s,this.resonance=I(this.overdriveTimer/5.5,0,1),this.overdriveTimer<=0&&(this.overdriveActive=!1,this.overdriveTimer=0,this.resonance=0,this.zoneCascadeQueue.length>0&&(this.zoneCascadeStep=0,this.zoneCascadeTimer=.02),this.hudDirty=!0)):this.resonance>0&&(this.resonanceIdleTimer+=s,this.resonanceIdleTimer>3.5&&(this.resonance=Math.max(0,this.resonance-s*.022))),this.zoneCascadeQueue.length>0&&!this.overdriveActive&&this.stepZoneCascadeResolution(s),this.pearls<this.stats.maxPearls){const u=this.stats.maxPearls>3?.14:.105;this.pearlCharge+=s*u,this.checkPearlRefill()}this.fluid.step(s,this.chamber),this.onboarding.active?this.updateOnboardingBeats(s):this.updateActMechanics(s),this.updateChamberFeatures(s),this.updateDelayedWaves(s),this.updateMicroPearls(s),this.updateSpawners(s);const l=this.overdriveActive?s*.42:s;this.updateDews(s),this.updateEnemies(l),this.updateBoss(l),this.updateHolesAndRims(s),this.updateStitches(s),this.updatePulses(s),this.updateCallouts(s);const h=this.boss?this.boss.phaseIndex===2?.72:this.boss.phaseIndex===1?.38:.15:0,c=this.crescendoTriggered?.32:0;this.audio.setTension(Math.max(this.rimDanger,h,c)),this.setComboAudioIntensity(this.chain,this.overdriveActive),!this.boss&&!this.onboarding.active&&!this.crescendoTriggered&&this.timeRemaining<=18&&this.timeRemaining>2&&(this.crescendoTriggered=!0,this.cameraPunch=Math.max(this.cameraPunch,.42),this.spawnPulse(0,0,.88,"#ffd86b",1),this.spawnCallout(0,.16,"FINAL CRESCENDO!","#ffd86b",1.15),this.spawnDewAt(0,0),this.spawnPredatorPack()),this.phase==="playing"&&(this.boss?(this.timeRemaining=Math.max(0,this.timeRemaining-s),this.boss.hp<=0?this.triggerVictory():this.timeRemaining<=0&&this.triggerDefeat("TIME EXPIRED")):(this.onboarding.active||(this.timeRemaining-=s),this.timeRemaining<=0&&this.triggerVictory())),this.hudEmitAccum+=s,(this.hudDirty||this.hudEmitAccum>=.1)&&(this.hudEmitAccum=0,this.notifyUI()),this.renderNow(s)}getOnboardingCuePoints(){if(!this.onboarding.active)return{target:null,pathEnd:null};if(this.onboarding.step===0)return{target:{x:-.32,y:.02},pathEnd:{x:.28,y:.02}};if(this.onboarding.step===1){const e=this.holes[0];return{target:e?{x:e.x,y:e.y}:{x:0,y:0},pathEnd:null}}if(this.onboarding.step===2){const e=this.holes[0];if(!e)return{target:{x:0,y:0},pathEnd:null};const t=Math.max(.24,e.radius*1.65);return{target:{x:e.x-t*.88,y:e.y-t*.45},pathEnd:{x:e.x+t*.88,y:e.y+t*.45}}}return this.onboarding.step===3?{target:{x:0,y:0},pathEnd:null}:{target:null,pathEnd:null}}renderNow(e){const t=this.previewThemeId??this.save.activeTheme,s=this.getOnboardingCuePoints(),i={time:this.simTime,chamber:this.chamber,theme:ee[t],holes:this.holes,enemies:this.enemies,dews:this.dews,boss:this.boss,stitches:this.stitches,pulses:this.pulses,touchActive:this.pointerDown,touchPos:this.pointerPos,touchVel:this.pointerVel,rimDanger:this.rimDanger,hitstopFlash:this.hitstopFlash,shakeAmount:this.shakeAmount,fluid:this.fluid,isTitleMode:this.phase==="title"||this.phase==="atelier",cameraPunch:this.cameraPunch,cameraZoom:this.cameraZoom,chainBloom:this.chainBloom,hitstopActive:this.hitstopTimer>0,onboardingStep:this.onboarding.active?this.onboarding.step:4,onboardingTarget:s.target,onboardingPathEnd:s.pathEnd,resonance:this.resonance,overdriveActive:this.overdriveActive,zoneActive:this.overdriveActive,feverProgress:this.resonance,actIndex:this.previewActIndex??(this.phase==="title"||this.phase==="atelier"?1:this.act.number),combo:this.chain,focalSpot:this.phase==="playing"?this.focalSpot:null,vesselTilt:{x:I(this.chamber.gravitySlope.x+this.tiltRecoil.x+(this.desertWindActive?this.desertWindDir.x*.28:0),-.58,.58),y:I(this.chamber.gravitySlope.y+this.tiltRecoil.y+(this.desertWindActive?this.desertWindDir.y*.28:0),-.58,.58)},parallaxTarget:{...this.parallaxFocus},isVictoryMode:this.phase==="victory"};this.renderer.render(i,e)}addResonance(e){if(this.onboarding.active||this.overdriveActive)return;const t=ie(this.activeReagents).some(s=>s.id==="prism_synergy");this.resonanceIdleTimer=0,this.resonance=I(this.resonance+e*(t?1.24:1),0,1),this.resonance>=1&&this.triggerOverdrive(),this.hudDirty=!0}triggerOverdrive(){this.overdriveActive=!0,this.overdriveTimer=5.5,this.resonance=1,this.zoneCascadeQueue=[],this.zoneCascadeStep=0,this.hitstopTimer=Math.max(this.hitstopTimer,.048),this.hitstopFlash=1,this.cameraPunch=.96,this.shakeAmount=Math.min(1,this.shakeAmount+.68),this.fluid.applyPearlWave(0,0,.92,1.15),this.spawnPulse(0,0,.96,"#ffd86b",1.35),this.spawnPulse(0,0,.68,"#ff7be8",1.18),this.renderer.spawnBurstParticles(0,0,"#ffd86b",32),this.renderer.spawnBurstParticles(0,0,"#63e8ff",18),this.playOverdriveAudio(),this.haptic(24),this.callouts=[],this.spawnCallout(0,.16,"PRISM ZONE!","#ffd86b",1.16),this.hudDirty=!0}queueZoneCascade(e,t,s,i){this.zoneCascadeQueue.length<8&&this.zoneCascadeQueue.push({x:e,y:t,basePts:s,color:i})}triggerPrismZoneChainLink(e,t){for(let s=this.holes.length-1;s>=0;s--){const i=this.holes[s];i&&Math.hypot(i.x-e,i.y-t)<=1.35&&(this.holes.splice(s,1),this.stitchesTotal+=1,this.fluid.applyHealPatch(i.x,i.y,i.radius+.22,this.stats.stitchHealAmount),this.stitches.push({id:this.nextEntityId++,x1:e,y1:t,x2:i.x,y2:i.y,life:.72,maxLife:.72,isTesla:!1}),this.renderer.spawnBurstParticles(i.x,i.y,"#ffd86b",20),this.queueZoneCascade(i.x,i.y,480,"#ffd86b"))}}stepZoneCascadeResolution(e){if(this.zoneCascadeTimer-=e,this.zoneCascadeTimer>0)return;const t=this.zoneCascadeQueue.shift();if(!t)return;this.zoneCascadeStep+=1,this.zoneCascadeTimer=.14;const s=Math.min(6,this.zoneCascadeStep+1),i=Math.pow(2,s-1);this.chain=Math.max(this.chain,s),this.bestChainInRun=Math.max(this.bestChainInRun,s),this.chainDecayTimer=2.8;const a=Math.round(t.basePts*Math.min(8,i*.45)*this.stats.shredScoreMultiplier);this.score+=a,this.chainBloom=Math.min(1,.55+s*.1),this.cameraPunch=Math.max(this.cameraPunch,.45+s*.1),this.hitstopFlash=Math.max(this.hitstopFlash,.85),this.fluid.applyPearlWave(t.x,t.y,.48,.95),this.spawnPulse(t.x,t.y,.58+s*.06,s>=6?"#ff8fe8":"#ffd86b",1.25),this.renderer.spawnBurstParticles(t.x,t.y,t.color,22+s*4),this.playZoneCascadeAudio(this.zoneCascadeStep,t.x),this.haptic(18);const o=s>=6?`32× PRISM +${a}`:`${i}× CASCADE +${a}`;this.spawnCallout(t.x,t.y,o,s>=6?"#ff8fe8":"#ffd86b",1.14),this.hudDirty=!0}updateActMechanics(e){const t=this.act.number;if(t===1){const s=Math.max(0,this.simTime-10),i=s<=0?Math.sin(this.simTime*.5)*.14:Math.sin(s*.42)*.4,a=s<=0?.04+Math.cos(this.simTime*.5)*.08:Math.sin(s*.84)*.25;this.focalSpot={x:i,y:a,radius:.25},this.actMechanicTimer-=e,this.actMechanicTimer<=0&&(this.actMechanicTimer=1.25,this.spawnPulse(i,a,.27,"#ffe066",.68))}else if(t===2){if(this.focalSpot=null,this.actMechanicTimer-=e,this.actMechanicTimer<=0&&this.monsoonRings.length<3){this.actMechanicTimer=2.8;const s=this.rng()*Math.PI*2,i=.18+this.rng()*.42,a=Math.cos(s)*i,o=Math.sin(s)*i;this.monsoonRings.push({id:this.nextEntityId++,x:a,y:o,radius:.18,life:4}),this.fluid.applyWaveRipple(a,o,.22,-1.6),this.spawnPulse(a,o,.28,"#63d8ff",.85),this.playSfxSpatial("sfx_pearl_pop",1.55,.5,a)}for(let s=this.monsoonRings.length-1;s>=0;s--){const i=this.monsoonRings[s];i.life-=e,Math.floor(i.life*1.4)!==Math.floor((i.life+e)*1.4)&&this.spawnPulse(i.x,i.y,.2,"#63d8ff",.55),i.life<=0&&this.monsoonRings.splice(s,1)}}else if(t===3){this.focalSpot=null;for(const[s,i]of this.frozenEnemies.entries())i-e<=0?this.frozenEnemies.delete(s):this.frozenEnemies.set(s,i-e)}else if(t===4){if(this.focalSpot=null,this.desertWindTimer-=e,this.desertWindTimer<=0)if(this.desertWindActive=!this.desertWindActive,this.desertWindActive){this.desertWindTimer=2.2;const s=this.rng()*Math.PI*2;this.desertWindDir={x:Math.cos(s),y:Math.sin(s)},this.spawnPulse(-this.desertWindDir.x*.45,-this.desertWindDir.y*.45,.62,"#ff9a62",.8),this.spawnCallout(0,.22,"DESERT GUST!","#ffad78",1.04)}else this.desertWindTimer=4.6;if(this.desertWindActive)for(const s of this.enemies)s.vx+=this.desertWindDir.x*1.55*e,s.vy+=this.desertWindDir.y*1.55*e}else if(t===5){this.focalSpot={x:0,y:0,radius:.28};for(const s of this.enemies){const i=Math.hypot(s.x,s.y);if(i>.12&&i<.82){const a=1/i;s.vx+=(-s.y*a*.82-s.x*a*.28)*e,s.vy+=(s.x*a*.82-s.y*a*.28)*e}}}}trySlashActInteractions(e,t){if(this.act.number===2&&this.monsoonRings.length>0)for(let s=this.monsoonRings.length-1;s>=0;s--){const i=this.monsoonRings[s];xe(e.x,e.y,t.x,t.y,i.x,i.y)<=i.radius+.08&&(this.monsoonRings.splice(s,1),this.dragDidStitch=!0,this.fireTeslaStitchArcs(i.x,i.y,75),this.fluid.applyPearlWave(i.x,i.y,.42,.95),this.spawnPulse(i.x,i.y,.56,"#7df9ff",1.2),this.score+=Math.round(350*this.stats.shredScoreMultiplier),this.addResonance(.18),this.haptic(12),this.spawnCallout(i.x,i.y,"THUNDER CHAIN!","#7df9ff",1.12),this.hudDirty=!0)}if(this.act.number===3&&this.frozenEnemies.size>0)for(let s=this.enemies.length-1;s>=0;s--){const i=this.enemies[s];!i||!this.frozenEnemies.has(i.id)||xe(e.x,e.y,t.x,t.y,i.x,i.y)<=i.radius+.11&&(this.frozenEnemies.delete(i.id),this.dragDidStitch=!0,i.armorShield=0,this.renderer.spawnBurstParticles(i.x,i.y,"#7df9ff",36),this.hitstopTimer=Math.max(this.hitstopTimer,.038),this.playCryoShatterAudio(i.x),this.haptic(18),this.shredEnemy(i,"#7df9ff","CRYO SHATTER"))}this.boss&&this.bossTelegraphed&&!this.onboarding.active&&xe(e.x,e.y,t.x,t.y,this.boss.x,this.boss.y)<=.24&&(this.dragDidStitch=!0,this.triggerBossCounterSlice(this.boss))}triggerBossCounterSlice(e){this.bossTelegraphed=!1,e.attackTimer+=1.65,e.vulnerableTimer=Math.max(e.vulnerableTimer,2.8),this.hitstopTimer=Math.max(this.hitstopTimer,.036),this.hitstopFlash=1,this.cameraPunch=Math.max(this.cameraPunch,.78),this.score+=Math.round(650*this.stats.shredScoreMultiplier),this.addResonance(.24),this.spawnPulse(e.x,e.y,.56,"#7df9ff",1.25),this.renderer.spawnBurstParticles(e.x,e.y,"#7df9ff",28),this.playSutureAudio(e.x),this.haptic(18),this.damageBoss(125,"COUNTER-SLICE",!0),this.spawnCallout(e.x,I(e.y+.2,-.45,.52),"COUNTER-SLICE +650","#7df9ff",1.15),this.hudDirty=!0}updateOnboardingBeats(e){if(this.onboardingPulseTimer-=e,this.onboardingGuidePhase=(this.onboardingGuidePhase+e*.72)%1,this.onboarding.step===0){if(!this.pointerDown){const t=this.onboardingGuidePhase,s=-.32+t*.6,i=.02+Math.sin(t*Math.PI)*.06;this.fluid.applyStylusStroke(s,i,.024,.002,.48,.05),this.onboardingPulseTimer<=0&&(this.onboardingPulseTimer=.95,this.spawnPulse(-.32,.02,.24,"#ffe184",.85))}return}if(this.onboarding.step===1){let t=this.holes[0];if(t||(t=this.trySpawnMetastableHole(-.04,.02,.062,.8)??this.holes[0]),this.enemies.length===0&&t){const s=Math.atan2(-t.y,-t.x)+.35;this.spawnEnemyAt("capillary_spider",I(t.x+Math.cos(s)*.16,-.6,.6),I(t.y+Math.sin(s)*.16,-.6,.6))}if(t){t.state==="metastable"?this.onboarding.stepProgress=I(1-t.metaTimer/Math.max(.1,t.metaDuration),.1,.95):this.onboarding.stepProgress=.95;const s=this.enemies[0];if(s){const i=t.x-s.x,a=t.y-s.y,o=Math.hypot(i,a)+.001,n=t.state==="ruptured"?t.radius*.85:.11;o>n&&(s.vx+=i/o*3.2*e,s.vy+=a/o*3.2*e)}this.onboardingPulseTimer<=0&&(this.onboardingPulseTimer=.7,this.spawnPulse(t.x,t.y,t.radius+.14,"#ffffff",.65))}return}if(this.onboarding.step===2){let t=this.holes[0];if(!t){const s=this.trySpawnMetastableHole(0,-.02,.09,.12);s&&(s.state="ruptured",s.radius=.14,t=s)}if(t&&this.onboardingPulseTimer<=0){this.onboardingPulseTimer=.85;const s=Math.max(.24,t.radius*1.65),i=.48,a=this.nextEntityId++;this.stitches.push({id:a,x1:t.x-Math.cos(i)*s,y1:t.y-Math.sin(i)*s,x2:t.x+Math.cos(i)*s,y2:t.y+Math.sin(i)*s,life:.68,maxLife:.68,isTesla:!1}),this.stitchMeta.set(a,{cx:t.x,cy:t.y,angle:i,baseSpan:s,isGuide:!0}),this.spawnPulse(t.x,t.y,t.radius+.16,"#ffd166",.78)}return}this.onboarding.step===3&&(this.pearls<1&&(this.pearls=this.stats.maxPearls),this.onboardingPulseTimer<=0&&(this.onboardingPulseTimer=.82,this.spawnPulse(0,0,.34,"#ff8fe8",.9),this.spawnPulse(0,0,.22,"#63e8ff",.75)))}clearGuideStitches(){for(let e=this.stitches.length-1;e>=0;e--)this.stitchMeta.get(this.stitches[e].id)?.isGuide&&(this.stitchMeta.delete(this.stitches[e].id),this.stitches.splice(e,1))}updateChamberFeatures(e){for(const t of this.chamber.features)if(t.kind==="rotating_arm"){const s=this.simTime*(t.speed??.6)+(t.phase??0),i=Math.cos(s)*t.radius,a=Math.sin(s)*t.radius,o=-Math.sin(s)*Math.sign(t.speed??1),n=Math.cos(s)*Math.sign(t.speed??1);for(const r of this.enemies)xe(0,0,i,a,r.x,r.y)<.09&&(r.vx+=o*1.4*e*10,r.vy+=n*1.4*e*10)}else t.kind==="molten_vent"&&!this.stats.thermalShield&&this.moltenSpawnCooldown<=0&&this.fluid.sampleThicknessNm(t.x,t.y)<22&&(this.trySpawnMetastableHole(t.x+(this.rng()-.5)*.08,t.y+(this.rng()-.5)*.08,.055),this.moltenSpawnCooldown=4.5);for(const t of this.twinDropTrackers)if(t.timer-=e,t.timer<=0){t.timer=t.feature.speed??4;const s=t.feature.x+(this.rng()-.5)*.24,i=t.feature.y+(this.rng()-.5)*.24;this.fluid.applyLeechDrain(s,i,.14,155),this.spawnPulse(s,i,.26,"#63d8ff",.8),this.playSfxSpatial("sfx_pearl_pop",.72,.7,s),this.spawnDewAt(s+.08,i-.06),this.fluid.sampleThicknessNm(s,i)<35&&this.trySpawnMetastableHole(s,i,.052)}}updateDelayedWaves(e){for(let t=this.delayedWaves.length-1;t>=0;t--){const s=this.delayedWaves[t];s.timer-=e,s.timer<=0&&(this.delayedWaves.splice(t,1),this.detonatePearlWaveAt(s.x,s.y,s.radius,s.strength,s.colorHex,!0))}}updateMicroPearls(e){for(let t=this.microPearls.length-1;t>=0;t--){const s=this.microPearls[t];s.life-=e,s.x+=s.vx*e,s.y+=s.vy*e;const i=Math.hypot(s.x,s.y);if(i>.84){const a=s.x/i,o=s.y/i,n=s.vx*a+s.vy*o;s.vx-=2*n*a,s.vy-=2*n*o,s.x=a*.82,s.y=o*.82,s.bouncesLeft-=1,this.detonatePearlWaveAt(s.x,s.y,.22,.55,"#c792ff",!1),this.playSfxSpatial("sfx_pearl_pop",1.45,.45,s.x)}for(const a of this.enemies)if(Math.hypot(a.x-s.x,a.y-s.y)<a.radius+.07){a.armorShield=0,a.hp-=55,a.stunTimer=Math.max(a.stunTimer,.6),a.hp<=0&&this.shredEnemy(a,"#c792ff","PRISM SPLIT"),s.life=0;break}(s.life<=0||s.bouncesLeft<0)&&this.microPearls.splice(t,1)}}updateSpawners(e){if(this.dewSpawnTimer-=e,this.dewSpawnTimer<=0&&this.dews.length<4&&!this.onboarding.active&&(this.dewSpawnTimer=3.2+this.rng()*1.6,this.spawnDew()),!this.onboarding.active&&(this.spawnTimer-=e,this.spawnTimer<=0&&this.enemies.length<this.chamber.maxEnemies)){const t=this.enemies.length<=1?.55:this.crescendoTriggered?.74:1;this.chamber.maxEnemies-this.enemies.length>=2&&!this.boss&&(this.enemies.length<=2||this.crescendoTriggered||this.packWaveCounter%2===0)?(this.spawnPredatorPack(),this.spawnTimer=this.chamber.spawnIntervalSec*1.12*t):(this.spawnEnemy(),this.spawnTimer=this.chamber.spawnIntervalSec*t*(.82+this.rng()*.26)),this.packWaveCounter+=1}}spawnPredatorPack(){const e=this.chamber.enemyMix,t=this.rng()*Math.PI*2,s=Math.max(1,this.chamber.maxEnemies-this.enemies.length),i=1-I(this.timeRemaining/Math.max(1,this.chamber.durationSec),0,1),a=.72;if(this.dews.length<4){const n=this.crescendoTriggered?.14:.24;this.spawnDewAt(Math.cos(t)*n,Math.sin(t)*n)}if((this.crescendoTriggered||i>.38)&&s>=4&&this.packWaveCounter%2===1){const n=e[0]??"capillary_spider",r=e[Math.min(e.length-1,1)]??"capillary_spider";[t-.16,t+.16,t+Math.PI-.16,t+Math.PI+.16].forEach((h,c)=>{this.spawnEnemyAt(c%2===0?n:r,Math.cos(h)*a,Math.sin(h)*a)});return}const o=Math.min(s,this.packWaveCounter%3===0||this.crescendoTriggered?3:2);if(o===3){const n=e[0]??"capillary_spider",r=e[Math.min(e.length-1,Math.floor(this.rng()*e.length))]??"capillary_spider",l=[[0,0,n],[-.22,.05,n],[.22,.05,r]];for(const[h,c,u]of l){const f=t+h,m=a+c;this.spawnEnemyAt(u,Math.cos(f)*m,Math.sin(f)*m)}}else for(let n=0;n<o;n++){const r=e[Math.floor(this.rng()*e.length)]??"capillary_spider",l=t+(n===0?-.28:.28);this.spawnEnemyAt(r,Math.cos(l)*a,Math.sin(l)*a)}}spawnEnemy(){const e=this.chamber.enemyMix,t=e[Math.floor(this.rng()*e.length)]??"capillary_spider",s=this.rng()*Math.PI*2,i=.72+this.rng()*.1;this.spawnEnemyAt(t,Math.cos(s)*i,Math.sin(s)*i)}spawnEnemyAt(e,t,s){const i={capillary_spider:50,meniscus_leech:65,prism_sentinel:80,rival_skimmer:70,thermal_mite:55},a={capillary_spider:.056,meniscus_leech:.062,prism_sentinel:.068,rival_skimmer:.06,thermal_mite:.052},o=this.nextEntityId++;this.enemies.push({id:o,kind:e,x:t,y:s,vx:-t*.24,vy:-s*.24,hp:i[e],maxHp:i[e],radius:a[e],phase:this.rng()*Math.PI*2,stunTimer:0,slowFactor:1,armorShield:e==="prism_sentinel"?1:0,trailTimer:0}),this.spawnPulse(t,s,.14,e==="prism_sentinel"?"#63e8ff":"#ff6b8b",.45)}spawnDew(){const e=this.rng()*Math.PI*2,t=.2+this.rng()*.44;this.spawnDewAt(Math.cos(e)*t,Math.sin(e)*t)}spawnDewAt(e,t){const s=["gold","magenta","emerald"],i=s[Math.floor(this.rng()*s.length)];this.dews.push({id:this.nextEntityId++,x:I(e,-.75,.75),y:I(t,-.75,.75),vx:0,vy:0,targetBand:i,life:11.5,maxLife:11.5,value:250})}updateDews(e){for(let t=this.dews.length-1;t>=0;t--){const s=this.dews[t];if(s.life-=e,s.life<=0){this.dews.splice(t,1);continue}const i=this.fluid.sampleGradient(s.x,s.y),a=this.fluid.sampleThicknessNm(s.x,s.y),o=a>=200&&a<=475?1.45:1,n=(1+this.stats.goldWaveSpeedBonus)*o;if(s.vx=(s.vx+i.x*58e-5*n)*Math.pow(.91,e*60),s.vy=(s.vy+i.y*58e-5*n)*Math.pow(.91,e*60),this.pointerDown){const l=this.pointerPos.x-s.x,h=this.pointerPos.y-s.y,c=Math.hypot(l,h);if(c<.135){this.collectDew(t);continue}if(c<.34){const u=(1-c/.34)*2.6*o;s.vx+=l/(c+.01)*u*e,s.vy+=h/(c+.01)*u*e}}s.x+=s.vx*e,s.y+=s.vy*e;const r=Math.hypot(s.x,s.y);r>.8&&(s.x=s.x/r*.8,s.y=s.y/r*.8,s.vx*=-.5,s.vy*=-.5)}}updateEnemies(e){for(let t=this.enemies.length-1;t>=0;t--){const s=this.enemies[t];if(s.hp<=0){this.enemyTelegraphed.delete(s.id),this.enemies.splice(t,1);continue}s.phase+=e*3.6,s.stunTimer=Math.max(0,s.stunTimer-e);const i=this.fluid.sampleThicknessNm(s.x,s.y),a=i>450?.62-this.stats.emeraldSlowBoost*.5:1,o=s.kind==="thermal_mite"&&this.isNearFeatureKind(s.x,s.y,"frost_vent",1.15)?.45:1;if(s.slowFactor=I(a*o,.25,1),this.isNearFeatureKind(s.x,s.y,"sunbeam",1)&&i>260){const c=36+this.stats.causticBurnDps;s.hp-=c*e,s.armorShield>0&&(s.armorShield=0,this.spawnCallout(s.x,s.y,"CAUSTIC CRACK!","#ffd166",.9))}else this.stats.causticBurnDps>0&&i>=330&&i<=470&&(s.hp-=this.stats.causticBurnDps*e);if(s.hp<=0){this.shredEnemy(s,"#ffd166","CAUSTIC");continue}if(this.stats.pinGravityPull>0)for(const c of this.chamber.features){if(c.kind!=="pin")continue;const u=c.x-s.x,f=c.y-s.y,m=Math.hypot(u,f);m>c.radius&&m<.44&&(s.vx+=u/m*this.stats.pinGravityPull*1.4*e,s.vy+=f/m*this.stats.pinGravityPull*1.4*e)}s.stunTimer<=0&&this.stepEnemyBehavior(s,e,i);const r=Math.pow(.91,e*60);s.vx*=r,s.vy*=r,s.x+=s.vx*e,s.y+=s.vy*e;const l=Math.hypot(s.vx,s.vy);l>.14&&this.fluid.applyWaveRipple(s.x,s.y,s.radius*1.6,-Math.min(.45,l*.38)*e*14);const h=Math.hypot(s.x,s.y);if(h>.84){const c=s.x/h,u=s.y/h;s.x=c*.84,s.y=u*.84,s.vx-=c*.4,s.vy-=u*.4}for(const c of this.chamber.features){if(c.kind!=="pin")continue;const u=s.x-c.x,f=s.y-c.y,m=Math.hypot(u,f),v=c.radius+s.radius;m<v&&m>.001&&(s.x=c.x+u/m*v,s.y=c.y+f/m*v)}}}stepEnemyBehavior(e,t,s){const i=s<150?1-this.stats.silverDrainResist:1;if(e.kind==="capillary_spider"){let a=Math.sin(this.simTime*.95+e.id)*.34,o=Math.cos(this.simTime*.85+e.id)*.34;if(this.pointerDown)a=this.pointerPos.x,o=this.pointerPos.y;else if(this.dews.length>0){const c=this.dews[e.id%this.dews.length];a=c.x,o=c.y}const n=a-e.x,r=o-e.y,l=Math.hypot(n,r)+.001,h=.72*e.slowFactor;e.vx+=(n/l*h+Math.cos(e.phase*2.1)*.14)*t*2.6,e.vy+=(r/l*h+Math.sin(e.phase*2.1)*.14)*t*2.6}else if(e.kind==="meniscus_leech"){const a=Math.hypot(e.x,e.y);a>.46&&(e.vx+=-e.x/a*.28*e.slowFactor*t*2.3,e.vy+=-e.y/a*.28*e.slowFactor*t*2.3),this.fluid.applyLeechDrain(e.x,e.y,.11,58*i*t),e.trailTimer+=t,e.trailTimer>1.75&&s<75&&!this.enemyTelegraphed.has(e.id)&&(this.enemyTelegraphed.add(e.id),this.spawnPulse(e.x,e.y,.17,"#e642ff",.72)),e.trailTimer>2.2&&s<38&&(e.trailTimer=0,this.enemyTelegraphed.delete(e.id),this.trySpawnMetastableHole(e.x,e.y,.054))}else if(e.kind==="prism_sentinel"){const a=Math.atan2(e.y,e.x)+t*.58*e.slowFactor,o=.42+Math.sin(e.phase*.7)*.16,n=Math.cos(a)*o,r=Math.sin(a)*o;e.vx+=(n-e.x)*2*t,e.vy+=(r-e.y)*2*t,this.fluid.applyLeechDrain(e.x,e.y,.08,22*i*t)}else if(e.kind==="rival_skimmer"){const a=Math.sin(this.simTime*.9+e.id*1.7)*.62,o=Math.sin(this.simTime*1.8+e.id*1.1)*.46,n=a-e.x,r=o-e.y,l=Math.hypot(n,r)+.001;e.vx+=n/l*1.02*e.slowFactor*t*2.7,e.vy+=r/l*1.02*e.slowFactor*t*2.7,this.fluid.applyLeechDrain(e.x-e.vx*.06,e.y-e.vy*.06,.09,46*i*t),e.trailTimer+=t,e.trailTimer>2.7&&s<80&&!this.enemyTelegraphed.has(e.id)&&(this.enemyTelegraphed.add(e.id),this.spawnPulse(e.x,e.y,.16,"#ff52d9",.72)),e.trailTimer>3.15&&s<42&&(e.trailTimer=0,this.enemyTelegraphed.delete(e.id),this.trySpawnMetastableHole(e.x,e.y,.054))}else if(e.kind==="thermal_mite"){const o=!this.stats.thermalShield&&this.isNearFeatureKind(e.x,e.y,"molten_vent",1.3)?1.6:1.05,n=e.phase*1.45+Math.sin(this.simTime*2.1+e.id);e.vx+=Math.cos(n)*.8*e.slowFactor*o*t*2.5,e.vy+=Math.sin(n)*.8*e.slowFactor*o*t*2.5,this.stats.thermalShield||this.fluid.applyLeechDrain(e.x,e.y,.085,38*i*t)}}shredEnemy(e,t,s){const i=this.enemies.indexOf(e);i!==-1&&this.enemies.splice(i,1),this.enemyTelegraphed.delete(e.id),this.shredsTotal+=1,this.shredStreak=Math.min(16,this.shredStreak+1);const a=this.overdriveActive?7:9;this.chain=this.shredStreak>=a?5:this.shredStreak>=6?4:this.shredStreak>=4?3:this.shredStreak>=2?2:1,this.chainDecayTimer=this.overdriveActive?2.9:2.55,this.bestChainInRun=Math.max(this.bestChainInRun,this.chain);const o=this.act.number===1&&this.focalSpot!==null&&Math.hypot(e.x-this.focalSpot.x,e.y-this.focalSpot.y)<=this.focalSpot.radius+.08,n=[0,260,480,920,1750,3200,4800][this.chain]??260,r=this.overdriveActive?1.5:1,l=o?2:1,h=Math.round(n*this.stats.shredScoreMultiplier*r*l);if(this.score+=h,this.pearlCharge+=this.stats.shredPearlRefill+(o?.28:0),this.checkPearlRefill(),this.addResonance(.18+Math.min(.18,this.chain*.045)),this.overdriveActive&&this.queueZoneCascade(e.x,e.y,n,t),this.chain>=3&&(this.chainBloom=Math.min(1,this.chain>=5?1:this.chain===4?.85:.58),this.spawnPulse(e.x,e.y,.52+this.chain*.06,this.chain>=5?"#ff7be8":"#ffd86b",1.15),this.chain>=4&&this.spawnPulse(0,0,.92,"#63e8ff",.85)),this.overdriveActive){this.spawnPulse(e.x,e.y,.38,"#ffd86b",.95),this.renderer.spawnBurstParticles(e.x,e.y,"#ffd86b",14);const d=this.holes[0];for(const p of this.enemies){const y=Math.hypot(p.x-e.x,p.y-e.y);if(y>.01&&y<.48){const x=d?d.x-p.x:e.x-p.x,b=d?d.y-p.y:e.y-p.y,w=Math.max(.02,Math.hypot(x,b));p.vx+=x/w*1.45,p.vy+=b/w*1.45}}}const c=this.onboarding.active&&this.onboarding.step===1,u=this.chain>=2||c;this.chain>=4?(this.hitstopTimer=.088,this.cameraPunch=1,this.shakeAmount=Math.min(1,this.shakeAmount+.82)):this.chain===3?(this.hitstopTimer=.082,this.cameraPunch=Math.max(this.cameraPunch,.8),this.shakeAmount=Math.min(1,this.shakeAmount+.62)):u?(this.hitstopTimer=.08,this.cameraPunch=Math.max(this.cameraPunch,.64),this.shakeAmount=Math.min(1,this.shakeAmount+.48)):(this.hitstopTimer=.048,this.cameraPunch=Math.max(this.cameraPunch,.36),this.shakeAmount=Math.min(1,this.shakeAmount+.34)),this.hitstopFlash=u?1:.88;const f=22+Math.min(18,this.chain*4);this.renderer.spawnBurstParticles(e.x,e.y,t,f),this.renderer.spawnBurstParticles(e.x,e.y,this.chain>=3?"#ffd166":"#a8e8ff",10),this.spawnPulse(e.x,e.y,u?.28:.18,this.chain>=3?"#ffd166":"#e8f6ff",u?.9:.55);const m=c?Math.max(2,this.chain):this.chain;this.playComboAudio(m,e.x),this.haptic(u?18:12);const v=this.chain>=5?"16× TRANSCEND":this.chain===4?"8× SOVEREIGN":this.chain===3?"4× CASCADE":this.chain===2?"2× CHAIN":s??"SHRED";this.spawnCallout(e.x,e.y,`${v} +${h}`,this.chain>=3?"#ffd166":"#ffffff",.98+Math.min(.48,this.chain*.11)),c&&this.advanceOnboarding(2),this.hudDirty=!0}updateBoss(e){const t=this.boss;if(!t)return;t.hitFlash=Math.max(0,t.hitFlash-e*4.5),t.vulnerableTimer=Math.max(0,t.vulnerableTimer-e),this.bossInvulnTimer=Math.max(0,this.bossInvulnTimer-e),this.bossDamageIcd=Math.max(0,this.bossDamageIcd-e),t.angle+=e*(.55+t.phaseIndex*.28),this.fluid.applyWaveRipple(t.x,t.y,.18,-.32*e*12);const s=t.hp/t.maxHp,i=s<=.33?2:s<=.66?1:0;if(i>t.phaseIndex){t.phaseIndex=i,this.bossInvulnTimer=1.4,this.bossDamageIcd=.75,t.attackTimer=1.35,this.bossTelegraphed=!1,this.score+=Math.round(1200*this.stats.shredScoreMultiplier),this.fluid.applyPearlWave(t.x,t.y,.72,1.25);for(let r=this.holes.length-1;r>=0;r--){const l=this.holes[r];Math.hypot(l.x-t.x,l.y-t.y)<.48&&(this.fluid.applyHealPatch(l.x,l.y,l.radius+.16,175),this.holes.splice(r,1))}this.hitstopTimer=.052,this.hitstopFlash=1,this.cameraPunch=1,this.cameraZoom=1,this.shakeAmount=.96,this.spawnPulse(t.x,t.y,.86,"#ff5d8f",1.3),this.spawnPulse(t.x,t.y,.56,"#ffd86b",1.05),this.renderer.spawnBurstParticles(t.x,t.y,"#ff5d8f",36),this.renderer.spawnBurstParticles(t.x,t.y,"#ffd166",20),this.playSfxSpatial("sfx_boss_hit",.76,1.05,t.x),this.playSubThumpAudio(1,82),this.haptic(24),this.callouts=[];const o=i===1?"II":"III",n=t.def.phases[i];this.bossPhaseBanner=`PHASE ${o} · ${n.label.toUpperCase()}`,this.bossPhaseBannerTimer=2.6,this.spawnCallout(t.x,I(t.y+.24,-.45,.52),`PHASE ${o} BREAK!`,"#ff8fab",1.16),t.def.id==="boss_broodmother"&&(t.silkNodes=this.buildBossSilkNodes(t.def.id,3+i)),this.hudDirty=!0}const a=t.def.phases[t.phaseIndex];if(t.def.id==="boss_broodmother"){t.x=Math.cos(t.angle*.55)*.18,t.y=Math.sin(t.angle*.75)*.16;for(const o of t.silkNodes)o.active&&this.fluid.applyLeechDrain(o.x,o.y,.1,(26+t.phaseIndex*10)*e)}else if(t.def.id==="boss_helios"){t.x=Math.cos(t.angle*.85)*.36,t.y=Math.sin(t.angle*.85)*.36;const o=Math.cos(t.angle*1.4)*.52,n=Math.sin(t.angle*1.4)*.52;this.fluid.applyLeechDrain(o,n,.11,(34+t.phaseIndex*12)*e)}else if(t.def.id==="boss_lung")t.x=Math.sin(t.angle*.4)*.08,t.y=Math.cos(t.angle*.4)*.08,t.domeRadius=Math.min(.56,t.domeRadius+e*(.042+t.phaseIndex*.018)),this.fluid.applyLeechDrain(t.x,t.y,t.domeRadius*.9,28*e);else if(t.def.id==="boss_sovereign"){const o=this.pointerDown?-this.pointerPos.x*.72:Math.cos(t.angle)*.44,n=this.pointerDown?-this.pointerPos.y*.72:Math.sin(t.angle*1.2)*.42,r=t.x,l=t.y;t.x+=(o-t.x)*Math.min(1,e*(2.6+t.phaseIndex*.8)),t.y+=(n-t.y)*Math.min(1,e*(2.6+t.phaseIndex*.8)),this.fluid.applyStylusStroke(t.x,t.y,t.x-r,t.y-l,.55,.85+t.phaseIndex*.2)}else if(t.def.id==="boss_absolute_zero"){t.x=Math.sin(t.angle*.5)*.14,t.y=Math.cos(t.angle*.65)*.14,this.fluid.applyWaveRipple(t.x,t.y,.34,-.78*e*14);const o=t.angle*2.1;this.fluid.applyLeechDrain(Math.cos(o)*.45,Math.sin(o)*.45,.15,(42+t.phaseIndex*14)*e)}t.attackTimer-=e,t.attackTimer<=.75&&!this.bossTelegraphed&&(this.bossTelegraphed=!0,this.spawnPulse(t.x,t.y,.36,"#ff8fab",.88)),t.attackTimer<=0&&(t.attackTimer=a.attackIntervalSec,this.bossTelegraphed=!1,this.executeBossPattern(t,a.pattern))}executeBossPattern(e,t){if(t==="silk_drain"){for(const i of e.silkNodes)i.active||(i.active=!0);const s=e.silkNodes[Math.floor(this.rng()*Math.max(1,e.silkNodes.length))];s&&(this.trySpawnMetastableHole(s.x,s.y,.055),this.spawnPulse(s.x,s.y,.24,"#e89b5a",.7)),this.enemies.length<this.chamber.maxEnemies&&this.spawnEnemyAt("capillary_spider",e.x+.12,e.y)}else if(t==="prism_sweep"){const s=2+e.phaseIndex;for(let i=0;i<s;i++){const a=e.angle+i/s*Math.PI*2,o=Math.cos(a)*.45,n=Math.sin(a)*.45;this.spawnPulse(o,n,.26,"#ffd166",.85),this.fluid.applyLeechDrain(o,n,.14,145),i===0&&this.trySpawnMetastableHole(o,n,.055)}}else if(t==="pressure_dome"){const s=2+e.phaseIndex;for(let i=0;i<s;i++){const a=e.angle+i/s*Math.PI*2,o=e.x+Math.cos(a)*Math.max(.24,e.domeRadius),n=e.y+Math.sin(a)*Math.max(.24,e.domeRadius);this.trySpawnMetastableHole(I(o,-.66,.66),I(n,-.66,.66),.055)}this.spawnPulse(e.x,e.y,e.domeRadius+.18,"#ff7b4a",1)}else if(t==="mirror_wake")this.trySpawnMetastableHole(I(e.x,-.66,.66),I(e.y,-.66,.66),.058),this.enemies.length<this.chamber.maxEnemies&&this.spawnEnemyAt("rival_skimmer",-e.x*.6,-e.y*.6);else if(t==="zero_collapse"){const s=2+e.phaseIndex;for(let i=0;i<s;i++){const a=e.angle*1.5+i/s*Math.PI*2;this.trySpawnMetastableHole(Math.cos(a)*.46,Math.sin(a)*.46,.058)}this.spawnPulse(0,0,.78,"#b88cff",1.05),this.playSfxSpatial("sfx_meta_crackle",.82,.95,0)}}damageBoss(e,t,s=!1){const i=this.boss;if(!i||this.bossInvulnTimer>0||!s&&this.bossDamageIcd>0)return;const a=i.vulnerableTimer>0?1.55:1,o=Math.round(i.maxHp*.22),n=Math.min(o,Math.round(e*(1+this.stats.bossDamageBonus)*a));i.hp=Math.max(0,i.hp-n),i.hitFlash=1,this.bossDamageIcd=.75,this.score+=Math.round(n*3.4*this.stats.shredScoreMultiplier),this.addResonance(.26),this.hitstopTimer=Math.max(this.hitstopTimer,.06),this.hitstopFlash=Math.max(this.hitstopFlash,.9),this.cameraPunch=Math.max(this.cameraPunch,.62),this.tiltRecoil.x=I(this.tiltRecoil.x+i.x*.32,-.4,.4),this.tiltRecoil.y=I(this.tiltRecoil.y+i.y*.32,-.4,.4),this.fluid.applyWaveRipple(i.x,i.y,.28,-1.85),this.shakeAmount=Math.min(1,this.shakeAmount+.48),this.renderer.spawnBurstParticles(i.x,i.y,"#ffd166",26),this.playSfxSpatial("sfx_boss_hit",1,.98,i.x),this.haptic(18),this.spawnCallout(i.x,i.y+.1,`${t} -${n}`,"#ffd166",1.12),this.hudDirty=!0}updateHolesAndRims(e){let t=0;const s=this.getEffectiveBoundaryRadius();for(let i=this.holes.length-1;i>=0&&this.holes.length!==0;i--){const a=this.holes[i];if(!a)continue;if(a.age+=e,a.state==="metastable"){if(a.metaTimer-=e,a.radius=.056+(1-I(a.metaTimer/Math.max(.1,a.metaDuration),0,1))*.028,this.fluid.applyHoleVoid(a.x,a.y,a.radius,!1),a.metaTimer<.48){const r=a.radius+.22;for(const l of this.enemies){const h=a.x-l.x,c=a.y-l.y,u=Math.hypot(h,c);if(u>.02&&u<r){const f=1-u/r;l.vx+=h/u*(1.85*f)*e,l.vy+=c/u*(1.85*f)*e}}}a.metaTimer<=0&&(a.state="ruptured",a.radius=.098,this.shakeAmount=Math.min(1,this.shakeAmount+.28),this.cameraPunch=Math.max(this.cameraPunch,.28),this.renderer.spawnBurstParticles(a.x,a.y,"#ffffff",18),this.spawnPulse(a.x,a.y,.22,"#e8f6ff",.72),this.playSfxSpatial("sfx_rupture_pop",1,.96,a.x),this.haptic(8),this.simTime-this.lastSnapPopCalloutTime>=.65&&(!this.boss||this.callouts.length<2)&&(this.lastSnapPopCalloutTime=this.simTime,this.spawnCallout(a.x,a.y,"SNAP-POP!","#ffffff",1.02)))}else{let r=1;this.isNearFeatureKind(a.x,a.y,"frost_vent",1.15)&&(r*=.56),!this.stats.thermalShield&&this.isNearFeatureKind(a.x,a.y,"molten_vent",1.15)&&(r*=1.38),this.onboarding.active&&this.onboarding.step===2&&(r*=.24),a.radius+=.145*this.stats.tearExpandScale*r*e,this.fluid.applyHoleVoid(a.x,a.y,a.radius,!0);const l=a.radius+.088+this.stats.rimShredRadiusBonus*.14,h=l+.17;for(let c=this.enemies.length-1;c>=0&&this.enemies.length!==0;c--){const u=this.enemies[c];if(!u)continue;const f=a.x-u.x,m=a.y-u.y,v=Math.hypot(f,m);if(v<=l+u.radius){if(u.armorShield>0)u.armorShield=0,u.stunTimer=.7,u.vx+=-f/(v+.01)*1.45,u.vy+=-m/(v+.01)*1.45,this.spawnCallout(u.x,u.y,"ARMOR BROKEN!","#63e8ff",.98),this.renderer.spawnBurstParticles(u.x,u.y,"#63e8ff",16),this.playSfxSpatial("sfx_rupture_pop",1.32,.75,u.x);else if(a.kills+=1,this.shredEnemy(u,"#ffffff"),this.holes[i]!==a)break}else if(v<=h+u.radius){const d=I(1-(v-(l+u.radius))/.17,0,1),p=1/Math.max(.01,v),y=(2.8+d*4.8)*e;u.vx+=f*p*y,u.vy+=m*p*y;const x=Math.sin(this.simTime*54+u.id*7.3)*.011*d;u.x+=-m*p*x,u.y+=f*p*x}}if(this.boss){const c=Math.hypot(this.boss.x-a.x,this.boss.y-a.y),u=this.boss.def.id==="boss_lung"?Math.max(.2,this.boss.domeRadius):.18;if(c<=l+u){const f=175+this.chain*32;this.boss.def.id==="boss_lung"&&(this.boss.domeRadius=.14),this.damageBoss(f,"RIM SHATTER"),this.fluid.applyHealPatch(a.x,a.y,a.radius+.16,180),this.holes.splice(i,1);continue}for(const f of this.boss.silkNodes)f.active&&Math.hypot(f.x-a.x,f.y-a.y)<=l+.06&&(f.active=!1,this.renderer.spawnBurstParticles(f.x,f.y,"#ff5d8f",20),this.playSfxSpatial("sfx_stitch_weld",1.32,.9,f.x),this.damageBoss(95,"VEIN SEVERED"))}}const o=Math.hypot(a.x,a.y)+a.radius,n=s-o;if(a.dangerRatio=I(1-n/.28,0,1),t=Math.max(t,a.dangerRatio),n<=0)if(this.onboarding.active)a.x*=.55,a.y*=.55,a.radius=Math.min(a.radius,.18),this.spawnCallout(a.x,a.y,"SLASH TO SEAL!","#ffd166",1.02);else if(this.stats.rimGraceShield&&!this.rimGraceUsed)this.rimGraceUsed=!0,this.rimBreachCooldown=.95,a.x*=.55,a.y*=.55,a.radius=.12,this.fluid.applyPearlWave(a.x,a.y,.52,1.25),this.spawnPulse(a.x,a.y,.6,"#ffd782",1.2),this.playStitchAudio(!0,.2,a.x),this.shakeAmount=.9,this.cameraPunch=.72,this.spawnCallout(a.x,a.y,"RIM SAFEGUARD!","#ffd782",1.12),this.hudDirty=!0;else if(this.rimBreachCooldown>0){this.fluid.applyHealPatch(a.x,a.y,a.radius+.18,175),this.holes.splice(i,1);continue}else if(this.rimShields>1){this.rimShields-=1,this.rimIntegrity=this.rimShields/this.maxRimShields,this.zeroPopBonus=!1,this.rimBreachCooldown=.95,this.fluid.applyHealPatch(a.x,a.y,a.radius+.24,210),this.fluid.applyPearlWave(0,0,.85,.9),this.holes.splice(i,1);for(const r of this.holes)r.x*=.65,r.y*=.65,r.radius=Math.min(r.radius,.14);this.hitstopTimer=.105,this.hitstopFlash=1,this.cameraPunch=.92,this.shakeAmount=.88,this.spawnPulse(0,0,.92,"#ff7b89",1.25),this.spawnPulse(0,0,.58,"#ffd166",.95),this.renderer.spawnBurstParticles(a.x*.85,a.y*.85,"#ff8fab",30),this.playSfxSpatial("sfx_rim_shatter",1.22,.88,a.x),this.playStitchAudio(!0,.25,0),this.playSubThumpAudio(.95,78),this.haptic(24),this.callouts=[],this.spawnCallout(0,.14,this.rimShields===1?"LAST SHIELD!":`SHIELD (${this.rimShields} LEFT)`,this.rimShields===1?"#ff6b8b":"#ffd166",1.15),this.hudDirty=!0;continue}else{this.rimShields=0,this.rimIntegrity=0,this.triggerDefeat("RIM RUPTURED");return}}this.rimDanger=t,this.rimDanger>.56&&this.playSfxSpatial("sfx_rim_warning",.95+this.rimDanger*.28,.78,0)}getEffectiveBoundaryRadius(){switch(this.chamber.frameShape){case"hex":return .91;case"split":case"crucible":return .92;default:return .95}}updateStitches(e){for(let t=this.stitches.length-1;t>=0;t--){const s=this.stitches[t];if(s.life-=e,s.life<=0){this.stitchMeta.delete(s.id),this.stitches.splice(t,1);continue}const i=this.stitchMeta.get(s.id);if(i){const a=s.maxLife-s.life;if(i.isGuide){const o=I(a/(s.maxLife*.55),0,1),n=Math.cos(i.angle),r=Math.sin(i.angle);s.x1=i.cx-n*i.baseSpan,s.y1=i.cy-r*i.baseSpan,s.x2=i.cx+n*i.baseSpan*(o*2-1),s.y2=i.cy+r*i.baseSpan*(o*2-1)}else{const o=I(s.life/Math.max(.05,s.maxLife),0,1),n=1+Math.exp(-a*10.5)*Math.cos(a*30)*.34-(1-o)*.26,r=Math.max(.08,i.baseSpan*n),l=Math.cos(i.angle),h=Math.sin(i.angle);s.x1=i.cx-l*r,s.y1=i.cy-h*r,s.x2=i.cx+l*r,s.y2=i.cy+h*r}}}}updatePulses(e){for(let t=this.pulses.length-1;t>=0;t--){const s=this.pulses[t];s.life-=e*2.1,s.radius=s.maxRadius*(1-I(s.life,0,1)),s.life<=0&&this.pulses.splice(t,1)}}updateCallouts(e){for(let t=this.callouts.length-1;t>=0;t--){const s=this.callouts[t];s.life-=e,s.y+=e*.11,s.life<=0&&this.callouts.splice(t,1)}}spawnPulse(e,t,s,i,a){this.pulses.push({id:this.nextEntityId++,x:e,y:t,radius:.02,maxRadius:s,life:1,strength:a,colorHex:i})}spawnCallout(e,t,s,i,a=1){const o=s.includes("OVERDRIVE")||s.includes("PRISM ZONE")||s.includes("BRINK WELD")||s.includes("COUNTER-SLICE")||s.includes("SYNERGY")||s.includes("SOLAR OVERLOAD")||s.includes("SUTURE HARMONY")||s.includes("GRAVITY WELL")||s.includes("AEGIS ALCHEMY")||s.includes("32×")||s.includes("PHASE")||s.includes("CRESCENDO")||s.includes("CLUTCH WELD")||s.includes("DOUBLE SUTURE")||s.includes("SOLAR SCORCH")||s.includes("THUNDER CHAIN")||s.includes("16×");for(o?this.callouts=this.callouts.filter(l=>l.text.includes("OVERDRIVE")||l.text.includes("PHASE")):/^(2×|4×|8×|16×)/.test(s)&&(this.callouts=this.callouts.filter(l=>!/^(2×|4×|8×|SHRED)/.test(l.text)));this.callouts.length>=3;)this.callouts.shift();const n=I(e,-.52,.52);let r=I(t,-.58,.58);for(let l=0;l<5&&this.callouts.some(c=>Math.abs(c.x-n)<.68&&Math.abs(c.y-r)<.25);l++)r=r<.36?r+.26:r-.26;this.callouts.push({id:this.nextEntityId++,x:n,y:I(r,-.62,.62),text:s,color:i,scale:I(a,.85,1.15),life:o?1.15:.92,maxLife:o?1.15:.92})}advanceOnboarding(e){if(this.onboardingPulseTimer=.05,e===1){this.onboarding={active:!0,step:1,stepProgress:.1,promptTitle:"2/4  LET IT POP TO SHRED",promptHint:"Watch the expanding rim shatter the spider."};const t=this.holes[0]??this.trySpawnMetastableHole(-.04,.02,.062,.85);if(t){t.metaTimer=Math.min(t.metaTimer,.85);const s=I(t.x+.15,-.55,.55),i=I(t.y+.05,-.55,.55);this.spawnEnemyAt("capillary_spider",s,i)}this.playOnboardingAudio(0)}else if(e===2){if(this.onboarding={active:!0,step:2,stepProgress:0,promptTitle:"3/4  SLASH ACROSS THE HOLE",promptHint:"Swipe straight through the black tear to weld it shut."},this.holes.length===0){const t=this.trySpawnMetastableHole(0,-.02,.12,.08);t&&(t.state="ruptured",t.radius=.14)}else{const t=this.holes[0];t.state="ruptured",t.radius=I(t.radius,.13,.22),t.x=I(t.x,-.35,.35),t.y=I(t.y,-.35,.35)}this.playOnboardingAudio(1)}else if(e===3){this.clearGuideStitches();for(const t of this.holes)this.fluid.applyHealPatch(t.x,t.y,t.radius+.14,160);this.holes=[],this.onboarding={active:!0,step:3,stepProgress:0,promptTitle:"4/4  TAP FOR SHOCKWAVE",promptHint:"Tap anywhere to blast enemies back and heal the film."},this.pearls=this.stats.maxPearls,this.spawnEnemyAt("capillary_spider",-.24,.12),this.spawnEnemyAt("capillary_spider",.24,-.1),this.playOnboardingAudio(2)}else this.clearGuideStitches(),this.onboarding={active:!1,step:4,stepProgress:1,promptTitle:"",promptHint:""},this.save={...this.save,onboardingCompleted:!0},te(this.save),this.score+=500,this.spawnTimer=1.6,this.spawnPredatorPack(),this.spawnCallout(0,.14,"READY · +500","#ffd166",1.1),this.playOnboardingAudio(3);this.notifyUI()}isNearFeatureKind(e,t,s,i){for(const a of this.chamber.features)if(a.kind===s&&Math.hypot(e-a.x,t-a.y)<=a.radius*i)return!0;return!1}triggerVictory(){if(this.mode==="endless"){this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.playOverdriveAudio(),this.renderer.spawnBurstParticles(0,0,"#ffd86b",42),this.haptic(24),this.earnedEssences=this.chamber.essenceReward,this.save={...this.save,essences:this.save.essences+this.earnedEssences,endlessBestScore:Math.max(this.save.endlessBestScore,Math.round(this.score)),endlessBestWave:Math.max(this.save.endlessBestWave,this.endlessWave)},te(this.save),this.openReagentDraft();return}if(this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.audio.playMusic("bgm_victory"),this.audio.playVo("vo_victory"),this.renderer.spawnBurstParticles(0,0,"#ffd166",45),this.haptic(24),this.boss&&this.boss.hp<=0){const s=Math.round(this.chamber.parScore*.35)+this.rimShields*600+this.clutchWeldsTotal*500;this.score+=s}let e=Li(Math.round(this.score),this.bestChainInRun,this.zeroPopBonus,this.chamber.parScore,this.chamber.parChain);if(this.boss&&this.boss.hp<=0)e<2&&this.score>=this.chamber.parScore*.72&&(e=2),this.score>=this.chamber.parScore&&(this.zeroPopBonus||this.bestChainInRun>=2||this.clutchWeldsTotal>=1)&&(e=3);else{const s=Math.max(4,this.chamber.parChain*2);e===3&&(this.shredsTotal<s||this.bestChainInRun<2&&this.clutchWeldsTotal<2)&&(e=2),e>=2&&this.shredsTotal<2&&(e=1)}this.earnedStars=e,this.earnedEssences=this.chamber.essenceReward+e*40+(this.zeroPopBonus?50:0);const t={...this.save,essences:this.save.essences+this.earnedEssences,chambers:{...this.save.chambers},dailyRecords:{...this.save.dailyRecords}};if(this.mode==="campaign"){const s=t.chambers[this.chamber.id];t.chambers[this.chamber.id]={cleared:!0,stars:Math.max(s?.stars??0,e),bestScore:Math.max(s?.bestScore??0,Math.round(this.score)),bestChain:Math.max(s?.bestChain??0,this.bestChainInRun)},t.highestUnlockedIndex=Math.min(K.length,Math.max(t.highestUnlockedIndex,this.chamber.index+1))}else if(this.mode==="daily"){const s=jt(t,this.activeDailyKey,this.score);this.dailyNewBest=s.isNewBest,this.save=s.save,this.phase="victory",this.notifyUI();return}this.save=t,te(this.save),this.phase="victory",this.notifyUI()}triggerDefeat(e){if(this.audio.setDragHum(!1,0,350),this.audio.setTension(0),this.setComboAudioIntensity(0,!1),this.audio.playSfx("sfx_rim_shatter",1,1),this.renderer.spawnBurstParticles(0,0,"#ff5d8f",42),this.shakeAmount=1,this.cameraPunch=.85,this.rimIntegrity=0,this.zeroPopBonus=!1,this.haptic(24),this.spawnCallout(0,.08,e,"#ff6b8b",1.3),this.mode==="endless")this.save={...this.save,endlessBestScore:Math.max(this.save.endlessBestScore,Math.round(this.score)),endlessBestWave:Math.max(this.save.endlessBestWave,this.endlessWave)},te(this.save);else if(this.mode==="daily"){const t=jt(this.save,this.activeDailyKey,this.score);this.dailyNewBest=t.isNewBest,this.save=t.save}this.phase="defeat",this.notifyUI()}haptic(e){if(this.save.hapticsEnabled)try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}installDiagnosticHandle(){const e=window;e.__NEWTON_BLACK__={getHud:()=>this.getHud(),getSave:()=>this.getSave(),resetOnboarding:()=>this.resetOnboarding(),startChamber:t=>this.startCampaignChamber(t),openPhase:t=>{t==="title"?this.returnToTitle():t==="atlas"?this.openAtlas():t==="atelier"?this.openAtelier():t==="codex"?this.openCodex():t==="settings"?this.openSettings():t==="reagent_draft"?this.openReagentDraft():t==="victory"?this.triggerVictory():t==="defeat"?this.triggerDefeat("DIAGNOSTIC TEST"):t==="playing"?this.continueCampaign():t==="paused"&&(this.phase="paused",this.notifyUI())},triggerDemoBurst:()=>{this.fluid.applyPearlWave(0,0,.55,1.25),this.spawnPulse(0,0,.62,"#ffd166",1.15),this.renderer.spawnBurstParticles(0,0,"#ffd166",32),this.trySpawnMetastableHole(.18,-.1,.075)},getPerformance:()=>{const t=this.renderer.getQualityGovernor();return{fps:t.fps,tier:t.tier,dprCap:t.dprCap,bloomEnabled:t.bloomEnabled,meshSegments:t.meshSegments}}}}}function Yt(g,e){if(e===Hs)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),g;if(e===Mt||e===us){let t=g.getIndex();if(t===null){const o=[],n=g.getAttribute("position");if(n!==void 0){for(let r=0;r<n.count;r++)o.push(r);g.setIndex(o),t=g.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),g}const s=t.count-2,i=[];if(e===Mt)for(let o=1;o<=s;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<s;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=g.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),g}class zi extends Ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qi(t)}),this.register(function(t){return new Ki(t)}),this.register(function(t){return new sa(t)}),this.register(function(t){return new ia(t)}),this.register(function(t){return new aa(t)}),this.register(function(t){return new Yi(t)}),this.register(function(t){return new Zi(t)}),this.register(function(t){return new Xi(t)}),this.register(function(t){return new Qi(t)}),this.register(function(t){return new $i(t)}),this.register(function(t){return new Ji(t)}),this.register(function(t){return new ji(t)}),this.register(function(t){return new ta(t)}),this.register(function(t){return new ea(t)}),this.register(function(t){return new Vi(t)}),this.register(function(t){return new oa(t)}),this.register(function(t){return new na(t)})}load(e,t,s,i){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ve.extractUrlBase(e);o=Ve.resolveURL(l,this.path)}else o=Ve.extractUrlBase(e);this.manager.itemStart(e);const n=function(l){i?i(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},r=new ms(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,function(l){try{a.parse(l,o,function(h){t(h),a.manager.itemEnd(e)},n)}catch(h){n(h)}},s,n)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,s,i){let a;const o={},n={},r=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(r.decode(new Uint8Array(e,0,4))===ks){try{o[B.KHR_BINARY_GLTF]=new ra(e)}catch(c){i&&i(c);return}a=JSON.parse(o[B.KHR_BINARY_GLTF].content)}else a=JSON.parse(r.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new xa(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const c=this.pluginCallbacks[h](l);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),n[c.name]=c,o[c.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const c=a.extensionsUsed[h],u=a.extensionsRequired||[];switch(c){case B.KHR_MATERIALS_UNLIT:o[c]=new Ui;break;case B.KHR_DRACO_MESH_COMPRESSION:o[c]=new la(a,this.dracoLoader);break;case B.KHR_TEXTURE_TRANSFORM:o[c]=new ca;break;case B.KHR_MESH_QUANTIZATION:o[c]=new ha;break;default:u.indexOf(c)>=0&&n[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}l.setExtensions(o),l.setPlugins(n),l.parse(s,i)}parseAsync(e,t){const s=this;return new Promise(function(i,a){s.parse(e,t,i,a)})}}function Wi(){let g={};return{get:function(e){return g[e]},add:function(e,t){g[e]=t},remove:function(e){delete g[e]},removeAll:function(){g={}}}}const B={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Vi{constructor(e){this.parser=e,this.name=B.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let s=0,i=t.length;s<i;s++){const a=t[s];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,s="light:"+e;let i=t.cache.get(s);if(i)return i;const a=t.json,r=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const h=new k(16777215);r.color!==void 0&&h.setRGB(r.color[0],r.color[1],r.color[2],ce);const c=r.range!==void 0?r.range:0;switch(r.type){case"directional":l=new Tt(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Dt(h),l.distance=c;break;case"spot":l=new ps(h),l.distance=c,r.spot=r.spot||{},r.spot.innerConeAngle=r.spot.innerConeAngle!==void 0?r.spot.innerConeAngle:0,r.spot.outerConeAngle=r.spot.outerConeAngle!==void 0?r.spot.outerConeAngle:Math.PI/4,l.angle=r.spot.outerConeAngle,l.penumbra=1-r.spot.innerConeAngle/r.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+r.type)}return l.position.set(0,0,0),l.decay=2,re(l,r),r.intensity!==void 0&&(l.intensity=r.intensity),l.name=t.createUniqueName(r.name||"light_"+e),i=Promise.resolve(l),t.cache.add(s,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,s=this.parser,a=s.json.nodes[e],n=(a.extensions&&a.extensions[this.name]||{}).light;return n===void 0?null:this._loadLight(n).then(function(r){return s._getNodeRef(t.cache,n,r)})}}class Ui{constructor(){this.name=B.KHR_MATERIALS_UNLIT}getMaterialType(){return le}extendParams(e,t,s){const i=[];e.color=new k(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ce),e.opacity=o[3]}a.baseColorTexture!==void 0&&i.push(s.assignTexture(e,"map",a.baseColorTexture,Ae))}return Promise.all(i)}}class $i{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class qi{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&a.push(s.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&a.push(s.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(a.push(s.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const n=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(n,n)}return Promise.all(a)}}class Ki{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_DISPERSION}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class ji{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&a.push(s.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&a.push(s.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(a)}}class Yi{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_SHEEN}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new k(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const n=o.sheenColorFactor;t.sheenColor.setRGB(n[0],n[1],n[2],ce)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&a.push(s.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ae)),o.sheenRoughnessTexture!==void 0&&a.push(s.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(a)}}class Zi{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&a.push(s.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(a)}}class Xi{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_VOLUME}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&a.push(s.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const n=o.attenuationColor||[1,1,1];return t.attenuationColor=new k().setRGB(n[0],n[1],n[2],ce),Promise.all(a)}}class Qi{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_IOR}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Ji{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_SPECULAR}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&a.push(s.assignTexture(t,"specularIntensityMap",o.specularTexture));const n=o.specularColorFactor||[1,1,1];return t.specularColor=new k().setRGB(n[0],n[1],n[2],ce),o.specularColorTexture!==void 0&&a.push(s.assignTexture(t,"specularColorMap",o.specularColorTexture,Ae)),Promise.all(a)}}class ea{constructor(e){this.parser=e,this.name=B.EXT_MATERIALS_BUMP}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&a.push(s.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(a)}}class ta{constructor(e){this.parser=e,this.name=B.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const s=this.parser.json.materials[e];return!s.extensions||!s.extensions[this.name]?null:Q}extendMaterialParams(e,t){const s=this.parser,i=s.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&a.push(s.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(a)}}class sa{constructor(e){this.parser=e,this.name=B.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,s=t.json,i=s.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const a=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,o)}}class ia{constructor(e){this.parser=e,this.name=B.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,s=this.parser,i=s.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],n=i.images[o.source];let r=s.textureLoader;if(n.uri){const l=s.options.manager.getHandler(n.uri);l!==null&&(r=l)}return this.detectSupport().then(function(l){if(l)return s.loadTextureImage(e,o.source,r);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class aa{constructor(e){this.parser=e,this.name=B.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,s=this.parser,i=s.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],n=i.images[o.source];let r=s.textureLoader;if(n.uri){const l=s.options.manager.getHandler(n.uri);l!==null&&(r=l)}return this.detectSupport().then(function(l){if(l)return s.loadTextureImage(e,o.source,r);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class oa{constructor(e){this.name=B.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,s=t.bufferViews[e];if(s.extensions&&s.extensions[this.name]){const i=s.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(n){const r=i.byteOffset||0,l=i.byteLength||0,h=i.count,c=i.byteStride,u=new Uint8Array(n,r,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,c,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*c);return o.decodeGltfBuffer(new Uint8Array(f),h,c,u,i.mode,i.filter),f})})}else return null}}class na{constructor(e){this.name=B.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,s=t.nodes[e];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;const i=t.meshes[s.mesh];for(const l of i.primitives)if(l.mode!==J.TRIANGLES&&l.mode!==J.TRIANGLE_STRIP&&l.mode!==J.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=s.extensions[this.name].attributes,n=[],r={};for(const l in o)n.push(this.parser.getDependency("accessor",o[l]).then(h=>(r[l]=h,r[l])));return n.length<1?null:(n.push(this.parser.createNodeMesh(e)),Promise.all(n).then(l=>{const h=l.pop(),c=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const m of c){const v=new Ce,d=new W,p=new fs,y=new W(1,1,1),x=new Bt(m.geometry,m.material,u);for(let b=0;b<u;b++)r.TRANSLATION&&d.fromBufferAttribute(r.TRANSLATION,b),r.ROTATION&&p.fromBufferAttribute(r.ROTATION,b),r.SCALE&&y.fromBufferAttribute(r.SCALE,b),x.setMatrixAt(b,v.compose(d,p,y));for(const b in r)if(b==="_COLOR_0"){const w=r[b];x.instanceColor=new At(w.array,w.itemSize,w.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,r[b]);lt.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ks="glTF",Ne=12,Zt={JSON:1313821514,BIN:5130562};class ra{constructor(e){this.name=B.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ne),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ks)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ne,a=new DataView(e,Ne);let o=0;for(;o<i;){const n=a.getUint32(o,!0);o+=4;const r=a.getUint32(o,!0);if(o+=4,r===Zt.JSON){const l=new Uint8Array(e,Ne+o,n);this.content=s.decode(l)}else if(r===Zt.BIN){const l=Ne+o;this.body=e.slice(l,l+n)}o+=n}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class la{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=B.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const s=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,n={},r={},l={};for(const h in o){const c=Rt[h]||h.toLowerCase();n[c]=o[h]}for(const h in e.attributes){const c=Rt[h]||h.toLowerCase();if(o[h]!==void 0){const u=s.accessors[e.attributes[h]],f=Le[u.componentType];l[c]=f.name,r[c]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(c,u){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const v=f.attributes[m],d=r[m];d!==void 0&&(v.normalized=d)}c(f)},n,l,ce,u)})})}}class ca{constructor(){this.name=B.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class ha{constructor(){this.name=B.KHR_MESH_QUANTIZATION}}class _s extends ii{constructor(e,t,s,i){super(e,t,s,i)}copySampleValue_(e){const t=this.resultBuffer,s=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let o=0;o!==i;o++)t[o]=s[a+o];return t}interpolate_(e,t,s,i){const a=this.resultBuffer,o=this.sampleValues,n=this.valueSize,r=n*2,l=n*3,h=i-t,c=(s-t)/h,u=c*c,f=u*c,m=e*l,v=m-l,d=-2*f+3*u,p=f-u,y=1-d,x=p-u+c;for(let b=0;b!==n;b++){const w=o[v+b+n],M=o[v+b+r]*h,S=o[m+b+n],A=o[m+b]*h;a[b]=y*w+x*M+d*S+p*A}return a}}const da=new fs;class ua extends _s{interpolate_(e,t,s,i){const a=super.interpolate_(e,t,s,i);return da.fromArray(a).normalize().toArray(a),a}}const J={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Le={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xt={9728:ys,9729:ae,9984:Vs,9985:Ws,9986:zs,9987:gs},Qt={33071:Me,33648:Us,10497:Ke},vt={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rt={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ue={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ma={CUBICSPLINE:void 0,LINEAR:ws,STEP:ei},gt={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pa(g){return g.DefaultMaterial===void 0&&(g.DefaultMaterial=new G({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),g.DefaultMaterial}function we(g,e,t){for(const s in t.extensions)g[s]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[s]=t.extensions[s])}function re(g,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(g.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fa(g,e,t){let s=!1,i=!1,a=!1;for(let l=0,h=e.length;l<h;l++){const c=e[l];if(c.POSITION!==void 0&&(s=!0),c.NORMAL!==void 0&&(i=!0),c.COLOR_0!==void 0&&(a=!0),s&&i&&a)break}if(!s&&!i&&!a)return Promise.resolve(g);const o=[],n=[],r=[];for(let l=0,h=e.length;l<h;l++){const c=e[l];if(s){const u=c.POSITION!==void 0?t.getDependency("accessor",c.POSITION):g.attributes.position;o.push(u)}if(i){const u=c.NORMAL!==void 0?t.getDependency("accessor",c.NORMAL):g.attributes.normal;n.push(u)}if(a){const u=c.COLOR_0!==void 0?t.getDependency("accessor",c.COLOR_0):g.attributes.color;r.push(u)}}return Promise.all([Promise.all(o),Promise.all(n),Promise.all(r)]).then(function(l){const h=l[0],c=l[1],u=l[2];return s&&(g.morphAttributes.position=h),i&&(g.morphAttributes.normal=c),a&&(g.morphAttributes.color=u),g.morphTargetsRelative=!0,g})}function va(g,e){if(g.updateMorphTargets(),e.weights!==void 0)for(let t=0,s=e.weights.length;t<s;t++)g.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(g.morphTargetInfluences.length===t.length){g.morphTargetDictionary={};for(let s=0,i=t.length;s<i;s++)g.morphTargetDictionary[t[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ga(g){let e;const t=g.extensions&&g.extensions[B.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yt(t.attributes):e=g.indices+":"+yt(g.attributes)+":"+g.mode,g.targets!==void 0)for(let s=0,i=g.targets.length;s<i;s++)e+=":"+yt(g.targets[s]);return e}function yt(g){let e="";const t=Object.keys(g).sort();for(let s=0,i=t.length;s<i;s++)e+=t[s]+":"+g[t[s]]+";";return e}function Pt(g){switch(g){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ya(g){return g.search(/\.jpe?g($|\?)/i)>0||g.search(/^data\:image\/jpeg/)===0?"image/jpeg":g.search(/\.webp($|\?)/i)>0||g.search(/^data\:image\/webp/)===0?"image/webp":g.search(/\.ktx2($|\?)/i)>0||g.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const ba=new Ce;class xa{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wi,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,i=-1,a=!1,o=-1;if(typeof navigator<"u"){const n=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(n)===!0;const r=n.match(/Version\/(\d+)/);i=s&&r?parseInt(r[1],10):-1,a=n.indexOf("Firefox")>-1,o=a?n.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&i<17||a&&o<98?this.textureLoader=new vs(this.options.manager):this.textureLoader=new Gs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ms(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const s=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(o){const n={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:s,userData:{}};return we(a,n,i),re(n,i),Promise.all(s._invokeAll(function(r){return r.afterRoot&&r.afterRoot(n)})).then(function(){for(const r of n.scenes)r.updateMatrixWorld();e(n)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],s=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){const o=t[i].joints;for(let n=0,r=o.length;n<r;n++)e[o[n]].isBone=!0}for(let i=0,a=e.length;i<a;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(s[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,s){if(e.refs[t]<=1)return s;const i=s.clone(),a=(o,n)=>{const r=this.associations.get(o);r!=null&&this.associations.set(n,r);for(const[l,h]of o.children.entries())a(h,n.children[l])};return a(s,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let s=0;s<t.length;s++){const i=e(t[s]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const s=[];for(let i=0;i<t.length;i++){const a=e(t[i]);a&&s.push(a)}return s}getDependency(e,t){const s=e+":"+t;let i=this.cache.get(s);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(s,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const s=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,o){return s.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],s=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[B.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(a,o){s.load(Ve.resolveURL(t.uri,i.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(s){const i=t.byteLength||0,a=t.byteOffset||0;return s.slice(a,a+i)})}loadAccessor(e){const t=this,s=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=vt[i.type],n=Le[i.componentType],r=i.normalized===!0,l=new n(i.count*o);return Promise.resolve(new $(l,o,r))}const a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(o){const n=o[0],r=vt[i.type],l=Le[i.componentType],h=l.BYTES_PER_ELEMENT,c=h*r,u=i.byteOffset||0,f=i.bufferView!==void 0?s.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,d;if(f&&f!==c){const p=Math.floor(u/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=t.cache.get(y);x||(v=new l(n,p*f,i.count*f/h),x=new Fs(v,f/h),t.cache.add(y,x)),d=new ti(x,r,u%f/h,m)}else n===null?v=new l(i.count*r):v=new l(n,u,i.count*r),d=new $(v,r,m);if(i.sparse!==void 0){const p=vt.SCALAR,y=Le[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,w=new y(o[1],x,i.sparse.count*p),M=new l(o[2],b,i.sparse.count*r);n!==null&&(d=new $(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let S=0,A=w.length;S<A;S++){const C=w[S];if(d.setX(C,M[S*r]),r>=2&&d.setY(C,M[S*r+1]),r>=3&&d.setZ(C,M[S*r+2]),r>=4&&d.setW(C,M[S*r+3]),r>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=m}return d})}loadTexture(e){const t=this.json,s=this.options,a=t.textures[e].source,o=t.images[a];let n=this.textureLoader;if(o.uri){const r=s.manager.getHandler(o.uri);r!==null&&(n=r)}return this.loadTextureImage(e,a,n)}loadTextureImage(e,t,s){const i=this,a=this.json,o=a.textures[e],n=a.images[t],r=(n.uri||n.bufferView)+":"+o.sampler;if(this.textureCache[r])return this.textureCache[r];const l=this.loadImageSource(t,s).then(function(h){h.flipY=!1,h.name=o.name||n.name||"",h.name===""&&typeof n.uri=="string"&&n.uri.startsWith("data:image/")===!1&&(h.name=n.uri);const u=(a.samplers||{})[o.sampler]||{};return h.magFilter=Xt[u.magFilter]||ae,h.minFilter=Xt[u.minFilter]||gs,h.wrapS=Qt[u.wrapS]||Ke,h.wrapT=Qt[u.wrapT]||Ke,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ys&&h.minFilter!==ae,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[r]=l,l}loadImageSource(e,t){const s=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(c=>c.clone());const o=i.images[e],n=self.URL||self.webkitURL;let r=o.uri||"",l=!1;if(o.bufferView!==void 0)r=s.getDependency("bufferView",o.bufferView).then(function(c){l=!0;const u=new Blob([c],{type:o.mimeType});return r=n.createObjectURL(u),r});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(r).then(function(c){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(v){const d=new Ft(v);d.needsUpdate=!0,u(d)}),t.load(Ve.resolveURL(c,a.path),m,void 0,f)})}).then(function(c){return l===!0&&n.revokeObjectURL(r),re(c,o),c.userData.mimeType=o.mimeType||ya(o.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",r),c});return this.sourceCache[e]=h,h}assignTexture(e,t,s,i){const a=this;return this.getDependency("texture",s.index).then(function(o){if(!o)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(o=o.clone(),o.channel=s.texCoord),a.extensions[B.KHR_TEXTURE_TRANSFORM]){const n=s.extensions!==void 0?s.extensions[B.KHR_TEXTURE_TRANSFORM]:void 0;if(n){const r=a.associations.get(o);o=a.extensions[B.KHR_TEXTURE_TRANSFORM].extendTexture(o,n),a.associations.set(o,r)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let s=e.material;const i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const n="PointsMaterial:"+s.uuid;let r=this.cache.get(n);r||(r=new $s,dt.prototype.copy.call(r,s),r.color.copy(s.color),r.map=s.map,r.sizeAttenuation=!1,this.cache.add(n,r)),s=r}else if(e.isLine){const n="LineBasicMaterial:"+s.uuid;let r=this.cache.get(n);r||(r=new qs,dt.prototype.copy.call(r,s),r.color.copy(s.color),r.map=s.map,this.cache.add(n,r)),s=r}if(i||a||o){let n="ClonedMaterial:"+s.uuid+":";i&&(n+="derivative-tangents:"),a&&(n+="vertex-colors:"),o&&(n+="flat-shading:");let r=this.cache.get(n);r||(r=s.clone(),a&&(r.vertexColors=!0),o&&(r.flatShading=!0),i&&(r.normalScale&&(r.normalScale.y*=-1),r.clearcoatNormalScale&&(r.clearcoatNormalScale.y*=-1)),this.cache.add(n,r),this.associations.set(r,this.associations.get(s))),s=r}e.material=s}getMaterialType(){return G}loadMaterial(e){const t=this,s=this.json,i=this.extensions,a=s.materials[e];let o;const n={},r=a.extensions||{},l=[];if(r[B.KHR_MATERIALS_UNLIT]){const c=i[B.KHR_MATERIALS_UNLIT];o=c.getMaterialType(),l.push(c.extendParams(n,a,t))}else{const c=a.pbrMetallicRoughness||{};if(n.color=new k(1,1,1),n.opacity=1,Array.isArray(c.baseColorFactor)){const u=c.baseColorFactor;n.color.setRGB(u[0],u[1],u[2],ce),n.opacity=u[3]}c.baseColorTexture!==void 0&&l.push(t.assignTexture(n,"map",c.baseColorTexture,Ae)),n.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,n.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(n,"metalnessMap",c.metallicRoughnessTexture)),l.push(t.assignTexture(n,"roughnessMap",c.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,n)})))}a.doubleSided===!0&&(n.side=Y);const h=a.alphaMode||gt.OPAQUE;if(h===gt.BLEND?(n.transparent=!0,n.depthWrite=!1):(n.transparent=!1,h===gt.MASK&&(n.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==le&&(l.push(t.assignTexture(n,"normalMap",a.normalTexture)),n.normalScale=new U(1,1),a.normalTexture.scale!==void 0)){const c=a.normalTexture.scale;n.normalScale.set(c,c)}if(a.occlusionTexture!==void 0&&o!==le&&(l.push(t.assignTexture(n,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(n.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==le){const c=a.emissiveFactor;n.emissive=new k().setRGB(c[0],c[1],c[2],ce)}return a.emissiveTexture!==void 0&&o!==le&&l.push(t.assignTexture(n,"emissiveMap",a.emissiveTexture,Ae)),Promise.all(l).then(function(){const c=new o(n);return a.name&&(c.name=a.name),re(c,a),t.associations.set(c,{materials:e}),a.extensions&&we(i,c,a),c})}createUniqueName(e){const t=Ks.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,s=this.extensions,i=this.primitiveCache;function a(n){return s[B.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(n,t).then(function(r){return Jt(r,n,t)})}const o=[];for(let n=0,r=e.length;n<r;n++){const l=e[n],h=ga(l),c=i[h];if(c)o.push(c.promise);else{let u;l.extensions&&l.extensions[B.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=Jt(new se,l,t),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,s=this.json,i=this.extensions,a=s.meshes[e],o=a.primitives,n=[];for(let r=0,l=o.length;r<l;r++){const h=o[r].material===void 0?pa(this.cache):this.getDependency("material",o[r].material);n.push(h)}return n.push(t.loadGeometries(o)),Promise.all(n).then(function(r){const l=r.slice(0,r.length-1),h=r[r.length-1],c=[];for(let f=0,m=h.length;f<m;f++){const v=h[f],d=o[f];let p;const y=l[f];if(d.mode===J.TRIANGLES||d.mode===J.TRIANGLE_STRIP||d.mode===J.TRIANGLE_FAN||d.mode===void 0)p=a.isSkinnedMesh===!0?new js(v,y):new T(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),d.mode===J.TRIANGLE_STRIP?p.geometry=Yt(p.geometry,us):d.mode===J.TRIANGLE_FAN&&(p.geometry=Yt(p.geometry,Mt));else if(d.mode===J.LINES)p=new Ys(v,y);else if(d.mode===J.LINE_STRIP)p=new bs(v,y);else if(d.mode===J.LINE_LOOP)p=new Zs(v,y);else if(d.mode===J.POINTS)p=new at(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(p.geometry.morphAttributes).length>0&&va(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),re(p,a),d.extensions&&we(i,p,d),t.assignFinalMaterial(p),c.push(p)}for(let f=0,m=c.length;f<m;f++)t.associations.set(c[f],{meshes:e,primitives:f});if(c.length===1)return a.extensions&&we(i,c[0],a),c[0];const u=new N;a.extensions&&we(i,u,a),t.associations.set(u,{meshes:e});for(let f=0,m=c.length;f<m;f++)u.add(c[f]);return u})}loadCamera(e){let t;const s=this.json.cameras[e],i=s[s.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?t=new xs(H.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):s.type==="orthographic"&&(t=new Ot(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),s.name&&(t.name=this.createUniqueName(s.name)),re(t,s),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],s=[];for(let i=0,a=t.joints.length;i<a;i++)s.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",t.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(i){const a=i.pop(),o=i,n=[],r=[];for(let l=0,h=o.length;l<h;l++){const c=o[l];if(c){n.push(c);const u=new Ce;a!==null&&u.fromArray(a.array,l*16),r.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Xs(n,r)})}loadAnimation(e){const t=this.json,s=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,o=[],n=[],r=[],l=[],h=[];for(let c=0,u=i.channels.length;c<u;c++){const f=i.channels[c],m=i.samplers[f.sampler],v=f.target,d=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",d)),n.push(this.getDependency("accessor",p)),r.push(this.getDependency("accessor",y)),l.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(n),Promise.all(r),Promise.all(l),Promise.all(h)]).then(function(c){const u=c[0],f=c[1],m=c[2],v=c[3],d=c[4],p=[];for(let y=0,x=u.length;y<x;y++){const b=u[y],w=f[y],M=m[y],S=v[y],A=d[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const C=s._createAnimationTracks(b,w,M,S,A);if(C)for(let _=0;_<C.length;_++)p.push(C[_])}return new Qs(a,void 0,p)})}createNodeMesh(e){const t=this.json,s=this,i=t.nodes[e];return i.mesh===void 0?null:s.getDependency("mesh",i.mesh).then(function(a){const o=s._getNodeRef(s.meshCache,i.mesh,a);return i.weights!==void 0&&o.traverse(function(n){if(n.isMesh)for(let r=0,l=i.weights.length;r<l;r++)n.morphTargetInfluences[r]=i.weights[r]}),o})}loadNode(e){const t=this.json,s=this,i=t.nodes[e],a=s._loadNodeShallow(e),o=[],n=i.children||[];for(let l=0,h=n.length;l<h;l++)o.push(s.getDependency("node",n[l]));const r=i.skin===void 0?Promise.resolve(null):s.getDependency("skin",i.skin);return Promise.all([a,Promise.all(o),r]).then(function(l){const h=l[0],c=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,ba)});for(let f=0,m=c.length;f<m;f++)h.add(c[f]);return h})}_loadNodeShallow(e){const t=this.json,s=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],o=a.name?i.createUniqueName(a.name):"",n=[],r=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return r&&n.push(r),a.camera!==void 0&&n.push(i.getDependency("camera",a.camera).then(function(l){return i._getNodeRef(i.cameraCache,a.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){n.push(l)}),this.nodeCache[e]=Promise.all(n).then(function(l){let h;if(a.isBone===!0?h=new Js:l.length>1?h=new N:l.length===1?h=l[0]:h=new lt,h!==l[0])for(let c=0,u=l.length;c<u;c++)h.add(l[c]);if(a.name&&(h.userData.name=a.name,h.name=o),re(h,a),a.extensions&&we(s,h,a),a.matrix!==void 0){const c=new Ce;c.fromArray(a.matrix),h.applyMatrix4(c)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,s=this.json.scenes[e],i=this,a=new N;s.name&&(a.name=i.createUniqueName(s.name)),re(a,s),s.extensions&&we(t,a,s);const o=s.nodes||[],n=[];for(let r=0,l=o.length;r<l;r++)n.push(i.getDependency("node",o[r]));return Promise.all(n).then(function(r){for(let h=0,c=r.length;h<c;h++)a.add(r[h]);const l=h=>{const c=new Map;for(const[u,f]of i.associations)(u instanceof dt||u instanceof Ft)&&c.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&c.set(u,f)}),c};return i.associations=l(a),a})}_createAnimationTracks(e,t,s,i,a){const o=[],n=e.name?e.name:e.uuid,r=[];ue[a.path]===ue.weights?e.traverse(function(u){u.morphTargetInfluences&&r.push(u.name?u.name:u.uuid)}):r.push(n);let l;switch(ue[a.path]){case ue.weights:l=Wt;break;case ue.rotation:l=Vt;break;case ue.position:case ue.scale:l=zt;break;default:switch(s.itemSize){case 1:l=Wt;break;case 2:case 3:default:l=zt;break}break}const h=i.interpolation!==void 0?ma[i.interpolation]:ws,c=this._getArrayFromAccessor(s);for(let u=0,f=r.length;u<f;u++){const m=new l(r[u]+"."+ue[a.path],t.array,c,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const s=Pt(t.constructor),i=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)i[a]=t[a]*s;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(s){const i=this instanceof Vt?ua:_s;return new i(this.times,this.values,this.getValueSize()/3,s)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function wa(g,e,t){const s=e.attributes,i=new ai;if(s.POSITION!==void 0){const n=t.json.accessors[s.POSITION],r=n.min,l=n.max;if(r!==void 0&&l!==void 0){if(i.set(new W(r[0],r[1],r[2]),new W(l[0],l[1],l[2])),n.normalized){const h=Pt(Le[n.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const n=new W,r=new W;for(let l=0,h=a.length;l<h;l++){const c=a[l];if(c.POSITION!==void 0){const u=t.json.accessors[c.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(r.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),r.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),r.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const v=Pt(Le[u.componentType]);r.multiplyScalar(v)}n.max(r)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(n)}g.boundingBox=i;const o=new oi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,g.boundingSphere=o}function Jt(g,e,t){const s=e.attributes,i=[];function a(o,n){return t.getDependency("accessor",o).then(function(r){g.setAttribute(n,r)})}for(const o in s){const n=Rt[o]||o.toLowerCase();n in g.attributes||i.push(a(s[o],n))}if(e.indices!==void 0&&!g.index){const o=t.getDependency("accessor",e.indices).then(function(n){g.setIndex(n)});i.push(o)}return Ct.workingColorSpace!==ce&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),re(g,e),wa(g,e,t),Promise.all(i).then(function(){return e.targets!==void 0?fa(g,e.targets,t):g})}class Sa extends Ht{constructor(){super();const e=new ni;e.deleteAttribute("uv");const t=new G({side:Ss}),s=new G,i=new Dt(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new T(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const o=new T(e,s);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const n=new T(e,s);n.position.set(-5.607,-.754,-.758),n.rotation.set(0,.994,0),n.scale.set(1.97,1.534,3.955),this.add(n);const r=new T(e,s);r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),this.add(r);const l=new T(e,s);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new T(e,s);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const c=new T(e,s);c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),this.add(c);const u=new T(e,Re(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new T(e,Re(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const m=new T(e,Re(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const v=new T(e,Re(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const d=new T(e,Re(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const p=new T(e,Re(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Re(g){const e=new le;return e.color.setScalar(g),e}const Rs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class He{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ma=new Ot(-1,1,1,-1,0,1);class Ta extends se{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}}const Aa=new Ta;class Nt{constructor(e){this._mesh=new T(Aa,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ma)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ca extends He{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof L?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ot.clone(e.uniforms),this.material=new L({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Nt(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class es extends He{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,n;this.inverse?(o=0,n=1):(o=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class ka extends He{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class _a{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new U);this._width=s.width,this._height=s.height,t=new Ee(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ie}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ca(Rs),this.copyPass.material.blending=ri,this.clock=new li}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let i=0,a=this.passes.length;i<a;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),o.needsSwap){if(s){const n=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}es!==void 0&&(o instanceof es?s=!0:o instanceof ka&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ra extends He{constructor(e,t,s=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new k}render(e,t,s){const i=e.autoClear;e.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const Pa={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new k(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class De extends He{constructor(e,t,s,i){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=i,this.resolution=e!==void 0?new U(e.x,e.y):new U(256,256),this.clearColor=new k(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ee(a,o,{type:Ie}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const u=new Ee(a,o,{type:Ie});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Ee(a,o,{type:Ie});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),o=Math.round(o/2)}const n=Pa;this.highPassUniforms=ot.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new L({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const r=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(r[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new U(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Rs;this.copyUniforms=ot.clone(h.uniforms),this.blendMaterial=new L({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:z,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new k,this.oldClearAlpha=1,this.basic=new le,this.fsQuad=new Nt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(s,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,i),this.renderTargetsVertical[a].setSize(s,i),this.separableBlurMaterials[a].uniforms.invSize.value=new U(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(e,t,s,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let n=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this.fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[r].uniforms.direction.value=De.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=De.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this.fsQuad.render(e),n=this.renderTargetsVertical[r];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new L({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new L({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}De.BlurDirectionX=new U(1,0);De.BlurDirectionY=new U(0,1);const Ea={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ia extends He{constructor(){super();const e=Ea;this.uniforms=ot.clone(e.uniforms),this.material=new ci({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Nt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===hi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===di?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ui?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ms?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fi&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ze={ultra:{dprCap:1.5,bloomEnabled:!0,meshSegments:80,simScale:1},high:{dprCap:1.25,bloomEnabled:!0,meshSegments:68,simScale:1},medium:{dprCap:1.1,bloomEnabled:!0,meshSegments:56,simScale:.85},low:{dprCap:1,bloomEnabled:!1,meshSegments:44,simScale:.7}},Ge=["low","medium","high","ultra"];class La{preference="auto";activeTier="high";emaFps=60;lowStreakSec=0;highStreakSec=0;constructor(e="auto"){if(this.preference=e,e!=="auto")this.activeTier=e;else{const t=typeof navigator<"u"&&/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),s=typeof window<"u"&&window.innerWidth>=1200;this.activeTier=t||s?"high":"ultra"}}get tier(){return this.activeTier}get fps(){return Math.round(this.emaFps)}get dprCap(){const e=Ze[this.activeTier].dprCap;if(typeof window<"u"){if(window.innerWidth>=1600)return Math.min(e,1);if(window.innerWidth>=1200)return Math.min(e,1.25)}return e}get bloomEnabled(){return Ze[this.activeTier].bloomEnabled}get meshSegments(){return Ze[this.activeTier].meshSegments}get simScale(){return Ze[this.activeTier].simScale}setPreference(e){this.preference=e,this.lowStreakSec=0,this.highStreakSec=0,e!=="auto"?this.activeTier=e:this.emaFps>=54?this.activeTier="ultra":this.emaFps>=45?this.activeTier="high":this.emaFps>=34?this.activeTier="medium":this.activeTier="low"}recordFrame(e){if(e<=0||e>250)return;const t=1e3/e;if(this.emaFps=this.emaFps*.92+t*.08,this.preference!=="auto")return;const s=e/1e3;if(this.emaFps<48){if(this.lowStreakSec+=s,this.highStreakSec=0,this.lowStreakSec>1.8){const i=Ge.indexOf(this.activeTier);i>0&&(this.activeTier=Ge[i-1]),this.lowStreakSec=0}}else if(this.emaFps>57){if(this.highStreakSec+=s,this.lowStreakSec=0,this.highStreakSec>5){const i=Ge.indexOf(this.activeTier);i<Ge.length-1&&(this.activeTier=Ge[i+1]),this.highStreakSec=0}}else this.lowStreakSec=Math.max(0,this.lowStreakSec-s*.5),this.highStreakSec=Math.max(0,this.highStreakSec-s*.5)}}const fe=4,Be=6,Oe=6,ve=6,ge=12,Xe=`
precision highp float;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Da=`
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
`,Ba=`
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
`,Oa=`
precision highp float;

uniform sampler2D uVelTex;
uniform sampler2D uOptTex;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uTime;
uniform vec2 uGravitySlope;

// Stylus impulses: Pos = (x, y, strength, active), Vel = (dx, dy, speed, 0)
uniform vec4 uStylusPos[${fe}];
uniform vec4 uStylusVel[${fe}];
uniform int uStylusCount;

// Pearl Marangoni rings: (x, y, radius, strength)
uniform vec4 uPearls[${Be}];
uniform int uPearlCount;

// Newton Black holes: (x, y, radius, stateFlag: 1=meta, 2=ruptured)
uniform vec4 uHoles[${Oe}];
uniform int uHoleCount;

// Stitch weld lines: Start=(x1,y1,isTesla,active), End=(x2,y2,0,0)
uniform vec4 uStitchA[${ve}];
uniform vec4 uStitchB[${ve}];
uniform int uStitchCount;

// Creature / hazard wakes: Pos=(x,y,radius,drain), Vel=(vx,vy,0,0)
uniform vec4 uWakePos[${ge}];
uniform vec4 uWakeVel[${ge}];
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

  // Gentle ambient capillary surface shimmer so skylight reflections breathe subtly even before touch
  float livingBreath = (
    sin(arenaPos.x * 4.4 + uTime * 1.75) * cos(arenaPos.y * 4.0 - uTime * 1.45) +
    0.55 * sin((arenaPos.x - arenaPos.y) * 6.2 + uTime * 2.25)
  ) * 0.022 * interiorMask;
  waveVel += livingBreath * uDt * 12.0;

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

  // 1. Stylus Elastic Dimple + Directional Jet Impulses (continuous capsule segment, zero dot stepping!)
  for (int i = 0; i < ${fe}; i++) {
    if (i >= uStylusCount) break;
    vec4 sp = uStylusPos[i];
    vec4 sv = uStylusVel[i];
    vec2 segA = sp.xy - sv.xy;
    vec2 segB = sp.xy;
    vec2 nearPt = segB;
    float d = distToSegment(arenaPos, segA, segB, nearPt);
    float rStylus = 0.165;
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
      float dimple = (-0.64 * exp(-d * d * 175.0) + 0.56 * align * f) * strength;
      waveVel += dimple * (0.78 + min(1.5, speed * 9.5));
    }
  }

  // 2. Marangoni Pearl Shockwave Radial Jet & Capillary Ring
  for (int i = 0; i < ${Be}; i++) {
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
  for (int i = 0; i < ${Oe}; i++) {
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

  // 4. Heated Filament Stitch Snap (inward capillary weld pull + crisp wave snap)
  for (int i = 0; i < ${ve}; i++) {
    if (i >= uStitchCount) break;
    vec4 sa = uStitchA[i];
    vec4 sb = uStitchB[i];
    vec2 nearPt = vec2(0.0);
    float dSeg = distToSegment(arenaPos, sa.xy, sb.xy, nearPt);
    if (dSeg < 0.14) {
      float f = pow(1.0 - dSeg / 0.14, 2.0);
      vec2 diffLine = nearPt - arenaPos;
      float dLen = length(diffLine);
      vec2 toLine = dLen > 1e-4 ? diffLine / dLen : vec2(0.0);
      vel += toLine * (f * 0.55);
      waveVel += f * (sa.z > 0.5 ? 0.95 : 0.65);
    }
  }

  // 5. Creature / Hazard Surface Wakes
  for (int i = 0; i < ${ge}; i++) {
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
`,Ha=`
precision highp float;

uniform sampler2D uOptTex;
uniform sampler2D uVelTex;
uniform sampler2D uCpuHintTex;
uniform float uCpuHintBlend;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uTime;
uniform float uEvapRate;

uniform vec4 uStylusPos[${fe}];
uniform vec4 uStylusVel[${fe}];
uniform int uStylusCount;

uniform vec4 uPearls[${Be}];
uniform int uPearlCount;

uniform vec4 uHoles[${Oe}];
uniform int uHoleCount;

uniform vec4 uStitchA[${ve}];
uniform vec4 uStitchB[${ve}];
uniform int uStitchCount;

uniform vec4 uWakePos[${ge}];
uniform vec4 uWakeVel[${ge}];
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

  // 1. Stylus Continuous Capsule Ribbon:
  //    - Deliberate DRAG (moderate speed): carves sleek silver-to-dark trap wake + golden bow crest
  //    - Fast SLASH (high speed > 0.085): glides as crisp capillary slipstream WITHOUT draining holes!
  for (int i = 0; i < ${fe}; i++) {
    if (i >= uStylusCount) break;
    vec4 sp = uStylusPos[i];
    vec4 sv = uStylusVel[i];
    vec2 segA = sp.xy - sv.xy;
    vec2 segB = sp.xy;
    float d = distToSegment(arenaPos, segA, segB);
    float rStylus = 0.145;
    if (d < rStylus) {
      float f = pow(1.0 - d / rStylus, 2.0);
      float strength = sp.z;
      float speed = sv.z;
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

  // 2. Marangoni Pearl Surfactant Ring & Film Healing
  for (int i = 0; i < ${Be}; i++) {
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
  for (int i = 0; i < ${Oe}; i++) {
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

  // 4. Heated Copper / Tesla Filament Stitch Weld Line
  for (int i = 0; i < ${ve}; i++) {
    if (i >= uStitchCount) break;
    vec4 sa = uStitchA[i];
    vec4 sb = uStitchB[i];
    float dSeg = distToSegment(arenaPos, sa.xy, sb.xy);
    if (dSeg < 0.12) {
      float f = exp(-sq(dSeg / 0.042));
      thick = max(thick, mix(thick, 0.48, f * 0.88));
      surf = min(1.0, surf + f * (sa.z > 0.5 ? 0.85 : 0.48));
      intact = min(1.0, intact + f);
      waveH += f * 0.24;
    }
  }

  // 5. Creature / Hazard Surface Wakes & Drain Dimples
  for (int i = 0; i < ${ge}; i++) {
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
`;class Na{mobileSize;desktopSize;forceUnsignedByte;renderer=null;boundCanvas=null;resolution=256;usingHalfFloat=!1;initialized=!1;contextLost=!1;simTime=0;fallbackTexture;optA=null;optB=null;velA=null;velB=null;quadScene=new Ht;quadCamera=new Ot(-1,1,1,-1,0,1);quadGeom=new X(2,2);quadMesh;initOptMat;initVelMat;stepVelMat;stepOptMat;stylusPos=[];stylusVel=[];stylusCount=0;pearls=[];pearlCount=0;holes=[];holeCount=0;stitchA=[];stitchB=[];stitchCount=0;wakePos=[];wakeVel=[];wakeCount=0;texelSize=new U(1/256,1/256);cpuHintTex=null;cpuHintBlend=0;lastActKey=null;worldShiftTimer=0;worldShiftDuration=.72;constructor(e={}){this.mobileSize=e.mobileSize??256,this.desktopSize=e.desktopSize??512,this.forceUnsignedByte=e.forceUnsignedByte??!1;const t=new Uint8Array([128,128,0,255]);this.fallbackTexture=new kt(t,1,1,Ue,nt),this.fallbackTexture.needsUpdate=!0;for(let s=0;s<fe;s++)this.stylusPos.push(new Z),this.stylusVel.push(new Z);for(let s=0;s<Be;s++)this.pearls.push(new Z);for(let s=0;s<Oe;s++)this.holes.push(new Z);for(let s=0;s<ve;s++)this.stitchA.push(new Z),this.stitchB.push(new Z);for(let s=0;s<ge;s++)this.wakePos.push(new Z),this.wakeVel.push(new Z);this.initOptMat=new L({vertexShader:Xe,fragmentShader:Da,depthTest:!1,depthWrite:!1,uniforms:{uSeed:{value:.73}}}),this.initVelMat=new L({vertexShader:Xe,fragmentShader:Ba,depthTest:!1,depthWrite:!1,uniforms:{uSeed:{value:.73}}}),this.stepVelMat=new L({vertexShader:Xe,fragmentShader:Oa,depthTest:!1,depthWrite:!1,uniforms:{uVelTex:{value:this.fallbackTexture},uOptTex:{value:this.fallbackTexture},uTexelSize:{value:this.texelSize.clone()},uDt:{value:.016},uTime:{value:0},uGravitySlope:{value:new U(0,0)},uStylusPos:{value:this.stylusPos},uStylusVel:{value:this.stylusVel},uStylusCount:{value:0},uPearls:{value:this.pearls},uPearlCount:{value:0},uHoles:{value:this.holes},uHoleCount:{value:0},uStitchA:{value:this.stitchA},uStitchB:{value:this.stitchB},uStitchCount:{value:0},uWakePos:{value:this.wakePos},uWakeVel:{value:this.wakeVel},uWakeCount:{value:0}}}),this.stepOptMat=new L({vertexShader:Xe,fragmentShader:Ha,depthTest:!1,depthWrite:!1,uniforms:{uOptTex:{value:this.fallbackTexture},uVelTex:{value:this.fallbackTexture},uCpuHintTex:{value:this.fallbackTexture},uCpuHintBlend:{value:0},uTexelSize:{value:this.texelSize.clone()},uDt:{value:.016},uTime:{value:0},uEvapRate:{value:0},uStylusPos:{value:this.stylusPos},uStylusVel:{value:this.stylusVel},uStylusCount:{value:0},uPearls:{value:this.pearls},uPearlCount:{value:0},uHoles:{value:this.holes},uHoleCount:{value:0},uStitchA:{value:this.stitchA},uStitchB:{value:this.stitchB},uStitchCount:{value:0},uWakePos:{value:this.wakePos},uWakeVel:{value:this.wakeVel},uWakeCount:{value:0}}}),this.quadMesh=new T(this.quadGeom,this.initOptMat),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh)}detectDefaultResolution(){if(typeof window>"u")return this.desktopSize;const e=Math.min(window.innerWidth,window.innerHeight)<=768,t=typeof navigator<"u"&&/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);return e||t?this.mobileSize:this.desktopSize}probeHalfFloatSupport(e){if(this.forceUnsignedByte)return!1;const t=e.getContext();if(!t||!(e.capabilities.isWebGL2?!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")):!!(t.getExtension("OES_texture_half_float")&&t.getExtension("OES_texture_half_float_linear")&&t.getExtension("EXT_color_buffer_half_float"))))return!1;let a=null;try{a=new Ee(4,4,{type:Ie,format:Ue,minFilter:ae,magFilter:ae,depthBuffer:!1,stencilBuffer:!1});const o=e.getRenderTarget();e.setRenderTarget(a);const n=t.checkFramebufferStatus(t.FRAMEBUFFER);return e.setRenderTarget(o),a.dispose(),n===t.FRAMEBUFFER_COMPLETE}catch{return a&&a.dispose(),!1}}createTarget(e,t){const s=new Ee(e,e,{type:t,format:Ue,minFilter:ae,magFilter:ae,wrapS:Me,wrapT:Me,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});return s.texture.generateMipmaps=!1,s.texture.flipY=!1,s}onContextLost=e=>{e.preventDefault(),this.contextLost=!0};onContextRestored=()=>{this.contextLost=!1,this.renderer&&(this.reallocateTargets(this.renderer),this.reset())};attachContextListeners(e){this.detachContextListeners();const t=e.domElement;t&&(t.addEventListener("webglcontextlost",this.onContextLost,!1),t.addEventListener("webglcontextrestored",this.onContextRestored,!1),this.boundCanvas=t)}detachContextListeners(){this.boundCanvas&&(this.boundCanvas.removeEventListener("webglcontextlost",this.onContextLost,!1),this.boundCanvas.removeEventListener("webglcontextrestored",this.onContextRestored,!1),this.boundCanvas=null)}reallocateTargets(e){this.disposeTargets(),this.usingHalfFloat=this.probeHalfFloatSupport(e);const t=this.usingHalfFloat?Ie:nt;this.optA=this.createTarget(this.resolution,t),this.optB=this.createTarget(this.resolution,t),this.velA=this.createTarget(this.resolution,t),this.velB=this.createTarget(this.resolution,t),this.texelSize.set(1/this.resolution,1/this.resolution),this.stepVelMat.uniforms.uTexelSize.value.copy(this.texelSize),this.stepOptMat.uniforms.uTexelSize.value.copy(this.texelSize)}init(e,t){this.renderer=e,this.contextLost=!1,this.resolution=t??this.detectDefaultResolution(),this.attachContextListeners(e),this.reallocateTargets(e),this.initialized=!0,this.reset()}reset(e){if(!this.initialized||this.contextLost||!this.renderer||!this.optA||!this.optB||!this.velA||!this.velB)return;const t=this.renderer.getContext();if(t&&t.isContextLost()){this.contextLost=!0;return}this.simTime=0,this.clearQueues(),e&&(this.lastActKey=e.actId);const s=e?e.index*.73+.41:.73;this.initOptMat.uniforms.uSeed.value=s,this.initVelMat.uniforms.uSeed.value=s;const i=this.renderer,a=i.getRenderTarget(),o=i.autoClear,n=i.toneMapping,r=i.xr.enabled;try{i.autoClear=!1,i.toneMapping=Ut,i.xr.enabled=!1,this.quadMesh.material=this.initOptMat,i.setRenderTarget(this.optA),i.render(this.quadScene,this.quadCamera),i.setRenderTarget(this.optB),i.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.initVelMat,i.setRenderTarget(this.velA),i.render(this.quadScene,this.quadCamera),i.setRenderTarget(this.velB),i.render(this.quadScene,this.quadCamera)}finally{i.setRenderTarget(a),i.autoClear=o,i.toneMapping=n,i.xr.enabled=r}}injectStylus(e,t,s,i,a=1){if(this.stylusCount>=fe)return;const o=Math.hypot(s,i),n=this.stylusCount++;this.stylusPos[n].set(e,t,Math.max(.15,a),1),this.stylusVel[n].set(s,i,o,0)}injectPearl(e,t,s=.34,i=1){if(this.pearlCount>=Be)return;const a=this.pearlCount++;this.pearls[a].set(e,t,Math.max(.05,s),Math.max(.05,i))}injectHole(e,t,s,i="ruptured"){if(this.holeCount>=Oe)return;const a=typeof i=="number"?i:i==="ruptured"?2:1,o=this.holeCount++;this.holes[o].set(e,t,Math.max(.015,s),a)}injectStitch(e,t,s,i,a=!1){if(this.stitchCount>=ve)return;const o=this.stitchCount++;this.stitchA[o].set(e,t,a?1:0,1),this.stitchB[o].set(s,i,0,0)}injectTitleRipple(e,t,s,i,a=!1){if(a){this.injectPearl(e,t,.42,.92);return}const o=Math.hypot(s,i);if(o<5e-4){this.injectWake(e,t,0,0,.09,-.02);return}const n=Math.max(.125,o)/o;this.injectStylus(e,t,s*n,i*n,.95),this.injectWake(e,t,s*3.8,i*3.8,.11,-.03)}injectClutchWeld(e,t,s=.56){this.injectPearl(e,t,Math.max(.38,s*1.5),1.85),this.injectPearl(e,t,Math.max(.22,s*.85),1.5)}triggerWorldShiftBloom(){this.worldShiftTimer=this.worldShiftDuration,this.injectPearl(0,0,.58,.95)}getWorldShiftBloom(){return this.worldShiftTimer<=0?0:Math.max(0,Math.min(1,this.worldShiftTimer/this.worldShiftDuration))}injectRaindrop(e,t,s=.88){const i=Math.max(.35,s);this.injectPearl(e,t,.26,i*1.15),this.injectWake(e,t,0,0,.075,-.02)}injectWake(e,t,s,i,a=.08,o=0){if(this.wakeCount>=ge)return;const n=this.wakeCount++;this.wakePos[n].set(e,t,Math.max(.03,a),o),this.wakeVel[n].set(s,i,0,0)}setCpuFluidHint(e,t=.08){this.cpuHintTex=e,this.cpuHintBlend=e?Math.max(0,Math.min(.45,t)):0}step(e,t){if(!this.initialized||this.contextLost||!this.renderer||!this.optA||!this.optB||!this.velA||!this.velB){this.clearQueues();return}const s=this.renderer.getContext();if(s&&s.isContextLost()){this.contextLost=!0,this.clearQueues();return}const i=Math.min(.033,Math.max(.001,e));this.simTime+=i,this.lastActKey!==null&&this.lastActKey!==t.actId&&this.triggerWorldShiftBloom(),this.lastActKey=t.actId,this.worldShiftTimer>0&&(this.worldShiftTimer=Math.max(0,this.worldShiftTimer-i));const a=t.features;for(let v=0;v<a.length;v++){const d=a[v];if(d.kind==="molten_vent")this.injectWake(d.x,d.y,0,0,d.radius*.72,.055);else if(d.kind==="frost_vent")this.injectWake(d.x,d.y,0,0,d.radius*.68,-.048);else if(d.kind==="rotating_arm"){const p=this.simTime*(d.speed??.6)+(d.phase??0),y=Math.cos(p)*d.radius*.75,x=Math.sin(p)*d.radius*.75;this.injectWake(y,x,-Math.sin(p)*.35,Math.cos(p)*.35,.09,.02)}}const o=this.stepVelMat.uniforms;o.uVelTex.value=this.velA.texture,o.uOptTex.value=this.optA.texture,o.uDt.value=i,o.uTime.value=this.simTime,o.uGravitySlope.value.set(t.gravitySlope.x,t.gravitySlope.y),o.uStylusCount.value=this.stylusCount,o.uPearlCount.value=this.pearlCount,o.uHoleCount.value=this.holeCount,o.uStitchCount.value=this.stitchCount,o.uWakeCount.value=this.wakeCount;const n=this.stepOptMat.uniforms;n.uOptTex.value=this.optA.texture,n.uVelTex.value=this.velB.texture,n.uCpuHintTex.value=this.cpuHintTex??this.fallbackTexture,n.uCpuHintBlend.value=this.cpuHintTex?this.cpuHintBlend:0,n.uDt.value=i,n.uTime.value=this.simTime,n.uEvapRate.value=t.index>=21?-.0032:6e-4,n.uStylusCount.value=this.stylusCount,n.uPearlCount.value=this.pearlCount,n.uHoleCount.value=this.holeCount,n.uStitchCount.value=this.stitchCount,n.uWakeCount.value=this.wakeCount;const r=this.renderer,l=r.getRenderTarget(),h=r.autoClear,c=r.toneMapping,u=r.xr.enabled;try{r.autoClear=!1,r.toneMapping=Ut,r.xr.enabled=!1,this.quadMesh.material=this.stepVelMat,r.setRenderTarget(this.velB),r.render(this.quadScene,this.quadCamera),this.quadMesh.material=this.stepOptMat,r.setRenderTarget(this.optB),r.render(this.quadScene,this.quadCamera)}finally{r.setRenderTarget(l),r.autoClear=h,r.toneMapping=c,r.xr.enabled=u}const f=this.velA;this.velA=this.velB,this.velB=f;const m=this.optA;this.optA=this.optB,this.optB=m,this.clearQueues()}getOpticalTexture(){return this.optA?this.optA.texture:this.fallbackTexture}getTexelSize(){return this.texelSize}getResolution(){return this.resolution}isHalfFloat(){return this.usingHalfFloat}clearQueues(){this.stylusCount=0,this.pearlCount=0,this.holeCount=0,this.stitchCount=0,this.wakeCount=0}disposeTargets(){this.optA?.dispose(),this.optB?.dispose(),this.velA?.dispose(),this.velB?.dispose(),this.optA=null,this.optB=null,this.velA=null,this.velB=null}dispose(){this.detachContextListeners(),this.disposeTargets(),this.fallbackTexture.dispose(),this.quadGeom.dispose(),this.initOptMat.dispose(),this.initVelMat.dispose(),this.stepVelMat.dispose(),this.stepOptMat.dispose(),this.cpuHintTex=null,this.renderer=null,this.initialized=!1,this.contextLost=!1}}const Pe=320,Ga=10.6,ts=-.6,ss=.03;function Fa(){const e=[],t=[1,.78,1.12,.72,.94],s=[.06,-.05,.09,-.08,.02];for(let v=0;v<5;v++){const d=v/5*Math.PI*2+(v%2===0?.14:-.08),p=t[v]*.52;e.push([Math.cos(d)*p,s[v],Math.sin(d)*p])}const i=[.08,1.15,-.06],a=[-.06,-.82,.05],o=[],n=[],r=new W,l=new W,h=new W,c=new W,u=new W,f=(v,d,p)=>{r.set(v[0],v[1],v[2]),l.set(d[0],d[1],d[2]),h.set(p[0],p[1],p[2]),c.subVectors(h,l),u.subVectors(r,l),c.cross(u).normalize(),o.push(v[0],v[1],v[2],d[0],d[1],d[2],p[0],p[1],p[2]),n.push(c.x,c.y,c.z,c.x,c.y,c.z,c.x,c.y,c.z)};for(let v=0;v<5;v++){const d=e[v],p=e[(v+1)%5];f(d,i,p),f(d,p,a)}const m=new se;return m.setAttribute("position",new ke(o,3)),m.setAttribute("normal",new ke(n,3)),m}class za{arenaRadius;geometry;material;mesh;slots=[];cursor=0;activeCount=0;dummyObj=new lt;zeroMatrix=new Ce().makeScale(0,0,0);tmpAccent=new k;obsidianCol=new k("#141824");mercuryCol=new k("#d8e4f4");champagneCol=new k("#e8d3b0");constructor(e){this.arenaRadius=e,this.geometry=Fa(),this.material=new G({color:"#ffffff",metalness:.9,roughness:.18,flatShading:!0,envMapIntensity:.95}),this.mesh=new Bt(this.geometry,this.material,Pe),this.mesh.instanceMatrix.setUsage(Ts),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8;const t=new k("#141824");for(let s=0;s<Pe;s++)this.slots.push({active:!1,x:0,y:-10,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,wx:0,wy:0,wz:0,sx:.08,sy:.12,sz:.08,life:0,maxLife:1,dissolving:!1,dissolveProgress:0,bouncedRim:!1,baseColor:new k("#141824")}),this.mesh.setMatrixAt(s,this.zeroMatrix),this.mesh.setColorAt(s,t);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}getObject(){return this.mesh}collectShadowCasters(e,t=24){if(this.activeCount<=0)return;let s=0;const i=this.arenaRadius*.96;for(let a=0;a<Pe&&s<t;a++){const o=this.slots[a];!o.active||o.dissolving||o.y<.08||o.x*o.x+o.z*o.z>i*i||(e.push({x:o.x,y:o.y,z:o.z,radius:Math.max(.08,(o.sx+o.sy)*.65)}),s++)}}spawnShatter(e,t,s,i,a,o=1,n=!1){this.tmpAccent.set(i||"#c8d6ee");const r=Math.min(Math.max(4,Math.round(a)),48);for(let l=0;l<r;l++){const h=this.cursor;this.cursor=(this.cursor+1)%Pe;const c=this.slots[h];c.active||this.activeCount++;const u=l/r*Math.PI*2+(Math.random()-.5)*.55,f=(1.15+Math.random()*3.1)*o,m=(2.2+Math.random()*3.4)*o;c.active=!0,c.dissolving=!1,c.dissolveProgress=0,c.bouncedRim=!1,c.x=e+(Math.random()-.5)*.14,c.y=Math.max(.08,t+.08+Math.random()*.16),c.z=s+(Math.random()-.5)*.14,c.vx=Math.cos(u)*f,c.vy=m,c.vz=Math.sin(u)*f,c.rx=Math.random()*Math.PI*2,c.ry=Math.random()*Math.PI*2,c.rz=Math.random()*Math.PI*2;const v=6.5+Math.random()*11;c.wx=(Math.random()-.5)*v,c.wy=(Math.random()-.5)*v,c.wz=(Math.random()-.5)*v;const d=(.048+Math.random()*.068)*(.85+o*.25),p=Math.random()<.48;c.sx=d*(p?.58:.92+Math.random()*.35),c.sy=d*(p?1.85+Math.random()*.9:1.05+Math.random()*.5),c.sz=d*(p?.55:.85+Math.random()*.35),c.maxLife=.78+Math.random()*.65,c.life=c.maxLife;const y=Math.random();n?y<.45?c.baseColor.set("#ffe59e").lerp(this.tmpAccent,.25):y<.82?c.baseColor.set("#66ebfa").lerp(this.mercuryCol,.25):c.baseColor.set("#ffffff").lerp(this.champagneCol,.35):y<.48?c.baseColor.copy(this.obsidianCol).lerp(this.tmpAccent,.14):y<.8?c.baseColor.copy(this.mercuryCol).lerp(this.champagneCol,Math.random()*.3):c.baseColor.copy(this.tmpAccent).lerp(this.mercuryCol,.28),this.mesh.setColorAt(h,c.baseColor)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e){if(this.activeCount<=0)return;const t=this.arenaRadius*.97,s=this.arenaRadius*1.15,i=Math.pow(.68,e),a=Math.pow(.05,e);let o=0;for(let n=0;n<Pe;n++){const r=this.slots[n];if(!r.active)continue;if(r.life-=e,r.life<=0){r.active=!1,this.mesh.setMatrixAt(n,this.zeroMatrix);continue}if(r.dissolving){if(r.dissolveProgress+=e*3.1,r.dissolveProgress>=1){r.active=!1,this.mesh.setMatrixAt(n,this.zeroMatrix);continue}r.vx*=a,r.vz*=a,r.x+=r.vx*e,r.z+=r.vz*e,r.y-=e*.16,r.rx+=r.wx*e*.25,r.ry+=r.wy*e*.35,r.rz+=r.wz*e*.25}else{r.vx*=i,r.vz*=i,r.vy-=Ga*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.rx+=r.wx*e,r.ry+=r.wy*e,r.rz+=r.wz*e;const u=Math.hypot(r.x,r.z);if(u>=t&&u<=s&&r.y<=.24&&r.y>=-.22){const f=r.x/Math.max(.001,u),m=r.z/Math.max(.001,u),v=r.vx*f+r.vz*m;if(!r.bouncedRim&&v>0){const d=Math.max(1.1,Math.abs(r.vy)*.52+v*.28);r.vx-=f*v*1.52,r.vz-=m*v*1.52,r.vy=Math.min(3.4,d),r.y=Math.max(r.y,.18),r.wx=(Math.random()-.5)*14,r.wy=(Math.random()-.5)*14,r.wz=(Math.random()-.5)*14,r.bouncedRim=!0}else r.y<.18&&r.vy<0&&(r.y=.18,r.vy=-r.vy*.45,r.vx*=.82,r.vz*=.82)}else u<t&&r.y<=ss&&r.vy<0?(r.y=ss,r.vy=0,r.dissolving=!0,r.dissolveProgress=0):u>s&&r.y<=ts&&r.vy<0&&(r.y=ts,Math.abs(r.vy)>.9?(r.vy=-r.vy*.42,r.vx*=.72,r.vz*=.72,r.wx*=.65,r.wz*=.65):(r.vy=0,r.dissolving=!0,r.dissolveProgress=0))}const l=Math.min(1,r.life/Math.max(.05,r.maxLife*.35)),h=r.dissolving?Math.max(0,1-r.dissolveProgress):1,c=l*h;this.dummyObj.position.set(r.x,r.y,r.z),this.dummyObj.rotation.set(r.rx,r.ry,r.rz),this.dummyObj.scale.set(r.sx*c,r.sy*c*(r.dissolving?.55+.45*h:1),r.sz*c),this.dummyObj.updateMatrix(),this.mesh.setMatrixAt(n,this.dummyObj.matrix),o++}this.activeCount=o,this.mesh.instanceMatrix.needsUpdate=!0}clear(){for(let e=0;e<Pe;e++)this.slots[e].active=!1,this.mesh.setMatrixAt(e,this.zeroMatrix);this.activeCount=0,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Wa=`
precision mediump float;

varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vViewDir = normalize(wp.xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Va=`
precision mediump float;

uniform float uTime;
uniform vec4 uActW0; // x=Act1, y=Act2, z=Act3, w=Act4
uniform float uActW4; // Act5
uniform float uCombo;
uniform float uOverdrive;
uniform float uDanger;
uniform vec2 uParallax;
uniform float uLightning;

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
  col += lin(vec3(1.00, 0.84, 0.50)) * horizonGlow * (0.34 + energy * 0.20);

  // Radiant offset Mediterranean sun aureole (upper-right sky)
  vec2 sunPos = vec2(0.24 + sin(uTime * 0.12) * 0.025, 0.82);
  float dSun = length((uv - sunPos) * vec2(1.3, 1.0));
  float mieGlow = exp(-dSun * 3.4) * (0.42 + energy * 0.24);
  float sunCore = exp(-dSun * 14.0) * 0.55;
  col += lin(vec3(1.0, 0.86, 0.52)) * mieGlow + lin(vec3(1.0, 0.96, 0.84)) * sunCore;

  // Painterly Venetian ivory-gold cirrus clouds with clean blue sky contrast
  vec2 cloudUv = vec2(horiz * 2.5 + uTime * 0.016, uv.y * 4.6);
  float c = fbm3(cloudUv);
  float cloudMask = smoothstep(0.50, 0.82, c) * smoothstep(0.20, 0.45, uv.y) * smoothstep(0.96, 0.68, uv.y);
  vec3 cloudCol = mix(lin(vec3(1.0, 0.89, 0.68)), lin(vec3(1.0, 0.96, 0.88)), smoothstep(0.55, 0.85, uv.y));
  col = mix(col, cloudCol, cloudMask * (0.48 + energy * 0.12));

  // Subtle sunlit turquoise lagoon ripples at bottom of screen (replaces flat pale haze!)
  float waterMask = smoothstep(0.32, 0.0, uv.y);
  float rip1 = 0.5 + 0.5 * sin(horiz * 12.0 + uv.y * 28.0 + uTime * 0.7);
  float rip2 = 0.5 + 0.5 * cos(horiz * 8.0 - uv.y * 22.0 - uTime * 0.5);
  col += lin(vec3(0.96, 0.82, 0.52)) * waterMask * (rip1 * rip2) * (0.22 + energy * 0.14);

  // Diagonal sunlit golden light-veil sweeping gently across the sky
  float rayCoord = (horiz * 1.45 - uv.y * 0.85) * 4.4 + sin(uTime * 0.25) * 0.25;
  float rays = (0.5 + 0.5 * sin(rayCoord)) * (0.5 + 0.5 * sin(rayCoord * 1.7 + 1.1));
  col += lin(vec3(1.0, 0.86, 0.52)) * rays * (0.08 + energy * 0.14) * smoothstep(0.18, 0.84, uv.y);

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

  // Distant electric sheet-lightning inside upper storm deck
  vec2 boltCenter = vec2(-0.18 + sin(floor(uTime * 0.35) * 4.7) * 0.28, 0.80);
  float boltProx = exp(-length((uv - boltCenter) * vec2(1.4, 1.8)) * 3.0);
  float flash = uLightning * (0.55 + 0.45 * c2) * boltProx;
  col += lin(vec3(0.72, 0.86, 1.00)) * flash * (1.05 + energy * 0.55);

  // Subtle warm vermilion-amber lantern shimmer reflecting in rain-wet lower courtyard
  float lanternBounce = smoothstep(0.32, 0.02, uv.y) * (0.45 + 0.55 * cos(horiz * 6.0 - uTime * 0.6));
  col += lin(vec3(0.95, 0.44, 0.14)) * lanternBounce * (0.16 + energy * 0.14);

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

  float auroraBoost = 0.92 + energy * 0.72;
  col += c1Col * cur1 * 0.85 * auroraBoost;
  col += c2Col * cur2 * 0.65 * auroraBoost;

  // Mirrored emerald-turquoise aurora sheen across the lower ice-cathedral floor
  float reflectMask = smoothstep(0.32, 0.0, uv.y);
  float refWave = 0.5 + 0.5 * sin(horiz * 9.0 + uTime * 0.7 + uv.y * 14.0);
  col += mix(auroraTurquoise, auroraEmerald, refWave) * reflectMask * (0.28 + energy * 0.20);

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

  // Monumental glowing stylized horizon sunset disk rising above the aqueducts
  vec2 sunPos = vec2(0.0, 0.68);
  float dSun = length((uv - sunPos) * vec2(1.18, 1.0));
  float sunDisk = smoothstep(0.11, 0.088, dSun);
  float sunHalo = exp(-dSun * 3.8) * (0.58 + energy * 0.35);
  col += lin(vec3(1.0, 0.76, 0.38)) * sunHalo;
  col = mix(col, lin(vec3(1.0, 0.94, 0.72)), sunDisk * 0.92);

  // Concentric mirage heat-shimmer ripples on combo / overdrive
  if (energy > 0.02) {
    float mirage = 0.5 + 0.5 * sin(dSun * 34.0 - uTime * 3.2);
    col += lin(vec3(1.0, 0.74, 0.38)) * mirage * exp(-dSun * 4.2) * energy * 0.24;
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
  vec3 goldMist = lin(vec3(1.00, 0.86, 0.56));
  col += mix(amethyst, silver, n2) * ribbon * (0.44 + energy * 0.42);
  col += mix(amethyst, goldMist, 0.35) * ribbon2 * (0.28 + energy * 0.26);

  // Subtle distant eclipse skylight aura behind the 3D Eclipse Corona mesh
  vec2 eclipsePos = vec2(0.0, 0.73);
  vec2 rel = (uv - eclipsePos) * vec2(1.22, 1.0);
  float dEc = length(rel);
  float ang = atan(rel.y, rel.x);
  float streamers = 0.65 + 0.35 * sin(ang * 12.0 + uTime * 0.55) * cos(ang * 7.0 - uTime * 0.35);
  float wideGlow = exp(-dEc * 4.2) * streamers * (0.38 + energy * 0.32);
  col += lin(vec3(1.0, 0.90, 0.68)) * wideGlow;

  // Crisp subtle pinpoint starfield — strictly masked OUT inside the Eclipse Moon zone!
  float moonClearMask = smoothstep(0.14, 0.22, dEc);
  vec2 starCell = floor(vec2(horiz * 44.0, uv.y * 56.0));
  vec2 starF = fract(vec2(horiz * 44.0, uv.y * 56.0)) - 0.5;
  float h = hash21(starCell);
  if (h > 0.952) {
    vec2 jitter = (vec2(hash21(starCell + 7.1), hash21(starCell + 19.3)) - 0.5) * 0.55;
    float dStar = length(starF - jitter);
    float twinkle = 0.62 + 0.38 * sin(uTime * (2.2 + h * 4.0) + h * 40.0);
    float star = smoothstep(0.10, 0.015, dStar) * twinkle * moonClearMask;
    vec3 starTint = mix(lin(vec3(0.80, 0.88, 1.0)), lin(vec3(1.0, 0.90, 0.72)), fract(h * 17.0));
    col += starTint * star * 0.95;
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
`,is=`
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
`,as=`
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
`,Ua=`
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
`,$a=`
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
`,qa=`
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ka=`
precision mediump float;

uniform float uTime;
uniform float uIntensity;
uniform float uOpacity;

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

  float discMask = smoothstep(0.96, 0.86, r);
  float alpha = discMask * uOpacity;
  gl_FragColor = vec4(col * (1.05 + uIntensity * 0.55), clamp(alpha, 0.0, 0.96));
}
`,ja=`
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ya=`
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
`,Za=`
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Xa=`
precision mediump float;

uniform float uTime;
uniform float uIntensity;
uniform float uOpacity;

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

  float outerCorona = exp(-limbDist * (5.6 - uIntensity * 1.1)) * flare * (1.15 + uIntensity * 0.75);

  // Baily's Bead / Diamond Ring blazing flare at upper-right limb (~48 deg)
  vec2 beadPos = vec2(cos(0.84), sin(0.84)) * (coreRadius + 0.010);
  float dBead = length(p - beadPos);
  float diamond = exp(-dBead * 15.0) * (2.10 + uIntensity * 1.15);
  vec2 bp = p - beadPos;
  float spikeH = exp(-abs(bp.y) * 52.0) * exp(-abs(bp.x) * 4.6);
  float spikeV = exp(-abs(bp.x) * 52.0) * exp(-abs(bp.y) * 4.6);
  float spikes = (spikeH + spikeV) * (1.05 + uIntensity * 0.85);

  vec3 whiteGold = vec3(1.15, 1.05, 0.82);
  vec3 warmGold  = vec3(0.98, 0.68, 0.24);
  vec3 amethyst  = vec3(0.42, 0.26, 0.92);

  vec3 coronaCol = whiteGold * (innerRing + diamond + spikes * 0.95);
  coronaCol += mix(warmGold, amethyst, smoothstep(0.06, 0.44, limbDist)) * outerCorona;

  float edgeFade = smoothstep(0.98, 0.66, r);
  float coronaAlpha = clamp((innerRing * 0.95 + outerCorona * 0.82 + diamond + spikes * 0.75) * edgeFade, 0.0, 1.0);

  // Composite 100% opaque pitch-black velvet core over corona
  vec3 coreCol = vec3(0.001, 0.001, 0.004);
  vec3 finalCol = mix(coronaCol, coreCol, occultDisk);
  float finalAlpha = max(occultDisk, coronaAlpha) * uOpacity;

  gl_FragColor = vec4(finalCol, clamp(finalAlpha, 0.0, 1.0));
}
`,Qa=`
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
`,Ja=`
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
`,eo=`
precision mediump float;

attribute float aScale;
attribute float aPhase;
attribute vec3 aDrift;

uniform float uTime;
uniform float uIntensity;
uniform float uSizeMul;

varying float vAlpha;
varying float vWarmth;

void main() {
  vec3 p = position;
  float t = uTime * (0.45 + aDrift.y * 0.25) + aPhase;

  p.x += sin(t * 0.85 + aPhase) * aDrift.x;
  p.y += mod(uTime * (0.28 + aDrift.y * 0.18) + aPhase * 2.0, 8.0) - 4.0;
  p.z += cos(t * 0.72 + aPhase * 1.3) * aDrift.z;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPos;

  float depthScale = 220.0 / max(2.5, -mvPos.z);
  gl_PointSize = clamp(aScale * uSizeMul * (1.0 + uIntensity * 0.35) * depthScale, 4.0, 42.0);

  vAlpha = (0.48 + 0.52 * sin(uTime * 1.4 + aPhase * 3.1));
  vWarmth = fract(aPhase * 0.731);
}
`,to=`
precision mediump float;

uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
uniform float uIntensity;

varying float vAlpha;
varying float vWarmth;

void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;

  float softDisc = smoothstep(1.0, 0.15, r);
  float dBokeh = (r - 0.68) * 6.0;
  float bokehRim = exp(-(dBokeh * dBokeh)) * 0.55;
  float core     = exp(-r * r * 5.0) * 0.60;

  vec3 col = mix(uColorA, uColorB, vWarmth) * (1.0 + uIntensity * 0.45);
  float alpha = (softDisc * 0.36 + bokehRim + core * 0.45) * vAlpha * uOpacity;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.76));
}
`;function so(){return new L({vertexShader:Wa,fragmentShader:Va,side:Ss,depthWrite:!1,depthTest:!0,fog:!1,uniforms:{uTime:{value:0},uActW0:{value:new Z(1,0,0,0)},uActW4:{value:0},uCombo:{value:0},uOverdrive:{value:0},uDanger:{value:0},uParallax:{value:new U(0,0)},uLightning:{value:0}}})}const io=[{skyTop:"#1b68b8",skyHorizon:"#fcd692",keyLight:"#fff2d4",rimLight:"#3cc4e0",fogColor:"#3a90b8"},{skyTop:"#0e1b4d",skyHorizon:"#d47448",keyLight:"#ffbe7a",rimLight:"#5a96ff",fogColor:"#182756"},{skyTop:"#0b2854",skyHorizon:"#24e0b8",keyLight:"#ccf4ff",rimLight:"#32f5be",fogColor:"#10466c"},{skyTop:"#441a56",skyHorizon:"#f46a4a",keyLight:"#ffca88",rimLight:"#ff6e7e",fogColor:"#8a344c"},{skyTop:"#050614",skyHorizon:"#463280",keyLight:"#fff6dc",rimLight:"#9678ff",fogColor:"#09091c"}];function os(g){let e=g>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class ao{scene;root=new N;parallaxRig=new N;skyMesh;skyMat;actGroups=[];actWeights=[1,0,0,0,0];targetAct=1;hasUpdatedOnce=!1;sunbeamMats=[];sunbeamMeshes=[];roseMats=[];auroraMats=[];eclipseNebulaMats=[];bokehMats=[];lanternHaloMats=[];rainMat=null;eclipseCoronaMat=null;eclipseCoronaMesh=null;act1LagoonPoolMat=null;act1LagoonBaseColor=new k("#0e4c64");act1LagoonGoldTint=new k("#2ca8a0");act2Lanterns=[];act3FloatingSpires=[];act4Monoliths=[];act5Spires=[];smoothCombo=0;smoothOverdrive=0;smoothDanger=0;smoothParallaxX=0;smoothParallaxY=0;lightningTimer=2.2;lightningValue=0;ownedGeometries=[];ownedMaterials=[];constructor(e){this.scene=e,this.root.name="WorldEnvironmentSystemRoot",this.parallaxRig.name="WorldParallaxRig",this.skyMat=this.trackMat(so());const t=this.trackGeom(new $t(40,4));this.skyMesh=new T(t,this.skyMat),this.skyMesh.name="WorldSkyDome",this.skyMesh.renderOrder=-100,this.skyMesh.frustumCulled=!1,this.root.add(this.skyMesh),this.root.add(this.parallaxRig);const s=this.buildAct1SolarConservatory(),i=this.buildAct2MonsoonObservatory(),a=this.buildAct3BorealisSanctuary(),o=this.buildAct4VermilionMirage(),n=this.buildAct5SolarEclipse();this.actGroups.push(s,i,a,o,n);for(let r=0;r<this.actGroups.length;r++)this.actGroups[r].visible=r===0,this.parallaxRig.add(this.actGroups[r]);this.scene.add(this.root)}trackGeom(e){return this.ownedGeometries.push(e),e}trackMat(e){return this.ownedMaterials.push(e),e}setAct(e){const t=Math.max(1,Math.min(5,Math.round(e||1))),s=t!==this.targetAct;this.targetAct=t;for(let i=0;i<5;i++){const a=i===t-1;this.actGroups[i].visible=a,this.hasUpdatedOnce?s&&a&&(this.actGroups[i].position.y=-.9):(this.actWeights[i]=a?1:0,this.actGroups[i].position.y=0)}this.hasUpdatedOnce||this.syncSkyWeights()}getActSkyPalette(e){const t=Math.max(1,Math.min(5,Math.round(e||1)))-1,s=io[t];return{skyTop:new k(s.skyTop),skyHorizon:new k(s.skyHorizon),keyLight:new k(s.keyLight),rimLight:new k(s.rimLight),fogColor:new k(s.fogColor)}}update(e,t,s){this.hasUpdatedOnce=!0;const i=Math.min(Math.max(t,.001),.1),a=Math.min(1,i*6.5),o=Math.max(0,Math.min(1.5,s.combo||0)),n=Math.max(0,Math.min(1.2,s.overdrive||0)),r=Math.max(0,Math.min(1,s.danger||0)),l=Math.max(-1,Math.min(1,s.parallaxX||0)),h=Math.max(-1,Math.min(1,s.parallaxY||0));this.smoothCombo+=(o-this.smoothCombo)*a,this.smoothOverdrive+=(n-this.smoothOverdrive)*a,this.smoothDanger+=(r-this.smoothDanger)*a,this.smoothParallaxX+=(l-this.smoothParallaxX)*Math.min(1,i*5),this.smoothParallaxY+=(h-this.smoothParallaxY)*Math.min(1,i*5);const c=Math.min(1.5,this.smoothCombo*.55+this.smoothOverdrive*.95),u=Math.min(1,i*6.2);let f=0;for(let d=0;d<5;d++){const p=d===this.targetAct-1?1:0;let y=this.actWeights[d]+(p-this.actWeights[d])*u;Math.abs(y-p)<.004&&(y=p),this.actWeights[d]=y,f+=y}if(f>1e-4)for(let d=0;d<5;d++)this.actWeights[d]/=f;this.syncSkyWeights();for(let d=0;d<5;d++){const p=d===this.targetAct-1,y=this.actWeights[d],x=this.actGroups[d];if(x.visible=p,p){const b=y*y*(3-2*y);x.position.y=(1-b)*-1.1}}const m=s.isTitle?Math.sin(e*.28)*.22:0,v=s.isTitle?Math.cos(e*.21)*.14:0;this.parallaxRig.position.x=-this.smoothParallaxX*.42+m,this.parallaxRig.position.z=-this.smoothParallaxY*.28+v,this.parallaxRig.rotation.y=this.smoothParallaxX*.032,this.actWeights[1]>.01?(this.lightningTimer-=i*(1+c*.8),this.lightningTimer<=0&&(this.lightningValue=.78+Math.sin(e*13.7)*.22,this.lightningTimer=3+(Math.sin(e*7.3)*.5+.5)*3.6),this.lightningValue=Math.max(0,this.lightningValue-i*2.8)):this.lightningValue=0,this.skyMat.uniforms.uTime.value=e,this.skyMat.uniforms.uCombo.value=this.smoothCombo,this.skyMat.uniforms.uOverdrive.value=this.smoothOverdrive,this.skyMat.uniforms.uDanger.value=this.smoothDanger,this.skyMat.uniforms.uParallax.value.set(this.smoothParallaxX,this.smoothParallaxY),this.skyMat.uniforms.uLightning.value=this.lightningValue;for(let d=0;d<this.bokehMats.length;d++)if(this.actWeights[d]>.015){const p=this.bokehMats[d];p.uniforms.uTime.value=e,p.uniforms.uIntensity.value=c}if(this.actWeights[0]>.015){for(let d=0;d<this.roseMats.length;d++)this.roseMats[d].uniforms.uTime.value=e,this.roseMats[d].uniforms.uIntensity.value=c;if(this.act1LagoonPoolMat){const d=.5+.5*Math.sin(e*1.35)*Math.cos(e*.62);this.act1LagoonPoolMat.emissive.copy(this.act1LagoonBaseColor).lerp(this.act1LagoonGoldTint,d*.42+c*.25),this.act1LagoonPoolMat.emissiveIntensity=.48+d*.24+c*.36}}if(this.actWeights[0]>.015||this.actWeights[3]>.015){for(let d=0;d<this.sunbeamMats.length;d++)this.sunbeamMats[d].uniforms.uTime.value=e,this.sunbeamMats[d].uniforms.uIntensity.value=c;for(let d=0;d<this.sunbeamMeshes.length;d++){const p=this.sunbeamMeshes[d];p.mesh.rotation.z=p.baseRotZ+Math.sin(e*.35+p.phase)*(.045+c*.045)}}if(this.actWeights[1]>.015){this.rainMat&&(this.rainMat.uniforms.uTime.value=e,this.rainMat.uniforms.uIntensity.value=c,this.rainMat.uniforms.uLightning.value=this.lightningValue);for(let d=0;d<this.act2Lanterns.length;d++){const p=this.act2Lanterns[d],y=e*p.speed+p.phase;p.obj.position.y=p.baseY+Math.sin(y)*p.amp+c*.42,p.obj.position.x=p.baseX+Math.cos(y*.7)*(p.swayAmp??.14),p.obj.rotation.z=Math.sin(y*.85)*.06}for(let d=0;d<this.lanternHaloMats.length;d++)this.lanternHaloMats[d].uniforms.uIntensity.value=c+Math.sin(e*2.4+d)*.08}if(this.actWeights[2]>.015){for(let d=0;d<this.auroraMats.length;d++){const p=this.auroraMats[d];p.uniforms.uTime.value=e;const y=.12*Math.sin(e*(.95+d*.22)+d*1.4);p.uniforms.uIntensity.value=Math.max(0,c+y)}for(let d=0;d<this.act3FloatingSpires.length;d++){const p=this.act3FloatingSpires[d];p.obj.position.y=p.baseY+Math.sin(e*p.speed+p.phase)*p.amp+c*.3}}if(this.actWeights[3]>.015)for(let d=0;d<this.act4Monoliths.length;d++){const p=this.act4Monoliths[d];p.obj.position.y=p.baseY+Math.sin(e*p.speed+p.phase)*p.amp+c*.48}if(this.actWeights[4]>.015){if(this.eclipseCoronaMat&&this.eclipseCoronaMesh){this.eclipseCoronaMat.uniforms.uTime.value=e,this.eclipseCoronaMat.uniforms.uIntensity.value=c;const d=1+c*.12+Math.sin(e*1.4)*.018;this.eclipseCoronaMesh.scale.setScalar(d)}for(let d=0;d<this.eclipseNebulaMats.length;d++)this.eclipseNebulaMats[d].uniforms.uTime.value=e,this.eclipseNebulaMats[d].uniforms.uIntensity.value=c;for(let d=0;d<this.act5Spires.length;d++){const p=this.act5Spires[d],y=p.angle+e*p.orbitSpeed*(1+c*.45),x=p.radius+c*.24,b=Math.cos(y)*x,w=Math.sin(y)*x-.45,S=-(Math.max(0,-Math.sin(y))*Math.exp(-(b*b)*.22))*3.6;p.obj.position.set(b,p.baseY+S+Math.sin(e*.75+p.bobPhase)*.3+c*.24,w),p.obj.rotation.y=-y+Math.PI*.5,p.obj.rotation.x=p.tiltX+Math.sin(e*.5+p.bobPhase)*.06,p.obj.rotation.z=p.tiltZ+Math.cos(e*.45+p.bobPhase)*.06}}}dispose(){this.scene.remove(this.root);for(const e of this.ownedGeometries)e.dispose();for(const e of this.ownedMaterials)e.dispose();this.ownedGeometries.length=0,this.ownedMaterials.length=0}syncSkyWeights(){this.skyMat.uniforms.uActW0.value.set(this.actWeights[0],this.actWeights[1],this.actWeights[2],this.actWeights[3]),this.skyMat.uniforms.uActW4.value=this.actWeights[4]}createBeveledBlockGeometry(e,t,s,i=.025){const a=Math.max(.01,e*.5-i),o=Math.max(.01,t*.5-i),n=new ut;n.moveTo(-a,-o),n.lineTo(a,-o),n.lineTo(a,o),n.lineTo(-a,o),n.closePath();const r=new mt(n,{depth:Math.max(.01,s-i*2),bevelEnabled:i>.001,bevelSegments:1,steps:1,bevelSize:i,bevelThickness:i});return r.center(),this.trackGeom(r)}createArchGeometry(e,t,s,i,a,o=!1){const n=e*.5,r=s*.5,l=new ut;l.moveTo(-n,0),l.lineTo(n,0),l.lineTo(n,t),l.lineTo(-n,t),l.closePath();const h=new vi,c=Math.max(.15,i-r*(o?1.15:.95));h.moveTo(-r,0),h.lineTo(-r,c),o?(h.quadraticCurveTo(-r*.85,i*.88,0,i),h.quadraticCurveTo(r*.85,i*.88,r,c)):h.absarc(0,c,r,Math.PI,0,!0),h.lineTo(r,0),h.closePath(),l.holes.push(h);const u=new mt(l,{depth:a,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.045,bevelThickness:.05});return u.center(),this.trackGeom(u)}createCurvedBalconyArc(e,t,s,i){const a=-i*.5,o=i*.5,n=new ut;n.absarc(0,0,t,Math.PI*.5+a,Math.PI*.5+o,!1),n.absarc(0,0,e,Math.PI*.5+o,Math.PI*.5+a,!0),n.closePath();const r=new mt(n,{depth:s,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.04,bevelThickness:.04,curveSegments:32});return r.rotateX(-Math.PI*.5),r.translate(0,-s*.5,0),this.trackGeom(r)}createCurvedRibbonGeometry(e,t,s,i=36){const a=new se,o=[],n=[],r=[];for(let l=0;l<=i;l++){const h=l/i,c=(h-.5)*t,u=Math.sin(c)*e,f=-Math.cos(c)*e;if(o.push(u,0,f),n.push(h,0),o.push(u,s,f),n.push(h,1),l<i){const m=l*2;r.push(m,m+1,m+2),r.push(m+1,m+3,m+2)}}return a.setAttribute("position",new ke(o,3)),a.setAttribute("uv",new ke(n,2)),a.setIndex(r),a.computeVertexNormals(),this.trackGeom(a)}createBokehMoteSystem(e,t,s,i,a,o,n=3.7,r=9.4,l=!1){const h=os(t),c=new Float32Array(e*3),u=new Float32Array(e),f=new Float32Array(e),m=new Float32Array(e*3);for(let y=0;y<e;y++){let x=0,b=0;for(let w=0;w<12;w++){const M=h()*Math.PI*2,S=n+h()*(r-n);if(x=Math.cos(M)*S,b=Math.sin(M)*S-1,!l||Math.abs(x)>=4.6||b>=1.8)break}l&&Math.abs(x)<4.6&&b<1.8&&(x=(x>=0?1:-1)*(4.8+h()*3.2)),c[y*3]=x,c[y*3+1]=-5.2+h()*5.2,c[y*3+2]=b,u[y]=.55+h()*1.1,f[y]=h()*Math.PI*2,m[y*3]=.25+h()*.55,m[y*3+1]=.35+h()*.85,m[y*3+2]=.25+h()*.55}const v=this.trackGeom(new se);v.setAttribute("position",new $(c,3)),v.setAttribute("aScale",new $(u,1)),v.setAttribute("aPhase",new $(f,1)),v.setAttribute("aDrift",new $(m,3));const d=this.trackMat(new L({vertexShader:eo,fragmentShader:to,transparent:!0,depthWrite:!1,blending:z,fog:!1,uniforms:{uTime:{value:0},uIntensity:{value:0},uSizeMul:{value:o},uColorA:{value:new k(s)},uColorB:{value:new k(i)},uOpacity:{value:a}}})),p=new at(v,d);return p.frustumCulled=!1,p.renderOrder=2,this.bokehMats.push(d),{points:p,mat:d}}addSunbeamShaft(e,t,s,i,a,o,n,r,l){const h=this.trackGeom(new pe(i,a,o,20,1,!0)),c=this.trackMat(new L({vertexShader:Ua,fragmentShader:$a,transparent:!0,depthWrite:!1,blending:z,side:Y,fog:!1,uniforms:{uTime:{value:0},uColor:{value:new k(n)},uOpacity:{value:r},uIntensity:{value:0},uPhase:{value:l}}})),u=new T(h,c);u.position.set(t[0],t[1],t[2]),u.rotation.set(s[0],s[1],s[2]),u.renderOrder=1,e.add(u),this.sunbeamMats.push(c),this.sunbeamMeshes.push({mesh:u,baseRotZ:s[2],phase:l})}buildAct1SolarConservatory(){const e=new N;e.name="Act1_SolarConservatory";const t=this.trackMat(new G({color:"#f2e0be",roughness:.54,metalness:.08,emissive:"#3e2c14",emissiveIntensity:.34})),s=this.trackMat(new G({color:"#e2c494",roughness:.6,metalness:.1,emissive:"#342310",emissiveIntensity:.3})),i=this.trackMat(new G({color:"#e8b654",roughness:.22,metalness:.88,emissive:"#583b0e",emissiveIntensity:.34})),a=this.trackMat(new G({color:"#228fa6",roughness:.14,metalness:.38,emissive:"#0e4c64",emissiveIntensity:.48}));this.act1LagoonPoolMat=a;const o=this.createArchGeometry(2.75,3.8,1.82,2.75,.56,!0),n=this.createBeveledBlockGeometry(2.96,.14,.72,.02),r=this.trackGeom(new pe(.16,.21,5.4,12)),l=this.trackGeom(new pe(.28,.18,.28,12)),h=this.trackGeom(new gi(.24,0)),c=this.trackGeom(new X(1.72,1.72)),u=this.trackGeom(new ne(.82,.048,10,36)),f=[-1.42,-.96,-.48,0,.48,.96,1.42];for(let x=0;x<f.length;x++){const b=f[x],w=x===3?6.5:5.8+Math.abs(b)*.35,M=Math.sin(b)*w,S=-Math.cos(b)*w-.55,A=x===3?-3.1:-3.4-Math.abs(b)*.25,C=new N;C.position.set(M,A,S),C.rotation.y=-b,C.add(new T(o,x%2===0?t:s));const _=new T(n,i);if(_.position.y=1.96,C.add(_),x>=1&&x<=5){const E=this.trackMat(new L({vertexShader:qa,fragmentShader:Ka,transparent:!0,depthWrite:!1,blending:$e,side:Y,fog:!1,uniforms:{uTime:{value:0},uIntensity:{value:0},uOpacity:{value:.92}}})),O=new T(c,E);O.position.set(0,.14,.02),C.add(O),this.roseMats.push(E);const P=new T(u,i);P.position.set(0,.14,.08),C.add(P)}for(const E of[-1.25,1.25]){const O=new T(r,t);O.position.set(E,-2.9,0),C.add(O);const P=new T(l,i);P.position.set(E,-.1,0),C.add(P)}if(x%2===1){const E=new T(h,i);E.position.set(0,2.38,0),E.scale.set(.8,1.5,.8),C.add(E)}e.add(C)}const m=Math.PI*.24,v=this.createCurvedBalconyArc(4.25,5.25,.42,m),d=this.createCurvedBalconyArc(4.42,5.08,.12,m*.94),p=this.createCurvedBalconyArc(4.21,4.33,.12,m);for(const x of[-1,1]){const b=new N;b.position.set(0,-3.55,.35),b.rotation.y=x>0?Math.PI*.72:-Math.PI*.72,b.add(new T(v,t));const w=new T(d,a);w.position.y=.18,b.add(w);const M=new T(p,i);M.position.y=.23,b.add(M),e.add(b);const S=new T(this.trackGeom(new pe(.48,.62,3.6,8)),s);S.position.set(x*5.65,-4.15,2.45),e.add(S);const A=new T(this.trackGeom(new ne(.54,.05,8,24)),i);A.rotation.x=Math.PI*.5,A.position.set(x*5.65,-2.38,2.45),e.add(A)}this.addSunbeamShaft(e,[-3.8,-.8,-5.4],[.22,.2,-.46],.82,2.45,13,"#ffda80",.1,0),this.addSunbeamShaft(e,[3.9,-.6,-4.8],[.18,-.15,-.42],.75,2.3,12.5,"#ffd474",.09,1.7),this.addSunbeamShaft(e,[-5,-1.6,2.2],[-.14,.18,-.4],.72,2.1,11.5,"#ffda86",.08,4.4);const y=this.createBokehMoteSystem(76,101,"#ffd978","#fff3c4",.58,1.05);return e.add(y.points),e}buildAct2MonsoonObservatory(){const e=new N;e.name="Act2_MonsoonObservatory";const t=this.trackMat(new G({color:"#2c7a74",roughness:.26,metalness:.68,emissive:"#0a2a2e",emissiveIntensity:.42})),s=this.trackMat(new G({color:"#202d4f",roughness:.34,metalness:.26,emissive:"#0c1630",emissiveIntensity:.4})),i=this.trackMat(new G({color:"#c87e42",roughness:.24,metalness:.86,emissive:"#4c220a",emissiveIntensity:.38})),a=this.trackMat(new G({color:"#ffb85c",roughness:.12,metalness:.04,emissive:"#ff5c12",emissiveIntensity:2.65})),o=[{innerR:5.15,outerR:6.1,y:-3.35,h:.42,arc:Math.PI*1.1,mat:s},{innerR:6.35,outerR:7.45,y:-4.25,h:.5,arc:Math.PI*1.22,mat:t},{innerR:7.7,outerR:8.95,y:-5.35,h:.6,arc:Math.PI*1.3,mat:s}];for(const b of o){const w=this.createCurvedBalconyArc(b.innerR,b.outerR,b.h,b.arc),M=new T(w,b.mat);M.position.set(0,b.y,-.45),e.add(M);const S=this.trackGeom(new ne(b.innerR+.08,.052,8,40,b.arc));S.rotateX(Math.PI*.5);const A=new T(S,i);A.position.set(0,b.y+b.h*.5+.12,-.45),A.rotation.y=Math.PI*.5+b.arc*.5,e.add(A)}const n=this.createBeveledBlockGeometry(2.55,.22,1.05,.03),r=this.createBeveledBlockGeometry(2.05,.2,.82,.025),l=this.createBeveledBlockGeometry(2.25,.09,.16,.015),h=this.trackGeom(new pe(.14,.18,3.2,8)),c=[-1.18,-.62,0,.62,1.18];for(let b=0;b<c.length;b++){const w=c[b],M=b===2?6.85:6.45,S=new N;S.position.set(Math.sin(w)*M,-2.55-Math.abs(w)*.25,-Math.cos(w)*M-.55),S.rotation.y=-w,S.add(new T(n,t));const A=new T(r,s);A.position.y=.24,S.add(A);const C=new T(l,i);C.position.y=.4,S.add(C);for(const _ of[-.92,.92]){const E=new T(h,i);E.position.set(_,-1.65,0),S.add(E)}e.add(S)}const u=this.createBeveledBlockGeometry(2.6,.34,1.75,.03),f=this.createBeveledBlockGeometry(2.74,.09,1.88,.015),m=this.trackGeom(new pe(.22,.3,4.2,8));for(const b of[-1,1]){const w=new N;w.position.set(b*4.55,-3.55,3.45),w.rotation.y=b*-.44,w.add(new T(u,s));const M=new T(f,t);M.position.y=.2,w.add(M);const S=new T(m,t);S.position.set(b*.85,-2.2,0),w.add(S),e.add(w)}const v=this.trackGeom(new $t(.3,2)),d=this.trackGeom(new ne(.33,.032,8,20));d.rotateX(Math.PI*.5);const p=this.trackGeom(new X(2.15,2.15)),y=[[-2.85,-2.55,-5.15],[2.85,-2.45,-5.2],[0,-2.75,-6.25],[-5.15,-2.35,-2.65],[5.15,-2.4,-2.55],[-5.85,-2.85,.85],[5.85,-2.75,.95],[-3.75,-2.85,3.65],[3.75,-2.75,3.75],[-2.35,-3.25,4.85],[2.35,-3.15,4.85],[-4.25,-3.35,-4.85]];for(let b=0;b<y.length;b++){const[w,M,S]=y[b],A=new N;A.position.set(w,M,S);const C=new T(v,a);C.scale.set(1,1.18,1),A.add(C);const _=new T(d,i);A.add(_);const E=new T(d,i);E.scale.setScalar(.68),E.position.y=.28,A.add(E);const O=this.trackMat(new L({vertexShader:ja,fragmentShader:Ya,transparent:!0,depthWrite:!1,blending:z,side:Y,fog:!1,uniforms:{uColorInner:{value:new k("#ffd078")},uColorOuter:{value:new k("#ff4e0e")},uOpacity:{value:.78},uIntensity:{value:0}}})),P=new T(p,O);P.lookAt(0,14,7),P.renderOrder=2,A.add(P),this.lanternHaloMats.push(O),e.add(A),this.act2Lanterns.push({obj:A,baseX:w,baseY:M,baseZ:S,amp:.22+b%3*.08,speed:.85+b%4*.16,phase:b*.92,swayAmp:.12+b%3*.05})}e.add(this.buildMonsoonRainSystem(180));const x=this.createBokehMoteSystem(72,202,"#ff8a34","#82b6ff",.58,.92);return e.add(x.points),e}buildMonsoonRainSystem(e){const t=os(2026),s=this.trackGeom(new X(.036,1.45));s.rotateZ(-.19);const i=this.trackGeom(new yi);i.index=s.index,i.attributes.position=s.attributes.position,i.attributes.uv=s.attributes.uv;const a=new Float32Array(e*3),o=new Float32Array(e*2);for(let r=0;r<e;r++){const l=t()*Math.PI*2,h=3.45+t()*6.2;a[r*3]=Math.cos(l)*h,a[r*3+1]=-2.2+t()*3,a[r*3+2]=Math.sin(l)*h-.8,o[r*2]=4.6+t()*3.4,o[r*2+1]=t()}i.setAttribute("aOrigin",new At(a,3)),i.setAttribute("aParams",new At(o,2)),i.instanceCount=e,this.rainMat=this.trackMat(new L({vertexShader:Qa,fragmentShader:Ja,transparent:!0,depthWrite:!1,blending:z,side:Y,fog:!1,uniforms:{uTime:{value:0},uColor:{value:new k("#c6e4ff")},uOpacity:{value:.56},uIntensity:{value:0},uLightning:{value:0}}}));const n=new T(i,this.rainMat);return n.frustumCulled=!1,n.renderOrder=3,n}buildAct3BorealisSanctuary(){const e=new N;e.name="Act3_BorealisSanctuary";const t=this.trackMat(new G({color:"#52dcff",roughness:.12,metalness:.24,emissive:"#106e92",emissiveIntensity:.62,transparent:!0,opacity:.82,flatShading:!0})),s=this.trackMat(new G({color:"#56ffd4",roughness:.14,metalness:.2,emissive:"#0e7866",emissiveIntensity:.58,transparent:!0,opacity:.8,flatShading:!0})),i=this.trackMat(new G({color:"#88d4f0",roughness:.28,metalness:.28,emissive:"#123e64",emissiveIntensity:.45,flatShading:!0})),a=this.trackMat(new G({color:"#d8f2ff",roughness:.16,metalness:.9,emissive:"#225a80",emissiveIntensity:.38})),o=[{r:8.8,arc:Math.PI*.92,h:5.2,y:-3,zOff:-.8,c1:"#12ff9a",c2:"#14e4ff",c3:"#9a46ff",op:.76,spd:.74,amp:.68,ph:0},{r:10.4,arc:Math.PI*1.06,h:5.8,y:-2.4,zOff:-1.6,c1:"#18e6ff",c2:"#22ffc2",c3:"#b856ff",op:.66,spd:.58,amp:.85,ph:2.1},{r:7.8,arc:Math.PI*.78,h:4.2,y:-3.6,zOff:-.2,c1:"#20ffc0",c2:"#3ad8ff",c3:"#8c54ff",op:.58,spd:.88,amp:.5,ph:4},{r:11.8,arc:Math.PI*1.18,h:6.2,y:-3.4,zOff:-2.4,c1:"#38ffc4",c2:"#2cc8ff",c3:"#c868ff",op:.5,spd:.5,amp:.98,ph:5.3},{r:9.6,arc:Math.PI*.84,h:4.6,y:-2.1,zOff:-1.2,c1:"#8e4aff",c2:"#18ffa8",c3:"#c674ff",op:.48,spd:.66,amp:.74,ph:1.1}];for(const m of o){const v=this.createCurvedRibbonGeometry(m.r,m.arc,m.h,40),d=this.trackMat(new L({vertexShader:is,fragmentShader:as,transparent:!0,depthWrite:!1,blending:z,side:Y,fog:!1,uniforms:{uTime:{value:0},uSpeed:{value:m.spd},uWaveAmp:{value:m.amp},uPhase:{value:m.ph},uOpacity:{value:m.op},uIntensity:{value:0},uColorLow:{value:new k(m.c1)},uColorMid:{value:new k(m.c2)},uColorHigh:{value:new k(m.c3)}}})),p=new T(v,d);p.position.set(0,m.y,m.zOff),p.renderOrder=-12,e.add(p),this.auroraMats.push(d)}const n=this.createArchGeometry(2.55,3.45,1.62,2.55,.52,!0),r=this.createBeveledBlockGeometry(2.74,.12,.64,.02),l=[-1.05,-.52,0,.52,1.05];for(let m=0;m<l.length;m++){const v=l[m],d=m===2?6.85:6.25+Math.abs(v)*.25,p=new N;p.position.set(Math.sin(v)*d,-3.55-Math.abs(v)*.22,-Math.cos(v)*d-.65),p.rotation.y=-v,p.add(new T(n,m%2===0?t:i));const y=new T(r,a);y.position.y=1.78,p.add(y),e.add(p)}const h=this.trackGeom(new pe(.18,.54,4.2,6)),c=this.trackGeom(new We(.18,1.4,6)),u=[{pos:[-4.2,-3.4,-5.6],scale:1.25,tilt:[.14,-.18]},{pos:[-2.5,-4,-6.7],scale:1.08,tilt:[.1,-.08],mint:!0,float:!0},{pos:[2.5,-3.9,-6.7],scale:1.12,tilt:[.12,.1],float:!0},{pos:[4.3,-3.3,-5.5],scale:1.28,tilt:[.15,.18],mint:!0},{pos:[-5.9,-3.2,-2.5],scale:1.38,tilt:[.06,-.22]},{pos:[5.9,-3.1,-2.4],scale:1.35,tilt:[.08,.22],mint:!0},{pos:[-6.6,-3.6,1.2],scale:1.22,tilt:[-.08,-.18],mint:!0},{pos:[6.6,-3.5,1.3],scale:1.26,tilt:[-.06,.18]},{pos:[-4.5,-3.9,3.85],scale:.96,tilt:[-.14,-.16],float:!0},{pos:[4.5,-3.8,3.95],scale:.98,tilt:[-.12,.16],mint:!0,float:!0},{pos:[-2.85,-4.45,5.15],scale:.84,tilt:[-.16,-.12],mint:!0},{pos:[2.85,-4.45,5.15],scale:.86,tilt:[-.16,.12]}];for(let m=0;m<u.length;m++){const v=u[m],d=new N;d.position.set(v.pos[0],v.pos[1],v.pos[2]),d.rotation.set(v.tilt[0],m*.7,v.tilt[1]),d.scale.setScalar(v.scale);const p=v.mint?s:t;d.add(new T(h,p));const y=new T(c,p);y.position.y=2.75,d.add(y);const x=new T(h,i);x.scale.set(.54,.56,.54),x.position.set(.42,-.65,.22),x.rotation.z=-.22,d.add(x),e.add(d),v.float&&this.act3FloatingSpires.push({obj:d,baseX:v.pos[0],baseY:v.pos[1],baseZ:v.pos[2],amp:.22,speed:.65+m%3*.12,phase:m*1.3})}const f=this.createBokehMoteSystem(85,303,"#26ffb8","#a078ff",.72,1.05);return e.add(f.points),e}buildAct4VermilionMirage(){const e=new N;e.name="Act4_VermilionMirage";const t=this.trackMat(new G({color:"#dc624a",roughness:.58,metalness:.08,emissive:"#4e1816",emissiveIntensity:.42})),s=this.trackMat(new G({color:"#f29c7c",roughness:.52,metalness:.08,emissive:"#4e201a",emissiveIntensity:.4})),i=this.trackMat(new G({color:"#5c2658",roughness:.62,metalness:.14,emissive:"#220c26",emissiveIntensity:.38})),a=this.trackMat(new G({color:"#f5be54",roughness:.2,metalness:.88,emissive:"#704210",emissiveIntensity:.42})),o=this.createArchGeometry(2.2,3.1,1.38,2.15,.72,!1),n=this.createBeveledBlockGeometry(2.3,.22,.92,.025),r=this.createBeveledBlockGeometry(2.3,.08,.12,.012),l=this.createBeveledBlockGeometry(.62,4.4,.68,.03),h=this.createBeveledBlockGeometry(6.7,.24,.96,.025),c=this.createBeveledBlockGeometry(6.7,.08,.14,.012),u=[-2,-1,0,1,2];for(const b of u){const w=b*.34,M=6.9,S=new N;S.position.set(Math.sin(w)*M,-3.55-Math.abs(b)*.18,-Math.cos(w)*M-.35),S.rotation.y=-w,S.add(new T(o,b%2===0?s:t));const A=new T(n,s);A.position.y=1.66,S.add(A);const C=new T(r,a);C.position.set(0,1.82,.36),S.add(C);const _=new T(l,i);_.position.set(1.06,-3.4,0),S.add(_),e.add(S)}for(const b of[-1,1]){const w=new N;w.position.set(b*5.75,-3.15,-.3),w.rotation.y=b*(Math.PI*.5-.18);for(let A=-1;A<=1;A++){const C=new T(o,A===0?s:t);C.position.set(A*2.15,0,0),w.add(C)}const M=new T(h,s);M.position.y=1.66,w.add(M);const S=new T(c,a);S.position.set(0,1.82,.42),w.add(S),e.add(w)}const f=[{pos:[-3.9,-2.9,-4.8],scale:1.05,rotY:.45,phase:0},{pos:[3.9,-2.85,-4.8],scale:1.08,rotY:-.45,phase:1.4},{pos:[-5.6,-2.7,2.8],scale:1.12,rotY:.82,phase:2.7},{pos:[5.6,-2.75,2.8],scale:1.1,rotY:-.82,phase:3.9},{pos:[-2.85,-3.55,4.65],scale:.86,rotY:.35,phase:5},{pos:[2.85,-3.55,4.65],scale:.86,rotY:-.35,phase:6.1}],m=this.createBeveledBlockGeometry(1.45,.34,1.45,.03),v=this.createBeveledBlockGeometry(1.06,.36,1.06,.03),d=this.createBeveledBlockGeometry(.68,1.35,.68,.025),p=this.trackGeom(new We(.54,.68,4)),y=this.trackGeom(new ne(.58,.036,8,28));for(const b of f){const w=new N;w.position.set(b.pos[0],b.pos[1],b.pos[2]),w.rotation.y=b.rotY,w.scale.setScalar(b.scale);const M=new T(m,i);M.position.y=-.85,w.add(M);const S=new T(v,t);S.position.y=-.5,w.add(S);const A=new T(d,s);A.position.y=.34,w.add(A);const C=new T(p,a);C.position.y=1.34,C.rotation.y=Math.PI*.25,w.add(C);const _=new T(y,a);_.position.y=.82,_.rotation.x=Math.PI*.5,w.add(_),e.add(w),this.act4Monoliths.push({obj:w,baseX:b.pos[0],baseY:b.pos[1],baseZ:b.pos[2],amp:.24,speed:.72,phase:b.phase})}this.addSunbeamShaft(e,[-3.6,-.8,-5.6],[.24,.18,-.44],.85,2.45,13,"#ff9c4e",.11,.8),this.addSunbeamShaft(e,[3.6,-.8,-5.6],[.24,-.18,.44],.85,2.45,13,"#ff7864",.11,2.4);const x=this.createBokehMoteSystem(76,404,"#ffba5a","#ff7664",.62,1);return e.add(x.points),e}buildAct5SolarEclipse(){const e=new N;e.name="Act5_SolarEclipse";const t=this.trackMat(new G({color:"#121426",roughness:.12,metalness:.94,emissive:"#0c0d22",emissiveIntensity:.35,flatShading:!0})),s=this.trackMat(new G({color:"#fff2cc",roughness:.1,metalness:.96,emissive:"#ffe4a2",emissiveIntensity:.95})),i=this.trackMat(new G({color:"#a87eff",roughness:.16,metalness:.42,emissive:"#804cff",emissiveIntensity:1.15}));this.eclipseCoronaMat=this.trackMat(new L({vertexShader:Za,fragmentShader:Xa,transparent:!0,depthWrite:!1,blending:$e,side:Y,fog:!1,uniforms:{uTime:{value:0},uIntensity:{value:0},uOpacity:{value:1}}}));const a=this.trackGeom(new X(7.6,7.6));this.eclipseCoronaMesh=new T(a,this.eclipseCoronaMat),this.eclipseCoronaMesh.position.set(0,-3.55,-7.4),this.eclipseCoronaMesh.lookAt(0,12.5,6.4),this.eclipseCoronaMesh.renderOrder=-8,e.add(this.eclipseCoronaMesh);const o=new T(this.trackGeom(new ne(6.8,.032,8,72)),s);o.position.set(0,-6.1,-.4),o.rotation.x=Math.PI*.5,e.add(o);const n=[{r:9.2,arc:Math.PI*1.12,h:4.4,y:-4.4,z:-.9,c1:"#5e34c0",c2:"#9a84ff",c3:"#ffebb8",op:.42,spd:.42,ph:.5},{r:11,arc:Math.PI*1.24,h:5.2,y:-3.8,z:-1.8,c1:"#3e2c8e",c2:"#8496f0",c3:"#dec8ff",op:.34,spd:.32,ph:3.1}];for(const m of n){const v=this.createCurvedRibbonGeometry(m.r,m.arc,m.h,36),d=this.trackMat(new L({vertexShader:is,fragmentShader:as,transparent:!0,depthWrite:!1,blending:z,side:Y,fog:!1,uniforms:{uTime:{value:0},uSpeed:{value:m.spd},uWaveAmp:{value:.58},uPhase:{value:m.ph},uOpacity:{value:m.op},uIntensity:{value:0},uColorLow:{value:new k(m.c1)},uColorMid:{value:new k(m.c2)},uColorHigh:{value:new k(m.c3)}}})),p=new T(v,d);p.position.set(0,m.y,m.z),p.renderOrder=-13,e.add(p),this.eclipseNebulaMats.push(d)}const r=this.trackGeom(new We(.44,3.4,5)),l=this.trackGeom(new We(.42,1.4,5));l.rotateX(Math.PI);const h=this.trackGeom(new ne(.45,.032,6,10));h.rotateX(Math.PI*.5);const c=this.createBeveledBlockGeometry(.055,2.1,.055,.008),u=14;for(let m=0;m<u;m++){const v=m%2===1,d=m/u*Math.PI*2,p=v?7+m%3*.55:5.15+m%3*.35,y=v?-3.6-m%3*.45:-4-m%2*.4,x=new N,b=new T(r,t);b.position.y=.8,x.add(b);const w=new T(l,t);w.position.y=-1.65,x.add(w);const M=new T(h,s);M.position.y=-.9,x.add(M);const S=new T(c,m%3===0?s:i);S.position.set(0,.15,.31),x.add(S);const A=v?1+m%3*.14:.76+m%2*.16;x.scale.setScalar(A);const C=(m%3-1)*.16,_=((m+1)%3-1)*.14;e.add(x),this.act5Spires.push({obj:x,radius:p,angle:d,baseY:y,orbitSpeed:(v?-.055:.075)*(.85+m%3*.15),bobPhase:m*1.15,tiltX:C,tiltZ:_})}const f=this.createBokehMoteSystem(72,505,"#ffebb8","#a07eff",.58,.88,3.8,9.4,!0);return e.add(f.points),e}}const oo=`
precision highp float;

uniform sampler2D uOpticalTex;
uniform float uTime;
uniform float uArenaRadius;
uniform float uCatenoidCurvature;
uniform float uIsCatenoidFrame;
uniform vec4 uBossDome; // (bx, by, radius, height: >0 pressurized dome, <0 Boss 5 gravity funnel)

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

  return waveY + ridgeRelief + breath + sag + rimCurl + catenoidY + domeY;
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
`,no=`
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

  // Slow luxury pearl-skylight iridescence breath + PRISM ZONE & World-Shift optical sweep
  float idleBreathShift = sin(uTime * 0.52 + length(vArenaPos) * 1.4) * 18.0;
  float overdriveShift = sin(uTime * 5.2 - length(vArenaPos) * 5.4) * 44.0 * fever;
  float worldSweepShift = uWorldShift * 95.0;
  float opd = 2.0 * nFilm * max(0.0, dNm) * cosThetaT + uSpectralShift + idleBreathShift + overdriveShift + worldSweepShift;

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
  } else {
    filmCol += chromaticWave * clamp(surfactant * 0.22 + surfFront * 0.34, 0.0, 0.52) * (0.42 + fresnel * 0.85);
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
  // Monumental Specular Crown Resonance strictly hugging the outer meniscus during Boss climaxes & Prism Zone
  // (keeps central 85% crystal-clear so deep jewel enemies remain 100% readable!)
  float bossClimax = clamp(step(0.01, abs(uBossDome.w)) * 0.45 + fever * 0.90 + uResonance * 0.35, 0.0, 1.0);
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
`;function ro(g){const e=Array.from({length:6},()=>new Z(0,0,0,0));return new L({vertexShader:oo,fragmentShader:no,transparent:!0,depthWrite:!1,side:Y,uniforms:{uOpticalTex:{value:g},uFluidTex:{value:g},uTexelSize:{value:new U(1/256,1/256)},uTime:{value:0},uArenaRadius:{value:2.6},uCatenoidCurvature:{value:0},uIsCatenoidFrame:{value:0},uBossDome:{value:new Z(0,0,0,0)},uFrameShape:{value:0},uActIndex:{value:1},uSkyTop:{value:new k("#1c6b9c")},uSkyHorizon:{value:new k("#f4d29b")},uHoles:{value:e},uHoleCount:{value:0},uSpectralShift:{value:0},uSaturationBoost:{value:1.04},uKeyLightColor:{value:new k("#fff2de")},uRimLightColor:{value:new k("#86b0f5")},uRimDanger:{value:0},uHitstopFlash:{value:0},uResonance:{value:0},uOverdrive:{value:0},uZoneActive:{value:0},uWorldShift:{value:0},uReagentStyle:{value:new Z(0,0,0,0)},uFocalSpot:{value:new Z(0,0,.24,0)},uTouchPos:{value:new W(0,0,0)}}})}const lo=`
precision highp float;

varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,co=`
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
uniform vec4 uFocalSpot; // (fx, fy, radius, active01) projected onto deep -1.85m condenser basin!

varying vec2 vUv;
varying vec3 vWorldPos;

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
  vec3 actWellTint = mix(uSkyTop * 0.14, uSkyHorizon * 0.12, 0.45);
  if (uActIndex == 5) {
    actWellTint = vec3(0.008, 0.009, 0.018);
  }
  vec3 coolSlate = mix(vec3(0.018, 0.024, 0.038), uFloorTint * vec3(0.58, 0.68, 0.86), 0.36);
  float wellMask = 1.0 - smoothstep(0.68, 1.02, r);
  float centerLens = exp(-r * r * 3.0);
  vec3 condenserWell = mix(
    coolSlate,
    actWellTint + uKeyLightColor * (0.042 + centerLens * 0.068),
    wellMask
  );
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
  float subRingA = smoothstep(0.024, 0.003, abs(distM - uArenaRadius * 0.38)) * wellMask;
  float subRingB = smoothstep(0.022, 0.003, abs(distM - uArenaRadius * 0.68)) * wellMask;
  float subTicks = smoothstep(0.010, 0.0, abs(sin(ang * 18.0))) *
                   smoothstep(uArenaRadius * 0.62, uArenaRadius * 0.66, distM) *
                   smoothstep(uArenaRadius * 0.74, uArenaRadius * 0.70, distM) * wellMask;
  float subCross = smoothstep(0.008, 0.0, abs(sin(ang * 2.0))) *
                   smoothstep(uArenaRadius * 0.88, uArenaRadius * 0.36, distM) *
                   smoothstep(uArenaRadius * 0.14, uArenaRadius * 0.22, distM) * wellMask;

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
    warmChampagne * (subRingA * 0.55 + subRingB * 0.48 + subTicks * 0.42 + rTrack2 * 0.34 + majorTicks * 0.30) +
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
  float inlaySpec = pow(max(dot(N, H1), 0.0), 76.0) * (subRingA + subRingB + rTrack1 + rTrack2 + majorTicks) * 0.32;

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
      caustics += sampleRefractedCaustics(arenaPos) * apertureMask;
    }
    // Projected golden optical caustic disc directly beneath Act 1's Solar Focal Spot!
    if (uFocalSpot.w > 0.01) {
      float fDist = length(arenaPos - uFocalSpot.xy) / max(0.14, uFocalSpot.z);
      float fGlow = exp(-fDist * fDist * 2.2) * uFocalSpot.w * apertureMask;
      caustics += vec3(1.15, 0.84, 0.30) * fGlow * 0.45;
    }
  }

  float fever = max(uOverdrive, uZoneActive);
  // Deepened -1.85m condenser basin perimeter rim glow & harmonic astrolabe pulse during climaxes/Prism Zone
  float basinRimRing = smoothstep(0.66, 0.88, r) * (1.0 - smoothstep(0.90, 0.98, r));
  float rimHarmonic = 0.68 + 0.32 * sin(ang * 8.0 - uTime * (2.6 + fever * 4.5));
  vec3 basinRimCol = mix(uKeyLightColor * 0.55 + uRimLightColor * 0.45, vec3(1.18, 0.90, 0.38), fever * 0.72);
  vec3 climaxRimGlow = basinRimCol * basinRimRing * rimHarmonic * (0.12 + fever * 0.44);

  float tableFalloff = smoothstep(13.5, 2.6, distM);
  vec3 conservatoryAmbient = mix(vec3(0.010, 0.014, 0.024), uSkyTop * 0.08, 0.45);
  vec3 zoneGoldBoost = mix(vec3(1.0), vec3(1.16, 0.96, 0.56), uZoneActive * 0.55);
  float causticGain = 0.92 + fever * 0.42;
  vec3 col = mix(conservatoryAmbient, tableCol + climaxRimGlow + min(vec3(0.95), caustics * zoneGoldBoost * causticGain), tableFalloff);

  gl_FragColor = vec4(col, 1.0);
}
`;function ho(g){return new L({vertexShader:lo,fragmentShader:co,uniforms:{uOpticalTex:{value:g},uFluidTex:{value:g},uTexelSize:{value:new U(1/256,1/256)},uAlbedoMap:{value:null},uNormalMap:{value:null},uHasAlbedo:{value:0},uHasNormal:{value:0},uTime:{value:0},uArenaRadius:{value:2.6},uFrameShape:{value:0},uActIndex:{value:1},uSkyTop:{value:new k("#1c6b9c")},uSkyHorizon:{value:new k("#f4d29b")},uFloorTint:{value:new k("#131926")},uKeyLightColor:{value:new k("#fff1dc")},uRimLightColor:{value:new k("#7ca8ff")},uSpectralShift:{value:0},uOverdrive:{value:0},uZoneActive:{value:0},uFocalSpot:{value:new Z(0,0,.24,0)}}})}const uo={BASE_URL:"/newton-black/"},R=2.6,Qe=-1.85,me=360,mo=12,po=10,Je=96,fo={circle:0,hex:1,crown:2,split:3,catenoid:4,crucible:5},vo={capillary_spider:"enemy_spider",meniscus_leech:"enemy_leech",prism_sentinel:"enemy_sentinel",rival_skimmer:"enemy_skimmer",thermal_mite:"enemy_mite"},go=["chamber_circle","chamber_hex","chamber_crown","chamber_split","chamber_catenoid","chamber_crucible","tension_pin","cathedral_vault","rotating_arm","dew_orb","enemy_spider","enemy_leech","enemy_sentinel","enemy_skimmer","enemy_mite","boss_broodmother","boss_helios","boss_lung","boss_sovereign","boss_absolute_zero"],ns={act_1_copper:1,act_2_prismatic:2,act_3_cryoglass:3,act_4_catenoid:4,act_5_obsidian:5},rs={1:{bezelColor:"#e4d6be",bezelEmissive:"#1e1608",bezelMetalness:.24,bezelRoughness:.34,hullColor:"#ccbba0",hullMetalness:.22,hullRoughness:.42,trimColor:"#e6b85a",trimEmissive:"#422c08",trimEmissiveIntensity:.08,crownColor:"#dcd2c0",glassColor:"#164568",underLight:"#ffd284",floorTint:"#14263b",skyTopFallback:"#1a689e",skyHorizonFallback:"#f5d29a",keyLightFallback:"#fff0d4",rimLightFallback:"#7cc6f5",fogFallback:"#ebd0a2"},2:{bezelColor:"#3b7b74",bezelEmissive:"#081e1c",bezelMetalness:.7,bezelRoughness:.36,hullColor:"#244d4c",hullMetalness:.68,hullRoughness:.4,trimColor:"#eb9648",trimEmissive:"#5a2a06",trimEmissiveIntensity:.14,crownColor:"#486e74",glassColor:"#102846",underLight:"#ff9a46",floorTint:"#101d32",skyTopFallback:"#141e44",skyHorizonFallback:"#425684",keyLightFallback:"#ffd8a4",rimLightFallback:"#74a8f0",fogFallback:"#28385c"},3:{bezelColor:"#7edcf6",bezelEmissive:"#124a64",bezelMetalness:.24,bezelRoughness:.14,hullColor:"#367ba4",hullMetalness:.3,hullRoughness:.2,trimColor:"#ddeaf7",trimEmissive:"#1e4e68",trimEmissiveIntensity:.12,crownColor:"#b8dcf0",glassColor:"#0c384e",underLight:"#46f2c8",floorTint:"#0b2234",skyTopFallback:"#081b30",skyHorizonFallback:"#227282",keyLightFallback:"#d8f6ff",rimLightFallback:"#4af0c4",fogFallback:"#163c52"},4:{bezelColor:"#d47f66",bezelEmissive:"#28100a",bezelMetalness:.2,bezelRoughness:.42,hullColor:"#a45846",hullMetalness:.22,hullRoughness:.46,trimColor:"#f5be66",trimEmissive:"#58280a",trimEmissiveIntensity:.1,crownColor:"#dfb098",glassColor:"#361c38",underLight:"#ff9468",floorTint:"#261428",skyTopFallback:"#48245c",skyHorizonFallback:"#f48e66",keyLightFallback:"#ffe0c0",rimLightFallback:"#f282a4",fogFallback:"#d47e68"},5:{bezelColor:"#0b0e18",bezelEmissive:"#080b18",bezelMetalness:.94,bezelRoughness:.12,hullColor:"#070912",hullMetalness:.92,hullRoughness:.16,trimColor:"#fff2d0",trimEmissive:"#ffd886",trimEmissiveIntensity:.28,crownColor:"#1b2030",glassColor:"#080a1c",underLight:"#b8c4ff",floorTint:"#0a0d1a",skyTopFallback:"#050712",skyHorizonFallback:"#282644",keyLightFallback:"#fff6e4",rimLightFallback:"#9cb0ff",fogFallback:"#101222"}},yo={capillary_spider:{bodyHex:"#a80d30",bodyEmissive:"#380310",bodyMetalness:.34,bodyRoughness:.14,limbHex:"#3b0614",limbMetalness:.72,limbRoughness:.2,trimHex:"#ffd876"},meniscus_leech:{bodyHex:"#cc430c",bodyEmissive:"#3d1202",bodyMetalness:.7,bodyRoughness:.16,limbHex:"#220c05",limbMetalness:.8,limbRoughness:.22,trimHex:"#ffd668"},prism_sentinel:{bodyHex:"#103cb8",bodyEmissive:"#051446",bodyMetalness:.56,bodyRoughness:.14,limbHex:"#0a194d",limbMetalness:.84,limbRoughness:.18,trimHex:"#eaf6ff"},rival_skimmer:{bodyHex:"#191626",bodyEmissive:"#080612",bodyMetalness:.94,bodyRoughness:.12,limbHex:"#ffd269",limbMetalness:.96,limbRoughness:.14,trimHex:"#fff0c2"},thermal_mite:{bodyHex:"#0a7052",bodyEmissive:"#02261b",bodyMetalness:.42,bodyRoughness:.15,limbHex:"#06261d",limbMetalness:.72,limbRoughness:.22,trimHex:"#ffd264"}},ls={theme_copper_atelier:{bgFog:"#0a0e16",keyLight:"#ffebd0",rimLight:"#7cb2f2",hemiSky:"#9ebce0",hemiGround:"#101520",bezelColor:"#5c6678",bezelEmissive:"#060a12",trimColor:"#c2a274",floorTint:"#0e1420",workbenchSlate:"#181e2a",workbenchTitanium:"#404b5e",workbenchChampagne:"#8c7656",condenserGlass:"#0e1b2d"},theme_murano_glass:{bgFog:"#071224",keyLight:"#dff2ff",rimLight:"#84c4ff",hemiSky:"#9cc8f0",hemiGround:"#0c182c",bezelColor:"#3a70a8",bezelEmissive:"#081830",trimColor:"#a2b8d0",floorTint:"#0c1a30",workbenchSlate:"#132238",workbenchTitanium:"#3b5472",workbenchChampagne:"#7c96b4",condenserGlass:"#0f2844"},theme_kyoto_kintsugi:{bgFog:"#0c0e14",keyLight:"#ffefd4",rimLight:"#8ca6d6",hemiSky:"#a2b0cc",hemiGround:"#11141c",bezelColor:"#242936",bezelEmissive:"#0c0906",trimColor:"#d2ac5e",floorTint:"#11151e",workbenchSlate:"#171b26",workbenchTitanium:"#42495a",workbenchChampagne:"#9a8048",condenserGlass:"#121f30"},theme_obsidian_observatory:{bgFog:"#070a14",keyLight:"#e4e9ff",rimLight:"#66ccff",hemiSky:"#90a4d8",hemiGround:"#0c1020",bezelColor:"#4c5874",bezelEmissive:"#0a0d1e",trimColor:"#96a8cc",floorTint:"#0c1020",workbenchSlate:"#13182b",workbenchTitanium:"#3e4a69",workbenchChampagne:"#7d8eb4",condenserGlass:"#0e1e36"}},bo={capillary_spider:{deep:"#4a0616",edge:"#ff325e"},meniscus_leech:{deep:"#3c1404",edge:"#ffae28"},prism_sentinel:{deep:"#062654",edge:"#28ebff"},rival_skimmer:{deep:"#320642",edge:"#ff56ec"},thermal_mite:{deep:"#042e20",edge:"#2effb4"}},et={boss_broodmother:{deep:"#24030c",edge:"#ff2e58"},boss_helios:{deep:"#240f02",edge:"#ffb42b"},boss_lung:{deep:"#2b0802",edge:"#ff521a"},boss_sovereign:{deep:"#16042e",edge:"#c068ff"},boss_absolute_zero:{deep:"#020208",edge:"#ffe6b0"}};function xo(){const g=[0,.24,0],e=[0,-.22,0],t=.105,s=[[t,.02,0],[0,.02,t],[-t,.02,0],[0,.02,-t]],i=[],a=(n,r,l)=>{i.push(n[0],n[1],n[2],r[0],r[1],r[2],l[0],l[1],l[2])};for(let n=0;n<4;n++){const r=s[n],l=s[(n+1)%4];a(g,l,r),a(e,r,l)}const o=new se;return o.setAttribute("position",new ke(i,3)),o.computeVertexNormals(),o}const wo=`
varying vec3 vLocalPos;
varying vec3 vWorldPos;
void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,So=`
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
`,Mo=`
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,To=`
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
`,Fe=`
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
`,tt=`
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
`,Ao=`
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
`,Co=`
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
`,ko=`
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
`,oe=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Se=`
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
`,_o=`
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
`,Ro=`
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
`,Po=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Eo=`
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
`,cs=`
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
`,hs=`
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
`,Io=`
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
`,Lo=`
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
`;class Do{container=null;renderer=null;scene=new Ht;camera=new xs(40,1,.1,100);composer=null;bloomPass=null;pmremEnvTarget=null;quality;lastAppliedTier="";lastMeshSegments=0;viewportW=1280;viewportH=800;keyLight=new Tt("#fff0d4",1.75);rimLight=new Tt("#7cc6f5",1.25);spotLight=new ps("#fff4de",2.8,26,Math.PI*.42,.85,1.2);underLight=new Dt("#ffd284",1.05,12,1.5);ambientLight=new bi("#d6e8ff","#2a221c",.68);worldEnv=null;activeActIndex=1;previewActOverride=null;monsoonRainAccum=0;modelTemplates=new Map;textures={basaltAlbedo:null,basaltNormal:null,copperAlbedo:null,copperNormal:null,copperRoughness:null,muranoAlbedo:null,kintsugiAlbedo:null};gpuFluid=new Na({mobileSize:256,desktopSize:512});fluidWidth=96;fluidHeight=96;fluidUint8=new Uint8Array(9216*4);fluidTexture;lastChamberId="";prevTouchActive=!1;prevTouchPos={x:0,y:0};seenPulseIds=new Set;seenStitchIds=new Set;shatterSystem=new za(R);vesselPivot=new N;membraneMesh=null;membraneMat;floorMesh=null;floorMat;workbenchRoot=null;submergedAstrolabeGroup=new N;submergedOuterRing=null;submergedInnerRing=null;focalSpotMesh=null;focalSpotMat=null;deepShadowMesh=null;deepShadowMat;shadowDummy=new lt;shadowZeroMat=new Ce().makeScale(0,0,0);shardShadowBuf=[];chamberRoot=new N;activeChamberMesh=null;activeFrameShape=null;activeActId="act_1_copper";activeTheme=ee.theme_copper_atelier;hazardGroup=new N;hazards=[];enemyGroup=new N;enemyVisuals=new Map;dewGroup=new N;dewVisuals=new Map;bossGroup=new N;activeBossModelKey=null;activeBossModel=null;activeBossCoreMats=[];bossArmorGroup=new N;bossArmorNodes=[];bossArmorMat=null;lastBossPhase=-1;bossAuraRing=null;bossAuraMat=null;bossShadowRing=null;silkLinesGroup=new N;resonanceRingMesh=null;resonanceRingMat=null;smoothResonance=0;smoothOverdrive=0;smoothZoneActive=0;guideArcMesh=null;guideArcMat=null;guideArcPositions=null;guideCometRing=null;guideCometMat=null;guideFade=0;guideStart={x:-.52,y:-.08};guideEnd={x:.52,y:.08};guideMode="curve";unitPlaneGeom;tmpActiveIds=new Set;contextLost=!1;onContextLostBound=null;onContextRestoredBound=null;contactShadowMat;thumbRingMesh=null;thumbRingMat=null;pulseMeshes=[];stitchRibbons=[];silkRibbons=[];particles=[];particleGeom=null;particlePosAttr=null;particleColAttr=null;particleSizeAttr=null;particleAlphaAttr=null;particleCursor=0;raycaster=new xi;arenaPlane=new wi(new W(0,1,0),0);tmpVec3=new W;tmpNormal3=new W;tmpMat4=new Ce;tmpNdc=new U;tmpColor=new k;baseFovDeg=40;baseCamDist=11.2;diveProgress=1;diveTimer=.85;diveStartVal=1;diveTargetVal=1;prevIsTitleMode=!0;victoryModeFlag=!1;victoryOrbitBlend=0;victorySparkAccum=0;worldShiftFlash=0;currentTiltRad=H.degToRad(35);tiltVelocity=0;targetTiltRad=H.degToRad(35);orbitPhase=0;parallaxYaw=0;parallaxPitch=0;vesselTiltX=0;vesselTiltZ=0;punchPos=0;punchVel=0;smoothExternalZoom=0;prevHitstopFlash=0;constructor(e="auto"){this.quality=new La(e),this.fluidTexture=new kt(this.fluidUint8,this.fluidWidth,this.fluidHeight,Ue,nt),this.fluidTexture.magFilter=ae,this.fluidTexture.minFilter=ae,this.fluidTexture.wrapS=Me,this.fluidTexture.wrapT=Me,this.fluidTexture.generateMipmaps=!1,this.fluidTexture.flipY=!1,this.fluidTexture.needsUpdate=!0,this.unitPlaneGeom=new X(1,1),this.unitPlaneGeom.rotateX(-Math.PI/2),this.membraneMat=ro(this.fluidTexture),this.floorMat=ho(this.fluidTexture),this.deepShadowMat=new L({vertexShader:Mo,fragmentShader:To,transparent:!0,depthWrite:!1,blending:$e,uniforms:{uArenaRadius:{value:R}}}),this.contactShadowMat=new L({vertexShader:oe,fragmentShader:Ro,transparent:!0,depthWrite:!1,blending:$e,uniforms:{uOpacity:{value:.86}}})}computeEffectiveDpr(){const e=window.devicePixelRatio||1,t=this.viewportW>=1600?1:this.viewportW>=1200?1.15:2;return Math.min(e,t,this.quality.dprCap)}computeBloomSize(){const e=Math.max(1,Math.floor(this.viewportW*.5)),t=Math.max(1,Math.floor(this.viewportH*.5)),s=Math.max(e,t);if(s<=640)return{w:e,h:t};const i=640/s;return{w:Math.max(1,Math.floor(e*i)),h:Math.max(1,Math.floor(t*i))}}triggerCameraPunch(e){const t=Math.max(0,Math.min(1,e));this.punchVel=Math.max(this.punchVel,t*11.5)}previewAct(e){if(e===null||e<1||e>5){this.previewActOverride=null;return}const t=Math.round(e);this.previewActOverride=t,this.activeActIndex!==t&&(this.activeActIndex=t,this.worldShiftFlash=1,this.gpuFluid.triggerWorldShiftBloom(),this.worldEnv?.setAct(t),this.applyVisualAtmosphere())}setVictoryMode(e){this.victoryModeFlag=e}async init(e){this.container=e,this.viewportW=Math.max(1,e.clientWidth||window.innerWidth),this.viewportH=Math.max(1,e.clientHeight||window.innerHeight);const t=new Si({antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});t.toneMapping=Ms,t.toneMappingExposure=.94,t.outputColorSpace=Ae,t.setPixelRatio(this.computeEffectiveDpr()),t.setSize(this.viewportW,this.viewportH,!1),t.domElement.style.width="100%",t.domElement.style.height="100%",t.domElement.style.display="block",t.domElement.style.touchAction="none",e.innerHTML="",e.appendChild(t.domElement),this.renderer=t,this.onContextLostBound=u=>{u.preventDefault(),this.contextLost=!0},this.onContextRestoredBound=()=>{this.contextLost=!1},t.domElement.addEventListener("webglcontextlost",this.onContextLostBound,!1),t.domElement.addEventListener("webglcontextrestored",this.onContextRestoredBound,!1);const s=Math.min(this.viewportW,this.viewportH)<760?256:320;this.gpuFluid.init(t,s),this.bindGpuOpticalTexture();const i=new Mi(t);i.compileEquirectangularShader();const a=new Sa;this.pmremEnvTarget=i.fromScene(a,.04),this.scene.environment=this.pmremEnvTarget.texture,this.scene.environmentIntensity=.62,a.dispose(),i.dispose(),this.scene.background=null,this.scene.fog=new qt("#ebd0a2",.0018),this.worldEnv=new ao(this.scene),this.worldEnv.setAct(1),this.keyLight.position.set(4.8,9.4,5.2),this.rimLight.position.set(-5.8,6.8,-5),this.spotLight.position.set(1.2,8.6,2.2),this.spotLight.target.position.set(0,-.3,0),this.underLight.position.set(0,-1.45,0),this.scene.add(this.ambientLight,this.keyLight,this.rimLight,this.spotLight,this.spotLight.target,this.underLight),this.scene.add(this.vesselPivot),this.buildCausticsFloor(),this.buildSubmergedAstrolabe(),this.buildDeepShadowLayer(),this.buildMembraneMesh(this.quality.meshSegments),this.buildInteractiveEffects(),this.vesselPivot.add(this.chamberRoot,this.hazardGroup,this.enemyGroup,this.dewGroup,this.bossGroup,this.silkLinesGroup,this.shatterSystem.getObject());const o=new _a(t);o.setPixelRatio(this.computeEffectiveDpr());const n=new Ra(this.scene,this.camera),r=this.computeBloomSize(),l=new De(new U(r.w,r.h),.16,.3,1.06),h=new Ia;o.addPass(n),o.addPass(l),o.addPass(h),this.composer=o,this.bloomPass=l,await Promise.all([this.loadAllModels(),this.loadOptionalTextures()]);const c=this.modelTemplates.get("cathedral_vault");c&&(this.workbenchRoot=this.cloneWithUniqueMaterials(c),this.workbenchRoot.position.set(0,0,0),this.styleWorkbenchMaterials(),this.scene.add(this.workbenchRoot)),this.applyTheme(this.activeTheme),this.resize(this.viewportW,this.viewportH),this.lastAppliedTier=this.quality.tier}bindGpuOpticalTexture(){const e=this.gpuFluid.getOpticalTexture(),t=this.gpuFluid.getTexelSize();this.membraneMat.uniforms.uOpticalTex&&(this.membraneMat.uniforms.uOpticalTex.value=e),this.membraneMat.uniforms.uFluidTex&&(this.membraneMat.uniforms.uFluidTex.value=e),this.membraneMat.uniforms.uTexelSize&&this.membraneMat.uniforms.uTexelSize.value.copy(t),this.floorMat.uniforms.uOpticalTex&&(this.floorMat.uniforms.uOpticalTex.value=e),this.floorMat.uniforms.uFluidTex&&(this.floorMat.uniforms.uFluidTex.value=e),this.floorMat.uniforms.uTexelSize&&this.floorMat.uniforms.uTexelSize.value.copy(t)}assetUrl(e){const s=uo?.BASE_URL;return`${s.endsWith("/")?s:`${s}/`}${e.replace(/^\/+/,"")}`}async loadAllModels(){const e=new zi;await Promise.all(go.map(async t=>{try{const s=await e.loadAsync(this.assetUrl(`models/${t}.glb`)),i=new N;i.name=t,i.add(s.scene),this.modelTemplates.set(t,i)}catch(s){console.warn(`[NewtonRenderer] Could not load model ${t}.glb:`,s)}}))}async loadOptionalTextures(){const e=new vs,t=(c,u)=>new Promise(f=>{e.load(this.assetUrl(`textures/${c}`),m=>{m.wrapS=Ke,m.wrapT=Ke,u&&(m.colorSpace=Ae),f(m)},void 0,()=>f(null))}),[s,i,a,o,n,r,l]=await Promise.all([t("basalt_albedo.jpg",!0),t("basalt_normal.jpg",!1),t("copper_albedo.jpg",!0),t("copper_normal.jpg",!1),t("copper_roughness.jpg",!1),t("murano_albedo.jpg",!0),t("kintsugi_albedo.jpg",!0)]);this.textures={basaltAlbedo:s,basaltNormal:i,copperAlbedo:a,copperNormal:o,copperRoughness:n,muranoAlbedo:r,kintsugiAlbedo:l};const h=this.renderer?Math.min(4,this.renderer.capabilities.getMaxAnisotropy()):1;for(const c of[a,o,n,r,l])c&&(c.repeat.set(2,2),c.anisotropy=h,c.needsUpdate=!0);for(const c of[s,i])c&&(c.repeat.set(5,5),c.anisotropy=h,c.needsUpdate=!0);s&&(this.floorMat.uniforms.uAlbedoMap.value=s,this.floorMat.uniforms.uHasAlbedo.value=1),i&&(this.floorMat.uniforms.uNormalMap.value=i,this.floorMat.uniforms.uHasNormal.value=1)}buildCausticsFloor(){const e=new Ti(R*.96,64);e.rotateX(-Math.PI/2);const t=new T(e,this.floorMat);t.position.y=Qe,t.renderOrder=-10,this.floorMesh=t,this.scene.add(t)}buildSubmergedAstrolabe(){const e=new ne(1.78,.032,8,64);e.rotateX(Math.PI/2);const t=new G({color:"#a88a58",metalness:.92,roughness:.24,emissive:"#382a14",emissiveIntensity:.35});this.submergedOuterRing=new T(e,t),this.submergedOuterRing.position.y=Qe+.08,this.submergedOuterRing.renderOrder=-8,this.submergedAstrolabeGroup.add(this.submergedOuterRing);const s=new ne(1.06,.024,8,48);s.rotateX(Math.PI/2);const i=new G({color:"#7c96b8",metalness:.9,roughness:.22,emissive:"#1e324a",emissiveIntensity:.4});this.submergedInnerRing=new T(s,i),this.submergedInnerRing.position.y=Qe+.14,this.submergedInnerRing.renderOrder=-8,this.submergedAstrolabeGroup.add(this.submergedInnerRing),this.scene.add(this.submergedAstrolabeGroup)}buildDeepShadowLayer(){const e=new X(1,1);e.rotateX(-Math.PI/2);const t=new Bt(e,this.deepShadowMat,Je);t.instanceMatrix.setUsage(Ts),t.frustumCulled=!1,t.renderOrder=-5;for(let s=0;s<Je;s++)t.setMatrixAt(s,this.shadowZeroMat);t.instanceMatrix.needsUpdate=!0,this.deepShadowMesh=t,this.scene.add(t)}buildMembraneMesh(e){this.membraneMesh&&(this.vesselPivot.remove(this.membraneMesh),this.membraneMesh.geometry.dispose());const t=R*2.16,s=new X(t,t,e,e);s.rotateX(-Math.PI/2);const i=new T(s,this.membraneMat);i.renderOrder=2,this.membraneMesh=i,this.lastMeshSegments=e,this.vesselPivot.add(i)}buildInteractiveEffects(){const e=new X(.92,.92);e.rotateX(-Math.PI/2),this.thumbRingMat=new L({vertexShader:oe,fragmentShader:Se,transparent:!0,depthWrite:!1,blending:z,uniforms:{uColor:{value:new k("#e8f2ff")},uOpacity:{value:0},uTime:{value:0},uMode:{value:3}}}),this.thumbRingMesh=new T(e,this.thumbRingMat),this.thumbRingMesh.visible=!1,this.thumbRingMesh.renderOrder=10,this.vesselPivot.add(this.thumbRingMesh);const t=new X(2,2);t.rotateX(-Math.PI/2);for(let m=0;m<mo;m++){const v=new L({vertexShader:oe,fragmentShader:Se,transparent:!0,depthWrite:!1,blending:z,uniforms:{uColor:{value:new k("#9ad8ff")},uOpacity:{value:0},uTime:{value:0},uMode:{value:4}}}),d=new T(t,v);d.visible=!1,d.renderOrder=9,this.vesselPivot.add(d),this.pulseMeshes.push({mesh:d,mat:v})}for(let m=0;m<po;m++){const d=new Float32Array(102),p=[];for(let w=0;w<16;w++){const M=w*2,S=M+1,A=M+2,C=M+3;p.push(M,S,A,S,C,A)}const y=new se;y.setAttribute("position",new $(d,3)),y.setIndex(p);const x=new le({color:"#f5dfaa",transparent:!0,opacity:0,blending:z,depthWrite:!1,side:Y}),b=new T(y,x);b.visible=!1,b.frustumCulled=!1,b.renderOrder=12,this.vesselPivot.add(b),this.stitchRibbons.push({mesh:b,mat:x,positions:d})}for(let m=0;m<6;m++){const d=new Float32Array(78),p=[];for(let w=0;w<12;w++){const M=w*2,S=M+1,A=M+2,C=M+3;p.push(M,S,A,S,C,A)}const y=new se;y.setAttribute("position",new $(d,3)),y.setIndex(p);const x=new le({color:"#ff427a",transparent:!0,opacity:.85,blending:z,depthWrite:!1,side:Y}),b=new T(y,x);b.visible=!1,b.frustumCulled=!1,b.renderOrder=11,this.silkLinesGroup.add(b),this.silkRibbons.push({mesh:b,mat:x,positions:d})}const s=new X(2.3,2.3);s.rotateX(-Math.PI/2),this.bossShadowRing=new T(s,this.contactShadowMat),this.bossShadowRing.visible=!1,this.bossShadowRing.renderOrder=4,this.bossGroup.add(this.bossShadowRing);const i=new X(2,2);i.rotateX(-Math.PI/2),this.bossAuraMat=new L({vertexShader:oe,fragmentShader:Se,transparent:!0,depthWrite:!1,blending:z,uniforms:{uColor:{value:new k("#ff4d79")},uOpacity:{value:.58},uTime:{value:0},uMode:{value:0}}}),this.bossAuraRing=new T(i,this.bossAuraMat),this.bossAuraRing.visible=!1,this.bossAuraRing.renderOrder=6,this.bossGroup.add(this.bossAuraRing);const a=xo();this.bossArmorMat=new L({vertexShader:Fe,fragmentShader:tt,uniforms:{uDeepColor:{value:new k("#24030c")},uEdgeColor:{value:new k("#ff4266")},uTime:{value:0},uFlare:{value:.25}}});for(let m=0;m<6;m++){const v=new T(a,this.bossArmorMat);v.visible=!1,v.renderOrder=7,this.bossArmorGroup.add(v),this.bossArmorNodes.push(v)}this.bossGroup.add(this.bossArmorGroup);const o=new pe(.45,.72,4.8,28,1,!0);this.focalSpotMat=new L({vertexShader:cs,fragmentShader:hs,transparent:!0,depthWrite:!1,blending:z,side:Y,uniforms:{uColor:{value:new k("#ffe094")},uTime:{value:0}}}),this.focalSpotMesh=new T(o,this.focalSpotMat),this.focalSpotMesh.visible=!1,this.focalSpotMesh.renderOrder=7,this.vesselPivot.add(this.focalSpotMesh),this.buildOnboardingGuideArc(),this.buildResonanceBezelRing();const n=new Float32Array(me*3),r=new Float32Array(me*3),l=new Float32Array(me),h=new Float32Array(me);for(let m=0;m<me;m++)this.particles.push({active:!1,x:0,y:-10,z:0,vx:0,vy:0,vz:0,r:1,g:.94,b:.85,life:0,maxLife:.45,size:.4});const c=new se;this.particlePosAttr=new $(n,3),this.particleColAttr=new $(r,3),this.particleSizeAttr=new $(l,1),this.particleAlphaAttr=new $(h,1),c.setAttribute("position",this.particlePosAttr),c.setAttribute("aColor",this.particleColAttr),c.setAttribute("aSize",this.particleSizeAttr),c.setAttribute("aAlpha",this.particleAlphaAttr),this.particleGeom=c;const u=new L({vertexShader:Io,fragmentShader:Lo,transparent:!0,depthWrite:!1,blending:z}),f=new at(c,u);f.frustumCulled=!1,f.renderOrder=14,this.vesselPivot.add(f)}sampleGuidePath(e){if(this.guideMode==="line")return{ax:this.guideStart.x+(this.guideEnd.x-this.guideStart.x)*e,ay:this.guideStart.y+(this.guideEnd.y-this.guideStart.y)*e};const t=this.guideStart.x+(this.guideEnd.x-this.guideStart.x)*e,s=this.guideStart.y+(this.guideEnd.y-this.guideStart.y)*e,i=Math.sin(e*Math.PI*1.25)*.16,a=this.guideEnd.x-this.guideStart.x,o=this.guideEnd.y-this.guideStart.y,n=Math.max(.01,Math.hypot(a,o));return{ax:t+-o/n*i,ay:s+a/n*i}}rebuildGuideArcGeometry(){if(!this.guideArcMesh||!this.guideArcPositions)return;const e=36,t=this.guideArcPositions,s=this.guideMode==="line"?.082:.092,i=.095;for(let o=0;o<=e;o++){const n=o/e,r=this.sampleGuidePath(Math.max(0,n-.01)),l=this.sampleGuidePath(Math.min(1,n+.01)),h=(l.ax-r.ax)*R,c=-(l.ay-r.ay)*R,u=Math.max(.001,Math.hypot(h,c)),f=-c/u,m=h/u,v=this.sampleGuidePath(n),d=v.ax*R,p=-v.ay*R,y=o*6;t[y]=d-f*s,t[y+1]=i,t[y+2]=p-m*s,t[y+3]=d+f*s,t[y+4]=i,t[y+5]=p+m*s}const a=this.guideArcMesh.geometry.getAttribute("position");a.needsUpdate=!0}buildOnboardingGuideArc(){const t=new Float32Array(222),s=new Float32Array(148),i=[];for(let n=0;n<=36;n++){const r=n/36,l=n*4;s[l]=r,s[l+1]=0,s[l+2]=r,s[l+3]=1}for(let n=0;n<36;n++){const r=n*2,l=r+1,h=r+2,c=r+3;i.push(r,l,h,l,c,h)}const a=new se;a.setAttribute("position",new $(t,3)),a.setAttribute("uv",new $(s,2)),a.setIndex(i),this.guideArcPositions=t,this.guideArcMat=new L({vertexShader:Po,fragmentShader:Eo,transparent:!0,depthWrite:!1,blending:z,side:Y,uniforms:{uTime:{value:0},uOpacity:{value:0},uBaseColor:{value:new k("#c8e4ff")},uHotColor:{value:new k("#ffffff")}}}),this.guideArcMesh=new T(a,this.guideArcMat),this.guideArcMesh.visible=!1,this.guideArcMesh.frustumCulled=!1,this.guideArcMesh.renderOrder=10,this.vesselPivot.add(this.guideArcMesh),this.rebuildGuideArcGeometry();const o=new X(.66,.66);o.rotateX(-Math.PI/2),this.guideCometMat=new L({vertexShader:oe,fragmentShader:Se,transparent:!0,depthWrite:!1,blending:z,uniforms:{uColor:{value:new k("#e8f4ff")},uOpacity:{value:0},uTime:{value:0},uMode:{value:3}}}),this.guideCometRing=new T(o,this.guideCometMat),this.guideCometRing.visible=!1,this.guideCometRing.renderOrder=11,this.vesselPivot.add(this.guideCometRing)}buildResonanceBezelRing(){const t=new Float32Array(774),s=new Float32Array(258*2),i=[];for(let o=0;o<=128;o++){const n=o/128,r=o*4;s[r]=n,s[r+1]=0,s[r+2]=n,s[r+3]=1}for(let o=0;o<128;o++){const n=o*2,r=n+1,l=n+2,h=n+3;i.push(n,r,l,r,h,l)}const a=new se;a.setAttribute("position",new $(t,3)),a.setAttribute("uv",new $(s,2)),a.setIndex(i),this.resonanceRingMat=new L({vertexShader:Co,fragmentShader:ko,transparent:!0,depthWrite:!1,blending:z,side:Y,uniforms:{uArenaRadius:{value:R},uFrameShape:{value:0},uTime:{value:0},uResonance:{value:0},uOverdrive:{value:0}}}),this.resonanceRingMesh=new T(a,this.resonanceRingMat),this.resonanceRingMesh.visible=!1,this.resonanceRingMesh.frustumCulled=!1,this.resonanceRingMesh.renderOrder=8,this.vesselPivot.add(this.resonanceRingMesh)}resize(e,t){this.viewportW=Math.max(1,e),this.viewportH=Math.max(1,t);const s=this.viewportW/this.viewportH;this.camera.aspect=s;const i=s<.78?42:s>1.85?36:38;this.baseFovDeg=i,this.camera.fov=i,this.camera.updateProjectionMatrix();const a=H.degToRad(i),o=2*Math.atan(Math.tan(a*.5)*s),n=R*(s<.78?1.32:1.36),l=R*(s>1.85?1.44:s<.78?1.34:1.42)/Math.tan(a*.5),h=n/Math.tan(o*.5);if(this.baseCamDist=Math.max(l,h),this.updateCameraTransform(0,0,this.diveProgress>.5,!1,.016,0,0,0),this.renderer){const c=this.computeEffectiveDpr();this.renderer.setPixelRatio(c),this.renderer.setSize(this.viewportW,this.viewportH,!1),this.composer&&(this.composer.setPixelRatio(c),this.composer.setSize(this.viewportW,this.viewportH))}if(this.bloomPass){const c=this.computeBloomSize();this.bloomPass.setSize(c.w,c.h)}}updateCameraTransform(e,t,s,i,a,o,n,r){s!==this.prevIsTitleMode&&(this.prevIsTitleMode=s,this.diveStartVal=this.diveProgress,this.diveTargetVal=s?1:0,this.diveTimer=0);const l=.85;if(this.diveTimer<l){this.diveTimer=Math.min(l,this.diveTimer+a);const Bs=this.diveTimer/l,Os=1-Math.pow(1-Bs,3);this.diveProgress=H.lerp(this.diveStartVal,this.diveTargetVal,Os)}else this.diveProgress=this.diveTargetVal;const h=i&&!s?1:0;this.victoryOrbitBlend+=(h-this.victoryOrbitBlend)*Math.min(1,a*3.2);const c=Math.min(1,a*5.2);this.parallaxYaw+=(H.clamp(n,-1,1)*.115-this.parallaxYaw)*c,this.parallaxPitch+=(H.clamp(r,-1,1)*.042-this.parallaxPitch)*c;const u=H.clamp(this.diveProgress,0,1),f=H.degToRad(35),m=H.degToRad(32),v=this.targetTiltRad-this.parallaxPitch,d=H.lerp(v,m,this.victoryOrbitBlend),p=H.lerp(d,f,u),b=(p-this.currentTiltRad)*26-this.tiltVelocity*10.4;this.tiltVelocity+=b*a,this.currentTiltRad+=this.tiltVelocity*a;const w=this.diveTimer<l?p:this.currentTiltRad,M=Math.max(0,Math.min(1,o)),S=(M-this.punchPos)*145-this.punchVel*19;this.punchVel+=S*a,this.punchPos=H.clamp(this.punchPos+this.punchVel*a,0,1.15);const A=Math.max(this.punchPos,M*.65),C=this.baseFovDeg-A*2.15;Math.abs(this.camera.fov-C)>.01&&(this.camera.fov=C,this.camera.updateProjectionMatrix());const _=this.viewportW/Math.max(1,this.viewportH),O=1+Math.max(0,w-H.degToRad(24))*(_<.78?.11:.28),P=H.lerp(1,_<.78?1.055:1.045,u),F=H.lerp(1,1.04,this.victoryOrbitBlend),ye=1-Math.max(this.smoothOverdrive*.045,this.smoothExternalZoom*.065),he=this.baseCamDist*O*P*F*ye-A*.42;s?this.orbitPhase=Math.sin(e*.24)*.2:this.orbitPhase*=Math.max(0,1-a*6.5);const _e=Math.sin(e*.48)*H.degToRad(14)*this.victoryOrbitBlend,be=this.orbitPhase*u+_e+this.parallaxYaw*(1-u*.65)*(1-this.victoryOrbitBlend);let ct=0,ht=0;t>.001&&(ct=(Math.sin(e*63)+Math.cos(e*91))*.13*t,ht=(Math.cos(e*77)-Math.sin(e*53))*.13*t);const Gt=Math.sin(w)*he,Ps=Math.cos(w)*he;this.camera.position.set(Math.sin(be)*Gt+ct,Ps,Math.cos(be)*Gt+ht);const Es=_<.78?-.1:0,Is=_<.78?.12:.04,Ls=H.lerp(Es,Is,u),Ds=H.lerp(-.18,-.22,u);this.camera.lookAt(ct*.25,Ds,Ls+ht*.25)}getActivePalette(){return ls[this.activeTheme.id]??ls.theme_copper_atelier}getActiveActVesselStyle(){return rs[this.activeActIndex]??rs[1]}getActiveSkyPalette(){if(this.worldEnv)return this.worldEnv.getActSkyPalette(this.activeActIndex);const e=this.getActiveActVesselStyle();return{skyTop:new k(e.skyTopFallback),skyHorizon:new k(e.skyHorizonFallback),keyLight:new k(e.keyLightFallback),rimLight:new k(e.rimLightFallback),fogColor:new k(e.fogFallback)}}applyVisualAtmosphere(){const e=this.getActiveActVesselStyle(),t=this.getActiveSkyPalette(),s=this.activeActIndex===5;this.scene.background=null,this.scene.fog instanceof qt&&(this.scene.fog.color.copy(t.fogColor),this.scene.fog.density=s?.0022:.0018);const i=t.keyLight.clone(),a=t.rimLight.clone(),o=t.skyTop.clone().lerp(new k("#ffffff"),s?.25:.45),n=t.skyHorizon.clone().multiplyScalar(s?.22:.36);this.keyLight.color.copy(i),this.keyLight.intensity=s?1.55:1.8,this.rimLight.color.copy(a),this.rimLight.intensity=s?1.15:1.28,this.spotLight.color.copy(i),this.underLight.color.set(e.underLight),this.underLight.intensity=s?.92:1.05,this.ambientLight.color.copy(o),this.ambientLight.groundColor.copy(n),this.ambientLight.intensity=s?.45:.72;const r=this.membraneMat.uniforms;r.uSpectralShift.value=this.activeTheme.spectralShift,r.uSaturationBoost.value=this.activeTheme.saturationBoost,r.uKeyLightColor.value.copy(i),r.uRimLightColor.value.copy(a),r.uActIndex&&(r.uActIndex.value=this.activeActIndex),r.uSkyTop&&r.uSkyTop.value.copy(t.skyTop),r.uSkyHorizon&&r.uSkyHorizon.value.copy(t.skyHorizon);const l=this.floorMat.uniforms;l.uFloorTint.value.set(e.floorTint),l.uKeyLightColor.value.copy(i),l.uRimLightColor.value.copy(a),l.uSpectralShift.value=this.activeTheme.spectralShift,l.uActIndex&&(l.uActIndex.value=this.activeActIndex),l.uSkyTop&&l.uSkyTop.value.copy(t.skyTop),l.uSkyHorizon&&l.uSkyHorizon.value.copy(t.skyHorizon),this.styleChamberBezelMaterials(),this.styleWorkbenchMaterials()}applyTheme(e){this.activeTheme=e,this.applyVisualAtmosphere()}styleWorkbenchMaterials(){if(!this.workbenchRoot)return;const e=this.getActiveActVesselStyle(),t=this.getActivePalette(),s=this.activeTheme.id!=="theme_copper_atelier";this.workbenchRoot.traverse(i=>{if(!(i instanceof T))return;const a=i.name.toLowerCase(),o=i.material;o instanceof G&&(a.includes("vessel_hull")||a.includes("slate")||a.includes("basalt")?(o.color.set(e.hullColor),s&&o.color.lerp(this.tmpColor.set(t.bezelColor),.35),o.metalness=e.hullMetalness,o.roughness=e.hullRoughness,o.envMapIntensity=.85,o.normalMap=this.textures.basaltNormal,o.normalScale.set(.14,.14),o.needsUpdate=!0):a.includes("crown")||a.includes("titanium")?(o.color.set(e.crownColor),s&&o.color.lerp(this.tmpColor.set(t.workbenchTitanium),.35),o.roughness=.24,o.metalness=this.activeActIndex===1||this.activeActIndex===4?.42:.86,o.envMapIntensity=.84,o.normalMap=this.textures.copperNormal,o.normalScale.set(.1,.1),o.needsUpdate=!0):a.includes("ribs")||a.includes("champagne")||a.includes("astrolabe")||a.includes("bronze")||a.includes("brass")?(o.color.set(e.trimColor),o.emissive.set(e.trimEmissive),o.emissiveIntensity=e.trimEmissiveIntensity,o.roughness=.2,o.metalness=.94,o.envMapIntensity=.9,o.needsUpdate=!0):a.includes("well_depth")?(o.color.set(e.trimColor),o.emissive.set(e.underLight),o.emissiveIntensity=.48,o.roughness=.22,o.metalness=.86,o.needsUpdate=!0):a.includes("glass")&&(o.color.set(e.glassColor),o.emissive.set(e.underLight),o.emissiveIntensity=.14,o.roughness=.06,o.metalness=.28,o.envMapIntensity=.88,o.needsUpdate=!0))})}styleChamberBezelMaterials(){if(!this.activeChamberMesh)return;const e=this.activeTheme,t=this.getActivePalette(),s=this.getActiveActVesselStyle(),i=e.id!=="theme_copper_atelier";let a=null;e.id==="theme_murano_glass"&&this.textures.muranoAlbedo?a=this.textures.muranoAlbedo:e.id==="theme_kyoto_kintsugi"&&this.textures.kintsugiAlbedo&&(a=this.textures.kintsugiAlbedo),this.activeChamberMesh.traverse(o=>{if(!(o instanceof T))return;const n=o.material;if(!(n instanceof G))return;const r=o.name.toLowerCase();r.includes("bezel")?(n.color.set(s.bezelColor),n.emissive.set(s.bezelEmissive),n.emissiveIntensity=this.activeActIndex===3?.22:.06,n.metalness=s.bezelMetalness,n.roughness=s.bezelRoughness,i&&(n.color.lerp(this.tmpColor.set(t.bezelColor),.58),n.metalness=e.id==="theme_murano_glass"?.62:.86,n.roughness=e.id==="theme_murano_glass"?.15:.26),n.envMapIntensity=.82,n.map=a,n.normalMap=this.textures.copperNormal,n.normalScale.set(.14,.14),n.roughnessMap=null,n.needsUpdate=!0):r.includes("hex_adapter")||r.includes("obsidian_armor")?(n.color.set(s.hullColor).multiplyScalar(this.activeActIndex===5?.85:.55),n.emissive.set(this.activeActIndex===5?"#121828":"#000000"),n.emissiveIntensity=this.activeActIndex===5?.14:0,n.metalness=Math.max(.55,s.hullMetalness),n.roughness=.24,n.envMapIntensity=.72,n.needsUpdate=!0):r.includes("brass")?(n.color.set(s.trimColor),i&&n.color.lerp(this.tmpColor.set(t.trimColor),.45),n.emissive.set(s.trimEmissive),n.emissiveIntensity=s.trimEmissiveIntensity,n.metalness=.94,n.roughness=.18,n.envMapIntensity=.88,n.needsUpdate=!0):r.includes("rim_glow")&&(n.color.set(s.trimColor),n.emissive.set(s.underLight),n.emissiveIntensity=.24,n.needsUpdate=!0)})}setChamberGeometry(e){const t=fo[e.frameShape];this.membraneMat.uniforms.uFrameShape.value=t,this.membraneMat.uniforms.uIsCatenoidFrame.value=e.frameShape==="catenoid"?1:0,this.membraneMat.uniforms.uCatenoidCurvature.value=e.catenoidCurvature,this.floorMat.uniforms.uFrameShape&&(this.floorMat.uniforms.uFrameShape.value=t),this.resonanceRingMat&&(this.resonanceRingMat.uniforms.uFrameShape.value=t);const s=ns[e.actId]??1;if((this.activeActId!==e.actId||this.activeActIndex!==s)&&(this.activeActId=e.actId,this.activeActIndex=s,this.worldEnv?.setAct(s),this.applyVisualAtmosphere()),this.lastChamberId!==e.id&&(this.lastChamberId=e.id,this.seenPulseIds.clear(),this.seenStitchIds.clear(),this.shatterSystem.clear(),this.renderer&&(this.gpuFluid.reset(e),this.bindGpuOpticalTexture())),this.activeFrameShape!==e.frameShape||!this.activeChamberMesh){this.activeChamberMesh&&(this.chamberRoot.remove(this.activeChamberMesh),this.disposeObject(this.activeChamberMesh));const i=`chamber_${e.frameShape}`,a=this.modelTemplates.get(i)??this.modelTemplates.get("chamber_circle");if(a){const o=this.cloneWithUniqueMaterials(a);o.scale.setScalar(R),this.chamberRoot.add(o),this.activeChamberMesh=o,this.activeFrameShape=e.frameShape,this.styleChamberBezelMaterials()}}this.clearHazards();for(const i of e.features)this.spawnHazardVisual(i)}clearHazards(){for(const e of this.hazards)if(this.hazardGroup.remove(e.root),this.disposeObject(e.root),e.disposableGeoms)for(const t of e.disposableGeoms)t.dispose();this.hazards=[]}spawnHazardVisual(e){const t=e.x*R,s=-e.y*R,i=e.radius*R;if(e.kind==="pin"){const a=this.modelTemplates.get("tension_pin");if(!a)return;const o=this.cloneWithUniqueMaterials(a);o.traverse(n=>{if(!(n instanceof T)||!(n.material instanceof G))return;const r=n.name.toLowerCase();if(r==="crystal_tip"){const l=new L({vertexShader:Fe,fragmentShader:tt,uniforms:{uDeepColor:{value:new k("#241404")},uEdgeColor:{value:new k("#e8be70")},uTime:{value:0},uFlare:{value:.25}}});n.material.dispose(),n.material=l}else r==="spindle"?(n.material.color.set("#0b0f18"),n.material.metalness=.9,n.material.roughness=.18,n.material.envMapIntensity=.72):r==="collar"&&(n.material.color.set("#b8945c"),n.material.metalness=.94,n.material.roughness=.18,n.material.envMapIntensity=.85)}),o.position.set(t,0,s),o.scale.setScalar(Math.max(.26,i*1.5)),this.hazardGroup.add(o),this.hazards.push({feature:e,root:o});return}if(e.kind==="rotating_arm"){const a=this.modelTemplates.get("rotating_arm");if(!a)return;const o=this.cloneWithUniqueMaterials(a);o.traverse(n=>{if(!(n instanceof T)||!(n.material instanceof G))return;const r=n.name.toLowerCase();r.includes("blade")?(n.material.color.set("#b89254"),n.material.emissive.set("#000000"),n.material.emissiveIntensity=0,n.material.metalness=.94,n.material.roughness=.22,n.material.envMapIntensity=.78):r.includes("hub")?(n.material.color.set("#0b0f18"),n.material.emissive.set("#000000"),n.material.emissiveIntensity=0,n.material.metalness=.9,n.material.roughness=.16,n.material.envMapIntensity=.72):r.includes("plow")&&(n.material.color.set("#d9b066"),n.material.emissive.set("#a87424"),n.material.emissiveIntensity=.35,n.material.metalness=.85,n.material.roughness=.18),n.material.needsUpdate=!0}),o.position.set(t,.03,s),o.scale.set(i,R*.34,i),this.hazardGroup.add(o),this.hazards.push({feature:e,root:o});return}if(e.kind==="sunbeam"){const a=new N;a.position.set(t,0,s);const o=this.activeActId==="act_5_obsidian",n=o?"#a4b8ff":"#ffe8a8",r=new We(i*1.22,4.4,32,1,!0),l=new L({vertexShader:cs,fragmentShader:hs,transparent:!0,depthWrite:!1,blending:z,side:Y,uniforms:{uColor:{value:new k(n)},uTime:{value:0}}}),h=new T(r,l);h.position.y=2.05,h.renderOrder=7,a.add(h);const c=new L({vertexShader:oe,fragmentShader:Se,transparent:!0,depthWrite:!1,blending:z,uniforms:{uColor:{value:new k(n)},uOpacity:{value:o?.32:.48},uTime:{value:0},uMode:{value:0}}}),u=new T(this.unitPlaneGeom,c);u.position.y=.04,u.scale.setScalar(i*2.3),u.renderOrder=6,a.add(u),this.hazardGroup.add(a),this.hazards.push({feature:e,root:a,mat:l,disposableGeoms:[r]});return}if(e.kind==="frost_vent"||e.kind==="molten_vent"){const a=e.kind==="molten_vent",o=new L({vertexShader:oe,fragmentShader:Se,transparent:!0,depthWrite:!1,blending:z,uniforms:{uColor:{value:new k(a?"#ff571a":"#58dcff")},uOpacity:{value:.78},uTime:{value:0},uMode:{value:a?2:1}}}),n=new T(this.unitPlaneGeom,o);n.position.set(t,.045,s),n.scale.setScalar(i*2.2),n.renderOrder=6,this.hazardGroup.add(n),this.hazards.push({feature:e,root:n,mat:o});return}if(e.kind==="twin_drop"){const a=new N;a.position.set(t,0,s);const o=this.modelTemplates.get("dew_orb");let n;o&&(n=this.cloneWithUniqueMaterials(o),n.scale.setScalar(.2),n.position.y=1.6,a.add(n));const r=new L({vertexShader:oe,fragmentShader:Se,transparent:!0,depthWrite:!1,blending:z,uniforms:{uColor:{value:new k("#9deeff")},uOpacity:{value:.52},uTime:{value:0},uMode:{value:1}}}),l=new T(this.unitPlaneGeom,r);l.position.y=.04,l.scale.setScalar(i*2),l.renderOrder=6,a.add(l),this.hazardGroup.add(a),this.hazards.push({feature:e,root:a,mat:r,extra:n})}}screenToArena(e,t){if(!this.renderer)return null;const s=this.renderer.domElement.getBoundingClientRect();if(s.width<=0||s.height<=0)return null;this.tmpNdc.x=(e-s.left)/s.width*2-1,this.tmpNdc.y=-((t-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.tmpNdc,this.camera),this.vesselPivot.updateMatrixWorld(),this.tmpNormal3.set(0,1,0).transformDirection(this.vesselPivot.matrixWorld).normalize(),this.tmpVec3.setFromMatrixPosition(this.vesselPivot.matrixWorld),this.arenaPlane.setFromNormalAndCoplanarPoint(this.tmpNormal3,this.tmpVec3);const i=this.raycaster.ray.intersectPlane(this.arenaPlane,this.tmpVec3);return i?(this.vesselPivot.worldToLocal(i),{x:i.x/R,y:-i.z/R}):null}arenaToScreen(e,t){if(!this.renderer)return{x:this.viewportW*.5,y:this.viewportH*.5};const s=this.renderer.domElement.getBoundingClientRect();return this.vesselPivot.updateMatrixWorld(),this.tmpVec3.set(e*R,.12,-t*R),this.vesselPivot.localToWorld(this.tmpVec3),this.tmpVec3.project(this.camera),{x:s.left+(this.tmpVec3.x*.5+.5)*s.width,y:s.top+(-this.tmpVec3.y*.5+.5)*s.height}}spawnBurstParticles(e,t,s,i){const a=this.prevIsTitleMode,o=a?Math.random()<.55?"#ffe39b":"#64ebfa":s;this.tmpColor.set(o);const n=e*R,r=-t*R,l=a?Math.min(12,Math.max(5,Math.round(i*.45))):Math.min(44,Math.max(8,Math.round(i*.72))),h=a?.62:i>=30?1.28:i>=18?1.05:.85;this.shatterSystem.spawnShatter(n,.14,r,o,l,h,a),!a&&i>=18&&this.triggerCameraPunch(Math.min(.85,(i-10)/38));const c=Math.min(Math.round(i*.55),32);for(let u=0;u<c;u++){const f=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%me;const m=Math.random()*Math.PI*2,v=.8+Math.random()*2.9;f.active=!0,f.x=n+(Math.random()-.5)*.08,f.y=.12+Math.random()*.12,f.z=r+(Math.random()-.5)*.08,f.vx=Math.cos(m)*v,f.vy=1.5+Math.random()*2.5,f.vz=Math.sin(m)*v,f.r=this.tmpColor.r,f.g=this.tmpColor.g,f.b=this.tmpColor.b,f.maxLife=.28+Math.random()*.34,f.life=f.maxLife,f.size=.18+Math.random()*.3}}render(e,t){if(!this.renderer||this.contextLost)return;const s=e,i=Math.min(.05,Math.max(.001,t));if(this.quality.recordFrame(i*1e3),this.quality.tier!==this.lastAppliedTier){this.lastAppliedTier=this.quality.tier;const P=this.computeEffectiveDpr();this.renderer.setPixelRatio(P),this.renderer.setSize(this.viewportW,this.viewportH,!1),this.composer&&(this.composer.setPixelRatio(P),this.composer.setSize(this.viewportW,this.viewportH)),this.bloomPass&&this.bloomPass.setSize(Math.max(1,Math.floor(this.viewportW*.5)),Math.max(1,Math.floor(this.viewportH*.5))),this.quality.meshSegments!==this.lastMeshSegments&&this.buildMembraneMesh(this.quality.meshSegments)}if(s.isTitleMode&&!this.prevIsTitleMode){this.shatterSystem.clear();for(let P=0;P<me;P++)this.particles[P].active=!1}s.theme.id!==this.activeTheme.id&&this.applyTheme(s.theme),(s.chamber.frameShape!==this.activeFrameShape||s.chamber.id!==this.lastChamberId)&&this.setChamberGeometry(s.chamber),!s.isTitleMode&&this.previewActOverride!==null&&(this.previewActOverride=null);const a=typeof s.previewActIndex=="number"&&s.previewActIndex>=1&&s.previewActIndex<=5?Math.round(s.previewActIndex):null,o=s.isTitleMode?a??this.previewActOverride??1:typeof s.actIndex=="number"&&s.actIndex>=1&&s.actIndex<=5?Math.round(s.actIndex):ns[s.chamber.actId]??1;o!==this.activeActIndex&&(this.activeActIndex=o,this.worldShiftFlash=1,this.gpuFluid.triggerWorldShiftBloom(),this.worldEnv?.setAct(o),this.applyVisualAtmosphere()),this.worldShiftFlash>0&&(this.worldShiftFlash=Math.max(0,this.worldShiftFlash-i/.7)),this.uploadFluidTexture(s),this.stepGpuOpticalFluid(s,i),this.bindGpuOpticalTexture();const n=this.membraneMat.uniforms;n.uTime.value=s.time,n.uCatenoidCurvature.value=s.chamber.catenoidCurvature,n.uRimDanger.value=s.rimDanger,n.uHitstopFlash.value=s.hitstopFlash,n.uTouchPos.value.set(s.touchPos.x,s.touchPos.y,s.touchActive?1:0);const r=s.focalSpot;if(r&&!s.isTitleMode){if(n.uFocalSpot&&n.uFocalSpot.value.set(r.x,r.y,r.radius,1),this.floorMat.uniforms.uFocalSpot&&this.floorMat.uniforms.uFocalSpot.value.set(r.x,r.y,r.radius,1),this.focalSpotMesh&&this.focalSpotMat){this.focalSpotMesh.visible=!0,this.focalSpotMesh.position.set(r.x*R,2.35,-r.y*R);const P=Math.max(.55,r.radius*R*1.45);this.focalSpotMesh.scale.set(P,1,P),this.focalSpotMat.uniforms.uTime.value=s.time}}else n.uFocalSpot&&n.uFocalSpot.value.set(0,0,0,0),this.floorMat.uniforms.uFocalSpot&&this.floorMat.uniforms.uFocalSpot.value.set(0,0,0,0),this.focalSpotMesh&&(this.focalSpotMesh.visible=!1);const l=n.uHoles.value,h=Math.min(6,s.holes.length);n.uHoleCount.value=h;for(let P=0;P<6;P++)if(P<h){const F=s.holes[P];l[P].set(F.x,F.y,F.radius,F.state==="ruptured"?2:1)}else l[P].set(0,0,0,0);s.boss&&s.boss.def.id==="boss_absolute_zero"?n.uBossDome.value.set(s.boss.x,s.boss.y,.54,-.44):s.boss&&s.boss.domeRadius>.01?n.uBossDome.value.set(s.boss.x,s.boss.y,s.boss.domeRadius,.42):n.uBossDome.value.set(0,0,0,0),this.floorMat.uniforms.uTime.value=s.time,s.hitstopFlash>this.prevHitstopFlash+.18&&this.triggerCameraPunch(Math.min(.95,s.hitstopFlash*.92)),this.prevHitstopFlash=s.hitstopFlash;const c=typeof s.feverProgress=="number"?s.feverProgress:typeof s.resonance=="number"?s.resonance:0,u=H.clamp(c,0,1),f=s.zoneActive?1:0,m=s.overdriveActive||s.zoneActive?1:0;if(this.smoothResonance+=(u-this.smoothResonance)*Math.min(1,i*10),this.smoothOverdrive+=(m-this.smoothOverdrive)*Math.min(1,i*8),this.smoothZoneActive+=(f-this.smoothZoneActive)*Math.min(1,i*8),n.uResonance&&(n.uResonance.value=this.smoothResonance),n.uOverdrive&&(n.uOverdrive.value=this.smoothOverdrive),n.uZoneActive&&(n.uZoneActive.value=this.smoothZoneActive),n.uReagentStyle){const P=this.activeActIndex===3?.78:0,F=Math.min(1,this.smoothOverdrive*.92+(this.activeActIndex===1?.28:0)),he=s.stitches.some(be=>be.life>0&&be.isTesla)?1:this.activeActIndex===2?.35:0,_e=this.activeActIndex===5?.85:0;n.uReagentStyle.value.set(P,F,he,_e)}this.floorMat.uniforms.uOverdrive&&(this.floorMat.uniforms.uOverdrive.value=this.smoothOverdrive),this.floorMat.uniforms.uZoneActive&&(this.floorMat.uniforms.uZoneActive.value=this.smoothZoneActive);const v=typeof s.chainBloom=="number"?H.clamp(s.chainBloom,0,1):0,d=typeof s.cameraZoom=="number"?H.clamp(s.cameraZoom,0,1):0;this.smoothExternalZoom+=(d-this.smoothExternalZoom)*Math.min(1,i*7.5);const p=Math.max(this.worldShiftFlash,this.gpuFluid.getWorldShiftBloom());n.uWorldShift&&(n.uWorldShift.value=p),this.bloomPass&&(this.bloomPass.strength=.16+this.smoothOverdrive*.12+v*.12+s.hitstopFlash*.08+p*.07),this.updateChamberDangerGlow(s.time,s.rimDanger,this.smoothResonance,this.smoothOverdrive),this.updateResonanceBezelRing(s.time,this.smoothResonance,this.smoothOverdrive,s.isTitleMode);const y=s.vesselTilt?s.vesselTilt.x:s.chamber.gravitySlope.x*.35,x=s.vesselTilt?s.vesselTilt.y:s.chamber.gravitySlope.y*.35,b=H.clamp(-y*.34,-.14,.14),w=H.clamp(x*.34,-.14,.14),M=Math.min(1,i*7.5);this.vesselTiltX+=(w-this.vesselTiltX)*M,this.vesselTiltZ+=(b-this.vesselTiltZ)*M,this.vesselPivot.rotation.set(this.vesselTiltX,0,this.vesselTiltZ),this.submergedOuterRing&&(this.submergedOuterRing.rotation.z=s.time*.12),this.submergedInnerRing&&(this.submergedInnerRing.rotation.z=-s.time*.21),this.updateHazards(s),this.updateEnemies(s,i),this.updateDews(s),this.updateBoss(s,i),this.updateThumbRing(s),this.updateOnboardingGuide(s,i),this.updatePulses(s.pulses,s.time),this.updateStitches(s.stitches,s.time),this.updateParticles(i),this.shatterSystem.update(i),this.updateDeepShadows(s);const S=s.mode==="victory"||!!s.isVictoryMode||this.victoryModeFlag;if(S&&!s.isTitleMode){if(this.victorySparkAccum+=i,this.victorySparkAccum>=1.05){this.victorySparkAccum=0;const P=Math.random()*Math.PI*2,F=.45+Math.random()*.4,ye=this.getActiveActVesselStyle();this.shatterSystem.spawnShatter(Math.cos(P)*F*R,.18,-Math.sin(P)*F*R,ye.trimColor,10,.78,!0)}}else this.victorySparkAccum=0;const A=s.chamber.frameShape==="catenoid"||s.chamber.catenoidCurvature>=.18||s.boss!==null;this.targetTiltRad=H.degToRad(A?31:27);const C=typeof s.cameraPunch=="number"?s.cameraPunch:0,_=s.parallaxTarget?s.parallaxTarget.x:s.touchActive?s.touchPos.x:0,E=s.parallaxTarget?s.parallaxTarget.y:s.touchActive?s.touchPos.y:0;this.updateCameraTransform(s.time,s.shakeAmount,s.isTitleMode,S,i,C,_,E);const O=typeof s.combo=="number"?H.clamp(s.combo/4,0,1.5):0;this.worldEnv?.update(s.time,i,{combo:O,overdrive:this.smoothOverdrive,danger:H.clamp(s.rimDanger,0,1),parallaxX:_,parallaxY:E,isTitle:s.isTitleMode}),this.composer&&this.quality.bloomEnabled?this.composer.render():this.renderer.render(this.scene,this.camera)}stepGpuOpticalFluid(e,t){if(this.gpuFluid.setCpuFluidHint(this.fluidTexture,e.isTitleMode?.04:.09),e.touchActive){const a=this.prevTouchActive?e.touchPos.x-this.prevTouchPos.x:e.touchVel.x*t,o=this.prevTouchActive?e.touchPos.y-this.prevTouchPos.y:e.touchVel.y*t;e.isTitleMode?this.gpuFluid.injectTitleRipple(e.touchPos.x,e.touchPos.y,a,o,!this.prevTouchActive):this.gpuFluid.injectStylus(e.touchPos.x,e.touchPos.y,a,o,1),this.prevTouchPos.x=e.touchPos.x,this.prevTouchPos.y=e.touchPos.y,this.prevTouchActive=!0}else this.prevTouchActive=!1;this.tmpActiveIds.clear();for(const a of e.pulses)if(!(a.life<=0)&&(this.tmpActiveIds.add(a.id),!this.seenPulseIds.has(a.id))){this.seenPulseIds.add(a.id);const o=(a.colorHex||"").toLowerCase(),n=a.strength>=1.28||o.includes("ffd")||o.includes("ffe")||o.includes("f5c")||o.includes("ffc");e.isTitleMode?this.gpuFluid.injectTitleRipple(a.x,a.y,0,0,!0):n?this.gpuFluid.injectClutchWeld(a.x,a.y,Math.max(.45,a.maxRadius*.72)):this.gpuFluid.injectPearl(a.x,a.y,Math.max(.24,a.maxRadius*.65),a.strength)}for(const a of this.seenPulseIds)this.tmpActiveIds.has(a)||this.seenPulseIds.delete(a);for(let a=0;a<Math.min(6,e.holes.length);a++){const o=e.holes[a];this.gpuFluid.injectHole(o.x,o.y,o.radius,o.state)}this.tmpActiveIds.clear();for(const a of e.stitches)a.life<=0||(this.tmpActiveIds.add(a.id),this.seenStitchIds.has(a.id)||(this.seenStitchIds.add(a.id),this.gpuFluid.injectStitch(a.x1,a.y1,a.x2,a.y2,a.isTesla)));for(const a of this.seenStitchIds)this.tmpActiveIds.has(a)||this.seenStitchIds.delete(a);const s=Math.min(10,e.enemies.length);for(let a=0;a<s;a++){const o=e.enemies[a],n=o.kind==="meniscus_leech"?.35:.08;this.gpuFluid.injectWake(o.x,o.y,o.vx,o.vy,Math.max(.06,o.radius*.95),n)}if(e.boss&&this.gpuFluid.injectWake(e.boss.x,e.boss.y,0,0,.16,.2),this.activeActIndex===2&&!e.isTitleMode&&(this.monsoonRainAccum+=t,this.monsoonRainAccum>=.62)){this.monsoonRainAccum=0;const a=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*.72;typeof this.gpuFluid.injectRaindrop=="function"&&this.gpuFluid.injectRaindrop(Math.cos(a)*o,Math.sin(a)*o,.78)}const i=e.hitstopActive?t*.25:t;this.gpuFluid.step(i,e.chamber)}uploadFluidTexture(e){const t=e.fluid,s=t.simWidth,i=t.simHeight;(s!==this.fluidWidth||i!==this.fluidHeight)&&(this.fluidWidth=s,this.fluidHeight=i,this.fluidUint8=new Uint8Array(s*i*4),this.fluidTexture.dispose(),this.fluidTexture=new kt(this.fluidUint8,s,i,Ue,nt),this.fluidTexture.magFilter=ae,this.fluidTexture.minFilter=ae,this.fluidTexture.wrapS=Me,this.fluidTexture.wrapT=Me,this.fluidTexture.generateMipmaps=!1,this.fluidTexture.flipY=!1);const a=t.getThicknessData(),o=this.fluidUint8,n=o.length;for(let r=0;r<n;r++){const l=a[r];o[r]=l<=0?0:l>=1?255:l*255+.5|0}this.fluidTexture.needsUpdate=!0}sampleSurfaceHeight(e,t,s){const i=e*e+t*t,a=Math.sqrt(i),o=1-H.smoothstep(a,.68,.9),n=s.fluid;let r=0;if(typeof n.sampleWaveHeight=="function")r=H.clamp(n.sampleWaveHeight(e,t),-1,1)*.46;else{const v=s.fluid.simWidth,d=s.fluid.simHeight,p=Math.max(0,Math.min(v-1,Math.round((e*.5+.5)*(v-1)))),y=Math.max(0,Math.min(d-1,Math.round((t*.5+.5)*(d-1))));r=((s.fluid.getThicknessData()[(y*v+p)*4+1]??.5)-.5)*2}const l=H.clamp(r*.48,-.28,.32)*o,h=-.088*(1-Math.min(1,i)),c=H.smoothstep(a,.82,1)*.078,u=e*e-t*t,m=s.chamber.frameShape==="catenoid"?.22*R:s.chamber.catenoidCurvature*.62*Math.max(0,1-Math.max(0,(a-.58)/.4));return l+h+c+u*m}sampleSurfaceSlope(e,t,s){const i=s.fluid;if(typeof i.sampleWaveSlope=="function")return i.sampleWaveSlope(e,t);const a=.04,o=this.sampleSurfaceHeight(e+a,t,s),n=this.sampleSurfaceHeight(e-a,t,s),r=this.sampleSurfaceHeight(e,t+a,s),l=this.sampleSurfaceHeight(e,t-a,s);return{x:(o-n)/(2*a*R),y:(r-l)/(2*a*R)}}updateDeepShadows(e){if(!this.deepShadowMesh)return;this.vesselPivot.updateMatrixWorld();const t=-4.8/9.4,s=-5.2/9.4,i=Qe+.04;let a=0;const o=(n,r,l,h)=>{if(a>=Je)return;this.tmpVec3.set(n,r,l),this.vesselPivot.localToWorld(this.tmpVec3);const c=Math.max(.25,this.tmpVec3.y-i),u=this.tmpVec3.x+c*t,f=this.tmpVec3.z+c*s,m=h*(1+c*.16);this.shadowDummy.position.set(u,i,f),this.shadowDummy.rotation.set(0,0,0),this.shadowDummy.scale.set(m*2.2,1,m*2.2),this.shadowDummy.updateMatrix(),this.deepShadowMesh.setMatrixAt(a++,this.shadowDummy.matrix)};if(e.boss&&this.activeBossModel&&this.activeBossModel.visible){const n=this.activeBossModel.position;o(n.x,n.y+.35,n.z,.92)}for(const n of e.enemies){const r=this.enemyVisuals.get(n.id);if(!r)continue;const l=r.root.position;o(l.x,l.y+.14,l.z,Math.max(.38,n.radius*R*2.15))}for(const n of this.hazards)if(n.feature.kind==="pin")o(n.root.position.x,n.root.position.y+.16,n.root.position.z,.24);else if(n.feature.kind==="rotating_arm"){const r=n.root.rotation.y,l=n.feature.radius*R;for(const h of[0,.45,.85])o(n.root.position.x+Math.cos(-r)*l*h,n.root.position.y+.08,n.root.position.z+Math.sin(-r)*l*h,h===0?.24:.16)}for(const[,n]of this.dewVisuals)o(n.position.x,n.position.y+.16,n.position.z,.18);this.shardShadowBuf.length=0,this.shatterSystem.collectShadowCasters(this.shardShadowBuf,24);for(let n=0;n<this.shardShadowBuf.length;n++){const r=this.shardShadowBuf[n];o(r.x,r.y,r.z,r.radius)}for(let n=a;n<Je;n++)this.deepShadowMesh.setMatrixAt(n,this.shadowZeroMat);this.deepShadowMesh.instanceMatrix.needsUpdate=!0}updateChamberDangerGlow(e,t,s,i){if(!this.activeChamberMesh)return;const a=this.getActivePalette(),o=.65+.35*Math.sin(e*13),n=.78+.22*Math.sin(e*9);this.activeChamberMesh.traverse(r=>{if(!(r instanceof T))return;const l=r.name.toLowerCase();l.includes("rim_glow")&&r.material instanceof G?t>.05?(r.material.emissive.setRGB(1,.2*(1-t),.16),r.material.emissiveIntensity=.72+t*1.45*o):i>.05?(r.material.emissive.setRGB(1,.78,.34),r.material.emissiveIntensity=.55+i*.95*n):s>.08?(r.material.emissive.set(a.rimLight).lerp(this.tmpColor.set("#ffd478"),s*.85),r.material.emissiveIntensity=.18+s*.42):(r.material.emissive.set(a.rimLight),r.material.emissiveIntensity=.18):l.includes("brass")&&r.material instanceof G&&(i>.04?(r.material.emissive.set("#d99830"),r.material.emissiveIntensity=i*.58*n):s>.25?(r.material.emissive.set("#966820"),r.material.emissiveIntensity=(s-.25)*.24):(r.material.emissive.set("#000000"),r.material.emissiveIntensity=0))})}updateResonanceBezelRing(e,t,s,i){if(!(!this.resonanceRingMesh||!this.resonanceRingMat)){if(i||t<.015&&s<.015){this.resonanceRingMesh.visible=!1;return}this.resonanceRingMesh.visible=!0,this.resonanceRingMat.uniforms.uTime.value=e,this.resonanceRingMat.uniforms.uResonance.value=t,this.resonanceRingMat.uniforms.uOverdrive.value=s}}upgradeSculptureMaterials(e,t,s,i,a){const o=[],n=a?yo[a]:null;return e.traverse(r=>{if(!(r instanceof T))return;const l=r.material;if(!(l instanceof G))return;const h=r.name.toLowerCase();if(h.includes("accretion_disk")){const d=new L({vertexShader:wo,fragmentShader:So,transparent:!0,depthWrite:!1,blending:z,side:Y,uniforms:{uTime:{value:0},uFlare:{value:0}}});l.dispose(),r.material=d,r.renderOrder=8,o.push(d);return}if(h==="core"||h==="prism_core"||h==="siphon_core"||h==="wake_core"||h==="lens_core"||h==="magma_spines"){const d=new L({vertexShader:Fe,fragmentShader:tt,uniforms:{uDeepColor:{value:new k(t)},uEdgeColor:{value:new k(s)},uTime:{value:0},uFlare:{value:0}}});l.dispose(),r.material=d,o.push(d);return}if(h.includes("singularity")){const d=new L({vertexShader:Fe,fragmentShader:Ao,depthWrite:!0,uniforms:{uTime:{value:0},uFlare:{value:0}}});l.dispose(),r.material=d,r.renderOrder=9,o.push(d);return}if(!i&&n){const d=h.includes("body")||h.includes("carapace")||h.includes("siphon_shell")||h.includes("twin_hulls"),p=h.includes("crest")||h.includes("gold")||h.includes("ring_outer"),y=new k(d?n.bodyHex:p?n.trimHex:n.limbHex),x=new Q({color:y,emissive:new k(d?n.bodyEmissive:p?n.trimHex:"#000000"),emissiveIntensity:d?.28:p?.14:0,metalness:d?n.bodyMetalness:p?.94:n.limbMetalness,roughness:d?n.bodyRoughness:p?.15:n.limbRoughness,clearcoat:1,clearcoatRoughness:.06,iridescence:d?.26:.3,iridescenceIOR:1.42,envMapIntensity:.96});l.dispose(),r.material=x;return}const u=h.includes("body")||h.includes("carapace")||h.includes("siphon_shell")||h.includes("twin_hulls")||h.includes("void_gem")||h.includes("furnace_iron")||h.includes("bellows_copper")||i&&h.includes("ring_inner"),f=h.includes("crest_brass")||h.includes("ring_outer")||h.includes("gold_bridge"),m=u?new k("#090d18"):f?new k("#d4ab62"):new k("#222b3e"),v=new Q({color:m,metalness:.92,roughness:u?.13:.18,clearcoat:1,clearcoatRoughness:u?.05:.12,iridescence:u?.36:.24,iridescenceIOR:1.38,iridescenceThicknessRange:[280,400],envMapIntensity:u?.85:.82});l.dispose(),r.material=v}),o}updateHazards(e){for(const t of this.hazards)if(t.mat&&(t.mat.uniforms.uTime.value=e.time),t.feature.kind==="rotating_arm"){const s=e.time*(t.feature.speed??.6)+(t.feature.phase??0);t.root.rotation.y=s}else if(t.feature.kind==="pin"){const s=this.sampleSurfaceHeight(t.feature.x,t.feature.y,e);t.root.position.y=s}else if(t.feature.kind==="twin_drop"&&t.extra){const s=t.feature.speed??4,i=(e.time+(t.feature.phase??0))%s/s,a=i<.78?1.8-i*.35:(1-(i-.78)/.22)*1.5;t.extra.position.y=Math.max(.08,a),t.extra.rotation.y=e.time*2.2}}updateEnemies(e,t){this.tmpActiveIds.clear();for(const s of e.enemies){this.tmpActiveIds.add(s.id);let i=this.enemyVisuals.get(s.id);if(!i){if(i=this.createEnemyVisual(s),!i)continue;this.enemyVisuals.set(s.id,i),this.enemyGroup.add(i.root)}const a=s.x*R,o=-s.y*R,n=this.sampleSurfaceHeight(s.x,s.y,e),r=this.sampleSurfaceSlope(s.x,s.y,e),l=Math.hypot(s.vx,s.vy);i.gaitPhase+=t*(7.5+l*24);const h=Math.sin(e.time*5.2+s.phase)*.028;i.root.position.set(a,n+.032+h,o);const c=H.clamp(r.y*.55,-.34,.34),u=H.clamp(-r.x*.55,-.34,.34);i.root.rotation.x+=(c-i.root.rotation.x)*Math.min(1,t*10),i.root.rotation.z+=(u-i.root.rotation.z)*Math.min(1,t*10);const f=Math.max(.4,s.radius*R*2.52);if(i.model.scale.setScalar(f),s.kind==="capillary_spider"||s.kind==="rival_skimmer"||s.kind==="thermal_mite"){if(l>.015){const d=Math.atan2(s.vx,-s.vy);i.model.rotation.y=d}i.model.rotation.z=Math.sin(i.gaitPhase)*(s.kind==="capillary_spider"?.13:.08)}else i.model.rotation.y=e.time*(s.kind==="prism_sentinel"?1.55:.92)+s.phase;const m=Math.sin(i.gaitPhase),v=Math.cos(i.gaitPhase);i.model.traverse(d=>{if(d.name==="legs_a")d.position.y=Math.max(0,m)*.075,d.rotation.x=v*.14;else if(d.name==="legs_b")d.position.y=Math.max(0,-m)*.075,d.rotation.x=-v*.14;else if(d.name==="legs")d.position.y=Math.sin(i.gaitPhase)*.04;else if(d.name==="ring_inner")d.rotation.x=e.time*3.1+s.phase,d.rotation.z=e.time*2.1;else if(d.name==="ring_outer")d.rotation.y=-e.time*1.8;else if(d.name==="skimmer_blades")d.rotation.y=e.time*5.8+s.phase;else if(d.name==="siphon_shell"){const p=1+Math.sin(e.time*6.5+s.phase)*.12;d.scale.set(1+(1-p)*.35,p,1+(1-p)*.35)}else if(d.name==="siphon_ribs")d.rotation.y=-e.time*1.1;else if(d.name==="prism_core"||d.name==="siphon_core"||d.name==="wake_core"||d.name==="lens_core"){const p=1+Math.sin(e.time*7.2+s.phase)*.11;d.scale.setScalar(p)}});for(const d of i.coreMats)d.uniforms.uTime.value=e.time+s.phase,d.uniforms.uFlare.value=s.stunTimer>0?.95:.15+.15*Math.sin(e.time*5.2+s.phase);i.wakeMat.uniforms.uTime.value=e.time+s.phase,i.wakeMat.uniforms.uSpeed.value=Math.min(1.8,l*3.2),i.wakeMat.uniforms.uStun.value=s.stunTimer>0?1:0,i.wakeMat.uniforms.uOpacity.value=.88}for(const[s,i]of this.enemyVisuals.entries())this.tmpActiveIds.has(s)||(this.enemyGroup.remove(i.root),this.disposeObject(i.root),this.enemyVisuals.delete(s))}createEnemyVisual(e){const t=vo[e.kind],s=this.modelTemplates.get(t);if(!s)return;const i=new N,a=this.cloneWithUniqueMaterials(s),o=bo[e.kind],n=this.upgradeSculptureMaterials(a,o.deep,o.edge,!1,e.kind);i.add(a);const r=Math.max(.96,e.radius*R*4.85),l=new L({vertexShader:oe,fragmentShader:_o,transparent:!0,depthWrite:!1,blending:$e,uniforms:{uTime:{value:0},uSpeed:{value:0},uStun:{value:0},uOpacity:{value:.88}}}),h=new T(this.unitPlaneGeom,l);return h.position.y=.01,h.scale.setScalar(r),h.renderOrder=4,i.add(h),{kind:e.kind,root:i,model:a,wakeMat:l,coreMats:n,gaitPhase:e.phase}}updateDews(e){this.tmpActiveIds.clear();const t=this.modelTemplates.get("dew_orb");for(const s of e.dews){this.tmpActiveIds.add(s.id);let i=this.dewVisuals.get(s.id);if(!i&&t&&(i=this.createDewVisual(s,t),this.dewVisuals.set(s.id,i),this.dewGroup.add(i)),!i)continue;const a=s.x*R,o=-s.y*R,n=this.sampleSurfaceHeight(s.x,s.y,e),r=Math.sin(e.time*4.5+s.id)*.04;i.position.set(a,n+.02,o);const l=i.children[0];l&&(l.position.y=.16+r,l.rotation.y=e.time*2.1+s.id);const h=Math.min(1,s.life/.8);i.scale.setScalar(.22*(.72+.28*h))}for(const[s,i]of this.dewVisuals.entries())this.tmpActiveIds.has(s)||(this.dewGroup.remove(i),this.disposeObject(i),this.dewVisuals.delete(s))}createDewVisual(e,t){const s=new N,i=this.cloneWithUniqueMaterials(t),a=e.targetBand==="emerald"?{deep:"#062b22",edge:"#34e8be"}:e.targetBand==="magenta"?{deep:"#2b0726",edge:"#f062d8"}:{deep:"#2b1b04",edge:"#ffd670"};i.traverse(n=>{if(n instanceof T&&n.name==="dew_core"&&n.material instanceof G){const r=new L({vertexShader:Fe,fragmentShader:tt,uniforms:{uDeepColor:{value:new k(a.deep)},uEdgeColor:{value:new k(a.edge)},uTime:{value:e.id*1.3},uFlare:{value:.35}}});n.material.dispose(),n.material=r}}),i.position.y=.16,s.add(i);const o=new T(this.unitPlaneGeom,this.contactShadowMat);return o.position.y=.01,o.scale.setScalar(2.6),o.renderOrder=4,s.add(o),s}updateBoss(e,t){const s=e.boss;if(!s){this.activeBossModel&&(this.activeBossModel.visible=!1),this.bossAuraRing&&(this.bossAuraRing.visible=!1),this.bossShadowRing&&(this.bossShadowRing.visible=!1),this.bossArmorGroup.visible=!1,this.lastBossPhase=-1;for(const c of this.silkRibbons)c.mesh.visible=!1;return}if(this.activeBossModelKey!==s.def.modelKey||!this.activeBossModel){this.activeBossModel&&(this.bossGroup.remove(this.activeBossModel),this.disposeObject(this.activeBossModel));const c=this.modelTemplates.get(s.def.modelKey);if(c){const u=this.cloneWithUniqueMaterials(c),f=et[s.def.modelKey]??et.boss_broodmother;this.activeBossCoreMats=this.upgradeSculptureMaterials(u,f.deep,f.edge,!0),this.bossArmorMat&&(this.bossArmorMat.uniforms.uDeepColor.value.set(f.deep),this.bossArmorMat.uniforms.uEdgeColor.value.set(f.edge)),this.bossGroup.add(u),this.activeBossModel=u,this.activeBossModelKey=s.def.modelKey,this.lastBossPhase=s.phaseIndex}}const i=s.x*R,a=-s.y*R,o=this.sampleSurfaceHeight(s.x,s.y,e),n=this.sampleSurfaceSlope(s.x,s.y,e),r=1+s.phaseIndex*.55,l=s.attackTimer<.85?1-Math.max(0,s.attackTimer)/.85:0,h=Math.min(1.2,s.hitFlash*1.15+l*.85);if(this.activeBossModel){this.activeBossModel.visible=!0,this.activeBossModel.position.set(i,o+.08+Math.sin(e.time*2.4)*.055,a),this.activeBossModel.scale.setScalar(.74),this.activeBossModel.rotation.y=s.angle,this.activeBossModel.rotation.x=H.clamp(n.y*.35,-.22,.22),this.activeBossModel.rotation.z=H.clamp(-n.x*.35,-.22,.22);const c=s.hitFlash;this.activeBossModel.traverse(v=>{if(v.name==="ring_outer"?v.rotation.y=e.time*(.9+l*1.4)*r:v.name==="ring_inner"?(v.rotation.x=e.time*(1.4+l*1.6)*r,v.rotation.z=-e.time*1.1*r):v.name==="accretion_disk"&&(v.rotation.x=.28+Math.sin(e.time*.9)*.06,v.rotation.z=-.18+Math.cos(e.time*.7)*.05,v.rotation.y=e.time*(1.8+l*1.5)),v instanceof T&&v.material instanceof Q){const d=v.name==="ring_outer"||v.name==="crest_brass";c>.02&&d?(v.material.emissive.set("#ff9a52"),v.material.emissiveIntensity=c*.45):l>.15&&d?(v.material.emissive.set("#d98438"),v.material.emissiveIntensity=l*.38):(v.material.emissive.set("#000000"),v.material.emissiveIntensity=0)}});for(const v of this.activeBossCoreMats)v.uniforms.uTime.value=e.time,v.uniforms.uFlare.value=h;const u=Math.max(2,6-s.phaseIndex*2),f=et[s.def.modelKey]??et.boss_broodmother;if(this.lastBossPhase>=0&&s.phaseIndex>this.lastBossPhase){const v=Math.max(2,6-this.lastBossPhase*2);for(let d=u;d<v;d++){const p=this.bossArmorNodes[d];p&&this.shatterSystem.spawnShatter(i+p.position.x,o+.45+p.position.y,a+p.position.z,f.edge,22,1.35)}this.triggerCameraPunch(.88)}this.lastBossPhase=s.phaseIndex,this.bossArmorGroup.visible=!0,this.bossArmorGroup.position.set(i,o+.42,a),this.bossArmorMat&&(this.bossArmorMat.uniforms.uTime.value=e.time,this.bossArmorMat.uniforms.uFlare.value=Math.min(1,h*.85+.25));const m=.92+l*.14;for(let v=0;v<this.bossArmorNodes.length;v++){const d=this.bossArmorNodes[v],p=v<u;if(d.visible=p,!p)continue;const y=v/u*Math.PI*2+e.time*(1.25*r),x=Math.sin(y*2+e.time*2.1)*.18;d.position.set(Math.cos(y)*m,x,Math.sin(y)*m),d.rotation.set(e.time*1.8+v,y,e.time*1.4),d.scale.setScalar(.95+l*.24)}}if(this.bossShadowRing){this.bossShadowRing.visible=!0,this.bossShadowRing.position.set(i,o+.025,a);const c=1.42+s.phaseIndex*.16;this.bossShadowRing.scale.setScalar(c)}if(this.bossAuraRing&&this.bossAuraMat){this.bossAuraRing.visible=!0,this.bossAuraRing.position.set(i,o+.048,a);const c=1.24+s.phaseIndex*.18+l*.18+Math.sin(e.time*5)*.04;this.bossAuraRing.scale.setScalar(c),this.bossAuraMat.uniforms.uTime.value=e.time,this.bossAuraMat.uniforms.uOpacity.value=.42+l*.46+s.hitFlash*.3,this.bossAuraMat.uniforms.uColor.value.set(s.hitFlash>.1?"#fff0d0":l>.25?"#ff4d72":s.phaseIndex===2?"#ff4266":"#c9b082")}for(let c=0;c<this.silkRibbons.length;c++){const u=this.silkRibbons[c],f=s.silkNodes[c];if(!f||!f.active){u.mesh.visible=!1;continue}u.mesh.visible=!0;const m=f.x*R,v=-f.y*R,d=m-i,p=v-a,y=Math.max(.01,Math.hypot(d,p)),x=-p/y,b=d/y,w=12,M=u.positions;for(let S=0;S<=w;S++){const A=S/w,C=Math.sin(A*Math.PI),_=i+d*A+x*Math.sin(A*14-e.time*16+c)*.045*C,E=o+.42*(1-A)+C*.22,O=a+p*A+b*Math.sin(A*14-e.time*16+c)*.045*C,P=.028*(.45+.55*C),F=S*6;M[F]=_-x*P,M[F+1]=E,M[F+2]=O-b*P,M[F+3]=_+x*P,M[F+4]=E,M[F+5]=O+b*P}u.mesh.geometry.getAttribute("position").needsUpdate=!0}}updateThumbRing(e){if(!this.thumbRingMesh||!this.thumbRingMat)return;if(!e.touchActive||e.isTitleMode){this.thumbRingMesh.visible=!1;return}this.thumbRingMesh.visible=!0;const t=e.touchPos.x*R,s=-e.touchPos.y*R,i=this.sampleSurfaceHeight(e.touchPos.x,e.touchPos.y,e),a=Math.hypot(e.touchVel.x,e.touchVel.y),o=1+Math.min(.45,a*6.5);this.thumbRingMesh.position.set(t,i+.07,s),this.thumbRingMesh.scale.setScalar(o),this.thumbRingMat.uniforms.uTime.value=e.time,this.thumbRingMat.uniforms.uOpacity.value=.85}updateOnboardingGuide(e,t){if(!this.guideArcMesh||!this.guideArcMat||!this.guideCometRing||!this.guideCometMat)return;const s=e.onboardingStep,i=typeof s=="number"&&s<4,a=!!e.chamber.guidedOnboarding&&!e.isTitleMode&&!e.touchActive&&e.holes.length===0,n=!e.isTitleMode&&(i||a)?1:0;if(this.guideFade+=(n-this.guideFade)*Math.min(1,t*7.5),this.guideFade<.01){this.guideArcMesh.visible=!1,this.guideCometRing.visible=!1;return}const r=i?s:0;if(r===0){this.guideMode="curve";const l=e.onboardingTarget??{x:-.46,y:-.06},h=e.onboardingPathEnd??{x:.46,y:.08};(Math.hypot(l.x-this.guideStart.x,l.y-this.guideStart.y)>.01||Math.hypot(h.x-this.guideEnd.x,h.y-this.guideEnd.y)>.01)&&(this.guideStart={...l},this.guideEnd={...h},this.rebuildGuideArcGeometry()),this.guideArcMesh.visible=!0,this.guideCometRing.visible=!0,this.guideArcMat.uniforms.uBaseColor.value.set("#b8dcff"),this.guideArcMat.uniforms.uHotColor.value.set("#ffffff"),this.guideCometMat.uniforms.uColor.value.set("#e8f4ff"),this.guideArcMat.uniforms.uTime.value=e.time,this.guideArcMat.uniforms.uOpacity.value=this.guideFade*.9;const c=e.time*.62%1,u=this.sampleGuidePath(c),f=this.sampleSurfaceHeight(u.ax,u.ay,e);this.guideCometRing.position.set(u.ax*R,f+.095,-u.ay*R),this.guideCometRing.scale.setScalar(.84+.2*Math.sin(e.time*6.5)),this.guideCometMat.uniforms.uTime.value=e.time,this.guideCometMat.uniforms.uOpacity.value=this.guideFade*(.48+.52*Math.sin(c*Math.PI))}else if(r===2){this.guideMode="line";const l=e.holes[0],h=e.onboardingTarget??(l?{x:l.x-.42,y:l.y-.24}:{x:-.42,y:-.24}),c=e.onboardingPathEnd??(l?{x:l.x+.42,y:l.y+.24}:{x:.42,y:.24});this.guideStart={...h},this.guideEnd={...c},this.rebuildGuideArcGeometry(),this.guideArcMesh.visible=!0,this.guideCometRing.visible=!0,this.guideArcMat.uniforms.uBaseColor.value.set("#74eeff"),this.guideArcMat.uniforms.uHotColor.value.set("#fff2cc"),this.guideCometMat.uniforms.uColor.value.set("#9cf6ff"),this.guideArcMat.uniforms.uTime.value=e.time*1.35,this.guideArcMat.uniforms.uOpacity.value=this.guideFade*.96;const u=e.time*.84%1,f=this.sampleGuidePath(u),m=this.sampleSurfaceHeight(f.ax,f.ay,e);this.guideCometRing.position.set(f.ax*R,m+.1,-f.ay*R),this.guideCometRing.scale.setScalar(.76+.22*Math.sin(e.time*9)),this.guideCometMat.uniforms.uTime.value=e.time,this.guideCometMat.uniforms.uOpacity.value=this.guideFade*(.55+.45*Math.sin(u*Math.PI))}else{this.guideMode="pulse",this.guideArcMesh.visible=!1,this.guideCometRing.visible=!0;const l=e.onboardingTarget??{x:0,y:0},h=this.sampleSurfaceHeight(l.x,l.y,e),c=e.time*(r===3?1.45:1.1)%1;this.guideCometRing.position.set(l.x*R,h+.095,-l.y*R),this.guideCometRing.scale.setScalar(r===3?.65+c*1.45:.95+.24*Math.sin(e.time*6)),this.guideCometMat.uniforms.uColor.value.set(r===3?"#d8a8ff":"#f2d9a0"),this.guideCometMat.uniforms.uTime.value=e.time,this.guideCometMat.uniforms.uOpacity.value=this.guideFade*(r===3?(1-c)*.95:.72)}}updatePulses(e,t){for(let s=0;s<this.pulseMeshes.length;s++){const i=this.pulseMeshes[s],a=e[s];if(!a||a.life<=0){i.mesh.visible=!1;continue}i.mesh.visible=!0,i.mesh.position.set(a.x*R,.06,-a.y*R),i.mesh.scale.setScalar(Math.max(.05,a.radius*R)),i.mat.uniforms.uColor.value.set(a.colorHex||"#a8dcff"),i.mat.uniforms.uOpacity.value=Math.min(1,a.life*1.6),i.mat.uniforms.uTime.value=t}}updateStitches(e,t){for(let s=0;s<this.stitchRibbons.length;s++){const i=this.stitchRibbons[s],a=e[s];if(!a||a.life<=0){i.mesh.visible=!1;continue}i.mesh.visible=!0;const o=Math.max(0,Math.min(1,a.life/Math.max(.05,a.maxLife)));i.mat.color.set(a.isTesla?"#9ef6ff":"#f5e2b2"),i.mat.opacity=Math.min(1,o*1.25);const n=a.x1*R,r=-a.y1*R,l=a.x2*R,h=-a.y2*R,c=l-n,u=h-r,f=Math.max(.01,Math.hypot(c,u)),m=-u/f,v=c/f,d=16,p=i.positions,y=a.maxLife>=.55;y&&i.mat.color.set(a.isTesla?"#9ef8ff":"#ffd876");const x=(a.isTesla?.21:y?.085:.12)*(.35+.65*o),b=(a.isTesla?.054:y?.05:.038)*(.4+.6*o);for(let w=0;w<=d;w++){const M=w/d,S=Math.sin(M*Math.PI),A=y?Math.sin(M*Math.PI*2)*Math.sin(t*92+a.id*2.3)*x*S:(Math.sin(w*9.7+t*55+a.id*3.1)*.6+Math.cos(w*17.3-t*72+a.id)*.4)*x*S,C=n+c*M+m*A,_=.09+S*(a.isTesla?.34:y?.24:.2)+Math.abs(A)*.28,E=r+u*M+v*A,O=b*(.35+.65*S),P=w*6;p[P]=C-m*O,p[P+1]=_,p[P+2]=E-v*O,p[P+3]=C+m*O,p[P+4]=_,p[P+5]=E+v*O}i.mesh.geometry.getAttribute("position").needsUpdate=!0}}updateParticles(e){if(!this.particlePosAttr||!this.particleColAttr||!this.particleSizeAttr||!this.particleAlphaAttr)return;const t=this.particlePosAttr.array,s=this.particleColAttr.array,i=this.particleSizeAttr.array,a=this.particleAlphaAttr.array,o=Math.pow(.18,e);for(let n=0;n<me;n++){const r=this.particles[n];if(!r.active){a[n]=0;continue}if(r.life-=e,r.life<=0){r.active=!1,a[n]=0;continue}r.vx*=o,r.vz*=o,r.vy-=5.8*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.y<-1.2&&(r.active=!1);const l=r.life/r.maxLife;t[n*3]=r.x,t[n*3+1]=r.y,t[n*3+2]=r.z,s[n*3]=r.r,s[n*3+1]=r.g,s[n*3+2]=r.b,i[n]=r.size*(.45+.55*l),a[n]=Math.min(1,l*1.4)}this.particlePosAttr.needsUpdate=!0,this.particleColAttr.needsUpdate=!0,this.particleSizeAttr.needsUpdate=!0,this.particleAlphaAttr.needsUpdate=!0}cloneWithUniqueMaterials(e){const t=e.clone(!0);return t.traverse(s=>{s instanceof T&&(Array.isArray(s.material)?s.material=s.material.map(i=>i.clone()):s.material&&(s.material=s.material.clone()))}),t}disposeObject(e){e.traverse(t=>{if((t instanceof T||t instanceof bs||t instanceof at)&&t.material)if(Array.isArray(t.material))for(const s of t.material)s!==this.contactShadowMat&&s.dispose();else t.material!==this.contactShadowMat&&t.material.dispose()})}getQualityGovernor(){return this.quality}dispose(){this.clearHazards();for(const[,e]of this.enemyVisuals)this.enemyGroup.remove(e.root),this.disposeObject(e.root);this.enemyVisuals.clear();for(const[,e]of this.dewVisuals)this.dewGroup.remove(e),this.disposeObject(e);this.dewVisuals.clear(),this.worldEnv?.dispose(),this.worldEnv=null,this.gpuFluid.dispose(),this.shatterSystem.dispose(),this.fluidTexture.dispose(),this.membraneMat.dispose(),this.floorMat.dispose(),this.deepShadowMat.dispose(),this.contactShadowMat.dispose(),this.bossArmorNodes.length>0&&(this.bossArmorNodes[0].geometry.dispose(),this.bossArmorNodes=[]),this.bossArmorMat&&this.bossArmorMat.dispose(),this.focalSpotMesh&&this.focalSpotMesh.geometry.dispose(),this.focalSpotMat&&this.focalSpotMat.dispose(),this.deepShadowMesh&&this.deepShadowMesh.geometry.dispose(),this.submergedOuterRing&&(this.submergedOuterRing.geometry.dispose(),this.submergedOuterRing.material.dispose()),this.submergedInnerRing&&(this.submergedInnerRing.geometry.dispose(),this.submergedInnerRing.material.dispose()),this.guideArcMesh&&this.guideArcMesh.geometry.dispose(),this.guideArcMat&&this.guideArcMat.dispose(),this.guideCometRing&&this.guideCometRing.geometry.dispose(),this.guideCometMat&&this.guideCometMat.dispose(),this.resonanceRingMesh&&this.resonanceRingMesh.geometry.dispose(),this.resonanceRingMat&&this.resonanceRingMat.dispose(),this.membraneMesh&&this.membraneMesh.geometry.dispose(),this.floorMesh&&this.floorMesh.geometry.dispose(),this.particleGeom&&this.particleGeom.dispose(),this.pmremEnvTarget&&this.pmremEnvTarget.dispose();for(const e of Object.values(this.textures))e&&e.dispose();this.unitPlaneGeom.dispose(),this.composer&&(this.composer.dispose(),this.composer=null),this.renderer&&(this.onContextLostBound&&(this.renderer.domElement.removeEventListener("webglcontextlost",this.onContextLostBound,!1),this.onContextLostBound=null),this.onContextRestoredBound&&(this.renderer.domElement.removeEventListener("webglcontextrestored",this.onContextRestoredBound,!1),this.onContextRestoredBound=null),this.renderer.dispose(),this.renderer.domElement.parentElement&&this.renderer.domElement.parentElement.removeChild(this.renderer.domElement),this.renderer=null),this.container=null}}const Bo={theme_copper_atelier:"Copper",theme_murano_glass:"Murano",theme_kyoto_kintsugi:"Kintsugi",theme_obsidian_observatory:"Obsidian"},ze=`
<svg class="essence-prism-icon" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">
  <polygon points="8,1.5 13.8,8 8,14.5 2.2,8" />
  <polyline points="2.2,8 8,6.2 13.8,8" opacity="0.55" />
  <line x1="8" y1="1.5" x2="8" y2="14.5" opacity="0.45" />
</svg>
`,Oo=`
<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="3.2,8.4 6.6,11.6 12.8,4.6" />
</svg>
`,Ho=`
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
`,No=`
<svg class="seal-play-chevron" viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
  <polygon points="6.2,3.4 16.6,10 6.2,16.6" fill="currentColor" />
</svg>
`,Go=`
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
`,Fo=`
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
`,Et=`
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
`,zo=`
<svg class="verb-glyph verb-glyph-pop" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle cx="18" cy="18" r="6.5" fill="rgba(5, 7, 14, 0.92)" stroke="#ffffff" stroke-width="1.6" />
  <circle class="vg-shock" cx="18" cy="18" r="11.5" stroke="#c8a8ff" stroke-width="1.5" stroke-dasharray="3.2 2.4" />
  <line class="vg-ray" x1="18" y1="3" x2="18" y2="7.5" stroke="#7be8ff" stroke-width="1.7" stroke-linecap="round" />
  <line class="vg-ray" x1="18" y1="28.5" x2="18" y2="33" stroke="#7be8ff" stroke-width="1.7" stroke-linecap="round" />
  <line class="vg-ray" x1="3" y1="18" x2="7.5" y2="18" stroke="#ff94d8" stroke-width="1.7" stroke-linecap="round" />
  <line class="vg-ray" x1="28.5" y1="18" x2="33" y2="18" stroke="#ff94d8" stroke-width="1.7" stroke-linecap="round" />
</svg>
`,It=`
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
`,Lt=`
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
`,Wo={circle:`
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
  `};function Vo(g,e=!1){const t=e?"#ff6f94":"#dbe3f2";return`<svg class="chamber-sigil-svg" viewBox="0 0 40 40" fill="none" stroke="${t}" color="${t}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Wo[g]}</svg>`}const Uo={reagent_cryo_glycerin:`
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
  `};function bt(g,e=34,t="reagent-sigil-svg"){return`<svg class="${t}" width="${e}" height="${e}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Uo[g]}</svg>`}const $o={boss_broodmother:`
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
  `};function qo(g,e=24){return`<svg class="boss-sigil-svg" width="${e}" height="${e}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$o[g]}</svg>`}const Ko=`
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
`,jo=`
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
`,Yo=`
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
`,xt='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',wt='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',Zo='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c0 .66.39 1.26 1 1.51.2.09.42.14.65.14H21a2 2 0 1 1 0 4h-.09c-.66 0-1.26.39-1.51 1z"/></svg>',Xo='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path d="M9.4 9.3a2.8 2.8 0 0 1 5.2 1.3c0 1.9-2.6 2.4-2.6 4.2"/><circle cx="12" cy="17.8" r="0.8" fill="currentColor"/></svg>',Qo='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 0 1-15.4 6.3"/><path d="M3 12a9 9 0 0 1 15.4-6.3"/><polyline points="17 2 19 6 15 6"/><polyline points="7 22 5 18 9 18"/></svg>',Jo='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>',en={0:{badge:"1/4",headline:"DRAG TO CARVE A TRAP",hint:"Glide across the film to pull a dark pocket behind your wake.",icon:Et},1:{badge:"2/4",headline:"LET IT POP TO SHRED",hint:"Wait for the violet flash. Its expanding rim shreds nearby foes.",icon:zo},2:{badge:"3/4",headline:"SLASH ACROSS THE HOLE",hint:"Swipe fast through an open tear to seal it before it hits the rim.",icon:It},3:{badge:"4/4",headline:"TAP FOR SHOCKWAVE",hint:"Short-tap anywhere to burst a Pearl wave and heal thin film.",icon:Lt}},qe={act_1_copper:{roman:"I",worldName:"Solar Conservatory",shortName:"SOLAR",mechanicBadge:"SUNBEAM FOCAL SPOT",shortMechanic:"Trap inside sunbeams for 2× scorch",subtitle:"Sunlit Venetian glass cathedral. Trap inside sunbeams for 2× scorch.",swatchGradient:"linear-gradient(135deg, #2d95b0 0%, #f4cd7e 100%)",accent:"#f5cf80"},act_2_prismatic:{roman:"II",worldName:"Monsoon Observatory",shortName:"MONSOON",mechanicBadge:"THUNDER RAIN RINGS",shortMechanic:"Slash rain rings for thunder arcs",subtitle:"Indigo twilight rain courtyard. Slash rain rings to trigger thunder waves.",swatchGradient:"linear-gradient(135deg, #25418e 0%, #eb8a48 100%)",accent:"#82b6ff"},act_3_cryoglass:{roman:"III",worldName:"Borealis Sanctuary",shortName:"BOREALIS",mechanicBadge:"CRYO-FREEZE SHATTER",shortMechanic:"Seal holes to freeze, slash to shatter",subtitle:"Glacial crystal ice cathedral. Seal holes to freeze foes, then shatter them.",swatchGradient:"linear-gradient(135deg, #1d5799 0%, #44f0ce 100%)",accent:"#52f0d4"},act_4_catenoid:{roman:"IV",worldName:"Vermilion Mirage",shortName:"MIRAGE",mechanicBadge:"DESERT GIMBAL WINDS",shortMechanic:"Ride wind-tilted saddles into chains",subtitle:"Sunset sandstone aqueducts. Ride wind-tilted saddles into multi-shreds.",swatchGradient:"linear-gradient(135deg, #d95d54 0%, #f7bc88 100%)",accent:"#ff96a8"},act_5_obsidian:{roman:"V",worldName:"Solar Eclipse",shortName:"ECLIPSE",mechanicBadge:"EVENT HORIZON SPIRAL",shortMechanic:"Curve orbital swarms into Double Sutures",subtitle:"Obsidian corona singularity. Curve orbital swarms into Double Sutures.",swatchGradient:"linear-gradient(135deg, #14192b 0%, #f8edd6 100%)",accent:"#f4e8ce"}},tn={1:"act_1_copper",2:"act_2_prismatic",3:"act_3_cryoglass",4:"act_4_catenoid",5:"act_5_obsidian"},St={1:"SOLAR BLITZ",2:"MONSOON TEMPEST",3:"BOREALIS GLASS",4:"MIRAGE GALE",5:"ECLIPSE ABYSS"};function st(g){const e=g.actIndex??g.act.number,t=tn[e]??g.act.id;return qe[t]??qe.act_1_copper}function sn(g,e){if(e.length===0)return null;const t=new Set(ie(e).map(a=>a.id)),i=ie([...e,g]).find(a=>!t.has(a.id));return i?i.name.split(" ")[0]:null}const an={theme_copper_atelier:"Brushed copper bezel over dark obsidian slate.",theme_murano_glass:"Cobalt blown-glass rim with bright oceanic refraction.",theme_kyoto_kintsugi:"Black lacquer bezel inlaid with warm gold seams.",theme_obsidian_observatory:"Blackened platinum housing with cool silver reflections."},ds={reagent_cryo_glycerin:{badge:"−35% EXPAND",copy:"Holes expand slower, giving wider trap and seal windows."},reagent_tesla_filament:{badge:"ARC WELD",copy:"Sealing a hole discharges a chain arc into nearby foes."},reagent_bipolar_surfactant:{badge:"DOUBLE WAVE",copy:"Every Pearl tap fires a second rebound shockwave."},reagent_mercury_crests:{badge:"2× FORCE",copy:"Dragged Gold waves slam enemies back with double force."},reagent_solar_caustic:{badge:"CREST BURN",copy:"Thick Gold and Magenta ridges scorch enemies crossing them."},reagent_prism_split:{badge:"3× RICOCHET",copy:"Pearl waves launch 3 bouncing micro-pearls off thick crests."},reagent_magnetic_pins:{badge:"PULL PINS",copy:"Chamber pins pull nearby enemies inward toward your traps."},reagent_harmonic_echo:{badge:"+50% CHAIN",copy:"Chain shred multipliers climb 50% faster per kill."},reagent_silver_armor:{badge:"−40% DRAIN",copy:"Thin silver film resists enemy leeching by 40%."},reagent_void_siphon:{badge:"+45% PEARL",copy:"Every shredded enemy refills nearly half a Pearl charge."},reagent_copper_resonance:{badge:"+45% SLASH",copy:"Tear-sealing slashes connect from 45% wider sweep angles."},reagent_capillary_surge:{badge:"+0.6S LURE",copy:"Extends violet pre-pop flash for cleaner enemy lures."},reagent_volatile_dew:{badge:"STUN BLAST",copy:"Sweeping Dew triggers a shock burst that stuns nearby foes."},reagent_obsidian_edge:{badge:"+35% CARVE",copy:"Drags carve dark trap pockets 35% faster."},reagent_amber_viscosity:{badge:"−35% SPEED",copy:"Thick emerald film slows chasing enemies 35% harder."},reagent_needle_stitch:{badge:"DEEP HEAL",copy:"Sealing a tear floods the zone with thick emerald film."},reagent_refraction_lens:{badge:"+35% WAVE",copy:"Pearl shockwaves expand 35% wider across the chamber."},reagent_pearl_cascade:{badge:"+1 PEARL",copy:"Adds +1 maximum Pearl slot and faster shred recharge."},reagent_meniscus_shield:{badge:"RIM REBOUND",copy:"Bounces one extra fatal rim breach safely inward."},reagent_quantum_rim:{badge:"+40% SHRED",copy:"Expanding hole rims shred enemies in a 40% wider ring."},reagent_thermal_balance:{badge:"VENT SHIELD",copy:"Negates molten drain and boosts wave power near vents."},reagent_gilded_wake:{badge:"DEW MAGNET",copy:"Gold crests pull Dew straight into your path for +35% score."},reagent_catenoid_flux:{badge:"+45% BOSS",copy:"Rim pops deal 45% more shatter damage to Boss cores."},reagent_zero_point:{badge:"FREE WAVE",copy:"Sealing a large tear fires a free shockwave and arc."}},on={auto:"AUTO",ultra:"ULTRA",high:"HIGH",medium:"MED",low:"LOW"},nn=/PHASE|BREAK|OVERDRIVE|PRISM ZONE|ZONE|SYNERGY|OVERLOAD|HARMONY|GRAVITY WELL|AEGIS ALCHEMY|CLUTCH|BRINK|COUNTER-SLICE|SUTURE|SCORCH|THUNDER|CRYO|SHATTER|SYMPHONIC|CRESCENDO|TRANSCEND|SOVEREIGN|32×|×32|SHIELD|SAVED|SURGE/i;function rn(g){const e=Math.max(0,Math.ceil(g)),t=Math.floor(e/60),s=e%60;return`${t}:${String(s).padStart(2,"0")}`}function D(g){return g.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}class ln{root;controller;screenContainer;calloutContainer;calloutPool=[];renderedPhase=null;lastEntryVeilKey="";lastBossPhaseKey="";selectedAtlasAct="act_1_copper";updateStatusText="";checkingUpdates=!1;titleTouched=!1;titleTouchCleanup=null;unsubscribe=null;hudRefs={shell:null,vignette:null,prismBloom:null,veilSlot:null,bossPhaseSlot:null,chamberLabel:null,scoreValue:null,chainBadge:null,reagentStrip:null,timerReadout:null,resonanceFill:null,zoneBadge:null,rimPips:null,bossWrap:null,bossName:null,bossHpText:null,bossFill:null,bossPhase:null,onboardingBanner:null,onboardingIcon:null,onboardingStep:null,onboardingTitle:null,onboardingHint:null,onboardingProgress:null,pearlRow:null,pearlCue:null,muteBtn:null};constructor(e,t){this.root=e,this.controller=t,this.root.innerHTML="",this.screenContainer=document.createElement("div"),this.screenContainer.style.cssText="position:absolute;inset:0;pointer-events:none;",this.calloutContainer=document.createElement("div"),this.calloutContainer.className="callout-layer",this.root.appendChild(this.screenContainer),this.root.appendChild(this.calloutContainer);for(let s=0;s<16;s++){const i=document.createElement("div");i.className="world-callout",i.style.display="none",this.calloutContainer.appendChild(i),this.calloutPool.push(i)}this.unsubscribe=this.controller.onHudChange(()=>this.sync()),this.sync()}sync(){const e=this.controller.getHud();if(e.phase==="playing"&&this.renderedPhase==="playing"){this.updateLiveHud(e);return}switch(this.titleTouchCleanup&&(this.titleTouchCleanup(),this.titleTouchCleanup=null),(e.phase==="title"||e.phase==="victory"||e.phase==="defeat"||e.phase==="reagent_draft")&&(this.lastEntryVeilKey="",this.lastBossPhaseKey=""),this.renderedPhase=e.phase,e.phase){case"title":this.renderTitleScreen(e);break;case"playing":this.renderPlayingHud(e),this.updateLiveHud(e);break;case"atlas":this.renderAtlas(e);break;case"reagent_draft":this.renderReagentDraft(e);break;case"codex":this.renderCodex();break;case"atelier":this.renderAtelier();break;case"settings":this.renderSettings(e);break;case"paused":this.renderPause(e);break;case"victory":this.renderVictory(e);break;case"defeat":this.renderDefeat(e);break}}updateCalloutsOverlay(){if(this.controller.getHud().phase!=="playing"){for(const o of this.calloutPool)o.style.display!=="none"&&(o.style.display="none");return}const t=this.controller.getCallouts(),s=this.controller.getRenderer(),i=[],a=window.innerHeight-94;for(let o=0;o<this.calloutPool.length;o++){const n=this.calloutPool[o],r=t[o];if(!r){n.style.display!=="none"&&(n.style.display="none");continue}const l=s.arenaToScreen(r.x,r.y),h=nn.test(r.text),c=h?.24:.42,u=Math.min(1,r.life/Math.max(.18,r.maxLife*c)),f=Math.min(1.1,r.scale);n.className=h?"world-callout world-callout-banner":"world-callout",n.style.display="block",n.textContent!==r.text&&(n.textContent=r.text);const m=Math.max(58,n.offsetWidth*f*.5+14),v=h?window.innerWidth*.5:Math.max(m,Math.min(window.innerWidth-m,l.x));let d=Math.max(92,Math.min(a,l.y));const p=h?50:40;for(let y=0;y<6&&i.some(M=>Math.abs(M.x-v)<185&&Math.abs(M.y-d)<p);y++){const b=y%2===0?-1:1,w=Math.floor(y/2)+1;d=Math.max(92,Math.min(a,d+b*w*p))}i.push({x:v,y:d}),n.style.color=h?"#fffaf0":r.color,n.style.borderColor=h?r.color:"",n.style.opacity=u.toFixed(2),n.style.transform=`translate3d(${Math.round(v)}px, ${Math.round(d)}px, 0) translate(-50%, -50%) scale(${f.toFixed(2)})`}}renderTitleScreen(e){const t=this.controller.getSave(),s=t.highestUnlockedIndex>1||Object.keys(t.chambers).length>0,i=K[Math.min(K.length-1,Math.max(0,t.highestUnlockedIndex-1))],a=j.find(h=>h.id===i.actId)??j[0],o=s?"RESUME":"PLAY",n=s?`ACT ${a.number}-${i.chamberInAct} · ${i.name.toUpperCase()}`:"TOUCH THE FILM",r=t.essences>0?`<div class="title-essence-whisper" aria-label="Essence Balance">${ze}<span class="tabular-num">${t.essences.toLocaleString()}</span></div>`:'<div class="title-essence-spacer" aria-hidden="true"></div>';this.screenContainer.innerHTML=`
      <div class="title-stage">
        <div class="title-top-scrim" aria-hidden="true"></div>
        <div class="title-bottom-scrim" aria-hidden="true"></div>
        <div class="title-top-utilities">
          ${r}
          <div class="utility-row">
            <button class="glyph-btn" data-action="codex" title="Field Guide" aria-label="Field Guide">${Xo}</button>
            <button class="glyph-btn" data-action="check-updates" title="Check for Updates" aria-label="Check for Updates">${Qo}</button>
            <button class="glyph-btn" data-action="toggle-mute" title="${e.soundMuted?"Unmute Audio":"Mute Audio"}" aria-label="Toggle Sound">
              ${e.soundMuted?wt:xt}
            </button>
            <button class="glyph-btn" data-action="settings" title="Settings" aria-label="Settings">${Zo}</button>
          </div>
        </div>

        <div class="title-emblem-block">
          <h1 class="hero-wordmark">
            <span class="wordmark-light">NEWTON</span>
            <span class="wordmark-bold">BLACK</span>
          </h1>
          <div class="title-reticle">${Fo}</div>
          <div class="title-verb-micro-row" aria-label="Controls: Drag to trap, Slash to seal, Tap to heal">
            <span class="verb-micro-item">${Et}<span>DRAG</span></span>
            <span class="verb-sep" aria-hidden="true">·</span>
            <span class="verb-micro-item">${It}<span>SLASH</span></span>
            <span class="verb-sep" aria-hidden="true">·</span>
            <span class="verb-micro-item">${Lt}<span>TAP</span></span>
          </div>
        </div>

        <div class="title-command-dock">
          <div class="title-touch-whisper ${!s&&this.titleTouched?"touched":""}" data-role="touch-whisper">
            ${D(n)}
          </div>

          <button class="aperture-seal-btn" data-action="continue" aria-label="${D(o)}">
            ${Ho}
            <span class="aperture-seal-core">
              ${No}
              <span class="aperture-seal-label">${D(o)}</span>
            </span>
          </button>

          <nav class="title-editorial-nav" aria-label="Game Modes">
            <button class="editorial-nav-link" data-action="atlas">CHAMBERS</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="endless">ENDLESS</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="daily">DAILY</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="atelier">THEMES</button>
          </nav>

          <div class="update-whisper" data-role="update-whisper">${D(this.updateStatusText)}</div>
        </div>
      </div>
    `;const l=document.getElementById("webgl-mount");if(l){const h=()=>{this.titleTouched=!0;const c=this.screenContainer.querySelector('[data-role="touch-whisper"]');c&&c.classList.add("touched")};l.addEventListener("pointerdown",h,{passive:!0}),this.titleTouchCleanup=()=>l.removeEventListener("pointerdown",h)}this.bindAction("continue",()=>this.controller.continueCampaign()),this.bindAction("atlas",()=>this.controller.openAtlas()),this.bindAction("endless",()=>this.controller.startEndless()),this.bindAction("daily",()=>this.controller.startDaily()),this.bindAction("atelier",()=>this.controller.openAtelier()),this.bindAction("codex",()=>this.controller.openCodex()),this.bindAction("settings",()=>this.controller.openSettings()),this.bindAction("toggle-mute",()=>{const h=!this.controller.getSave().audio.muted;this.controller.updateAudioSettings({muted:h}),this.renderTitleScreen(this.controller.getHud())}),this.bindAction("check-updates",()=>{this.runUpdateCheck()})}async runUpdateCheck(){if(this.checkingUpdates)return;this.checkingUpdates=!0,this.updateStatusText="Checking build manifest…";const e=this.screenContainer.querySelector('[data-role="update-whisper"]');e&&(e.textContent=this.updateStatusText);const t=await this.controller.checkForUpdates();this.updateStatusText=t.message,this.checkingUpdates=!1;const s=this.screenContainer.querySelector('[data-role="update-whisper"]');s&&(s.textContent=this.updateStatusText)}buildEntryVeilMarkup(e){const t=e.actIndex??e.act.number,s=st(e),i=e.dailyTwistLabel??St[t]??s.mechanicBadge,a=e.mode==="endless"?`WAVE ${e.endlessWave} · ACT ${s.roman}`:e.mode==="daily"?`DAILY · ${i.toUpperCase()}`:`ACT ${s.roman} · ${e.chamber.name.toUpperCase()}`,o=e.mode==="daily"?`${s.mechanicBadge} · ${i.toUpperCase()}`:s.mechanicBadge;return`
      <div class="world-entry-veil" style="--world-grad:${s.swatchGradient};--world-accent:${s.accent}" aria-hidden="true">
        <div class="veil-kicker">${D(a)}</div>
        <div class="veil-title">${D(s.worldName.toUpperCase())}</div>
        <div class="veil-rule"></div>
        <div class="veil-mechanic">${D(o)}</div>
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
                ${e.soundMuted?wt:xt}
              </button>
              <button class="glyph-btn hud-util-btn" data-action="hud-pause" aria-label="Pause">${Jo}</button>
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
          <div class="hud-pearl-dock">
            <div class="pearl-tray">
              <div class="pearl-orbs-row" data-ref="pearlRow"></div>
              <span class="hud-pearl-cue" data-ref="pearlCue">TAP · PEARL</span>
            </div>
          </div>
        </div>
      </div>
    `;const a=o=>this.screenContainer.querySelector(`[data-ref="${o}"]`);this.hudRefs={shell:a("shell"),vignette:a("vignette"),prismBloom:a("prismBloom"),veilSlot:a("veilSlot"),bossPhaseSlot:a("bossPhaseSlot"),chamberLabel:a("chamberLabel"),scoreValue:a("scoreValue"),chainBadge:a("chainBadge"),reagentStrip:a("reagentStrip"),timerReadout:this.screenContainer.querySelector('[data-role="timerText"]'),resonanceFill:a("resonanceFill"),zoneBadge:a("zoneBadge"),rimPips:a("rimPips"),bossWrap:a("bossWrap"),bossName:a("bossName"),bossHpText:a("bossHpText"),bossFill:a("bossFill"),bossPhase:a("bossPhase"),onboardingBanner:a("onboardingBanner"),onboardingIcon:a("onboardingIcon"),onboardingStep:a("onboardingStep"),onboardingTitle:a("onboardingTitle"),onboardingHint:a("onboardingHint"),onboardingProgress:a("onboardingProgress"),pearlRow:a("pearlRow"),pearlCue:a("pearlCue"),muteBtn:a("muteBtn")},this.bindAction("hud-pause",()=>this.controller.pause()),this.bindAction("skip-onboarding",()=>this.controller.skipOnboarding()),this.bindAction("hud-mute",()=>{const o=!this.controller.getSave().audio.muted;this.controller.updateAudioSettings({muted:o}),this.hudRefs.muteBtn&&(this.hudRefs.muteBtn.innerHTML=o?wt:xt)})}updateLiveHud(e){const t=this.hudRefs,s=!!(e.zoneActive??e.overdriveActive),i=typeof e.feverProgress=="number"?e.feverProgress:typeof e.resonance=="number"?e.resonance:0;if(t.shell&&(t.shell.dataset.act=String(e.actIndex??e.act.number),t.shell.classList.toggle("overdrive-active",s)),t.vignette&&(t.vignette.style.opacity=e.rimDanger>.25?((e.rimDanger-.25)/.75).toFixed(2):"0"),t.prismBloom){const o=typeof e.chainBloom=="number"?Math.max(0,Math.min(1,e.chainBloom)):0,n=s?.38:0;t.prismBloom.style.opacity=Math.max(o,n).toFixed(2)}const a=e.actIndex??e.act.number;if(t.veilSlot){const o=`${e.mode}|${a}|${e.chamber.id}|${e.endlessWave}`;o!==this.lastEntryVeilKey&&(this.lastEntryVeilKey=o,t.veilSlot.innerHTML=this.buildEntryVeilMarkup(e))}if(t.chamberLabel){const o=st(e),n=e.dailyTwistLabel??St[a]??o.shortName,r=`${e.mode}|${a}|${e.chamber.chamberInAct}|${e.chamber.name}|${e.endlessWave}|${n}`;t.chamberLabel.dataset.key!==r&&(t.chamberLabel.dataset.key=r,e.mode==="endless"?t.chamberLabel.innerHTML=`WAVE ${e.endlessWave}<span class="hud-chamber-sub"> · ${D(o.worldName)}</span>`:e.mode==="daily"?t.chamberLabel.innerHTML=`DAILY<span class="hud-chamber-sub"> · ${D(n)}</span>`:t.chamberLabel.innerHTML=`ACT ${a}-${e.chamber.chamberInAct}<span class="hud-chamber-sub"> · ${D(e.chamber.name)}</span>`)}if(t.scoreValue&&(t.scoreValue.textContent=e.score.toLocaleString()),t.chainBadge){const o=e.cascadeMultiplier??e.multiplier,n=typeof o=="number"&&o>=2?Math.min(32,Math.round(o)):e.chain>=2?Math.pow(2,Math.min(5,e.chain-1)):1;if(n>=2){const r=String(n);t.chainBadge.style.display="inline-flex",t.chainBadge.dataset.mult!==r&&(t.chainBadge.dataset.mult=r,t.chainBadge.textContent=`×${n}`,t.chainBadge.classList.toggle("transcend",n>=8),t.chainBadge.classList.toggle("mythic",n>=16),t.chainBadge.classList.remove("pop"),t.chainBadge.offsetWidth,t.chainBadge.classList.add("pop"))}else t.chainBadge.dataset.mult="1",t.chainBadge.style.display="none"}if(t.reagentStrip){const o=e.activeSynergies&&e.activeSynergies.length>0?e.activeSynergies:ie(e.activeReagents).map(r=>r.name),n=`${e.activeReagents.join(",")}|${o.join(",")}`;if(t.reagentStrip.dataset.key!==n){t.reagentStrip.dataset.key=n;const r=o.map(h=>`<span class="hud-synergy-pip" title="Active Synergy">${ze}<span>${D(h)}</span></span>`).join(""),l=e.activeReagents.map(h=>{const c=_t(h);return`<span class="hud-reagent-chip" style="--chip-accent:${c.accentHex}">${bt(c.id,14,"hud-reagent-svg")}<span class="hud-reagent-chip-name">${D(c.name)}</span></span>`}).join("");t.reagentStrip.innerHTML=`${r}${l}`}}if(t.timerReadout&&(t.timerReadout.textContent=rn(e.timeRemaining)),t.resonanceFill){const o=Math.max(0,Math.min(1,i));t.resonanceFill.style.width=`${Math.round((s?1:o)*100)}%`}if(t.zoneBadge&&(t.zoneBadge.style.display=s?"inline-flex":"none"),t.rimPips){const o=Math.max(1,e.maxRimShields??3),n=typeof e.rimShields=="number"?Math.max(0,Math.min(o,e.rimShields)):Math.max(0,Math.min(o,Math.round(e.rimIntegrity*o))),r=`${n}/${o}`;if(t.rimPips.dataset.key!==r){t.rimPips.dataset.key=r,t.rimPips.classList.toggle("critical",n<=1);let l="";for(let h=0;h<o;h++)l+=`<span class="rim-pip ${h<n?"lit":"spent"}"></span>`;t.rimPips.innerHTML=l}}if(t.bossWrap&&t.bossName&&t.bossHpText&&t.bossFill&&t.bossPhase)if(e.boss){t.bossWrap.style.display="flex",t.bossName.textContent=e.boss.name;const o=Math.max(0,Math.min(100,e.boss.hp/Math.max(1,e.boss.maxHp)*100));if(t.bossHpText.textContent=`${Math.ceil(o)}%`,t.bossFill.style.width=`${o.toFixed(1)}%`,t.bossPhase.textContent=`PHASE ${e.boss.phase}/3 · ${e.boss.phaseLabel}`,t.bossPhaseSlot){const n=e.bossPhaseBanner?`banner|${e.bossPhaseBanner}`:e.boss.phase>=2?`phase|${e.boss.name}|${e.boss.phase}`:"";if(n&&n!==this.lastBossPhaseKey){this.lastBossPhaseKey=n;const r=e.boss.phase===3?"III":"II",l=e.bossPhaseBanner??`PHASE ${r} · ${e.boss.phaseLabel.toUpperCase()}`;t.bossPhaseSlot.innerHTML=`
              <div class="boss-phase-cinema-banner" aria-hidden="true">
                <span class="boss-phase-kicker">${D(e.boss.name.toUpperCase())}</span>
                <span class="boss-phase-headline">${D(l)}</span>
              </div>
            `}}}else t.bossWrap.style.display="none",this.lastBossPhaseKey&&(this.lastBossPhaseKey="",t.bossPhaseSlot&&(t.bossPhaseSlot.innerHTML=""));if(t.onboardingBanner&&t.onboardingIcon&&t.onboardingStep&&t.onboardingTitle&&t.onboardingHint)if(e.onboarding.active&&e.onboarding.step<4){t.onboardingBanner.style.display="grid";const o=String(e.onboarding.step);if(t.onboardingBanner.dataset.step!==o){t.onboardingBanner.dataset.step=o;const n=en[e.onboarding.step];t.onboardingIcon.innerHTML=n.icon,t.onboardingStep.textContent=n.badge,t.onboardingTitle.textContent=n.headline,t.onboardingHint.textContent=n.hint}if(t.onboardingProgress){const n=Math.max(0,Math.min(100,Math.round(e.onboarding.stepProgress*100)));t.onboardingProgress.style.width=`${n}%`}}else t.onboardingBanner.style.display="none";if(t.pearlRow){const o=`${e.pearls}/${e.maxPearls}/${Math.round(e.pearlCharge*20)}`;if(t.pearlRow.dataset.key!==o){t.pearlRow.dataset.key=o;let n="";for(let r=0;r<e.maxPearls;r++)if(r<e.pearls)n+='<div class="pearl-socket ready"><div class="pearl-orb ready"></div></div>';else if(r===e.pearls){const l=Math.round(e.pearlCharge*100);n+=`<div class="pearl-socket charging"><div class="pearl-orb"><div class="pearl-orb-charge" style="height:${l}%"></div></div></div>`}else n+='<div class="pearl-socket"><div class="pearl-orb empty"></div></div>';t.pearlRow.innerHTML=n,t.pearlCue&&(t.pearlCue.textContent=e.pearls>0?"TAP · PEARL":"CHARGING",t.pearlCue.classList.toggle("ready",e.pearls>0))}}}renderAtlas(e){const t=this.controller.getSave(),s=Object.values(t.chambers).reduce((c,u)=>c+(u?.stars??0),0),i=j.find(c=>c.id===this.selectedAtlasAct)??j[0],a=K.filter(c=>c.actId===i.id),o=this.controller.getDailyDateKey(),n=t.dailyRecords[o]??0,r=qe[i.id];this.controller.previewAct(i.number);const l=j.map(c=>{const u=c.id===i.id,f=qe[c.id];return`
        <button class="act-tab ${u?"active":""}" style="--act-accent:${f.accent};--world-grad:${f.swatchGradient}" data-act="${c.id}" aria-label="Act ${c.number}: ${f.worldName}">
          <span class="act-tab-swatch" aria-hidden="true"></span>
          <span class="act-tab-label"><span class="act-tab-roman">${f.roman}</span><span class="act-tab-world"> · ${f.shortName}</span></span>
        </button>
      `}).join(""),h=a.map(c=>{const u=t.chambers[c.id],f=this.controller.isChamberUnlocked(c),m=u?.stars??0,v=[1,2,3].map(p=>`<span class="${m>=p?"lit":""}">★</span>`).join(""),d=c.bossId?rt[c.bossId]:null;return`
          <button
            class="chamber-plate ${d?"boss-plate":""} ${f?"":"locked"}"
            style="--act-accent:${d?"#ff6f94":i.accentHex}"
            data-chamber="${c.id}"
            ${f?"":"disabled"}
          >
            <div class="chamber-sigil-well ${d?"boss":""}">
              ${Vo(c.frameShape,!!d)}
            </div>
            <div class="chamber-plate-body">
              <div class="chamber-plate-top">
                <span class="chamber-index">${d?`BOSS · ${c.index}`:`CH ${c.index} · ${c.frameShape.toUpperCase()}`}</span>
                <span class="star-row">${v}</span>
              </div>
              <div class="chamber-name">${D(c.name)}</div>
              <div class="chamber-desc">${D(c.subtitle.replace(/\s*—\s*([a-z])?/g,(p,y)=>y?`. ${y.toUpperCase()}`:". "))}</div>
              <div class="chamber-meta">
                <span class="tabular-num">${u?.bestScore?`BEST ${u.bestScore.toLocaleString()}`:`PAR ${c.parScore.toLocaleString()}`}</span>
                <span class="chamber-essence tabular-num">${f?`+${c.essenceReward} ESSENCE`:"LOCKED"}</span>
              </div>
            </div>
          </button>
        `}).join("");this.screenContainer.innerHTML=`
      <div class="overlay-backdrop atlas-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker tabular-num">FIVE WORLDS · ★ ${s} / 75</span>
              <h2 class="overlay-title">ACT ${r.roman} · ${D(r.worldName)}</h2>
            </div>
            <button class="pill-btn pill-secondary pill-compact" data-action="close">BACK</button>
          </div>

          <div class="act-tab-row" role="tablist" aria-label="Campaign Worlds">${l}</div>

          <div class="act-banner" style="--act-accent:${r.accent};--world-grad:${r.swatchGradient}">
            <span class="act-banner-sub">${D(r.subtitle)}</span>
            <span class="act-banner-twist">${D(r.mechanicBadge)}</span>
          </div>

          <div class="overlay-scroll">
            <div class="chamber-grid">${h}</div>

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
    `,this.bindAction("close",()=>this.controller.closeOverlay()),this.bindAction("atlas-endless",()=>this.controller.startEndless()),this.bindAction("atlas-daily",()=>this.controller.startDaily()),this.screenContainer.querySelectorAll("[data-act]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.act;u&&(this.selectedAtlasAct=u,this.renderAtlas(e))})}),this.screenContainer.querySelectorAll("[data-chamber]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.chamber;u&&this.controller.startCampaignChamber(u)})})}renderReagentDraft(e){const t=e.draftChoices.map(i=>{const a=_t(i),o=ds[a.id],n=a.rarity.toUpperCase(),r=o?.badge??a.tag.toUpperCase(),l=o?.copy??a.summary,h=sn(a.id,e.activeReagents),c=!h&&r.toUpperCase()!==n;return`
          <button class="specimen-plate rarity-${a.rarity} ${h?"has-synergy":""}" style="--accent:${a.accentHex}" data-reagent="${a.id}">
            ${h?'<span class="specimen-synergy-sheen" aria-hidden="true"></span>':""}
            <span class="specimen-corner tl" aria-hidden="true"></span>
            <span class="specimen-corner br" aria-hidden="true"></span>
            <div class="specimen-lens">
              ${bt(a.id,30)}
            </div>
            <div class="specimen-body">
              <div class="specimen-badge-row">
                <span class="specimen-hero-badge"><span class="specimen-dot" aria-hidden="true"></span>${D(r)}</span>
                ${h?`<span class="specimen-synergy-tag">SYNERGY · ${h}</span>`:""}
                ${c?`<span class="specimen-rarity">${n}</span>`:""}
              </div>
              <div class="specimen-name">${D(a.name)}</div>
              <div class="specimen-copy">${D(l)}</div>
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
    `,this.screenContainer.querySelectorAll("[data-reagent]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.reagent;a&&this.controller.pickReagent(a)})})}renderCodex(){const e=Object.values(rt).map(i=>`
          <div class="codex-entry codex-boss-entry" style="--accent:#ff6f94">
            <div class="codex-sigil-badge boss">${qo(i.id,24)}</div>
            <div class="codex-entry-body">
              <div class="codex-entry-head">
                <span>${D(i.name)}</span>
                <span class="codex-entry-tag tabular-num">${i.maxHp} HP</span>
              </div>
              <div class="codex-entry-desc">${i.phases.map(a=>a.label).join(" → ")}</div>
            </div>
          </div>
        `).join(""),t=Te.map(i=>{const a=ds[i.id];return`
        <div class="codex-entry" style="--accent:${i.accentHex}">
          <div class="codex-sigil-badge">${bt(i.id,22)}</div>
          <div class="codex-entry-body">
            <div class="codex-entry-head">
              <span>${D(i.name)}</span>
              <span class="codex-entry-tag" style="color:${i.accentHex}">${D(a?.badge??i.tag)}</span>
            </div>
            <div class="codex-entry-desc">${D(a?.copy??i.summary)}</div>
          </div>
        </div>
      `}).join(""),s=j.map(i=>{const a=qe[i.id];return`
        <div class="codex-world-card" style="--act-accent:${a.accent};--world-grad:${a.swatchGradient}">
          <span class="codex-world-swatch" aria-hidden="true"></span>
          <div class="codex-world-body">
            <div class="codex-world-head">
              <span class="codex-world-name">ACT ${a.roman} · ${D(a.worldName)}</span>
              <span class="codex-world-badge">${D(a.mechanicBadge)}</span>
            </div>
            <div class="codex-world-desc">${D(a.shortMechanic)}</div>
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
                <div class="gesture-diagram-open">${Ko}</div>
                <div class="gesture-head-row">${Et}<h3>01 · DRAG TO TRAP</h3></div>
                <p>Plow a Gold wave ahead while draining a dark trap behind.</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-open">${jo}</div>
                <div class="gesture-head-row">${It}<h3>02 · SLASH TO SEAL</h3></div>
                <p>Swipe across any open hole. Late seals trigger Clutch Waves.</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-open">${Yo}</div>
                <div class="gesture-head-row">${Lt}<h3>03 · TAP TO HEAL</h3></div>
                <p>Tap anywhere to fire a Pearl wave and heal thin film.</p>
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
    `,this.bindAction("close",()=>this.controller.closeOverlay())}renderAtelier(){const e=this.controller.getSave(),t=this.controller.getActiveAtelierThemeId(),s=ee[t],i=e.unlockedThemes.includes(s.id),a=e.activeTheme===s.id,o=e.essences>=s.unlockCost,n=a?"EQUIPPED":i?"EQUIP":o?`UNLOCK · ${s.unlockCost}`:`NEEDS ${s.unlockCost}`,r=Object.values(ee).map(l=>{const h=l.id===s.id,c=e.activeTheme===l.id,u=e.unlockedThemes.includes(l.id),f=c?`<span class="swatch-badge equipped" aria-label="Equipped">${Oo}</span>`:u?"":'<span class="swatch-badge locked" aria-label="Locked"><svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.2"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';return`
          <button
            class="atelier-swatch-tab ${h?"selected":""} ${c?"equipped":""}"
            style="--swatch-color:${l.bezelColor};--swatch-glow:${l.rimLightColor}"
            data-theme-preview="${l.id}"
          >
            <span class="atelier-swatch-orb swatch-${l.id}">
              ${f}
            </span>
            <span class="atelier-swatch-label">${Bo[l.id]}</span>
          </button>
        `}).join("");this.screenContainer.innerHTML=`
      <div class="atelier-stage">
        <div class="atelier-topbar">
          <div class="atelier-top-left">
            <h2 class="atelier-title">THEMES</h2>
            <span class="atelier-essence tabular-num">${ze}${e.essences.toLocaleString()}</span>
          </div>
          <div class="utility-row">
            ${window.NewtonAndroid?.openLiveWallpaperPicker?'<button class="pill-btn hero-primary pill-compact" data-action="android-wallpaper">WALLPAPER</button>':""}
            <button class="pill-btn pill-secondary pill-compact" data-action="close">DONE</button>
          </div>
        </div>

        <div class="atelier-showcase-window" aria-hidden="true"></div>

        <div class="atelier-bottom-dock" style="--bezel:${s.bezelColor}">
          <div class="atelier-swatch-strip" role="tablist" aria-label="Optical Frame Themes">
            ${r}
          </div>
          <div class="atelier-active-bar">
            <div class="atelier-active-info">
              <div class="atelier-active-name">${D(s.name)}</div>
              <div class="atelier-active-tagline">${D(an[s.id]??s.tagline)}</div>
            </div>
            <button
              class="${a||!i&&!o?"pill-btn pill-secondary atelier-cta-btn":"aperture-play-btn aperture-compact atelier-cta-btn"}"
              data-theme-select="${s.id}"
              ${a||!i&&!o?"disabled":""}
            >
              ${a||!i&&!o?n:`<span class="aperture-play-sheen" aria-hidden="true"></span><span class="aperture-play-label">${n}</span>`}
            </button>
          </div>
        </div>
      </div>
    `,this.bindAction("close",()=>this.controller.closeOverlay()),this.bindAction("android-wallpaper",()=>{const l=window.NewtonAndroid;l?.syncWallpaperTheme?.(s.id),l?.openLiveWallpaperPicker?.()}),this.screenContainer.querySelectorAll("[data-theme-preview]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.themePreview;h&&this.controller.previewTheme(h)})}),this.screenContainer.querySelectorAll("[data-theme-select]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.themeSelect;h&&(this.controller.selectTheme(h),this.renderAtelier())})})}renderSettings(e){const t=this.controller.getSave(),i=["auto","ultra","high","medium","low"].map(o=>`<button class="tier-btn ${t.qualityPreference===o?"active":""}" data-tier="${o}">${on[o]}</button>`).join(""),a=t.qualityPreference==="auto"?`AUTO (${e.qualityTier.toUpperCase()})`:t.qualityPreference.toUpperCase();this.screenContainer.innerHTML=`
      <div class="overlay-backdrop settings-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker tabular-num">SYSTEM · ${e.fps} FPS · ${a}</span>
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
                <div class="tier-segmented" role="radiogroup" aria-label="Graphics Quality">${i}</div>

                <div class="settings-actions-row">
                  <button class="pill-btn pill-secondary pill-compact" data-action="toggle-haptics">
                    HAPTICS · ${t.hapticsEnabled?"ON":"OFF"}
                  </button>
                  <button class="pill-btn pill-secondary pill-compact" data-action="reset-tutorial">
                    ${t.onboardingCompleted?"REPLAY TUTORIAL":"TUTORIAL READY"}
                  </button>
                </div>

                <div class="settings-update-block">
                  <button class="pill-btn pill-secondary pill-compact" data-action="settings-updates">CHECK FOR UPDATES</button>
                  <div class="update-whisper settings-whisper" data-role="update-whisper">${D(this.updateStatusText)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.bindAction("close",()=>this.controller.closeOverlay()),this.bindAction("settings-mute",()=>{this.controller.updateAudioSettings({muted:!this.controller.getSave().audio.muted}),this.renderSettings(this.controller.getHud())}),this.bindAction("toggle-haptics",()=>{this.controller.setHapticsEnabled(!this.controller.getSave().hapticsEnabled),this.renderSettings(this.controller.getHud())}),this.bindAction("reset-tutorial",()=>{this.controller.resetOnboarding(),this.renderSettings(this.controller.getHud())}),this.bindAction("settings-updates",()=>{this.runUpdateCheck()}),this.screenContainer.querySelectorAll("input[data-audio-key]").forEach(o=>{o.addEventListener("input",()=>{const n=o.dataset.audioKey,r=parseFloat(o.value),l=o.parentElement?.querySelector("[data-val]");l&&(l.textContent=`${Math.round(r*100)}%`),this.controller.updateAudioSettings({[n]:r})})}),this.screenContainer.querySelectorAll("[data-tier]").forEach(o=>{o.addEventListener("click",()=>{const n=o.dataset.tier;n&&(this.controller.setQualityPreference(n),this.renderSettings(this.controller.getHud()))})})}renderSlider(e,t,s){return`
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
          <div class="ceremony-kicker">ACT ${e.act.number}-${e.chamber.chamberInAct} · ${D(e.chamber.name)}</div>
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
    `,this.bindAction("resume",()=>this.controller.resume()),this.bindAction("restart",()=>this.controller.restartChamber()),this.bindAction("codex",()=>this.controller.openCodex()),this.bindAction("settings",()=>this.controller.openSettings()),this.bindAction("title",()=>this.controller.returnToTitle())}renderVictory(e){const t=st(e),s=e.actIndex??e.act.number,i=e.dailyTwistLabel??St[s]??t.shortName,a=[1,2,3].map(p=>`<span class="ceremony-star-slot ${e.earnedStars>=p?"earned":""}">${Go}</span>`).join(""),o=e.mode==="campaign"&&e.chamber.index>=K.length,n=e.mode==="endless"?"NEXT WAVE":e.mode==="daily"?"DONE":o?"PLAY ENDLESS":e.chamber.chamberInAct<5?"DRAFT REAGENT":"NEXT WORLD",r=e.mode==="endless"?'<button class="pill-btn pill-secondary" data-action="title">TITLE</button>':'<button class="pill-btn pill-secondary" data-action="atlas">CHAMBERS</button>',l=e.bestChainInRun>0?`×${Math.pow(2,Math.min(5,e.bestChainInRun-1))}`:"×1",h=e.clutchWelds??e.clutchWeldsTotal,c=typeof h=="number",u=c?"CLUTCH":"SHREDS",f=c?`${h}`:`${e.shredsTotal}`,m=e.activeSynergies&&e.activeSynergies.length>0?e.activeSynergies:ie(e.activeReagents).map(p=>p.name),v=m.length>0?`<div class="ceremony-synergy-row">${m.map(p=>`<span class="hud-synergy-pip">${ze}<span>${D(p)}</span></span>`).join("")}</div>`:"",d=e.mode==="daily"?e.dailyNewBest?`DAILY · ${i} · NEW BEST`:e.dailyBestScore?`DAILY · ${i} · BEST ${e.dailyBestScore.toLocaleString()}`:`DAILY · ${i} · ${t.worldName}`:`${t.worldName} · ${e.chamber.name}`;this.screenContainer.innerHTML=`
      <div class="overlay-backdrop victory-backdrop">
        <div class="ceremony-stage" style="--world-grad:${t.swatchGradient};--world-accent:${t.accent}">
          <div class="ceremony-kicker">${D(d)}</div>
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
              <span class="ribbon-stat-val tabular-num">${f}</span>
              <span class="ribbon-stat-label">${u}</span>
            </div>
          </div>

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
    `,this.bindAction("victory-next",()=>{o?this.controller.startEndless():this.controller.advanceFromVictory()}),this.bindAction("restart",()=>this.controller.restartChamber()),this.bindAction("atlas",()=>this.controller.openAtlas()),this.bindAction("title",()=>this.controller.returnToTitle())}renderDefeat(e){const t=st(e),s=e.bestChainInRun>0?`×${Math.pow(2,Math.min(5,e.bestChainInRun-1))}`:"×1",i=e.activeSynergies&&e.activeSynergies.length>0?e.activeSynergies:ie(e.activeReagents).map(o=>o.name),a=i.length>0?`<div class="ceremony-synergy-row">${i.map(o=>`<span class="hud-synergy-pip">${ze}<span>${D(o)}</span></span>`).join("")}</div>`:"";this.screenContainer.innerHTML=`
      <div class="overlay-backdrop ceremony-backdrop defeat-backdrop">
        <div class="ceremony-stage ceremony-defeat" style="--world-grad:${t.swatchGradient}">
          <div class="ceremony-kicker defeat-kicker">${D(`${t.worldName} · ${e.chamber.name}`)}</div>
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
    `,this.bindAction("retry",()=>this.controller.restartChamber()),this.bindAction("atlas",()=>this.controller.openAtlas()),this.bindAction("title",()=>this.controller.returnToTitle())}bindAction(e,t){const s=this.screenContainer.querySelector(`[data-action="${e}"]`);s&&s.addEventListener("click",t)}dispose(){this.titleTouchCleanup&&(this.titleTouchCleanup(),this.titleTouchCleanup=null),this.unsubscribe&&(this.unsubscribe(),this.unsubscribe=null)}}async function cn(){const g=document.getElementById("webgl-mount"),e=document.getElementById("ui-layer");if(!g||!e)throw new Error("Missing #webgl-mount or #ui-layer container in index.html");const t=new Do,s=new q,i=new Fi(t,s,g);await i.start();const a=new ln(e,i),o=()=>{t.resize(window.innerWidth,window.innerHeight)};window.addEventListener("resize",o),o(),window.addEventListener("gesturestart",l=>{l.preventDefault()},{passive:!1}),"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});let n=performance.now();const r=l=>{const h=Math.min(.05,Math.max(.001,(l-n)/1e3));n=l,i.stepFrame(h),a.updateCalloutsOverlay(),requestAnimationFrame(r)};requestAnimationFrame(r)}cn();
