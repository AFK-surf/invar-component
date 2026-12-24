// A sentence typed in words and set in icons: each word the set knows, by name or by meaning, gives way to its drawing.
import { esc, opens, plain } from "../views.js";

// The same things in the same order in both languages, so one row of icons stands for both.
const ready = [
  ["Pack the camera, catch the train, send a photo home", "带上相机，赶上火车，寄张照片回家"],
  ["Coffee at sunrise, a window and a book, a sofa and a cat", "咖啡配日出，窗边有书，沙发上有猫"],
  ["A bone for the dog, water for the plant, a key for the door", "骨头给小狗，清水给植物，钥匙给大门"],
  ["Rain again: take the umbrella and boots, come home to soup", "又下雨了：带伞，穿靴子，回家喝汤"],
  ["One bug, one wrench, one long night, and the rocket is ready", "一只虫子，一把扳手，一个夜晚，火箭就绪"],
  ["A tent, a guitar, a campfire, and all the stars", "一顶帐篷，一把吉他，一堆篝火，满天星星"],
];

/* What a word means */
// Words that hold a sentence together, and those whose nearest icon is far from what they say.
const quiet = new Set(
  "a an the and or but so if as at by for from in into of off on onto out over to up down with without about after again all also am any are be been before being both can come comes could did do does doing done each else even ever every few get gets give gives go goes going gone got had has have having he her here hers him his how i is it its just let like long lot made make makes many me mine more most much must my near never no nor not now off one ones only other our ours own put puts rather said same say says see she should some such take takes than that their them then there these they thing things this those through too two under until us very want wants was way we were what when where which while who whom why will would yes yet you your yours pack catch new old big small good bad great last next set three four five six seven eight nine ten part bring brings leave leaves keep keeps still well back tell told use used uses try show set turn around between during because hard falls fell drop ready against another anything everything nothing something someone anyone everyone hello please really always often once maybe today tomorrow yesterday".split(" "),
);
// Where the order of the search words alone would not name first what most people would draw.
const first = Object.fromEntries(
  `photo:image photograph:image picture:image rain:cloud-rain raining:cloud-rain snow:cloud-snow snowing:cloud-snow plant:potted-plant beach:beach-umbrella sea:waves ocean:waves river:waves lake:waves city:buildings
  town:buildings night:moon evening:sunset window:house-window windows:house-window year:calendar quick:zap fast:zap learn:graduation-cap learning:graduation-cap freeze:snowflake story:book-open morning:sunrise day:sun summer:sun winter:snowflake spring:flower autumn:leaf write:pen writing:pen read:book-open reading:book-open eat:utensils eating:utensils food:utensils dinner:utensils lunch:utensils
  breakfast:fried-egg drink:drink sleep:bed sleeping:bed run:footprints running:footprints walk:footprints walking:footprints cold:snowflake hot:flame warm:flame fire:flame money:banknote work:briefcase office:briefcase job:briefcase
  time:clock love:heart idea:light-bulb ideas:light-bulb friend:users friends:users people:users person:user king:crown queen:crown listen:headphones listening:headphones watch:watch talk:chat talking:chat speak:chat message:message-circle
  word:doc-type water:droplet fly:plane flies:plane flying:plane flight:plane ride:bike cook:chef-hat cooking:chef-hat bread:bread song:music songs:music sing:stage-mic singing:stage-mic dance:party win:trophy fix:wrench call:phone search:search
  find:search shop:store buy:shopping-cart weekend:calendar date:calendar meeting:calendar grow:sprout grandma:walking-cane think:brain dream:moon-stars dreams:moon-stars travel:luggage trip:luggage holiday:luggage world:globe earth:planet kids:baby child:baby
  children:baby tired:sleepy happy:smile sad:frown build:hammer paint:paintbrush draw:pencil light:light-bulb wait:hourglass stop:stop start:play open:door-open shopping:shopping-bag lights:light-bulb sweet:candy wine:wine burn:flame glass:water-glass juice:drink`
    .trim().split(/\s+/).map((pair) => pair.split(":")),
);
// The search words are English. These are the Chinese ones, icon after icon; "-" keeps a word a word.
const chinese = `camera 相机 照相机 拍照|image 照片 相片 图片|train 火车 列车|high-speed-train 高铁 动车|subway 地铁|send 寄 发送 寄出|home 家 回家 房子 家里|coffee 咖啡|sunrise 日出 早晨 早上 清晨 早安|sunset 日落 夕阳 傍晚 黄昏|house-window 窗 窗户 窗边 窗外|book 书 一本书|book-open 看书 读书 阅读|sofa 沙发|cat 猫 猫咪 小猫|dog 狗 小狗 狗狗|bone 骨头|droplet 水 清水 水滴|water-glass 喝水|potted-plant 植物 盆栽|key 钥匙|door 门 大门|door-open 出门 开门|lock 锁 锁门 上锁|cloud-rain 下雨 雨 雨天|umbrella 伞 雨伞 带伞|boot 靴子 雨靴|soup 汤 热汤 喝汤|bug 虫子 虫 故障|wrench 扳手 修好 修理 维修|moon 月亮 夜晚 晚上 夜里 晚安|rocket 火箭|rocket-launch 发射|tent 帐篷 露营|guitar 吉他|campfire 篝火|star 星星 星 星光 五角星 收藏|sparkles 闪亮|cloud-sun 天气|sun 太阳 晴天 阳光 夏天|cloud 云 云朵 白云|cloudy 阴天 多云|wind 风 刮风 大风|cloud-snow 下雪|snowflake 雪 雪花 冬天 冷 寒冷|snowman 雪人|rainbow 彩虹|cloud-lightning 打雷 闪电|flame 火 火焰 热 炎热|thermometer 温度 体温|heart 心 爱 喜欢 爱心|heart-broken 心碎 失恋|smile 开心 高兴 快乐 微笑 笑|laugh 大笑|cry 哭 眼泪|angry 生气 愤怒|frown 难过 伤心|sleepy 困 累|cool 酷|bed 床 睡觉 上床 睡|alarm-clock 闹钟 早起 起床|clock 时间 时钟 钟|watch 手表|hourglass 等待 沙漏 等|calendar 日历 星期 周末 日期 日程 会议|plane 飞机 航班 飞|luggage 行李 旅行 旅游 出差|passport 护照|map 地图|map-pin 地点 地址 位置|compass 指南针 方向|car 汽车 车 开车|taxi 出租车 打车|bus 公交 公交车 巴士|bike 自行车 骑车 单车|motorbike 摩托车|ship 船 轮船|sailboat 帆船|anchor 锚|mountain 山 爬山 高山|waves 海 大海 海浪 河|beach-umbrella 海边 沙滩 海滩|island 岛 海岛|tree 树 大树 树林 森林|sprout 发芽 小草 草|leaf 叶子 树叶 秋天|flower 花 花朵 开花 春天 鲜花|rose 玫瑰|sunflower 向日葵|cherry-blossom 樱花|bouquet 花束|cactus 仙人掌|bird 鸟 小鸟|fish 鱼|rabbit 兔子|bear 熊|panda 熊猫|horse 马|cow 牛|sheep 羊|pig 猪|chick 小鸡|duck 鸭子|penguin 企鹅|monkey 猴子|lion 狮子|elephant 大象|dragon 龙|snake 蛇|frog 青蛙|butterfly 蝴蝶|bee 蜜蜂|whale 鲸鱼|dolphin 海豚|teacup 茶 喝茶 热茶|teapot 茶壶|bubble-tea 奶茶|milk 牛奶|beer 啤酒|wine 红酒 酒 葡萄酒|cocktail 鸡尾酒|utensils 吃饭 晚饭 午饭 晚餐 午餐 美食|fried-egg 早餐 早饭 煎蛋|egg 鸡蛋|rice-bowl 米饭|noodles 面条 拉面 面|dumpling 饺子|steamer-basket 包子|sushi 寿司|bread 面包|cake 蛋糕 生日|cookie 饼干|ice-cream 冰淇淋 雪糕|candy 糖 糖果|chocolate 巧克力|burger 汉堡|pizza 披萨 比萨|fries 薯条|apple 苹果 水果|banana 香蕉|orange 橙子 橘子|strawberry 草莓|grapes 葡萄|watermelon 西瓜|lemon 柠檬|carrot 胡萝卜|chef-hat 做饭 厨师 下厨|pot 锅|knife 刀|spoon 勺子|music 音乐 歌 听歌 歌曲|headphones 耳机|stage-mic 唱歌 麦克风|piano 钢琴 弹琴|violin 小提琴|drum 鼓|film 电影|tv 电视|radio 收音机|gamepad 游戏 打游戏|party 派对 聚会 庆祝|balloon 气球|gift 礼物 送礼|fireworks 烟花|trophy 奖杯 赢 冠军 胜利|medal 奖牌|soccer 足球 球|basketball 篮球|tennis 网球|dumbbell 健身 锻炼|footprints 走路 散步 跑步 脚印|phone 电话 打电话|smartphone 手机|laptop 笔记本电脑|desktop-computer 电脑|keyboard 键盘|mouse 鼠标|printer 打印机|mail 邮件 信 写信 来信 一封信|message-circle 消息 信息|chat 聊天 说话 对话|bell 提醒 通知 铃铛|pen 笔 写字 写|pencil 铅笔|paintbrush 画画 画笔|scissors 剪刀|paperclip 回形针|file 文件|folder 文件夹|trash 垃圾桶 删除 垃圾|search 搜索 找 寻找|settings 设置|user 人 用户 我|users 朋友 大家 人们 同事|family 家人 家庭|baby 宝宝 孩子 婴儿|hand 手|hand-wave 你好 再见 挥手|handshake 握手 合作|thumbs-up 赞 点赞|eye 眼睛|ear 耳朵|brain 大脑 想 思考|briefcase 工作 上班|buildings 城市 公司|school 学校 上学|graduation-cap 毕业 学习|backpack 书包 背包|hospital 医院|stethoscope 医生|pill 药 吃药|bandage 受伤 创可贴|store 商店 店 超市|shopping-cart 购物车 购物 买|shopping-bag 逛街 购物袋|banknote 钱 现金 钞票|coins 硬币|credit-card 信用卡 银行卡|wallet 钱包|red-envelope 红包|ticket 票 车票 门票|crown 皇冠 国王|gem 宝石 钻石|diamond-ring 戒指 结婚|light-bulb 灯 灯泡 主意 点子 灵感 开灯|lamp 台灯|candle 蜡烛|battery 电池|plug 插头 充电|fridge 冰箱|washing-machine 洗衣机 洗衣服|shower 洗澡 淋浴|toothbrush 牙刷 刷牙|chair 椅子|broom 扫地 打扫|hammer 锤子|toolbox 工具箱 工具|shirt 衣服 衬衫 上衣|dress 裙子|sneaker 鞋 鞋子 运动鞋|sock 袜子|cap 帽子|glasses 眼镜|sunglasses 墨镜|castle 城堡|church 教堂|bridge 桥|lighthouse 灯塔|earth-asia 地球 世界|planet 星球 行星|telescope 望远镜|ufo 飞碟|bot 机器人|ghost 鬼 幽灵|magnet 磁铁|puzzle 拼图|dice 骰子|chess 下棋 象棋|kite 风筝|swimsuit 泳衣|cloud-fog 雾 起雾|volcano 火山|newspaper 报纸 新闻|code 代码 写代码|check-circle 完成|alert-triangle 小心 注意 危险|- 国家 专家 作家 画家 人家 花钱 花费 花时间 马上 部门 专门 热门 热爱 热闹 手续 选手 对手 歌手 新手 中心 关心 放心 担心 用心 决心 信心 耐心 点心 相信 风格 风景 上海 海报 包括 书法 路由器 星巴克 人工 人生 本人 别人 有人 我们 自我 说明 云南 东山 上山 水平 薪水 雨水 等于 找到 想法 写作 票房 可爱 爱人 亲爱 恋爱 爱好 面前 面对 里面 外面 上面 下面 对面 见面 累计 酒店 茶叶 火爆 门口 冷静 困难 笑话 车站`;

/** The icon each Chinese word stands for. */
export const own = new Map(chinese.split("|").flatMap((row) => {
  const [name, ...words] = row.split(" ");
  return words.map((word) => [word, name]);
}));

const latin = /[A-Za-z]{2,}(?:['’][A-Za-z]+)?/y;
const pair = /[A-Za-z]{2,}(?:[ -][A-Za-z]{2,}){1,2}/y;
const close = /^[,.;:!?…)\]"”’'，。、；：！？）】》」]+/;
// (an icon with one of these on it is a second thought: the plain one comes first)
const marks = new Set("off x plus minus check alert lock unlock search settings sparkle clock star heart user up down return question dot badge".split(" "));

/** What the set knows: `names(word)`, the best first, and `cut(text)`, the sentence as words that stay and words that turn. */
function reader({ icons }) {
  const all = new Set(icons.map(([name]) => name));
  const index = new Map();
  const note = (word, name, score) => {
    const at = index.get(word) ?? index.set(word, new Map()).get(word);
    at.set(name, Math.max(score, at.get(name) ?? 0));
  };
  for (const [name, , words] of icons) {
    const parts = name.split("-");
    const less = 9 * (parts.length - 1) + (parts.length > 1 && marks.has(parts.at(-1)) ? 20 : 0);
    note(name, name, 100);
    if (parts.length > 1) parts.forEach((part, i) => note(part, name, 66 - less + (i === parts.length - 1 ? 4 : 0)));
    words.split(" ").forEach((word, i) => note(word, name, 72 - less - 5 * i));
  }
  const longest = Math.max(...[...own.keys()].map((word) => word.length));

  /** A word and what it may be a form of: "boots", "berries", "dropped", "making". */
  const forms = (word) => {
    const out = [word];
    const add = (s) => s.length > 2 && out.push(s);
    if (word.length < 4) return out;
    if (word.endsWith("ies")) add(word.slice(0, -3) + "y");
    if (/(s|x|z|ch|sh|o)es$/.test(word)) add(word.slice(0, -2));
    if (/[^s]s$/.test(word)) add(word.slice(0, -1));
    const stem = word.match(/^(.*[aeiouy].*)(ing|ed)$/)?.[1];
    if (stem) add(stem), add(stem + "e"), /(.)\1$/.test(stem) && add(stem.slice(0, -1));
    return out;
  };
  const ranked = (word) => [...(index.get(word) ?? [])].sort((a, b) => b[1] - a[1]);
  const memo = new Map();
  function names(text) {
    let found = memo.get(text);
    if (found) return found;
    found = [];
    const word = text.toLowerCase().replace(/['’]s$/, "").replaceAll(" ", "-");
    let best = own.get(text);
    let hits = [];
    if (best && best !== "-") {
      hits = [...ranked(best), ...ranked(best.split("-").at(-1))];
    } else if (!best && !quiet.has(word)) {
      // Of the forms of a word the one that says most: "keys" is a key before it is a keyboard.
      const of = forms(word).filter((form) => index.has(form) && !quiet.has(form));
      const top = (form) => ranked(form)[0][1] - 4 * (form !== word);
      const form = of.sort((a, b) => top(b) - top(a))[0];
      best = first[word] ?? first[form];
      // (what only a far search word says is not what the word means)
      if (form && (best || top(form) >= 44)) hits = ranked(form);
    }
    if (hits.length) found = [...new Set([best, ...hits.filter(([, score]) => score > 30).map(([name]) => name)])].filter((name) => all.has(name)).slice(0, 12);
    memo.set(text, found);
    return found;
  }

  /** The words of `text`; the one that begins at `held` is still being typed, and stays letters. */
  function cut(text, held = -1) {
    const out = [];
    let i = 0;
    const word = (s) => {
      const last = out.at(-1);
      if (last && !last.names) last.text += s;
      else out.push({ text: s, at: i });
      i += s.length;
    };
    const turn = (s) => {
      const found = i === held ? [] : names(s);
      if (!found.length) return word(s);
      const after = text.slice(i + s.length).match(close)?.[0] ?? "";
      // (no line ends on "the": it goes with what it is said of)
      const last = out.at(-1);
      const before = (last && !last.names && last.text.match(/(?<!\S)(?:an?|the|my|your|our|and|or|to|of) $/i)?.[0]) || "";
      if (before && !(last.text = last.text.slice(0, -before.length))) out.pop();
      out.push({ text: s, at: i, names: found, before, after });
      i += s.length + after.length;
    };
    while (i < text.length) {
      latin.lastIndex = pair.lastIndex = i;
      const one = latin.exec(text)?.[0];
      if (one) {
        // Names of two and three words before those of one: "ice cream" is no ice.
        const more = i === held ? undefined : pair.exec(text)?.[0].split(/(?=[ -])/);
        let whole;
        for (let n = more?.length ?? 0; n > 1 && !whole; n--) {
          const s = more.slice(0, n).join("");
          whole = forms(s.toLowerCase().replaceAll(" ", "-")).some((form) => all.has(form)) && s;
        }
        turn(whole || one);
        continue;
      }
      let known;
      for (let n = Math.min(longest, text.length - i); n && !known; n--) if (own.has(text.slice(i, i + n))) known = text.slice(i, i + n);
      if (known) turn(known);
      else word(text[i]);
    }
    return out;
  }
  return { cut, names, english: [...index.keys()].filter((word) => /^[a-z]{2,}$/.test(word) && !quiet.has(word)).length, chinese: [...own.values()].filter((name) => name !== "-").length };
}

/* How it is set */
const mark = (name, svg = "") => `<b data-i="${name}" data-s="24">${svg}</b>`;
/** The clear room left and right of the ink of `svg`, as CSS: an icon is set by its ink, as a letter is, not by its square. */
function sides(svg) {
  const at = [];
  let [x, y] = [0, 0];
  for (const [, kind, rest] of svg.matchAll(/([MLHVA])([^A-Z"]*)/g)) {
    const n = rest.trim().split(/[ ,]+/).map(Number);
    const [x0, y0] = [x, y];
    if (kind !== "V") x = n.at(kind === "H" ? 0 : -2);
    if (kind !== "H") y = n.at(-1);
    at.push(x);
    if (kind !== "A") continue;
    // An arc may go out beyond its ends: it does if it passes the side of its circle.
    const [r, , , large, sweep] = n;
    const [dx, dy] = [(x - x0) / 2, (y - y0) / 2];
    const half = dx * dx + dy * dy;
    const off = Math.sqrt(Math.max(0, r * r - half) / (half || 1)) * (large === sweep ? -1 : 1);
    const [cx, cy] = [x0 + dx - off * dy, y0 + dy + off * dx];
    for (const side of [cx - r, cx + r]) {
      const left = (x - x0) * (cy - y0) - (y - y0) * (side - x0); // which side of the chord it lies on
      if (sweep ? left < 0 : left > 0) at.push(side);
    }
  }
  const em = (n) => `${(Math.max(0, n) * 1.1 / 24).toFixed(3)}em`;
  return `--l:${em(Math.min(...at) - 0.9)};--r:${em(23.1 - Math.max(...at))}`;
}
const piece = (one, name, svg, shown) =>
  one.names
    ? `<span class="turned">${esc(one.before)}<button type="button" tabindex="${shown ? 0 : -1}" style="${sides(svg)}">${mark(name, svg)}<small>${esc(one.text)}</small></button>${esc(one.after)}</span>`
    : `<span>${esc(one.text)}</span>`;
export const html = (see) => {
  const now = reader(see.set).cut(ready[0][0]);
  const at = now.find((one) => one.names);
  return `
  ${opens(["Say it in icons", "用图标说句话"], ["Type a sentence and its words turn into icons. Press an icon to try a related one.", "输入一句话，词会变成图标。点一下图标，换一个相关的。"])}
  <p class="sentence">${now.map((one) => piece(one, one.names?.[0], one.names && see.draw(one.names[0], 24), one === at)).join("")}</p>
  <div class="ask">
    <label class="ui-field large"><b data-i="pencil"></b><input type="text" maxlength="140" autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" value="${ready[0][0]}" placeholder="Type a sentence" data-zh-placeholder="输入一句话" aria-label="Your sentence" data-zh-label="你的句子"><button type="button" class="ui-clear" aria-label="Clear" data-zh-label="清空">${see.draw("close", 12, { ...plain, stroke: 2 })}</button></label>
    <button type="button" class="ui-btn large square" id="another" aria-label="Another sentence" data-zh-label="换一句"><b data-i="shuffle"></b></button>
  </div>`;
};

export function start(page, el) {
  const { see, calm } = page;
  const read = reader(see.set);
  const $ = (at) => el.querySelector(at);
  const [field, line] = [$("input"), $(".sentence")];
  const taken = new Map(); // the icon somebody chose for a word, for as long as the page is open
  let now = read.cut(ready[0][0]); // what stands in `line`, a child for each
  let at = now.find((one) => one.names);
  let sample = 0; // which ready sentence stands, -1 for one of the visitor's own
  let turn = 0;
  let wait;

  const nameOf = (one) => taken.get(one.text.toLowerCase()) ?? one.names[0];
  const draw = (name) => see.draw(name, 24, page.of.look);
  const buttonOf = (one) => line.children[now.indexOf(one)]?.querySelector("button");
  const keyOf = (one) => (one.names ? `${one.before}${one.text} ${nameOf(one)} ${one.after}` : `${one.text}\n`);

  const fit = (button, name) => {
    button.style = sides(draw(name));
    button.firstChild.outerHTML = mark(name, draw(name));
  };
  page.wear(line, () => now.forEach((one, i) => one.names && (line.children[i].querySelector("button").style = sides(draw(nameOf(one))))));

  /** The word last chosen: the arrows go on from it. */
  function look(one) {
    at = one;
    if (one) page.stop(line, buttonOf(one));
  }

  /** Sets the sentence. What stands already is left as it is, so that it can go on moving; the icons that are new are given back. */
  function set(text, held) {
    const next = read.cut(text, held);
    const [old, want] = [now.map(keyOf), next.map(keyOf)];
    let head = 0;
    while (head < old.length && head < want.length && old[head] === want[head]) head++;
    let tail = 0;
    while (tail < old.length - head && tail < want.length - head && old.at(-1 - tail) === want.at(-1 - tail)) tail++;
    const kids = [...line.children];
    for (const kid of kids.slice(head, old.length - tail)) kid.remove();
    const fresh = next.slice(head, next.length - tail);
    const html = fresh.map((one) => piece(one, one.names && nameOf(one), one.names && draw(nameOf(one)))).join("");
    if (kids[old.length - tail]) kids[old.length - tail].insertAdjacentHTML("beforebegin", html);
    else line.insertAdjacentHTML("beforeend", html);
    now = next;
    line.classList.toggle("long", text.length > (/[\u4e00-\u9fff]/.test(text) ? 36 : 72));
    line.dataset.hint = text.trim() ? "" : field.placeholder;
    const turned = fresh.filter((one) => one.names);
    look(turned.at(-1) ?? now.find((one) => one.names && one.text === at?.text) ?? now.find((one) => one.names));
    return turned;
  }

  /** The icons act one after the other, once, as a line is read out. */
  async function aloud(list = now.filter((one) => one.names)) {
    const mine = ++turn;
    if (calm.matches) return;
    await page.motion();
    for (const one of list) {
      const button = buttonOf(one);
      if (mine !== turn || document.hidden || !button) return;
      button.classList.add("read");
      page.play(button.firstChild, nameOf(one), 24);
      setTimeout(() => button.classList.remove("read"), 640);
      await new Promise((go) => setTimeout(go, 420));
    }
  }

  function take(i) {
    sample = i;
  }
  const say = (i) => {
    take(i);
    clearTimeout(wait);
    at = undefined;
    field.value = ready[i][page.zh()];
    set(field.value);
    look(now.find((one) => one.names));
  };

  field.addEventListener("input", (e) => {
    // (the letters that spell out a Chinese word are no words)
    if (e.isComposing && (page.zh() || /[\u3400-\u9fff]/.test(field.value))) return;
    take(-1);
    turn++;
    clearTimeout(wait);
    const text = field.value;
    // A word at the caret may go on: it turns at the next space or a moment later, not "car" on the way to "carrot".
    const start = field.selectionStart === text.length ? text.search(/[A-Za-z'’]+$/) : -1;
    const show = (held) => {
      const fresh = set(text, held);
      if (fresh.length) aloud(fresh);
    };
    show(start);
    if (start >= 0) wait = setTimeout(show, 450);
  });
  field.addEventListener("compositionend", () => field.dispatchEvent(new InputEvent("input")));
  field.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.isComposing) return;
    clearTimeout(wait);
    set(field.value);
    aloud();
    if (matchMedia("(pointer: coarse)").matches) field.blur();
  });
  $(".ui-clear").addEventListener("click", () => {
    field.value = "";
    field.dispatchEvent(new InputEvent("input"));
    field.focus();
  });
  let last = 0;
  $("#another").addEventListener("click", () => {
    say((last = (last + 1) % ready.length));
    aloud();
  });

  page.rove(line);
  line.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    const one = now[[...line.children].indexOf(e.target.closest(".sentence > span"))];
    if (button) {
      // The next icon that says this word
      const word = one.text.toLowerCase();
      const name = one.names[(one.names.indexOf(nameOf(one)) + 1) % one.names.length];
      taken.set(word, name);
      now.forEach((other, i) => other.names && other.text.toLowerCase() === word && fit(line.children[i].querySelector("button"), name));
      button.ariaLabel = `${one.text}: ${name}`;
      look(one);
      if (!calm.matches) page.play(button.firstChild, name, 24);
    } else if (getSelection().isCollapsed) {
      // A press on the words themselves goes on writing there.
      const end = one ? one.at + one.text.length + (one.after?.length ?? 0) : field.value.length;
      field.focus();
      field.setSelectionRange(end, end);
    }
  });
  page.onLang(() => {
    if (field.value.trim()) return sample < 0 ? look(at) : say(sample);
    line.dataset.hint = field.placeholder;
  });
  // (somebody may have written there before the set was here)
  if (!ready[0].includes(field.value)) set(field.value), (sample = -1);
  else if (page.zh() || page.of.look !== plain) say(0);

  // (what the ready sentences are drawn with, drawn while there is time: a press has only to set them)
  for (const both of ready)
    page.later(() => {
      const of = read.cut(both[page.zh()]).filter((one) => one.names);
      for (const name of of.map(nameOf)) draw(name);
    });

  // Read out once by itself, as it is first seen whole.
  const seen = new IntersectionObserver(([{ isIntersecting }]) => {
    if (!isIntersecting) return;
    seen.disconnect();
    if (!turn) aloud();
  }, { threshold: 0.9 });
  seen.observe(line);
}
