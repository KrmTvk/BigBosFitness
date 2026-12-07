// Türk yemekleri (100 g için yaklaşık: kcal, protein, karb, yağ; son sayı varsayılan porsiyon g)
const R=`Mercimek çorbası|55|3|8|1.5|250
Ezogelin çorbası|60|2.5|9|1.8|250
Domates çorbası|45|1.2|7|1.5|250
Yayla çorbası|60|2.5|7|2.5|250
Tarhana çorbası|55|2.5|9|1.2|250
İşkembe çorbası|50|4|2|3|250
Tavuk suyu çorba|35|3|3|1.2|250
Sebze çorbası|35|1.2|6|.8|250
Etli kuru fasulye|115|7|11|5|250
Etli nohut yemeği|120|7|13|4.5|250
Taze fasulye (zeytinyağlı)|85|2|8|5|200
Barbunya pilaki|110|5|13|4|200
Çiğ köfte (mercimek)|160|5|28|3|100
Karnıyarık|130|7|8|8|250
İmam bayıldı|110|2|9|8|200
Etli türlü|90|5|8|4|250
Etli bamya|85|4|7|5|250
Ispanak yemeği|80|3|6|5|250
Kabak yemeği (zeytinyağlı)|65|1.5|6|4|200
Tavuk sote|130|15|5|6|250
Tavuk şiş|150|24|2|5|150
Tavuk but (ızgara)|200|24|0|11|150
Köfte (ızgara)|230|18|6|15|150
İçli köfte|240|9|24|12|100
Adana kebap|270|16|2|22|150
Urfa kebap|260|17|2|20|150
Et döner|250|20|3|18|100
Tavuk döner|190|22|3|10|100
Lahmacun|230|11|32|6|150
Kıymalı pide|250|11|32|9|250
Kuşbaşılı pide|260|12|30|10|250
Mantı|190|8|28|5|200
Menemen|130|7|5|9|200
Sucuklu yumurta|220|14|2|17|150
Kuymak (mıhlama)|280|11|8|23|150
Omlet (2 yumurta)|160|11|1|12|120
Sahanda yumurta|190|13|1|14|100
Çılbır|130|8|3|10|200
Pirinç pilavı (tereyağlı)|180|3.5|32|4|150
Bulgur pilavı (domatesli)|140|4|27|2.5|150
Şehriyeli pilav|190|4|33|5|150
Nohutlu pilav|180|5|30|5|150
İç pilav|210|4|30|8|150
Makarna (domates soslu)|150|5|28|2|200
Fırın makarna|190|8|22|8|200
Spagetti bolonez|160|7|22|5|250
Su böreği|250|8|28|12|150
Sigara böreği|300|8|25|19|60
Peynirli börek|280|9|27|15|120
Gözleme (peynirli)|260|8|30|12|150
Poğaça|340|8|40|16|70
Açma|340|8|44|15|80
Pişi|330|7|40|16|60
Bazlama|250|8|50|1.5|100
Lavaş|270|8|54|2|60
Yufka|280|8|58|1.5|60
Tost (kaşarlı)|280|12|28|13|120
Tavuk dürüm|200|13|22|7|200
Et dürüm|230|12|24|9|200
Köfte ekmek|240|12|26|10|200
Balık ekmek|210|11|24|8|200
Pizza|270|11|33|10|150
Kumpir|140|3|22|5|300
Haşlama (et)|150|18|3|7|250
Tas kebabı|130|11|6|7|250
Yaprak sarma (zeytinyağlı)|140|3|18|6|100
Dolma biber (etli)|140|6|14|7|200
Kabak dolması|100|4|10|5|200
Lahana sarma|100|5|10|4|200
Patates püresi|110|2|16|4.5|200
Patates kızartması|310|3.5|40|15|150
Fırın patates|95|2.5|20|.5|200
Cacık|50|3|4|2.5|150
Haydari|120|5|4|9|50
Humus|170|7|14|10|50
Közlenmiş patlıcan salatası|60|1.5|6|3.5|100
Çoban salata|55|1.5|6|3|200
Mevsim salata|40|1.5|5|2|200
Piyaz|120|6|14|4.5|150
Gavurdağı salatası|80|2|7|5.5|150
Turşu|15|.5|3|0|50
Ezme|70|2|7|4|50
Kavurma|320|28|1|22|100
Pastırma|230|32|2|10|30
Sucuk|450|20|3|40|30
Salam|300|13|2|26|30
Sosis|280|12|3|25|50
Bonfile (ızgara)|200|29|0|9|150
Kuzu pirzola|290|25|0|21|150
Dana biftek|250|27|0|15|150
Karides|100|20|1|1.5|100
Midye dolma|170|6|22|6|100
Çipura (ızgara)|120|20|0|4|150
Sardalya|190|25|0|10|100
Uskumru|205|19|0|14|150
Kalamar tava|220|15|10|13|150
Kaymak|350|2.5|3|38|30
Reçel|250|.3|63|.1|30
Pekmez|290|1|72|0|25
Tahin|595|17|21|53|20
Tahin pekmez|440|9|46|26|40
Tahin helvası|520|12|50|30|40
Yeşil zeytin|145|1|4|15|30
Çökelek|100|20|3|1|100
Tulum peyniri|350|22|2|28|40
Kefir|60|3.4|4.7|3.3|200
Baklava|430|6|50|24|60
Sütlaç|130|3.5|22|3|150
Kazandibi|150|4|25|4|150
Künefe|350|8|40|18|150
Revani|330|5|52|11|80
Lokum|340|.5|85|.2|30
Salep|90|3|16|2|200
Aşure|150|3|28|3|150
Güllaç|150|3|28|3|120
Tulumba|380|3|55|16|60
Lokma|340|4|45|16|60
Dondurma|200|3.5|24|10|80
Sütlü çikolata|540|7|58|30|25
Bitter çikolata|580|7|45|41|20
Karışık kuruyemiş|600|18|20|50|30
Leblebi|360|20|58|5|40
Kabak çekirdeği|540|25|15|45|30
Ay çekirdeği|580|21|20|50|30
Şalgam|15|.5|3|0|250
Boza|75|1.5|17|.2|250
Kola|42|0|10.6|0|330
Meyve suyu|45|.5|11|0|200
Taze portakal suyu|45|.7|10|.2|250
Protein bar|380|30|35|12|60
Yulaf lapası (sütle)|90|4|13|3|250
Granola|450|10|60|18|40
Mısır gevreği|375|7|84|1|40
Kavun|34|.8|8|.2|300
Şeftali|40|1|10|.3|150
Kiraz|63|1|16|.2|100
İncir|74|.8|19|.3|50
Armut|57|.4|15|.1|150
Mandalina|53|.8|13|.3|80
Kivi|61|1.1|15|.5|80
Marul|15|1.4|3|.2|100`;
export const TR=R.split('\n').map(l=>{const a=l.split('|');return [a[0],'t',+a[1],+a[2],+a[3],+a[4],+a[5]]});
// Hazır öğünler: [ad, öğün, [[besin, gram]...]]
export const PRE=[
 ['Klasik Türk kahvaltısı','k',[['Beyaz peynir',40],['Domates',100],['Salatalık',80],['Siyah zeytin',30],['Yumurta (1 adet)',100],['Tam buğday ekmeği',60]]],
 ['Menemen kahvaltısı','k',[['Menemen',200],['Tam buğday ekmeği',60],['Beyaz peynir',30]]],
 ['Yulaflı kahvaltı','k',[['Yulaf ezmesi (kuru)',50],['Süt (tam yağlı)',200],['Muz',100],['Badem',15]]],
 ['Tavuk, bulgur ve salata','o',[['Tavuk göğsü (pişmiş)',150],['Bulgur pilavı (domatesli)',150],['Çoban salata',200],['Cacık',100]]],
 ['Mercimek çorbası ve salata','o',[['Mercimek çorbası',250],['Tam buğday ekmeği',50],['Mevsim salata',150]]],
 ['Kuru fasulye ve pilav','o',[['Etli kuru fasulye',250],['Pirinç pilavı (tereyağlı)',150],['Turşu',50]]],
 ['Izgara köfte tabağı','a',[['Köfte (ızgara)',150],['Bulgur pilavı (domatesli)',100],['Mevsim salata',200],['Yoğurt (tam yağlı)',100]]],
 ['Balık akşamı','a',[['Çipura (ızgara)',150],['Mevsim salata',200],['Tam buğday ekmeği',50]]],
 ['Hafif akşam','a',[['Omlet (2 yumurta)',120],['Mevsim salata',200],['Tam buğday ekmeği',50]]],
 ['Protein atıştırma','s',[['Süzme yoğurt',150],['Ceviz (4 adet)',30],['Elma',150]]],
 ['Whey ve muz','s',[['Whey protein (1 ölçek)',30],['Muz',120],['Süt (tam yağlı)',200]]]];
