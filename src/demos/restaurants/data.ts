export type Lang = 'en' | 'ja'
export type Copy = [string, string]
export type Dish = { name: Copy; description: Copy; price: number; category: number; veg: boolean; image: number; heat?: number }
export type Restaurant = {
  id: 'izakaya' | 'fine' | 'indian'; name: string; japanese: string; category: Copy; slogan: Copy; blurb: Copy; about: Copy; chef: Copy; location: Copy; hours: Copy; categories: Copy[]; dishes: Dish[]; special: Copy; specialText: Copy; gallery: Copy[]; theme: string
}
const d = (name: Copy, description: Copy, price: number, category: number, veg: boolean, image: number, heat = 0): Dish => ({name,description,price,category,veg,image,heat})
export const restaurants: Restaurant[] = [
  {
    id:'izakaya',name:'ProppyAI Izakaya',japanese:'プロッピーAI 居酒屋',category:['Japanese Izakaya','和食・居酒屋'],
    slogan:['Good food. Good company.','旨い料理と、心ほどける時間。'],blurb:['Gather beneath the lanterns for charcoal-grilled favourites, steaming bowls and a toast to the evening.','提灯の灯りの下、炭火焼きや熱々の一品を囲み、心地よい夜をお過ごしください。'],
    about:['Inspired by Japan’s neighbourhood izakaya, our concept brings friends together around charcoal-fired cooking, seasonal ingredients and the warmth of timber and lantern light.','日本の街角にある居酒屋をイメージしたコンセプト。炭火料理や旬の食材を、木のぬくもりと提灯の灯りの中でお楽しみいただけます。'],
    chef:['From the grill to the counter, our chef’s approach is simple: respect the ingredient, cook it honestly, and serve it with care.','素材を尊重し、丁寧に火を入れ、心を込めてお届けする。シェフが大切にするのは、そんなシンプルな料理です。'],
    location:['Kyoto, Japan · Concept location','京都府京都市（コンセプト所在地）'],hours:['Tue–Sun 17:00–23:00 · Last order 22:00','火〜日 17:00〜23:00・L.O. 22:00'],
    categories:[['All','すべて'],['Yakitori','焼き鳥'],['Ramen','ラーメン'],['Tempura','天ぷら'],['Sushi','寿司'],['Small plates','一品料理'],['Drinks','ドリンク']],
    dishes:[
      d(['Charcoal yakitori','炭火焼き鳥盛り合わせ'],['Five skewers brushed with house tare.','自家製のタレで香ばしく焼いた五本盛り。'],1380,1,false,4),
      d(['Shoyu ramen','醤油ラーメン'],['Slow-simmered broth, noodles and soft egg.','じっくり炊いた醤油スープに麺と味玉。'],1080,2,false,5),
      d(['Ebi tempura','海老天ぷら'],['Crisp prawns with seasonal vegetables.','サクサクの海老と旬野菜の天ぷら。'],1480,3,false,6),
      d(['Chef’s nigiri','おまかせ握り寿司'],['A selection of carefully prepared nigiri.','丁寧に仕上げたおすすめの握り寿司。'],2200,4,false,7),
      d(['Vegetable gyoza','野菜餃子'],['Pan-fried vegetable dumplings with ponzu.','野菜たっぷりの焼き餃子、ポン酢添え。'],680,5,true,8),
      d(['House sake selection','日本酒飲み比べ'],['A curated seasonal tasting selection.','季節のおすすめ日本酒を飲み比べ。'],1200,6,true,9)
    ],
    special:['The charcoal counter','炭火カウンター'],specialText:['Take a seat at the counter and watch the evening’s skewers sizzle over glowing charcoal.','カウンター席で、炭火の香りと焼き上がる串の音をお楽しみください。'],
    gallery:[['Lantern-lit entrance','提灯の灯る入口'],['Timber dining room','木のぬくもりある店内'],['Charcoal kitchen','炭火の厨房']],theme:'izakaya'
  },
  {
    id:'fine',name:'ProppyAI Fine Dining',japanese:'プロッピーAI ファインダイニング',category:['Japanese fine dining','日本料理・ファインダイニング'],
    slogan:['A quiet expression of the seasons.','季節を映す、静謐な一皿。'],blurb:['A Kyoto-inspired dining journey, where the changing seasons are expressed through delicate flavours, thoughtful presentation and attentive hospitality.','京都の美意識を大切に、移ろう季節を繊細な味わい、美しい盛り付け、心を尽くしたおもてなしで表現します。'],
    about:['Our concept draws on the restraint and grace of Kyoto cuisine. The menu is composed around the best of the season, with hand-selected ceramics and a serene dining room.','京都の料理が持つ品格と余白の美を表現したコンセプト。旬の食材、厳選した器、静かな空間が一つの食体験を織りなします。'],
    chef:['The chef’s philosophy is to let each ingredient speak. Every course balances colour, texture, temperature and the passage of the seasons.','素材そのものの個性を引き出すことがシェフの信条。色彩、食感、温度、季節の移ろいを一皿ずつ丁寧に調和させます。'],
    location:['Higashiyama, Kyoto · Concept location','京都・東山（コンセプト所在地）'],hours:['Lunch 12:00–14:30 · Dinner 18:00–21:30 · Wed–Sun','ランチ 12:00〜14:30・ディナー 18:00〜21:30（水〜日）'],
    categories:[['All','すべて'],['Tasting','会席コース'],['Chef’s selection','シェフのおすすめ'],['Dinner','ディナー'],['Dessert','甘味'],['Lunch','ランチ']],
    dishes:[
      d(['Seasonal kaiseki','季節の会席コース'],['Eight courses inspired by the ingredients of the moment.','今が旬の食材で構成する全八品。'],16500,1,false,4),
      d(['Sashimi composition','旬魚のお造り'],['Market fish, seasonal garnish and house soy.','市場で選んだ旬魚とあしらい、自家製醤油。'],4200,2,false,5),
      d(['Grilled wagyu','和牛炭火焼き'],['A carefully grilled cut with seasonal vegetables.','丁寧に焼き上げた和牛と季節野菜。'],7800,3,false,6),
      d(['Matcha and white bean','抹茶と白餡の甘味'],['A refined finish of tea and delicate sweetness.','香り高い抹茶と上品な白餡。'],1800,4,true,7),
      d(['Kyoto lunch bento','京風ランチ弁当'],['A compact expression of our seasonal kitchen.','旬の料理を少しずつ楽しむお弁当。'],5500,5,false,8),
      d(['Private tasting experience','個室おまかせ会席'],['An intimate chef’s menu for a special occasion.','特別な日にふさわしい個室でのおまかせ会席。'],22000,1,false,9)
    ],
    special:['Private dining','個室でのご会食'],specialText:['A peaceful room for up to six guests, ideal for celebrations and intimate gatherings. Mention private dining in your simulated reservation.','最大6名様の静かな個室。記念日や少人数のお集まりに最適です。デモ予約のご要望欄に個室希望とご記入ください。'],
    gallery:[['Garden approach','庭園のアプローチ'],['Hinoki dining room','檜のダイニング'],['Chef’s kitchen','シェフの厨房']],theme:'fine'
  },
  {
    id:'indian',name:'ProppyAI Indian Kitchen',japanese:'プロッピーAI インディアンキッチン',category:['Indian restaurant','インド料理'],
    slogan:['A feast of colour, spice and warmth.','香りと彩り、心あたたまるインド料理。'],blurb:['From the tandoor to the coastal kitchens of South India, discover comforting classics and vibrant flavours made for sharing in Japan.','タンドール料理から南インドの家庭料理まで、日本で楽しむ本格的な香りと味わい。みんなで囲む食卓へ。'],
    about:['We bring North and South Indian cooking together with Japanese hospitality: fragrant rice, flame-kissed breads, comforting curries and thoughtful vegetarian choices.','北インドと南インドの料理に、日本のおもてなしを融合。香り豊かなライス、焼きたてのナン、カレー、充実したベジタリアン料理をご用意します。'],
    chef:['Our concept kitchen celebrates freshly roasted spices, slow-cooked sauces and breads baked in a hot tandoor. Choose your preferred heat and find your favourite.','焙煎したてのスパイス、じっくり煮込んだソース、タンドールで焼き上げるパン。お好みの辛さでお気に入りの一皿を見つけてください。'],
    location:['Kobe, Japan · Concept location','兵庫県神戸市（コンセプト所在地）'],hours:['Daily lunch 11:00–15:00 · Dinner 17:00–22:00','毎日 ランチ 11:00〜15:00・ディナー 17:00〜22:00'],
    categories:[['All','すべて'],['Curry','カレー'],['Biryani','ビリヤニ'],['Tandoor & naan','タンドール・ナン'],['South Indian','南インド料理'],['Thali','ターリー'],['Lunch sets','ランチセット']],
    dishes:[
      d(['Butter chicken curry','バターチキンカレー'],['Creamy tomato sauce with tandoor-roasted chicken.','タンドールチキンをクリーミーなトマトソースで。'],1480,1,false,4,1),
      d(['Chicken biryani','チキンビリヤニ'],['Basmati rice layered with aromatic spices.','香り豊かなスパイスとバスマティライス。'],1580,2,false,5,2),
      d(['Tandoori platter & naan','タンドリープレート＆ナン'],['Chargrilled chicken with freshly baked naan.','炭火焼きチキンと焼きたてのナン。'],1880,3,false,6,2),
      d(['Masala dosa','マサラドーサ'],['Crisp rice crêpe with spiced potato and chutney.','スパイス風味のポテトを包んだ米粉のクレープ。'],1380,4,true,7,2),
      d(['Vegetarian thali','ベジタリアンターリー'],['Dal, seasonal curry, rice, bread and sides.','ダル、旬野菜カレー、ライス、パン、副菜。'],1780,5,true,8,1),
      d(['Japan lunch set','ランチカレーセット'],['Vegetable curry, naan, rice, salad and a drink.','野菜カレー、ナン、ライス、サラダ、ドリンク。'],1100,6,true,9,1)
    ],
    special:['Take the flavour home','お持ち帰りでも本格的な味わい'],specialText:['Choose your favourites and build a simulated takeaway order. No real order or payment is submitted.','お気に入りの料理を選んで、お持ち帰り注文を体験できます。実際の注文や決済は行いません。'],
    gallery:[['City storefront','街角のエントランス'],['Emerald dining room','エメラルド色のダイニング'],['Tandoor kitchen','タンドールの厨房']],theme:'indian'
  }
]
export const route = (id: Restaurant['id']) => '/demo/restaurant-' + id
export const photo = (r: Restaurant, i: number) => '/restaurants/' + r.id + '-' + i + '.webp'
export const tr = (c: Copy, l: Lang) => c[l === 'ja' ? 1 : 0]

export const heroPhoto = (r: Restaurant) => '/restaurants/' + r.id + '-hero.webp'
