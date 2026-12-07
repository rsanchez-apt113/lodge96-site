/**
 * The Pythian lodge directory, from the Supreme Lodge's public Grand Domain and
 * lodge listings at pythias.org, read December 7, 2026. Refresh monthly.
 * Many lodges are listed without a city, so lodges are placed by Grand Domain.
 */

export const READ_ON = "December 7, 2026";

export const NAMES: Record<string, string> = {AL:"Alabama",AK:"Alaska",AZ:"Arizona",AR:"Arkansas",CA:"California",CO:"Colorado",CT:"Connecticut",DE:"Delaware",DC:"District of Columbia",FL:"Florida",GA:"Georgia",HI:"Hawaii",ID:"Idaho",IL:"Illinois",IN:"Indiana",IA:"Iowa",KS:"Kansas",KY:"Kentucky",LA:"Louisiana",ME:"Maine",MD:"Maryland",MA:"Massachusetts",MI:"Michigan",MN:"Minnesota",MS:"Mississippi",MO:"Missouri",MT:"Montana",NE:"Nebraska",NV:"Nevada",NH:"New Hampshire",NJ:"New Jersey",NM:"New Mexico",NY:"New York",NC:"North Carolina",ND:"North Dakota",OH:"Ohio",OK:"Oklahoma",OR:"Oregon",PA:"Pennsylvania",RI:"Rhode Island",SC:"South Carolina",SD:"South Dakota",TN:"Tennessee",TX:"Texas",UT:"Utah",VT:"Vermont",VA:"Virginia",WA:"Washington",WV:"West Virginia",WI:"Wisconsin",WY:"Wyoming",BC:"British Columbia",QC:"Quebec",MAR:"Maritime Provinces",IT:"Italy",PH:"Philippines"};

export const ABROAD = ["BC", "QC", "MAR", "IT", "PH"];

/** state: [column, row] on an 11 x 8 tile grid */
export const POS: Record<string, [number, number]> = {AK:[0,0],ME:[10,0],WI:[5,1],VT:[9,1],NH:[10,1],WA:[0,2],ID:[1,2],MT:[2,2],ND:[3,2],MN:[4,2],IL:[5,2],MI:[6,2],NY:[8,2],MA:[9,2],OR:[0,3],NV:[1,3],WY:[2,3],SD:[3,3],IA:[4,3],IN:[5,3],OH:[6,3],PA:[7,3],NJ:[8,3],CT:[9,3],RI:[10,3],CA:[0,4],UT:[1,4],CO:[2,4],NE:[3,4],MO:[4,4],KY:[5,4],WV:[6,4],VA:[7,4],MD:[8,4],DE:[9,4],AZ:[1,5],NM:[2,5],KS:[3,5],AR:[4,5],TN:[5,5],NC:[6,5],SC:[7,5],DC:[8,5],OK:[3,6],LA:[4,6],MS:[5,6],AL:[6,6],GA:[7,6],HI:[0,7],TX:[3,7],FL:[8,7]};

/** Grand Domains: code -> "Grand Lodge name|website" (blank when the listing gives none) */
export const GD: Record<string, string> = {AL:"Grand Lodge of Alabama|https://www.pythias.org/al/main",AZ:"Grand Lodge of Arizona|https://www.pythias.org/az/home",BC:"Grand Lodge of British Columbia|",CA:"Grand Lodge of California, Tustin|http://capythians.com/",CO:"Grand Lodge of Colorado and Wyoming|",WY:"Grand Lodge of Colorado and Wyoming|",DC:"Grand Lodge of the District of Columbia|",FL:"Grand Lodge of Florida|https://www.pythias.org/fl/welcome",IL:"Grand Lodge of Illinois|https://sites.google.com/site/knightsofpythiasil/home",IN:"Grand Lodge of Indiana, New Castle|https://indianapythias.org/",IA:"Grand Lodge of Iowa|",IT:"Grand Lodge of Italy|",KY:"Grand Lodge of Kentucky|",ME:"Grand Lodge of Maine|",MAR:"Grand Lodge of the Maritime Provinces|",MD:"Grand Lodge of Maryland|",MA:"Grand Lodge of Massachusetts|https://www.pythias.org/ma/home",MI:"Grand Lodge of Michigan|",MO:"Grand Lodge of Missouri|https://missouripythians.org/",KS:"Grand Lodge of Missouri (domain includes Kansas)|https://missouripythians.org/",AR:"Grand Lodge of Missouri (domain includes Arkansas)|https://missouripythians.org/",NE:"Grand Lodge of Nebraska|",NV:"Grand Lodge of Nevada|http://www.knightsofpythiasnevada.org/",NH:"Grand Lodge of New Hampshire and Vermont|",VT:"Grand Lodge of New Hampshire and Vermont|",NJ:"Grand Lodge of New Jersey|https://www.njpythians.com/",NM:"Grand Lodge of New Mexico|",NY:"Grand Lodge of New York|https://kopny.com/",NC:"Grand Lodge of North Carolina|https://www.pythias.org/north-carolina/home",OH:"Grand Lodge of Ohio|",OK:"Grand Lodge of Oklahoma|",OR:"Grand Lodge of Oregon|https://oregonpythian.org/home.html",PA:"Grand Lodge of Pennsylvania|http://pakofp.org/",QC:"Grand Lodge of Quebec|https://www.knightsofpythias.qc.ca/",SC:"Grand Lodge of South Carolina|https://www.pythias.org/south-carolina/home",TN:"Grand Lodge of Tennessee|https://www.grandlodgeoftn.org/",TX:"Grand Lodge of Texas|https://www.pythias-tx.org/",UT:"Grand Lodge of Utah|",VA:"Grand Lodge of Virginia|",WA:"Grand Lodge of Washington|https://www.washingtonpythian.org/",WV:"Grand Lodge of West Virginia|",WI:"Grand Lodge of Wisconsin|",PH:"Under the Supreme Lodge|"};

/** Lodges: domain|name|number|city|website */
const RAW = `AL|Monte Bello|18||https://www.pythias.org/al/monte-bello
AZ|Nogales|13|Nogales|https://www.pythias.org/az/nogales13/home
AZ|Phoenix|2|Phoenix|
AZ|Tempe|26|Tempe|https://www.tempeeventcenter.org/
AZ|Tucson|9|Tucson|https://www.pythias.org/az/tucson9/home
CA|Berkeley-Albany|162|Albany|
CA|Beverly Hills-Santa Monica|393|Santa Monica|
CA|Gov. Merriam-Canoga Park|401|Canoga Park|https://merriampythians.blogspot.com/
CA|Lincoln-Eureka|34|Eureka|
CA|Loma-National City|159|National City|
CA|Lompoc|57|Lompoc|
CA|Old Pasadena|420|Pasadena|
CA|Sunnyside-Riverside|112|Riverside|
CA|Tustin|85|Tustin|https://tustinpythians.com/
DC|Calanthe|11|Washington|
DC|Hermione|12|Washington|
DC|Mount Vernon|5|Washington|
FL|Bay|12|Tampa|https://www.facebook.com/groups/59276697648
FL|Boca-Delray-Boynton|206|Boynton Beach|
FL|Hermion|27||https://www.facebook.com/HermionKOP27
FL|Kings Knights|221|Tamarac|
FL|Palm Beach|203|Palm Beach|
IL|Kenilworth|60||
IL|Lancelot|67||
IL|Milan|477|Milan|
IL|Monitor|236|Marion|
IL|Peoria|216|Peoria|
IL|Twin City|69|Urbana|
IA|Aztec|238|Montezuma|
IA|Big Grove|226|Oakland|
IA|Hyperion|186|Manchester|
KS|Damascus|445|Americus|https://missouripythians.org/damascus-lodge-445/
MD|Charity|58||https://community.carr.org/fullrecord.asp?record=6
MD|Friendship|8||
MD|Laurel|155|Laurel|
MA|Bay State|141|Stoughton|
MA|Canton|6|Stoughton|
MA|Chevalier-Middlesex|2||
MA|Commonwealth-Brandeis|19|Allston|
MA|Ivanhoe|22||
MA|Peter Woodland|72|Lynn|
MA|Welcome|158|Stoughton|https://www.pythias.org/ma/welcome-lodge-158/home
MO|Fraternal|14|Carthage|https://missouripythians.org/fraternal14/
MO|Moniteau|446|California|
MO|Sicilian|39||https://missouripythians.org/sicilian39/
MO|Syracuse|437|Republic|https://missouripythians.org/syracuse437/
NV|Amity|8||
NV|Clark County|96|Boulder City|https://www.knightsofpythias-ccl96.com/
NJ|Atlantic|98||
NJ|Benjamin N. Cardozo|163/157||https://www.cardozospeaks.org/
NJ|Fortitude Centennial|160/100||https://www.facebook.com/knightsofpythiasfortitude/
NJ|Franklin|2||
NJ|Shore|76/167||
NY|Albany City|540|Albany|
NY|Alliance-MidIsland|801|Hicksville|
NY|Amarac|807||
NY|Ambassador Valor|664|Brooklyn|
NY|Canarsie|636||
NY|Charity|730||
NY|Criers|651||
NY|Delfor|508|New York|
NY|Elizabeth Gloucester|867||
NY|Esquire Goodfellowship|635|Brooklyn|https://www.facebook.com/groups/30212144694/
NY|FDR|613|Brooklyn|https://www.fdrlodge613knightsofpythias.com/
NY|Genesis|64|Brooklyn|
NY|Harmony|709|Brooklyn|
NY|Island|623|Commack|
NY|Jericho|846|Hicksville|
NY|King Solomon Utopia|400|Brooklyn|
NY|Knickerbocker|510|Elmhurst|
NY|Lakes Region|863||http://www.lakesregionlodge.org/
NY|Lemberg Lion|871|Wappingers Falls|
NY|New City Orangetown|854|New City|https://www.kop854.org/
NY|North Shore|824||http://www.littleneck.net/kop/
NY|Omni|719|Brooklyn|
NY|Pelham Brotherhood University Coop City|616|Bronx|
NY|Pomonok Kew Hills|6||
NY|Ramapo|485||
NY|Rex|551||
NY|Rochester Jay|639|Rochester|http://rjl639.weebly.com/
NY|Sheepshead Bay|451|Brooklyn|
NY|Sovereign Senators|463|Staten Island|
NY|Staten Island|518|Staten Island|
NY|Superior|711|Yonkers|https://www.facebook.com/SuperiorLodge711KnightsofPythias/
NY|Sutter|654||
NY|United Queens|175||
NY|Utica Justus Rathbone|290|Utica|
NY|Wavecrest Five Towns|615||
NY|Wendell Willkie|473||
NY|Yorktown|859|Mohegan Lake|https://www.facebook.com/groups/60827595123/
NC|Centre|3||
NC|Cumberland|5|Fayetteville|
NC|Dobbin|13|Fayetteville|
NC|Memorial|174|Cherryville|
NC|Memorial|263|Cherryville|
OH|Owatonna|62|Beachwood|
OR|Alpha|47||
OR|Damon|4||
OR|Delphos|39||
OR|Diana|63||
OR|Gaston|104||
OR|Glencoe|22||https://www.facebook.com/KnightsOfPythiasGlencoeLodge22
OR|Helmet|33||
OR|Hermes|56||
OR|Ivanhoe|1||
OR|Phoenix|34||
OR|Talisman|31||
PA|Gravity|19||
PA|Hyde Park Farview|306||
PA|Steuben|113||
SC|Elloree|80||
SC|Greenwood|56||
SC|Myrtle|3||
SC|Pendleton|36||
SC|Stonewall|6||
TN|Blue Grass|276|Sparta|
TN|Crescent|169|Hixson|
TN|Cumberland|17|Clarksville|
TN|Oak Leaf|49|Rockwood|
TN|Park|75|Chattanooga|
TN|Rathbone|357|Rocky Top|
TN|Sam Davis|158|Centerville|
TX|Texas|1|Houston|
TX|Abilene|42|Abilene|https://www.pythias-tx.org/abilene
TX|Banner|86|Greenville|https://www.pythias-tx.org/greenville
TX|Davy Crockett|193|Copperas Cove|https://www.pythias-tx.org/copperas-cove
TX|Eureka|2|Marshall|https://www.pythias-tx.org/marshall
TX|Fort Worth|101|Fort Worth|https://www.pythias-tx.org/fort-worth
TX|John Tarleton|227|Stephenville|https://www.pythias-tx.org/stephenville
TX|LaNana|106|Nacogdoches|https://www.pythias-tx.org/nacogdoches
TX|Lone Star|4|Weatherford|https://www.pythias-tx.org/weatherford
TX|Midlothian|50||https://www.pythias-tx.org/temple
TX|Mineral Wells|212|Mineral Wells|https://www.pythias-tx.org/mineral-wells
TX|Oak Cliff|80||https://www.pythias-tx.org/grand-prairie
TX|Pythian|26|Longview|
VA|Beach|169||
VA|Charity|10||
VA|Fredericksburg|22||
VA|Osceola-Roanoke|47||
VA|Patrick Henry|82||
VA|Phoenix|62||
WA|Commencement|7||https://www.washingtonpythian.org/lodges/007-commencement
WA|Delphia|2||https://www.washingtonpythian.org/lodges/002-delphia
WA|I. I. Stevens|143||https://www.washingtonpythian.org/lodges/143-ii-stevens
WA|Sidney|85||https://www.washingtonpythian.org/lodges/085-sidney
WV|Little Prince|79|Moundsville|
PH|William McKinley|1||https://www.facebook.com/PythiasPhilippines`;

export type DirLodge = { st: string; name: string; no: string; city: string; url: string };

export const LODGES: DirLodge[] = RAW.split("\n").map((r) => {
  const p = r.split("|");
  return { st: p[0], name: p[1], no: p[2], city: p[3], url: p[4] };
});

export const GRAND_DOMAINS = 38;
