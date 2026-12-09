importScripts("https://storage.googleapis.com/workbox-cdn/releases/6.2.0/workbox-sw.js");

const {registerRoute, setCatchHandler} = workbox.routing;
const {CacheFirst, NetworkFirst, StaleWhileRevalidate} = workbox.strategies;
const {CacheableResponsePlugin} = workbox.cacheableResponse;
const {ExpirationPlugin} = workbox.expiration;
const {PrecacheController, PrecacheRoute, cleanupOutdatedCaches} = workbox.precaching;

self.skipWaiting();
workbox.core.clientsClaim();

const DAY = 24 * 60 * 60; // in seconds
const precache = new PrecacheController();
precache.addToCacheList([{"url":"Advanced-options-DxeUOEDW.js","revision":"c690a202"},{"url":"Assistant-EyBgn0Wh.js","revision":"0718772c"},{"url":"Battle-Simulator-i-FHamqd.js","revision":"91b73757"},{"url":"Changelog-CsgDNQIN.js","revision":"fe936f79"},{"url":"Chronicle-BvRaB1Iz.js","revision":"65377401"},{"url":"Coastline-Editor-Bm7KFlWw.js","revision":"974602d0"},{"url":"Culture-sets-oduH_LM7.js","revision":"064f8faa"},{"url":"Culture-types-7rOSwQCu.js","revision":"9e7c81d9"},{"url":"Data-import-BS4L0z5R.js","revision":"42b1cf01"},{"url":"Dependencies-CNvYzxcl.js","revision":"b42a8bc5"},{"url":"Development-BN-b-y2l.js","revision":"ee55bc15"},{"url":"Dropbox-sdk.min-UGaBgXJl.js","revision":"662a9b2a"},{"url":"Economy-CnoDJDYl.js","revision":"19d89eda"},{"url":"Emblems-CwG4W3zg.js","revision":"d09743e1"},{"url":"GIS-data-export-BC98XCp8.js","revision":"a0decc22"},{"url":"Geographical-Features-Overview-CdHvki_h.js","revision":"81fba08e"},{"url":"Goods-spread-functions-CsPG_hhz.js","revision":"264f297b"},{"url":"Heightmap-customization-X4HE1tRU.js","revision":"c28b525c"},{"url":"Heightmap-image-overlay-DrFCjdsw.js","revision":"7d01eb38"},{"url":"Heightmap-template-editor-Dy3ZRcdZ.js","revision":"1fd8642f"},{"url":"Home-BX1PZHZx.js","revision":"b0d00169"},{"url":"Hotkeys-BR6peWmv.js","revision":"38155e9f"},{"url":"Icons-BkM6eRZn.js","revision":"bf9cb478"},{"url":"Install-with-Nix-DyyKMmMl.js","revision":"2a9164a2"},{"url":"Journeys-CYRbQVdj.js","revision":"623b0f17"},{"url":"Knowledge Base-DnfJUcEc.js","revision":"488d55de"},{"url":"Map-embellishments-Ds6n3Van.js","revision":"fa7c2f5e"},{"url":"Markers-PNqdas2L.js","revision":"bbb34abc"},{"url":"Military-Forces-DaSHZxiS.js","revision":"24d067d1"},{"url":"Names-D300BMUI.js","revision":"8369baaa"},{"url":"Ollama-text-generation-DP-WeU7w.js","revision":"b66b6c62"},{"url":"Omnibar-xZanHWOb.js","revision":"66fbe327"},{"url":"Performance-settings-DguNxvMG.js","revision":"5190a498"},{"url":"Policy-CQh8hApH.js","revision":"370f3c8f"},{"url":"Q_A-cMf8M3Gq.js","revision":"3edca12e"},{"url":"Quick-Start-Tutorial-BrewJwqQ.js","revision":"6a4e65e8"},{"url":"Reporting-bugs-and-ideas-CJDEmQvV.js","revision":"205507ae"},{"url":"River-Editor-DOlQCgfO.js","revision":"668a799d"},{"url":"Run-FMG-locally-DCjn9mNi.js","revision":"0677e9d0"},{"url":"Scale-and-distance-asbAKBP5.js","revision":"bd902a4f"},{"url":"URL-parameters-Bbj7Po6E.js","revision":"69bcd904"},{"url":"User-Interface-BBvNuQjL.js","revision":"adde9fe4"},{"url":"Working-offline-BjcPaP9y.js","revision":"0f8eb060"},{"url":"Wrap-Tool-CvixOv1C.js","revision":"db37eaea"},{"url":"_Footer-CoCNk46l.js","revision":"6bcf9a6f"},{"url":"added-labels-kKCJicDX.js","revision":"b7624a87"},{"url":"af-B0mdRbfU.js","revision":"ebd8e9fb"},{"url":"ai-generator-O9ALjmps.js","revision":"a7e87a18"},{"url":"amazigh-c2ePpwi2.js","revision":"b91f4956"},{"url":"annex-mode-GS_pRHwi.js","revision":"317fcb3c"},{"url":"app-B8v9Fyp6.css","revision":"17ca3696"},{"url":"app-BP68WbDn.js","revision":"a3a0ea0e"},{"url":"app-offer-BO-vz-kk.js","revision":"54bc6a84"},{"url":"arabic-_qk2vfJW.js","revision":"5559882f"},{"url":"arachnid-CH_Qq1Ln.js","revision":"f75501b9"},{"url":"armenian-DAihfwDo.js","revision":"3ce336c1"},{"url":"assistant-3dwCYLgw.js","revision":"39145ab9"},{"url":"auralis.html","revision":"ad730a6c"},{"url":"auto-update-t7p5P8uo.js","revision":"f9bd0bf0"},{"url":"axis-ChvWZg1j.js","revision":"6100f9ad"},{"url":"basque-BL33kQf_.js","revision":"665b12c5"},{"url":"battle-screen-DQRjs7mU.js","revision":"12179f48"},{"url":"battle-site-nmZlViXS.js","revision":"cc5fa18d"},{"url":"be-WwqaJlNy.js","revision":"f5dcf430"},{"url":"bg-x48OQC7t.js","revision":"abd8830f"},{"url":"biomes-editor-5eoD2JL0.js","revision":"04bd309b"},{"url":"biomes-generator-hy93iwtX.js","revision":"b8d38e5a"},{"url":"bn-DthxJa1Z.js","revision":"4529f4c1"},{"url":"browser-saves-BTPJiafo.js","revision":"01890381"},{"url":"brush-circle-DfO9BTcP.js","revision":"b317355c"},{"url":"brush-utils-B5xtY9tr.js","revision":"da893237"},{"url":"burg-creator-CPlgeNOo.js","revision":"2003fed0"},{"url":"burg-economy-overview-BC-lOPUw.js","revision":"58dda686"},{"url":"burg-editor-CWEHXEL1.js","revision":"462f2339"},{"url":"burg-group-editor-BL2o6Loo.js","revision":"3b15ffcc"},{"url":"burgs-overview-BXnP2_Nd.js","revision":"b85b2e70"},{"url":"cantonese-Bq1aM6JU.js","revision":"920bb49b"},{"url":"canvas-B492iU9F.js","revision":"3960bc54"},{"url":"castillian-BwhjOxFc.js","revision":"f2551a83"},{"url":"celestial-t8rfiTuy.js","revision":"86222fa7"},{"url":"cell-info-BielEGxe.js","revision":"49d59846"},{"url":"charges-XaoNl-VI.js","revision":"70b970c3"},{"url":"charts-overview-Dy4IKnWh.js","revision":"dba062a9"},{"url":"chinese-DocAyhvZ.js","revision":"f4c2fc20"},{"url":"chronicle-CqHuYgVh.js","revision":"469556c3"},{"url":"chronicle-record-editor-CHaGDoUG.js","revision":"f4e8104b"},{"url":"cloud-Ch1AHRo3.js","revision":"6ffbddcc"},{"url":"coastline-editor-MMHt0zPN.js","revision":"8887b439"},{"url":"color-picker-B9d7r3Xi.js","revision":"e69ed82d"},{"url":"color-utils-FfZ2RT_a.js","revision":"c2bd3e1a"},{"url":"compare-prices-Dtm0Bsy6.js","revision":"ac92e321"},{"url":"configuration-B0gI0wBd.js","revision":"b6d39c04"},{"url":"connection-_HEtyO8l.js","revision":"8f0014ea"},{"url":"constant-CUk6ox2a.js","revision":"1abf13b6"},{"url":"context-menu-CY82VxLr.js","revision":"5c314160"},{"url":"control-points-CvufrJx-.js","revision":"fd8c279d"},{"url":"controllers-UurphcqG.js","revision":"6f5099e6"},{"url":"controls-U029s-eT.js","revision":"9bfe0c54"},{"url":"cs-htmWZ3kH.js","revision":"e6a00e03"},{"url":"csv-DbPMfGxJ.js","revision":"5df51a2c"},{"url":"csv-upload-Cp8oE00a.js","revision":"32da1692"},{"url":"cultures-editor-DqGl9jTk.js","revision":"9bc060d8"},{"url":"da-BFIexOcx.js","revision":"21c8bfbd"},{"url":"dark-elven-C8CIGdUc.js","revision":"f2a097c7"},{"url":"data-model-BpENbEbv.js","revision":"1458dc29"},{"url":"de-B4V68dJa.js","revision":"696a8950"},{"url":"development-editor-D7I1PXpU.js","revision":"aaa8cc39"},{"url":"development-overlay-Dhhrdr4P.js","revision":"50193299"},{"url":"development-view-Cu41IYgn.js","revision":"074e4938"},{"url":"dialog-CgFQyQJQ.js","revision":"d5db8f41"},{"url":"diplomacy-DtBUoeZ0.js","revision":"00ab1b57"},{"url":"diplomacy-editor-yeAS8mUF.js","revision":"f5cfd9f2"},{"url":"diplomacy-overview-BgI_rjYH.js","revision":"ac534c2a"},{"url":"divisions-yddbEqou.js","revision":"c211cf51"},{"url":"dothraki-DXp_MqGh.js","revision":"68158dd5"},{"url":"dovahzul-ZZRJF9Jb.js","revision":"d450175a"},{"url":"drag-DBsoJCzI.js","revision":"3699a3c8"},{"url":"draw-heightmap-DrqzHENj.js","revision":"579bb943"},{"url":"drawability-CwBddnzT.js","revision":"28659ee7"},{"url":"dropbox.html","revision":"f77bfd7c"},{"url":"dutch-CT0ZZ0qs.js","revision":"36653e6b"},{"url":"dwarven-BT3kr8Tc.js","revision":"695ed1a0"},{"url":"economy-overview-zX6PdWAl.js","revision":"232b7474"},{"url":"economy-view-rn086QS-.js","revision":"16742905"},{"url":"effects-T1tOcG4v.js","revision":"051be057"},{"url":"egyptian-DmQGSTN6.js","revision":"ffaa3229"},{"url":"el-D-qfpFen.js","revision":"3c2c15a4"},{"url":"elevation-profile-CRorIpOo.js","revision":"f528b2f8"},{"url":"emblem-image-Dndcuxui.js","revision":"616a4c4a"},{"url":"emblems-editor-DglU4n2K.js","revision":"581a12f5"},{"url":"english-am4XVhGu.js","revision":"dab1b4fd"},{"url":"environment-BDBII_BV.js","revision":"b689f5f0"},{"url":"eras-editor-G0b86bVN.js","revision":"f806fd62"},{"url":"es-BjLVLrRh.js","revision":"d8b4a958"},{"url":"ethiopic-BOKJr-7v.js","revision":"2649aec7"},{"url":"export-BCTMAyBH.js","revision":"9ac49787"},{"url":"export-json-mWZYnDtl.js","revision":"264a6678"},{"url":"features-overview-LsfNHID8.js","revision":"b9803c43"},{"url":"file-name-B95gRTjS.js","revision":"b656d430"},{"url":"finnic-DEqUWNyf.js","revision":"8a759fe2"},{"url":"fonts-LGSntSBx.js","revision":"6ee264bf"},{"url":"fr-DCT4As_l.js","revision":"65d28cb5"},{"url":"french-uYnEWd5J.js","revision":"df9d538b"},{"url":"gaelic-xbI4A4HB.js","revision":"411717b2"},{"url":"gaulish-CVAUI7B9.js","revision":"d311797c"},{"url":"georgian-nqDdSGPc.js","revision":"653396a5"},{"url":"german-DqXUUn2s.js","revision":"30651d9b"},{"url":"giant-DqZg2H_y.js","revision":"270403fe"},{"url":"gifenc-DhA5Jr1n.js","revision":"63236564"},{"url":"gnome-ChitPYo2.js","revision":"3b9fde00"},{"url":"goblin-Or2MnIUt.js","revision":"13b400a2"},{"url":"good-editor-DZ6BN6dr.js","revision":"69d9ddb5"},{"url":"goods-distribution-editor-BIZWLvXO.js","revision":"b325ba97"},{"url":"goods-editor-DpdSyiTS.js","revision":"eaf146d8"},{"url":"gothic-xWttlWi0.js","revision":"95a2c0d6"},{"url":"graph-override-HNTLrMZA.js","revision":"4213311a"},{"url":"greek-9WjB2XFM.js","revision":"e336521f"},{"url":"halfling-C3kHGh9U.js","revision":"2d137b42"},{"url":"hawaiian-C6BMCrKP.js","revision":"47c43ebe"},{"url":"header-BbMfhoGr.jpg","revision":"d1d09829"},{"url":"heightmap-editor-CUz-Fya5.js","revision":"c72185cd"},{"url":"heightmap-generator-S8c-H83s.js","revision":"d788b88b"},{"url":"heightmap-selection-CGI54N0v.js","revision":"a9b75d93"},{"url":"heightmaps/africa-centric.png","revision":"5983b84f"},{"url":"heightmaps/arabia.png","revision":"60e4b200"},{"url":"heightmaps/atlantics.png","revision":"297ee191"},{"url":"heightmaps/britain.png","revision":"184d3e92"},{"url":"heightmaps/caribbean.png","revision":"e3a7f190"},{"url":"heightmaps/east-asia.png","revision":"7a7cc7e1"},{"url":"heightmaps/eurasia.png","revision":"b39d203b"},{"url":"heightmaps/europe-accented.png","revision":"e83ef22a"},{"url":"heightmaps/europe-and-central-asia.png","revision":"a78319b6"},{"url":"heightmaps/europe-central.png","revision":"28f7f5f5"},{"url":"heightmaps/europe-north.png","revision":"5c75687a"},{"url":"heightmaps/europe.png","revision":"7f7debbe"},{"url":"heightmaps/greenland.png","revision":"403c79ec"},{"url":"heightmaps/hellenica.png","revision":"a26c47fe"},{"url":"heightmaps/iceland.png","revision":"9e6b3932"},{"url":"heightmaps/import-rules.txt","revision":"717d7d5b"},{"url":"heightmaps/indian-ocean.png","revision":"0fde55cb"},{"url":"heightmaps/mediterranean-sea.png","revision":"da56ae5f"},{"url":"heightmaps/middle-east.png","revision":"f7764042"},{"url":"heightmaps/north-america.png","revision":"a34787a2"},{"url":"heightmaps/us-centric.png","revision":"8f491da6"},{"url":"heightmaps/us-mainland.png","revision":"4d5b9521"},{"url":"heightmaps/world-from-pacific.png","revision":"64a9b798"},{"url":"heightmaps/world.png","revision":"71e82ef4"},{"url":"hi-i-duXzFf.js","revision":"40fe2d1e"},{"url":"hierarchy-tree-DGMV9gpW.js","revision":"85ccb49b"},{"url":"highlight-B52uJQc8.js","revision":"a07034f8"},{"url":"highlighting-BiZ58ixN.js","revision":"4d121525"},{"url":"hindustani-DLk4vBWU.js","revision":"71945cb9"},{"url":"hu-DibUPmq5.js","revision":"aa93f1e6"},{"url":"human-generic-BsLZEjTk.js","revision":"46e3e810"},{"url":"hungarian-BbhjvegS.js","revision":"588cffdf"},{"url":"ice-editor-ONvUVYjW.js","revision":"86ba834d"},{"url":"ice-generator-DkNGgA2u.js","revision":"40d3930a"},{"url":"icon-picker-CIMI-kSc.js","revision":"c2951f85"},{"url":"icons-archive-BiKnQucW.js","revision":"81dec188"},{"url":"icons-burgs-atlas-DLO2mD1F.js","revision":"a20352a1"},{"url":"icons-burgs-illustrated-Bn2vbxRI.js","revision":"e86821fd"},{"url":"icons-burgs-watabou-BOBteazN.js","revision":"507026df"},{"url":"icons-charges-agriculture-BkSBg_f6.js","revision":"19f0d99f"},{"url":"icons-charges-architecture-B6c1gnbZ.js","revision":"0777f472"},{"url":"icons-charges-arms-MHy39wx7.js","revision":"f08258d1"},{"url":"icons-charges-beastHeads-nljepei1.js","revision":"0ea79c2c"},{"url":"icons-charges-beasts-BJIBbmh6.js","revision":"dd66b3a1"},{"url":"icons-charges-birds-BR1O6XNf.js","revision":"2d1a4c38"},{"url":"icons-charges-bodyparts-Bek01AVe.js","revision":"904e8f73"},{"url":"icons-charges-bugs-wwzDs9Zt.js","revision":"10044536"},{"url":"icons-charges-conventional-B1h0IKUV.js","revision":"4f7f02bd"},{"url":"icons-charges-crosses-DvoLrs4k.js","revision":"74995521"},{"url":"icons-charges-fantastic-CPjyu_wB.js","revision":"977b3991"},{"url":"icons-charges-fishes-i_9RlJZd.js","revision":"93f208a7"},{"url":"icons-charges-miscellaneous-aiWaz9Fc.js","revision":"0f6c6f47"},{"url":"icons-charges-molluscs-C1P6pZ7O.js","revision":"eb03a9e9"},{"url":"icons-charges-ornaments-BIVHdTrq.js","revision":"a0b6e89f"},{"url":"icons-charges-people-CCNS8tEr.js","revision":"2a6917cf"},{"url":"icons-charges-plants-COpZoa6_.js","revision":"69a07de3"},{"url":"icons-charges-reptiles-BuoBB69G.js","revision":"dbb20fff"},{"url":"icons-charges-seafaring-BeYFjgok.js","revision":"ee8f3c0f"},{"url":"icons-charges-tools-D6ZR0Kb1.js","revision":"5e3b0920"},{"url":"icons-goods-BaT7RnvY.js","revision":"8859bbc5"},{"url":"icons-ports-C3vqFXcU.js","revision":"5e981a40"},{"url":"icons-relief-colored-Buf_LRYD.js","revision":"26502bc4"},{"url":"icons-relief-gray-DOBSOXRD.js","revision":"bb498b0d"},{"url":"icons-relief-illustrated-Cgy8warU.js","revision":"87f49af5"},{"url":"icons-relief-simple-Z6-zpwYe.js","revision":"fc9df39d"},{"url":"icons-relief-stickers-DJ9Ev8_D.js","revision":"97c104c2"},{"url":"id-DJzasgNv.js","revision":"02c0a807"},{"url":"images/Discord.png","revision":"c286fac8"},{"url":"images/Facebook.png","revision":"d8f6fd63"},{"url":"images/Pinterest.png","revision":"8180482a"},{"url":"images/Reddit.png","revision":"1d9fb4c9"},{"url":"images/Twitter.png","revision":"3d4be405"},{"url":"images/icons/favicon-16x16.png","revision":"ef1dc52c"},{"url":"images/icons/favicon-32x32.png","revision":"85b2ed24"},{"url":"images/icons/icon_x512.png","revision":"96db41ec"},{"url":"images/icons/maskable_icon_x128.png","revision":"43deca06"},{"url":"images/icons/maskable_icon_x192.png","revision":"8df7457d"},{"url":"images/icons/maskable_icon_x384.png","revision":"29269c99"},{"url":"images/icons/maskable_icon_x512.png","revision":"a4549048"},{"url":"images/kiwiroo.png","revision":"61f54115"},{"url":"images/markers/ship.svg","revision":"2ab0488f"},{"url":"images/markers/wagon.svg","revision":"b886e64e"},{"url":"images/pattern1.png","revision":"5bed361c"},{"url":"images/pattern2.png","revision":"f0940ccd"},{"url":"images/pattern3.png","revision":"e17a59c5"},{"url":"images/pattern4.png","revision":"4c29905f"},{"url":"images/pattern5.png","revision":"27767e4b"},{"url":"images/pattern6.png","revision":"54e9be30"},{"url":"images/preview.png","revision":"d30e01fe"},{"url":"images/style-presets/ancient.avif","revision":"1f8ce67c"},{"url":"images/style-presets/atlas.avif","revision":"8c4871c4"},{"url":"images/style-presets/cinderwood.avif","revision":"c24dd37c"},{"url":"images/style-presets/clean.avif","revision":"c4cccc45"},{"url":"images/style-presets/cyberpunk.avif","revision":"48b0c56e"},{"url":"images/style-presets/darkSeas.avif","revision":"44b7954c"},{"url":"images/style-presets/default.avif","revision":"347a7e43"},{"url":"images/style-presets/frostbite.avif","revision":"bbbbaeef"},{"url":"images/style-presets/gloom.avif","revision":"0ab45eb3"},{"url":"images/style-presets/ink.avif","revision":"b622b205"},{"url":"images/style-presets/light.avif","revision":"7196d45a"},{"url":"images/style-presets/monochrome.avif","revision":"39b3cdd1"},{"url":"images/style-presets/night.avif","revision":"8d13e517"},{"url":"images/style-presets/pale.avif","revision":"6827632a"},{"url":"images/style-presets/watercolor.avif","revision":"e0c90db2"},{"url":"images/textures/antique-big.jpg","revision":"e018ce4b"},{"url":"images/textures/antique-small.jpg","revision":"18ebde80"},{"url":"images/textures/folded-paper-big.jpg","revision":"eb156d1b"},{"url":"images/textures/folded-paper-small.jpg","revision":"d4588330"},{"url":"images/textures/gray-paper.jpg","revision":"79d3e355"},{"url":"images/textures/iran-small.jpg","revision":"7a2c9c37"},{"url":"images/textures/marble-big.jpg","revision":"264f0ff8"},{"url":"images/textures/marble-blue-big.jpg","revision":"85017608"},{"url":"images/textures/marble-blue-small.jpg","revision":"7aa3717b"},{"url":"images/textures/marble-small.jpg","revision":"062aabd9"},{"url":"images/textures/mars-big.jpg","revision":"e835a07b"},{"url":"images/textures/mars-small.jpg","revision":"6cefbda7"},{"url":"images/textures/mauritania-small.jpg","revision":"8886930b"},{"url":"images/textures/mercury-big.jpg","revision":"1603b5c7"},{"url":"images/textures/mercury-small.jpg","revision":"334fbff6"},{"url":"images/textures/ocean.jpg","revision":"4fc82bfc"},{"url":"images/textures/pergamena-small.jpg","revision":"eeb50ab4"},{"url":"images/textures/plaster.jpg","revision":"0094ce95"},{"url":"images/textures/soiled-paper-vertical.png","revision":"0b33f76d"},{"url":"images/textures/soiled-paper.jpg","revision":"af3e72ba"},{"url":"images/textures/spain-small.jpg","revision":"c7fdf23d"},{"url":"images/textures/timbercut-big.jpg","revision":"1f009d0e"},{"url":"images/textures/timbercut-small.jpg","revision":"93c12f56"},{"url":"images/waves.png","revision":"d6665b72"},{"url":"images/whitecaps.png","revision":"02c85e61"},{"url":"index-Bombsrri.js","revision":"e8c672f0"},{"url":"index-DzK-m6QN.css","revision":"0c18e1d8"},{"url":"index.html","revision":"586266ad"},{"url":"infernal-CpzGnCWh.js","revision":"c950c5d2"},{"url":"inuit-DtIBOKHY.js","revision":"c3e75f2a"},{"url":"iranian-Bftupqx9.js","revision":"134a33a8"},{"url":"iroquoian-CRb5Guy3.js","revision":"684ad703"},{"url":"islands.html","revision":"72c0552a"},{"url":"it-aKJvDKgD.js","revision":"621cf651"},{"url":"italian-DEAMQ2JN.js","revision":"7ca30f08"},{"url":"ja-CMdyT5qm.js","revision":"71a40819"},{"url":"japanese-VHLA14JE.js","revision":"a7db3588"},{"url":"journey-editor-Wb9cgHxa.js","revision":"c787a1b1"},{"url":"journey-travel-DvwyQI9h.js","revision":"90735e91"},{"url":"journeys-generator-Cl6x5HMG.js","revision":"98c06ae2"},{"url":"journeys-overview-o-U8lxpO.js","revision":"6e10afb3"},{"url":"jszip.min-DHI56sS5.js","revision":"550a01ac"},{"url":"karnataka-B98TjwrK.js","revision":"274962f5"},{"url":"khmer-B8PQvpAA.js","revision":"146d5303"},{"url":"ko-DO8k8SpD.js","revision":"fc063083"},{"url":"korean-D8bg2oPh.js","revision":"d43b6860"},{"url":"label-creator-BTrpA4LA.js","revision":"3498f501"},{"url":"labels-editor-C-aB5omm.js","revision":"918b41f4"},{"url":"labels-group-editor-DDEsb_xO.js","revision":"cfb054d7"},{"url":"labels-overview-DYNGHBOH.js","revision":"edd1534c"},{"url":"lakes-editor-BWLTiGKa.js","revision":"d8853fb7"},{"url":"layers-Z64MxuMV.js","revision":"0f81da34"},{"url":"layers-order-D9jcBalg.js","revision":"d67175d5"},{"url":"levantine-Eg_kP9p9.js","revision":"e7e8c283"},{"url":"limitation-picker-CJ4XJJoM.js","revision":"14e3f430"},{"url":"line-weights-DMXPYRDE.js","revision":"3eb2ea6e"},{"url":"linear-asdZ4baB.js","revision":"a7fb841b"},{"url":"lithuanian-UkEOwt_y.js","revision":"2bc17b60"},{"url":"load-BEM0WpzT.js","revision":"4e418b02"},{"url":"local-db-TeeI9UQv.js","revision":"63228df1"},{"url":"logger-mqc6L8RD.js","revision":"5e13678c"},{"url":"lore-editor-DTDJFf0B.js","revision":"4bed1643"},{"url":"malay-Bes2ueEU.js","revision":"f54b9b27"},{"url":"manifest.webmanifest","revision":"217eb4dc"},{"url":"maori-Cr3MFa_F.js","revision":"ba0b56fa"},{"url":"map-brush-B9t8MeDK.js","revision":"4abf83ca"},{"url":"map-history-D8NseRNz.js","revision":"5d31e930"},{"url":"map-placement-Ce-o3xfc.js","revision":"4ceae97b"},{"url":"map-restoration-DNbjNU75.js","revision":"ddc2e8f4"},{"url":"markdown-CKLBkj6p.js","revision":"d0c2a7d9"},{"url":"marker-creator-4ThcfwWM.js","revision":"ff565fdb"},{"url":"markers-editor-xXsbprlQ.js","revision":"5fae0edb"},{"url":"markers-in-radius-DnlHBjIL.js","revision":"be867de5"},{"url":"markers-overview-Uzzg64oq.js","revision":"bf076bb8"},{"url":"markers-settings-BcrMjptu.js","revision":"b34fd234"},{"url":"market-deals-overview-CkCn_gzg.js","revision":"1ff18c99"},{"url":"market-overview-BjBUgR9W.js","revision":"6b89d834"},{"url":"markets-overview-aiRH4ASK.js","revision":"b5a2c5bc"},{"url":"maya-DFS4x615.js","revision":"87f144f6"},{"url":"measurers-editor-DSOzM1LN.js","revision":"3217e65e"},{"url":"measurers-generator-DazKvylb.js","revision":"b5a6a570"},{"url":"mesopotamian-BtU0q4MZ.js","revision":"4d14ac1a"},{"url":"military-generator-BZEjLyfy.js","revision":"78108244"},{"url":"military-overview-h4n_ahPV.js","revision":"5d3f5ef2"},{"url":"minimap-Dv-4quxR.js","revision":"25e1aaf6"},{"url":"mongolian-Db_uD1Pd.js","revision":"a196b9fc"},{"url":"nahuatl-NRIhwGpE.js","revision":"1c72bc22"},{"url":"name-concepts-B6wqJbI6.js","revision":"daa44d67"},{"url":"name-editor-BHgRvGxx.js","revision":"e7960a24"},{"url":"name-patterns-DkQyZUMm.js","revision":"ded1f557"},{"url":"named-places-BJzSWh1I.js","revision":"40d5d593"},{"url":"namesbase-editor-De8n9GFc.js","revision":"455465c1"},{"url":"namesbase-file-DRW4q9G0.js","revision":"76f8f17f"},{"url":"namesbases-overview-BDOZ1Z1y.js","revision":"f1adc897"},{"url":"navajo-DvMswPZa.js","revision":"58a0b5cf"},{"url":"nigerian-Cxf9C-7C.js","revision":"287a9c60"},{"url":"nl-BOzhAioS.js","revision":"6fb1bfb6"},{"url":"node-utils-DZOQ1SIg.js","revision":"d7182fd7"},{"url":"nordic-DMryaDVM.js","revision":"1caae068"},{"url":"notes-BjiDrplE.js","revision":"3c3f339b"},{"url":"notes-editor-BW_z_0up.js","revision":"8080a862"},{"url":"notes-editor-DVB7LGv8.css","revision":"f77202e3"},{"url":"notices-pDoANiv4.js","revision":"5a3592ef"},{"url":"ojibwe-DX5MwWxl.js","revision":"4dc85898"},{"url":"omnibar-Blx3dCMR.js","revision":"daeb7ea2"},{"url":"options-model-TVglGY41.js","revision":"06c8453d"},{"url":"orc-B0wHelOd.js","revision":"3d865146"},{"url":"ordinaries-DXI0TOB4.js","revision":"79525c24"},{"url":"pack-CyBKcrr4.js","revision":"f082fa13"},{"url":"pack-generator-BTHddm2g.js","revision":"ed02666c"},{"url":"packed-graph-CEB7xWqO.js","revision":"6e85a573"},{"url":"paint-editor-DxUv3bqf.js","revision":"10162a7b"},{"url":"phoenician-DFN-7zyl.js","revision":"a23e3dce"},{"url":"pictures-DUvHQ3bR.js","revision":"6028fe81"},{"url":"pl-bjduMq52.js","revision":"ce1afefc"},{"url":"platform-B5mIM3r1.js","revision":"1fd1d8a2"},{"url":"polish-BjFGMoBO.js","revision":"a19b064c"},{"url":"portuguese-CdQaDd0V.js","revision":"e972ca8f"},{"url":"production-chains-BYqcAnuH.js","revision":"1d185e97"},{"url":"production-generator-BNc3oljR.js","revision":"749fef46"},{"url":"prosperity-DWKjyasx.js","revision":"ce8bbd5a"},{"url":"provinces-editor-Dx9fjupH.js","revision":"16f77019"},{"url":"provinces-regeneration-D9kRGBBW.js","revision":"22cc7e20"},{"url":"pt-BR-DqRZDGzT.js","revision":"fea7e42c"},{"url":"pt-V5enaLd6.js","revision":"c75fc8c8"},{"url":"quechua-DU_q_pfM.js","revision":"f8271c51"},{"url":"quenya-Cm50K4zR.js","revision":"db5db41c"},{"url":"regiment-editor-ciV2Yuzy.js","revision":"b747a325"},{"url":"regiments-overview-DPpETHq4.js","revision":"74ffc7e3"},{"url":"registry-CwrTqJ86.js","revision":"f6d60ff3"},{"url":"release-notes-CtvyA-51.js","revision":"79643cb4"},{"url":"relief-editor-tI-U4gKj.js","revision":"9b10bb32"},{"url":"relief-pool-editor-BmvfDtOu.js","revision":"e24e7fff"},{"url":"relief-previews-CuG8vvTW.js","revision":"e78e47d9"},{"url":"relief-rules-editor-DFlGQcek.js","revision":"d9e7ff20"},{"url":"religions-editor-C2wsfzJM.js","revision":"4b317375"},{"url":"reveal-CyYDECU7.js","revision":"9189e7e7"},{"url":"river-auto-creator-9txGiXlR.js","revision":"1cb71d73"},{"url":"river-creator-C1FzcDRD.js","revision":"118a8410"},{"url":"river-editor-g-CJ2oI0.js","revision":"99d00d76"},{"url":"river-groups-editor-XS9zhuEw.js","revision":"834afb54"},{"url":"rivers-overview-DrSHymvv.js","revision":"1584bd7c"},{"url":"ro-CNpKA3m1.js","revision":"25645010"},{"url":"robotic-SFESCask.js","revision":"77ebcdf0"},{"url":"rolldown-runtime-COiEfhsA.js","revision":"174e7e98"},{"url":"roman-Dl3-qdct.js","revision":"b2ef66a3"},{"url":"romanian-CvyQx7M5.js","revision":"dd7e7801"},{"url":"route-creator-BfcUeNDq.js","revision":"7087edb8"},{"url":"route-editor-BvUejsTi.js","revision":"4ce4757d"},{"url":"route-groups-editor-jifnOVma.js","revision":"e03348ed"},{"url":"routes-overview-CR5X0uvo.js","revision":"f7040bf9"},{"url":"ru-CeNshJR0.js","revision":"3dc4bbee"},{"url":"ruthenian-DVbEpwbm.js","revision":"3c8999f4"},{"url":"sanskrit-D6AhU7Je.js","revision":"720b45d7"},{"url":"schema-form-CDgbhhJu.js","revision":"dd0737d3"},{"url":"serbian-DG64XugW.js","revision":"e12092f8"},{"url":"serpents-CUe5QSHC.js","revision":"5e62deed"},{"url":"services-BQ7TuU-m.js","revision":"b0283b08"},{"url":"shields-QQIBRbRT.js","revision":"20fc9de2"},{"url":"sindarin-CerLJCxp.js","revision":"9839abd6"},{"url":"siouan-cLBytvFv.js","revision":"3a82eed9"},{"url":"songhai-BMXsMwc3.js","revision":"f90c5359"},{"url":"sortable-list-CTltwpax.js","revision":"9fbf0193"},{"url":"sortable-list-z9wS_2BE.css","revision":"597f47cc"},{"url":"stability-V0rld1Ds.js","revision":"a032157e"},{"url":"stability-overview-BqMG5a49.js","revision":"1b9f1703"},{"url":"state-B2hBYDzv.js","revision":"566a1269"},{"url":"state-budget-editor-4OSE2gnu.js","revision":"234cb69f"},{"url":"states-editor-D-umtRr1.js","revision":"6e4dde3c"},{"url":"stratify-CGdiYggi.js","revision":"171bdc70"},{"url":"style-nrdsNb1c.js","revision":"5e5f87f5"},{"url":"style-preset-BzdvPxEr.js","revision":"a6bd254e"},{"url":"style-presets-bFVVbrLm.js","revision":"b828a99e"},{"url":"style-reference-COgJyMsf.js","revision":"b6930ab5"},{"url":"style-writer-BdR0bwVD.js","revision":"df121121"},{"url":"styles-CamxSOiX.js","revision":"a745d6d6"},{"url":"styles/ancient.json","revision":"d7665409"},{"url":"styles/atlas.json","revision":"96de5274"},{"url":"styles/cinderwood.json","revision":"93dc4b67"},{"url":"styles/clean.json","revision":"ad65ab22"},{"url":"styles/cyberpunk.json","revision":"95917ea3"},{"url":"styles/darkSeas.json","revision":"bc50288a"},{"url":"styles/frostbite.json","revision":"18bc213e"},{"url":"styles/gloom.json","revision":"373b3ad4"},{"url":"styles/ink.json","revision":"5549e625"},{"url":"styles/light.json","revision":"9ba5cb9f"},{"url":"styles/monochrome.json","revision":"724d3ede"},{"url":"styles/night.json","revision":"e9310c6b"},{"url":"styles/pale.json","revision":"fa2fc1b8"},{"url":"styles/watercolor.json","revision":"b68f22fb"},{"url":"submap-tool-CgYf3CsP.js","revision":"85060597"},{"url":"sv-eG-44alu.js","revision":"f41d0bdb"},{"url":"swahili-CMkjf-iY.js","revision":"19267117"},{"url":"tagalog-BQYEhpnz.js","revision":"10f68ef8"},{"url":"temperature-generator-DixdQIFG.js","revision":"c07b05e3"},{"url":"temperature-graph-xv8J-wZd.js","revision":"9a3102ce"},{"url":"textures-Dp1RCm9H.js","revision":"cf640b48"},{"url":"th-CXSIXvbL.js","revision":"c9e9a002"},{"url":"thai-Dc-MInHt.js","revision":"3d2c92b6"},{"url":"tibetan-Y7wmsvJA.js","revision":"e3b316e5"},{"url":"tinctures-CsgIeV6I.js","revision":"f7c1cb15"},{"url":"tooltips-DUkk8kzL.js","revision":"ffa40677"},{"url":"tr-DRC-wB66.js","revision":"7611c652"},{"url":"trade-animation-editor-CNQtbV-b.js","revision":"5f767639"},{"url":"trade-details-CjG0xBkG.js","revision":"dbce7801"},{"url":"transform-tool-BWK8uLod.js","revision":"614f0790"},{"url":"transport-editor-Bq0V206v.js","revision":"d6c0f9f8"},{"url":"turkic-Dt2A9waJ.js","revision":"980fb6ac"},{"url":"turkish-BTPbpNHY.js","revision":"e974aaca"},{"url":"ui-tour-CWTUAeS2.js","revision":"c1e63c92"},{"url":"ui-tour-CWXCubYt.css","revision":"ff1934a5"},{"url":"uk-BrIS26ft.js","revision":"b8ada6b5"},{"url":"units-HTCul61H.js","revision":"671fda50"},{"url":"units-editor-JyTHVHjy.js","revision":"82534444"},{"url":"valyrian-D9M0lmSE.js","revision":"85652a95"},{"url":"vi-BsJA_mdD.js","revision":"cb4ea0e4"},{"url":"vietnamese-AS0L6Pup.js","revision":"28dbd7c2"},{"url":"view-3d-B_pS22XH.js","revision":"0dc2759c"},{"url":"view-3d-renderer-DV6qnLFy.js","revision":"af8f37e7"},{"url":"viewport-CfsP9UXS.js","revision":"7f81ff51"},{"url":"welsh-pd-h2EuP.js","revision":"20987e72"},{"url":"world-LB06JyOa.js","revision":"a71f9a7f"},{"url":"world-configurator-BPo6rieW.js","revision":"fe77e095"},{"url":"wrap-tool-C19_4SHw.js","revision":"a5a3d0c8"},{"url":"zh-DDQIRi7D.js","revision":"95cd11d0"},{"url":"zh-TW-Uv3GZMER.js","revision":"ec130efb"},{"url":"zones-editor-BcnvyaTx.js","revision":"96388f3d"},{"url":"zoom-CTepvWR1.js","revision":"44921dc0"},{"url":"zulu-B88gNMnP.js","revision":"3fcc2824"}] || []);
const assets = new CacheFirst({
  cacheName: precache.strategy.cacheName,
  plugins: [...precache.strategy.plugins, new CacheableResponsePlugin({statuses: [200]})]
});
const runtimeAssets = new CacheFirst({
  cacheName: "fmg-assets",
  plugins: [...assets.plugins, new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY})]
});
const indexURL = new URL("index.html", self.location.href).href;
const offlineCacheName = `fmg-offline-${self.registration.scope}`;
let offlineDownload;

registerRoute(
  ({request}) => request.mode === "navigate",
  new NetworkFirst({
    networkTimeoutSeconds: 15,
    cacheName: "fmg-html",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      {cachedResponseWillBeUsed: async ({cachedResponse}) => (await offlinePage()) || cachedResponse}
    ]
  })
);

cleanupOutdatedCaches();
const assetRoute = new PrecacheRoute(precache, {ignoreURLParametersMatching: [/.*/]});
registerRoute(assetRoute.match, async options => {
  const stamp = options.url.searchParams.get("v");
  if (/^[a-f0-9]{8}$/.test(stamp)) {
    // Keep content-hash stamps from stamp-assets.js tied to their original revision.
    const key = new URL(options.params.cacheKey);
    key.searchParams.set("__WB_REVISION__", stamp);
    options.params.cacheKey = key.href;
  }
  return (await caches.match(options.params.cacheKey, {cacheName: assets.cacheName})) || runtimeAssets.handle(options);
});

self.addEventListener("message", event => {
  if (event.data?.type !== "CACHE_OFFLINE") return;
  offlineDownload ||= cacheOffline(event).finally(() => { offlineDownload = undefined; });
  event.waitUntil(offlineDownload.then(
    () => event.ports[0]?.postMessage({type: "CACHE_OFFLINE", ok: true}),
    error => {
      console.warn("Offline caching failed: ", error);
      event.ports[0]?.postMessage({type: "CACHE_OFFLINE", ok: false});
    }
  ));
});

async function cacheOffline(event) {
  const offlineCache = await caches.open(offlineCacheName);
  const previous = await offlinePage();
  if (previous) await offlineCache.put(indexURL, previous);

  // Commit the offline page and remove old assets only after the whole download succeeds.
  const urls = precache.getCachedURLs().filter(url => url !== indexURL);
  urls.push(indexURL);
  for (const url of urls) {
    const request = new Request(url, {cache: "reload", credentials: "same-origin"});
    const [response] = await Promise.all(assets.handleAll({event, request}));
    if (response.status !== 200) throw new Error(`Cannot cache ${url}: ${response.status}`);
  }
  await offlineCache.put(indexURL, await precache.matchPrecache(indexURL));
  await precache.activate(event);
}

async function offlinePage() {
  const offlineCache = await caches.open(offlineCacheName);
  const cache = await caches.open(assets.cacheName);
  return (await offlineCache.match(indexURL)) || cache.match(indexURL, {ignoreSearch: true});
}

setCatchHandler(async ({request}) => {
  if (request.mode === "navigate") return (await offlinePage()) || Response.error();
  const cache = await caches.open(assets.cacheName);
  return (await cache.match(request, {ignoreSearch: true})) || Response.error();
});

const retainedAssets = {
  cachedResponseWillBeUsed: async ({request, cachedResponse}) =>
    cachedResponse || caches.match(request, {cacheName: assets.cacheName, ignoreSearch: true})
};

// Google-hosted scripts (analytics) are left to the browser: with a blocker installed the
// request never gets a response, and a worker strategy would surface that as an uncaught error
registerRoute(
  ({request, url}) =>
    request.destination === "script" &&
    !url.pathname.endsWith("min.js") &&
    !url.hostname.includes("google"),
  new StaleWhileRevalidate({
    cacheName: "fmg-scripts",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "style",
  new CacheFirst({
    cacheName: "fmg-stylesheets",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request, url}) => request.destination === "script" && url.pathname.endsWith("min.js"),
  new CacheFirst({
    cacheName: "fmg-libs",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  new RegExp(".json$"),
  new CacheFirst({
    cacheName: "fmg-json",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "image",
  new CacheFirst({
    cacheName: "fmg-images",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 60 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "font",
  new CacheFirst({
    cacheName: "fmg-fonts",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 60 * DAY}),
      retainedAssets
    ]
  })
);
