// Packaged products sold in Poland, with the values printed on their labels. Made by scripts/build-products.mjs, not by hand.
// Contains information from Open Food Facts (https://world.openfoodfacts.org), which is made available here under the
// Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/. This file is under the same license.
// One product a line: barcode|name|brand|kind|shops|kcal|protein|carbs|fat|fiber per 100 g or ml|usual portion if not the kind's
const PRODUCTS = {
date: "2026-12-23",
kinds: [["Meals","🍕",175],["Meals","🥟",200],["Meals","🍜",65],["Meals","🍲",300],["Meals","🥪",150],["Meals","🍔",200],["Meals","🌯",180],["Snacks","🥔",30],["Protein","🌱",100],["Snacks","🍦",100],["Snacks","💪",50],["Snacks","🍫",30],["Snacks","🍬",25],["Snacks","🍪",30],["Grains","🍘",10],["Snacks","🥮",60],["Snacks","🍿",30],["Snacks","🥨",30],["Snacks","🥜",30],["Fruits","🍇",30],["Condiments","🥜",20],["Snacks","🌻",30],["Condiments","🍓",20],["Condiments","🍯",20],["Condiments","🍫",20],["Drinks","🌾",250],["Dairy","🥣",150],["Dairy","🥛",250],["Dairy","🥣",150],["Dairy","🍮",125],["Dairy","🧀",100],["Dairy","🧀",30],["Dairy","🧈",10],["Dairy","🥛",30],["Dairy","🥛",250],["Protein","🥚",60],["Protein","🐟",100],["Protein","🦐",100],["Protein","🌭",100],["Protein","🥓",30],["Protein","🍗",150],["Protein","🥩",150],["Vegetables","🫒",30],["Condiments","🫙",10],["Condiments","🍅",20],["Condiments","🥚",20],["Condiments","🫘",50],["Vegetables","🍅",100],["Condiments","🥫",30],["Grains","🥣",50],["Meals","🥗",150],["Grains","🍞",35],["Meals","🍝",300],["Grains","🍝",80],["Grains","🍚",60],["Grains","🌾",60],["Meals","🍲",300],["Vegetables","🥒",80],["Vegetables","🥬",80],["Vegetables","🌽",80],["Vegetables","🫘",100],["Vegetables","🟢",100],["Vegetables","🍟",150],["Vegetables","🥦",150],["Vegetables","🥬",80],["Vegetables","🥕",100],["Drinks","🧃",250],["Drinks","🍵",250],["Drinks","☕",200],["Drinks","🥤",250],["Fruits","🍎",125],["Fruits","🫐",100],["Fruits","🍓",100],["Fruits","🍍",100],["Fruits","🍑",100]],
stores: ["Biedronka","Lidl","Auchan","Carrefour","Kaufland","Żabka","Dino","Netto","Aldi","Intermarché","Lewiatan","Stokrotka","Frisco","Lisek"],
rows: `5900951311505|SNICKERS mini|MARS POLSKA SPÓŁKA Z OGRANIC|11||489|8.6|60|23|3.2|50
5900783010287|Ketchups zéro|Heinz|44||40|1.6|5.9|0.1||235
5900951313592|Twix|Twix|11||493|4.6|65|24||25
5900951311321|Mars|Mars|11||443|4.5|70|16||51
5900617002983|Granola chocolate|Nutrition sante|49||456|8.6|66|16|6.7|
5900617038289|Peanut Butter - Smooth|Go On|20||603|27|12|48|7.6|
5900531000010|Serek Wiejski|Piątnica|30|3|97|11|2|5|0.4|
5902057001748|Kefir|Krasnystaw|27||50|3.4|4.7|2||420
5900617012197|Peanut butter smooth santé|Sante|20||616|24|14|50|6.9|
5900512300108|Butter|MLEKOVITA|32||746|1|1|82|4.3|
5900020043504|Fitness Fibre|CEREAL PARTNERS POLAND TORUŃ|49||350|10.1|63.4|4|17.8|30
5900020043818|Fitness Protein|Nestlé|10||330|11.9|41|9.4|26.4|20
5900617039262|Protein granola|GO ON|49||416|21|44|15|18|60
5900617037190|Granocal Chocolate Zero|Sante Fit|49||419|9.2|58|15.4|12|
5900617043481|Protein granola brownie & cherry|Go ON|49||408|21|46|13|18|
5900085011012|Majonez Dekoracyjny|Winiary|45||704|1.5|2.9|76.3|0.2|
5900617015723|Muesli bar Cranberry & Raspberry|Sante|11||433|3.7|72|13|2.6|40
5902884461890|Muesli chocolat|One Day More|49||397|12.3|64|8.3|7.3|
5900531001130|ŚMIETANA Soured cream|Piątnica|33||192|2.7|4.8|18||
5900951310973|Snickers|Snickers|11||490|8.7|60|23||38
5900531007019|Cottage cheese high-protein|Piątnica|30||93|14|2.4|3||200
5900617037152|Gold granola|sante|49||469|9.8|61|18|6.3|
5900617013149|Protein Cranberry Goji & Chocolate|GO ON|10||410|20|45|16|9|
5900617002617|Crunchy Crispy Muesli Banana With Chocolate|Santé|49||423|7.7|67|15|6.6|
5900531004018|Twaróg Wiejski Półtłusty|Piątnica|30||115|16|3.8|4||250
5900617037213|Fit Granola no added sugar strawberry & cherry|Sana|49||413|8.6|65|12|13|
5901939103099|Skyr drinking yogurt – blueberry|Piątnica|26||78|6.5|9.5|1.5||350
5900531004537|Skyr Jogurt typu islandzkiego Waniliowy|Piątnica|26||82|9.6|11|0||
5901939103532|Skyr jogurt pitny malina|Piątnica|26||53|7.3|6.8|0||360
5900385012573|Ketchup mild|Kotlin|44||97|1.4|21|0.5|1|7
20465384|Cottage|Pilos|30|1|80|11|2.3|3|0|200
5900120004450|Kefir 2%|Pilos|27|1|51|3.4|4.9|2|0|
20902575|Parówki z filetem z indyka|Lidl|38|1|190|15|0.9|14||
5901588400280|Vanilla Marshmallow in Dark Chocolate|E. Wedel|11||447|2.8|57|22|2.8|9
5900820000011|UHT milk 3.2% fat content|Łaciate|34||60|3.2|4.7|3.2|0|
5901126014108|Gouda processed cheese slices|Pilos|31|1|272|24|5.8|17|0|17
7613036216241|Majonez light|Winiary|45||340|1|8.5|33|0|
5901939103105|Skyr jogurt pitny naturalny|Piątnica|26||64|7.6|4.3|1.8||350
5900617002266|Traditional muesli|Sante|49||357|12|67|5.6|11|30
5900617042255|Granola Gold Brownie & Cherry|Sante|49||460|9.6|64|16|7.1|
5903767002971|Jogurt Naturalny Kremowy|Fruvita|28|0|71|4.4|6.5|3|0|
5900259128409|Lay's Fromage flavoured|Lay's|7||510|6.2|53|29|4.6|
5900617039798|Protein peanut butter salted caramel flavour|GO ON|20||579|31|19|42|4.9|30
5900259127600|Salted|Lay's|7||526|6.6|51|32|4.5|
5900617002099|Tropical Muesli Whole Grain Oat|Santé|49||356|8.2|71|2.7||
5900020004697|Corn Flakes|Nestlé|49||382|7.4|82.9|1.4|4.2|30
5902409703887|SKYR Naturalny Jogurt Typu Islandzkiego|Fruvita|26|0|66|12|3.8|0|0|
5901939103372|Skyr nektarynka malina|Piątnica|26||80|6.5|10|1.5||350
5604127000346|Ciasteczka wielozbożowe|Vitanella|13|0|422|9|65|14|13|13
5900334012685|Sok 100% Pomarańcza|Tymbark|66||44|0.6|10|0|0.3|150
5906712808277|Sokoliki drobiowo-cielece|Sokołów|38||186|15.5|1.7|13|0|28
5900512220130|Masło Ekstra|Mleczna Dolina|32|0|750|1|1|82|0|
5900512320625|Mleko UHT 3,2%|Mleczna Dolina|34|0|60|3|4.7|3.2|0|
5604127000261|Ciastka wielozbożowe beż dodatku cukru|Vitanella|13|0|422|9|66|13.8|12.6|50
5901588018768|Dark Chocolate 64% Cocoa|E. Wedel|11||508|9.1|36|33|14|15
5900617002976|Granola Nut|Nutrition sante|49||458|12|61|17|6.5|
5908230523182|Kabanos Classic|SnackIt|38||517|24|5.2|44||
5902899101637|Śmietankowy|Almette|33||253|6.7|3.2|24|0|150
5900928002788|Tortilla wraps multigrain|Dijo|51||305|9.1|50|6.5|4|63
5900783000424|Ketchup łagodny|Pudliszki|44||116|1.6|27|0|1|
5900259128898|Lay's green onion flavoured|Lay's|7||524|6.7|51|32|4.4|130
5901753000628|Ser Krolewski|Sierpc|31||352|26|1.2|27|0|
5900617002228|CRUNCHY classic|Sante|49||440|7.9|67|12|6|
5900820011468|Łaciaty serek śmietankowy|Mlekpol|31||249|5.8|4.8|23||
20499143|Mozzarella in slices|Milbona|31|1|289|24|0.9|21|0|
5900259128843|Oven baked yoghurt with herbs flavour|Lay's|7||441|5.9|70|14|4.8|110
5908230515903|Parówki Premium z fileta z kurczaka|Tarczyński|38||242|13|4.3|19|0.5|180
5901588018195|Extra dark chocolate 80%|E. Wedel|11||558|10|21|45|16|13
5906040063515|Jogurt naturalny|Zott|28||67|4.8|4|3.1||
5900531004544|Skyr jogurt typu islandzkiego naturalny|Piątnica|26||64|12|4.1|0||
3046920024112|Czekolada gorzka 85%|Lindt|11||585|12.5|22|46||
5900102028382|Dark Chocolate 90% Cocoa|Wawel|11||556|15.6|17|44.4|17.8|45
5900084229395|Musztarda Sarepska|Kamis|48||101|3.7|8.3|5.1|0.2|
5900617047465|Peanut Butter|go VEGE|20|0|627|26|9.6|52|8.3|
5902884462620|Porridge chocolate|One Day More|49||386|12.5|58.8|8.6|10.9|450
5900340017018|Chleb tostowy pszenny|Pano|51||244|7.8|49|1.4||23
5900820000257|Extra butter|łaciate|32||753|0.6|0.8|83|0.9|
5908230521508|Kabanos Exclusive Chicken with Pork & Turkey|Tarczyński|38||532|27|3.4|45||
5900020044891|LION MINIS Cereal|Nestlé|49||393|8.7|73.8|5.4|6.8|30
5905544541048|Mleko świeże 3.8%|Lidl|34|1|70|3.8|5.2|3.8|0|
5900512320359|Mleko WYPASIONE 3,2%|Mlekovita|34||60|3.2|4.7|3.2|0|
5900084229456|Musztarda Delikatesowa|Kamis|48||100|3.3|10|4.4|0.2|
5900512988115|SBA Skyr Naturalny|Mlekovita|26||66|12|4.5|0||500
5900020020895|Fitness|Nestlé|49||368|9.8|74.7|1.5|8.5|425
5901939000770|Fresh milk|Piątnica|34||50|3.2|4.8|2||
20061449|Goldini|Crownfield|49|1|409|8.5|81.2|5.1|2.3|250
5900085011029|Mayonnaise Decorative|Nestlé|45||704|1.5|2.9|76.3|0.2|15
5900531011016|Serek homogenizowany waniliowy|Piątnica|28||138|7.2|13|6.3||
5900334012753|Sok 100% jabłko|Tymbark|66||43|0|11|0||
5902884465850|Fruit Granola|One day more|49||395|11.3|62.9|8.4|10.3|80
5900617047458|Peanut butter crunchy|go VEGE|20|0|625|26|8.9|52|8.9|25
5901384506643|Ramen saveur poulet shio|OYAKATA|3||81|1.8|10|3.6||350
5901630000208|Serek waniliowy|ROLMLECZ|28||132|7.5|13|5.5|0|200
5900512987378|Serek wiejski bez laktozy|Delikate|30|0|97|11|2|5|0|200
5902495002055|Serek wiejski wysokobiałkowy|Delikate|30|0|92|14|2.3|3|0|200
5907029010773|Beskidzkie paluszki z solą|Aksam|17||390|11|73|5.5|2.1|
20690106|Fillet z piersi kurczaka|Pikok|40|1|121|22|2.4|2.5|0.5|75
5900020022745|Honey Cheerios|Cheerios|49||374|8.9|71.1|3.6|9.1|
5908230521485|Kabanosy Exclusive Wieprzowe|tarczyński|38||507|26|5.2|42|0|8
5900820024413|Kefir|Pilos|27|1|46|3.6|4.6|1.5||
5901713012685|Ketchup łagodny|Dawtona|44|0|95|1.7|21|0.5|0.5|15
5900617034809|Milk Chocolate Coconut Bar Vitamin|Go On Nutrition|11||481|3.5|55|27|6.8|50
20820282|Mleko świeże 3,2%|Lidl|34|1|60|3.2|4.7|3.2||
5900320001303|Paluszki|Lajkonik|17||379|12|72|4|3.4|
5900820021931|Serek wiejski lekki|Delikate|30|0|85|12|2.5|3|0|
5900951310379|Creamy peanut butter|SNICKERS|11||536|11|53|31||18
5900643051108|Jogurt|Danone|28||60|8.4|5.5|0.5||270
5900783000417|Ketchup Pikantny|Pudliszki|44||107|2|25.3|0|1.3|15
5900020013491|Mix|Nesquik|49||384|8.4|74.3|4.1|8.2|
8584004042089|Mleczne|Góralki|11||550|7|54|34|1|
20858094|Naturalny twaróg półtłusty|Pilos|30|1|115|16|3.7|4||
5201049132300|Peanut Butter|Vitanella|20|0|617|24.2|16.8|49.1|5.7|25
5900617044310|Peanut butter smooth|GoVege|20|0|627|26|9.6|52|8.3|
5900020006165|Płatki Cini Minis|Nestlé|49||419|5.5|74.1|10.1|5|
5905108803360|Protein granola|One day more|49||438|0.4|52.5|17.2|22.1|80
5900783009960|Pudliszki|Pudliszki|47||99|5.3|17|0.5|3.7|
5900531011047|Serek homogenizowany stracciatella|Piątnica|28||133|6.6|12|6.5||
5900197025631|Strawberry Protein|Bakoma|34||50|5.3|5.2|0.3|0|380
5900125001027|Wafle ryżowe naturalne|Pano|14|0|383|7.6|79|3.2|4|
20981587|Bacon Afumat Lidl|Pikok|39|1|267|14|0.8|23|0.5|125
5900385012528|Ketchup hot|Kotlin|44||97|1.3|21|0.5||
5900783004996|Ketchup łagodny|Heinz|44||102|1.2|23.2|0.1|0.7|
5900259115393|Krakersy wielozbożowe warzywa|Lay's|17||452|8.6|63|17|6.5|80
5900820005528|KRÓLEWSKI Z KOLNA cheese|MLEKPOL|31||347|26|0|27|0|
5901044035728|Majonez delikatesowy|Madero|45|0|689|1.1|2.3|75|0|
5900242003089|Mayonnaise Kielecki|Kielecki|45||631|1.9|2.2|68|0.1|
5900020004659|Nesquik|Nestlé|49||369|8.4|75.8|1.7|8.7|
5903189076314|Nussbeisser czekolada mleczna z całymi orzechami laskowymi|Alpen Gold|11||560|7.8|48|36|3.9|
59027904|Nutella|Ferrero|24||539|6.3|57.5|30.9|3.7|
4335619298057|Parówki Z Kurczaka|Pikok|38|1|201|14.4|2.5|14.6||
8719200011922|ProActiv|Flora|32|0|310|0.5|1.4|35||
5902899101651|Serek Almette z ziołami|Almette|31||238|7|3.1|22||15
5906425144587|Sos czosnkowy|Madero|48|0|408|1|8.1|41|0.8|
5900020000590|Chocapic|Nestlé|49||389|8.9|73.6|4.8|7.7|
5900820012229|Fresh milk|Mlekpol|34||60|3.2|4.7|3.2|0|
5907437369951|Granola z owocami|Vitanella|49|0|382|9.2|51.6|10.6|21.9|40
5900259133311|Lays paprika|Lay's|7||508|6.1|53|29|4.9|
5900512850023|Mleko polskie 2% - Mlekovita|Mlekovita|34||50|3.2|4.7|2|0|
20858087|Naturalny Twaróg Chudy|Pilos|30|1|96|20|3.5|0.2||
5900020035899|Owsiany Cheerios|CEREAL PARTNERS POLAND TORUŃ|49||383|10.4|65.7|6.3|10.3|30
5908260259334|Peanut & caramel HIGH PROTEIN BAR|OSHEE|11||506|27|30|32||49
5906827021585|Płatki Owsiane górskie|Vitanella|49|0|363|13|60|5.7|10|
20149307|Poultry and Pork Cabanossi|Pikok|38|1|428|21|6.4|35||
5902180020333|Rice Cakes With Sea Salt|Sonko|14||380|9.8|77|2.8|3.8|9
5900120064959|Salami cheese|Pilos|39|1|311|26|0.1|23|1.5|
5903767005101|Skyr|Fruvita|26|0|73|7.8|6.4|1.8|0|400
5901713020383|Sok z buraka|DAWTONA|66||32|0.7|7|0|0.5|300
5900512903484|Yoghurt Naturalny Typu Greckiego|Fruvita|28|0|124|3.6|5|10|0.5|
5900020038616|Crunchy Honey Nut|Nestlé|49||396|7.6|79|4.4|5.1|30
59007715|Dubai style chocolate|Delica Dore|11||560|8.9|47|37||
5900397006744|Dżem truskawkowy|Łowicz|22||142|0.5|35|0.5||280
5900562466212|Głodniaki szyneczka z fileta kurczaka|Kraina wędlin|40|0|104|20|2.8|1.6||25
8595588202356|Go Active Kaszka Proteinowa|Biedronka|29|0|81|8|8.7|1.5|0.2|200
5905108804107|Granola Inspired By Dubai Style Chocolate|One Day More|49||414|8.8|57.1|15.7|7.1|
4820154483629|Herbatniki Petit Beurre|Bonitki|13|0|440|8|70|14|2.5|20
5901414203467|Hit choclate|Bahlsen|13||496|6.9|64|23|6.9|
5903767001776|Kefir mleczna dolina|mleczna dolina|27|0|46|3.3|4.9|1.5|0|400
5906425121397|Ketchup junior|Develey|44|0|103|1.7|22|0.5|3.2|15
5901713012692|Ketchup pikantny|Dawtona|44|0|131|1.1|31|0.5|1.3|
5900259127778|Lay’s Max Strong Chilli & Lime|Lay's|7||517|6.8|52|30|4.6|
5900242001610|Majonez kielecki|Społem Kielce|45||631|1.9|2.3|68|0.1|
20857998|Masło ekstra 82%|Lidl|32|1|744|0.7|0.7|82|0|
5907437365489|Miami Hopki|Vitanella|49|0|356|9.2|73.7|2.1|7.3|30
5901939000794|Mleko wiejskie 3,2 %|Piątnica|34||60|3.1|4.7|3.2|0|
5901550002955|Muszyna|Skarb Życia|69||0|0|0|0|0|
5900820021092|Ser Salami|Światowid|31|0|343|25|0|27|0|
5900531004933|Skyr|Pilos|26|1|64|12|4.1|0|0|
5901801581031|Słodki sos chili|Asia Flavours|48|0|177|0|40|0|0.6|
20350437|Słonecznik łuskany|Alesto|21|1|616|21.4|5.1|53.9|12.6|
5905118036697|Sos chilli słodki|Asia Flavours|48|0|198|0.5|47|0|0.5|
5900397750807|Strawberry Jam|Łowicz|22||142|0.7|33|0.5|0|
5900928089390|TORTILLA placki pszenne pełnoziarniste|Pano|51||301|9.4|48|6.3|5.8|61
5900531000508|Twój Smak Naturalny|Piątnica|31||243|6|3|23|0|135
4056489582311|Tyrohova Svacinka Sif Karamel|Pilos|29|1|100|8|8.1|3.9||
5902620952187|Buns burger|Mr. big mouth|51||273|7.9|50.6|4|2.5|81
5902431271156|Cheese sticks|Lidl|31|1|302|27|1.6|21|0|80
4056489534457|Chipsy wielozbożowe o smaku Fromage|Snack Day|7|1|507|7.1|58|26.4|4.7|
5900397731554|Horseradish|Krakus|48||157|2.7|12|9.8|4.5|10
5900197028298|Jogurt naturalny gęsty|bakoma|28||58|3.3|4.9|2.8||
5900820026417|Jogurt Naturalny Grecki|Pilos|28|1|124|3.6|5|10|0|400
4056489119074|Ketchup pikantny|Kania|44|1|144|1.8|32.1|0.1|2.2|
5901044022872|Ketchup Premium|Roleski|44||123|1.9|27|0.4||
5901044027549|Ketchup Sycylijski Keto With No Added Sugar|Roleski|44||41|2|6.2|0.5||
5906245787476|Kiełbasa Krakowska Z Szynki|Kraina Wędlin|38|0|198|29|1.4|8.5||52
5902409704105|Mascarpone Cream Cheese|Delikate|31|0|392|3.4|4.9|40|0|250
5900617045553|Masło Orzechowe Waniliowe|Go Active|20|0|587|31|8.9|45|11|25
5900820009854|Mleko świeże|Mleczna Dolina|34|0|50|3.3|4.8|2|0|
20062057|Mleko świeże bez laktozy 2% tłuszczu|Pilos|34|1|49|3|4.7|2|0|
5900820000042|Mleko UHT 2%|Mlekpol|34||50|3.3|4.8|2|0|
5905454140065|Mozzarella|Delikate|31|0|234|17|1|18|0|125
5901939105109|Napój owsiany|Piątnica|25||37|0.4|6|1.3|1.2|
5907437368787|Nutty granola|Vitanella|49|0|478|9.9|58.7|21.1|6.7|
5900259133366|Oven Baked Grilled Paprika Flavoured|Lay's|7||442|5.5|70|15|5|110
5908230524226|Parowki z szynki|Tarczyński|38||268|14|3.5|22|0.7|
5900397734272|Pickled Dill Cucumbers|Krakus|57||31|0.6|6.5|0|0.4|30
7622202314698|Prince Polo Classic XXL|Mondelez|13||529|4.7|60|29|3.6|45
5900512984513|Ser Rycerski|Światowid|31|0|352|26|1.1|27|0|19
5902150593324|Serek biały puszysty|Delikate|31|0|240|7.2|3.2|22|0|50
5900820022280|Serek Wiejski Lekki|Pilos|30|1|85|12|2.5|3|0|200
5900197033544|Skyr Borówkowy|Bakoma|26||81|7|8.8|2||
5902409704785|Skyr Wanilia Jogurt Typu Islandzkiego|Fruvita|26|0|92|10.2|12.1|0.5|0|200
5901886039427|Sok 100% multiwitamina|Riviva|66|0|45|0.5|11|0.5||
5900334013378|Sok 100% Multiwitamina|Tymbark|66||47|0|11|0|0.9|
5901713020307|Sok z pomidora|Dawtona|66||19|1|3.1|0|1.2|300
5901882220614|Soy Sauce|TaoTao|48||27|3.8|2.7|0|5.5|
5905279941427|Chleb Pszenno-Żytni|Gursz|51||245|7.6|49.3|1.3|2.8|28
5900073021917|Chrupki o smaku zielona cebulka|Przysnacki|7||479|6.7|69|19|2.9|
5900567001746|Classic|Berlinki|38||225|13|2.8|18||250
5604127000360|Cookies czekolada & zboża|Vitanella|11|0|419|9.1|64|12|9.3|50
5901588018775|Czekolada wedel|E. Wedel|11||534|6.3|55|31|2.7|15
5905858670762|Dark Chocolate 85%|Meltié|11||565|11|18|46|11|20
5900397007147|Dzem z czarnych porzeczek|towicz|22||136|0.5|32|0.5||
5900512700014|Favita|Favita|31||230|10|7|18|0|270
5903895010237|Filety z makreli w sosie pomidorowym|Graal|36||170|10|5.6|12|1.3|
20760717|Frankfurterki z szynki|Balcerzak|38|1|232|18.5|0.4|17.4|0|
5906040063089|Jogurt naturalny|Zott Primo|28||67|4.8|4|3.1||180
5902409703313|Jogurt Typu Islandzkiego SKYR JAGODA|Fruvita|26|0|89|9.3|12|0||
5900512986210|Kefir naturalny|Pilos|27|1|51|3.4|4.8|2||400
5900820024390|Kefir Naturalny 1,5%|Mleczna Dolina|27|0|46|3.6|4.6|1.5|0|
5902495001034|Masło extra|Mleczna Dolina|32|0|744|0.7|0.7|82|1.4|
5900242001566|Mayonnaise|Kielecki|45||631|1.9|2.3|68|0.1|
5901248000911|Mild Tomato Ketchup|Wloclawek|44||106|1.7|23|0.5|1.2|480
5901432003117|Mleko|Mleczna Dolina|34|0|60|3|4.8|3.2||
4056489283423|Mleko bez laktozy UHT 1,5%|Pilos|34|1|46|3.3|4.8|1.5|0|
5905118086319|Mochi Z Nadzieniem Mango|Asia Flavours|15|0|354|1.1|70|7||30
5900168530911|Oat Smoothie|Vemondo|66|1|57|0.5|12.7|0.2|1|
5900567031965|Parówki z szynki|Kraina Wędlin|38|0|285|14|0.7|25|0.8|42
20793524|Pomidorki|Warzywniak|47||34|1.3|5.6|0.3|1.2|
5904988311859|Protein Bar Peanut Butter|DZIK|10||416|42|28|16|4.3|72
5901588400297|Ptasie mleczko|E. Wedel|11||449|3.5|58|22|1.4|9
8595588200758|Pudding Karmel|Go Active|29|0|77|10|6.3|1.3|0.1|200
5900001421307|Ryż|GoVege|25|0|65|0.3|13.4|1|0.4|200
5900820011529|Serek puszysty naturalny Łaciaty|Laciaty|31||249|5.8|4.8|23||
5900531004513|Skyr Jogurt Typu Islandzkiego|Piątnica|26||78|9.6|10|0||
5902409704198|Skyr truskawaka|Fruvita|26|0|83|9.3|10|0|0.3|
8586024420106|Tofu Wędzone|Go Vege|8|0|143|14|1.5|8.5|2|180
5900951312038|Top|Twix|11||502|5.6|64|25||21
5901044021875|Vege mayo|Go Vege|45|0|312|0|9.2|30|0|
5906203909124|Wafle ryżowe|Biedronka|14|0|379|9.4|78|2.6|2.8|6
5000159550567|Way 4) kcal Milky Way TM RESPO|Mars|11||447|3.8|71|16||22
5904988311408|WK DZIK - Ketchup|Dzik|44||40|1.8|7.1|0|2.7|
5901520000059|1.5|Muszynianka|69||0|0|0|0|0|
5901664003749|Berlinki Chicken|Animex Foods|38||181|15|1.1|13|0.2|250
5904378645649|Brzoskwinie w syropie|Nasza spiżarnia|74|0|64|0.3|15.1|0|1.1|205
5906207510074|Camembert|PRÉSIDENT|31||357|17|0.5|32|0|
5906207478251|Camembert naturalny|Delikate|31|0|270|18|0.5|22||
5901486011182|Chleb 7 ziaren|Revmod|51||262|8.8|33|9.1||
5604127000179|Ciastka wielozbozowe|Vitanella|13|0|423|9|65|14|13|
8595588200925|CocoJogu klasyczny|Go Vege|25|0|72|0.4|5.9|5.1|0.4|150
5900617015716|Crunchy Muesli bar - Nut & Almond|Sante|11||483|11|52|25|5.3|40
5900397006546|Dżem Wiśniowy|Łowicz|22||144|0.5|35|0.5||
20902438|Filet z piersi kurczaka|Pikok|40|1|113|22|1.7|2|0.6|13
5900512983073|Gouda wiórki|ŚWIATOWID|31|0|344|25|2.5|26||300
5907437369050|Granola z czekoladą i orzechami|Vitanella|49|0|473|8.6|62.3|19.8|5.6|40
5900928007264|Grilled tortilla wraps|Dijo|51||313|7.6|54|7.4||63
4056489810650|Gyros roślinny|Vemondo|8|1|265|21|5|17|4.2|75
5900820026257|High Protein Milk|Pilos|34|1|54|8|4.7|0.5||
5907517805515|Hummus klasyczny|Go Vege|46|0|249|7|9.5|19|5.8|
20901882|Hummus klasyczny|Chef Select|46|1|272|7.9|9.5|21|6.9|
5903767003176|Jogurt pitny skyr waniliowy|Fruvita|26|0|84|7|10.2|1.7|0.1|165
5000112679861|Juicy o smaku Brzoskwini i Hibiskusa|Fuze Tea|67||18|0|4.2|0||
5902481019197|Kasza bulgur|Plony Natury|55|0|348|11|70|1.5|6.2|
5900120005136|Kefir naturalny 1,5 % tłuszczu|Biedronka|27|0|44|3.2|4.5|1.5||200
5901044022896|Ketchup|Roleski|44||46|2.2|7.2|0.5|2|
5904906810372|Kiełbasa Żywiecka|Animex|38|0|216|22|0.5|14|0.1|50
5901939006048|Koktajl białkowy Truskawka & Banan|Piątnica|28||88|10.2|9|1.2||256
5908234811438|Lea Life Vanilla|Heappy Lea Life|13||494|2.8|67|27|1|
5901414204754|LEIBNIZ Choco MINIS|Bahlsen|13||490|7.9|66|21|2.5|
5907750624867|Mix z sałatą lodową|Vital fresh|50|0|23|1.1|3.8|0|1.6|180
5900120010277|Mleko UHT częściowo odtłuszczone|Mleczna Dolina|34|0|44|3|4.7|1.5||
5906207023031|Mozarella ser tarty|Sottile Gusto|31|0|286|24|2.5|20|0.2|
4056489124481|Mozzarella light|Pilos|31|1|157|19|1|8.5|0|
5901067411479|Multiwitamina Pomarańczowy|Dr Witt|66||20|0|4.8|0|0.2|
5903899246434|Napój Aloesowy z Cząstkami Aloesu|Riviva|69|0|20|0|5|0||500
5900587046765|Nasiona Chia|BakaD'Or|21|0|454|16.5|7.7|30.7|34.4|125
5907627471532|Natural Goat Cheese (noor)|Euroser|31||370|21.2|0|31.3|0|17
5900168530904|Oat Smoothie Apple Blueberry Pear|Vemondo|66|1|45|0.5|9.9|0.2|1|
5901886038550|Orange juice 100%|Riviva|66|0|43|0.6|9.8|0.5|0.3|200
5901473560303|Parówki sojowe klasyczne|Go Vege|38|0|182|18|4.9|10|0.7|
5904917980583|Pistacje Prażone Solone|Bakador|18|0|615|23|11|51|10|
5900316552178|Protein chocolate + coca soft cookie|Frank&Oli|13||451|18.1|29.3|20.5|20.4|50
5901713021526|Przecier Pomidorowy|Culineo|47|0|31|1.6|4.6|0.5|2|500
8595588201199|Pudding Proteinowy o smaku orzechowym z czekoladą|GO ACTIVE|29|0|87|10|7.4|1.8|0.5|200
5902180010334|Rice Cakes Natural|Sonko|14||382|9.9|78|2.5|0.3|9
5900531000652|Serek śmietankowy|Delikate|31|0|243|6|3|23|0|50
5901005007436|Serek wiejski|Delikate|30|0|99|11|2.5|5|1|200
5902409702446|Skyr Jogurt Typu Islandzkiego Truskawka|Fruvita|26|0|83|9.5|10|0|0.3|
5902409704815|Skyr Naturalny|Fruvita|26|0|67|12|3.8|0.5|0|200
5900512988108|Skyr Z Brzoskwinia I Marakuja|Mlekovita|26||72|10|8|0||
5900446018292|Sok Pomarańcza Ananas Marakuja|Vital Fresh|66|0|50|0.7|11|0|0|200
4335619307216|Sok tłoczony 100% pom., r.grejp., pitaja|Solevita|66|1|41|0.7|8.8|0|0.3|
8007780001212|Spody do pizzy na bazie mąki pszennej|Gustobello|0|0|301|7.5|48|8.1|2.3|140
5900562460111|Szynka Zawędzana|Kraina Wędlin|39|0|102|18|3|2|0|9
4014500521084|Śmietana 18%|Mleczna Dolina|33|0|188|2.6|3.1|18|0|
5905669653510|Tłoczone Jabłko z pigwą|Bracia Sadownicy|66||46|0|10|0||
4056489717591|Tofu|Vemondo|8|1|120|13.6|0.4|6.9|2.2|
4063367147470|Tortilla chips|Kaufland|7|4|482|7.8|60|22|6|
5900340017025|Tost maślany maslový toast|PANO|51||267|8.6|50|3.2|2|23
5903895641516|Tuńczyk kawałki|MARINERO|36|0|75|17|0.5|0.5|0|
5900820021979|Twaróg klinek półtłusty|Delikate|30|0|119|17|3.7|4|0|250
4335619400016|Vegan Tortilla Wraps Beetroot|Vemondo|51|1|296|8.4|51|5.8|2.6|
5907180344878|Wafle Maślane|Bonitki|13|0|459|7.1|73|15|1.6|13
4056489180975|Yogurt + Muesli Peach with Chocolate|Pilos|28|1|142|4|19.6|5|1.3|
4056489180227|Zupa Inspiracja Tajska|Chef Select|3|1|56|1.6|4.9|3.5|1.2|450
5902180640111|3 lekkie wafelki w mlecznej czekoladzie|Sonkos|13||463|7.9|60|20|5.5|12
8595229923411|Batony Orzeszki Zeimne Migdały Orzechy Włoskie Miód|Vitanella|11|0|545|15|40|35||35
4056489306351|Bio Hummus paprykowy|Chef Select|46|1|250|7.9|12|18|4.3|
5901886042694|Breakfast Smoothie|Vitanella|66|0|56|0.6|13|0|0|300
5901044023749|Caeser Sauce|Madero|48|0|294|2.5|11|26|0.3|15
5900259029041|Cheetos Cheese|Lay's|7||481|6.1|62|23|1.6|85
20859688|Chleb żytni z pełnego ziarna żyta, razowy|Lidl|51|1|227|6.9|33|5.4|9.5|
4056489978701|Choco Muszelki|Crownfield|49|1|368|8.8|73.2|2.9|6.7|
4335619190542|Chrupki z grochu smak papryka|Snack Day|7|1|382|13.2|62.9|6.9|7.5|50
5604127000377|Cookies Owies & Pszenica|Vitanella|13|0|460|8|65|17.4|6|50
5900531000942|Cottage cheese with strawberry|Piątnica|29||110|8.6|10|4||150
5907437362488|Cutaneous Muesli|Biedronka|49|0|398|8|59.4|12.6|7.7|
59052227|Danio smak waniliowy|Danone|29||106|5.5|13.1|3.5||
5900512987361|Delikate|Delikate|29|0|97|11|2|5|0|
5900397006805|Dżem truskawkowy|Rapsodia|22||140|0.6|33|0.1||30
5906716208042|Fasola czerwona|Nasza Spiżarnia|60|0|101|7.3|14|0.5|7|120
5900617042774|FIT cereal cookies without added sugar, with blueberry|Sante|11||421|8.2|71|14|3.8|13
5900020020918|Fitness fruits|Nestlé|49||366|7.7|74.1|2.8|6.9|30
4028856011106|Gnocchi Di Patate|GustoBello|1|0|168|4.4|36|0.2|0.9|250
5901005007528|Gouda|Światowid|31|0|338|25|1.1|26|0|
5907653104725|Hamburger Rolls Gluten Free|Balviten|51||258|3.6|52|3.2|3.7|70
5908234814460|Happy Swing Rolls Brownie|Flis|13||509|5.5|60|26.4|0|11
5907517805522|Hummus|Go Vege|46|0|267|7|13|20|3.7|
20901929|Hummus paprykowy|Vemondo|46|1|216|5.4|8.8|16|7.6|
5904194906658|Hummus paprykowy|Go Vege|46|0|242|6.1|12|17|8.1|160
20857967|Jogurt naturalny|Pilos|28|1|69|4.9|5.7|3||200
20267643|Jogurt naturalny kremowy|Lidl|28|1|70|6|4.8|3|0|
5900512999555|Jogurt naturalny typ grecki|MLEKOVITA|28||124|3.6|5|10|0|
5900512990187|Jogurt naturalny typu greckiego|Tolonis|28|0|124|3.6|5|10||50
5900643051122|Jogurt Pitny o smaku Stracciatella|Danone|27||59|8.3|5.4|0.5||270
5903767003022|Jogurt Pitny Proteinowy Banan|Go Active|27|0|73|8|6.7|1.5|0.5|230
5903767003015|Jogurt proteinowy|Go active|28|0|72|8|6.4|1.5|0.5|
5902409704242|Jogurt SKYR Naturalny|Fruvita|26|0|65|12|3.6|0|0|
5908230521522|Kabanos exclusive chilli|Tarczyński|38||535|27|4.5|45||105
5900120005624|Kefir naturalny 2%|Mleczna Dolina|27|0|51|3.4|4.9|2||
5900783009557|Ketchup Hot|Heinz|44||108|1.2|25.6|0.1|0.7|455
5900385503095|Ketchup Łagodny Mniej Kalorii|Kotlin|44||44|2|7.7|0.5||
5903949891386|Kiełbasa śląska|Kraina Wędlin|38|0|242|18|1.5|18||
5901002006524|Kiełbasa z weka|Stoczek|38|2|269|13|1|24|0.1|300
5900012005947|Klasyczne|Finuu|32||683|0.8|1.1|75||
5907471425224|Kremisie|Bonitki|13|0|483|6.9|66.4|20.7|6.9|12
5909000920620|Lasagne Bolognese|Dania Express Biedronka|52||172|7.5|15|8.8|1.5|225
5900820001506|Maślanka Mrągowska|Mlekpol|27||48|3.5|5|1.5||
5900587046598|Migdały Kalifornijskie|Bakador|18|0|661|26|4.1|58|9.5|
7622210025791|Milk & Cereals|Belvita|13||443|8.1|68|14|6.4|50
20820251|Mleko 0,5 UHT|Lidl|34|1|38|3.3|5|0.5||
5900820009915|Mleko 3,2%|Mleczna Dolina|34|0|60|3.2|4.7|3.2|0|
5900617041760|Mleko owsiane|Go vege|25|0|42|0.7|7.8|0.8|0.6|200
5900120011601|Mleko UHT|OSM Łowicz|34|0|60|3|4.7|3.2||
5902596191634|Mozzarella|Sottile Gusto|31|0|234|17|1|18|0|25
5907437369586|Musli 5 zbóż|Vitanella|49|0|350|11.1|62.1|3.8|11.3|44
5900020027702|Musli Chocolate & Banana|Nestlé|49||398|6.6|68.3|10.1|4.9|35
5907437360187|Musli owocowe|Vitanella|49|0|333|8.4|59.5|4.6|10|
5900084229517|Musztarda Francuska (lekko ostra)|Kamis|48||168|7.2|11|10||
5901044003611|Musztarda Sarepska|Roleski|48||127|5.2|11|5.6|0.1|
5906295839330|Naleśnik z jabłkami|Swojska Chata|56|0|118|3|22|1.7|1.1|400
5901886035559|Napój Wieloowocowy|Riviva|69|0|34|0.5|8.4|0.5|0.2|
5906827017137|Natural mix|PLONY NATURY|55|0|353|15|58|4.9|8.2|
5900587048578|Orzechy nerkowca|BakaDOr|18|0|596|21|22|46|5.2|
5900512300146|Oselka|Mlekovita|32||750|0|0|82|0|
5904356957108|Owsiane Bonitki z czekoladą mleczną|Bonitki|13|0|528|6.7|60|28|2.4|35
5907180325631|Płatki owsiane|Vitanella|49|0|363|14.1|54.1|7|13.5|
5901204000788|Podlaski pasztet drobiowy|Drosed|39||181|7|4|15||
4335619261174|Polędwica Sopocka|Pikok|39|1|113|18|1.3|3.9|0.5|
5900073020262|Prażynki solone|intersnack-poland|7||540|1.3|61|32|0.8|110
8595588201175|Protein pudding|go active|29|0|82|10|7.1|1.5|0.1|200
5900820027834|Protein+ Twarożek|Mlekpol|30||95|15|2|3||200
5997347543343|Roasted Sunflower seeds|BakaDOr|21|0|660|22|2|60|11.2|25
5903895630787|Sardynki w oleju roślinnym|Marinero|36|0|294|14|5|24|0|110
5903895630794|Sardynki w sosie pomidorowym|Marinero|36|0|206|14|5.4|14||110
5901005006934|Ser Gouda|Pilos|31|1|338|25|1.1|26||300
5902208000811|Ser Rycki Edam Exclusive|Spółdzielnia Mleczarska Ryki|31||360|27|2|28|0|13
5902495000037|Serek wiejski|Koło|30||97|11|2|5||200
5902409704877|Skyr Wanillia|Fruvita|26|0|92|10|12|0.5|0|200
8410261718224|Smoothie Owoce Leśne|Vital Fresh|66|0|54|0.6|12.6|0|1.6|
5900379139460|Sok 100% pomarańcza z witaminą C|Riviva|66|0|46|0|11|0|0.6|
4335619296244|Sok Pomarańcza 100%|Solevita|66|1|44|0.7|9.8|0.1|0.3|
5900449006913|Surówka Smakołyk|Mega Foods|50|0|91|1.6|8.2|5.3|2.2|450
5900449006654|Surówka z buraczków|Vital fresh|50|0|95|1.2|13.4|3.4|3.2|
20857936|Śmietana|Pilos|33|1|187|2.4|3.9|18||25
8586024422537|Tofu Naturalne|Go Vege|8|0|138|14|1.5|8|2|60
5900512501680|Twaróg klinek chudy|Delikate|30|0|96|20|3.5|0.2|0|250
5904988310746|Wafle czekoladowe|Dzik|13||390|7.1|81|3.4|3.9|11
4335619035195|Wafle Kukurydziane|Lidl|14|1|389|9.1|78|3|6.7|
4056489785194|Wegańskie plastry kanapkowe|Vemondo|8|1|104|4.2|8.8|5|3.5|
5907180333568|Zupa pomidorowa z makaronem orzo|Biedronka|3|0|34|1.6|5.9|0.4|1.4|450
8719200267268|100% roślinna|Flora|8||315|0.4|0.4|35|0|
5900617043924|Almond butter|Go Active|20|0|624|27|1.5|54|12|
5900567009681|Berlinki classic|Morliny|38||225|13|2.8|18|0.1|
5905784300221|BIO rukola|Carrefour BIO|64|3|16|2.5|0.2|0.7|2|
5900672003833|Biszkopty|Bonitki|13|0|391|9.5|67|8.8|2.8|10
5906207478626|Camembert z czarnuszką|Delikate|31|0|276|18|1.1|22|0.8|
5901713002327|Canned tomato|Nasza Spiżarnia|47|0|21|1.1|3.1|0.5|1.1|120
5900617043931|Cashew butter|Go Active|20|0|608|21|19|48|7.9|25
4056489474296|Cashew spread with raspberry|Deluxe|20|1|605|19|31|44|4.7|
5900120064867|Cheese|Pilos|31|1|338|26|0.1|26||
5900340001758|Chleb wiejski|Pano|51||232|6.8|47|1.2|3.2|30
5901549519211|Chleb wieloziarnisty|Gwóźdź|51||272|9.8|46|4.1|5.4|28
5907437366059|Choki|Vitanella|49|0|375|8.9|74.5|3.1|6.8|30
5908221108213|Chrupki kukurydziane|Tygryski|7||384|8.8|83|1.5|1.9|
4056489262565|Chrupki o smaku ketchupu|Snack Day|7|1|506|5.7|68|23||
5900617041456|Coconut drink|Vemondo|25|1|18|0.9|2.2|0.5|0.3|200
4335619239630|Coral granola|Crowfield|49|1|406|9.8|48.6|13.9|23.8|
5907437361214|Corn Flakes|Vitanella|49|0|386|8.5|82.7|1.8|2.3|30
5900820011512|Cream cheese|Mlekpol|31||250|5.8|4.9|23||135
5905187130142|Crunchips Chakalaka|Lorenz|7||515|5.7|51|31|4.7|
4335619007819|Crunchy Z Orzeszkami|Crownfield|49|1|467|11|62|18|6.3|
8003938010976|Dessert Turamisu|GustoBello|15|0|270|4|34|12||
5900512980119|Ekologiczny Kefir|Mlekovita|27||50|3.3|4.7|2||200
4335619191099|Filet pieczony z piersi kurczaka|Pikok|40|1|129|20|2|4.5||
5901960048161|Fish spread with rice|Dega|36||150|4.8|11|9.4||135
20147242|Free-range eggs|Lidl|35|1|125|11.2|0.5|8.6|0|57
5900120070059|Full fat curd cheese|Twarog|29||144|15|4|7.5||
5900102028481|Gorzka 64% cocoa|Wawel|11||568|8.7|36|41|1.7|18
5902377002111|Gouda Ser Topiony|Światowid|31|0|203|11|6|15||
5905108803537|Granola Berry Muffin|One Day More|49||401|9.7|62.8|10.2|9.5|
4056489623021|Granola Brownie|Lidl|49|1|461|9.4|64|17|7.1|
5906716205096|Groszek konserwowy|Nasza spiżarnia|61|0|77|5.6|8.6|0.5|7.5|
20900441|Ground beef|Lidl|41|1|226|19.3|0|16.5|0|
5908252826360|Gyros roślinny na bazie grochu|Go Vege|8|0|300|22|8.7|19|3.1|75
20481148|Hamburgery|Dania Express|5|0|214|15|6.6|14|1|50
5904194906665|Hummus pomidorowy|Go Vege|46|0|224|6.7|12|15|7.2|
5904194906696|Hummus z ciecierzycy spicy salsa go vege|Go Vege|46|0|204|5.5|8.8|15|5.9|80
5906750296111|Jaja ekologiczne|goBIO|35|0|138|13|0.5|9.5|0|
5900352004044|Jeżyki Kokos imp|Goplana|13||483|5.2|63|23||16
20933463|Jogurt naturalny bez laktozy|Pilos|28|1|66|4.9|4.8|3|0|200
5903767006719|Jogurt Naturalny Kremowy|Mleczna Dolina|28|0|71|4.4|6.5|3||200
5903767003671|Jogurt pitny 0% śliwka|Fruvita|27|0|41|3.7|6.2|0.2|0|200
5903767003251|Jogurt pitny truskawkowy|Fruvita|27|0|83|7.6|9.7|1.5|0.2|
5903767003657|Jogurt pitny z owocami leśnymi Fruvita|fruvita|27|0|69|2.8|11.8|2|0.2|
5900977011595|Kasza manna|Plony natury|55|0|339|10|71|1|2.8|50
5903767001097|Kefir Malinowy|Mleczna Dolina|27|0|63|3.2|9.5|1.3|0.5|200
5900020042736|KitKat płatki|Nestlé|49||420|7.9|69|10.9|6.5|30
5900316552123|Kokosowe miękkie ciasteczko|Frank&Oli|13||414|7.1|28|24|29|50
5900617040237|Krem orzechowy smak wanilia|Vitanella|20|0|577|31|8.9|45|11|25
5904356951212|Kruche ciastka|Bonitki|13|0|458|5.2|62|21|1.5|28
5907616901996|Lactose-free extra butter|Mleczna Dolina|32|0|745|0.7|1|82||
5906730621100|Łosoś plastry wędzony na zimno|Marinero|36|0|191|20|0.2|12|0|
5900951314537|M&ms minis|M&M's|11||490|5.5|70|20||38
5905477004184|Masło 83|pilos|32|1|753|0.7|0.7|83|0|
5201049132317|Masło Orzechowe Crunchy|Vitanella|20|0|617|24.8|16|49.2||
5900512983264|Masło osełkowe ekstra|Mleczna Dolina|32|0|746|1|1|82|0|
5900587043122|Mieszanka egzotyczna|BakaD'Or|18|0|454|6.7|49|24|7.4|
5900316552185|Miękkie ciastko czekoladowe|Frank&oli|13||410|8.9|32|22|24|50
5902666643490|Mix Sałat Z Rukolą|Vital Fresh|64|0|16|1.6|1.1|0|2.7|20
4070700632029|Mleko owsiane barista|Take it veggie|25||70|1.1|8|3.5||
5900512988016|Mleko spożywcze 3,2%|Pilos|34|1|60|3.2|4.7|3.2|0|
5905784329192|Mleko UHT 0.5%|Carrefour|34|3|35|3|4.7|0.5|0|
5907627470139|Mozzarella Formaggio v náleve|Euroser|31||247|18|1|19|0|125
4056489584421|Mus Jabłko & Morela|Solevita|70|1|55|0.4|12.3|0.2|1.3|
5900353555705|Musss|Zozole|12|3|397|0|97|0||75
5901135025737|Mustard Classic|Prymat|48||117|4.9|8.8|6.3|0.1|
5900001421710|Napój owsiany cynamonowy|go vege|25|0|53|0.4|5.5|3|1.3|200
9020200020050|Napój ryżowy z wapniem, UHT|Mona Naturprodukte|25|0|54|0.2|11|1|0.3|200
5908230526602|NATURALNIE 100% PARÓWKI z SZYNKI|Tarczyński|38||291|15|1.3|25||
4056489894353|Nuez Macadamia|Alesto|18|1|760|8.3|4.8|77.1|6.7|
4335619261235|Nuggetsy Roślinne z boczniakami|Vemondo|8|1|298|10.2|23|18|1.8|175
5907437367919|Orito kakaowe|Vitanella|49|0|442|7.7|61.6|17.5|3.5|
5900168530959|Owsiane smoothie owoce lata|Vemondo|66|1|42|0.7|9|0.2|0.5|
20639747|Owsiankaowoce i orzechy|Lidl|49|1|369|11.9|57.1|8.2|9.5|70
5908226814737|Parowki 100% polskiej szynki|Goodvalley|39||312|14|0.9|28||34
5901473560396|Parówki Sojowe Pikantne|Go Vege|38|0|241|8.9|3.6|20.2|4.5|50
4335619033870|Penne Z Kurczakiem|Chef Select|52|1|139|10.4|14.2|4.3|1.1|400
8015559001332|Pesto alla genovese z bazylii bazalkowe|GUSTOBELLO|48|0|401|4.7|7.6|39|2.2|
5900196011369|Pieczona Pierś Z Kurczaka|Kraina Wędlin|39|0|119|22|1.8|2.5|0.5|25
5901398069936|Pierogi z kapustą i grzybami|Nasze smaki|1|0|146|3.9|23|3.8|2.5|400
8410762861023|Pizza z kurczakiem|Donatello|0|0|223|13.7|25.2|7.2|1.6|200
5900331602155|Poledwica drobiowa|KRAINA WEDLIN|41||100|18|2.5|2|0|50
5901713002198|Pomidory Pokrojone|Nasza Spiżarnia|47|0|19|1.1|3.2|0|1.1|200
5900320001334|Prezel|Lajkonik|17||409|12|72|7.3|3.6|
5906040063225|Primo śmietanka 30%|Zott|33||293|2.3|3.4|30||
20288723|Promienna Roślinna|Lidl|8|1|180|0|0|20||10
5900316552192|Protein cranberry + vanilla soft cookie|FRANK&OLI|13||402|20.4|26|19.5|20.5|50
5902057005623|Protein Kefir|GO ACTIVE|27|0|59|7.2|4.5|1.4||420
8595588200727|Pudding Proteinowy czekolada|GO Active|29|0|81|10|6.4|1.5|0.9|200
8595588201182|Pudding proteinowy smak caffe latte|GO ACTIVE|29|0|81|10|6.9|1.5|0.1|200
5903767003480|PURE Jogurt + Mango Banan Marakuja|Fruvita|28|0|88|3.9|10.6|3.1|0.8|
4335619161511|Rice Pudding|Pilos|29|1|94|7.9|10.6|2.3||200
4056489880899|Sajgonki z warzywami|Chef Select|56|1|223|3.1|29.1|9.8|2.8|200
4056489766537|Salami wieprzowo-wołowe|Lidl|39|1|391|21|2.4|33||
5900857010380|Ser Radamer|Światowid|31|0|343|26|1.3|26||
5900512700090|Ser sałatkowo-kanapkowy półtłusty|Mlekovita|31||188|13|7|12|0|
5907180313560|Ser tarty Grana Padano|GustoBello|31|0|398|33|0|29|0|25
4056489882572|Ser tarty parmezan|Pilos|31|1|389|32|0|29||10
5900531011139|Serek homogenizowany ciasteczkowy|Piątnica|28||127|6.6|12|5.8||
5900643048580|Serek homogenizowany waniliowy|Danone|28||101|5.5|12|3.4||120
5900820024161|Serek śmietankowy Lidl Prosty|Lidl|31|1|249|5.8|3.7|23||
5900120072183|Serek wiejski lekki|Biedronka|30|0|83|11|3|3|0|200
20858018|Serek wiejski naturalny|Pilos|30|1|99|11|2.5|5||
5900512987675|Serek wiejski naturalny|Pileje|30|1|97|11|2|5|0.4|
5903767003169|Skyr mango marakuja|Fruvita|26|0|82|6.7|10|1.6|0.2|330
5900197031755|Skyr Naturalny|Bakoma|26||80|7.5|8|2|0|
5902150595496|Skyr w tubce|Fruvita|26|0|89|9.4|12.4|0.2|0.2|
5902409703771|Skyr Waniliowy Typu Islandzkiego|Fruvita|26|0|93|10.2|12.1|0.1||
5900820000455|Smietanka laciata|Łaciata|33||292|2.2|3.3|30||
5907180335937|Smoothie - marchewka|Vital Fresh|66|0|41|0.6|9|0|0.8|
5900446018629|Sok 100% Jabłko|Vital Fresh|66|0|42|0|10|0|0|
5901886041505|Sok 100% pomidorowo-warzywny|Riviva|66|0|23|1|3.1|0.5|1.9|300
5901425841832|Sok Marchew Banan|Vital FRESH|66|0|39|0.7|8.2|0|1.1|150
4335619307193|Sok pomarańczowy z miąższem pomarańczowym|Lidl|66|1|41|0.7|9|0|0.2|239
5906425142958|Sos 1000 wysp|Madero|48|0|271|0.7|11|25|0.6|15
5900049823026|Świderki|Lubella|53||351|13|70|1.4|3|
20820299|Świeże mleko 2%|Lidl|34|1|49|3|4.7|2|0|
5900928087938|Tortilla Wraps Weizen|K-Classic|51|4|310|9.9|52|6.5|2.3|370
5900643047699|Truskawka Kiwi|Activia|28||60|2.9|10|0.9||
8412604989292|Tuńczyk Jednolity w oleju|Marinero|36|0|251|20|0|19|0|52
5900531004025|Twaróg wiejski tłusty|Piątnica|30||147|15|3.7|8|0|
5907437367254|Vitanella Granola z czekoladą|Biedronka|49|0|468|9.2|63.6|18.4|5.6|
5907471421172|Wafelki pryncypałki kakaowe|biedronka|13|0|527|5.1|59|29|3.6|
5903111175115|Wafle|EuroWafel|13|0|411|10|79|5.2|2.9|
5900643025178|Activia yaourt à boire myrtille|Danone|27|2|60|2.9|10|0.9|0.2|300
8595229923398|Barony|Vitanella|11|0|477|11|50|25|5.2|35
5901888021307|Baton wysokobialkowy karmelowy|Go active|11|0|390|32|37|16|2.7|40
5905186300003|Baton wysokobiałkowy Peanut Butter|Go Active|10|0|388|25|23|17|21|40
4056489281795|Bio rukola|Chef Select|64|1|19|2.9|0.2|0.2|2.6|
5900197027956|Bon Creme jogurt kremowy kokos&migdał|Fruvita|28|0|123|2.8|13.8|6.3|0.1|
5900751006250|Burger z kurczakiem|Dania Express|5|0|260|12|9|20|0|50
8008560008483|Cantuccini|Gadeschi|13|0|453|9.9|63|17|3.7|
5900197017575|CAPPUCCINO COFFEE milk drink UHT|Bakoma|68||61|3|9.2|1.3|0.2|240
5901696000013|Chicken Pâté|Profi|40||187|8.6|6.3|14|0.7|131
5900259097552|Chipsy ziemniaczane solone|Lay's|7|0|549|6.1|53|34|4.4|
20319205|Chleb torfowy z mąką pełnoziarnistą|Piekarnia w sercu Lidla|51||250|9.5|45|2.1|6.9|
4056489810773|Chleb Wieloziarnisty|Lidl|51|1|286|11.2|41.2|7.3|5.3|
20859671|Chleb żytni ze słonecznikiem i płatkami owsianymi|Piekarna w sercu Lidla|51||236|6.2|34|6.3|9.1|
5907778535299|Chłodnik z burakami|Pilos|3|1|98|2.2|8.7|5.9|0.6|250
5900910009856|Chocofini krem o smaku czekoladowym|Biedronka|24|0|573|3.1|51|39|2.7|50
5904356950444|Ciastka owsiane 0% dodanych cukrów|Bonitki|13|0|479|5.8|57.6|29.1|3|33
3046920020640|Ciemna czekolada malinowa|Lindt|11||536|6.1|52|32|0|
5907180335166|Cola Original Zero|Biedronka|69|0|0|0|0|0||330
20858698|Corn Waffles|Tastino|15|1|385|9.5|77|3|6.9|35
5900120070639|Cottage cheese|Delikate|30|0|101|11|3|5|0.2|
8000500463055|Crispy Coca|hanuta|13||509|7|62.1|25||22
4337185624391|Crispy Paprika Stacked Chips|K-Classic|7|4|523|3.9|58|30|2.7|
4335619007833|Cruchy z czekolada|Crownfield|11|1|453|8.9|65|16|6.6|50
5902533422951|Crunch almond|Marletto|9|0|345|4.7|30|23|1.4|86
4335619035447|Curry chicken with rice|Kania|56|1|133|7|18.4|3.3|0.6|420
5901588026374|Czeko tubka czekoladowa|E. Wedel|11||565|7.1|51|37|2.3|25
5900915035133|Dark Chocolate Intense Cocoa 85%|Meltié|11||585|11|22|47|14|20
5906747308438|Delicje Szampańskie Pomarańczowe|Mondelez|13||360|3.4|70|7.1|1.4|29
4056489358473|Dżem Wiśniowy o obniżonej zawartości cukrów|Lidl|22|1|135|0.4|32.8|0.1|0.5|
5900397742437|Dżem z truskawek i limonki niskosłodzony|Łowicz|22|6|141|0.5|34|0.5||280
9002490287115|Energy Drink|Red Bull|69||46|0|11|0||
5901713002143|Fasola czerwona konserwowa|Dawtona|60|0|101|8.1|12|0.6|7.7|120
5903345004045|Filet z indyka|Krakus|39||107|22|2.5|0.9|0.1|11
5900120064942|Gouda|Pilos|31|1|334|25|0.1|26||18
5900512110158|Gouda Slices|Mlekovita|31||334|25|0|26||
5907437369043|Granola z białą czekoladą i truskawkami|Vitanella|49|0|457|8.7|63.4|17.3|6.5|40
5907437369319|GRANOLA z nasteczkami w wstienkami|Vitanella|49|0|413|9.9|64.4|13.3|7.9|
4335619324978|Greek Style Youghurt Honey|Pilos|28|1|131|2.6|12.7|7.5|0|
5900497046725|Green|Lipton|67||10|0|2.4|0|0|
5902481018633|Groch Łuskany|Plony Natury|60|0|301|20|42|1.8|19|
4335619127524|Hummus z pastą sezamowa i pesto bazyliowym|Vemondo|46|1|305|7.3|9.5|24.7|7.8|220
20072452|Ice Cream With Dried Fruit And Nuts|Ballino|9|1|210|3.5|24|11|1|50
5900001421611|Inne nie mleko|Go Vege|34|0|52|1.1|3.7|3.5|0.6|200
5900977011564|Jasmine White Rice|Plony Natury|54|0|346|7.6|77|0.5||
5900197032684|Jogurt KREMOWY z bananami, kawałkami czekolady i granola|Bakoma|28||178|3|24|7.5|1|230
5904609001220|Jogurt Naturalny Bez Laktozy|Polos|28||67|4.4|5.5|3|0|
5903767003640|Jogurt pitny|Fruvita|27|0|69|2.8|9.9|2|0.1|400
5900197028540|Jogurt pitny brzoskwinia|pilos|27|1|69|2.7|11|1.6|0.2|400
5900643052341|Jogurt Pitny Mango|YoPRO|27||60|8.3|5.5|0.5||270
5903767007563|Jogurt pitny o smaku suszonej śliwki 0% tłuszczu|FruVita|27|0|41|3.7|6.2|0.5||200
5900820024819|Jogurt Protein+ pitny truskawkowy|łaciaty|28||63|7.3|5.1|1.5|0|360
5900820028077|Jogurt Typ Grecki Bez Laktozy|Łaciaty|28||124|3.6|5|10||
5903767004647|Jogurt Waniliowy|Fruvita|28|0|87|2.7|13|2.5|0.5|
5903767004616|Jogurt Z Granola I Porzeczkami|Fruvita|28|0|167|3.2|20.7|7.6|1.2|230
5908230528057|Kabanos Exclusive Cheese|Tarczyński|38||493|25|2.7|42||
5903767000441|Kefir Naturalny Bez Laktozy|Mleczna Dolina|27|0|42|3.3|3.7|1.5|0.5|400
5900783010478|Ketchup pikantny 0 dodatku cukru|Heinz|44||33|1.5|6.2|0|1.1|15
5906190374578|Kiełbasa z szynki SĄDECKA|Kraina Wędlin|38|0|229|19|0.5|17|0|75
5900567018706|Kiełbasa żywiecka z szynki|Kraina Wędlin|38|0|216|27|0.1|12||
4056489717447|Kiełbaski roślinne w stylu węgierskim|Vemondo|8|1|297|22.8|13.1|15.8|5.7|
5903111916473|Konserwa mięsna z dziczyzny z dodatkiem mięsa wieprzowego|Strzała|41|0|226|13|2.5|18|1|
5902431274881|Kozi|Światowid|31|0|364|22|0|31|0|20
5901749015124|Krem orzechowo-kakaowy bez dodatku cukrów|Nuss Milk|24||540|6.5|51|37||
5900617036834|Krem z orzeszków ziemnych|Go Vege|20|0|631|26.2|9.6|51.9|8.3|25
5901713008756|Kukurydza słodka|Dawtona|59|0|77|2.9|11|1.8|2.8|143
5906827023152|Kuskus Perłowy|Plony Natury|55|0|356|12|72|1.5|3|
5901939002019|Lactose free fresh milk drink|Piątnica|34||44|3.9|2.6|2|0|
8001665725521|Lasagne Bolognese|Giovanni Rana|52||170|9.1|12|9.1|1.7|
5900446019275|Lemonade lemon-mint|Riviva|69|0|25|0|5.9|0|0|500
5902335332250|Łosoś Kawałki W Sosie Pomidorowym|Marinero|36|0|162|12|5.7|10.2||150
4056489061052|Masło ekstra|Pilos|32|1|744|0.7|0.7|82|1.4|
5900562485114|Mielonka Tyrolska|Kraina wędlin|41|0|213|12|4.1|16||39
5900587046611|Mieszanka Bakaliowa|BakaDOr|18|0|515|16|31|35|7.9|
5905617006498|Mieszanka orzechowa|BakaDOr|18|0|637|19|5.4|57|12|
5900907005922|Mieszanka warzywna z kukuyrdzą|Nasza Spiżarnia|63|0|34|1.5|4.6|0.5|2.7|
5900352002361|Milk chocolate - coated biscuits|goplana|13||470|5.4|66|20||16
7622202325663|Milka|Prince Polo|11||526|5.2|63|28|2|45
5905187001213|Monster Munch|Lorenz|17||523|1.9|65|28|1.6|
5908311709566|Morlinska z piersia kurczaka|Morliny|38||187|17|0.6|13||
5906040064079|Mozzarella LIGHT|Delikate|31|0|157|19|1|8.5||31
5907437367940|Muesli|Vitanella|49|0|370|9|59|8.7|9.6|
5901958614484|Mus 100% owoców|Vital Fresh|70|0|60|0.6|13|0|1.1|
8595588205616|Mus proteinowy o smaku czekoladowym|Go Active|70|0|83|10|6|1.8|1.2|
4335619109919|Musli owocowe|Crownfield|49|1|355|9.4|60.4|6.3|9.4|
4335619191037|Musli Prazone Z Owocami|Crownfield|49|1|448|9.3|68|14|6.5|
5906425111374|Mustard Horcice kremzska|Develey|48||147|5.8|18|5.8||
5901088012983|Napój gazowany Vital Red|Polaris|69|0|20|0.5|4.9|0.5||
9020200029152|Napój sojowy|Go Vege|25|0|44|3.3|3.2|1.8|0.8|
4335619307230|Nectarine Fresh Juice|Lidl|66|1|46|0.6|10.2|0||
4014400910810|Nimm2 Soft|Storck|12||379|0.1|87.5|3.4||5
4335619095793|Nuggetsy Z Kurczaka|Chef Select|40|1|241|14|18|12||
5900617041470|Oat Drink|Vemondo|25|1|31|0.4|5.7|0.7|0.3|200
5904194003753|Ogórki kiszone|Nasza spiżarnia|57|0|10|0.8|0.7|0.5|0.6|
5900587043696|Orzechy pekan|Bakador|18|0|730|9.8|3.5|73|10|25
20984045|Orzeszki ziemne w skorupce o smaku zielonej cebulki|Alesto|18|1|519|14.7|43.9|30.5||200
8595588204374|Owies|Go Vege|25|0|55|0.6|7.8|2.1||
5900617041104|Owsiane|I♥Vege|25||31|0.4|5.7|0.7|0.3|
5907437366967|Owsianka ananas, kokos|Vitanella|49|0|415|10.8|51.2|16|11.7|
5905108803773|Owsianka z bananami i truskawkami No Sugar|Vitanella|49|0|374|12.6|63|5.9|9.2|
5905108803759|Owsianka z czekoladą|Vitanella|49|0|384|10.9|58.8|8.6||
5908230524592|Paluszki drobiowe z wieprzowiną|Tarczyński|17||532|27|3.4|45||
5900320002614|Paluszki Solone|Lajkonik|17||374|12|71|3.6||
5900567019727|Parówki z piersi kurczaka|Krakus|38||185|16|1|13||200
8015559005507|Pesto verde veganes|Kaufland|48|4|319|3.8|7.5|30|1.7|190
4056489059806|Pieczywo chrupkie Żytnie|Lidl|14|1|353|8.7|72|0.9|11|7
5900881725106|Pierniki Nadziewane W Czekoladzie|Bonitki|13|0|366|5.9|70|6.2|3.8|200
4335619349827|Pierożki gyoza z mięsem wieprzowym|Chef Select|1|1|191|6.3|26|6.8|0.5|
20651541|Pita Pszenna|Tastino|51|1|243|8.4|48.5|1|3|80
4335619034266|Pizza 4 sery|Chef Select|0|1|288|13.9|28.4|12.8||
20817961|Płatki jaglane|Crownfield|49|1|363|10|74|2.5|2.5|
5908230514647|Polutry kabanos sausages|Tarczyński|38||290|24|5.8|18|0|
5901696000051|Poultry pâté with tomatoes|Profi|41||187|8.4|6.7|14|0.6|
5907437364741|Premium musli|Vitanella|49|0|398|8|59.4|12.6|7.7|40
20310196|Prosciutto Crudo Premium|Dulano|39|1|226|27|0.3|13|0|
5900587049292|Protein Mix z bobem i ciecierzycą|BakaDOr|15|0|509|23|28|31|12|50
20146986|Rice cakes natur|Tastino|14|1|386|10|77|3.4||
5906936681694|Ryż biały długoziarnisty|PLONY NATURY|54|0|344|7.1|77|0.6|0.7|50
20073664|Salam de porc si vita, cu ardei|Pikok|38|1|440|22|2.4|38|0|
4068706145445|Sandwich Wafers|Biscotto|13||501|12|56|25|2.2|26
5903895630800|Sardynki w sosie paprykowym|Marinero|36|0|171|11|4.7|12|0|110
5905427030249|Schab roztoczański pieczony na maśle|Biedronka|41|0|168|24|1|7.5||10
5900857011769|Ser Carski|Pilos|31|1|343|26|1.3|26|0|
5900512130408|Ser Gouda|Światowid|31|0|334|25|0|26|0|334
5900512110370|Ser morski|Światowid|31|0|321|24|0|25||18
5902150590989|Serek twarogowy śmietankowy|Delikate|31|0|241|7.6|3.2|22||50
5903767006054|Skyr pitny bez dodatku cukru, wiśnia|Fruvita|26|0|64|7.5|8.9|0.2|0.1|360
8410171014836|Smoothie Ogórek Burak Seler Jabłko Banan|Vital FRESH|66|0|47|0.6|10.2|0.3|0.7|
5908226814874|Soczysta Szynka 100% Mięsa|Dolina Dobra|39||110|22|0|2.3||
8718096163609|Sok 100% Jabłko Jagoda Limonka|Vital Fresh|66|0|48|0.2|11.7|0|0.5|
40897615|Sok 100% Marchew Banan|Solevita|66|1|38|0.7|7.8|0.5|2.7|330
4335619307421|Sok 100% tłoczony jabłko|Solevita|66|1|45|0.1|10.4|0.1||
5901886025611|Sok pomarańcza 100%|Riviva|66|0|44|0.6|10|0.5|0.3|200
5900446017509|Sok pomarańcza grejpfrut pitaja|Vital fresh|66|0|43|0.7|8.7|0|0|200
5907180331434|Sok Pomarańczowy|Riviva|66|0|46|0.6|11|0||200
5906716208240|Sos boloński|Culineo|48|0|53|1.6|8.8|0.8|0.8|130
4056489537274|Sos do frytek|Kania|48|1|508|1|5.5|53.5|0.1|
5906425141340|Sos hamburger|Madero|48|0|287|1.6|12|25|0.8|
5900449006890|Surówka Colesław z białej kapusty|Vital Fresh|50|0|100|1.5|8.2|6.3|2.2|
4056489766315|Sznycel roślinny|Vemondo|8|1|223|15.3|16.3|10.1|2.9|200
5903895039023|Śledź w sosie pomidorowym|Amerigo|36|0|192|13|17|7.6|1.5|170
20857912|Śmietana 12%|Pilos|33|1|136|3|4|12||25
20857929|Śmietana 18%|Pilos|33|1|189|2.7|4|18||
5900120023185|Śmietanka|Mleczna dolina|33|0|344|2|3|36||
5902166397862|Tabbouleh z mięta i pietruszką|Fit & Easy|50||66|2.2|9.5|1.9|1.2|180
5900928089208|Tortilla|Pani|51||312|9|52.3|6.9|2.8|61
5904215138563|Tortilla pszenna orkiszowa|Auchan|51|2|276|9.3|43|5.6||60
5900928089444|Tortilla Salted Chips|TOP|7||477|5.8|61|22|6.2|25
4056489061366|Tost maślany|Tastino|51|1|265|8.6|50|3|2|
5903337007399|Tradycyjnie masło z Łosic|ZM Laktopol-A|32|9|760|0.8|0.6|82|0.5|
5906190725264|Tuńczyk Jednolity w Oleju Słonecznikowym|Marinero|36|0|186|26|0.1|9|0|52
5900344201109|Tuńczyk w sosie własnym|Lisner|36||99|23.5|0|0.5|0|
5902298008001|Twaróg chudy|Delikate|30|0|84|17|2.9|0.5|0|250
5902298008025|Twaróg półtłusty|Delikate|30|0|107|14|3.8|4||250
5901005007405|Twaróg sernikowy|Delikate|30|0|92|10|4|4||
20858100|Twaróg tłusty|Pilos|30|1|148|15|4|8||
5900531004049|Twaróg Wiejski Chudy|Piątnica|30||90|19|3.5|0||
8595229926559|Vitanella Bars|Emco|11|0|546|15.1|40|34.3|6|35
5900125008750|Wafle Kukurydziane z Kaszą jaglaną i Pieprzem|PANO|14|0|386|11|77|2.8|5.5|5
5903246568431|Żelki malinowe|Haps!|12|5|343|1.7|73.3|1.7|7.7|30
5900672302042|Active Peanut Butter|PrimaVika|20||580|26|12|46|7.3|470
5902899115771|Almette ser twarogowy|Hochland|31||258|7.1|3.5|24||15
7622201727819|Apelsinkrokant|Marabou|11||531|4.3|61|29|1.8|7
5904467432501|Ayran napój turecki|Maluta|27|2|34|2.1|3|1.5||
5900749610537|Banana Chocolate musli|Vitanella|49|0|430|7.8|67|13|7|
5900001421475|Barista owies|Go vege|25|0|58|1.7|5.5|3|0.9|200
8595229923435|Batony|Vitanella|11|0|540|14|43|33|6.3|35
5901784165846|Berlinki pui|Berlniki|38||404|24|5|32||
5907070001164|Blue z niebieską pleśnią|Delikate|31|0|366|20|1.8|31|0|
4056489922575|Bread|Lidl|51|1|254|9.3|48|2||
8592601115686|Brzoskwiniowe Krążki|Candi|12|0|344|3.8|81|0|0|27
5900864727806|Bułeczki śniadaniowe|Pano|51||350|9.5|50|12|1.8|40
20149642|Bułka tarta|Lidl|51|1|355|12.5|71|1.2|7.3|
5907377309888|Burger Bun|Pano Burger Master|5||262|9.9|45|3.9|3.3|80
5907180333544|Burrata|GustoBello|31|0|254|10|1.8|23|0|125
4337185490811|Butter Biscuits - Dark Chocolate|Kaufland Classic|13|4|509|6.4|57|27|6.1|
5905784358505|Butter Extra|Carrefour|32|3|745|0.7|1|82|0|
5901390006083|Camembert naturalny|Turek|31||330|18|1.5|28||
5901390006489|Camembert Zielony Pieprz|Pilos|31|1|288|18|0|24||120
8008560010769|Cantuccini|GustoBello|13|0|431|7.5|74|11|3|
5900449006661|Carottes râpées|Vital Fresh|56|0|90|0.9|11|4.2|3.1|
5907799013301|Chicken Strips|YEEMY|40|0|184|19|8.8|7.9|1|
5903496039354|Chili filety śledziowe|Marinero|36|0|282|7.2|4.4|26|0.9|
5900073021269|Chipsy smak serek Fromage|Top|7||539|5.7|48|35|4.5|
5900073021856|Chipsy Solone|Top Chips|7||542|4.4|49|35||
4056489534464|Chipsy wielozbożowe smak pomidor z bazylią|Snack Day|7|1|489|7.2|59.4|23.3|6.2|
5900259071170|Chipsy ziemniaczane o smaku papryki|Lay's|7|0|525|6.2|52|31|4.7|
5905784356167|Chipsy ziemniaczane o smaku zielonej cebulki|Carrefour|7|3|532|5.5|51|33|4.4|
4065059040106|Chleb owsiany z 29% nasionami oleistymi|Aldi|51|8|294|11|18|18|8.1|
29030606|Chleb tostowy pełnoziarnisty|Kaufland|51|4|247|10|44|2.3|4.9|
5900340009068|Chleb żytni|Pano|51||198|5.6|36|1.4|9.3|60
5900340009082|Chleb żytni z dodatkiem amarantusa i komosy ryżowej|Pano|51||218|5.3|31.7|5.2|12|60
5905279941120|Chleb żytni z ziarnami|Wypieczone ze smakiem|51||248|8.4|37|5.9|5.4|25
5900020041982|Chocapic|Chocapic|11||389|8.9|73.6|4.8|7.7|
5901414204983|Choco Cream Butterkeks|Leibniz|13||523|5.5|61|28|2.5|190
5907437368770|Choco Granola|Vitanella|49|0|468|9.2|63.6|18.4|5.6|
5900073020217|Chpisy bekon|Przysnacki|7||492|8.1|59|24|2.4|120
4335619190559|Chrupki z grochu|Snack Day|7|1|398|14.1|60.9|9.5||50
5902978005443|Ciasteczka Maślane|Biedronka|13|0|431|8|78|9|2.8|14
8001585076581|Ciastka Merendina|GustoBello|13|0|428|5.6|56|20|1.4|35
5906936681779|Ciecierzyca ziarno|Plony Natury|60|0|319|18|35|5.6|27|
5900020038593|Cini Minis Churros|Nestlé|49||395|7.3|75.8|5.8|4.8|30
5900531011061|Coconut homogenized cheese|Piątnica|29||138|7.2|13|6.3||150
5900749610315|Crunchy Muesli 5 Dried Fruits & Honey|BAKALLAND BA!|49||426|7.5|66|13|7.5|
4335619211063|Crunchy Musli Prażone Z Owocami|Crownfield|49|1|435|9.5|64.8|13.6||
5901669488831|Czekolada Gorzka (Z Platkami Pomaranczowymi)|Luximo|11||527|7.7|38|36|12|
5904358565844|Czekolada gorzka 95% kakao|Biedronka|11|0|591|12|10|52|18|20
5900197032585|Drink This Food|aktiplus|56||48|6.7|2.7|1.2|1.5|500
5900397750920|Dżem 100% owoców malina z czerwoną porzeczką|Łowicz|22||140|1.5|29|0.5||15
5901713009463|Eperdzsem|Dawtona|22|6|138|0|34|0|0.8|15
5905784300719|Fasola Czerwona Konserwowa|Carrefour Classic|60|3|101|8.1|12|0.6|7.7|120
5903260267204|Filet Wędzony|Kraina Wędlin|40|0|95|19|1.1|1.4|1|50
5905279712010|Fish & Go Sushi|Marinero|56|0|137|3.9|22|3.5|0|230
5900531103445|Fromello - Serek śmietankowy|Pilos|31|1|243|6|3|23|0|17
5903767003527|Fruvita|fruvita|28|0|56|3|8.7|0.9|0.6|250
5903767002797|Go activ|Biedronka|28|0|69|10|6.6|0.3|0|200
8021398301588|Gorgonzola Pikantna|GustoBello|31|0|344|20|0.9|29||25
5901005007382|Gouda XXL|Lidl|31|1|338|25|1.1|26||
4335619324954|Greek Yogurt Salted Caramel|Pilos|28|1|129|2.5|12.7|7.3|0|500
5900259099235|Green Onion flavoured|Lay's|7||515|6.1|53|31|3.8|
5901696011859|Grochowa z kiebasa wieprzową|Jemy Jemy|60||59|3|6.1|2.1|1.6|
5908230522598|Gryzzale kabanosy z szynki z cielęciną|Tarczyński|38||381|26|3.9|29||
5900962044164|Gyoza Pierozki z warzywami|Asia Flavours|40|0|143|3.1|23|3.6|3.2|230
20187071|Hackbraten|Pikok|41|1|234|10.8|9.5|17||
5902057005128|Halumi|Krasnystaw|31|4|307|20|0.6|25|0|200
4337185833557|Hiszpańskie chorizo - salami z papryką|Kaufland|39|4|340|26|2.7|25|0.7|
5900486020552|Holenderska Gouda|Pilos|31|1|348|24|0|28||17
5907437368923|Hopki Płatki Czekoladowe|Vitanella|49|0|364|9.5|72.2|2.2|8.6|30
5907517808240|Hummus z burakiem|Go Vege|46|0|192|6.6|8.8|13|6.8|160
5904194906672|Hummus z ciecierzycy z burakiem|Go Vege|46|0|225|6.5|13|15|6.1|
8719200240933|Idealna do kanapek|Delma|32||351|0|0|39||
5907799016876|Italian style wrap|Yeemy|4|0|223|12|21|9.7|1.9|183
4056489881117|Jabłko i Marchew Sok 100% tłoczony|Solevita|66|1|37|0|9.2|0|0|
5902802760074|Jaja z chowu ściołkowego|Biedronka|35|0|139|12.5|0.6|9.7|0|68
5906040063584|Jogobella|Zott|28|0|97|3.5|13.7|2.7||380
5900197028526|Jogurt|Pilos|28|1|66|2.4|10.5|1.5|0.2|
5902150594840|Jogurt + Musli I Truskawki|Pilos|28|1|152|4.2|23|4.4|1.9|215
5903767001325|Jogurt + owoce borówka banan|fruvita pure|28||64|2.8|9.5|1.2|1.8|
5903767003749|Jogurt And Fruits|Fruvita|28|0|82|3.9|9.5|3|0.5|
5903767003459|Jogurt jagodowy|fruvita|28|0|85|2.7|12.6|2.5|0.4|200
4014500501994|Jogurt Jogobella|Jogobella|28|0|90|3.5|12|2.7||330
5900197031687|Jogurt Musli I Maliny|Pilos|28|1|142|3.3|22.6|4|1|215
5904609001190|Jogurt Naturalny kremowy 3%|Pilos|28|1|67|4.4|5.5|3|0|
5904215176640|Jogurt Naturalny Typ Grecki|Auchan|28|2|117|2.8|4|10||
5902495002260|Jogurt Śmietankowy bez laktozy|Fruvita|28|0|109|2.9|4|9|0|220
5903767002070|Jogurt typu greckiego kokosowy|Fruvita|28|0|164|3.6|15|10||200
5903767002599|Jogurt typu greckiego waniliowy|Fruvita|28|0|143|3.4|15|7.8|0.1|200
5902409704235|Jogurt typu islandzkiego bez laktozy wanilia|Fruvita|28|0|79|10|9|0|0|
4063367201967|K-take it veggie Hummus Classic|K-take it veggie|46|4|256|7.4|7.5|20|8.2|
4056489585480|Kabanosy drobiowo-wieprzowe|Lidl|38|1|545|27|4.9|46|0.5|90
5905784340562|Karmelki mleczne|Carrefour|12|3|406|0.6|90.7|4.6|0|6
5906827001303|Kasza Gryczana|Melvit|55||367|13|69|3|6|50
5902495001515|Kefir Malinowy|Pilos|27|1|75|3.2|11|2||500
5908312380078|Kefir Robcio|Robico|27||43|3.1|4.2|1.5||400
5900567010816|Kiełbasa sucha Krakowska|Kraina wędlin|38|0|212|28|0.2|11|0.1|25
5904215135166|Klopsy w sosie pomidorowym|Auchan|3|2|88|6.3|8.9|2.7||500
5902768514209|Kombucha Bio Mango Marakuja|Dobra Karma|67|5|18|0|4.6|0|0.3|
4056489813262|Koreczki śledziowe po giżycku|Nautica|36|1|207|10.8|5.4|15.8|0.5|230
4056489813286|Koreczki Śledziowe Po Kaszubsku|Nautica|36|1|189|11.4|6|13.3||
4056489813279|Koreczki śledziowe w oleju|Nautica|36|1|198|11|4.7|15|0.5|230
5904378645595|Korniszony z chilli|Nasza Spiżarnia|57|0|17|1.3|1.5|0.5|2|20
5900617000316|Kotlety sojowe á la schabowe|Sante|41||321|49|20|1.4|16|
5908230531521|Krakowska sucha z szynki|Tarczyński|38||164|24|1.1|6.9||
4020300961395|Kremowa pasta roślinna ze szczypiorem|Go Vege|8|0|286|2|4.8|29|0.8|30
5902379742138|Kruszynki z czekoladą deserową i mleczną|Bonitki|39|0|468|6.6|63|21|2.3|
5901398087121|Kurczak z puree marchewkowym|Go Active|40|0|88|7.4|4.3|4.3|1.1|
5900512981178|Lactose Free Milk|Flavita|34||60|3.2|4.7|3.5|0|
5900741604534|Lasagne 4 Sery|Donatello|31|0|152|6.3|14|7.7|0.8|400
5902533423286|Lody waniliowe|Marletto|9|0|224|3|26|12|0.5|
5904569550332|Loopeas light o smaku papryki|Fharmfood|7||400|17|63|8.3|3.4|
5902666647313|Lunchbox w stylu cezar|Vital Fresh|50|0|116|7.3|5.7|6.9|1.3|200
5900820024802|Łaciaty jogurt protein +|Łaciata|28||63|7.3|5.1|1.5||360
4056489619499|Łosoś plastry|Nautica|36|1|174|20.2|0|10.4|0|50
5906730621216|Łosoś Wędzony Na Zimno Plastry|Marinero|36|0|197|23|0.6|11||75
5906425150335|Majonez|Biedronka|45|0|702|0.9|3.7|76|0.4|
5903862001732|Mala pelnoziarnista|Plony Natury|55|0|335|12|63|2.5||
5901414205096|Maltanki Herbatniki w polewie kakaowej|Krakuski|13||500|6.4|66|25||
8719200106314|Margaryna półtłusta 40%. Do smarowania|Wyborna extra|32|0|360|0|0|40|0|
5904215174998|Masło|Auchan|32|2|744|1|0.6|82||
5900120004542|Maślanka naturalna|Mleczna Dolina|27|0|34|3.5|2.2|0.6|1.5|
4056489405115|Mega karbowane smak słodkie chilli|Snack Day|7|1|524|5.6|51|32|4.6|
5905617001561|Mieszanka orzechów prażonych|BakaD'Or|18|0|641|20|5.7|57|13|
5900486022761|Mieszanka Serów|Pilos|31|1|315|24|5.2|22||
5907501019904|Mięsny przysmak|Nasze Smaki|56|0|266|15|0.5|23|0|75
5909000858619|Mięso mielone|Kraina mięs|41|0|198|17|1|14||400
4056489059622|Mięso Mielone Z Fileta Z Piersi Indyka|Lidl|41|1|106|22|0|1.9||
4056489119029|Mięso z fileta z piersi indyka|Lidl|41|1|109|22|0.5|2||
5905617001752|Migdały prażone|Bakador|18|0|621|31|5.3|52|7.2|
4056489535645|Mix Sałat|Lidl|64|1|16|1.5|0.9|0.2||
5900820024727|Mleko 2,0%|Pilos|34|1|50|3.3|4.8|2||
5900820012212|Mleko 2%|Łaciate|34||50|3.3|4.8|2||
5901939004198|Mleko 3,9 %|Go Bio|34|0|67|3.1|4.8|3.9|0|
5902170005470|Mleko Świeże Bez Laktozy|Mleczna Dolina|34|0|49|3|4.8|2||300
5902495001362|Mleko świeże bez laktozy 2,0%|Mleczna Dolina|34|0|49|3|4.7|2|0|
5902150595175|Monteravy z orzechami laskowymi|Pilos|29|1|146|3.1|15.3|8|0|150
5900587048684|Morele suszone|BakaD'Or|19|0|283|3.6|62|0.6|8.4|
5900820022167|Mozzarella Ser Tarty|Pilos|31|1|297|24|0|22|1.5|
5901958616365|Mus Jabłko Banan Marakuja|Vital Fresh|70|0|49|0.5|11|0|1.9|200
5900334023315|Mus Jabłko-Malina|Tymbark|70||48|0.6|9.1|0.5|2.2|200
5900497047517|Napój gazowany o smaku cola|Pepsi|69||28|0|7.2|0||
4335619189195|Napój Jabłkowy|Solevita|69|1|67|0.5|16|0.5|0|200
4335619038141|Napój Mleczny High Protein Orzech Laskowy|Pilos|69|1|65|10.6|5.2|0.2|0.1|
9019100557537|Napój Mleczny Waniliowy|Vitanella PRO|69|0|66|10.3|5.9|0.2||242
8595588204091|Napój proteinowy - słony karmel|Go Active|69|0|59|10|4.5|0.1|0|
5900562431913|Nature Schab Wędzony|Kraina Wędlin|41|0|133|21|1.2|4.5|0|10
4260085310401|Ogórki ćwiartki|Nasza spiżarnia|57|0|43|0.5|9.5|0.5|0.3|
4056489784449|Ogórki małosolne|Chef Select|57|1|15|1.2|2|0.5|1.1|
5907180317223|Ogórkowa biedronka|Biedronka|3|0|21|1.5|1.3|0.9||450
5902768514681|Orange Oresso|Dobra Karma|66|5|41|1|8.6|0.2||
8719200013551|Original|Flora|32||398|0.5|0.5|45|0|
5900571905337|Orzeszki Ziemne Prażone niesolone|BakaD'Or|18|0|609|26|12|49|8.6|
5900259128546|Oven Baked Chanterelles in a cream sauce flavoured|Lay's|7||441|5.7|73.8|14|4.8|
5900168530881|Ovesné smoothie s banánem, jahodami a jablkem|Vemondo|66|1|43|0.5|9.2|0.2|0.9|
3606510001789|Paluszki Z Fileta Z Dorsza|Marinero|36|0|197|14|16|8||
5901869021968|Parówki z filetem z indyka|KRAINA WEDLIN Nature|38||198|16|1.9|14||
5900567020211|Parówki z filetem z kurczaka|Kraina Wędlin|38|0|194|16|1.1|14|0|42
4056489921028|Parówki z Szynki Wieprzowej|Pikok|38|1|278|14|1.5|24||42
4056489357391|Parówki z szynki wieprzowej premium|Pikok|38|1|277|14|1.3|24||
5901844101685|Passata klasyczna|Culineo|47|0|30|1.4|4.9|0.3|1.5|175
8008993491715|Pasta Penne|Go Bio|53|0|357|12|73|1.5|3.7|
5900950446888|Pasztet z pieczarkami|Delikatesowy|39|0|169|7.8|2.6|14|1.8|131
5941634005205|Pea Pasta|Go vege|53|0|360|23|60|1.5|20|
5900617045522|Peanut Butter Smooth|go VEGE|20|0|596|27|14|46|9.1|25
5907180327321|Pecorino Romano|Gustobello|31|0|406|25|0|34||
5900749440677|Pestki dyni|BakaDor|21|0|568|34|3.9|44|8.1|
5905784358000|Pestki Dyni Łuskane|Carrefour|21|3|568|34|3.9|44|8.1|
5900531003639|Piątuś waniliowy|Piątnica|28|2|121|6.5|11|5.6|0.5|
5901398070277|Pierogi ruskie (mega paka)|Swojska Chata|1|0|164|5.7|25|4.1|2.3|
4056489261032|Pierogi z mięsem|Chef Select|1|1|217|11|20|9.9|2|
8055186191815|Pinsa|GUSTOBELLO|0|0|235|7.3|46|1.8||
5908455003063|Pinsa gourmet oregano|33FINE FOODS|51||223|7.9|40|2.8|3.1|230
5904917980576|Pistacje prażone|Bakador|18|0|626|25|6.3|53|12|
8410762861160|Pizz Capriciosa|Donatello|0|0|219|12.4|26|7|1.6|200
8410762865038|Pizza z szynką i serem|Donatello|0|0|224|14|25.2|7.5|2.2|200
8586017255128|Plain tofu|Biedronka|8|0|129|13|1.8|7.5|0|60
5900562635519|Plastry Roślinne Z Zielonym Pieprzem|Go VEGE|8|0|73|4|3.6|4|3.5|
4335619094529|Polędwica Z Piersi Kurczaka|Pilos|39|1|110|16|2|4|1|
5900757062090|Polędwiczki z kurczaka panierowane|Dania Express|39|0|175|18.5|7.8|7.7|0.5|
5904607004421|Precelki solone|Top|17|0|377|13|72|3.1|4|
5904988311965|Protein Bar Salty Caramel|DZIK|10||381|41|26|13|6.2|73
8595588205609|Protein Mousse (Pistachio)|Go Active|29|0|79|10|6.2|1.5|0.1|170
5901886046456|Protein mus|GO ACTIVE|70|0|89|11|10|0.4|0.9|180
4335619036031|Protein Peanut Butter Kokos|Lidl|20|1|587|31|16|44||50
8595588205296|Protein Pudding Czekolada Z Wiśnią|Go Active|29|0|82|9.1|8.5|1.4|1|180
4063367018657|Pstrąg tęczowy, wędzony na zimno w plastrach|K-Classic|36|4|157|20|0.5|8.6|0|
5902180202333|Rice cakes|Sonko|14||387|10|75|4.3|4|9
5902172001524|Rice Cakes Original imp|Kupiec|14||381|7.7|80|2.6|3.3|120
5902172001555|Rice Cakes Sea Salt|Kupiec|13||385|8.3|78|3.4|3.9|10
5901088013430|Riviva|Riviva|66|0|39|0.5|8.9|0.5||200
5900749440622|Rodzynki|Bakador|19|0|314|3|72|0.7||
5902729241199|Rożek Dolce Giacomo|Gotszlik|9|4|389|6.9|73|7.1|6.9|
5908234814026|Rurki Słony Karmel|Bonitki|13|0|530|4.8|62|29|1.2|280
20983758|Ryż biały długoziarnisty basmati|Lidl|54|1|350|8.9|75|1.1|2.4|50
20983734|Ryż Brązowy - Długoziarnisty|Kuchnia Lidla|54|1|341|7.5|75|2|4.2|
4770205128712|Ryż jaśminowy długoziarnisty|PLONY NATURY|54|0|348|6.8|77|0.8|1.6|
8007660012888|Salami|GustoBello|39|0|390|25|0.5|32|0|
5900320001136|Salted cracker|Lajkonik|17||469|9.1|62|20|2.9|
5902973785494|Sałatka bulgur z sosem pomidorowo-paprykowym|Smacznego!|50|0|190|4.5|15|11|6.7|
5900562588518|Schab ciemno wędzony|Kraina Wędlin|41|0|121|18|1|5|0|50
20980498|Ser|Pilos|31|1|347|26|0|27|0|
5902057005463|Ser grillowy|Delikate|31|0|332|24|0.6|26||50
5902899141763|Ser kremowy Mixtett|Hochland|31||211|11|5.8|16|0.1|23
5902377002173|Ser topiony z szynką|Światowid|31|0|203|11|6.1|15||
5904716015172|Ser tostowy|Światowid|31|0|298|15|3.3|25||17
5902899140742|Ser żółty w plastrach Maasdamer|Hochland|31|5|342|27|0|26||135
5906983000264|Serek homogenizowany o smaku waniliowym|GSMlecz|28||113|7.6|13|3.5||
5900643048696|Serek homogenizowany o smaku waniliowym|Danio|28||99|5.3|12.8|2.9|0.3|
5900531011054|Serek homogenizowany waniliowy Piratki|Piratki|28|1|125|6.8|11|6||
5901939020105|Serek śmietankowy w plastrach ziołowy|Delikate|31|0|276|10|5|24||19
5902150594598|Serek Twarogowy Śmietankowy o Smaku Pesto|Delikate|31|0|213|7.3|3.2|19|0|
5900820024055|Serek wiejski z truskawkami|Pilos|30|1|120|9|12|4||150
5906040064437|Skyr|Zott Jogobella|26||79|9.6|9.5|0||
5903767006047|Skyr pitny bez dodatku cukru, wanilia|Fruvita|26|0|63|7.5|8.6|0.2|0|360
5906040064444|Skyr Primo Naturalny|Zott|26||63|12|3.2|0||
5900512904474|Skyr SBA vanilla|Mlekovita|26||79|6.8|9.6|1.5||330
5902409704204|Skyr Waniliowy|Fruvita|26|0|92|10.2|12.1|0.2|0|
5905617003510|Słonecznik łuskany|BakaDOr|21|0|618|21|12|52|8.5|
8410261712086|Smoothie - Mango, Jabłko|Vital Fresh|66|0|54|0.6|12.4|0|1|
8410261718187|Smoothie Burak Jabłko Czarna Porzeczka|Vital FRESH|66|0|47|0.5|11|0|0.5|
8410261718583|Smoothie kokos ananas banan pomarańcza|Vital Fresh|66|0|71|0.7|14|1.1|1|330
5900379140664|Sok 100% Mandarynka|Riviva|66|0|46|0.3|11|0||200
5900446015284|Sok 100% Mandarynkowy|Vital FRESH|66|0|45|0.7|11|0|0|
5900059700843|Sok 100% pomidor pikantny|Fortuna|66|2|17|0.8|2.4|0.5||
4056489881131|Sok 100% tłoczony jabłko i mięta|Solevita|66|1|41|0|10.2|0||
5901425841917|Sok marchew|Vital Fresh|66|0|32|0.6|6.4|0|1.1|150
5901886031476|Sok pomidorowy|Biedronka|66|0|43|0.6|9.8|0.5|0.3|200
4335619297142|Sok z pomarańczy, mandarynek i marakui|Lidl|66|1|44|0.7|9.7|0||
20724054|Sour fruits|SugarLand|12|1|323|3.9|75|0||19
5907544131892|Spaghetti al nero di seppia|GUSTOBELLO|53|0|361|13|75|1.9|3.8|
5900531011023|Strawberry homogenised cheese|Piątnica|29||130|6.3|12|6.3|0.5|150
5907464904880|Surówka ukraińska|Dominik|50|2|136|1.4|11.9|8.4|3.6|300
5900238963847|Suszone plasterki jabłka|Vitanella|19|0|364|2|81|0.5|14|
5902666643438|Szpinak baby|Vital Fresh|64|0|22|2.9|0.8|0|2.2|
4056489281771|Szpinak Baby|Lidl|64|1|21|2.6|0.4|0.4|2.7|
4056489880516|Szpinak Rozdrobniony W Porcjach|Freshona|64|1|19|2.3|0.4|0.4|2.4|
5901398084588|Szpinak Ser Naleśniki|YEEMY|56|0|148|5.3|19|5.1|2.4|
5903895080018|Szprot w sosie pomidorowym|MegaRyba|36|2|127|11|5.5|6.8|1.1|170
5906395035717|Szprot wędzony na gorąco|Jantar|36|2|229|19|0.2|17|0|125
4006431706906|Szynka Delikatna|Kraina Wędlin|39|0|214|21|1|14|0|
5900567015613|Szynka eksportowa|Animex Foods|39||98|19|2|1.6||20
5900562483615|Szynka gotowana|Kraina Wędlin|39|0|90|16|2.5|1.8||
20481131|Szynka Konserwowa|Kraina Wędlin|39|0|99|19|1.3|2|0|28
4002039706904|Szynka Szwarcwaldzka|Kraina Wędlin|39|0|221|25|1|13||
5900562470516|Szynka z indyka|Kraina Wędlin|39|0|98|18|2|2|0|
5900344901818|Śledzik na raz|Lisner|36|0|274|8.2|3.9|25||110
5905617002186|Śliwki suszone|BakaD'Or|19|0|248|2.3|55|0.5|7.9|50
5900820009083|Śmietana 12% do sałatek|Mleczna Dolina|33|0|136|3|4|12|1.4|
5902476010499|Śmietana 30|Pilos|33|1|291|2.2|3.1|30||
5900820009090|Śmietana mleczna dolina|Mleczna Dolina|33|0|189|2.7|4|18||
5900120022577|Śmietanka UHT 18%|Mleczna Dolina|33|0|186|2.4|3.6|18||
20218225|Śmietanka z czekoladą|Ballino|33|1|169|2.9|23.1|7.1||
5901398085462|Tikka Masala|Asia Flavours|56|0|119|6.8|17|2.4|0.9|400
4056489932383|Tortilla chipsy|Snack Day|7|1|471|7.3|58|22|5.7|150
5900962092639|Tortilla gyros|Dania Express|51|0|210|9.8|19|10|2.6|125
5900928002795|Tortilla wraps dijo|Dijo|51||314|7.8|54.4|7.4||63
5904215134244|Tost Maślany|Auchan|51|2|259|8.6|50|3|2.1|24
5900340017001|Tost pełnoziarnisty|Pano|51||252|9.6|43.5|2.2|7|23
5901958612367|Truskawkowo Mus jabłkowo-truskawkowy|owolovo|70||51|0.5|13|0.5|1.3|
5906190725271|Tuńczyk Jednolity W Sosie Własnym|Marinero|36|0|112|25|0.8|0.8|0|
5600725826500|Tuńczyk kawałki w oleju roślinnym|Marinero|36|0|190|25|0|10|0|185
4047905903780|Twaróg chudy|Kaufland|30|4|95|19|3.5|0.5||250
5900969002167|Twaróg klinek tłusty|Delikate|30|0|152|17|3.1|8|0|
5902409703108|TWARÓG SERNIKOWY naturalny|Delikate|30|0|92|9.7|4.2|4|0|
5902476010963|Twaróg solankowy z czosnkiem|Delikate|30|0|107|15|4|3.4||
5905784305349|VEGEtal hummus Classic|Carrefour|46|3|274|7.2|10.6|21.2|6|160
5905784305363|Vegetal Hummus paprykowy|Carrefour|46|3|222|6.7|7.3|16.5|8.6|40
4335619142978|Wafel protein smak migdał & karmel|Mister Choc|10|1|513|26|30.4|33.5|1.7|37
5900125003557|Wafle ryżowe musli|PANO|14|0|395|7.9|78|5|3.4|
5901028920033|Warzywa na patelnię po polsku|Mroźna Kraina|63|0|40|1.6|6.1|0.4||
4056489359128|Warzywa Na Patelnię z Ziemniakami|Lidl|63|1|60|2.1|8.9|1.2||
5900344000429|Wiejskie filety śledziowe z cebulką|Marinero|36|0|195|9.9|10|12.7|0.6|474
20056001|Woda źródlana|Saguaro|69|1|0|0|0|0|0|
5900928008902|Wraps lo-carb whole wheat tortilla|Pano|51||303|9|48.3|6.7|5.2|60
5901363662780|Zupa gulaszowa|Yabra|3|2|51|3.8|6|1.3||500
4056489359418|Zupa krem z pomidorów z bazylią|Chef Select|3|1|43|1.2|5.1|1.7||450
5907180312235|Zupa krupnik|Biedronka|3|0|38|1.9|6.1|0.4||450
5900085010114|Żurek|Winiary|3||22|0.7|3.8|0.3|0.3|250
5900552057307|4 Move|Multifruit|69||24|0.5|6|0||
5900643005170|Actimel klasyczny|Danone|27|2|73|3|10.8|1.6||
5900643039151|Actimel o smaku papaja-miód-propolis|Danone|27|2|73|2.8|11.1|1.5|0.1|
5904182422795|Bagietka o smaku ziolowym|YEEMY|51|0|341|7.5|45|14|2.6|
4337185842023|Baguette salami|K-classic|39|4|273|8.9|33|11.3||125
5902476000810|Baranek z masła wielkopolskiego|Jana|32|2|743|0.5|0.7|82|0|
5900001421635|Barista salted caramel|Go Vege|25|0|64|1.2|8|3|0.3|200
5900749632997|Baton proteinowy kokosowy|Go Active|10|0|410|32.5|30|15.5|9.3|40
5907637903498|Bezmięsne Salami|BezMięsny|8||212|21.8|9.3|8.9|4.1|
4056489060956|Bio Wafle kukurydziane z Solą morską|Tastino|14|1|375|10|71|3.4|10|7
4056489060949|Bio Wafle ryżowe z solą morską|Tastino|14|1|381|7.4|79|3.1|3.9|7
5903345000467|Boczek Surowy Wędzony|Kraina Wędlin|39|0|273|16|0.6|23|0|20
5900562368318|Boczek wędzony surowy|Kraina Wędlin|39|0|274|16|0.6|23||20
5201005082809|Boost Pineapple Grape Lemon Banana Juice Drink|Frulite|66||47|0.2|11.6|0||
8412600063637|Buckin' Ranch|Takis|7||511|6.1|55|29|5.9|
5901390005796|Camembert naturalny|Pilos|31|1|288|18|0.5|24|0|
5903760705824|Canned Red Kidney beans|Lewiatan|60|a|71|5.2|10|0.5|3.4|200
5904215183471|Canned white beans|Auchan|60|2|94|6.3|12|0.6|7.8|
5907809286084|Capreggio serek typu włoskiego|Biedronka|31|0|194|13|4|14|0|
4056489812401|Charsznickie ogórki kiszone|Bio Organic|57|1|5|0.5|1.4|0.1|1.4|
5900486022143|Cheddar|Pilos|31|1|392|26|0|32||
5900259067982|Cheetos Ketchup Chrupki|frito Lay Poland|7||493|6.3|63.3|23.7|1.7|
4014500509853|Cherry Yoghurt|Jogobella|28||97|3.5|13.7|2.7||
5900757062540|Chicken Fries|Yeemy|40|0|194|14|11|10|0.5|
5900757067385|Chicken Nuggets|Yeemy|40|0|203|13|19|7.9|2.6|
5904170047931|Chicken Nuggets Box|Yeemy|40|0|208|18|11|10|1.3|300
4002084925305|Chicken Pizza|Żabka|0|5|208|10|29|5.4|1.9|
20637156|Chleb Pszenno Żytni 900gr|Biedronka|51|0|231|7.3|47|1.2|2.6|
4047905009437|Chleb Tostowy 4 ziarna|Kaufland Classic|51|4|280|10|46|5.4|3.8|
5904215175070|Chleb Tostowy 5 Ziaren|Auchan|51|2|225|6.2|39|4.2|3|23
4056489716174|Chleb Tostowy Wieloziarnisty|Lidl|51|1|276|7.6|54|2.5||22
5902991102440|Chleb żytni 100% bez drożdży|Familijna|51|4|247|4.9|46|3.7|4.9|
5907778535305|Chłodnik z ogórkami|Pilos|29|1|92|1.9|7.1|6.2|0.2|250
5900259100856|Chrupki o smaku zielona cebulka|Star|7|7|496|6.7|62|24|2.1|
4335619278868|Chrupki Żółty Ser|Snack Day|7|1|496|6.1|63|24||130
5901005000239|Cottage cheese|Włoszczowa|30||95|10|2.5|5||
5905704116567|Cream&sorbet Blackcurrant|Marletto|9|0|197|3|22|9.8||
5905187114692|Crunchips|Lorenz|7||518|5.4|50|32|4.3|
5905187114685|Crunchips X-CUT, Papryka|Lorenz|7||516|6|51|31|4.6|
4000415579104|Cukierek rozpuszczalny o smaku marakui z wiórkami kokosowymi|Fritt|12|6|417|0.5|80|9.8||
20404352|Dairy Ice Cream|Gelatelli|9|1|248|3.8|22|16.1|0.5|
5905784357980|Daktyle suszone|Carrefour|19|3|298|2.5|67|0.5|8|
5900587048691|Daktyle Suszone|Bakador|19|0|288|2.2|66|0|7.4|50
8435177057991|Dates|Auchan|19|2|298|2.5|67|0.5|8|
5901104000123|Deser roślinny kokos|Vemondo|29|1|123|1.1|12.7|7.4||150
4335619258594|Drożdżówki z cynamonem|Vemondo|15|1|345|5.9|57.5|9.7|2.1|97
5903295004959|Dżem truskawkowy Rapsodia|Lidl|22|1|144|0.5|35|0.5||
5906716209933|Dżem wiśniowy|Raspodia|22|0|149|0.8|34|0.5||
4056489717898|Dżem wiśniowy o obniżonej zawartości cukrów|Maribel|22|1|118|0.9|28|0.5|1|
5900397739185|Dżem z czarnego bzu|Rapsodia|22|0|149|1.3|35|0.5||15
5900956201221|Dżem z owocami leśnymi|Herbapol|22||135|0|32|0||
59034643|Fantasia|Danone|28||150|3.2|15.6|8.3||
5903895634822|Fasolka po bretońsku|Kooperol|60|a|66|3.2|7.8|1.7||500
5903260265644|Filet Z Indyka Z Papryką|Kraina Wędlin|40|0|98|19|1.6|1.5|1.2|50
5902510276683|Filet Z Kurczaka|Go Active|40|0|168|19|0.5|10|0.5|90
5900672012606|Fish Herring in Greek Style|Dega|36|a|126|5.1|9.4|7.3|1.4|500
5904215134534|Flaki po zamojski|Auchan|3|2|71|6.4|3.4|3.4|0.2|500
5904215134541|Flaki po zamojsku|Auchan|3|2|76|7.7|3.1|3.4|0.3|500
8594002273453|Fusilli|Pastani|53||354|13|70|1.7|3.5|
5907544132431|Gnocchi Di Patate|Biedronka|1|0|168|4.4|36|0.2|0.9|
4335619243156|Gnocchi kluseczki ziemniaczane|Chef Select|1|1|177|2.4|40|0.3|2.2|500
5900244010023|Golonkowa|Animex Foods|41||142|17|0.5|8||300
5904215110781|Gołąbki w sosie pomidorowym|Auchan|56|2|55|2.3|6.9|1.8||480
4056489880523|Gołąbki W Sosie Pomidorowym|Kania|56|1|81|4.1|8.1|3|2.4|500
5901363662353|Gołąbki z kaszą gryczaną w sosie pieczarkowym|Yabra|56|2|70|2.5|8.6|3.1|3.6|
5900197012723|Greek natural yogurt|Bakoma|28||100|3.5|4.7|7.5|0|
5900531003103|Greek type yoghurt natural 0% fat|Piątnica|28||51|8.7|4.1|0||
5900531003400|Greek type yoghurt with blueberry 2,4% fat|Piątnica|28|5|94|7|11|2.4||
5900259099358|Green onion potato chips|Lay's|7||540|6.9|51.5|33.6|1|28
5902346000094|Groch łuskany połówki|Konpack|60|6|319|24|45|1.4||
5900977008601|Groch łuskany połówki|Cenos|60|0|330|21|52|1.8|11|50
5905784351018|Groch żółty łuskany połówki|Carrefour|60|3|330|21|52|1.8|11|50
5901713003256|Groszek konserwowy|Dawtona|61|0|80|5.5|8.7|0.8|8|
5900244010030|Gulasz angielski 95 % mięsa|Animex Foods|56||241|17|0.5|19|0.1|
5904170026394|Gyros|Yeemy|40|0|176|24|0.3|8.5|1.1|
5908225401044|Half-fat cottage cheese|Delikate|30|0|116|16|4|4|0|
5901002009587|Harira warzywa po marokańsku|So Food|63|5|59|2.5|8.6|1|2.4|
5900512988986|High Protein Serek Wiejski|Lidl|30|1|92|14|2.3|3|0|200
4335619142893|Hogh Protein Parówki|Pikok|38|1|238|25|7|12|1|
4056489920915|Hot Dog Pszenny|Lidl|51|1|265|9.4|50.8|1.8|3.8|
5904194906702|Hummus czerwone pesto|Go Vege|46|0|253|6.8|11|19||30
4335619165489|Hummus paprykowy z solonymi preclami|Chef Select|46|1|263|7|29|12.2|4.8|
4056489961345|Hummus with Harissa|Chef Select|46|1|285|7.1|13.9|21.3|4.6|
5902854100347|Ice coffee latte vanilla flavour|Cafe d'Or|68|0|55|2.3|8.7|1.2|3.8|250
5903760701499|Ice Tea Brzoskwinia|Lewiatan|67|a|24|0|6|0||
5901869022187|Indyk W Sosie Maślano-Koperkowym|Kraina Mięs|40|0|128|18|1|5.7|0.8|500
5902802760623|Jaja moja kurka M 10x|Moja Kurka|35||139|12.5|0.6|9.7||58
5900197012907|Jogurt 7 zbóż z truskawkami|Bakoma|28|2|91|3.3|14.1|2.2|2|140
20799939|Jogurt bananowy Pilos|pilos|28|1|85|3.3|11.4|2.5||
5905784349152|Jogurt do picia waniliowy|Carrefour|28|3|70|2.8|10.6|1.8|0|175
5905784328249|Jogurt Grecki|Carrefour|28|3|117|2.8|4|10|0|
5900512986357|Jogurt Malina|Pilos|28|1|79|3.1|11|2.5||
5900820019662|Jogurt malina z granatem|Milko|28|2|85|3.2|13.5|2|0.2|165
4047905005163|Jogurt naturalny 0%|K-Classic|28|4|40|4|6|0|0|
5904467432181|Jogurt naturalny bez laktozy|Maluta|28||52|9|3.9|0||200
4047905043776|Jogurt Naturalny Typu Greckiego|Kaufland|28|4|124|3.6|5|10||
5903767003404|Jogurt o smaku pieczonego jabłka|Fruvita|28|0|92|2.7|14.5|2.5|0.3|200
5903767007266|Jogurt Pitny 0%|Fruvita|27|0|36|3.7|4.5|0.2|0.5|400
5900512983516|Jogurt pitny polski, bez laktozy, owoce leśne|Mlekovita|27|6|66|2.8|12|0.8||
5903767003275|Jogurt pitny skyr jagoda|fruvita|26|0|84|7.6|9.7|1.5|0.5|250
5903767003558|Jogurt pitny yoothie green|Fruvita|27|0|76|2.6|12.8|1.5|0.4|
5900512990095|Jogurt Polski brzoskwinia z marakują|Mlekovita|28||82|2.8|12|2.5|0.7|350
4047905909300|K-classic Chipsy o smaku zielonej cebulki|Kaufland Classic|7|4|541|5.7|44|35|4.2|
5908230524639|Kabanos excellence z indyka z dodatkiem wieprzowiny|Tarczyński|38||490|25|2.9|42|0.1|
5906245780422|Kabanos z wędzarni|Kraina wędlin|38|0|471|26|1|40|1.6|22
5908230536281|Kabanosy Dojrzewające Wieprzowe|Biedronka|38|0|475|27|2.5|39|3.1|30
20763534|Kabanosy wieprzowe|Lidl|38|1|449|28|0.7|37|0|
5900130031996|Kaktus 8+1|Nestlé|9|0|133|0.5|25|3.4|0.5|48
5901028917422|Kalafior różyczki|Mroźna Kraina|63|0|21|1.7|2.7|0.2|1|
4056489717959|Kapusta kiszona|Chef Select|58|1|16|0.6|2.1|0|2.4|
5904215142003|Karmelki o smaku owocowym|Auchan|12|2|391|0|97|0|0|150
4056489643678|Kasza Gryczana|Lidl|55|1|340|12.5|62.6|2.9||
4770205128866|Kasza Gryczana Biała|Plony Natury|55|0|351|13|65|3.3||
5904215120506|Kasza gryczana prażona|Auchan|55|2|355|14|64|3.6|7|
5900977011557|Kasza Jaglana|Plony Natury|55|0|350|11|70|2.2|3.1|50
4335619190146|Kasza jeczmienna|Kuchnia Lidla|55|1|331|9.1|66|1.2|10|
5905784333540|Kasza jęczmienna|Carrefour|55|3|388|6.7|77.1|2.4|15.6|50
4056489119371|Kasza Jęczmienna (perłowa)|Kuchnia Lidla|55|1|337|7.4|68.8|2.2|6.2|
20394257|Kasza Jęczmienna (wiejska)|Kuchnia Lidla|55|1|327|15.7|59.5|2.3|15.7|
5906827016116|Kasza jęczmienna wiejska|Plony natury|55|0|326|11|65|0.6|8.3|50
5902481019951|Kasza kuskus z pszenicy twardej|Plony Natury|55|0|355|14|68|2|4.3|
5906827022599|Kasza orkiszowa pełnoziarnista|PLONY NATURY|55|0|330|14|58|2|12|50
4056489301615|Kasza Pęczak|Kuchnia Lidla|55|1|343|9|69.5|2|5.4|
5900397741911|Kaszotto z kukurydzą i fasolką|Łowicz|56|a|164|5|23.2|5.2|4.2|250
5900531003776|Kefir 2%|Piątnica|27||52|4.1|4.3|2||330
4056489660927|Kefir Bio Naturalny|Pilos|27|1|48|3|4.5|2|0|330
5902476001442|Kefir brzoskwiniowy|Jana|27|2|68|3|11|1.3||375
9019100738530|Kefir Naturalny|Go Bio|27|0|43|3.4|4|1.5||
5904215176961|Kefir Naturalny Bez Laktozy|Auchan|27|2|45|3.4|4.6|1.5||400
4335619167537|Keto Peanut Butter|Crownfield|20|1|534|17.5|25|41.5|8.2|40
4056489662754|Kielbasa|Pikok|38|1|201|11|3.3|16||
5906245779020|Kiełbasa Myśliwska|Kraina Wędlin|38|0|200|28.3|0.5|9.5|0|45
2945090012121|Kiełbasa śląska grillowana|Kraina wędlin|38|0|258|13|2.2|22|1.3|
4056489921530|Kiełbasa Wiejska|Pikok|38|1|263|17|1|21|1.1|
5901529100835|Kiełbasa z gęsiną|Rohus|38|7|261|21|1.5|19||
5900567012001|Kiełbasa Żywiecka z indyka|Kraina Wędlin|38|0|160|23|0.3|7.4|0.1|30
5900562472312|Kiełbaski białe z szynki|Biedronka|38|0|241|17|0.6|19|0|34
4056489785217|Kiełbaski sojowe|Vemondo|38|1|233|10.9|12|14|7.7|
5901473560235|Kiełbaski sojowe w przyprawie curry|Go Vege|38|0|177|18|4|9.1|2.9|90
5904215149415|Kluski leniwe|Auchan|1|2|187|6.2|33|2.8||
5900397735118|Kociołek Orientalny|Łowicz|3||68|3.2|10.4|1|0.6|
5904285046720|Kopytka|Swojska Chata|1|0|148|3|30|1.3|2.3|125
4335619094819|Kotlet Mielony Z Purée Ziemniaczanym I Buraczkami|Chef Select|41|1|136|5.2|11|7.7|0.7|400
20145651|Krajanka śledziowa z kolorowym piperzem|Nautica|36|1|226|7.1|5.7|19.3||180
20145668|Krajanka śledziowa z żurawiną i brzoskwinią|Nautica|36|1|199|7.3|9.5|14.5||145
5900320008470|Krakersy mini ser i cebula|Lajkonik|17||494|8.2|67|21||
5902332104416|Krakersy sezamowe|Top|17|0|482|12|55|23|3.2|300
5907471407503|Krakersy solone|Top|17|0|449|7.9|64|18|2.1|
2008080065948|Krakersy Solone|Aldi|17|8|468|8.9|62|20|2.4|25
4056489881421|Krakowska Z Szynki|Pikok|39|1|164|24|1.1|6.9||
8000500090046|Krem do smarowania|Nutella|24||539|6.3|57.5|30.9||15
5900910009863|Krem o smaku czekoladowo-orzechowym|Chocofini|24|0|565|3.4|56|36|1.8|50
5907555219022|Krewetki vannamei białe|Marinero|37|0|71|16|0|0.8|0|
5904215141327|Kukurydza super słodka|Auchan|59|2|89|2.9|12|2.4|3.8|
5907222798225|Kurczak w Sosie Curry z Ryżem i Warzywami|GO ACTIVE|40|0|129|6.9|18.1|3.3|0.8|
4335619035454|Kurczak Z Ryż|Kania|40|1|135|7.1|20.2|2.6|1.4|420
4335619034044|Kurczak Z Warzywami I Z Puree Z Dodatkiem Batatów|Chef Select|40|1|87|9.6|5.2|2.9|0.9|400
5900120016668|Lactose free milk|Pilos|34|1|44|3|4.7|1.5|0|
5907809284851|Lactose-free UHT milk|Mleczna Dolina|34|0|59|3.2|4.4|3.2|0|
5900741600826|Lasagne|Donatello|52|0|166|7.8|12|9.3|1.3|250
5900741604527|Lasagne z kurczakiem|Donatello|52|0|138|6.9|12|6.5|1|400
5601009955176|Lasaña|Pingo Doce|52|0|162|8|12.8|8.4|0.9|250
5449000337160|Lemonade|Cappy|69||8|0|1.6|0||400
5907377115885|Lody kawowe|Marletto|9|0|234|4.2|21|15||86
5907377115113|Lody o smaku śmietankowym|Marletto|9|0|195|3.1|23|10||59
5902121020750|Lody śmietankowe z truskawkami|Bracia Koral|9|6|204|2.4|26|10|1.1|
4056489932192|Lunch Time buckwheat bulgur lentils|Lidl|55|1|336|15|57|2.9|11|50
5902666645616|Lunchbox z makaronem i kuraczakiem|Vital Fresh|50|0|138|7.6|8.6|7.8|1.4|255
5904215137375|Łosoś w sosie pomidorowym|Auchan|36|2|143|10.6|5.7|8.5|1|150
5901113401386|Makaron carbonara|Culineo|52|0|100|3.6|15|2.6|1.1|
5900354037934|Makaron Cavatappi|Biedronka|53|0|358|15|70|1.6|3.4|
5900340002458|Makowiec|słodka kraina|15||313|7|51|10||
4056489814092|Małe Wafle Kukurydziane O Smaku Pizzy|Tastino|14|1|412|7.3|75|8.3|3.3|60
5900229000926|Margaryna półtłusta 40 %. Do smarowania|Biedronka|32|0|361|0.1|0.1|40||
8719200022799|Margaryna półtłusta o smaku masła|Delma|32|0|346|0|0|39|0|
5900229020429|Margaryna Słoneczna|Bielmar|32|4|721|0.1|0.2|80||
5907377116646|Marletto Almond|Kilargo|9|0|345|4.8|31|22|1.8|86
5907616900036|Masło Ekstra|Lumiko|32|5|754|0.7|1|83|0|
5904215136040|Masło ekstra bez laktozy|Auchan|32|2|753|0.7|0.7|83|1.4|
5902170002028|Masło ekstra Staropolskie|LacPol|32|6|743|0.7|0.6|82||
5903240806829|Masło Irlandzkie|Biedronka|32|0|743|0.6|0.7|82|0|
5901753000383|Masło królewskie|Sierpc|32|0|740|0.7|1|82|1.4|
5907616902672|Masło pilos lidl|Pilos|32|1|754|0.7|1|83|0|
5901242000351|Masło z Czarnkowa|OSM Czarnków|32|a|744|0.7|0.7|82||
5901619933602|Massa de arroz integral|Asia Flavours|53|0|362|7.7|77|2.7||
5900120004177|Maślanka mango-marakuja|Pilos|27|1|60|2.9|8.8|1.5||500
4047905002407|Maślanka naturalna|K-Classic|27|4|45|3.4|4.5|1.5|0|
5904951006416|Maślanka naturalna|Lidl|27|1|48|3.5|5|1.5||
5900120004573|Maślanka pieczone jabłko|Mleczna dolina|27|0|72|3.5|11.2|1.5||
20858049|Maślanka Pilos|Pilos|27|1|46|3.6|4.5|1.5||
5900120004559|Maślanka truskawkowa|Mleczna Dolina|27|0|72|3.5|11|1.5|1.6|
5905704114778|Maxim Premium Waniliowy w czekoladzie mlecznej z migdałami|Lewiatan|9|a|356|4.6|27.4|25.1|0.8|88
5905187120013|Mexican style|Curly|7|5|470|13|55|21|4.5|
5905617002513|Mieszanka bakaliowa|BakaD'Or|18|0|506|13|29|36|7.7|50
5901028918948|Mieszanka Chińska|Asia Flavours|63|0|29|1.2|5.5|0.2|0.5|
4335619141544|Mieszanka orzechów prażonych|Alesto|18|1|645|19.5|10.6|56.1|9.6|
5900587048202|Mieszanka Studencka|Bakador|18|0|506|17|33|33|7.4|
5901028915558|Mieszanka wiosenna|Mroźna Kraina|63|0|42|2.6|4.8|0.6||
5908226808118|Mięso garmażeryjne wieprzowo-wołowe|Kraina mięs|41|0|283|14|1|25||
5905617002766|Migdały|bakador|18|0|596|24|8|49|12|50
5907554479809|Migdały prażone w czekoladzie mlecznej|Biedronka|18|0|557|9.3|53|33|5.4|
5907554477577|Migdały W Czekoladzie|Biedronka|18|0|560|9.8|49|35|5.5|15
5900130035055|Mini ice cream adventure|Nestlé|9|3|380|5.2|37|24|1.3|43
4056489878902|Mix sałat klasyczny XXL|Chef Select|64|1|20|0.9|2.7|0.5|2.1|
5902166391990|Mix sałat z roszponką|Vital fresh|64|0|16|1.2|1.4|0|2.2|75
5901432003131|Mleko 0.5%|Mleczna Dolina|34|0|35|3|4.7|0.5||
5904215131212|Mleko 2%|Auchan|34|2|49|3.2|4.6|2||
5900820010218|Mleko 3,2%|Zambrowskie|34||60|3.2|4.7|3.2||
5902170005531|Mleko 3,2%|Pilos|34|1|60|3|4.8|3.2|0|
5900512987224|Mleko bez laktozy|Lidl|34|1|50|3.2|4.7|2||
8720299808607|Mleko Owsiane|GoVEGE|25|0|58|0.3|5.9|3||200
5904215132028|Mleko świeże 3,2 %, mikrofiltrowane|Auchan|34|2|60|3.2|4.7|3.2||
5904215168782|Mleko UHT 1,5%|Auchan|34|2|44|3|4.7|0.9||200
5900820002510|Mleko UHT 1.5%|Mleczna Dolina|34|0|46|3.3|4.8|1.5||
5907809284219|Mleko UHT 2,0%|Polmlek|34||49|3|4.7|2||
4056489282952|Mleko UHT 3.2%|Pilos|34|1|60|3|4.7|3.2|0|
5906735447477|Morceau de filet de dindes|Lidl|40|1|107|22|0|2||
4056489921837|Naleśniki Z Jabłkami|Chef Select|56|1|116|2.8|23.1|1.1||
20342142|Naleśniki z serem i rodzynkami|Lidl|56|1|164|9.6|21.1|4.2|1.5|
5902730872382|Napój aloesowy light|Vitanella|69|0|21|0|5.2|0|0|
5907180331144|Napój aloesowy z dodatkiem soku jabłkowego|Riviva|69|0|26|0|6.6|0||500
5901886038482|Napój o smaku KAKTUS jabłko limonka|Riviva|69|0|37|0.5|8.9|0.5|0.2|
9020200020517|Napój Sojowy|Go Bio|25|0|40|3.8|0.9|2.2|0.6|
9020200312544|Napój sojowy klasyczny|Mona Naturprodukte|25|0|46|3.2|3.9|1.8||200
9020200512548|Napój sojowy o smaku czekoladowym|vitanella|25|0|63|3.1|8.1|1.8|0.8|
5906827018295|Natural Mix|Melvit|55|0|360|10|71|3.2|3.6|
5900334022653|Oat milk barista with caramel aroma|Just Plants|25|3|64|1|7.5|3.1|0.8|
8410171040781|Oat shake|Biedronka|25|0|64|0.9|13|0.8|0.9|
8410171040798|Oat Shake|Vital Fresh|25|0|59|0.8|12|0.8|0.6|
4260085310517|Ogórki burgerowe|Nasza Spiżarnia|57|0|43|0.5|9.3|0.5|0.3|
4065059003729|Ogórki kiszone|Aldi|57|8|11|0.7|1|0.5||
5904645001567|Ogórki konserwowe|Nasza Spiżarnia|57|0|33|0.5|7.1|0.5|0.5|450
5904215175131|Oliwki zielone krojone|Auchan|42|2|137|0.8|0|14|3.2|
4056489784418|Orkisz Ekspandowany|Crownfield|55|1|366|14|68|2.4|8.1|
5900617046697|Orzech Laskowy Mleko|Lovege|34||43|1.1|7.1|1|0.8|
5900749456609|Orzechy brazylijskie|BakaDOr|18|0|698|16|6|66|8.1|
5900571902275|Orzeszki Top smak papryka|Top|18|0|524|15|43|31|4.7|
5904917980057|Orzeszki ziemne prażone smak ostra papryka|Top|18|0|586|21|13|47|13|
5900571904781|Orzeszki ziemne w skorupce o smaku curry|Asia Flavours|18|0|520|15|45|30|5.3|
5901384502768|Oyakata kurczak teriyaki|Ajinomoto|40||240|4.9|29.9|10.8||180
4056489120506|Parówki wieprzowe|Animex Foods|38|1|252|13|2.7|21||
5900567022826|Parówki wieprzowe z szynki Krakus|Krakus|38||287|14|1.6|25||40
5904215167600|Parówki z fileta z indyka|Auchan|38|2|212|16|1|16||23
4056489357384|Parówki Z Kurczaka|Lidl|38|1|194|16|1.1|14||
4047905932506|Parówki z mięsem z fileta z piersi kurczaka|Kaufland|38|4|194|16|1.1|14|0|42
5900562227134|Parówki z szynki i cielęciny|Kraina Wędlin|38|0|242|14|1.4|20||20
5901844102644|Passata malinowa|Culineo|47|0|27|1.4|4.7|0.4||
5905784350783|Passata pomidorowa|Carrefour|47|3|31|1.1|6|0.1|0.8|173
28070900|Pasta curry|Aldi|56|8|274|2|14|22|4.3|
5904215158349|Pasta z prażonych orzechów nerkowca|Auchan|20|2|603|21|20|48|3.6|
4335619007338|Pasztet Borowy|Krojana|39||306|14|5.7|25||
5906764002739|Pasztet drobiowo-wieprzowy|Delikatesowy|39|0|196|8.4|3|17|0.7|131
5901696011385|Pasztet wielkopolski z czerwonym winem|Profi|39|a|243|9|6.4|20|0.4|131
20982881|Pasztet z indyka|Pikok|39|1|234|19|5.1|15|0.2|
20982898|Pasztet z indykiem i kurczakiem|Pikok|39|1|221|19|4.1|14|0|
5901204017182|Pasztet z papryką|Biedronka|39|0|153|6|7.1|11|0.9|
5906764002746|Pasztet z pomidorami|Delikatesowy|39|0|190|8|3.9|16|0.8|131
5900331026616|Pasztetowa drobiowa|Duda|39||243|10|2.8|21|0|12
5905784356112|Penne rigate makaron pełnoziarnisty|Carrefour|52|3|160|8|26|1.3|6.3|
4335619141643|Pestki Dyni|Alesto|21|1|564|34|3.9|44|8.1|
5905617006627|Pestki Dyni|BakaD'Or|21|0|618|29.5|5.4|49.1|6|25
5900340019371|Pieczywo pszenne typu brioche z masłem, krojone|Pano|15||320|8.8|56|7.2|1.2|25
4056489586159|Pierogi ruskie|Chef Select|1|1|179|6.2|29.1|3.7||
5905784310473|Pierogi ruskie|Carrefour|1|3|164|5.7|25|4.1|2.3|
4056489534471|Pierogi z Serem i jagodami|Chef Select|1|1|182|7.8|28.8|3.6|1.7|
5900962042009|Pierożki Gyoza z warzywami|Asia Flavours|1|0|143|3.1|23|3.6|3.2|
8410762861047|Pizza 4 sery|Donatello|0|0|262|13.9|27.6|10.1|2.7|
5900437007137|Pizza 4 sery, głęboko mrożona|Dr. Oetker|0||265|10.2|33.5|9.5|3.8|325
8410762861580|Pizza Double Pepperoni|Donatello|0|0|291|14|28|13||410
4001163111936|Pizza Dough|donatello|0|0|267|6.6|45|5.4||220
4002084343635|Pizza margherita|Donatello|0|0|219|9.4|31.9|5.5|2.4|170
4002084924391|Pizza Margherita|Żabka|0|5|246|11.7|30.7|8.1||410
5900562635717|Plastry roślinne z pistacjami|Go Vege|8|0|93|5|3.9|5.5|4|25
5900562432248|Pork knuckle|Sokołów|41|0|150|17|0.5|9|0|
4047905030141|Powidła śliwkowe|Kaufland|22|4|210|1.1|49|0.5|2.9|
8007660012871|Prosciutto Cotto|GustoBello|39|0|128|20|1|5|0|
5900197031441|ProteinSkyr|Bakoma|26||76|8.7|6.8|1.5||300
5901576058059|Pstrąg Tęczowy Łososiowy Wędzony Na Zimno|marinero|36|0|197|20|0|13|0|
7315122017083|Puffballs|IKEA|8||230|7.9|9.9|17||200
5904215110774|Pulpety w sosie pomidorowym|Auchan|3|2|85|4.6|5.8|4.4||480
5900120025806|Reduced-fat creamery butter|Mleczna Dolina|32|0|554|1.7|1.7|60|1.4|
4337185664106|Rice long grain|K-Classic|54|4|349|7.2|79|0.7|0.5|
4056489880318|Roślinne kabanosy z burakiem|Vemondo|38|1|384|21|9.9|27|8.6|90
5901529105892|Roślinne kotleciki a la rybne|Happy Vege|8|7|306|16|17|19|1.4|80
5903548004224|Roślinne kotlety mielone|Dobra kaloria|8|1|290|20|11|18|3.4|
4056489446521|Roślinne mielone|Vemondo|8|1|180|19.1|6.2|8.5||150
5901104000130|Roślinny deser czekolada|Vemondo|29|1|113|1|14.2|5.6||150
4770237058209|Rożek orzech laskowy|Marletto|9|0|366|4.8|39|21|0.9|94
5902481220142|Ryż biały|plony natury|54|0|349|7.2|79|0.7||
5906936683308|Ryż brązowy długoziarnisty|Plony Natury|54|0|357|8.6|76|2.9|4.1|50
5902481012044|Ryż jaśminowy|Plony Natury|54|0|349|6.8|78|0.8||
5900977011519|Ryż parboiled Długoziarnisty|Plony natury|54|0|338|7.4|74|0.4|5.2|50
5901398085493|Sajgonki z wieprzowiną|Asia flavours|41|0|234|5.7|21|15|1.7|250
5900567010823|Salami ostródzkie|Kraina Wędlin|39|0|441|22|0.3|39|0.2|25
5901752572843|Salami Papryka|Kraina Wędlin|39|0|340|19|0.5|29||
5900562028229|Salami wieprzowo-wołowe|Kraina Wędlin|39|0|364|21|0.5|31||5
5902666647665|Sałatka go active|Go Active|50|0|146|9.9|2.5|11|1.4|230
4056489282457|Sałatka warzywna z jajkiem|Chef select|50|1|208|2.8|7.7|17.9|2.8|250
5900143005380|Sałatka warzywna z majonezem|Kotwica|50|2|218|2.2|8|20.5||
5904194003166|Sałatka Z Białej Kapusty|Nasza Spiżarnia|50|0|62|0.5|11|1.5|1.5|
5902335331383|Sałatka z tuńczykiem z kuskusem i suszonymi pomidorami|Marinero|50|0|186|9.3|14|9.7|2.4|
5902533423798|Sandwich Śmietankowy|Marletto|9|0|237|3.5|30|12||80
4335619094628|Schab wędzony dymem czereśniowym|PIKOK|41|1|121|18|1|5||
4056489716686|Schab wędzony wiśnią|Pikok|41|1|112|18|2|3.6||
5906190374868|Schab z beskidzkiej wędzarni|Kraina wędlin|41|0|95|18|0|2.5||
4335619094901|Schab z Liściem Laurowym|Pikok|41|1|137|18|0.6|7||
4335619188914|Sernik Baskijski|Lidl|15|1|322|7.3|20.4|23.5||
5902409704174|Skyr blueberry|Fruvita|26|0|90|9.6|11.7|0.2|0.6|
5904215184638|Skyr Jagoda|Auchan|26|2|82|6.5|10.5|1.5||330
5900197034886|Skyr Jagoda|Pilos|26|1|74|6.4|9.2|1.3||
16714711|Skyr jogurt pitny typu islandzkiego truskawka kiwi|Fruvita|26|0|81|6.7|9.8|1.6|0.3|
5900512902968|Skyr Jogurt Typu Islandzkiego|Mlekovita|26||58|10|4.5|0||
5900512904665|Skyr SBA natural|Mlekovita|26||57|8|4|1||330
5902533422678|Słony karmel|Marletto|9|0|208|2.6|31|8|0.7|83
5900311000360|Słynne MR|MR|32||721|0.5|0.5|80||
5900311003996|Smakowita maślany smak|Kruszwica|32||351|0.5|0.5|39||
4056489302391|Smalczyk z fasoli i cebuli z jabłkiem|Vemondo|60|1|232|6|16.5|14.2|7|115
5900335004733|Smoked Salmon|SuperFish|36|4|175|19|0.1|11|0|
5905784351131|Soczewica czerwona|Carrefour|60|3|325|25.2|45.8|1.6|13.3|
8719200106369|Solia|Upfield|32|0|558|0|0|62||
5907180312334|Sorbet mango|Biedronka|9|0|106|0.5|26|0.3|0.5|65
5900617041067|Soya Milk|SANTE sp. z o.o.|25||35|3|2.5|1.3|0.5|
8000130481023|Spod Do Pizzy|Gustobello|0|0|286|10|55|2.4|1.6|150
5907439112074|Strawberry ice cream|Grycan|9|9|228|3.6|26|11.9|0.7|300
5900449006678|Surówka z ogórkiem i koperkiem|Vital fresh|50|0|82|1.1|9.8|3.7|2.4|
5900562872341|Szarpana wieprzowina z sosem BBQ|Kraina Mięs|41|0|185|16|3.2|12|0.2|
5905784355313|Szprot w sosie pomidorowym|Carrefour|36|3|128|11|5.3|7|0|
5900344000375|Szybki Śledzik w sosie śmietankowym|Lisner|36|0|318|6.6|6.9|29.3||110
5900562101793|Szynka Basiuni|Sokołów|39||91|17|1.5|1.9|0.1|35
4002039708878|Szynka prosciutto|Gustobello|39|0|231|27.5|1|13|0|13
5906190372970|Szynka swojska sądecka tradycyjna|Biedronka|39|0|137|26|0.5|3.7||
4335619140387|Szynka wołowa|Pikok|39|1|138|24|1|3.7|2.1|
5906190374851|Szynka z beskidzkiej wędzarni|Kraina wędlin|39|0|95|18|0.4|2.6|0|50
2969845005343|Szynka z Wędzarni|Kraina Wędlin Premium|39|0|175|22|0.5|9.5|0|
5900344901825|Śledzik na raz z suszonymi pomidorami|Lisner|36|0|304|8.5|4.7|27.8||
5903496036971|Śledź filety z suszonymi pomidorami|Marinero|36|0|262|8.7|5.3|23|1.2|200
4014400936346|Śmiej żelki miękkusie z jogurtem|nimm2|12||336|5.4|76.8|0.1||90
5900512350240|Śmietana 12 %|Mleczna Dolina|33|0|135|2.8|4|12||
5900820024109|Śmietanka 30% (Mleczna Dolina)|Mleczna Dolina|33|0|291|2.2|3|30||330
5900531001055|Śmietanka 36%|Pilos|33|1|346|2.2|3.3|36||
5900120023246|Śmietanka UHT 12%|Pilos|33|1|134|2.7|3.9|12||
5900120022553|Śmietanka UHT 30%|Mleczna Dolina|33|0|291|2.2|3.1|30||
5906425145836|Śmietanowy Sos|Develey|33||312|2.2|9.4|29|1|
2974236004614|Świeży pstrąg tęczowy łososiowy filet|Marinero|36|0|160|19|0.2|9.2|0|
4335619190108|Tagliatelle z kurczakiem|Chef Select|40|1|150|8.5|12.5|7.1|1.3|400
5900562509209|Tatar wołowy|Kraina Mięs|41|0|116|19|0.5|4|0|63
5900928089536|Tortilla wraps|K-Classic|51|4|309|10|47|7.6|6.6|62
5905784301648|Tost pszenny|Carrefour Classic|51|3|244|7.8|49|1.4|2|23
4056489763901|Toya sushi box|Lidl|56|1|144|4.9|19.4|4.7||180
5901028908055|Trio warzywne z mini marchewką|Mroźna Kraina|63|0|22|2|0.9|0.4|3.3|
20858551|Turkey & Chicken Kabanossi with pork|Dulano|38|1|512|24|1.6|45|0.2|
5900820021955|Twarożek grani klasyczny|Delikate|30|0|115|11|2|7|0|200
5900120072589|Twaróg chudy|Pilos|30|1|85|16|4.5|0.3||250
5908312380542|Twaróg Krajanka Półtłusty|Delikate|30|0|127|19|3.7|4||50
5901005006996|Twaróg sernikowy|Pilos|30|1|108|9|4.5|6||
20382421|Twaróg wędzony|Pilos|30|1|217|13|3|17|0|
59081357|Twaróg Wędzony|Delikate|30|0|203|11|1.6|17||50
5900512985428|UHT Mleko 3,5%|Go Bio|34|0|63|3.2|4.7|3.5|0|
5902214010279|Ups! Karmelki mleczne|Zakłady Cukiernicze Bałtyk|12|0|417|1.7|89|6.1|0|22
4056489834182|Vegan ice cream cones caramel flavour|Vemondo|9|1|268|1.3|40.6|11|0.7|
5901473000922|Vege burger|Go Vege|5|0|199|21|7|9.2|2|
4056489587026|Wafle Kukurydziane|Tastino|14|1|390|10.4|73|4.4|8.6|5
5900125001478|Wafle Kukurydziane sól morska|Pano|14||388|9.1|78|3|6.7|15
4065059012813|Wafle ryżowe|Aldi|14|8|373|10.2|78|3.4|3.4|6
5902180080337|Wafle ryżowe ze słonecznikiem|Sonko|14||389|10|76|4.2|3.5|9
5901028913103|Warzywa na patelnie z ziemniakami|Mroźna Kraina|63|0|52|1.9|6.6|1.3|3.1|250
5901028920040|Warzywa Na Patelnię Hiszpańskie|Mroźna Kraina|63|0|53|1.8|7.1|1.2|3.4|
5900972010647|Warzywa na patelnię letnie|Mroźna Kraina|63|0|57|1.7|6.8|2.2|1.8|230
5901028920057|Warzywa Na Patelnię Po Azjatycku|Mroźna Kraina|63|0|46|1.2|4.6|2|2.5|450
5901028913325|Warzywa na patelnię po turecku|Mroźna kraina|63|0|85|1.7|10|3.6|2.3|
5901028905412|Warzywa na patelnię po włosku|Mrožna Kraina|63|0|29|1.9|3.5|0.1|3.1|
4335619093546|Warzywa W Stylu Greckim|Lidl|63|1|59|1.6|8|1.9||
5901869020848|Wątróbka z indyka|Kraina Mięs|40|0|122|15|5.6|4.3|1.3|
4056489535362|Wegetariańskie plastry z papryką|Vemondo|8|1|161|7.5|2.6|13||
5902481010415|White Rice|Plony Natury|54|0|350|7.2|79|0.6|0.6|50
5907653103957|Whole Grain Bread|Balviten|51||365|10|16|28|9.6|
5900197023002|Woman High Protein Strawberry Yogurt|Bakoma|27|9|71|6|7|1.5|2.6|230
5906295830214|Zapiekanka Z Pieczarkami|Virtu|4|9|259|9.7|30|11||235
20902216|Zapiekanka z pieczarkami smażonymi i serem mozarella|Chef Select|4|1|219|10.9|29.1|6.2|1.4|235
5907180333223|Zupa Fasolowa z Pomidorami i Szpinakiem|Biedronka|3|0|36|2.2|3.8|0.5||450
5901028918443|Zupa jarzynowa|Mroźna kraina|3|0|36|2.1|4|0.6|3|250
5907180326379|Zupa koperkowa|Biedronka|3|0|30|1.3|2.5|1.4||
5907180314093|Zupa krem z dyni|Biedronka|3|0|26|0.7|3.9|0.7|1.3|
5901113401539|Żółte curry makaron z warzywami|Culineo|52|0|89|3|16|1.2|1.3|240
5904624358002|10 chicken franks|PRENIUM CHICKEN|38||215|9.8|2.7|18.4|0|
20061548|10 świeżych jaj z chowu na wolnym wybiegu|Aktów|35|1|140|12.7|0.3|9.8|0|
5905186300874|100% Roślinny kurczak|Purella Superfoods|8|4|220|26|3.1|11|2.9|
5900120011908|3.5% Mleko UHT|Pilos|34|1|63|3|4.9|3.5||
5900643007129|Actimel immune system|Danone|27|2|76|2.8|12|1.5||
5900643049211|Ale Pitny truskawka-poziomka|DANONE|27||66|1.6|13.1|0.8|0.1|270
20012137|Almond Ice Cream|Gelatelli|9|1|346|4.8|31.6|22||84
5901028915442|Ananas|Mroźna Kraina|73|0|63|0.9|14|0.2|1|150
5904378647032|Ananas|Nasza spiżarnia|73|0|63|0.5|15|0.5||
5904378642952|Ananas Kawałki|Nasza Spiżarnia|73|0|62|0.5|15|0.5||
4335896743127|Ananas plastry|K-Classic|73|4|69|0.5|15|0.5|1|
5904378645540|Ananas plastry|Nasza Spiżarnia|73|0|67|0.5|16|0||
5907180314901|Ananas plastry w soku|Nasza Spiżarnia|73|0|56|0.5|13|0.5|1|120
4335619034853|Asian Chicken|Kania|56|1|127|6.9|17.9|3|0.5|
5903475921604|Atlantic salmon|Marinero|36|0|220|19|0|16|0|
4047905902479|Babka marmurkowa|Kaufland|15|4|457|5.6|43|29|0.6|
5900340007200|Babka marmurkowa|Oskroba|15|7|447|5.7|43|28|3.3|25
5900340002540|Babka o smaku cytrynowym|Słodka Kraina|15|0|456|5.5|43|29|0.6|20
4047905902493|Babka o smaku cytrynowym|Kaufland|15|4|454|5|43|29|0.6|
8720182109316|Babuni Majonez Mayonnaise|Hellmann's|45||604|0.8|4.6|64|0|
5907750600458|Baby Spinach|Vital Fresh|64|0|34|2.9|3.6|0|2.2|
5904182423440|Bagietka|Biedronka|51|0|314|7.8|40|13||175
8586020100019|Bagietka andaluzyjska|Tomcio Paluch|51|5|265|9.3|22|15||210
8586015136931|Bagietka BBQ Ranch Chicken|Tomcio paluch|51|5|307|12|31|15|2.5|
5900587042545|BakaDOr. Orzechy włoskie|Atlanta|18|0|689|17|7.5|64|7.1|25
5907377116219|Bakaliowe|Marletto|9|0|255|3.6|30|13|1|
59074854|Bakuś Deser Mleczny|Bakoma|29|4|159|2.6|14.6|10|0.4|
20957698|Ballino Almond Lody Śmietankowe|Almond|9|1|300|4.7|35.5|15.3||98
5900834000502|Bambo Cream & Nuts|Augusto|9|7|321|4.2|25|23||58
5905817920167|Bao bułeczki|Asia Flavours|51|0|267|6.7|46|6.5|5.1|
5900085010886|Barszcz czerwony|Nestlé|3||22|0.2|5.1|0.1|0|180
5907554479069|Baton Proteinowy Słony Karmel|Go Active|10|0|397|50|22|12|1.4|45
8595229924449|Baton wysokobiałkowy z migdałami i kokosem|Go Active|10|0|474|28.6|14|28.6|20.6|35
5906040063850|Belriso czekoladowe|zott|29||105|3.1|16.1|3.1|0|200
5900567020785|Berlinki jalapeño|Morliny|38||253|13|2.8|21||
5905186420398|Bezrybne kotlety w panierce|BezRybny|41|3|222|11.9|21|9.6|1.8|
5900842031642|Big Burger Wołowy|Kraina Mięs|5|0|226|16|0.5|18|0.5|190
8711327624962|Bigmilk smak śmietankowo truskawkowy|Algida|9|3|152|2.5|22|5.4|0.3|
5900143020864|Bigos z gęsiną i śliwkami|Kotwica|56|2|80|2.1|8.3|5.2||
5901939002002|Bio Milk|Piątnica|34||67|3.1|4.8|3.9|0|
5906190722386|Bismark Płaty Śledziowe W Zalewie Octowej|Marinero|36|0|215|12|3|17||
5904215151647|Boczek dojrzewający wędzony|Auchan|39|2|297|15|0.5|26||
3517736591117|Boczek Lardons|Carrefour|39|3|311|16.4|0.5|27|0|
5900562368417|Boczek parzony|Kraina Wędlin|39|0|303|17|0.5|26||25
5903345000474|Boczek parzony wędzony|kraina wędlin|39|0|304|17|0.5|26||
5907558920505|Boczek rolowany|Pikok|39|1|372|21|0.5|32||
5906190373694|Boczek Rolowany|Biedronka|39|0|358|20|0.5|31||
5904215151678|Boczek surowy wędzony|Auchan|39|2|251|13|2.4|21|0|
2960854005126|Boczek wędzony|Animex Foods|39|0|305|15|0.5|27||
2240797004043|Boczek wędzony|Auchan|39|2|251|18|0.9|19|0.2|
2960856005186|Boczek wędzony|Kraina wędlin|39|0|305|15|0.5|27|0|
5902020832874|Boczek Z Zalasku|Kraina Wędlin|39|0|344|18|0.5|30|0|
5902768673500|Borówka amerykańska|AgriGeM|71|6|58|0.9|10.6|0.3|2.4|
5905784359342|Borówka amerykańska|Carrefour|71|3|57|0.7|14.5|0.3|2.4|
5901028919754|Borówki|Mroźna kraina|71|0|60|0.8|12|0.2|3.4|
20830038|Brokuł|Biedronka|63|0|39|4.3|1.9|0.5|3.2|
5901581210176|Brokuły różyczki|Mroźna Kraina|63|0|20|1.8|1.8|0.5|2.9|
5905367066087|Brzoskwinie Połówki W Lekkim Syropie|Nasza Spiżarnia|74|0|59|0.5|14|0.5|1.2|205
5904215132905|Brzoskwinie w syropie|Auchan|74|2|60|0.5|14|0.5|1.5|460
4056489785071|Budyn Pudding Smetana|Lidl|29|1|101|3.1|17|2.3|0|40
5906286516851|Budyń smak czekoladowy|Wodzisław|29|4b|87|3.3|14|1.9||
4260634275038|Bułeczki pizzowe|Donatello|0|0|263|10|34|9|2|
5904215180111|Bułka Burger|Auchan|51|2|330|8.3|52|9.4|2.1|55
5907489686501|Bułka Hamburgerowa|Pano|51||263|9.8|49|2.8|1|53
5905784357249|Bułki hot-dog|Carrefour classic|51|3|284|9.2|50|4.4|3.9|63
5907799018306|Burger & Strips|Lidl|5|1|223|9.4|27|8|2.7|172
5908308910791|Burger Kibica|Żabka Polska|5|5|223|13|26|6.8|1.9|
5907524061843|Burger wołowy|K-Stoisko Mięsne|5|4|218|19|1|15|0.1|220
4056489921790|Burgery Drobiowe|Lidl|5|1|254|12.5|8.9|18.7||
4056489785224|Burgery sojowe|Vemondo|5|1|233|10.9|12|14|7.7|
4056489810742|Butter Chicken|Chef Select|56|1|129|4.7|20|3.2|0.5|350
5901398083079|Butter chicken z ryżem jaśminowym|Asia Flavours|56|0|165|7.3|20|6.2||400
5904335723694|Caffè Latte with milk|GBS|68||49|2|5.8|1.9||
4337185671166|Californian Walnuts|Kaufland Classic|18|4|679|14|11|63|6.1|
8410762866035|Calzone z kurczakiem barbecue|Casa Tarradellas|0|0|228|9.2|31.8|6.9||150
5901581100026|Canned peas|Kwidzyn|60|0|73|4.3|11.5|0.3|3.8|
8716976018926|Caramel Bon Bon Lody|Marletto|9|0|234|3.2|28|12||425
5905784360959|Charsznickie ogórki kiszone|Carrefour BIO|57|3|11|0.5|1.4|0|0|
2937850015565|Chicken breast fillet|Biedronka|40|0|141|30.1|0|2|0|
5907799013349|Chicken Nuggets (W Stylu Tempura)|Yeemy|40|0|195|14|15|8.3|2.1|
5907799013325|Chicken Strips Spicy|YEEMY|40|0|175|18|7.9|7.9|1|400
5900757067859|Chicken wings|Yeemy|40|0|260|20|6.9|17|1|
5903160001335|Chleb Baltonowski|Żabka|51|5|249|7.5|49|1.3|4.6|25
5905784301594|Chleb Jasny|Carrefour Extra|51|3|267|4.2|48|5.2|5.4|
28020172|Chleb Pszenno-Żytni|Aldi|51|8|251|6.4|53|0.8|3|
2030005000000|Chleb pszenny z sezamem|Carrefour|51|3|272|8.8|50|3.5|11.8|
4047905008027|Chleb TOSTOWY|Kaufland|51|4|279|8|54|3||
5905784301631|Chleb tostowy maślany|Carrefour|51|3|265|8.6|50|3|2|23
5907468140864|Chleb Tostowy Proteinowy|Biedronka|51|0|250|16|35.4|3.7|4.3|
5903111184261|Chleb wieloziarnisty|Z Dobrej Piekarni|51||285|10|43|7|3.7|25
2000004165772|Chleb z kiełkami żyta|Auchan|51|2|229|9.9|42|1.2||
4337185477997|Chleb żytni pełnoziarnisty|K-Classic|51|4|200|4.8|37|1.2|9.7|
5904215180128|Chleb żytni pełnoziarnisty z siemieniem lnianym|Auchan|51|2|227|6.9|33|5.4|9.5|90
20599331|Chleb żytni z nasionami słonecznika|Biedronka|51|0|258|6.4|43|5.6|4.1|50
5903021301734|Chocolate Chocolate Caramel & Peanuts|Manhattan|9||196|3.2|26|8.4|2.5|50
5907029012548|Chrupiące Paluszki Solone|K-Classic|17|4|384|12|75|3.6|2|
5900331601141|Chude Mięso Mielone Z Szynki|Kraina Mięs|41|0|140|20|1.5|6||500
5907753800138|Ciasto marchewkowe w polewie marcepanowej|Naturcake|15|0|400|4.3|44|24|1.4|
5601009983063|Ciecierzyca|Nasza Spiżarnia|60|0|115|6.2|14|2.2|6.1|80
5902609001639|Ciecierzyca|Go Bio|60|0|122|6.7|15|2.7|5.5|
5904215147992|Ciecierzyca konserwowa|Auchan|60|2|108|5.8|12|2.6|6.9|
20214524|Cizrna|Lidl|60|1|340|18.6|45|6.2|15|50
8410171040804|Coco Shake (Kokos Banan Gruszka)|Vital Fresh|25|0|64|0.5|12|1.5|0.7|
5900512999357|Cream|Mleczna Dolina|33|0|134|2.7|3.8|12||
3184670008119|Creme Brulee|Delice Gaulois|29|0|211|4.8|21|12||96
5907377116653|Crunch Classic|Marletto|9|0|316|3.5|31|20||80
5900130015736|Crunchy Chocolate|Milka|9|5|340|3.4|34|21|1.2|66
4000415578602|Cukierek rozpuszczalny o smaku brzoskwiniowym|Fritt|12|6|419|0.5|82|9.2||
4000415579005|Cukierek rozpuszczalny o smaku czarnej porzeczki i jabłka|Fritt|12|6|417|0.5|81|9.2||
4000415578800|Cukierek rozpuszczalny o smaku jagodowym|Fritt|12|6|416|0.5|81|9.2||
4000415578701|Cukierek rozpuszczalny o smaku mango|Fritt|12|6|419|0.5|82|9.1||14
5907666575260|Cukierki ziołowe. Kopalnioki|Śląskie|12|2|388|0|97|0|0|80
5900962111941|Curry Turkey Wrap|Dania Express|56|0|239|12|20|12||125
5903895639698|Curry w stylu indyjskim z dynią, ciecierzycą i szpinakiem|goVEGE|56|0|78|3.5|8.9|2.2|4.1|190
5902609001653|Czerwona soczewica|Go Bio|60|0|316|26.9|37.8|1.7|21.1|50
5907439112128|Dairy ice cream|Grycan|9|9|262|4.6|25.8|15.5|0.3|
5904215149361|Danie meksykańskie z kuskusem perłowym i czerwoną fasolą|Auchan|56|2|199|5.9|21|10|5|280
5900120072138|Delikate Twaróg Klinek tłusty|Biedronka|30|0|148|15|4|8|0|
5904215174431|Deser czekoladowy vegan|Auchan|29|2|120|0.8|19|4.5||
5900197027840|Deser kokosowy o smaku kawowym|Go Vege|29|0|97|0.5|18|2.5|0.3|150
5900197027925|Deser Kokosowy o smaku słonego karmelu|Go Vege|29|0|101|0.5|19|2.5|0.3|
5902150595359|Deser Twarogowy|Pilos|29|1|85|8.2|4.3|3.9||
5902150595342|Deser Twarogowy Jabłko z Ciasteczkami|Pilos|29|1|84|7.9|4.2|3.9||120
5902150595311|Deser Twarogowy Mandarynka|Pilos|29|1|110|7.1|11.6|3.9||120
5905054626402|Doskonały KU*CZAK Klasyz z samych Roślin|Plantway|8|3|213|27|2.1|10|3.2|
5905784329604|Draże o smaku orzechowym|Carrefour|12|3|464|6.1|77|15|1.1|40
5903767000694|Duet Jagoda-Wiśnia|Jovi|27||58|1.7|11|0.8||350
5740900400825|Duńskie masło|Lurpak|32||747|0.6|0.7|82||
5901713009739|Dżem truskawkowy|Biedronka|22|0|137|0|34|0||30
5904215138075|Dżem Truskawkowy O Obniżonej Zawartości Cukru|Auchan|22|2|141|0.5|34|0.5||
5904215138112|Dżem z czarnej porzeczki|Auchan|22|2|144|0.5|34|0.5||
4047902005586|Eggs|K Classic|35|4|140|12.7|0.3|9.8|0|
5905784311838|Eggs Rozmiar L|Carrefour|35|3|139|12.5|0.6|9.7||
5901529064175|Ekologiczne oliwki czarne z pestką|Go Eko|42|7|263|1.8|2.2|27|1.8|
5904215166382|Ekologiczny łosoś wędzony na zimno, plastry|Auchan|36|2|198|20|0.4|13||
5903738866274|Falafel rollo|żabka|8|5|264|5.8|23|15|4.9|
5902510276676|Filet Kurczaka Kawalki|Go Active|40|0|118|24|0.2|2.3||90
2970724006108|Filet wędzony z kurczaka|Kraina Mięs|40|0|109|23|0.3|1.8|0.5|
2982142001740|Filet z makreli wędzony z posypką|Biedronka|36|0|269|19.9|0.6|23||
2837410005077|Filet z piersi kurczaka|Kurczak z Zielonych Ferm|40|1|141|30.1|0|2|0|
5903345004038|Filet Z Piersi Kurczaka|Krakus|40||131|18|2.8|5||10
4047902005692|Filet Z Piersi Kurczaka W Plastrach|Kaufland|40|4|111|21|1.2|2.5||14
5904215138518|Filet z pstrąga wędzonego na gorąco z pieprzem|Jantar|36|2|138|21|0.4|5.9|0|125
20503031|Filety śledziowe a'la Matjas|Marinero|36|0|127|8.5|0.6|10.2||75
5904468000228|Filety śledziowe panierowane i smażone w zalewie octowej|Komersmag|36|2|212|10|4.1|17||330
4056489060963|Filety śledziowe po kaszubsku|Nautica|36|1|275|8.5|6.9|23.5||200
5905784346861|Filety śledziowe solone|Carrefour|36|3|112|11.2|0.5|8.3|0|
20419073|Filety śledziowe w sosie koperkowym|Nautica|36|1|100|2.1|2.2|9|0.5|300
4337185254635|Filety Śledziowe w sosie koperkowym|k classic|36|4|288|7.1|8.4|25||
20411688|Filety śledziowe w sosie musztardowym|Nautica|36|1|321|6.8|6.7|29.4|1.4|300
20411671|Filety śledziowe w sosie śmietanowym|Nautica|36|1|307|7.4|6.8|27.6||
20933692|Filety śledziowe wiejskie|Nautica|36|1|212|7.3|6.5|17.3||200
2920849001410|Filety z pstrąga tęczowego wędzonego na gorąco|Marinero|36|0|137|23|0.5|5.1|0.5|
5902510402839|Fingers Paluszki Cornellis|Auchan|17|2|504|5.5|62|24|0|
5900300512294|Fix Spaghetti 4 sery z brokułami|Knorr|52|0|133|4.3|23|2.3|1.6|250
8710522946916|Fix spaghetti napoli|Knorr|53||315|7.5|65|1.6|8.8|45
5903895637465|Flaki wołowe w rosole|Culineo|3|0|40|7.9|0.5|0.8|0.6|250
4335619351950|Frankfurterki z jagnięciną|Lidl|38|1|240|21|0.5|17|0.7|
20509712|Frankfuterki wędzone|Kraina Wędlin|38|0|313|16.8|0.8|27|0|68
20046125|Freeway|Freeway|69|1|39|0.1|9.6|0|0|200
5904215124672|Frytki karbowane|Auchan|62|2|113|2.2|16|3.8|2.9|
5900757066111|Frytki z kurczaka|Dania Express|62|0|194|14|11|10|0.5|
8410762010827|Fuet Extra|El Toro Rojo|38||422|27|1.4|34||43
5907544131229|Gnocchi|Gustobello|1|0|142|3.2|28|1.3|2.2|
5904215152408|Gnocchi|Auchan|1|2|201|5.2|42|0.8|2.2|
5907544131755|Gnocchi nadziewane serem Gorgonzola|Gustobello|1|0|159|4.5|26|3.5|1.7|
2938820004206|Golonka wieprzowa bez kości|Swojska Chata|41|0|210|18|0.8|15|0.5|
5907501003187|Gołąbki w sosie pomidorowym|Lewiatan|56|a|65|2.9|8.5|2.2||500
5901002008818|Gołąbki wegetariańskie w sosie pomidorowym|So Food|56|5|74|1.7|9.8|2.7||400
4337185678981|Greek olives filled with almond|K-favourites|42|4|217|3.5|1|21|5.2|
5907799016869|Greek Style Wrap|Yeemy|56|0|229|10|23|10|1.9|175
5201306910016|Griechische Kalamata Oliven|Intercomm Foods|42|4|249|1.5|2.7|25|2.5|
5900907006479|Groszek|goBIO|61|0|71|5.3|7.6|0.9|5.7|
5904215145950|Groszek konserwowy|Auchan|61|2|77|5.6|8.6|0.5|7.5|
4337185503412|Groszek z marchewką|Kaufland|61|4|46|3|5.1|0.6|4.2|
5901028917415|Groszek zielony|Biedronka|61|0|80|6.4|7.8|0.9|7.7|150
4335619141087|Groszek zielony|Freshona|61|1|85|6.4|11|0.4||450
5905784339962|Grzanki z ziołami|Carrefour|51|3|391|13|67|7|3.9|25
5900672300802|Gulasz wegetariański z pszenicy|Primavika|56|a|73|7|7|1.9||215
5900962041361|Gyoza z kurczakiem|Asia Flavours|40|0|148|5.7|25|2.3|2|
5904215137917|Hamburger Buns|Auchan|51|2|346|8.4|53|11|5.5|
5903240220625|Herbata z naparu biała z jaśminem|goBIO|67|0|0|0|0|0|0|
8586020105540|High protein|Tomcio Paluch|4|5|173|12|14|7||200
4335619035140|High Protein Chicken and Pasta|Kania|56|1|120|7|17.9|2.1|0.5|
4056489968351|High protein pudding smak czekoladowy|Pilos|29|1|83|10.1|6.5|1.5|0.8|
5900962016062|Hot Dog Amerykański|Dania Express|4|0|307|12|28|16|1.5|145
5905784348452|Hummus|Carrefour BIO|46|3|281|7.7|9.2|22|7.5|
8711327617407|Ice cream lemon pie|Carte d'or|9|0|165|1.2|30|3.7|2.3|455
5907180349514|Ice Tea White Tea Cherry|Remsey|67||20|0|4.9|0|0|
5905704316318|Icetube lody sorbetowe pomarańczowe|Marletto|9|0|115|0.4|27|0.2|0.3|115
5901869019736|Indyk|Kraina Mięs|40|0|118|20|2.7|2.5||
5903240806003|Irlandzkie masło|Greeners|32|7|743|0.7|0.6|82||
5902335331093|Italian Style Thunfisch|Kaufland classic|36|4|135|8.9|10|6|8.9|160
5902966009002|Jagody leśne|Mroźna Kraina|71|0|58|0.4|12.1|0.4|2|150
5904215130659|Jaja L|Auchan|35|2|140|12.7|0.3|9.8|0|
20325770|Jaja świeże|Złota Nioska|35|1|139|12.5|0.6|9.7|0|68
5903767007556|Jogurt pitny truskawkowy 0% tłuszczu|Biedronka|27|0|41|3.7|6.2|0.5||200
5903767003688|Jogurt pitny truskawkowy 0% tłuszczu|Fruvita|27|0|34|3.7|6|0.2|0.1|200
5903767003602|Jogurt pitny z mango|Fruvita|27|0|73|8|6.6|1.5|0.5|230
5908230536328|Kabanos roślinny z tofu|Go Vege|38|0|407|22|11|29|7.2|30
5908230523137|Kabanos Wieprzowy|Kraina Wędlin|38|0|451|23|7.8|36||300
4335619036017|Kabanoski|Lidl|38|1|482|29|1.6|40|0|30
20858568|Kabanossi|Dulano|38||502|24|1.9|44|1.3|50
0005306585480|Kabanosy drobiowo-wieprzowe|Pikok|38|1|545|27|4.9|46|0.5|
5904215177920|Kabanosy Z Kurczaka|Auchan|38|2|291|26|7.6|17||
5904170019938|Kaczka|Kraina Mięs|40|0|181|14|2|13||250
5900749565110|Kajmak - Masa krówkowa o smaku Tiramisu|Bakalland|12|2|291|5.3|56|5.1||
5903111184766|Kajzerka z kebabem|Tomcio paluch|4|5|242|8.1|28|10||
5900130037066|Kaktus Boom|Nestle|9|5|126|0.5|25|2.7|0.5|48
4056489766384|Kalafior kiszony z kurkumą|Freshona|64|1|15|0.4|2.9|0.1|0.4|
4056489923473|Kalifornijskie pistacje prażone, solone|Alesto|18|1|622|25.3|16|49.8|4.2|
0858601513672|Kanapka kurczak & bekon|Tomcio Paluch|4|5|270|12|25|13|1.2|190
8586020105144|Kanapka troj pro/susz pom|Tomcio paluch|4|5|233|14|13|13|3.3|
8586020105823|Kanapka Trójkąt Pastrami|Tomcio Paluch|4|5|203|9.3|21|8.9|1.4|195
8586020106097|Kanapka tuńczyk|Tomcio Paluch|4|5|238|12|21|12|0.8|200
5905162002273|Kapusta kiszona|Swojska Chata|58|0|13|0.7|1|0|3|
4047905909461|Kapusta kiszona|K-Bio Organic|58|4|17|0.9|2.9|0|1.1|
5905162002860|Kapusta kiszona z marchewką|Swojska Chata|58|0|16|1.2|1.6|0.2|2.2|
4056489415039|Kasza bulgur|kuchnia lidla|55|1|348|10.8|69.8|1.5|6.2|50
5904215139904|Kasza gryczana biała|Auchan|55|2|342|13|62|3.2|6.5|50
4056489179795|Kasza gryczana niepalona|KUCHNIALIDLA.PL|55|1|343|12.2|65.3|3.1|3.6|50
5902578003276|Kasza gryczana niepalona|Go Bio|55|0|343|12|65|3.1|3.6|50
4047905903704|Kasza gryczana prażona|Kaufland|55|4|347|17|63|3.1|5.9|
4335619140516|Kasza Gryczana prażona|Kuchnia Lidla|55|1|347|13.5|63.4|3.1|5.9|
4056489179801|Kasza jaglana|Lidl|55|1|350|9.7|68.3|3.4|4.2|50
20584726|Kasza Jaglana|Kuchnia Lidla|55|1|351|11.3|68.4|2.9||
5908267104750|Kasza Jęczmienna|Plony Natury|55|0|339|9.8|66|2|8.7|
5908267104712|Kasza kus kus|Plony Natury|55|0|351|15|67|2.1|3.8|
4056489658887|Kasza Kuskus|Lidl|55|1|356|14|68.2|2|4.4|50
5900977008755|Kasza manna|Plon natury|55|0|339|10|71|1|6.8|50
5904215135760|Kasza manna|Auchan|55|2|348|8.7|74|1.3|6.8|20
5906936680178|Kasza orkiszowa|Plony natury|55|0|340|13|64|2.2|12|50
5902180580103|Kasza owsiana prażona pęczak|Sonko|55|2|379|12.9|60.3|7.6|8.8|50
5904539501272|Kasza Pęczak|Plony Natury|55|0|354|9|75|2|5.4|
5908267104859|Kasza Pęczak Jęczmienny|Plony Natury|55|0|333|10|63|1.9|13|
7613287621474|Kaszotto gulaszowe|Winiary|56|2|107|4.2|12.8|4.1|1.1|359
5900397741935|Kaszotto z fasolą i papryką|Łowicz|56|a|140|4.4|19.2|4|6|250
8586015136382|Kebab z kurczaka|Tomcio Paluch|6|5|273|8.2|29|13|2|215
5908312380603|Kefir|Robcio|27||43|3.1|4.2|1.5||
5904215140252|Kefir naturalny|Auchan|27|2|51|2.7|6.7|1.5|0.6|
5904951006454|Kefir naturalny 2%|Pilos|27|1|58|3.3|6.7|2|0|
5904951006447|Kefir naturalny 2%|Lidl|27|1|58|3.3|6.7|2|0|
5906519001468|Kefir owoce leśne 0% tłuszczu|FigAnd|27|2|66|3.4|13|0||400
20933081|Kefir truskawkowy|Pilos|27|1|68|3|11|1.3|0.2|
5903767001080|Kefir Truskawkowy|Mleczna Dolina|27|0|62|3.2|9.4|1.3|0.5|200
5907785151734|Kiełbasa biała z szynki|Kraina wędlin|38|0|249|15|0.6|20|1.2|84
4056489059974|Kiełbasa krakowska sucha|Pikok|38|1|176|30.3|0.4|5.9|0|
4056489586654|Kiełbasa krakowska sucha PREMIUM|Lidl|38|1|175|30|0.4|5.9|0|
2962641005012|Kiełbasa Podwawelska|Kraina Wędlin|38|0|255|15|1.5|21|0|
20059279|Kiełbasa Rakowska|Bell|38|1|183|22|3.5|9|0|
4056489784302|Kiełbasa Slaska|Pikok|38|1|240|14|0.9|20|1.1|
5906190370105|Kiełbasa z Podbeskidzia|Kraina Wędlin|38|0|229|16|0.8|18|0|
5903111916336|Kiełbasa ze wsi|Masarnia Strzała|38|2|245|14|1|21|0.9|300
5904215128427|Kiełbasa żywiecka|Auchan|38|2|160|19|0.7|9||
20341497|Kiełbasa Żywiecka|Lidl|38|1|238|23|0.5|16||
42428787|Kiełbasa Żywiecka Premium|Pikok|38|1|236|24.7|0.6|15||
5905108802493|Kiełbaski roślinne na bazie grochu|Go Vege|8|0|223|14.6|8.3|13.3|6|
5905108802509|Kiełbaski roślinne na bazie grochu z majerankiem|Go Vege|8|0|227|14.8|9.5|13.2|5.4|
5901752120105|Kiełki brokułu|Vital Fresh|63|0|52|4.3|0.6|3.2|2.4|50
5904215136385|Kiszona kapusta z marchewką|Auchan|58|2|25|0.9|3.7|0.1|2.6|
5904215136378|Kiszone ogórki|Auchan|57|2|9|0.6|0.8|0.1|1.4|
4056489717553|Kluski drożdżowe na parze|Lidl|1|1|261|7.7|49.2|2.9||58
5904215166115|Kluski Śląskie|Auchan|1|2|174|2.9|39|0.3|1.7|
4337185548673|Koch-schinken|K-Classic|39|4|104|20|1|2|1|
5900397735200|Kociołek węgierski|Łowicz|3|02|56|3.5|7.1|1.2|1.5|
5903548004729|Kofta roślinna|dobra kaloria|8||265|16|10|17|4|
5901939006017|Koktajl białkowy malina i granat|Piątnica|27||88|10.2|9|1.2||256
5900335026605|Koreczki Śledziowe Po Giżycku|Marinero|36|0|256|9.3|3.9|24|0.5|
06638993|Kotlet de Volaille|Szamamm|41|5|115|6.4|9.1|5.4|2.4|
5904170029128|Kotlet z piersi kurczaka z Mozzarellą|Dania Express|41|0|220|15|12|12|1.8|120
5900617050137|Kotlety sojowe A'la schabowe|Go Vege|41|0|321|49|20|1.4|16|25
20145675|Krajanka Sledziowa|Nautica|36|1|212|7.4|7.6|16.8||
5900320008463|Krakersy mini|Lajkonik|17||472|7.8|62|21|1.7|
5902332104355|Krakersy mix solony|Rary|17|6|484|10|60|22||
5905784348070|Krakowska sucha wieprzowa|Carrefour|41|3|169|27.3|0.3|6.5|0|20
5905784306353|Krem czekoladowy|Carrefour|24|3|569|5.6|49.4|37.9|3.1|15
8017139114265|Krem czekoladowy z "cioccolato di Modica I.G.P."|GustoBello|24|0|554|8.8|42|37|9.1|
28029144|Krem kakaowy z orzechami laskowymi|CD S.A.|24|8|566|2.5|60|36||
5907555216809|Krewetki|Marinero|37|0|64|14|0.5|0.6|0.8|110
5901398080047|Krokiety z kapustą i grzybami|Swojska Chata|56|0|187|4.4|24|7.5|3.4|
5907468138557|Krokiety z kapustą i grzybami|Well Done|56|b|205|4.8|22|9.9|3.7|200
5901398071557|Krokiety z mięsem|Swojska Chata|56|0|257|9.6|23|13|2.3|400
5904215129707|Krokiety z mięsem|Auchan|56|2|241|9.7|21|13||
5907554474491|Krówka|Biedronka|12|0|433|3.9|69.4|16.1||36
5908259344225|Krówka mleczna|Jutrzenka|12|0|379|4.7|80|4.3|0|36
5901696000860|Krupnik z mięsem wieprzowym|Profi|3|2|35|1.2|4.6|1.2|0.5|450
5900907006455|Kukurydza|goBIO|59|0|77|2.5|11|1.7|3.1|
5900919053041|Kukurydza słodka|Nasza Spiżarnia|59|0|69|3.2|11|0.6|3.2|95
5907222798218|Kurczak z Makaronem|GO ACTIVE|40|0|128|7|17.6|3.3||420
5907222798201|Kurczak z ryżem, wysokobiałkowy|Go Active|40|0|132|6.9|19.9|2.5|1|420
2050000554995|Kurczaker|Żabka|40|5|214|14|21|7.9||
5906936678717|Kuskus|Plony Natury|55|0|347|13|67|2.3|4.5|50
4011436201981|Lachsfleisch|Berschneider|41|1|112|21|2|2|0.3|90
5900820020125|Laciate|łaciate|34||46|3.3|4.8|1.5||
4337185209741|Lando|Kaufland|32|4|648|0|0|72||
5904215142911|Lasagne bolognese|Auchan|52|2|172|6.5|15.9|8.8||400
4056489954453|Lasagne Bolognese z Kurczakiem|Chef Select|52|1|138|6.9|12.4|6.5|1|400
5903260275070|Lawasz|Pano|51||308|9.9|56.9|4.2|1.8|65
5900497046602|Lemon Flavour Fruity Ice Tea|lipton|67||13|0|2.9|0||500
5903137530813|Lemoniada z kiszonych cytryn|Dobra karma|69|5|26|0.2|6|0.1||
5905784304700|Lody|Carrefour|9|3|293|2.9|25|20|0.9|
4770237059510|Lody Kokosowe|Marletto|9|0|313|5|35|17||93
4063367334320|Lody mini magnum|Kaufland|9|4|343|4|29.5|22.5||36
5907377116172|Lody o smaku czekoladowym|Marletto|9|0|204|4.6|27|8.5|0.6|60
5905784343327|Lody O Smaku Śmietankowo Czekoladowym|Carrefour|9|3|102|1.4|11.9|5.3||
5907377116714|Lody Owoce Leśne|Marletto|9|0|171|1.5|32|4.2|0.6|
5905704414670|Lody Śmietankowe|Marletto|9|0|225|2.9|21|14||
5902121022204|Lody śmietankowe z ciasteczkami|Bracia Koral|9|a|271|3.9|30|15||
8050515301415|Lody wegańskie Coconut & Brownie|Marletto|8|0|240|1.2|25|15|1.8|66
2932861003068|Łosos pacyficzny filet ze skórą|Biedronka|36|0|107|22|0|2.1|0|
2970829003088|Łosoś|Marinero|36|0|182|20|0|11|0|
5904215166375|Łosoś Atlantycki|Auchan|36|2|177|20|0.5|11|0.1|
2824454003046|Łosoś atlantycki filet ze skórą|Targ rybny Lidla|36|1|203|21.3|0|13.1||
5905784346748|Łosoś atlantycki marynowany|Suempol|36|3|200|20|0.8|13|0|50
5906730621124|Łosoś Atlantycki Marynowany Z Koperkiem I Sosem Chrzanowym|Biedronka|36|0|231|17|2.9|16|0|120
5904215163299|Łosoś atlantycki wędzony na zimno plastry|Auchan|36|2|176|19|0|11||25
5903475440133|Łosoś łagodny|Marinero|36|0|195|24|0|11|0.1|
5901576058776|Łosoś Marynowany|Marinero|36|0|169|15|4.6|10||120
2842620003362|Łosoś Norweski|Blue bay|36|4|208|20|0|14|0.1|
5904215131335|Łosoś pacyficzny dziki|Auchan|36|2|105|21|0.5|2||
5906730621148|Łosoś plastry|Marinero|36|0|202|17|5.6|11||120
4337185886836|Łosoś w cieście|Kaufland|36|4|227|11|17|13|1.9|
4047905903285|Łosoś w sosie pomidorowym kawałki|K-Classic|36|4|165|14|6.2|9|1.8|150
5903475460131|Łosoś wędzony na gorąco dymem z drewna bukowego|Koral|36|0|195|24|0|11|0.4|125
5903895638073|Mackerel Fillets in Tomato Sauce with Sweet Chili|Graal|36||212|9.5|6.8|16|1|
5904215143567|Majonez|Auchan|45|2|690|1|2.9|75||
5907441300025|Majonez pomorski|Ocetix|45||603|0.9|4.2|65|0|
4047905906835|Majonez z żółtkiem z jaj od kur na wolnym wybiegu|Kaufland|45|4|699|1.1|3.4|76||
5906425150649|Majoneza Light|Develey|45||377|0.5|6|39|0|
8712423024564|Makaron Carbonara|Knorr|52||98|3.3|14.2|3|0.4|232
5904215133896|Makaron jajeczny krajanka|Auchan|53|2|377|14|72|3.3|1.8|
5904215110095|Makaron krajanka|Auchan|53|2|369|11|78|1.6|2.4|
5901028918399|Makaron Orientalny Z Kurczakiem I Warzywami|Asia Flavours|52|0|107|6.6|14|2.3|1.1|
5904215155652|Makaron pełnoziarnisty świdry z pszenicy durum|Auchan|53|2|340|15|61|2.2||
5904215118589|Makaron Spaghetti|Auchan|53|2|352|11|73|1.1|7.2|
20234010|Makaron świderki|Lidl|53|1|352|11|73|1.1||
5905784349879|Makaron Świderski Z Soczewicy|Carrefour|52|3|143|9.1|13|5.5|1.9|400
5907544130420|Makaron Tagliolini|GustoBello|53|0|372|14|74|1.6|2.6|
8716584600018|Makaron w stylu Hong Kong|Asia Flavours|52|0|148|4.4|20|5.1|2|
5900049820803|Makaron z cukinia w sosie bolonskim|Lubella|53|2|340|13|64|2.4||
8594003464270|Makaron z samoliny|K-Classic|53|4|354|13|70|1.7|3.5|
5904437000013|Makowiec klasyczny|Janczewscy|15|0|353|8.1|48.3|13.3|4.1|
4335619141315|Makowiec W Polewie Waniliowej|Lidl|15|1|343|6|47|13.4||
5901028918634|Marchew mini|Mroźna Kraina|65|0|32|0.7|6|0.2|1.7|
5901713007421|Marchewka z groszkiem|Dawtona|65|0|53|3.2|6.4|0.6||
5902162347113|Marchewka z groszkiem|Proste historie|65|0|47|2.6|6.4|0.3|0|
5902020595106|Margaryna Palma|Ajax|32|6|716|0.5|0.5|80||50
8719200252240|Margaryna ProActiv Kardio|Flora|32||314|0.5|0.5|35||
4056489230700|Marinated Anchovy Fillets|Italiamo|36|1|142|20|4.3|5||
5900749563154|Masa krówkowa kajmakowa|Bakallino|12|0|287|5.8|54|5.5|1|
5900120025004|Masło Ekstra 82%|Łowicz|32||744|0.7|0.7|82||
5904215142041|Masło ekstra z Kujaw i ziemi dobrzyńskiej|Pewni Dobrego|32|2|753|0.7|0.7|83||
5900820007737|Masło Extra|Mlekpol|32||753|0.6|0.8|83|1.4|
5900691087203|Masło Gostyńskie Ekstra|Spółdzielnia Mleczarska w Go|32|6|753|0.7|0.7|83|0|
5903337007375|Masło łosickie dla dzieci|Łosickie|32|2|744|0.8|0.6|82|0.5|
5907616900050|Masło o zawartości trzech czwartych tłuszczu|Lumiko|32|2|549|1.1|1.1|60||
5904951003484|Masło śmietankowe|Mleczna dolina|32|0|554|1.5|2|60|0|
5900120004269|Maślanka o smaku solonego karmelu|Pilos|27|1|74|3|12|1.5|0|500
4335896514826|Mayonnaise sauce|Kaufland|45|4|670|0.6|1.3|75|0|
4335619409095|Medaliony Z Kurczaka W Marynacie O Smaku Papryki Wędzonej|Lidl|40|1|99|21|0|1.8||
2050000645372|Meksykaner|żabka|4|5|242|12|26|9.7||140
5900197021688|Men Drinkikg Yoghurt Protein|Bakoma|27|9|78|10.7|5|1.7||230
5900378091608|Mieso Mielone Z Kurczaka|Kraina Mięs|40|0|148|19|0.5|7.9||
5907653174889|Mieso mielone z łopatki wieprzowek|Kraina Mięs|41|0|204|18|1.5|14||
5904121862217|Mieszanka ciastek kruchych Bonitki|Biedronka|15|0|443|5.1|48.8|24.5|3.8|
4056489784289|Mieszanka Orzechów|Lidl|18|1|644|19.5|10.6|56.1||
5905617001905|Mieszanka Studencka|Helio S.A.|18|0|476|15|32|30|7.3|
5907501019911|Mięsiwo w sosie własnym|Nasze Smaki|41|0|149|18|0.5|8.7|0.1|75
5900842030706|Mięso Mielone Wołowe|Kraina Mięs|41|0|206|20|0|14||
5903282203150|Mięso Mielone Wołoww|Kraina Mięs|41|0|202|19|0|14||400
5902686170716|Mięso mielone z karkówki|Kraina Mięs|41|0|244|16|0|20|0|400
5903282200364|Mięso mielone z łopatki|Kraina Mięs|41|0|200|18|0.5|14||500
5902686169949|Mięso mielone z łopatki wieprzowej|Kraina Mięs|41|0|192|19|0|12||
5903282202719|Mięso mielone z łopatki wieprzowej i wołowiny|Kraina Mięs|41|0|200|19|0.5|14|0|
5904139131114|Mięso Z Dodatkiem Czosnku|Kraina Wędlin|41|0|188|16|1.5|13|0.5|70
5900775200627|Migdały|makar bakalie|18|2|604|20|7.6|52|9.9|
5905617006528|Migdały Kalifornijskie Łuskane|Bakador|18|0|600|24|7.5|50|12|
5900617049469|Migdały Kalifornijskie Łuskane|BakaD'Or|18|0|600|24|7.5|50|12|
5900587019288|Migdały łuskane|Bakallino|18|0|604|20|7.6|52|13|
5905784358062|Migdały łuskane|Carrefour Extra|18|3|606|20|7.6|52|14|60
5908259348421|Migdały W czekoladzie z cynamonem|Biedronka|18|0|544|9.6|50|34|1.4|50
5900749020312|Migdały w płatkach|Bakalland|18|4|616|25.2|5.2|52|9.2|25
5900001421284|Milk|Go Vege|25|0|30|0.6|3.7|1.4|0.1|200
5900512988009|Milk, 2% fat|Pilos|34|1|50|3.2|4.7|2|0|
4047905932438|Miód (honey)|kaufland|23|4|321|0.3|80|0||
5907675805730|Miód nektarowy lipowy|Carrefour|23|3|329|0.3|80|0|0|10
5902166398401|Mix Coleslaw|Vital Fresh|50|0|22|1|3.8|0.1|0.7|
5902666643582|Mix rodzinny warzywa|Vital fresh|63|0|22|1.5|3.9|0||
5902166393574|Mix salad with red and white cabbage|Vital Fresh|63|0|20|1.4|2.5|0|1.5|
4056489281801|Mix sałat z rukolą|Lidl|64|1|18|1.3|1.4|1|1.7|50
4056489282075|Mix Sałat z Rukolą|Chef Select|64|1|19|1.7|1.6|0||
5902666643513|Mix sałat z sałatą rzymską|vital fresh|64|0|19|1.2|2.2|0|2.6|160
4335619129078|Mixer Banan Truskawka|Pilos|27|1|69|3.3|11.5|0.8|1.1|
5711953117282|Mleczny napój kawowy wysokobiałkowy|Arla|69|1|63|8.2|4.9|1.2||
5900120010727|Mleko|Łowicz|34||44|3|4.7|1.5||
5900771004281|Mleko 2%|Ulubione|34|9|50|3.3|4.8|2||
5900512980867|Mleko Czekoladowe|Mlekovita|34||82|3|10|3.3|0|
9019100573209|Mleko fermentowane z Lactobacillus oraz witaminami B6 i D|Biedronka|34|0|63|3|10.7|0.9|0|
5901680000173|Mleko kozie|Mleczna dolina|34|0|53|3|4.3|2.5||500
5905784358444|Mleko spożywcze|Carrefour|34|3|49|3.2|4.6|2|0|
29030903|Mleko świerze 2%|Kaufland|34|4|50|3.3|4.8|2|0|
5902170005517|Mleko Świeże Bez Laktozy 2%|Pilos|34|1|49|3|4.8|2|0|
4300175707039|Mleko UHT|Kaufland|34|4|44|3|4.7|1.5||
5900820002527|Mleko UHT 0,5 %|Mleczna Dolina|34|0|38|3.3|5|0.5||
5904215131441|Mleko UHT 1.5% tłuszczu|Auchan|34|2|44|3|4.7|1.5||
5900512982120|Mleko UHT bez laktozy|SM Mlekowita S.A.|34|0|60|3|4.7|3.2||
5902170005234|Mleko UHT o smaku czekoladowym|Hula Krasula|34|7|67|3.5|9.9|1.5||
5902170005302|Mleko UHT o smaku waniliowym|Hula Krasula|34|7|65|3.1|9.8|1.5||
5900120015715|Mleko UHT odtluszczone 0,5|Mleczna dolina|34|0|37|3|5|0.3||
4056489921820|Naleśniki z serem|Chef Select|56|1|156|7.1|21.4|4.5|0.8|
5902730872658|Napój aloesowy z sokiem liczi i witaminą C|QUEENCY|69|6|21|0.1|5|0|0.1|
20411640|Napój gazowany o smaku grejpfrutowym|Saguaro|69|1|21|0|5.2|0||
5905784363462|Napój gazowany o smaku limonkowym|Carrefour Classic|69|3|19|0|4.7|0|0|
9020200020043|Napój migdałowy|Vitanella|25|0|24|0.3|3|1.1|0.4|200
5903760709754|Napój migdałowy|Lewiatan|25|a|46|0.7|6.7|1.7|0.3|
5900446017127|Napój niegazowany Polaris o smaku cytrynowym zero cukru|Polaris|69|01|0|0|0|0|0|
8595588203094|Napój proteinowy - czekolada|Go Active|69|0|60|10|4.6|0.2|0|
9020200032275|Napój Ryż Kokos|Go Vege|69|0|63|0.3|11.3|1.8|0.4|
9020200019795|Napój sojowy|Vitanella|25|0|34|3.2|0.8|1.9|0.5|200
5904215155515|Napój wieloowocowy mango|Auchan|69|2|36|0.5|8.6|0.5||
5902150593768|Napój z truskawkami, mielonym owsem i siemieniem lnianym|Vemondo|69|1|52|0.8|10|0.2|3.7|
5902180550113|Natural Mix - Czerwona soczewica, kasza gryczana, marchewka|Plony natury|55|0|367|21.1|62.3|1.6|9.6|
5906827018318|Natural Mix - Kasza gryczana biała, Bulgur, Oliwki|Plony Natury|55|0|349|12|62|4.6|6|
5906827021479|Natural mix kasza pęczak, kasza bulgur, soczewica zielona|Plony natury|55|0|326|12|59|1.6||
5056784907849|Nitro Super Dry|Monster Energy|69||47|0|12|0||500
5907799013288|Nuggetsy z fileta z kurczaka|Yeemy|40|0|172|16|12|6.2|2|
5902461022094|Nuggetsy z kurczaka w panierce w stylu tempura|Biedronka|40|0|204|13|15|10|1.2|
4002309002071|Nuss milk|Biedronka|24|0|549|5.9|54.1|33.5|3.2|
2924050006608|Ogonówka|Kraina Wędlin|41|0|123|16|1.2|6||
5904645009273|Ogórki|Nasza Spiżarnia|57|0|43|0.6|9.6|0||
5900907005847|Ogórki ćwiartki|biedronka|57|0|43|0.5|9.5|0.5|0.3|
5901713002181|Ogórki konserwowe|Biedronka|57|0|44|1|7.9|0|1.9|
4335619035492|Ogórki na ostro w plastrach|Freshona|57|1|51|0.8|11|0.2|0.8|
5908258308310|Oliwki czarne|Lewiatan|42|a|120|0.5|0|13.6|3|
8410791049553|Oliwki czarne drylowane|Smaki Świata|42|0|133|0.5|0|14||50
5904194905187|Oliwki czarne w ziołach|Perla|42|7|233|1.3|1.7|24|2.6|
5904215143642|Oliwki zielone drylowane|Auchan|42|2|145|0.9|0|15|2.8|
8410134027699|Oliwki zielone drylowane|El Toro Rojo|42||144|0.9|0|15|2.8|
5201306818220|Oliwki zielone z migdałami|Elios|42|0|214|3.6|1|21|5.2|
5905784332192|Oliwki zielone z pastą paprykową|Carrefour|42|3|125|0.7|0|13|2.1|
20691332|Opiekane filety śledziowe w zalewie octowej|Nautica|36|1|145|9|6.4|9.2||350
5900247002438|Optima Cardio|Bunge|32|0|540|0|0|60|0|30
5900352016658|Oranżada|Hellena|69||19|0|4.4|0||
5900775200931|Orzechy Brazylijskie|Makar|18|2|684|14|4.8|66|6.4|
5905784358079|Orzechy Laskowe|Carrefour Extra|18|3|671|14|6|63|12|
5900587048592|Orzechy Lazkowe|Biedronka|18|0|710|15|5.4|68|8.3|
5900749480376|Orzechy makadamia|Bakador|18|0|754|7.9|5.2|76|8.6|
5900587040909|Orzechy nerkowca|BakaD'Or|18|0|591|18|29|44|3.3|50
5900820023737|Osełka Masło Extra 83%|Pilos|32|1|753|0.6|0.8|83||
5900320005950|Paluszki extra cienkie|Lorenz|17||385|14|72|3.8|3.6|
5904607004810|Paluszki i precelki solone|Top|17||382|14|69|4.4|5|
3606510001376|Paluszki rybne panierowane|Marefino|36||176|12.3|19.4|5.5||125
5904607000935|Paluszki solone|RAG|17||385|15|69|4.6|3.8|50
5903890433338|Pancakes z sosem malinowym|Yeemy|56|0|257|5.1|39|8.7|2.1|90
2040100470387|Panini z kurczakiem|Żabka|40|5|241|14|25|9.1|2|215
5904215141884|Paprykarz Szczeciński z łososiem|Auchan|36|2|143|6.2|8.7|8.8|2|300
5900125008347|Paprykowe Wafle Kukurydziane|Pano|14||416|7.9|76|8.3|3.4|9
4335619141131|Parowki Kurczak Premium|Pikok|40|1|184|16|0.6|13||45
5904215148883|Passata pomidorowa rustica|Auchan|47|2|28|1.4|3.8|0.5|1.9|
5901844101661|Passata z czosnkiem|Culineo|47|0|30|1.4|5|0.5|1.4|175
8008912770464|Pasta di Gragnano P.G.I. Rigatoni|GustoBello|53|0|353|14|68|1.2|3|
8586020103768|Pasta jajeczna, por, jajko gotowane|Tomcio Paluch|4|5|264|14|8.5|19|3.5|
5901204013375|Pasta z kurczakiem, ciecierzycą i papryką|Podlaski|41|2|190|7.1|4|15|1.7|105
5901204004151|Pasztet Belgijski z dodatkiem wątróbki z kurcząt|Drosed|39|2|211|8|2.6|18||
5413546242615|Pasztet Belgijski Z Pieczarkami|Biedronka|39|0|274|12|2|24.1|1.1|25
5901204000733|Pasztet drobiowy|Drosed|39||160|7.5|5.5|12||
5904215164494|Pasztet Drobiowy|Auchan|39|2|148|12|3|9.1||
5901204002522|Pasztet drobiowy z pieprzem|Podlaski|39|2|181|7|4|15||155
5906197340026|Pasztet wiejski|Wiejski Stół Dr Maryniak|39|a|315|11|2|29||
5907693698086|Pasztet z dzika z wątróbką drobiową|Provincja|39|a|191|17|1.6|13||180
5903895638141|Pasztet z dzikiem|Biedronka|39|0|214|12.5|5.3|15|1.5|80
5900562204531|Pasztet z królikiem|Biedronka|39|0|238|15.5|8|16||
5906190371799|Pasztet z królikiem|Kraina Wędlin|39|0|227|15|0.8|18||180
5906764004498|Pasztet z papryką|Delikatesowy|39|0|189|8.6|3.4|15|1.4|131
5900617029034|Pasztet z soczewicą|I love vege|39|4|191|6|15|11|4.1|
5906525007386|Peeled Gummy Mango|Asia Flavours|12|0|329|3|78|0|0|85
4335619033863|Penne z kurczakiem w sosie w stylu włoskim|Chef Select|52|1|104|8.1|14.5|1.1|1.7|400
5900344041224|Pieczone filety z mintaja panierowane|Marinero|36|0|179|12.6|16.4|6.7|1.2|85
5904215158486|Pieczywo chrupkie gryczane|Auchan|14|2|362|12.2|69|2.4|4.2|
5905784303253|Pieczywo chrupkie kukurydziane|Carrefour|14|3|368|8.1|75.4|2.9|3.3|9
5907480776225|Pierogi|Szamamm|1|5|191|6.6|24|6.9|2.1|42
4065059019720|Pierogi ruskie|Aldi|1|8|176|5.7|26|4.9||
5901398071496|Pierogi serowo- jagodowe|Swojska Chata|1|0|175|7.8|31.8|1.6|1.4|400
5904215140689|Pierogi serowo-jagodowe|Auchan|1|2|149|7.5|26|1.8||400
5904215139850|Pierogi ukraińskie|Auchan|1|2|140|4.9|25|2.1|2.3|42
20496869|Pierogi z brokułami|Lidl|1|1|170|6.2|28.6|3.1|3.5|400
20859534|Pierogi Z Kapustą I Grzybami|Chef Select|1|1|161|4.6|24.4|4.3|3|
20859527|Pierogi z mięsem|Lidl|1|1|185|7.8|24|5.7||400
5905784310527|Pierogi z mięsem|Carrefour|1|3|209|8.9|23|8.5|2.5|
5901398082782|Pierogi z mięsem i cebulką|Nasze Smaki|1||221|9.3|22|10|1.7|320
5901398071533|Pierogi z serem|Swojska Chata|1|0|185|8.7|28.6|3.7||
5904215139867|Pierogi z serem|Auchan|1|2|180|9.3|28|3.1|4.2|
4047902006262|Pierogi z serem i jagodami|Kaufland|1|4|190|8.1|29|4.1|2.5|
5904215143680|Pierogi z serem i szpinakiem|Auchan|1|2|166|6.1|26|3.6|3|
5904215140696|Pierogi z serem i truskawkami|Auchan|1|2|157|8.1|28|1.5|2.6|
4056489624226|Pierogi z Serem Twarogowym|Chef Select|1|1|186|7|30.3|3.9||
4334035948423|Pierogi z ziemniakami, serem twarogowym i cebulą|Lidl|1|1|203|7.9|32.3|4.2||
5901398069653|Pierogi ze szpinakiem i serem|Swojska Chata|1|0|155|5.2|25|3.4|2.6|400
4056489180838|Pierogi ze szpinakiem i serem|Chef Select|1|1|152|5.7|25.9|2.4||
5907799010911|Pikantne polędwiczki|Yeemy|39|0|175|18|7.9|7.9|1|
5900757060768|Pikantne skrzydełka panierowane z kurczaka|Yeemy|40|0|249|16|10|16|1.1|
5906425146963|Pikantny sos majonezowy z czerwoną papryką i chili|Madero|45|0|273|1.3|18|21.3|0|15
4002084925237|Pinsa chorizo|Donatello|39|0|245|10.2|29.1|9.2|2.4|183
5904215151883|Pizza 4 Cheese|Auchan|0|2|266|9.8|33|10|2.2|
4056489119081|Pizza Familijna z szynką i pieczarkami|Chef select|0|1|197|8.2|31.4|3.6|3.2|250
8410762866158|Pizza Farmerska|Donatello|0|0|209|12|24|6.9|1.6|
4002084923585|Pizza Italian Style|Donatello|0|0|261|12.5|29.5|9.9|1.9|425
8410762866127|Pizza Kebab|Donatello|0|0|215|12.1|25|7||200
8410762861276|Pizza kurczak i pieczarki|Donatello|0|0|226|11.6|25|8.3|2.4|
8026517009239|Pizza Pepperoni z Papryką i Oliwkami|GustoBello|0|0|250|12|30|8.7|1.7|215
4335619042490|Pizza prosciutto|Chef Select|0|1|233|10.8|31.6|6.8|1.3|
8026517010266|Pizza Prosciutto Funghi|GustoBello|0|0|213|10|30|5.4||215
4002084345813|Pizza Quattro Formaggi|Żabka|0|5|258|13|29|9.6|1.8|430
8057457584302|Pizza speck|GustoBello|0|0|232|11|32|6||
8410762866066|Pizza z boczkiem i serem mozzarella|Biedronka|0|0|233|12.3|27|8.3|1.1|
5902162189515|Pizza z pieca kamiennego z pieczarkami|Biedronka|0|0|192|6.7|26.8|5.7|4.2|150
4063367435980|Pizza Z Pieca Z Szynka|Kaufland|0|4|196|10|27|4.8|0|330
5901537002923|Pizza z Pieczarkami|Lewiatan|0|a|239|6|34.8|7.9|3.6|153
5901537002916|Pizza z szynką i pieczarkami|Lewiatan|0|a|229|7.9|34.8|7.9|3.9|153
5900437007113|Pizza z szynką i sosem pesto, głęboko mrożona|Dr. Oetker|0||229|8.9|31.4|7.2|1.8|360
5902162134232|Pizza z szynką wieprzową i pieczarkami|Biedronka|0|0|214|6.9|30|6.7|2.1|250
5901398082874|Placki Ziemniaczane z gulaszem wieprzowym po węgiersku|U Jedrusia|56|4|142|5.6|14|6.5|2.5|400
5941866621631|Plant Fish White Fillet|Unfished|8|7|143|4.9|9.1|8.3|6.1|
5941866621624|PlantZalmon Fillet|Unfished|8|7|213|6.7|6.7|17|3.2|
5902353020962|Płaty śledziowe smażone w zalewie octowej|Marinero|36|0|214|15|9.6|13||107
5901888020157|Podniebne Mleczko o smaku kokosowym|Magnetic|12|0|444|2.8|62|20|2.4|
4335619059726|Poke Bowl Kurczak|Chef Select|40|1|103|4.6|19|0.4|2.4|
5900562483813|Polędwica Drobiowa|Smaczne Wędliny|39|0|109|17|3.5|3||50
2941529004521|Polędwica łososiowa wieprzowa|Krakus|39|0|106|21|2|1.6|0|
4047905930373|Polędwica sopocka|Kaufland|39|4|97|18|1|2.6||
4056489282631|Polędwica Z Piersi Kurczaka|Pikok|39|1|110|16|2|4||12
2809800004847|Polędwiczka wieprzowa wędzona|Deluxe Lidl|39|1|127|24|2|2.5||
5900757067408|Polędwiczki|Biedronka|39|0|178|19|8.2|7.4|0.8|200
5907504311852|Polędwiczki panierowane z kurczaka|Konspol|39|9|175|18|7.9|7.9||
5904215156529|Polędwiczki Z Kurczaka|Auchan|39|2|178|19|8.2|7.4|0.8|400
5902487128831|Polędwiczki z kurczaka marynata Mango-Lassi|Czas na Grill|39|0|106|19|4|1.4|1.1|
4335619409040|Polędwiczki Z Kurczaka W Marynacie Jogurtowej Z Papryką|Lidl|39|1|93|18|0.7|1.9|0.6|
12419708|Polpa di pomodor|gustobello|47|0|45|0.7|9.2|0.2|1|
8002920016675|Polpa di pomodoro|GustoBello|47|0|30|1.1|5.2|0.3|1.2|400
5902768454543|Pomidor malinowy|Kaufland|47|4|18|0.9|3.9|0.2|1.2|
5905784339283|Pomidory całe|Carrefour|47|3|19|1.1|3.2|0|1.1|120
5901713023513|Pomidory krojone|Kaufland|47|4|19|1.1|3.2|0|1.1|240
4056489827498|Popcorn|Snack Day|16|1|433|11.2|38.5|23.9|9.3|50
5901356040670|Precle z cukrem|Tago|17|0|520|6.4|63|27|4.4|23
5902166399897|Protein Lunchbox|Go Active|56|0|178|11|13|8.4|3.1|270
8595588205746|Protein Pudding (Panna Cotta Z Truskawką)|Go Active|29|0|83|9.1|8|1.6|0.2|180
8595588205302|Protein Pudding Że Wsadem|Go Active|29|0|83|9|8.6|1.6|0.5|180
5902335332694|Proteinowa sałatka z łososiem pikantna|Go Active|50|0|180|14|8|9.2|4.6|160
5905784348506|Przecier pomidorowy|Carrefour|47|3|24|1.4|3.6|0.5|0.9|
2974230002845|Pstrąg tęczowy filet|Marinero|36|0|160|20|0.1|8.9||
8595588205395|Pudding Proteinowy|Go Active|29|0|80|10|6.5|1.5|0.1|200
5904215168164|Pudding Proteinowy Czekoladowy|Auchan|29|2|74|10|7.4|0.4||200
5903895634839|Pulpety drobiowe w sosie pomidorowym|Kooperol|56|a|98|4.6|9|4.6|0.6|500
4056489921134|Pyzy|Kuchnia Lidla|1|1|246|7.6|49|1.8|1.6|80
5902162004535|Pyzy z mięsem|Nasza spiżarnia|1|0|166|4.3|26|4.6||
5907437360439|Red Bowl owies orkisz kuskus|Vitanella|55|0|351|10.6|59.5|5.1|12.1|
5900125009924|Rice & Corn Cakes Paprika BBQ|Good Food|14||417|6.9|76|8.9|2.7|
5902481222672|Riz go bio|Go Bio|54|0|346|7|76|1|2.8|
4056489260349|Rocket salad|Chef Select|64|1|35|2.6|3.7|0.7|1.6|
5941384006583|Rogalik Baitz|Biedronka|15|0|437|7|44|25|2.5|48
5904378243173|Roszponka|Biedronka|64|0|17|2.1|0|0|2.3|
5902666640154|Roszponka|Vital Fresh|64|0|11|2.1|0|0|1.5|
5902884466352|Roślinne kawałki o smaku tuńczyka|One Day More|8|2|237|21.2|6.3|13.6|2.5|
4335619439818|Roślinne klopsiki w stylu meksykańskim|Vemondo|8|1|244|12|7.6|17|6.3|
4335619439801|Roślinne Klopsiki z papryczką Jalapeño|Vemondo|8|1|255|11|7|19|6|
5900672302561|RoślinnieMi kawałki a'la kurczak|Primavika|8|2|142|13|5.5|7.6|0|26
5901529105915|Roślinny gyros à la kurczak|HAPPY VEGE|8|7|259|26|11|12|1.9|75
5904624772334|Roślinny Qurczak Gyros|Apollo|8|2|249|26|5.1|13|4.6|
5907799016845|Royal Burger Supreme|Yeemy|5|0|213|11|24|7.6|2.2|172
5904215136620|Rucola|Auchan|64|2|26|3.8|0.8|0.5|2.7|
5904378243166|Rukola|Vital Fresh|64|0|26|3.8|0.8|0|2.7|
8014190015227|Rukola umyta i gotowa do spożycia|La linea verde|64|0|31|2.6|3.9|0.3|0.9|
5902353023635|Ryba po grecku|Marinero|56|0|138|6.5|8.2|8.5|1.1|
5900972003960|Ryba z piekarnika z sosem brokułowym|Fish Time|36|0|115|11.8|5.3|5||320
5900977011748|Ryż Basmati Długoziarnisty|Plony Natury|54|0|352|7.8|78|0.6|1|50
5905784300108|Ryż biały|Carrefour|54|3|339|8.2|74|1|1.6|
5904215130628|Ryż biały|Auchan|54|2|349|7.9|77|1||
5902481050091|Ryż biały długoziarnisty|Kaufland Classic|54|4|351|7.2|79|0.7|0.5|150
5905118009707|Ryż do sushi|Asia flavours|54|0|350|6.3|80|0.5|0|
20034467|Ryż na mleku z 15% sosem czekoladowym|Pilos|29|1|129|3.1|22.3|2.9||200
10675526|Salato Sałatka jarzynowa|Lisner|50|0|221|2.3|7.5|18.5|2.8|250
5907701800777|Salceson Wieprzowy|Kraina Wędlin|41|0|176|15|3.9|11||
5902973785487|Sałatka bulgur|Perla|50|0|188|4.8|14|11|6.7|220
5902166392157|Sałatka cezar|Dobra Karma|50|5|118|7.4|4.6|7.3|1.9|190
5900449002472|Sałatka jarzynowa z jajkiem|Mega Foods|50|0|195|3|11|15||450
5902211667025|Sałatka mac'n cheese|Dobra karma|50|5|154|9|11|8|1.2|237
4056489962885|Sałatka makaronowa|Chef select|50|1|209|6|19|11.4|3|200
5907778534445|Sałatka makaronowa z brokułami i ogórkiem|Grześkowiak|50|a|188|2.6|15|13|2.1|200
5907778534421|Sałatka na bazie warzyw gotowanych z jajkiem i szczypiorkiem|Grześkowiak|50|a|145|2.3|11|11|1.4|200
4065059003538|Sałatka szwedzka|Aldi|50|8|56|0.6|13|0.5|0.4|
5904378243708|Sałatka w stylu greckim|Vital FRESH|50|0|136|3.2|3|12|1|200
5900344016543|Sałatka warzywna z jajkiem|Lisner|50|0|214|2.5|8.1|18.6|2|
4335619261013|Sałatka Z Kapusty Czerwonej I Buraka|Freshona|50|1|78|1|12.5|2.3||
5904378243654|Sałatka z kurczakiem|Vital Fresh|50|0|137|7|4.6|9.5|2.6|200
4047905903308|Sałatka z makrelą|kaufland|50|4|133|8.4|9.2|6.5||
5903282318915|Sałatka z pstrągiem wędzonym|Marinero|50|0|158|7.3|14.2|7.3|2.9|
5902335332076|Sałatka z tuńczykiem w stylu meksykańskim|Kaufland|50|4|168|9.4|9.4|9.4||160
5902666649775|Sałtka po zbóju|Dobra karma|50|5|196|8.4|8.8|14|1.8|170
5900864735122|Sandkuchen|Dan Cake|15|0|430|4.2|60|19|0.9|
8586020106042|Sandwich Cheddar & Ajvar|Tomcio Paluch|4|5|249|7.2|25|13|1.4|205
4337185451355|Sardynki w oleju słonecznikowym|Kaufland|36|4|147|24|0.5|5.3|0|
4337185456718|Sardynki w sosie pomidorowym|K-Classic|36|4|102|15|1.8|3.5|0.6|125
5906245780330|Schab Wędzony na wiśniowo|Smaczne Wędliny|41||102|18|2|2.4|0|
5907558920543|Schab wiejski premium|Pikok|41|1|154|26|0.5|5.6||
4056489878957|Schab z wędzarni PIKOK|Pikok|41|1|108|18|0.5|3.8||15
5900331603558|Select Schab pieczony|Kraina Wędlin|41|0|133|25|1.5|3|0|
4056489266433|Senapsill|nautica|36|1|220|7.4|17|14|0.1|
5904215156543|Skrzydełka panierowane z kurczaka|Auchan|40|2|249|16|10|16|1.1|
5900757064797|Skrzydełka z kurczaka panierowane, pikantne|Biedronka|40|0|249|16|10|16|1.1|450
5900331207985|Skrzydełka z kurczaka w marynacie buffalo|Cedrob|40|6|141|17|2.7|6.7|0.2|
5900531004445|Skyr czerwona-czarna porzeczka|FruVita|26|0|86|9.6|12|0||
5904215184621|Skyr Granat|Auchan|26|2|79|6.5|9.9|1.5||
5903767004944|Skyr Limonka Mięta|Fruvita|26|0|80|6.7|9.6|1.6|0.3|165
5903767003268|Skyr liquid yoghurt|Fruvita|26|0|83|7.6|9.8|1.5||250
5903767002759|Skyr Matcha|Fruvita|26|0|81|6.7|9.9|1.6||
5900531004407|Skyr naturalny|Biedronka|26|0|66|12|4.6|0||
5902150595823|Skyr pistacja|Fruvita|26|0|100|9.5|13.7|0.8|0|
5903767006061|Skyr pitny bez dodatku cukru, mango-marakuja|Fruvita|26|0|69|7.5|11.1|0.2|0.1|360
5901113401522|Słodko-kwaśny makaron z warzywami|Culineo|52|0|84|3.1|16|0.5|1.7|235
5900617049568|Słonecznik Łuskany|BakaD'Or|21|0|617|21|12|52|8.5|25
5902596076108|Smalczyk Wegański z jabłkami|VegaUp|8|7|92|5.6|13|0.5|6.5|
5902444122957|Smalczyk z Tofu Smacznego!|Naura|8|3|258|7|8|22|1.4|
2836376004087|Smoked chicken leg|Lidl|40|1|154|15|0.5|10|0.8|
9020200029169|Soja - bez dodatku cukru|GOVege|25|0|36|3.3|1.3|1.8|0.8|200
5900977010604|Sorgo białe|Cenos|55|2|349|7.8|67|4.1|6.4|
5900977010628|Sorgo czerwone|Cenos|55|2|347|9.7|65|3.8|6.2|
5906425145799|Sos Majonezowo-musztardowy|Madero|45|0|533|2|6.7|55.3|1.3|15
2098765750092|Soya drink|Well done|25||31|3.1|0.5|2|1.1|
5941634004123|Spaghetti 100% z ciecierzycy|Go Vege|52|0|227|14|31|3.3|8.3|
5905644031258|Spaghetti Alla Carbonara|Makłowicz I Synowie|52||170|5.5|18|8|1.4|350
5903890432485|Spaghetti Bolognese|Donatello|52|0|126|7|15.5|3.5|1.3|400
5904215123729|Spaghetti noodles|Auchan|53|2|354|12|71|1.5|7.1|
5900354038474|Spaghetti Pełnoziarnisty|Pastani|52||156|7|27|1|5.4|
8008993491821|Spaguetti|Moccagatta|53|0|357|12|73|1.5||
4335619244887|Spody do pizzy|Lidl|0|1|300|8.1|49|7.3||280
5900983022493|Spód tortowy jasny 3-warstwowy|Delecta|15|2|349|6|71|4.5|3.6|33
5900049041017|Sticks with salt|Lubella|17||395|11|73|5.6|4.4|
5904194000936|Strogonow roslinny|Go vege|3|0|53|3.2|5.3|1.4|2.6|380
5901869021449|Strogonow z indyka|Kraina Mięs|40|0|107|15|3.7|3.6|0.6|400
5900340000850|Strucla Truskawkowa|Oskroba|15|7|293|5|51|6.6||30
4047905903551|Surówka Coleslaw|Kaufland Classic|50|4|112|1.5|13|5.6|1.9|
5904215139034|Surówka Colesław|Auchan|50|2|98|0.8|10|5.8||
5900449006906|Surówka Rarytasek|Vital fresh|50|0|93|1.2|9.2|5.2|2.3|450
5900449006968|Surówka Rodzinna|Vital Fresh|50|0|102|1.1|13|4.5|2.5|450
5907464904873|Surówka selerowa|Dominik|50|2|124|1|11.8|7.1|4.4|
5900449007057|Surówka z białej kapusty|Vital Fresh|50|0|88|0.9|10|4.5|1.9|450
5900449006708|Surówka z czerwonej kapusty z jabłkiem|Maga foods|50|0|87|1.2|10|4.3|1.9|300
4056489185659|Surówka Z Kukurydzą|Lidl|50|1|96|1|9.5|5.1|3.9|
4335619006690|Surówka z marchewki|Lidl|50|1|86|0.7|12.4|3.4|1.6|300
5900449006951|Surówka z porem i jabłkiem|Vital fresh|50|0|84|1|11|3.6|2.3|450
4335896756394|Sweet corn|Kaufland|59|4|85|3|13|1.6|3.3|
5903548006532|Sznycel roślinny|Dobra kaloria|8||296|10|22|18|3|
5906040063294|Śmietana 12%|Zott|33|2|135|2.6|3.3|12||
5900512987521|Śmietanka Kremówka 36%|Pilos|33|1|343|2|2.7|36||
5900531001376|Śmietanka pasteryzowana 30% tłuszczu|Mleczna Dolina|33|0|292|2.2|3.3|30||
5905477002692|Śmietanka UHT|Mleczna Dolina|33|0|137|3|4.2|12|0|
5900120022157|Śmietanka UHT 12|Mleczna Dolina|33|0|134|2.7|3.9|12||
20218218|Śmietanka z truskawką|Ballino|33|1|169|2.5|24.1|6.9||
5901588088563|Śmietankowe|E. Wedel|33|0|353|5.3|29|24|1.8|60
4047905909713|Świeże jaja z chowu na wolnym wybiegu|Stąd takie dobre|35|4|143|12.6|0.7|9.5|0|
7047605008195|Świeże Mleko 2%|Kaufland Classic|34|4|49|3|4.8|2|0|
5900562561603|Tatar|Kraina mięs|41|0|121|17|0.5|5.4||200
4056489810735|Tikka Masala|Chef Select|56|1|136|4.7|20.6|3.7|0.8|350
8003938010259|Tiramisu|Kaufland|15|4|277|4|35|12|1|
5904215145738|Tofu Clasic|Auchan|8|2|146|15|1.8|8.5||180
5907778314115|Tofu naturalne|Solida Food|8||122|10.8|1.9|7.9||
8586024420090|Tofu naturalne|GoVege|8|0|138|14|1.5|8|2|180
8586001011754|Tofu pasta z pomidorami i smażoną cebulą|Go Vege|8|0|280|5.5|9|24|3|38
4056489717607|Tofu wędzone|Vemondo|8|1|142|14.7|3|7.8|0.7|
5904215166481|Tofu wędzone|Auchan|8|2|137|14|1.8|8||
8586017258686|Tofu z bazylią|Go Vege|8|0|129|13|1.8|7.5|1|60
5906425150700|Truffle mayo|Biedronka|45|0|670|1.2|3.7|72|0.3|16
20562700|TRUSKAWKA Candela|Fruitful-Berries BV|72|0|39|0.6|6|0.3|3.8|
5904730262231|Truskawka polska Karima|Kobos|72|4|32|0.7|7.7|0.3|3.8|
5901028911178|Truskawki|Mroźna Kraina|72|0|32|0.7|5.4|0.4||
5903154543148|Truskawki Bez Szypułek|Mroźna Kraina|72|0|35|0.4|9|0.1|2|150
5903154548129|Truskawki bez szypułek jagody bez stoniek|Mroźna Kraina|72|0|35|0.4|7|0.1|2|
5905784303697|Truskawki Mrożone|Carrefour|72|3|32|0.7|5.4|0.4|1.8|
5903895632507|Tunczyk z warzywami|Graal|50||165|7.4|7.9|11||
5900771000726|Twarożek wiejski luksusowy|Jogo|30|3|142|9.1|3.8|10|0.1|
5907809285957|Twaróg Klinek|Delikate|30|0|119|17|3.4|4.2|0|250
5900820009120|Twaróg Klinek chudy|Biedronka|30|0|86|18|3.5|0||50
5900820009076|Twaróg Klinek półtłusty|Mlekpol|30|0|117|17|3.7|4||50
29029419|Twaróg półtłusty|Kaufland|30|4|119|17|3.4|4.2||
4047905903803|Twaróg tłusty|Kaufland|30|4|163|17|3.4|9|0|
5905784330198|Twaróg tłusty|Carrefour|30|3|153|16|4.2|8|0|
4262360010532|Vegane Schnitzel|Kaufland|8|4|242|7|20|14|4.2|
5905784326849|VEGEtal BURGER a'la drobiowy|Carrefour|5|3|277|16.4|19.2|13.9|4.5|85
8445290493125|Veggie Balls|Nestlé|8||227|16.2|5.2|14.4|5.9|70
5901801581079|Vermicelli noodles|Asia Flavours|53|0|355|7.5|79|0.9|3.9|40
4335619142985|Wafel protein smak czekolada & karmel|Mister Choc|10|1|502|26|31.9|31.8|1.5|38
5900125001461|Wafle kukurydziane|Pano|14||383|10.1|76|2.7|6.8|15
5900125001614|Wafle Kukurydziane o Smaku Sera|Pano|14||420|7.3|76|9.4|1.1|
5900125006909|Wafle ryżowe|Lewiatan|14|a|384|7.4|81|2.6|3.2|
5905784334752|Wafle ryżowe klasyczne|Carrefour|14|3|389|7.8|81.1|3.3|1.1|9
5904215161110|Wafle Ryżowe Naturalne|Auchan|14|2|381|7.7|80.1|2.6|3.3|5
5904215161097|Wafle ryżowe z siemienami lnianym|Auchan|14|2|374|10|72.5|3.6|5.6|
28054511|Wafle wieloziarniste z chia|ideal|14|8|389|9.2|72|5.9|5.4|6
5900353701539|Watermelon cukriki|Zozole|12||362|0.5|87|0.4||
5904215155928|Wegańska chia na kokosie|Auchan|8|2|110|1|13|5|2.2|140
5904215149781|Wegańska owsianka na kokosie|Auchan|8|2|112|1.7|14|5.2|1.6|210
5901002008139|Wege lunch z papryka i ryżem|So food|56|2|164|10|21|3.9||
5900562588815|Wędzonka wieprzowa, wędzona, parzona, w plastrach|Biedronka|41|0|156|26|0.8|6|0|50
5906203909148|Wieloziarniste wafle ryżowe|Pano|14||397|11|78|3.7|3.8|6
5903111916411|Wołowina w sosie własnym|Masarnia Strzała|41|2|189|15|0.6|14|0.1|300
5908308908088|Wołowiner|żabka|41|5|249|15|23|10|1|146
5900562473654|Wołowiner Extra Cheddar|Żabka|41|5|247|17|21|11|1.5|158
5900012009068|Wyborna extra|Biedronka|32|0|360|0.5|0.5|40||
5900512982335|Wydojone Milk 1.5% Lactose Free|Mlekovita|34||45|3.2|4.7|1.5||
5904215181255|XXL Burger Wolowy|Auchan|5|2|250|18|0.5|20||
5902162010635|Zapiekanka - kebab z kurczaka|Donatello|4|0|260|9.8|36|8.1|2.6|200
4056489813354|Zapiekanka Kebab Z Sosem Beszamelowym|Chef Select|4|1|235|11.3|28.6|7.8||245
5902162010581|Zapiekanka Pieczarki|Yeemy|4|0|217|11|33|4.2|1.5|215
4047905020425|Zestaw Surówek z porem, z kukurydzą, z buraczków|Kaufland|50|4|103|1.2|10|6|2.1|
5907180312211|Zupa grochowa|Biedronka|3|0|73|4.1|7|2.6||
5907180332950|Zupa Grochowa|Lidl|3|1|73|4.1|7|2.6||450
5907180313454|Zupa jarzynowa|Biedronka|3|0|29|1.1|4.7|0.4||
5905784333847|Zupa jarzynowa mrożona|Carrefour|3|3|30|2|3.5|0.2|3.2|150
20860035|Zupa kalafiorowa z koperkiem|Freshona|3|1|36|1.9|5.4|0.2|2.4|150
5907180312242|Zupa kapuśniak|Biedronka|3|0|32|2.3|2.4|1.3||450
5907180327116|Zupa kapuśniak z pomidorami|Biedronka|3|0|27|2|3|0.6|1.2|
5907180312266|Zupa krem pomidorowy|Biedronka|3|0|26|0.9|4|0.4||450
5907180333704|Zupa minestrone|Biedronka|3|0|33|1.5|5.3|0.4||450
5907180316844|Zupa Żurek|Biedronka|3|0|63|3|2.1|4.6||450
5901888015382|Żelki z nadzieniem owocowym w kwaśnej posypce|Otmuchów|12|0|330|5|76|0|0|30
5906713203255|10 fresh free range eggs|Maciej Burka firma AB-OVO|35|a|140|12.7|0.3|9.8|0|
5904215163039|Ayran|Auchan|27|2|34|2.1|3|1.5||
5903111184339|Bajgiel z salami|Tomcio Paluch|4|5|329|9.7|24|21||176
5908308911019|Bao Burger|Żabka|5|5|184|10|25|4.4|2.9|156
5907180312952|Barszcz|Biedronka|3|0|47|3|6.1|0.4||
5900783009090|Beanz|Heinz|56||81|4.8|15.5|0.4|3.9|207
5904215188070|Bekon Z Indyka|Auchan|40|2|161|19|1.7|8.8||
5907029010797|Beskidzkie paluszki o smaku sera i cebulki|Aksam|17||397|3.2|76|5.7|2.7|
5901028917507|Borówka|Mroźna Kraina|71|0|59|0.8|11.8|0.2|3.4|
5904215174394|Borówka Amerykańska Mrożona|Auchan|71|2|48|0.8|9.8|0||
0036416658122|Borówki|Lidl|71|1|49|0.9|9.1|0.2|0|
5901028918610|Brzoskwinie|Mroźna Kraina|74|0|45|0.6|9.9|0|1.3|
5906286516547|Budyń smak malinowy|Wodzisław|29|b|85|3.1|14|1.8||
5900962026191|Burger BBQ 3|Żabka|5|5|256|13|22|13|1|274
5900962100808|Burger Po Zbóju|Żabka|5|5|277|12|25.9|15.1|2.8|251
5900962100990|Burger po zbóju wołowy|Żabka|5|5|261|13|21|13|1|280
5902479824543|Burger wołowy|Kraina mięs|5|0|237|15|0.5|20|3|
5900842030096|Burger Wołowy|Czas Na Grill|5|0|248|17|0.5|20||
5907524061980|Burgery wołowe, porcja rodzinna|Lidl|5|1|216|19|0.7|15||
5905784360966|Charsznicka kapusta kiszona|Carrefour|58|3|28|1.1|3.6|0.5|2.7|
5906747176587|Cheddar|Fitos|14||375|9.1|79|2.2|1.3|8
5907701374636|Chude mięso mielone z szynki wieprzowej|Kraina Mięs|41|0|134|20|1|5.5||
5902487124574|Chude mięso z kurczaka mielone|kraina mięs|41|0|114|22|0.8|2.7||
2879557004322|Ciasto Czarny Las|Lidl|15|1|296|3.3|34|16|1.3|
2202405004487|Ciasto jogurtowe z kremem|Auchan|15|2|366|3.8|55|14||
2202404004044|Ciasto Jogurtowe Z Owocami|Auchan|15|2|344|4.1|49|14||
2891120004409|Ciasto Krówka|Lidl|12|1|323|4.2|38|17|0.6|
2806328004557|Ciasto Miodownik|Lidl|15|1|317|4.9|53|9.3|0.6|
2886786005006|Ciasto o smaku jogurtowym ze śliwkami|Lidl|15|1|335|4.5|45|15|1.2|
2218270006068|Ciasto Toffi|Auchan|15|2|337|3.5|38|19||
2227927005262|Ciasto wloskie z jabłkiem i orzechami|Auchan|15|2|263|4.8|47|5.3||
5900805008155|Cola Light with lemon|Hoop|69|4|9|0.5|0.5|0.5||
0590044601714|Cola Original|Cola Orginal|69|0|38|0|9.6|0||
5900617031969|Corn Cakes (Extra Thin)|Sante|14||385|8.4|83|1.7|2|120
4056489197089|Crème de la Crème jagoda & śmietana|Pilos|33|1|155|2.1|11.2|11.5||150
5905784306360|Crème duo|Carrefour|24|3|560|2.8|58|34.6|1.6|
5900907004710|Cucumber soup with dill|Urbanek|3|2|20|0.5|3.9|0.2|0.9|500
2836379004770|Cwiartka wedzona z kurchaka|Pikok|41|1|154|15|0.5|10|0.8|
2853636007381|Ćwiartka Wędzona z Kurczaka|Pikok|40|1|132|14|1|8|0.5|
2959555004767|Ćwiartka Z Kurczaka|Kraina Wędlin|40|0|146|14|1.1|9.5||
5904215174622|Deser kokos wanilia|Auchan|29|2|116|0.7|17|5||150
4062800018735|Deser o smaku waniliowym ze śmietanką|kaufland|29|4|91|3|14|2.5||200
5900488019509|Deser z jabłkami i herbatnikami|Żabka|29|5|106|1.2|17|3.7||
5900617035356|Drink oat|Sante|25||46|1.4|8.1|0.8|0.4|
5900983000217|Duży Budyń Smak Czekoladowy|Delecta|29||98|3.4|16.8|2||143
5904988312856|Dzik Energy (Sour Forest Fruits Flavour)|WK Dzik|69||4|0|0|0||500
4335619307131|Energy Drink|lidl|69|1|40|0.3|9|0.1||
5901861002576|Energy Sexy Dragon|Black|69||42|0|9.7|0||
5901869022323|Eskalopki Z Indyka W Sosie Pieczeniowym|Kraina Mięs|40|0|115|20|2.5|2.8|0.5|200
4304493272606|Espresso Macchiato|Pilos|68|1|55|2.7|8|1.3|0.2|330
5904814688032|Fajny Wafel o smaku "Double Chocolate"|Papito|10||508|20|30|34||40
5902479600888|Filet maślany z indyka|Kraina Wędlin|40|0|101|19|2.4|1.5|0.9|
5903260267198|Filet Parzony Z Indyka|Kraina Wędlin|40|0|93|19|1|1.2|1|50
5906190370846|Filet pieczony z kurczaka|Biedronka|40|0|105|22|1.2|1.4|0|
5900331616886|Filet Pieczony Z Kurczaka|Kraina Wędlin|40|0|112|23|0.9|1.7||17
2970729006585|Filet wędzony z kurczaka|Kraina Wędlin|40|0|113|22|1.6|2|1|
2818174005886|Filet Wędzony Z Kurczaka|Pikok|40|1|105|20|2|1.8|0.5|
4047905012925|Filet Wędzony Z Piersi Indyka|Kaufland|40|4|112|23|1.5|1.5||
5904215188063|Filet Z Indyka|Auchan|40|2|118|26|0.8|1.4||
5904170052232|Filet Z Kurczaka|Kraina Mięs|40|0|177|19|1.6|11|0|200
2834447004257|Filet Z Kurczaka|Pikok|40|1|127|22|0.7|4||
2930750004011|Filet Z Kurczaka O Smaku Maślanym|Biedronka|40|0|160|24|0.5|7.2||
2930750003120|Filet Z Kurczaka O Smaku Maślanym Pieczony|Biedronka|40|0|160|24|0|7.2|0|
4335619190535|Filet Z Piersi Kurczaka Plastry|Pikok|40|1|123|25.7|0.5|2||
2970991004098|Filet z piersi kurczaka wędzony, parzony|Kraina Wędlin|40|0|110|22|0.5|2|0.9|
4047902005449|Filet z piersi kurczaka z suszonymi pomidorami i ziołami|Kaufland|40|4|123|22|2|3|0|75
5904170052812|Filet Z Piersi Kurczaka Z Ziołami|Dobra Karma|40|5|109|24.2|0.5|1.2|0.1|120
04335610|Filety z piersi kurczaka panierowane|Lidl|40|1|168|17|7.8|7.3|1.5|
5900247003176|Finuu klasyczne|Bunge|32||683|0.8|1.1|75|0|
5906747176563|Flavoured Rice And Corn Cakes|Fitos|14||382|8.4|80|2.5|2.5|9
5904215143246|Frytki|Auchan|62|2|122|2.1|19|3.3||
5904215167907|Frytki Cienkie|Auchan|62|2|119|2.1|19|3.3||
8710449944439|Frytki karbowane Zig Zag|Aviko|62||156|2.5|25|4.5||
5905784345710|Frytki proste mrożone|Carrefour|62|3|122|2.1|19|3.3|3.6|
4056489923824|Frytki ziemniaczane karbowane|Lidl|62|1|125|2.6|19.2|3.4|1.1|
4335619483477|Frytki ziemniaczane proste|Lidl|62|1|145|2.5|23.5|4||200
5905784310626|Gnocchi|Carrefour|1|3|205|5.1|44.1|0.5|1.8|
5907544133179|Gnocchi Airfry Z Chilli|Biedronka|1|0|182|5.5|37.9|0.9|1|140
5908308911309|Gnocchi with chicken|Szamamm|1|5|134|9|16|3.7|1.4|400
5907799016852|Gold Burger Supreme|Yeemy|5|0|267|12|20|15|2|175
2961051007142|Golonka Wieprzowa|Kraina Mięs|41|0|199|20|0.5|13||
2961059007366|Golonka Wieprzowa Wolno Gotowana|Kraina Mięs|41|0|177|20.9|0.4|10.1||
8586017332867|Good Mood|Żabka|15|5|451|6.9|48|26|3.5|
4002084399885|Gorąca Pizza na Wynos Tex-Mex|Żabka|0|5|215|10|27|7|2.2|492
5906827005608|Granum ryż biały długoziarnisty|Cenos|54||350|7|79|0.4|1.2|
5000112651843|Green Tea Flavour Citrus|Fuzetea|67||20|0|4.6|0||
5904215148111|Groszek zielony|Auchan|61|2|89|6.6|12|0.5||450
4056489923213|Gulasz Angielski|Pikok|56|1|211|16|1.2|15.7||
5904170050429|Gyros Kurczak|Yeemy|40|0|142|20|1|6.1|0.9|450
0944961080216|Hamburger w bułce|Konspol|5|6|264|13|25|12||
4056489723400|High Protein Napój Mleczny Smak Banan|Pilos|69|1|63|10.6|5.5|0.2||330
5900197034992|High-protein raspberry - vanilla drinking yogurt|Bakoma|26||61|8.7|3.2|1.5||300
5907752658709|Hot dog|Lidl|4|1|248|9|27|11|2.5|130
2937877003347|Indyk W Galarecie|Kraina Wędlin|40|0|98|14|3.3|3|0.7|
5905784358826|Jaja Klasy A|Carrefour BIO|35|3|143|13.4|0.5|8.4||56
2098765703036|Jaja Świeże L|O! jajo|35|b|139|12.5|0.6|9.7|0|
5901384510466|Japanese Chicken Yakitori|Oyakata|56||239|4.3|28|12||180
9002975319300|Języczki kwaśne|Haribo|12||347|0.5|85|0.5||85
4047905049570|Jogurt pitny|K-Classic|27|4|70|6.8|11|0||
2000000147514|Jogurt pitny bananowy - Fruvita|Fruvita|27|0|79|3|12.8|1.7|0.1|
2000000148080|Jogurt pitny proteinowy Mango|Go Active|27|0|73|8|6.6|1.5|0.5|230
5900197034909|Jogurt pitny truskawkowy|Lidl|27|1|74|6.4|9.2|1.3|0|320
4063367435645|K-Classic Pizza Z Pieca Diavolo|K-Classic|0|4|203|9.5|25|7.1|1.8|350
5904215171249|Kajmak Masa Krówkowa|Auchan|12|2|282|5.5|52|5.5||
5900691031329|Kajmak masa krówkowa gostyńska|SM Gostyń|12||291|6.6|50|7.2|0|
8586020100064|Kanapka Cezar|Tomcio Paluch|4|5|258|13|24|13||205
5904215141440|Karkówka|Auchan|41|2|195|13|2.1|15||
5901891741872|Karkówka Bez Kości|Kraina Mięs|41|0|267|15.6|0|22.8|0|107
2948753006123|Karkówka Grillowa Marynata Paprykowa|Czas Na Grill|41|0|219|13|1.6|18|0.4|
2948946007067|Karkówka Po Gruzińsku|Czas Na Grill|41|0|183|15|1.2|13|0.6|
4047902005418|Kasza Bulgur|K-Classic|55|4|329|12|63|1.5|7.8|50
4335619190634|Kasza Gryczana Niepalona|Kuchnia Lidla|55|1|345|12.2|65.3|3.1||
01648119|Kasza jęczmienna perłowa|Lidl|55|1|332|10.8|63.4|1.5||
5902172000145|Kasza Jęczmienna Perłowa|EDEKA GETRREDE Kupiec|55||360|6.9|75|2.2|6.2|50
4053216235090|Kasza Kuskus Perłowy|Lidl|55|1|356|12|72|1.5||
5902172000695|Kasza manna błyskawiczna|Kupiec|55||348|8.7|74|1.3|2.5|25
5905186420534|Kaszanka bezmięsna|BezMięsny|8|3|237|6.7|22.6|12.5|3.7|260
5904215179948|Kaszanka Wieprzowa|Auchan|41|2|199|9|15|11||125
4056489060307|Kaszanka wieprzowe|Lidl|41|1|213|13|11|13||
5907180315434|Kaszka manna na mleku i śmietance|Dessella|29||132|3.6|15.7|6||
5901234999786|Kebab wołowo-barani|Lidl|6|1|258|21.9|2.4|17.7|0.6|
5904215185413|Kebabli Grillowe Z Indyka|Auchan|6|2|139|17|2.4|6.8||
5903761001567|Kefir Banan-Gruszka-Mango|Mleczna Dolina|27|0|50|2.2|7.5|1.1|0.6|200
5905784316437|Kefir Bez Laktozy|Carrefour|27|3|43|3.1|4.2|1.5|0|200
5900512903118|Kefir Naturalny Bez Laktozy|MLEKOVITA|27||53|3.7|5|2||375
4047902004893|Kluski drożdżowe na parze|Kaufland|1|4|232|7.6|48|1|0.7|50
5904215175780|Kluski na parze|Auchan|1|2|243|7.6|43|3.5||45
5904215149682|Kluski Na Parze Z Nadzieniem Jagodowym|Auchan|1|2|230|5.9|46|2.2||60
5904215149705|Kluski na Parze Z Nadzieniem Malinowym|Auchan|1|2|230|6|46|2.2||
5905784310602|Kopytka|Carrefour|1|3|145|4.2|28|1.3|2.6|
4335619260818|Koreański Kurczak|Lidl|40|1|133|15|0.6|7.8||
10471346|Kotlet Drobiowy|Szamamm|41|5|101|6.5|9.4|3.7||
4335619419032|Kotlety Rybne|Lidl|41|1|157|15|3.5|9||
4002309005867|Krem orzechowo-kakaowy|Lewiatan|24|a|565|2|59.1|35.1|2.2|
4020300961401|Kremowa pasta roślinna z papryką|Go Vege|8|0|246|1.6|7.8|23|1.9|30
4020300961388|Kremowa pasta roślinnna klasyczna|Go Vege|8|0|296|1.8|4.7|30|0.6|30
4056489444497|Krewetki|Lidl|37|1|71|16|0|0.8||
5900335028388|Krewetki Białe Całe Gotowane|Marinero|37|0|94|21|0|1.1||
5904215157885|Krewetki Białe Gotowane Obrane Z Ogonkiem|Auchan|37|2|61|14|0.5|0.5||
5906295364528|Krewetki Białe Vannamei|Marinero|37|0|72|16|0|0.9|0|
5903475491494|Krewetki białe Vannamei blanszowane|Marinero|37|0|65|14|0.3|1|0|
4335619217171|Kritharaki|Eridanous|56||93|3.5|11.9|3.1|1.9|
5905784310695|Krokiety z kapustą i grzybami|Carrefour|56|3|183|4.2|24|7.4|2.4|
4047905012185|Krokiety z pieczarkami i serem mozzarella|Kaufland|56|4|225|6.4|27|9.7||
2870162003236|Krówka|Kaufland|12|4|298|3.4|37.7|14.7||
5905784335476|Kukurydza Konserwowa|Carrefour|59|3|107|2.8|19|1.5|3.3|
5907222798508|Kurczak W Sosie Azjatyckim|Joyfood Protein|40||126|6.9|17.9|3|0.5|420
5901398087138|Kurczak Z Ryżem Protein|Go active|40|0|135|8.3|13.5|5.1||400
5904178496304|Kurczak, Makaron Orzo|żabka|40|5|162|7.9|5.2|12|2.3|247
5905784355535|Kuskus Perłowy|Carrefour|55|3|361|12|74|1.2|3|
5909000920705|Lasagne cztery sery|Dania Express|52|0|149|5.8|12|8.5|0.6|200
5900741600055|Lasagne z kurczakiem|Dania Express|52|0|131|6.8|13|5.4|2|200
5901752322776|Le burger oignon|Idéal délices|5||204|17|3.7|14||
5900334016928|Lemoniada Cytryna-Limonka|Tymbark|69||20|0|4.9|0|0|
5907078675183|LenVitol Len mielony|Oleofarm|55||338|35|11|10|30|
5907544131953|Linguine makaron z semoliny z pszenicy durum|GustoBello|53|0|353|12|72|1.3|3.1|
2401991006299|Lunchbox Z Mozzatella I Suszonymi Pomidorami|Auchan|50|2|175|6.7|4.4|14|2.5|200
5900820012779|Łaciaty SEREK WIEJSKI|MLEKPOL|30||99|11|2.5|5|0.4|200
5900562183850|Łopatka Wieprzowa z Kurkami|Kraina Mięs|41|0|180|16|3.9|11|0.5|500
92110731|Maca z cebulką|Carrefour|17|3|372|11|78|1.1|3.2|180
8720182001641|Makaron 4 sery|Knorr|52||105|3.7|18|2|0.6|
5904215175582|Makaron Carbonara Z Kurczakiem|Auchan|52|2|162|6.7|22|5||500
09098855|Makaron Fusilli Z Czerwonej Soczewicy|Govege|53|0|356|24|57|2|7|
5904215136477|Makaron jajeczny wstęgi|Auchan|53|2|370|13|73|2.3||
4335619261440|Makaron ryżowy wstążka 5 mm|Combino|53|1|357|5.5|81.4|0.6|1.9|50
5901113401393|Makaron W Sosie Gulaszowym|Culineo|52|0|80|2.6|14|1.2|1.2|240
5905784358970|Makaron Z Kurczakiem|Carrefour|52|3|104|7.7|14|1.5||
5907544132714|Makaron zielonu|GustoBello|53|0|355|12|72|1.4|3.2|
4014400933413|Mambo|Mamba|12||397|1.6|84.8|5.9||10
20982959|Marchew z groszkiem|Freshona|65|1|47|2.6|6.4|0.4||450
5905784330716|Marchew Z Groszkiem Mrożona|Carrefour|65|3|46|2.6|6.3|0.3|4|
5904215148104|Marchewka Mini|Auchan|65|2|34|0.5|6|0.5|2.7|450
2008080121286|Marchewka Z Groszkiem|Aldi|65|8|48|3.1|6.5|0.5||
5900229010215|Margaryna Palma|Bielmar|32||722|0.1|0.5|80||
5900247002254|Margaryna roślinna|Optima kardio|32||540|0|0|60||
4047905016350|Masło 82%|Lumiko|32||745|0.7|1|82||
5900512987903|Masło Ekstra 82%|Polos|32||746|1|1|82||
5903760702632|Maxi Burger|Lewiatan|5|a|286|8.5|49|5.5|3|
5900197031809|Maxi Meal salted caramel|Bakoma|29||100|6.7|7|4.7|1.6|500
5900820004316|Mazurski Smak|Mlekpol|33||189|2.7|4|18||50
5901869013581|Mieso Mielone Z Piersi Indyka|Kraina Mięs|40|0|130|21|0|5||400
5903895636147|Mięsiwo w sosie własnym|Kraina Wędlin|41|0|150|18|0.8|8.7||75
5900331601202|Mięso garmażeryjne|Kraina Mięs|41|0|318|16|0.5|28||
5903282202795|Mięso Mielone Wieprzowe|Kraina Mięs|41|0|309|15|0|28||400
5904634008829|Mięso Mielone Wieprzowe Ze Schabu|Lidl|41|1|210|20|1|14||400
4047905938805|Mięso Mielone z Filetem z Piersi z Kurczaka|Kaufland|41|4|112|18|0|4||400
20375775|Mięso mielone z indyka|Rzeźnik|41||212|30|0|10.2||
5904215137542|Mięso Mielone z Indyka na Kotlety|Auchan|41|2|151|18|0|8.8||500
5902487124307|Mięso mielone z kurczaka, świeże|Kraina Mięs|41|0|146|18|1.9|7.2||
5900842029557|Mięso mielone z szynki wieprzowej|Biedronka|41|0|130|20|0.5|5.6||500
5906712822464|Mięso mielone z szynki wieprzowej|Kraina Mięs|41|0|138|20|0|6.4||
5902686169895|Mięso mielone ze schabu|Kraina Mięs|41|0|204|19|0.9|14||
5901085026549|Mięso Na Kotlety Z Fileta Z Indyka|Carrefour|41|3|123|22|0.5|3.7||
5905784304564|Mięso Na Kotlety Z Fileta Z Piersi Indyka|Carrefour|41|3|130|21|0|5||400
2000000148081|Migdał|GoVege|25|0|30|0.6|3.7|1.4|0.1|200
5901749009581|Miód Nektarowy Wielokwiatowy|Biedronka|23|0|320|2.5|80|0||
5901432002967|Mleko 0.5%|Pilos|34|1|35|3|4.7|0.5||
5904215132011|Mleko Świeże 2.0%|Auchan|34|2|50|3.3|4.8|2||
8421826511099|Mochi Caramel|Marletto|15|0|235|2.3|42.7|6.1|0.2|35
8421826503193|Mochi Coconut|Marletto|15|0|247|2.2|45|6.4|0.5|35
5906395985401|Mostek wołowy|Kraina Mięs|41|0|133|15|3.9|6.4|1|
5900500027826|Napój jabłkowo-brzoskwiniowy|Hortex|69||36|0|9|0||
5901939105116|Napój migdałowy|Piątnica|25||48|1.5|3.9|2.9||
2000000150789|Napój migdałowy bez cukru|EcoMil|25|3|32|1|3.3|2.1||
4595124202899|Napój Proteinowy|GoACTIVE|69|0|60|10|4.6|0.2|0|
5904215181699|Napój Proteinowy|Auchan|69|2|60|10.6|4.2|0.1||330
9020200032305|Napój Sojowy Waniliowy|Go Vege|25|0|52|3.3|5.3|1.8|0.8|200
5901886038390|Napój wielowocowy|Riviva|69|0|11|0.3|2.5|0||200
2000000147515|Natural Mix - Plony Natury|Plony Natury|55|0|339|15|57|2.9|11|
8716584600025|Noodle W Stylu Singapur|Asia Flavours|52|0|148|4.3|21|4.9|1.4|400
4335619406834|Nuggetsy Z Fileta Z Kurczaka|Chef Select|40|1|212|13|20|8.6|1.5|400
5900617042590|Oat choco milk|Lovege|25||58|0.8|10.4|1.2|1|
5904194002442|Ogórki Kiszone Kostka|Nasza Spiżarnia|57|0|8|0.6|0.6|0.1|1|
5904215143192|Ogórki konserwowe|Auchan|57|2|38|0.4|8.6|0.1||
5902256009187|Ogórki konserwowe Kaszubskie|Nasza Spiżarnia|57|0|32|0.5|7|0.5|0.8|30
5905784358475|Ogórki Małosolne|Carrefour|57|3|15|1.2|2|0||
4335619035485|Ogórki z curry|Freshona|57|1|48|0.5|11|0.1||
5904215139294|Oliwki z migdałami|Auchan|42|2|216|3.7|0.8|21|4.7|
5904194901196|Oliwki zielone i kalamata|Donatello|42|0|226|4.8|0.3|22||
8410134026876|Oliwki zielone nadziewane pastą paprykową|El Toro Rojo|42||124|0.7|0|13|2.1|50
5900259115379|Oven Baked Krakersy wielozbożowe|Lay's|17||451|8.3|63|17|6.3|
5901154049387|Owsiane|grana|25||44|0.7|7.6|1.1|0.5|
5908308908729|Panini z serem cheddar|HILTON FOODS|4|5|330|11|29|18|3|
5905118122710|Papier tapiokowo-ryżowy|Asia Flavours|54|0|343|0|84|0||
5900617049759|Paprykarz wegański z kaszą jaglaną|goVege|8|0|132|4.3|14|5.8|3.1|45
5906716207359|Passata|Sottile Gusto|47||31|1.7|4.3|0.5|1.7|175
8002920019263|Passata|GustoBello|47|0|28|1.8|4.1|0.1|2.3|125
8002920019300|Passata Classica|Gusto Bello|47||28|1.4|4.1|0.1|1.8|
5901713025869|Passata pomidorowa|Kaufland Classic|47|4|34|1.3|5.5|0.2|2|
8008912421038|Pasta Di Gragnato Pgi Fusilli Corti Bucati|GustoBello|53|0|345|14|68|1.2|3|
5907803705741|Pączek Dubai|Lidl|15|1|408|7.3|51.7|19.5||
5999086469571|Penne|Auchan|53|2|358|12|73|1.5|2.3|
5908308912290|Penne cezar z kurczakiem|Szam amm|52|5|182|8.1|22|6.7|1.5|400
4056489920885|Penne High Protein|Lidl|53|1|358|31|49|2.8||
5908308912528|Penne pelnoziarniste proteinowe|Szamamm|52|5|129|7.8|17|3.9||
5900497112383|Pepsi|Pepsi-Cola|69||43|0|11|0||
5900497311014|Pepsi|Pepsi|69||43|0|10.7|0||
4001686120194|Pico-Balla|Haribo|12||381|1.7|82|4.9|0|160
5904215145493|Pieczywo chrupkie kukurydziano-ryżowe|Auchan|14|2|358|7.9|76|1.3|2.7|
5904215145479|Pieczywo chrupkie pszenne|Auchan|14|2|338|9.8|66|2.2||8
5904215145462|Pieczywo chrupkie ryżowe|Auchan|14|2|370|8|81|1.2|0|
5904215183532|Pielmieni Wieprzowo-wołowe|Auchan|1|2|259|11|30|11||225
5901398085141|Pierogi jak ruskie z wędzonym tofu|Plant hunter|1|5|170|5.2|24|5.4||
5901398089415|Pierogi z jagodami lesnymi|Żabka|1|5|187|3.9|31|5.1||
4002084912251|Pizza 4 sery|Eccellente|0|5|246|11.9|29.1|8.6|3.1|160
8000130480187|Pizza classica l|gustobello|0|0|314|7.6|53|7.6|1.9|140
5902162004498|Pizza Eccellente|Żabka|0|5|229|9.5|24|10||
5900437005133|Pizza Giuseppe Ham & Mushroom|Dr. Peter|0||225|8.5|29.9|7.5|1.5|425
5900437005119|Pizza Guseppe ham|Dr. Oetker|0||234|9|31|7.9|1.7|410
5905784326924|Pizza Pepperoni|Carrefour|0|3|203|5.7|29.9|6.4||
4002084924490|Pizza Pollo|Donatello|0|0|212|10.9|27.9|5.9|2|461
4063367435256|Pizza Vier Kase|Kaufland|0|4|238|12|27|9|2.2|340
5905617002612|Popcorn solony|Top|16||402|8.9|46|18||
5905784354286|Precle|Carrefour|17|3|385|12.6|72.6|4.2|3.5|50
5907029010162|Pretzels|Soleo|17||402|11|70|7.8|3.2|
5906974046417|Produkt owocowy z mango i ananasa do deserów|Biedronka|29|0|142|0.6|34|0.5||
5906974039129|Produkt owocowy z truskawek do deserów|Biedronka|29|0|149|0.7|35|0.1||
5906974046387|Produkt owocowy z wiśni do deserów|Biedronka|29|0|138|0.7|31|0.5|1.1|
5907222798744|Protein Makaron Z Kurczakiem W Sosie Toskanskim|Go Active|52|0|131|6.9|17.9|3.3|0.5|420
4056489536451|Ramen Makaron Pszenny|Asia Flavours|53|0|347|10.9|74.3|1.4||
2000009998221|Rogalik Pistacjowy|Carrefour|15|3|408|6|36|26||120
5903548004309|Roślinny burger a la wołowy|Dobra kaloria|5||258|16|16|14|3.2|
5904215170808|Ryż|Auchan|54|2|345|7|77|0.7||
4056489879770|Ryż Biały Długoziarnisty|Kuchnia Lidla|54|1|341|8.2|74|1|1.6|
5904215135562|Ryż brązowy|Auchan|54|2|351|8.7|71|2.9||
4056489878230|Ryż Jaśminowy|Lidl|54|1|346|7.7|76|0.7|2.2|
5903260266702|Salami wegańskie|Balcerzak|8||86|1.8|3.6|5.4|7.9|
5905331520768|Sałatka gyros z kurczakiem|dobra karma|50|5|92|5.2|2.6|6.2|2.4|
5904215160076|Sałatka Gyros z Kurczakiem|Auchan|50|2|181|4.6|11|13|1|
5905784343877|Sałatka szwedzka z papryką|Carrefour Extra|50|3|38|0.6|8.4|0.1|0.6|
5900820020606|Semi fat curd cheese|Mazurski Smak|30||115|16|3.7|4||
5904215145066|Ser Twaróg Chudy|Auchan|30|2|99|20|3.5|0.5||
2205077005226|Sernik Firmowy|Auchan|15|2|202|7.5|27|6.7||
5907803705451|Sernik nowojorski lion|Lidl|15|1|359|4.8|38.9|17.1||
2836479005554|Sernik z posypką LION|Lidl|15|1|329|4.8|38.9|17.1|0|
5902150594727|Skyr (Cherry Filling)|Go Active|26|0|83|9.2|11|0.2||140
5902409704402|Skyr Cinnamon Roll|Fruvita|26|0|93|9.6|11.9|0.6|0|
5904215170525|Skyr jogurt do picia|Auchan|26|2|63|5.2|10|0.2||330
4047905049747|Skyr Jogurt naturalny PITNY|Kaufland|26|4|60|8|7|0||330
5900197031465|Skyr jogurt typu islandzkiego malina-truskawka|Bakoma|26||93|6.2|13.9|1.4|0.2|
4047905049532|Skyr Kokos|Kaufland Classic|26|4|76|6.5|12|0||
5902409704167|Skyr Mango Marakuja|Frutiva|26||84|9.5|10.6|0.2|0.3|
0900197024930|Skyr Naturalny Pilos|Pilos|26|1|56|7.5|3.2|1.5||400
5902409704846|Skyr O Smaku Pączka Z Różą|Fruvita|26|0|87|9.6|11.2|0.2|0.1|
5902409705287|Skyr O Smaku Rogala Z Białym Makiem|Fruvita|26|0|97|9.6|12|0.9|0.3|
5904215184669|Skyr Proteinowy Biała czekolada kokos|Auchan|26|2|91|6.5|12.5|1.3||330
5904215184676|Skyr Proteinowy Stracciatella|Auchan|26|2|88|6.5|12|1.5||330
5902409704419|Skyr Pumpkin Spice|Fruvita|26|0|86|9.6|11|0.2||
5902409704426|Skyr sliwka w czekoladzie|fruvita|26|0|92|9.6|12.2|0.3||
5903767005040|Skyr Smak Popcorn|Fruvita|26|0|82|6.7|10.2|1.6|0.5|330
5902409704709|Skyr Szarlotka|Fruvita|26|0|84|9.6|10.1|0.3||
5902409704624|Skyr Truskawka|Biedronka|26|0|83|9.5|10|0.5||
5411188140221|Skyr Wanilla|alpro|26||77|5.1|6.8|2.9|1.1|
5902150594932|Skyr Z Granolą|Fruvita|26|0|103|11.6|10.7|1.4||
5904467212110|SKYR+ jogurt typu islandziego naturalny|maluta|26||52|9|3.9|0||200
5904285046034|Smakowite ciasto francuskie|Henglein|15||378|4.9|33|23|3.2|
5905784350394|Spaghetti|Carrefour|53|3|346|14|61|2.9||50
0054208824234|Spaghetti bolognese|Szamam|52|5|116|5.8|17|2.6|1.3|400
5905784351520|Spaghetti Carbonara with bacon and cheese souse|Carrefour|52|3|176|6.6|16|9.2|0.8|400
5900741601885|Spicy Beef Lasagne Bolognese|Biedronka|52|0|130|6|13.3|5.5|1.5|400
5900120022867|Śmietanka 12%|Łowicz|33||134|2.7|3.9|12||
0858500252765|Śmietanka UHT|Biedronka|33|0|120|3|4|10||10
5905784347264|Świeże jaja z chowu ściółkowego Carrefour|Carrefour|35|3|140|12.5|0.6|9.7|0|68
5904542680957|Tagliatelle z pomidorami|Biedronka|53|0|354|12|71|1.5|3|400
8586024420472|Tofu o smaku garam masala|go Vege|8|0|129|13|1.5|7.7|1|60
8586024420465|Tofu o smaku teriyaki|go Vege|8|0|127|13|2.5|7|1|60
5905784310299|Tofu Vegetal|Carrefour|8|3|120|13.6|0.4|6.9|2.2|200
8003427000433|Tortelloni z serem ricotta i szpinakiem|GustoBello|53|0|314|10|50|7.5|3|125
0983215140955|Truskawki|Auchan|72|2|37|0.7|7|0.5||
5907809285742|Twaróg|Polmlek|30||119|17|3.4|4.2||
5901005005234|Twaróg|Wloszczowa|30||129|16|3.3|5.8||250
5902150595700|Twaróg 6%|Lidl|30|1|108|9|4.5|6|0|
5904215176312|Twaróg Bez Laktozy|Auchan|30|2|115|16|3.8|4||250
5908275688846|Twaróg Delikatny z rzodkewką|President|30||132|5.8|4.5|10||350
4047905008515|Twaróg Klinek (z pomidorami i bazylią)|Kaufland|30|4|152|16|3.9|8||
4065059041295|Twaróg krajanka chudy|Aldi|30|8|100|20|3.5|0.5||
2807058005135|Twaróg Krajanka Półtłusty|Pilos|30|1|127|19|3.7|4||
5905784330181|Twaróg Półtłusty|Carrefour Classic|30|3|122|17|4.6|4||250
5904215167389|Twaróg półtłusty wysokobiałkowy|Auchan|30|2|130|19|3.2|4.6||200
5900820005733|Twaróg półtusty|MLEKPOL Mazurski SMAK|30||118|17|3.5|4|0|
5908275688587|Twaróg Sernikowy|Président|30||92|9.7|4.2|4||
5904215139911|Twaróg z kujaw i ziemy|Auchan|30|2|171|18|3.5|9||150
5905784326863|VEGEtal BURRITO łagodne|Carrefour|4|3|281|8.8|33.3|11.8|3.2|123
5905784326870|VEGEtal Burrito pikantne|Carrefour|4|3|271|8.6|33.6|10.6|3.3|123
4056489784036|Wafle kukurydziane (cebula - śmietana)|Tastino|14|1|414|7|75|9||
5900125009115|Wafle kukyrydziane|good-food|14||381|9.8|72|4.4|7.1|5
5905784334769|Wafle ryżowe ze słonecznikiem|Carrefour|14|3|400|7.8|81.1|4.4|1.1|9
5900012015847|Wegańskie Masło|Eleplant|32||680|0.1|1.1|75||
5904215155669|Wholegrain Penne|Auchan|53|2|343|14|63|2.4|7.9|
5900617049025|Wonder|Go On|10||418|28|36|21|3|45
0017400105051|Yellow rice|Mahatma|54||351|7|77.2|0|1.8|57
5902162010628|Zapiekanka|Donatello|4|0|281|11.1|33.2|11.1||190
4056489813361|Zapiekanka z kebabem z kurczaka|Chef select|4|1|210|11.2|27.2|5.8|2.1|248
4335619188822|Zapiekanka Z Pieczarkami I Mozarella|Chef Select|4|1|205|9.1|30.1|4.9||235
5904215176169|Zapiekanka Z Szynka|Auchan|4|2|184|8.6|25|5|1.7|270
5900497046381|Zero Green Ice Tea|Lipton Ice tea|67||3|0|0|0||
8435177081491|Ziarna słonecznika łuskane|auchan|21|2|644|22|1|59||
5900749022033|Ziarno słonecznika łuskane|Alesto|21|1|616|21.2|14|52|8|25
5996379376097|Złote Misie|Haribo|12||343|6.9|77|0.5||
5900477020332|Zupa Jarzynowa Mieszanka Warzywna|Mroźna Kraina|3|0|31|2.2|3.7|0.5|2.5|150
4335619520097|Zupa krem z kurkami i boczkiem|Chef Select|3|1|79|2.2|3.8|6|0.7|
4335619520080|Zupa krem z leśnych grzybów|Chef Select|3|1|64|1.3|3.4|4.9|0.6|450
5465648534617|Zupa meksykańska|Chef Select|3|1|48|1.3|5.5|1.9|1.9|450
5904215128601|Zupa pieczarkowa|Auchan|3|2|35|1.5|5.7|0.5||450
5907180336545|Zupa Strogonow|Biedronka|3|0|32|2.5|3.7|0.9||450
5900907005625|Zupa szczawiowa z ziemniakami|Pan Pomidor|3|4|21|0.7|3.2|0.5|1.2|400
5907180333551|Zupa w stylu Indyjskim|Biedronka|3|0|37|2.4|2.9|1||450
4047905908631|Zupa Z Dyni|Kaufland|3|4|40|0.5|5.1|1.8|0.5|
20355579|Zupa Z Mig Serowa Z Grzankami|Kania|3|1|84|1.8|13|1.9|0.5|200
5901888025480|Żelki z sokiem owocowym|Biedronka|12|0|330|6.7|73.3|0.3||30
5904215140900|Żurek Śląski|Auchan|3|2|37|1.1|7.3|0||480
4056489259794|Żurek z białą kiełbasą i boczkiem|Chef Select|3|1|43|1.5|5.1|1.5||
4056489260264|Żurek z tofu|Chef select|3|1|49|2|4.8|2.3|1|450
5900049816608|5-jajeczna Krajanka|Lubella|53||368|14|69|3.2|3.4|
5901713022042|Barszcz Czerwony|Dawtona|3||32|0.7|7|0|0.5|
1230000068116|Beyond Burger|Beyond Meat|5||196|16|5.6|12||113
5905186421869|Bezmięsne parówki premium|BVTCHER|8||222|21.1|8.5|11.8|1.6|
4014500502687|Bondi|Bondi|29||197|2.7|15.8|13.6|0.8|58
5902172000121|Buckwheat roasted groats|Dovgan|55||344|13|63|3.1|5.9|
5901939030012|Butter extra|Piątnica|32||744|0|0.7|82|1.4|
5904988311682|Calricciosa|Dzik|0||211|17.2|28.9|2.4|2.4|350
4770179995198|Cheese Crackers|Kuku Ruku|17||492|9.9|59|23||
5907596405330|Chia Pudding with Raspberries|Pasjo|29||126|0.9|17|6|1.6|140
4001163111929|Ciasto francuskie|Bakello|15||378|4.9|33|23||
5900617050489|Cocoa protein cookie with chocolate pieces|Go On|10||452|23|31|29|6.7|
5941384006521|Cocoa rogal|Baitz|15||437|7|44|25|2.5|
5900125009047|Corn Cakes Sour Cream And Onion|Good Food|14||420|8|76|8.9||9
3302550007063|Crème de Bresse|La Bressane|33||317|2.4|3|33||
7622202047602|Croissant strawberry filling|7 days|15||413|5|49|21|1.6|
8690526029955|Dare Milk Chocolate & Roasted Coconut|ETi|12||423|0|90|10|0.1|
5901939010014|Fresh soured cream 12% fat|Piątnica|33||134|2.7|3.9|12||
5900497046565|Fruity Ice Tea|Lipton|67||13|0|3|0||330
20932374|Gaļa burgeriem|Liellopu|5||196|19|0.7|15|1|220
4002084924421|Goraca Pizza na wynos Pdpperoni|Zabka|0||253|12|31|8.9||155
5903548004354|Gyros roślinny|dobra kaloria|8||265|21|5|17|4.2|
5900120070042|Half Fat Curd Cheese|Łowicz|29||111|16|3.8|3.5||
5900751003778|Hamburger|Yano|5||251|11|11|18||
5901088012358|Ice Tea napój jabłkowo-brzoskwiniowy z czarną herbatą|Green Hills|67||28|0|6.9|0|0|
5900497041300|Ice Tea Zero Lemon|Lipton|67||1|0|0|0|0|
5900334020147|Just Plants Barista|Tymbark|25||64|1|7.5|3.1|0.8|
5902214008153|Karmelki twarde mleczne|Zakłady Przemysłu Cukiernicz|12||406|0.6|91|4.6|0|6
19068275|Kasza pęczak kujawski|Melvit|55||338|8|71|1.3|5|
5901749013496|Krem orzechowo-kakaowy bez cukru i oleju palmowego|nuss milki|24||540|6.5|51|37|2.6|
5906295364078|Krewetki białe z wodą dodaną|Seacon|37||66|15|0.5|0.7|0|
5900919000298|Kukurydza konserwowa super słodka|Rolnik|59||69|3.2|11|0.6|3.2|
5900617013613|Len mielony złoty odtłuszczony|Sante|55||332|34|6|12|32|
8585002600073|Makaron bezjajeczny suszony|Ideál|53||358|11|74|1.2|7.2|
5900049812730|Makaron pełnoziarnisty gotowany|Pastani|53||358|15|70|1.6||
5905784347547|Makaron penne rigate|Millo di Pasta|53||354|13|70|1.7|3.6|50
5904358551793|Maksro. Ryzowy Rice noodle imp|House Of Asia|53||352|2.1|85|0.5|3.1|
5907809372329|Maslo extra Oselka Gorska|Sobik|32||750|0|0.4|83||25
5907616900364|Masło ekstra z Łukowa|Lumiko|32||753|0.7|0.7|83|0|
0944511300108|Masło polskie|SM Mlekovita|32||746|1|1|82||200
5901154040803|Migdałowe|inka|25||14|0.4|0.1|1.2|0.4|
5900001421673|Napój Roślinny - Midgał|GoVege (Biedronka)|25||30|0.6|3.7|1.4|0.1|
5900928004676|Paluszki solone|TOP|17||389|11|73|5.2|4.1|400
5903077000483|Pasta Tagliatelle|Pastani|53||354|12|71|1.5|3|
5201193518487|Penne rigate|Primo gusto|53||354|12|72.1|1.5|3.5|
5908217001436|Penne rurka skośna|Maxpol|53||367|11|77|0.7|4|
5900437205175|Pizza 4 Cheese|Dr. Oetker|0||284|9.6|34.1|12.5|1.5|335
5900437005171|Pizza Guseppe 4 cheese|Dr. Oetker|0||297|9.6|34.6|12.8|1.7|335
5039303008043|Pizza Margherita|Pizza Express|0||214|7.8|28.8|7.2|1.4|160
5902162105713|Pizza with chicken meat and spinach, on a pre-baked dough|Iglotex|0||213|9.3|24|8.3||215
5740900401297|Premium Miks Classic|Lurpak|32||679|0.5|0.6|75|0|
5900320006971|Pretzel sticks with onion flavour|Lajkonik|17||391|12|72|5.3|3.7|
5901939006055|Protein cocktail coffee latte|piątnica|68||88|10.2|9|1.2||256
6408432000614|Protein Pudding Chocolate & Strawberry|Profeel|29||94|9.6|8.8|2.1||180
5902180260609|Pure Rice|Sonko|54||350|7|77.5|0.8|1.5|
5900397734357|Red Borscht Soup|Krakus|3||34|1|7.1|0.1||250
5901882188815|Rice stick noodle|TaoTao|53||359|6.9|81|0.6|3.1|
5900864710815|Rolada Cytrynowa|Dan Cake|12||369|4.1|63|11|1.4|
5901529105854|Roślinne mielone a la wołowe|Happy Vege|8||270|29|9.3|13|1.3|75
4047905926260|Roślinne parówki|take it veggie|8||182|18|4.9|10||
5900977001619|Ryż biały długi|Cenos|54||341|7.4|77|0.5|1.5|
4770205128705|Ryż Brązowy|Plany Natury|54||357|7.6|74|2.5|3.9|
5908235060705|Ryż do sushi|Sakura|54||361|7.4|78|0.6||
59039914|Sandwich eat&go|Eat&Go|4||260|12.9|38.9|7.3||250
5902899146089|Serek wiejski z kremowym twarożkiem|Almette|30||112|11|1.9|6.7||
5900512904528|Skyr Coconut & Vanilla Drink|Mlekovita|26||54|7.6|5.2|0|1.5|330
5900512350035|Smietana|Mlekovita|33||188|2.3|4.2|18||20
5901473002490|Smoked Salmon Style|Well Well|8||60|1|11.8|0.3|2.9|
4014400925791|Śmiej Żelki Happies|Nimm2|12||332|6.1|75.7|0|0|210
4014400932447|Śmiej żelki kwaśne gwiazdki|Storck|12||339|0.1|82.1|0.1||
5900820008079|Śmietanka 30%|Mlekpol|33||292|2.2|3.3|30||
5900531001079|Śmietanka 30%|Piątnica|33||292|2.2|3.3|30||
5905436763787|Twarożek ze szczypiorkiem|BruSer|30||112|10|1.7|7||
5902409704648|Twaróg Delikatny|President|30||113|7.6|4.5|7||
5902409701494|Twaróg delikatny naturalny|President|30||112|9.1|3.1|7|0|150
5900820025243|Twaróg półtłusty bez laktozy|łaciaty|30||114|16|3.5|4||250
5905784310305|Vegetal Tofu Wędzone|Sensation|8||142|14.7|3|7.8|0.7|
5904988309719|Wafle kukurydzane zielona cebula|Wkdzik|14||379|8.9|81|1.8|1.7|
5900125003199|Wafle kukurydziane Śmietanka i cebula|Pano|14||420|8|76|8.9|3.3|9
20858667|Wafle ryżowe musli|Castello|14||390|8|78|5|5|
5900125007340|Wafle ryżowe z kukurydzą o smaku pizzy- Jumbo Pizza|Good Food|14||407|7.5|75|8|2.6|12
5900125006855|Wafle ryżowo-kukurydziane o smaku karmelowym|Good Food|14||388|3.9|81|4.7|3.1|30
2008080034777|Wegańska pasta słonecznikowa z jarmużem|mein veggie Tag|8||322|6.8|2.9|30|6|
5996379357362|Wummis|Haribo|12||338|6.3|77|0.5||175
5902899143873|Z ziolami|Almette|30||259|6.1|2.3|25||
7613030329817|Zapiekanka makaronowa z serem|Winiary|52||125|4.9|17.4|3.8|0.6|264
4014400904246|Żelki owocowe wzbogacone witaminami|Nimm2|12||333|6.5|75.4|0.2||
5905186300898|100% Roślinny kurczak pikantny|Purella Superfoods|8||218|26|2.9|11|2.8|
5900397735057|All-in One Bolognese Dish|Agros Nova Foods|52||71|3|9.9|1.8||
25026290|Almond Drink unsweetened|Milsa|25||14|0.4|0.2|1.3|0.3|
5900012013317|Arcy Optima|Optima|32||557|0.5|4|60||
5900617041289|Barista owsiane bez dodatku cukru|lovege|25||59|0.8|6.7|3|1|
5907637903283|Bezmięsne Kabanosy Klasyczne|BVTCHER|8||298|29.1|12|14.3||32
5904754574907|Bezmięsne parówki|Bez Mięsny|8||223|8.5|7.2|17.7|1.4|180
5907637903078|Bezmięsny kebab|BVTCHER|8||318|28.4|9.4|17.9|3|
5900197006487|Bita śmietana|Bakoma|33||230|2.6|17|17|1.2|10
5906936677956|Brown Rice|Britta|54||354|7.7|72|3.2|3.1|
5904947609997|Brzoskwinie połówki w syropie|MK|74||69|0.5|16|0.5||160
5901529128471|Butter 82% Fat|Miletto|32||745|0.7|1|82||
4000980552113|Cafe d'Or Ice Coffee Cappuccino|Cafe d'Or|68||69|3.5|10.3|1.5|0|230
5901581100064|Canned Corn|Kwidzyn|59||92|2.1|18|0.9|1.9|200
4100290024987|Caramel macchiato|STARBUCKS|68||63|2.9|9|1.6|0|
5900497601504|Citromos ice tea|Lipton|67||20|0.5|4.6|0.5|0|
5901154040827|Coconut Milk|inka|25||23|0.1|3.4|0.9|0.3|
5900512987750|Cream 30%|Mlekovita|33||298|2.3|3.2|30||
59075264|Danio o smaku czekoladowo-orzechowym|Danone|29||117|5.2|16|3.4|0.6|135
5900643031858|Danio o smaku klasycznej wanilii|Danone|29||99|5.3|12.8|2.9|0.3|
5901958617607|Deser|Owolovo|29||69|0.6|16|0||
5907222459034|Falafel spicy|Nutri foods|8||233|11|15|12|12|200
5900643049815|Fantazja Z Kulkami O Smaku Truskawkowym|Danone|29||148|3.4|15.4|8.2||
8594002277635|Farfalle|Pastani|53||353|13|68|1.9|4.5|
5905644031272|Fettuccine w sosie pomidorowym z kurczakiem|Makłowicz i Synowie|52||138|6.8|21|2.7|1.7|400
8710522991015|Fix spaghetti bolognese|Knorr|53||306|9.9|57|2.7||
5711953097898|Frappucino|Starbucks|68||64|2.8|9.7|1.6||250
5412873196806|Frytki Karbowane|Mr. Potato|62||131|2.3|22.6|2.9|2.4|
5907468139868|Frytki Karbowane|Well Done|62||124|2.6|19|3.4||
5412873167547|Frytki proste|Mr. Potato|62||135|2.5|21|4.2|2.1|
5900354036906|Fusilli Pasta|Pastani|53||354|15|70|1.6|7.1|
5900497043458|Green mango ice tea|Lupton|67||1|0|0|0|0|
8002333022416|Grissini premium|pano|17||438|12|68|13|7.8|
3083681161465|Groszek tradycyjny|Bonduelle|61||74|5.5|7.4|0.7|7.8|
0613008767518|Half Iced Tea & Half Lemonade|Arizona|67||4|0|1.2|0|0|
5905868421644|High Protein Crispy Wafer (Hazelnut Flavour)|Oshee|10||509|26|29|34||37
5902854103072|Ice Coffee|Cafe d'Or|68||35|2.6|3.6|1.1|0|250
5905953632511|Jaja M|Kotlina Natury|35||140|12.7|0.3|9.8|0|
5901828240942|Jaja z chowu na wolnym wybiegu|Suflidowo|35||143|12.6|0.7|9.5|0|
5903263998181|Jajka ekologiczne|Invest Michel|35||140|12.4|0.8|9.8||58
5900334020116|Just Plants Owies|Tymbark|25||56|0.7|6.3|3|0.7|
5907751159146|Kapusta kiszona z Charsznicy|AMPLUS|58||13|1.6|0.5|0.1|1.8|
4056489282433|Kapusta kiszona z marchewką|Ryneczek Lidla|58||18|1|2|0.5|2.2|
5908267104736|Kasza Gryczana Biała|Plon Natury|55||346|13|64|3|5.3|
5902172000572|Kasza Kuskus|Kupiec|55||349|12|69|1.8|4.2|
5902346001046|Kasza manna błyskawiczna z pszenicy|Konpack|55||348|8.7|74|1.3|3|
5906827015546|KASZA Orkiszowa Premium|Melvit|55||339|11|63|2.6|9.6|
5901867977083|Kebab|Prima qualita|6||230|20|2.5|15||
5905351346010|Kebab Drobiowy|KEBS|6||160|21|3.2|7||
5901549469622|Klasyczny|Benecol|32||326|0|2.7|35||
5901958617614|Kokosowe Ciastko Deser|Owolovo|29||87|0.8|16|1.7|1.8|120
5902768514322|Kombucha Ogórek-Kolendra|Vigo|67||20|0|4.4|0||330
5902768514186|Kombucha organic tea mango + passionfruit|VIGO|67||21|0|4.9|0||
5900320012989|Krakersy mini o smaku bruschetty|Lajkonik|17||487|8.9|62|22|2.5|
3083680068543|Kukurydza złocista|Bonduelle|59||73|2.7|11|1.4|3|
20053963|Long-Grain Rice in Bag|Golden Sun|54||352|7.6|78|0.8|1.5|
5900820027797|Łaciaty deser o smaku kiwi z nutą matchy|MLEKPOL|29||121|3.8|13|6||170
5906730630249|Łosoś Burger z pieprzem|Suempol|5||278|13|16|18||
5901044032857|Majonez wegański|Roleski|8||270|0.5|9|26|0|
20639792|Makaron 5-jajeczny, krajanka|Tiradell|53||370|13|72|2.8|6.8|50
5900049819340|Makaron Cavatappi|Pastani|53||350|13|69|1.6|3.6|
5904215110064|Makaron falbanki|Makarony Polskie SA|53||352|11|73|1.1||
20981129|Makaron gryczany rurki|Tiradell|52||214|6.8|39|2.7|3|150
5900049001523|Makaron Lasagne|Lubella|53||371|12|75|1.8|3.3|
5900049011829|Makaron Malma pióra nr. 14|Malma|53||350|13|69|1.6|3.6|
5904358552448|Makaron Mie|House Of Asia|53||379|12|78|1.6||
4335619261495|Makaron pełnoziarniste fusilli z mąki z pszenicy durum|Combino|53||341|14.4|60.6|2.3||
5906940003703|Makaron pełnoziarnisty|Makarony premium|52||158|7.1|25|1.7||
5903045004154|Makaron penne|Pastani|53||391|12.2|80.4|1.4|3.8|
5905644031265|Makaron Penne W Sosie Toskańskim Z Kurczakiem|Makłowicz I Synowie|52||112|6.9|17|1.4||400
5903890433079|Makaron Penne Z Kurczakiem|Virtu|52||130|9.3|14|3.8||400
5901619990674|Makaron soba|Asia style|53||360|14|72|0.9|5.6|
5905279893153|Makaron Spaghetti|Pastani|53||375|13|74|2.1|4|
5906940007039|Makaron Staropolski|Makarony Polskie|53||352|11|73|1.1||
5900247001202|Margarin|Bords Eve|32||541|0|0|60|0|
8714100085158|Margaryna 60 % tłuszczu|Rama|32||532|0.5|0.5|60||
5907616901354|Masło Ekstra Kremowe|Lumiko|32||772|0.7|1|85||
5906340696017|Masło extra|Polmlek|32||744|0.7|0.7|82|1.4|20
5900691087241|Masło Gostyńskie|SM Gostyń|32||753|0.7|0.7|83||
5060846021756|Matcha latte (Apricot And Raspberry)|G'tea|68||20|1.3|3.7|0||90
5907637903016|Meatless bacon|BezMięsny|8||226|31.1|8.1|6.9||
5900001421024|Migdałowe|Plant white|25||45|0.7|6.7|1.7|0.3|
5900962025392|Mini burger z kotletem drobiowym panierowanym|Drosed|5||273|11.2|34.6|9.7|2.1|57
5903548002695|Mini Protein Bar Banoffee Low Glicimic Index|Dobra Kaloria|10||400|21.8|35.9|15.9|11.8|17
5907517811158|Mix oliwek z kostkami sera|K Favorites|42||262|6.8|6|23|2|150
5903707849802|Nakato sushi rice|Asia Kitchen|54||350|7.4|76.2|1.4||
5900617044419|Napój owsiany Słony Karmel|LOVEGE|25||64|1.2|8|3|0.3|
5901549469363|O smaku masła|Benecol|32||537|0.5|0.8|59||
6430081490959|Oddly Hood desert dreamy chocolate i Orange|Oddly good|29||187|3.1|17|12||
4068706630422|Oliwki zielone drylowane|All seasons|42||145|0.9|0|15|2.8|170
8437017153719|Organic Kombucha (berries)|Komvida|67||10|0.3|2.6|0.5||
8719200435438|Original. 35% tłuszcz do smarowania|Flora|32||315|0.5|0.5|35||
5902596804558|Panini|Rustici Durum|4||287|9|55|3||85
8586024421110|Pâté De Tofu|LunTer|8||275|6.8|9.2|23||150
7300400481441|Pieczywo chrupkie z błonnikiem|wasa|14||333|13|46|5|26|
5904378644963|Pitted black olives|Vera|42||125|0.5|0.5|13||
5907809760737|Polskie jaja z chowu ściółkowego|Moja kura|35||139|12.5|0.6|9.7|0|58
5902451036100|Pop corn|Kresto|16||345|9.9|53|6.8|16|
19007755|Popcorn|Makar|16||363|9.4|67|4.7||
5905617000342|Popcorn o smaku maślanym|Helio|16||391|8.9|46|17|12|90
5905617000090|Popcorn solony do mikrofalówki|Helio|16||394|8.9|46|17|12|
5907029005410|Pretzels sticks milk choco coated|Soleo sweet|17||471|8|65|20|2.4|
6408432202834|PROfeel Protein Pudding (Chocolate and Toffee)|Valio|29||84|11|6.2|1.5||180
5901330093760|Protein Explode Bar Double Chocolate Flavour|Olimp|10||350|35|28.8|11.3|9.8|40
5901882313446|Przekąska o smaku wasabi SNACK lekko pikantna|VIFON|17||477|8.3|62|21|3.9|50
5906747179571|Rice cakes with sunflower|Kupiec|14||380|8|76|4|8|5
5902180060100|Roasted buckwheat groats|Sonko|55||353|12.4|65.1|3.2|7.3|
5903548004200|Roślinna kaszanka na grilla & patelnię|Dobra Kaloria|8||277|7.3|21|17|5.5|
5902884465447|Roślinne burgery - klasyczny smak|One Day More|5||206|18|8.3|10.8|2.1|
8718300882609|Roślinne nuggetsy|Vivera|8||221|16|23.7|6|4.5|180
5903548006525|Roślinne Nuggetsy|Dobra Kaloria|8||298|10|23|18|1.8|175
8718300882548|Roślinny burger|Vivera|5||177|17|4|9|5.5|
5902180510100|Ryż czerwony|Sonko|54||354|8.8|70|3.2|4.8|
5900977013001|Ryż do risotto|Cenos|54||341|7.4|77|0.3|1.5|
5906827008104|Ryż Parboiled|Melvit|54||353|7|80|0.1|2|
5907477631216|Ryżowe Z Kakao|Oto Kulki|54||345|8.6|68.6|2.5|2.6|
5711953159916|Salted Carmel Brownie Flavour Frappuccino|Starbucks|68||62|2.9|9|1.6||250
20282516|Semolina|Golden Sun Lidl|55||352|9.5|74.2|1.3|2.5|
5901367000311|Smaki z ogrodu|Sulma|53||359|12|76|1.9|4.7|
5906747176556|Smietana & cebula|Fitos|33||373|8.8|79.1|1.9|2.4|8
5902650278738|Smoked tempeh|Bio Planet|8||174|10|0.3|9|18|
5941634004987|Spaghetti Gluten free|Pastani|53||350|5.5|79|0.8|2.5|
20234027|Spaghetti makaron|Tiradell|53||352|11.2|72.9|1.1||
4056489766605|Spaghetti pełnoziarniste|Combino|53||350|15.4|62|2.7||
5902057000680|Śmietana homogenizowana 18%|Krasnystaw|33||188|2.6|3.9|18||
5900820008062|Śmietanka łaciata do zup i sosów 18%|łaciata|33||189|2.7|4|18||
5900820008055|Śmietanka Łaciata UHT|Łaciate|33||137|3|4.2|12||
5900691086169|Śmietanka UHT 18%|Gostyń|33||186|2.4|3.6|18||
20325763|Świeże jaja|złota niosa|35||140|12.5|0.6|9.7|0|
5900049011546|Tagliatelle pełne ziarno|Lubella|53||366|16|66|3.3|3.9|
5906747181390|Tomato & Basil|Fitos|14||393|9.6|81|2.5|4.1|
8032804431669|Tricolore Fusilli|Felicia|53||359|8.4|79|0.9|3.5|75
5900643033838|Truskawka-Wanilia, Banan|Danonki|29||90|6.3|10.5|2.5||90
5900125007449|Wafle ryżowe Gryka|Good Food|14||376|8.7|76|3.2|4.4|
5900617038180|Wafle ryżowe z polewą malinową|Sante|14||413|5.8|72.9|10|4.2|24
5904378889593|Wegańska pasta jarmużowa|Devaldano|8||293|6.2|7.9|26|2.4|
28075554|Wegańskie sznycle|mein veggie tag|8||206|13|16|8.9||
5902172000114|White rice|Kupiec|54||344|6.7|77|0.7|2.4|50
5901398086131|Zapiekanka Z Serem I Pieczarkami|Yemmy|4||227|11|31|5.9|2.3|236
8410134027934|Zielone Oliwki Nadziewane Pastą Paprykową|El Toro Rojo|42||110|0.7|0|11.4|2.1|
5902020051008|10 świeżych jaj L|Zagroda Ptaszkowo|35||140|12.7|0.3|9.7|0|68
5906354000077|10 świeżych jaj L|Augustyniak|35||140|12.7|0.3|9.7|0|68
5900617035301|Almond drink organic UHT|Sante|25||12|0.3|0.3|1|0.1|
5906721131465|Amarantus|Brat|55||385|15|57.5|7.5|14|
5905475050251|Arrabbiata|Body chief|52||108|11|10.1|1.5||456
5900197024405|Ave Vege Deser Kawa|Bakoma|29||97|0.5|18|2.5|0.5|
5907029010353|Baciarki z ziołami i solą morską|Aksam|17||419|11|70|9.8|3.5|
5900320008142|Bajgle z ziołami prowansalskimi|Lorenz|17||437|12|61|15|4.8|
5902180160602|Basmati Reis|Sonko|54||361|8.9|79.2|0.8|0.7|50
5905186421258|Bezmięsna suszona|BezMięsny|8||264|27.9|8.5|12.7|2.4|
5905186420077|Bezmięsne kiełbaski białe|BezMięsny|8||194|20.6|18.2|4.9|2.8|
5905186420039|Bezmięsne kiełbaski śląskie|BVTCHER|8||208|21.6|15.6|5.9|2.3|
5900842026327|Big Burger Beef Premium|Łuków|5||251|18|0.5|20|0.1|190
5900562650208|Big Burger Wołowy|Sokołów|5||246|18|0.5|19|0|
5902537541245|Bio Kapusta kiszona|Farma Świętokrzyska|58||43|1.7|7.3|0.2|2.5|
5908259954028|Bio Makaron Orkiszowy spirelli|NiroBio|53||345|17|60.3|1.7|10|
5902162153431|BISTRO zapiekanka z pieczarkami|Proste historie|4||198|7.6|24|7.4||200
8436019238448|Blacki Pitted Olives - Black Truffle Flavor|Coolives|42||192|1.6|0.5|20|8.3|
9062300130659|Blueberry rice cakes|Hipp|14||388|5.9|88.9|0.8|0.7|
8801043057752|Bowl Noodle|Nongshim|2||440|8.8|63|17||86
5901882012462|Brown rice vermicelli|TaoTao|53||364|6.6|82|0.9||170
5902166741351|Brzoskwinie połówki|Helcom|74||64|0|16|0|1|
5900983000477|Budyń malinowy|Delecta|29||99|3.1|17.5|1.8||143
5900552089797|Budyń pudding waniliowy|bakello|29||96|3|17|1.7|0.1|
5900437038636|Budyń słony karmel|Dr. Oetker|29||74|2.1|16|0.1|0.2|208
00919197|Budyń smak malinowy|Dr. Oetker|29||90|3|16|1.8||
8445291807501|Budyń Smak Pistacja|Winiary|29||69|3.2|9.8|1.9|0.1|400
5900983000194|Budyń śmietankowy delecta|Delecta|29||77|3.3|12|1.9||407
5900437027241|Budyń zbożowy waniliowy|Dr. Oetker|29||95|3.6|15|2|0|145
5900862218610|Budyń. Smak czekoladowy •z cukrem•|Winiary|29||85|3.3|13.4|1.9|0.4|141
5906827015317|Bulgur 4x100|Melvit|55||330|13|62|1.5||
8410843146636|Burger Iberyjski|Legato|5||212|14|3|16||
8436615850051|Burgers Original|Heura|5||207|19|4.2|12|3.1|
5900749115056|Butter Popcorn|Bakalland|16||399|8.2|48.8|17.1|8.4|
4002971605709|Caffe Latte Style High Protein|Ehrmann|68||50|8|4.2|0.1||250
8690632014999|Cappuccino 10x18g|Starbucks|68||39|1.2|6|1.2||180
4820200895857|Caramel, Nougat, Peanuts Protein Bar|Proteline|10||486|8.8|56.6|24.9||33
4337182277804|Cheese flavoured popcorn|Fine Life|16||433|8|43|23|0|
4335619408401|Chicken eggs|Zlota Nioska|35||150|12.5|0.7|9.5|0|
5907029010810|Chrupie|Aksam|14||393|11|73.3|5.7|2.3|30
5904988124763|Cocoffee Espresso flavour|coconaut|68||60|0.6|6.9|3.3||
5906728447514|Cocoffee Espresso Vegan Coffee Drink|Coconaut|68||67|0.4|8.5|3.5||280
5906041030233|Coffee drink with full fat milk and cream|PKN Orlen|68||67|1.5|8.3|3.2|0.3|230
8996001600221|Coffee latte|Kopiko|68||67|1.7|11.7|1.3||240
5901534000205|Corn Crispbread|Tovago|14||369|7.6|82|0.5|3.8|6
5906747171896|Coś na Ząb - kasza manna malina|Kupiec|55||387|9.9|76.8|4.1|1.8|50
5906827007503|Cottage Barley Groats|Melvit|55||338|8.4|69|1.8|6.1|
8720182355546|Crispy Chic Burger|The Vegetarian Butcher|5||242|8.8|13|16|6|
5905187125728|Curly Salted Carmel|Lorenz|17||468|13|59|19|4.3|
5901871004126|Czarne Oliwki|SMAK|42||92|2.9|0.2|9||110
8712423024557|Danie makaron śmietana z ziołami|Knorr|52||100|2.9|16.3|2.5|0.6|239
5900512990835|Desert cream|Mlekovita|33||342|2|2.7|36||
5900354039822|Diabetic makaron świderki|Novelle|52||173|12|25|0.9|8.2|
5900320011869|Dobry chrup paluchy pełne ziaren sezamu,lnu i chia|Lajkonik|17||433|11|64|14|3.3|
5906395419074|Eggs|Moja Kurka|35||140|12.5|0.6|9.7||68
2098765703050|Eggs|O!jajo|35||136|12|0.8|9.4|0|
5907783266867|Ekologiczna kapusta kiszona|Intermarche|58||20|1.1|2.5|0.1|2|
5908249970588|Ekologiczna Kukurydza|EkoWital|59||85|3|13|1.6||
5907709953116|Ekologiczne siemię lniane brązowe|BATOM.PL|21||620|18|29|42|26.9|
5906750251592|Ekologiczny makaron pełnoziarnisty świderki|Vitaliana|53||353|12|67|2.3|8|
5903018059211|Energy protein bar peanut chocolate|Food by Ann|10||529|30|21|37|5|35
5900125005643|Extra Crispy Corn Waffles|Good Food|14||388|9.1|78|2.9|6.7|5
5903240775101|Flax seeds|WITPAK sp. z o.o.|21||481|29|17|31|18|
5902162350410|Frytki|Iglotex|62||122|2.1|19|3.3|1.9|
5902162350618|Frytki|Proste|62||119|2.1|19|3.3||
4056489923800|Frytki Długie Cienkie|Harvest Basket|62||119|2.1|18.8|3.3|2.9|
4905597841295|Frytki karbawone|Mateo|62||119|1.7|15.9|5.1|1.7|
5907177302485|Frytki proste|Gotove|62||122|2.1|19|3.3|2|
28068501|Frytki proste|La Finesse|62||160|2.5|24|5.5|2.3|
5907222797686|GetitFit-Gladiator|JOYFOOD|52||128|7|17.6|3.3|0.6|420
5900497030281|Green Ice Tea|Lipton|67||19|0.5|4.6|0.5|0|
5901902002053|Green pea pasta|Bartolini|53||345|22|55|1.8|9|
5900334017758|Green Tea Citrus falvour|Nestea|67||16|0.5|3.9|0.5|0|
5900334023773|Green Tea Green Apple|Nestea|67||18|0.5|4.3|0.5|0|
8002333017474|Grissini Torinesi|Unigriss|17||415|13|72|7.4|4|250
5901307004065|Groszek|Kotliński ogródek|61||51|3.9|6.5|0.2||80
5900919000410|Groszek konserwowy green peas|Rolnik|61||76|5.4|8.8|0.8|5.9|
5900962081459|Hamburger classic|Konspol|5||223|13|4.5|17||
5900962900934|Hamburger z kurczaka|Konspol|5||211|11.8|3.1|16.5|0.1|
5903175413024|Honey & Protein Bar|Hexaday|10||364|24|41|10|7|45
0080552571807|Ice coffee macchiato|Cafe d'or|68||73|3.4|11.7|1.4|1.1|
5900497012553|Ice tea green|Lipton|67||19|0.2|4.4|0.2||
5900497043243|Ice Tea Peach|Lipton|67||19|0|4.6|0||500
4335619164178|Irish Angus Beef Burger|Black Angus|5||262|22.1|2|18.5||180
5901549059854|Jaja|Piotr i Paweł|35||140|12.7|0.3|9.8|0|68
5908235955483|Jaja kurze L|Ovos|35||139|12.5|0.6|9.7|0|
5907480187083|Jaja L|Ferma drobiu Adaszak|35||140|12.7|0.3|9.8|0|
5051007084550|Jaja L|Tesco|35||140|12.7|0.3|9.8|0|
5906775332207|Jaja Ściółkowe|POLSKIE FERMY Grupa Producen|35||140|12.5|0.6|9.5|0|
5903427303134|Jaja z chowu ściółkowego M|Jantex|35||140|12.6|0.5|9.7|0|58
5907672705019|Jajka L|Jakubczyk|35||140|12.7|0.3|9.8|0|
5907672700014|Jajka M|Kubiaczyk|35||140|12.7|0.3|9.8|0|
5903263998556|Jajka M|Invest Michel MM|35||139|12.5|0.6|9.7|0|58
5908230849367|Jajka M|Ovovita|35||140|12.7|0.3|9.8|0|
5905625001102|Jajka M z Sokołowa|Oldar Group (dawniej Ferma O|35||139|12.5|0.6|9.7|0|58
5900320003222|Junior Paliszki|Lajkonik|17||398|11|74|5.6|4|
5903285001241|Kapusta czerwona z jabłkiem|ptak więcki|58||23|1.1|3.6|0.1|1.5|
5901713006387|Kapusta czerwona z jabłkiem|Nasza Szpizarnia|58||33|2.5|6.1|0|1|
5906718301437|Kapusta Kwaszona|Stefanek|58||15|1.1|3.4|0.2|3.4|
5900580004861|Kapusta kwaszona duszona|Provitus|58||60|0.9|4.8|3.7|1.9|
5901641001737|Kimchi Hot|Runoland|58||40|1.8|8|0.4|1.9|
5901641006022|Kimchi z kurkumą|Runoland|58||29|1.3|6.3|0.2|1.9|
5905279292321|Kiszona kapusta eko|Pol-Inwest|58||18|0.9|4.3|0.1|2.9|
8712100555558|Knor Fix Spaghetti Bolognese extra ziołowe|Knorr|53||370|7.7|59|11|7.1|12
5902768514865|Kombucha|Vigo|67||19|0|4.5|0|0|330
5904830304152|Kombucha Lavender|FYK|67||16|0|4|0||
5906874230046|Kombucha marakuja i bergamotka|CUDO|67||19|0.1|3.7|0||
5902175860029|Komora ryżowa|Eko alfabet|54||369|14|60|6.5|7.2|
5903205740274|Krem CZEKOLADOWO-ORZECHOWY w tubce|Super Krówka|24||540|4.1|57|32|4|
5908235944333|Krem o smaku kakaowo-mleczno-orzechowym|Amelia|24||561|2.8|58|35|1.6|
4056489260875|Krewetki białe Vannamei|Ocean Sea|37||89|20|0.5|1||
5906190724519|Krewetki gotowane|Norso|37||87|18|0.8|1.2||
5906190725479|Krewetki Vannamei Blanszowane|Norso|37||81|18|0.5|1|0.1|
5900783000073|Kukurydza konserwowa|Pudliszki|59||52|1.6|8.1|1|2.1|220
5902256006551|Kukurydza konserwowa|WaldiBen|59||63|2|10|0.7|1.7|
5901912622296|Kukurydza Puszka|Warzywmoc|59||77|2.9|11|1.8||
4068706189784|Kukurydza Słodka|All Seasons|59||77|2.6|12|1.7|2.8|
5900741601113|Lasagne ricotta spinaci|Come a casa|52||121|5|11|5.9|1.9|400
5900497043144|Lemon|Lipton|67||20|0|4.6|0|0|
5902175860302|Len złoty|Bio planet|21||498|24|4.2|37|26|
5900820019204|Łaciata śmietana 12%|Mlekpol|33||136|3|4|12||180
5905475050572|Makaron Chow Main Z Wołowiną, Warzywami I Sezamem|Body Chief|52||144|7.7|14.2|6||454
5900049003022|Makaron Lubella świderki nr 19|Lubella|52||190|6.6|38|0.7|2.8|
5908235060743|Makaron pad thai|Unifood Smaki Świata|52||163|4|34.6|1|0|
5900919000519|Marchew z groszkiem|Rolnik|65||36|2.4|5.5|0.5||
5906731248108|Marchewka gotowana|Kraszkiewicz|65||30|0.8|6.9|0.4|2.2|
5906716200947|Marchewka Groszek|Kamar|61||48|3.1|6.5|0.5|3.7|282
5902009000799|Marchewka groszek kukurydza|Frubex|59||62|2.8|9.5|0.9||
5901529082926|Microwave Pop Corn Solony|Snaxters|16||394|8.9|46|17|12|
5903522001119|Microwave Popcorn Butter Flavour|Chips and Snacks|16||410|6.1|55|20|5.8|
8027890012021|Mini burgery Warzywne|Kioene|5||222|11|11|14|4.2|50
5908007500040|Miód|Sądecki Bartnik|23||333|0|81|0||21
5906827019124|Mix plony natury|Melvit S. A.|54||343|7|75|1|3|
5903240775378|Nasiona chia|Witpak|21||505|20|25|31|23|21
5902172001166|Natural brown rice|Kupiec|54||370|7.1|76.8|1.9|8.7|
59029649|Nutella|Nutella|24||537|6|60|30|0|15
5907814664624|Organic eggs|Bio Planet|35||140|12.7|0.3|9.8|0|
5900497610339|Peach Ice Tea|Lipton|67||19|0.4|4.6|0.4|0|330
2067667977715|Pestki dyni bez łupiny|Bakaliowy SNACK|21||617|34|3.8|49|3.8|
28015406|Pieczywo chrupkie kukurydziane|ideal|14||369|7.6|82|0.5|3.8|6
5900154000046|Pieczywo chrupkie żytnie|Chaber|14||336|9|64|1.6|20.9|7
7300400122054|Pieczywo z pełnoziarnistej mąki żytniej|wasa|14||344|9|65|1.5|17|9
5900571051324|Pop corn|Felix|16||459|8.8|58|19|8.8|90
5905617002629|Pop Corn smak maślany do mikrofali|Top|16||410|8.8|45|19|12|25
28080992|Popcorn|Feurich|16||543|8.1|47|34|8.2|
5904730218573|Popcorn Bio Ziarno niebieskiej kukurydzy|bluecorn|16||349|10.7|60.7|5.1|8.7|
5701397332969|Popcorn Caramel & Salty|Snack Foods|16||462|5.1|51|24||
4820007050411|Popcorn Caramel Bar|Jaivir|16||350|3.2|82.2|1.6||62
5905187200951|Popcorn Cheese|Lorenz|16||492|7.6|39|32|9|90
5905617000854|Popcorn o smaku maślanym|Top|16||408|8.8|45|19|12|25
5908221106851|Popcorn solony|TBM|16||457|9.6|65|17|3|60
5900749021111|Popcorn ziarno do prażenia|Bakalland|16||364|9.6|67.2|4.8|7.2|25
5900617037350|Popcorn ziarno do prażenia|Sante|16||356|11|70|3.1|2.1|
5905741549144|Protein Bar|Oshee|10||404|27.8|41.2|15|3.6|
4056489881186|Protein Bar Kokos Karmel|Mister Choć|10||517|27.5|30.3|33.1|1.9|48
4335619033610|Protein Bar Żurawina|Mister Choc|10||407|20.6|39.8|17.8|11.8|
5907652545277|Protein Pyramids with Chili Pepper|Pop Crop|14||386|30.7|54.1|4.1|5|23
4337185835933|Reiswaffeln|Bio Kaufland|14||387|8|80|2.5|3.5|130
5900125000594|Rice Cakes|Good Food|14||383|9.8|79|3.2|4|6
5900125000587|Rice Cakes Multi Grain|Good Food|14||391|9.8|72|5.9|5.3|6
5902884466673|Roślinne burgeryz dodatkiem płatków chili i ananasem|One Day More|5||203|17.9|2.9|12.1|7.2|
5902172000329|Ryz jasminowy|Kupiec|54||354|6.7|78.9|0.7||50
5907709952553|Ryż Basmati pełnoziarnisty|Batom|54||351|7.8|74|2.2||
5902180740101|Ryż biały okrągły|Sonko|54||350|7.7|77|1.1|0.5|
5902241744604|Ryż brązowy|sarita|54||354|7.7|72|3.2|3.1|
5906721130413|Ryż brązowy basmati|Brat.pl|54||354|7.7|72|3.2|3.1|
5902241713761|Ryż parboiled|Sarita|54||359|7.8|79|1.2||
5902180040102|Ryż Parboiled|Sonko|54||359|7.8|79|1|1.3|
5902172000589|Ryż parboilled|Kupiec|54||365|8.1|80|1|1.6|50
5902346005129|Ryż parboilled|Koło Młyńskie|54||359|7.8|79|1.2||80
5900197017568|Satino coffee latte|Bakoma|68||59|3|8.8|1.3|0.2|250
5902256000757|Sauerkraut|WaldiBen|58||19|0.8|2.9|0.5|2|
5900749020497|Siemię lniane|Bakalland|21||509|24.5|31.1|31|3.9|20
5900775201006|Siemię lniane|Makar|21||579|25|31|31|24.4|
5905784350752|Siemię lniane|Carrefour Classic'|21||525|22|0.6|43|24|
5907559279169|Siemię lniane złociste|Oleofarm|21||542|22|2|44|24|
5901529084678|Słonecznik prażony solony|Snaxters|21||633|29|4.3|54|7|
5907471201330|Słonecznik turecki|Słonpol|21||633|27.1|3.9|55.1|6.6|50
5906040063560|Smetana|Zott|33||188|2.6|3.1|18||
5905784350707|Smietana 12% bez substancji zageszczajacych|Simple|33||134|2.7|3.9|12|0|
5900531001024|Smietanka 36%|Piątnica|33||346|2.2|3.3|36||
4251032601154|SonnenBlumenKerne|Meray|21||657|27.9|3.8|57.3||
5900771004366|Sour cream|Jogo|33||189|2.7|4|18||
5901104004534|Sour Cream ŚmietaNOVA|Jogurty Magda|33||159|1|4.9|15|0.5|
5900972007609|Spinach burgers with basil|Frosta|5||163|4.7|22.1|5.6||
1204116837621|Suszone Filety Z Piersi Kurczaka (Gorczyca I Miód)|Chick & Go|23||329|66|4|5.4||30
5900972010944|Sweet potato and carrot burgers|Frosta|5||203|3.3|24|9.9|6|108
3007364038608|Śmietana|zott|33||269|2.9|2.9|26|1.4|
5902057000482|Śmietana 12% homogenizowana|Krasnystaw|33||135|2.7|4|12||
5904467125212|Śmietana 18%|Maluta|33||186|2.5|3.6|18||
5900512983424|Śmietana Bez Laktozy|Mlekovita|33||187|2.4|3.9|18||
5908235947648|Śmietana kanka|Kanka|33||186|2.5|3.6|18||
5900512988337|Śmietana polska|Mlekovita|33||188|2.4|4.2|18||
5900120022881|Śmietanka|Łowicz|33||291|2.2|3.1|30||
5900512300467|Śmietanka 12%|Mlekovita|33||134|2.7|3.8|12||
5900197020636|Śmietanka 30%|Bakoma|33||292|2.1|3.3|30||
5900820022099|Śmietanka łaciata 30%|Łaciate|33||291|2.2|3|30||
5900552000273|Śnieżka - Bita śmietana|FoodCare|33||152|3|21.2|6.1||65
5900983004949|Śnieżka oryginalna|Bakalland|33||141|3|19|5.8||
5906747181161|Thai Sweet Chilli|Fitos|14||381|9.4|79|2.4|2.9|
5900497052023|Tropical Flavour Sparkling Ice Tea|Lipton|67||2|0|0|0||330
5900512990378|UHT Cream 30% fat|Mlekovita|33||292|2.3|3.2|30||
5900120022942|UHT cream 35%|Łowicz|33||344|2|3|36||
5902367408343|Veggie burger|NaturAvena|5||184|6.1|27.8|3.7|7.4|
5900617043665|Wafle kukurydziane smak fromage|Pop'n Chrup|14||417|8.2|74|9.2|2.9|
20858681|Wafle kukurydziane solone|Castello|14||380|9.3|76|2.7|7.1|35
5900125008743|Wafle kukurydziane z solą morską|Pano|14||381|11|77|2.3|5.3|5
5900125004752|Wafle kukurydziane z ziołami prowansalskimi|good-food|14||379|10|71|4.2|8.1|5
4056489922568|Wafle Pszenne|Sondey|14||409|10|79|5.2||
8718300872594|Wegeburgery|Vivera|5||172|18|13|4.4|4|
5900977000704|White Rice|Kuchnia Gosposi|54||341|7.4|77|0.2|1.5|
5907814662439|White rice short grain|Bio Planet|54||352|6.5|79|0.5||
5903068922220|Wrap - Tortilla W Stylu Azjatyckim (Kurczak)|Foodmakers|6||214|9|24|8.5||230
5906259711580|Wrap Salmon|Mowi Wrap|6||152|4.7|19.8|5.7|1.4|210
5906259715731|WRAP salmon WAKAME|MOWI|6||144|5.3|18|5.2|1.8|
5905811977051|Wykwinty Burger|Plantway|5||215|13|2.4|16||
5906295833055|Zapiekanka|Virtu|4||278|12|31|11||
5902162002432|Zapiekanka na chrupiącej bagietce|PROSTE HISTORIE|4||186|7.7|27|4.7||
5901398089279|Zapiekanka z kebabem z kurczaka i serem mozzarella|U Jędrusia|4||240|11.2|31.2|8|1.5|250
5908243495056|Zapiekanka z pieczarkami|Catering Service|4||213|5.6|34|5|2.2|
5901398081693|Zapiekanka z pieczarkami|Dania ekspress|4||227|11|31|5.9|2.3|236
5901398069080|Zapiekanka z pieczarkami smażonymi i serem mozarella|Danie Express Biedronka|4||233|10.9|33.2|5.5|3|220
5902162153035|Zapiekanka z serem mozarella i pieczarkami|Papa Pedro Biedronka|4||202|8.8|33|3.2|1.9|215
8935311130981|Zupka Twojej Starwj|Vifon|2||398|6.5|48.9|19.5||130
5900552094937|4 Move Ice Tea|4move|67||10|0|2.2|0||
5902180030103|American white rice|Sonko|54||357|8.1|78.7|1|0.5|50
5900749631891|BA! Baton proteinowy Banan/Arachid/Czekolada|Bakalland|10||437|24.9|48.6|15.1|3.7|35
2947430099076|Baton Proteinowy Mango|Olimp|10||374|26|28|16|16.4|
5903175413000|Baton proteinowy o smaku malinowym|Łysom|10||389|26.7|42.2|10.9|7.1|45
5900749631907|Baton proteinowy truskawka goji czekolada|Bakalland|10||430|27|48|14|1.8|35
5900562485855|BBQ Burger z serem i dodatkami|Sokołów|5||260|15|23|13||150
8715331035202|Beyond Jalapeño Flavored Burger|Beyond Meat|5||188|16|5.6|11||
5903148220536|Bio Krewetki|Primefrost|37||85|19|0|0.7||
5902162117938|Bistro zapiekanka z kurczakiem|Proste historie|4||189|9.3|26|4.6||200
5901752324930|Burger à l’oignon|Ishar|5||252|17|5.6|18||80
5905868421125|Cappuccino|Oshee|68||53|2.5|9|0.8||250
5904335725377|Cappuccino Peanut Butter Jelly|GBS|68||50|1.9|6.4|1.3||250
5901912626324|Caramel Latte Iced Coffee|Rio De Brads|68||54|2.7|8.4|1.1||250
5900571905245|Carmelized popcorn|american foodie|16||434|4|90|5.8||
5900197034787|Chai Latte Toucan|Cafe d’or|68||88|3.4|9.9|3.9||
5904261538171|Charsznicka kapusta kiszona|Charsznickie Pola Natury|58||20|0.5|2.5|0.1|3.5|
5903886170315|Chia Nasiona|KOL POL|21||486|16.5|42.1|31||
5900617051288|Chocolate and Banana Protein Bar|Go On|10||413|27|40|20|2.4|45
5903933920344|Creametto|OstroVit|24||506|18|42|35||
5906874230206|Cudo Kombucha|Cudo Kombucha|67||15|0|3.9|0||
5907783266744|Ekologiczna Kapusta Kiszona|Małgorzata Kałużna|58||20|1.1|2.5|0.1|2|
5902020670049|Free range eggs - Medium|Wybiegane Kury|35||140|12.6|0.5|9.7||58
5902162013544|Frytki długie cienkie|Mr. Potato|62||154|2.7|23.3|5.2|2.4|
2000000149793|Frytki duże|McDonald's|62||299|3.8|37.5|13.9|3.8|144
5902162388611|Frytki Karbowane do piekarnika|Proste Historie|62||113|2.2|16|3.8||450
8445292295000|Galaretka Ice Tea Mango&jaśmin|Winiary|67||43|1.7|8.8|0||140
8480013200291|Guisantes finos|Spar|61||83|6|11.3|0.4||
5901330093722|I’m Pro Protein Bar|Olimp|10||428|32.5|32.5|20.3|6.3|40
5902403941148|Ice Tea Brzoskwiniowa|Ustronianka|67||22|0|5.1|0||500
5902403941162|Ice Tea Lemon|Ustronianka|67||21|0|5|0||500
5904702040638|Jaja Ekologiczne|Selgros|35||140|12.6|0.5|9.7||58
4750456002528|Jaja moja kurka|Moja Kurka|35||135|12.1|0.7|9.4||68
5903686528163|Jaja ściółkowe|Cip-Cip!|35||139|13.4|0.6|9.7||67
5907732311167|Jaja z chowu ściółkowego|JAJ-POL|35||139|12.5|0.6|9.7||
8586020103874|Kanapka activ fit|Pierre baguette|4||202|13|5.5|13||
5903068900297|Kanapka Boczek I Jajko|stop café|4||287|9.1|20|19||220
5905683797146|Kanapka Cezar|Apetito Eat&Go|4||280|8.1|23|17||160
5902596015749|Kanapka Hamburgerowa|Piekarnia Tomasz Sosnowski|4||252|9.1|27|12||
0942626404278|Kanapka Na Bułce Jogo Fit Z Twarożkiem|Bronowscy|4||158|9.6|17.6|5.7|1.2|210
5907778539297|Kanapka Szynka & Jajko|Grześkowiak Premium|4||260|9.5|24|14||90
5902596164621|Kanapka Wędlina Z Kurczaka|Appetito Eat&Go|4||167|8.1|21|5.8||160
5902596164089|Kanapka Wiosenna|Appetito Eat&Go|4||268|7.8|23|16||170
4022447013753|Kanapka z indykiem i jajkiem|Meal Quick|4||201|9.2|21.1|8.6||185
5902767144872|Kanapka z kurczakiem|Rumińscy|4||264|14.7|35|7.2|1.6|210
5905310941837|Kanapka Z Szynka I Serem|Od piekarza|4||230|10.4|26.5|8.7||
4022447013777|Kanapka z szynką i serem|Natsu Foods|4||226|10.8|21.1|10.8||185
5056357912065|Kawa Mrożona Mocha Latte|Mars|68||39|3.1|5.9|0.3||250
7630294502176|Kebab|Planted|6||197|22|2.7|10||
5902488089599|Kebab poulet|Popey’s|6||179|18|0.9|10.8||
5902768894233|Kebab wołowo barani|Nazar|6||258|21.9|2.4|17.7|0.6|200
5902461008029|Kebab z kurczaka|Morliny|6||143|19|0.7|6.8||
5904170031299|Kebab z kurczaka|Drosed|6||175|22|0.5|9.5||
5902461022858|Kebab Z Kurczaka Pieczony|Morliny|6||154|19|1.2|7.9||
4779050742524|Kebabas Su Jautiena|Iki|6||207|5.8|20|11.4||230
4250221322122|Kettle Popcorn Carmel|Best Choise|16||498|5.5|62|24||
5902768514223|Kombucha kurkuma + imbir|vigo|67||20|0|4.5|0||330
5902768514391|Kombucha Malina + Rozmaryn|Vigo|67||16|0|3.5|0||330
5905186303981|Komosa Ryżowa Quinoa Protein|Purella Superfoods|54||367|13|61|6|8.5|
59071761|Krem Wedlowski Czekoladowy|E. Wedel|24||567|6.6|51|37|0|
2817117002081|Krewetka biała wędzona na gorąco|SEAMOR|37||92|19|1.6|1||
5902194101073|Krewetki|Myfood|37||54|11.6|0|0.5|0|
5902194104012|Krewetki - Mrożone|myfood|37||53|12|0|0.5||
5902194104234|Krewetki (surowe, obrane, z ogonkiem)|Myfood|37||66|14.1|0.6|0.8||
5901549525663|Krewetki Białe 31/40|Simpl|37||73|13.4|0.3|2||
5907555212030|Krewetki Białe 31/40|Ocean|37||59|13|0|0.8||
4056489444503|Krewetki białe blanszowane|Ocean sea|37||76|16.7|0|1||450
5906295364504|Krewetki Białe Vannmei|Mariners|37||70|16|0|0.7||
5907555238740|Krewetki Czerwone Argentyńskie|Abraline|37||85|19|0|1||113
5903475491388|Krewetki Gotowane|Superfund|37||82|15|0|2.4||200
5902194106443|Krewetki koktajlowe gotowane obrane glazurowane|Myfood|37||74|18|0.5|0.5||113
2817117002050|Krewetki Wędzone|Semor|37||92|19|1.6|1||
5904717723434|Krewetki z Czosnkiem i Papryką|Family Fish|37||130|4.3|14|6.1||400
5902241747971|Kukurydza Złocista|Codzienny|59||92|2.1|18|0.9|1.9|
5900477000716|Marchewka Kostka|Hortex|65||30|0.9|4.6|0|3.2|
5903240220571|Matcha latte|Miss Ti|68||20|1|5|0.2||350
5904603172650|Mieszanka Bakaliowa Z Dynią I Słonecznikiem W Karmelu|Laro|21||470|14|46|25||
5907675804504|Miód "Leśny"|Pszzelarz Kozacki|23||321|0|80|0||
5907675808151|Miód Awokado|Pszczelarz Kozacki|23||321|0.3|80|0||
5900597012590|Miód Nektarowo-Spadziowy|Sądecki Bartnik|23||333|0|83|0||50
5907707117305|Miód Nektarowy Akacjowy|HUZAR|23||336|0.5|84|0||
4065059028999|Miód Nektarowy Rzepakowy|Pasieka Kujawska Apicom|23||319|0.3|79.5|0|0.2|
5900597012606|Miód nektarowy rzepakowy kremowany|Sądecki Bartnik|23||333|0.5|83|0||
5907707116254|Miód nektarowy wielokwiatowy|Huzar|23||339|0.5|83|0||9
5908235946030|Miód Nektarowy Wielokwiatowy|Baśniowa Pasieka|23||339|0.5|81|0||
5903229008336|Nasiona Konopi|TARGROCH|21||597|33.3|0.6|50.2||
8052575091336|Nocciolata dark|Rigoni di Asiago|24||545|5.4|55|33|4.5|15
5904653181879|Onigiri Krewetka|Sushi Tokio|37||148|4.6|26|2.7||
5904653183811|Onigiri z krewetką i ogórkiem w nori|Doppelt|37||200|6.2|31|6.4||110
5901882199910|Papier Ryżowy|Tao tao|54||354|7.6|73.3|2.5|3.3|
5901330103735|Peanut Protein Bar|Olimp|10||547|21|33|36|3.7|40
5900775200740|Pestki Dyni Bez Łupiny|Makar Bakalie|21||577|25|13|46||
5900617012203|Pestki dyni łuskane|Sante|21||617|30|11|49|6|
5906734888479|Pestki dyni prażone solone|Bacalis|21||563|34|3.9|44|8|40
5901549486339|Pestki Słonecznika|Bionurt|21||584|21|20|51.4||
4820200896021|Plum Protein Bar|Proteline|10||319|35.6|26.1|8||80
5904653184504|Poké bowl w stylu azjatyckim z krewetkami|Maczfit|37||129|4.9|24|1|1.9|325
0064901326003|Popcorn do przygotowania w kuchence mikrofalowej|Simply|16||420|8.4|43.2|21.2|1.2|25
5907029010704|Popcorn O Smaku Masła|Beskidzkie|16||443|9|50|21||
5900775005222|Popcorn Prazony Solony|MAKAR|16||457|5|54|23||
5908235959573|Popcorn solony|DJ SNACK|16||404|6.6|61.8|14|2.7|
5907368839349|Protein bar|Activlab|10||433|24.5|43.6|18|1.2|80
5901330100994|Protein Bar|Olimp Sport Nutrition|10||428|32.5|32.5|20.3|6.3|40
5904988321131|Protein Bar Brownie|DZIK|10||376|38|25|14|7.5|78
5905868428612|Protein Bar Chocolate Caramel|Odje|10||384|34|31|17|4.7|60
5902114040604|Protein Bar Peanut&Caramel|Trec|10||496|26|30|32||49
5901330093555|Protein Bar Raspberry|Olimp|10||390|26|26|18.8||
5902114048945|Protein Bar Vanilla & Caramel|Trec Nutrition|10||504|26|32|32||49
5906936666936|Ryż|Britta|54||339|8.2|74|1|1.6|
5902180430101|Ryż 3 Kolory|Sonko|54||358|8.5|77|1.3|2.1|
5902180120149|Ryż 3 kolory z dzikim|Sonko|54||353|7.4|77|1.5|1|
5900977010789|Ryż Basmati Pełnoziarnisty|Cenos|54||348|9|69|3.1|4.9|50
5904035779366|Ryż brązowy naturalny|Migo Group|54||353|7.1|76.8|1.9|8.7|
5903886175389|Ryż Czerwony|Kol-Pol|54||351|7.5|75|1.7|0|
5906936677802|Ryż dziki & parboiled|Britta|54||344|8.7|74|0.8|2.4|
8690787201053|Sonnenblumenkerne|Tadim|21||512|27.8|23.7|31.2||
8594205493726|Spicy Caramel Gourmet Popcorn|Hot Chip|16||444|3.5|76|15|5.5|
5907814664662|Sunflower seeds hulled|Bio Planet|21||613|21|11|52|8.6|
5906185011778|Sunflower seeds hulled organic|Vita Natura|21||584|23|11.4|51.5||70
4770190121392|Surimi w kształcie krewetki w oleju o smaku papryczki chili|Vičiūnai|37||119|7.5|13|4.4||
5904653182807|Sushi Etap Krewetka Z Mango|Sushi Tokyo|37||130|5.8|25|0.5||200
5900783009427|Sweet corn|Heinz|59||52|1.6|8.1|1|2.7|
5902241249093|Śmietanka 18%|Metro|33||187|2.6|3.6|18||
5901793413778|Śmietanka firmowa|Willisch|33||190|3.9|23|9||
5900691086176|Śmietanka Kremowa|SM Gostyń|33||291|2.2|3.1|30||
08080929|Śmietanka z maliną|Eccolo|33||225|3.8|23|13||
5902180640333|Talarki popcorn fromag|Sonko|16||403|8.5|74|7.5|2.7|
5901912626362|Vanilla latte|RIO de BRASS|68||54|2.7|8.5|1.1|0|
5904988311255|Vitamin Drink Ice Tea|Dzik|67||3|0|0|0|0|500
5907814661425|White Jasmine Rice, Uncooked|Bio Planet|54||350|7|80|0|1|
5909000779174|White long grain rice|Sarita|54||339|8.2|74|1|1.6|
5908267100479|White Rice Uncooked|Janex|54||345|7|77|0.7|2.4|
5900617049049|Wonder protein bar|go on|10||392|32|25|18|11|45
5906259715755|Wrap salomon|Mowi|6||162|5.5|20.6|6.1|1.4|
5904653183378|Wrap Tuńczyk Mayo|Sushi Tokyo|6||160|5.3|29|1.9||210
5906601052422|XXL EXTRA LONG GRAIN Basmati Rice|Jivaa|54||356|6.7|77.8|0|8.9|45`
};
