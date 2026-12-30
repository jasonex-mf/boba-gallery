/**
 * Extra text for each drink's own page, by drink id. It follows the short
 * description from lib/drinks.ts, so it should add to it, not repeat it.
 *
 * Keep it to two short sentences: what drinking it is like, then who it suits
 * or how it compares. Don't add facts the shop's menu doesn't support, or any
 * dietary or allergy claims.
 */
export const DRINK_DETAILS: Record<string, string> = {
  // Molly Tea
  "molly-premium-jasmine-milk-tea":
    "The jasmine leads and the milk stays in the background, so it still tastes like tea. An easy first pick if you're new to floral drinks.",
  "molly-osmanthus-milk-tea":
    "Osmanthus has a honeyed, almost apricot-like scent that suits the toasty green tea. Try it if jasmine feels too perfumed for you.",
  "molly-white-champaca-milk-tea":
    "The floral side is gentle and creamy rather than sharp. Good for anyone who wants something a little less familiar than jasmine.",
  "molly-gardenia-milk-tea":
    "Gardenia is soft and slightly sweet, and the green tea keeps it from feeling heavy. A nice choice for a warm afternoon.",
  "molly-snowy-dancong":
    "The cream softens the oolong's deeper, roasted side without hiding it. Best for people who like a strong tea with something sweet.",
  "molly-snowy-gardenia":
    "It starts creamy, then turns lighter and more floral as you reach the tea. Pick this over the regular milk tea when you want a treat.",
  "molly-snowy-jasmine":
    "Sip through the cream for a mix of both, or stir it in for a richer cup. A good next step if you already like jasmine milk tea.",
  "molly-snowy-peach-oolong":
    "The peach brings sweetness, and the oolong keeps it from tasting like candy. Great if you like fruity drinks but still want something creamy.",
  "molly-white-champaca-matcha":
    "The flowers soften matcha's grassy edge, and the cream adds sweetness. An interesting change if plain matcha lattes have become routine.",
  "molly-premium-jasmine-matcha":
    "Two green teas in one cup: one bold and grassy, one light and floral. The cream ties them together and takes off any bitterness.",
  "molly-pistachio-jasmine-coconut":
    "The pistachio comes first, and the jasmine comes through at the end. Try it if you like nutty drinks but want a change from milk tea.",
  "molly-pistachio-white-champaca-coconut":
    "The softer floral tea lets the pistachio and coconut take the lead. Choose it over the jasmine version for a mellower cup.",
  "molly-gardenia-iced-tea":
    "Without milk, the gardenia tastes crisper and cleaner. A light option for hot days or alongside food.",
  "molly-premium-jasmine-iced-tea":
    "Simple and crisp, with nothing covering up the tea. A good pick when milk tea sounds too heavy.",
  "molly-jasmine-mango-smoothie":
    "Mango does most of the talking, with a floral note at the end of each sip. Perfect for anyone who prefers fruit to tea.",
  "molly-white-champaca-oolong-milk-tea":
    "Oolong gives it more body than the green tea version, while still tasting soft. A good middle ground between floral and rich.",
  "molly-dancong-oolong-milk-tea":
    "The tea is strong enough to stand up to the milk, and the taste lingers. One for people who want to really notice the tea.",
  "molly-gardenia-oolong-milk-tea":
    "Neither tea takes over, so every sip is smooth and even. A safe choice if you can't decide between green tea and oolong.",
  "molly-peach-tieguanyin-oolong-milk-tea":
    "The roasted tea makes the peach taste deeper, a bit like baked fruit. Try it if most peach drinks are too sugary for you.",

  // HeyTea
  "heytea-king-jasmine-guava":
    "Guava is sweet and tropical with a light tang, and the cloud on top makes it creamy. Fun if you want fruit tea and milk tea at once.",
  "heytea-golden-oolong-yuzu":
    "Yuzu tastes somewhere between lemon and mandarin, so it's bright without being harsh. A refreshing pick for citrus fans.",
  "heytea-longjing-cheese-milk-tea":
    "Buckwheat adds a toasty, cereal-like flavor that works well with the salty top. Sip it without stirring to taste each layer.",
  "heytea-yingde-cheese-milk-tea":
    "The pinch of salt makes the black tea taste sweeter and smoother. If you've never tried cheese tea, this is a good introduction.",
  "heytea-mochi-yingde-black-milk-tea":
    "There's something to chew in almost every sip, so it's as much a snack as a drink. Great for people who come for the texture.",
  "heytea-jasmine-milk-tea":
    "No toppings and no surprises, just a clean and gentle milk tea. Go for this when you want something simple.",
  "heytea-kale-boost-tea":
    "It tastes green and fresh, and the chia seeds add a little texture. Best for fans of green juice rather than sweet milk tea.",
  "heytea-triple-supreme-matcha-latte":
    "Every layer has a different texture, from fluffy to bouncy. Made for serious matcha fans, and best with a wide straw.",
  "heytea-coconut-mango-boom":
    "It's a lot like mango sago, the classic Hong Kong dessert, in a cup. Pick it when you're craving something fruity and filling.",
  "heytea-crisp-grape-boom":
    "The fruit pieces make it taste fresh rather than syrupy. A great summer drink, even for people who don't usually like tea.",
  "heytea-supreme-brown-sugar-bobo-milk-tea":
    "The syrup gives it a deep, toffee-like flavor that mixes in as you drink. The one to get if boba is the main event for you.",

  // Chagee
  "chagee-boya-tea-latte-jasmine-green":
    "It's floral and creamy, but light enough to finish easily. If it's your first time at Chagee, start here.",
  "chagee-peach-oolong-tea-latte":
    "The peach is soft and fragrant, more like ripe fruit than peach candy. A friendly choice if you want a hint of fruit in your milk tea.",
  "chagee-amber-oolong-tea-latte":
    "The roast gives it a warm, cozy taste. Coffee drinkers may feel right at home with this one.",
  "chagee-roasted-black-tea-latte":
    "Milk rounds off the smoke, leaving something close to dark cocoa. Choose it when lighter, floral teas aren't enough.",
  "chagee-ceylon-black-tea-latte":
    "It's brighter than most black milk teas, with a clean finish. A good pick if you like a classic cup of tea with milk.",
  "chagee-jasmine-green-pure-tea":
    "All you taste is the tea and the flowers. Great with a meal, or when you want something light.",
  "chagee-peach-oolong-pure-tea":
    "It smells sweeter than it tastes, and the roast keeps it balanced. Nice for easing into plain tea if you usually drink milk tea.",
  "chagee-amber-oolong-pure-tea":
    "Da Hong Pao is a famous oolong from China's Wuyi Mountains. Without milk, its deep roast really stands out, so sip it slowly.",
  "chagee-roasted-black-pure-tea":
    "Think of a campfire in a cup, with a smooth finish. It's the boldest plain tea here, so go in expecting plenty of smoke.",
  "chagee-ceylon-black-pure-tea":
    "Clean and bright, with a familiar black tea taste. A good everyday choice if smoky or floral teas aren't your thing.",
  "chagee-matcha-latte":
    "The milk smooths out the matcha but still lets its grassy side show. A solid choice when you want the classic, without extra flavors.",
  "chagee-jasmine-green-matcha-latte":
    "The jasmine makes it smell sweeter and feel lighter than a plain matcha latte. A nice way in if matcha usually tastes too strong.",
  "chagee-peach-oolong-matcha-latte":
    "Peach comes first, then the matcha settles in behind it. An unusual pairing that's worth trying if you like fruity lattes.",
  "chagee-jasmine-green-citrus-teafresher":
    "It drinks like a lighter, floral lemonade. A great pick for hot days when milk sounds like too much.",
  "chagee-matcha-citrus-teafresher":
    "The citrus wakes up the matcha and makes it taste crisp instead of creamy. For matcha fans who want something cold and zingy.",
  "chagee-peach-oolong-citrus-teafresher":
    "The peach softens the citrus, so it's tangy without making you pucker. Probably the easiest of the citrus drinks to like.",
  "chagee-roasted-black-citrus-teafresher":
    "Imagine lemon iced tea with a smoky side. Good for people who find most fruit teas too sweet.",
  "chagee-daydream":
    "It's thick, cold, and closer to a blended coffee drink than a tea. Save it for when you want dessert through a straw.",

  // Gong cha
  "gong-cha-brown-sugar-black-milk-tea-with-pearl":
    "Brown sugar gives it a warm, toffee-like taste that suits the strong tea. A crowd-pleaser if you like your boba on the sweet side.",
  "gong-cha-brown-sugar-oolong-milk-tea":
    "Oolong makes it a little lighter and more fragrant than the black tea version. Good if you love brown sugar but want to taste the tea.",
  "gong-cha-panda-black-milk-tea":
    "The tea itself is classic and creamy, so the toppings are the fun part. Get it if you can never have too much to chew.",
  "gong-cha-earl-grey-milk-tea-with-3-js":
    "The fragrant tea keeps all those toppings from feeling too heavy. Come hungry, because this one is nearly a snack.",
  "gong-cha-caramel-black-milk-tea":
    "It's sweet and mellow, with just enough tea to balance the caramel. An easy switch if you usually order a caramel latte.",
  "gong-cha-oolong-milk-tea":
    "It's less sweet-tasting and more tea-forward than the flavored options. A good base if you like adding your own toppings.",
  "gong-cha-strawberry-green-milk-tea":
    "It tastes a bit like strawberry milk with a light tea finish. A fun one for anyone who finds black milk tea too strong.",
  "gong-cha-winter-melon-milk-tea":
    "Winter melon doesn't taste like fruit here, but more like light brown sugar. Try it when you want something sweet and a little different.",

  // Happy Lemon
  "happy-lemon-green-tea-with-salted-cheese":
    "It tastes like a light cheesecake topping over fresh tea. Tilt the cup and sip from the rim to get both at once.",
  "happy-lemon-black-tea-with-salted-cheese":
    "The stronger tea balances the rich top better than green tea does. Pick this one if you like bold flavors.",
  "happy-lemon-squeezed-lemon-honey-jasmine-green-tea":
    "Honey smooths out the lemon, so it's bright but not sour. A soothing choice that works any time of year.",
  "happy-lemon-squeezed-lemon-black-tea":
    "It's the lemon iced tea you know, with a fresher, sharper taste. Hard to beat on a hot day or with salty food.",
  "happy-lemon-grapefruit-jasmine-green-tea":
    "The slight bitterness keeps it from tasting like juice, and the jasmine adds a soft finish. Great if you don't like very sweet drinks.",
  "happy-lemon-boba-milk-tea":
    "Nothing fancy, just the combination that made boba popular. If you're bringing someone who's never had it, order them this.",
  "happy-lemon-oreo-milk-tea":
    "The cookie bits soften as you drink, so it gets richer toward the end. A sure hit with kids and anyone with a sweet tooth.",
  "happy-lemon-milk-tea-with-oreo-and-puff-cream":
    "The airy cream makes it feel lighter than a milkshake, but just as sweet. Share it, or have it instead of dessert.",
  "happy-lemon-ube-milk-tea-with-taro-ball":
    "Ube tastes a little like vanilla and coconut, and the taro balls make it filling. Get it for the color, stay for the chew.",
  "happy-lemon-ube-milk-tea-with-taro-puff-cream-boba":
    "It's the richer of the two ube drinks, with cream on top and boba below. Best when you want the full dessert experience.",
  "happy-lemon-mango-matcha-smoothie":
    "Mango covers most of matcha's bitterness and leaves a light, grassy finish. A good way to try matcha if you're not sure about it.",
  "happy-lemon-strawberry-shortcake-smoothie":
    "It's thick, sweet, and more like dessert than tea. A good order for someone who came along but doesn't like tea.",

  // Kung Fu Tea
  "kung-fu-tea-kung-fu-milk-tea":
    "Earl Grey adds a light citrus scent that sets it apart from plain black milk tea. The best place to start on this menu.",
  "kung-fu-tea-thai-milk-tea":
    "It's bold and sweet, with a warm spice that lingers. If you order Thai iced tea at restaurants, you'll like this.",
  "kung-fu-tea-taro-milk-tea":
    "Taro tastes a bit like vanilla and sweet potato, and it makes the drink feel thicker. A favorite for people who like it creamy.",
  "kung-fu-tea-oolong-milk-tea":
    "It's a little toasty and not too rich. A good everyday order, and it goes with almost any topping.",
  "kung-fu-tea-coconut-milk-tea":
    "The coconut comes through clearly but still leaves room for the tea. Nice when you want a small change from the classic.",
  "kung-fu-tea-mango-green-tea":
    "It's sweet and sunny, and the jelly gives you something to chew. A good fruity choice if you don't want milk tea.",
  "kung-fu-tea-passion-fruit-green-tea":
    "The tartness hits first, then the light, floral tea cools it down. Pick this if you like your fruit drinks with some bite.",
  "kung-fu-tea-strawberry-lemonade":
    "It's sweet, sour, and tastes like summer. An easy pick for kids or anyone who doesn't want tea.",
  "kung-fu-tea-honey-green-tea":
    "Honey gives it a rounder sweetness than plain sugar would. A calm, light drink for when you don't want toppings or cream.",
  "kung-fu-tea-winter-melon-tea":
    "It tastes more like brown sugar than melon, which surprises most people. A classic in Taiwan, and very refreshing when it's cold.",
  "kung-fu-tea-taro-slush":
    "It's like taro ice cream you can drink. Choose this over the milk tea on a hot day, or when you want dessert.",
  "kung-fu-tea-cocoa-cream-wow":
    "The warm, syrupy flavor of the boba slowly sweetens the milk as you drink. Great if you love boba more than tea.",
  "kung-fu-tea-matcha-milk":
    "It's simple and mellow, with the matcha easy to taste. A good pick if you like matcha without a lot of extras.",
  "kung-fu-tea-strawberry-matcha-cream":
    "Try a sip of each layer first, then stir for something like a strawberry matcha latte. It's one of the prettiest drinks here, too.",
};
