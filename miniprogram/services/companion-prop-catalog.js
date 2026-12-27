/** 09c 道具简笔 · id 与 line/{id}.png 对齐；colorFile 为 png/ 下 canonical 或 legacy 文件名。 */
const PROPS = Object.freeze([
  Object.freeze({ id: 'boon_koi_fish_wooden_plaque', name: '鱼形木牌', colorFile: 'keepsake_boon_koi_fish_wooden_plaque_four_view_3d.png', story: '庙里掉进水的许愿牌，锦鲤捞起来一看，上面写着「想变成一条鱼」。它带着这块牌子很多年，一直没想明白该羡慕谁。' }),
  Object.freeze({ id: 'boon_koi_fortune_bead', name: '转运珠', colorFile: 'keepsake_boon_koi_fortune_bead_four_view_3d.png', story: '锦鲤打工的地方，老板说这颗珠子能转运。老板后来关了店，把珠子留给了它。' }),
  Object.freeze({ id: 'boon_koi_lotus_lantern', name: '莲花灯', colorFile: 'keepsake_boon_koi_lotus_lantern_four_view_3d.png', story: '满河的灯上都写着长长的愿望，只有这一盏是空的。锦鲤捞起它，说没写的那个人，大概是真的什么都不缺。' }),
  Object.freeze({ id: 'boon_koi_paper_pinwheel', name: '纸风车', colorFile: 'keepsake_boon_koi_paper_pinwheel_four_view_3d_v2.png', story: '有个孩子把风车插在河边就走了，锦鲤守了三天。它现在出门都带着，走得比谁都慢——走快了风车会转，那就不是风吹的了。' }),
  Object.freeze({ id: 'boon_koi_water_ripple_jade_pendant', name: '水纹玉佩', colorFile: 'keepsake_boon_koi_water_ripple_jade_pendant_four_view_3d.png', story: '玉佩上的纹路和锦鲤游过时的水纹一样。它说这是有人认真看过它游泳才刻得出来的。' }),
  Object.freeze({ id: 'capybara_bamboo_ladle', name: '温泉竹水瓢', colorFile: 'capybara_bamboo_ladle.png', story: '两节青竹削成的泡汤水瓢，舀一勺暖泉倒在肩膀上，天大的急事都能顺着水声慢半拍再讲。' }),
  Object.freeze({ id: 'capybara_waffle_towel', name: '折叠华夫格浴巾', colorFile: 'capybara_waffle_towel.png', story: '叠成四四方方豆腐块的两层华夫格温泉巾，温热蓬松。水豚表示人生大事无非两件：泡进去，或者顶头上。' }),
  Object.freeze({ id: 'capybara_wooden_fish', name: '佛系小木鱼', colorFile: 'capybara_wooden_fish.png', story: '圆鼓鼓的暖木小木鱼配短锤。别家宠物敲起来咔哒咔哒停不下，水豚一天只轻敲一下——说是够用一整天了。' }),
  Object.freeze({ id: 'capybara_yuzu_fruit', name: '泡汤小黄柚', colorFile: 'capybara_yuzu_fruit.png', story: '柚子豚头顶那颗从不掉下来的金柚子。其实秘诀根本不是平衡力惊人，而是它一动也不想动。' }),
  Object.freeze({ id: 'cork_coaster', name: '软木杯垫', colorFile: 'keepsake_cork_coaster_card_square_3d_transparent_v01.png', story: '忙乱的时候，有位客人把歪掉的杯垫扶正了。那只是一个很小的动作，却让桌面突然安静下来。后来收桌子时，我也总会顺手替下一位摆正它。' }),
  Object.freeze({ id: 'dali_cloud_stone', name: '大理云石', colorFile: 'keepsake_dali_cloud_stone_card_square_3d_transparent_v01.png', story: '我在风很大的路边看到它，白色纹路像一小片被压住的云。带回来以后，我总把它放在窗边。天气变化时，那片云也像会换一种颜色。' }),
  Object.freeze({ id: 'dried_tea_tag', name: '干茶签', colorFile: 'keepsake_dried_tea_tag_card_square_3d_transparent_v01.png', story: '泡完花茶舍不得扔的纸茶签，晾干以后字迹晕成了小朵的云。我把它夹进书页当书签，每次翻到那一页都能闻见一点点那天的下午。' }),
  Object.freeze({ id: 'ginkgo_leaf', name: '银杏叶', colorFile: 'keepsake_ginkgo_leaf_card_square_3d_transparent_v01.png', story: '它落下来时正好停在我的鞋尖。我把它夹在纸页里带回家，边缘慢慢变得像金色的小扇子。每次拿出来，我都会先看看它有没有又轻一点。' }),
  Object.freeze({ id: 'goose_chaoshan_teacup', name: '潮汕白瓷功夫杯', colorFile: 'goose_chaoshan_teacup.png', story: '薄胎白瓷小品茗杯里浮着半杯蜜黄鸭屎香，喝完不洗杯先留香，据说是呆鹅唯一记得顺序的事。' }),
  Object.freeze({ id: 'goose_gongfu_teapot', name: '潮汕朱泥功夫茶壶', colorFile: 'goose_gongfu_teapot.png', story: '圆滚滚一只潮汕朱泥小水平壶。呆鹅嘴上傻白甜、茶桌上讲究得很：头泡先淋壶盖，水一定要滚。' }),
  Object.freeze({ id: 'goose_orange_slipper', name: '橘色人字拖', colorFile: 'goose_orange_slipper.png', story: '潮汕夜风标配的肥厚杏橘色人字拖。至于另外一只去了哪里，呆鹅歪头想了三秒后彻底忘记了。' }),
  Object.freeze({ id: 'goose_roasted_sweet_potato', name: '焦糖烤红薯', colorFile: 'goose_roasted_sweet_potato.png', story: '牛皮纸袋里掰开半个流糖油的黄心烤红薯。呆鹅推小车出摊那晚总共卖出一颗——剩下的全在赶路时自己吃光了。' }),
  Object.freeze({ id: 'jade_rabbit_helmet', name: '玉兔头盔', colorFile: 'keepsake_jade_rabbit_helmet_single_3d_preview_v01.png', story: '玉兔戴这顶圆头盔时，两只长耳朵根本塞不进去，只能从头顶小黄鸭旁边竖出来。她还是每次出门都扣紧下巴带，说保护好脑瓜就已经够忙了。' }),
  Object.freeze({ id: 'jade_rabbit_herb_pouch', name: '药草包', colorFile: 'keepsake_jade_rabbit_herb_pouch_four_view_3d.png', story: '玉兔认药认错过很多次，师父让她把认错的留下来。这一包越攒越厚，厚到她现在闭着眼都能认出来——全是错的那些。' }),
  Object.freeze({ id: 'jade_rabbit_mini_jade_pestle', name: '迷你玉杵', colorFile: 'keepsake_jade_rabbit_mini_jade_pestle_four_view_3d.png', story: '玉兔捣药捣了很久，杵头都磨圆了。她换了新的，旧的没扔，说这个知道她用了多大力气。' }),
  Object.freeze({ id: 'jade_rabbit_moon_phase_cards', name: '月相卡', colorFile: 'keepsake_jade_rabbit_moon_phase_cards_four_view_3d.png', story: '玉兔住在月亮上，反而看不见月亮长什么样。这套卡片是别人画给她的，她一直随身带着。' }),
  Object.freeze({ id: 'jade_rabbit_osmanthus_branch', name: '桂花枝', colorFile: 'keepsake_jade_rabbit_osmanthus_branch_four_view_3d.png', story: '月宫的桂树砍不倒，砍完就长回来。玉兔捡了掉下来的这一枝，是那整棵树上唯一走得掉的部分。' }),
  Object.freeze({ id: 'k_a01_prayer_stick', name: '祈福签', colorFile: 'keepsake_k-a01_prayer_stick_four_view_3d.png', story: '玉兔求过一支签，签文她一直没拆开看。她说还没发生的事先别知道，留着比知道好。所以那支签到现在还是空的。' }),
  Object.freeze({ id: 'k_a02_copper_coin', name: '铜钱', colorFile: 'keepsake_k-a02_copper_coin_four_view_3d.png', story: '玉兔在月宫捣药，一枚铜钱掉进药臼里，捣了三年也没捣碎。她后来把它挂在腰上，说这东西比自己耐磨。' }),
  Object.freeze({ id: 'k_a03_peace_amulet', name: '平安符', colorFile: 'keepsake_k-a03_peace_amulet_four_view_3d.png', story: '玉兔绣了几百枚平安符送人，自己留的这枚是唯一绣坏的。她说绣好的都送出去了，说明运气也一样。' }),
  Object.freeze({ id: 'k_a04_sachet', name: '香囊', colorFile: 'keepsake_k-a04_sachet_four_view_3d.png', story: '玉兔捣药时总有一味多出来一点，她全收进这个香囊。攒了几百年，现在这里面是唯一没人开过的方子。' }),
  Object.freeze({ id: 'k_a05_red_string_bracelet', name: '红绳手链', colorFile: 'keepsake_k-a05_red_string_bracelet_four_view_3d.png', story: '玉兔替人系过一根红绳，那人走时说线太长了。她把剪下来的一截系在自己腕上，说这样两边都算数。' }),
  Object.freeze({ id: 'k_a06_small_brass_bell', name: '小铜铃', colorFile: 'keepsake_k-a06_small_brass_bell_four_view_3d.png', story: '玉兔的耳朵太长，走路听不见自己的脚步，就在身上挂了个铃铛。现在她不需要了，但还是挂着。' }),
  Object.freeze({ id: 'k_k01_lotus_leaf_bookmark', name: '荷叶书签', colorFile: 'keepsake_k-k01_lotus_leaf_bookmark_four_view_3d.png', story: '锦鲤在水里长大，其实淋不淋雨都一样。但那天它还是摘了片荷叶顶在头上，为了能有个理由跑快一点。' }),
  Object.freeze({ id: 'k_k02_polaroid_stone_bridge', name: '石桥拍立得', colorFile: 'keepsake_k-k02_polaroid_stone_bridge_four_view_3d.png', story: '锦鲤拍的第一张照片是那座石桥，拍糊了。它说重拍就不是那天了，所以一直留着这张。' }),
  Object.freeze({ id: 'k_k04_origami_paper_boat', name: '折纸船', colorFile: 'keepsake_k-k04_origami_paper_boat_four_view_3d.png', story: '锦鲤见过很多纸船沉下去。这一只折得歪，反而漂得最远，它就把这只捞了起来。' }),
  Object.freeze({ id: 'k_k05_coffee_cup_sleeve', name: '咖啡杯套', colorFile: 'keepsake_k-k05_coffee_cup_sleeve_four_view_3d.png', story: '锦鲤第一次上岸打工，店里给的杯套上印了一条小鱼。它说这是第一次有人先认出它是谁。' }),
  Object.freeze({ id: 'k_k06_fish_shaped_bobber', name: '鱼形浮漂', colorFile: 'keepsake_k-k06_fish_shaped_bobber_four_view_3d.png', story: '锦鲤钓鱼从来钓不上东西，因为浮漂做成了鱼的样子，鱼都不敢过来。它知道，但没换。' }),
  Object.freeze({ id: 'k_k07_dried_paint_palette', name: '干颜料盘', colorFile: 'keepsake_k-k07_dried_paint_palette_four_view_3d.png', story: '锦鲤画了一半就停了笔，颜料干在盘子上。它说没画完的那半，比画完的好看。' }),
  Object.freeze({ id: 'k_k08_burnt_candle_stub', name: '蜡烛头', colorFile: 'keepsake_k-k08_burnt_candle_stub_four_view_3d.png', story: '锦鲤过生日那天吹了三次才吹灭。它把蜡烛留了下来，说愿望许了三遍应该更灵。' }),
  Object.freeze({ id: 'k_r01_yellow_rubber_duck', name: '小黄鸭', colorFile: 'keepsake_k-r01_yellow_rubber_duck_four_view_3d.png', story: '玉兔怕水，第一次泡澡有人放了这只鸭子进去陪她。现在她水性很好了，鸭子还是要放，说不然显得自己是一个人在洗澡。' }),
  Object.freeze({ id: 'k_r02_bicycle_bell', name: '自行车铃', colorFile: 'keepsake_k-r02_bicycle_bell_four_view_3d.png', story: '玉兔学骑车摔了很多次，只有铃铛一直没坏。她说这是唯一没嫌弃过她的零件。' }),
  Object.freeze({ id: 'k_r04_traditional_shuttlecock', name: '毽子', colorFile: 'keepsake_k-r04_traditional_shuttlecock_four_view_3d.png', story: '玉兔踢毽子从来没超过十个。她说重点不是踢多少，是毽子落下来的时候你还在原地。' }),
  Object.freeze({ id: 'k_r05_vintage_moon_rabbit_newspaper', name: '玉兔旧报纸', colorFile: 'keepsake_k-r05_vintage_moon_rabbit_newspaper_four_view_3d_v3.png', story: '玉兔看报纸只看天气那一栏，看完把那一角撕下来收着。她说其余的明天就不作数了，只有天气是真的发生过。' }),
  Object.freeze({ id: 'k_r06_incense_and_holder', name: '香与香插', colorFile: 'keepsake_k-r06_incense_and_holder_four_view_3d.png', story: '玉兔打坐总坐不住，就点一支香，香烧完就可以起来。后来她发现自己在等香烧完的时候，什么都没想。' }),
  Object.freeze({ id: 'k_r07_rabbit_silhouette_badge', name: '兔子剪影徽章', colorFile: 'keepsake_k-r07_rabbit_silhouette_badge_four_view_3d_v2.png', story: '玉兔的敬礼一直是反的手，没人纠正过她。她后来知道了，但已经这样敬了太多次，改了反而像另一个人。' }),
  Object.freeze({ id: 'k_r08_blue_paw_print_card', name: '蓝爪印卡', colorFile: 'keepsake_k-r08_blue_paw_print_card_four_view_3d.png', story: '玉兔的爪子按在纸上会留下一点蓝。她给每个见过面的人都按一张，自己也留了一张，怕以后忘了自己长什么样。' }),
  Object.freeze({ id: 'magpie_wax_seal_letter', name: '火漆喜报信封', colorFile: 'magpie_wax_seal_letter.png', story: '系着整齐红线十字结、正中按着珊瑚爱心火漆的好消息信封。小喜鹊坚信哪怕只写了一句「今天天气不错」，也配得上最体面的信封。' }),
  Object.freeze({ id: 'old_wooden_button', name: '旧木纽扣', colorFile: 'keepsake_old_wooden_button_card_square_3d_transparent_v01.png', story: '这颗纽扣原本缝在一条很旧的围巾上。围巾散线以后，我把它留了下来。天气凉的时候握一会儿，就像有人替我把领口掖好了。' }),
  Object.freeze({ id: 'rainbow_carwash_cloth', name: '彩虹洗车布', colorFile: 'keepsake_rainbow_carwash_cloth_card_square_3d_transparent_v01.png', story: '它本来只是块灰扑扑的旧布，沾了水以后却映出一点彩色的光。师傅说，认真擦过的地方都会亮起来。后来收工前，我总用它把最后一小块水迹擦干。' }),
  Object.freeze({ id: 'rainforest_seed_pod', name: '雨林种子荚', colorFile: 'keepsake_rainforest_seed_pod_card_square_3d_transparent_v01.png', story: '雨停后，它从很高的树上落在我旁边，里面还有一颗轻轻晃动的种子。我没有把它打开，只带回了那一点沙沙声。后来下雨时，我总会摇一摇它。' }),
  Object.freeze({ id: 'red_order_clip', name: '红色单据夹', colorFile: 'keepsake_red_order_clip_card_square_3d_transparent_v01.png', story: '风把第一张订单吹跑时，一位路人替我追了很远。我后来换了这个红色夹子，再大的风也不怕。每次夹好一张纸，我都会想起那个人跑回来的样子。' }),
  Object.freeze({ id: 'retained_sugar_painting_ladle', name: '糖画勺', colorFile: 'keepsake_retained_sugar_painting_ladle_four_view_3d.png', story: '小喜鹊的奶奶是庙会上画糖画的手艺人。奶奶走后，小喜鹊把那只旧铜勺带在身边，想奶奶了就用喙蘸着糖浆，在青石板上画一只歪歪扭扭的喜鹊——奶奶说过，画得像不像没关系，甜就行。' }),
  Object.freeze({ id: 'short_pencil', name: '短铅笔', colorFile: 'keepsake_short_pencil_card_square_3d_transparent_v01.png', story: '这支铅笔越画越短，最后只剩两根手指那么长。我舍不得扔，因为每一道被削掉的木屑里都有一张画。现在画新东西前，我还是会先用它轻轻起稿。' }),
  Object.freeze({ id: 'small_wood_rattle', name: '小木摇铃', colorFile: 'keepsake_small_wood_rattle_card_square_3d_transparent_v01.png', story: '课堂结束时，老师拿它演示声音怎样一圈圈传出去。我轻轻摇了一下，教室里的人都笑了。后来每当想不出问题，我就听它先替我开个头。' })
]);

function hashSeed(input) {
  let hash = 0;
  const text = String(input || '');
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) - hash) + text.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getById(id) {
  return PROPS.find(item => item.id === id) || null;
}

function pickDaily(dateKey, scopeKey) {
  if (!PROPS.length) return null;
  const index = hashSeed(`${dateKey || ''}:${scopeKey || ''}`) % PROPS.length;
  return PROPS[index];
}

/** 每次进入一起画：从 catalog 均匀随机一件（`query.propId` 仍可强制指定，支持 `excludeId` 避免连抽重复）。 */
function pickRandom(scopeKey, options) {
  if (!PROPS.length) return null;
  const opts = options || {};
  const excludeId = opts.excludeId ? String(opts.excludeId) : '';
  const pool = excludeId ? PROPS.filter(item => item.id !== excludeId) : PROPS;
  const candidates = pool.length ? pool : PROPS;
  if (typeof opts.roll === 'number') {
    const roll = Math.max(0, Math.min(0.999999999, opts.roll));
    return candidates[Math.floor(roll * candidates.length)];
  }
  const index = hashSeed(`${scopeKey || ''}:${Date.now()}:${Math.random()}`) % candidates.length;
  return candidates[index];
}

module.exports = {
  PROPS,
  getById,
  pickDaily,
  pickRandom
};
