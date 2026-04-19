window.macroReviewQuestionBank = {
  l1: [
    {
      id: 1,
      point: "GDP",
      type: "single",
      question: "下列哪一项最符合 GDP 的定义？",
      options: [
        "一国居民在境外赚到的全部收入",
        "一定时期内境内生产的最终产品和服务的市场价值总和",
        "一国拥有的全部财富存量",
        "所有金融资产价格的加总"
      ],
      answer: 1,
      explanation: "GDP 看的是一定时期、境内生产、最终产品和服务、按市场价值计算。",
      intuition: "记 GDP 时抓住四个词：市场价值、最终产品、境内生产、一定时期。四个都对才是 GDP。"
    },
    {
      id: 2,
      point: "GDP",
      type: "judge",
      question: "GDP 属于存量指标，因为它表示一个国家拥有多少产出。",
      options: ["正确", "错误"],
      answer: 1,
      explanation: "GDP 是流量指标，因为它统计的是某一段时期内新生产出来的产出。",
      intuition: "只要题目里带“某段时间内”，一般更像流量；像“某一时点有多少”才更像存量。"
    },
    {
      id: 3,
      point: "价格指标",
      type: "single",
      question: "下列哪一个指标最直接反映消费者购买的一篮子商品和服务价格变化？",
      options: ["GDP 平减指数", "CPI", "GNP", "失业率"],
      answer: 1,
      explanation: "CPI 反映的是消费者购买的一篮子商品和服务价格变化。",
      intuition: "CPI 可以理解成“老百姓买东西变贵没有”的指标。"
    },
    {
      id: 4,
      point: "核算公式",
      type: "fill",
      question: "按支出法完成公式：GDP = C + ____ + G + ____。",
      blanks: ["I", "NX"],
      explanation: "支出法公式是 GDP = C + I + G + NX。",
      intuition: "支出法就是把买东西的几大来源加起来：消费、投资、政府购买、净出口。"
    },
    {
      id: 5,
      point: "GDP与GNP",
      type: "single",
      question: "下面哪句话是对的？",
      options: [
        "GDP 看本国居民，GNP 看境内生产",
        "GDP 和 GNP 完全一样",
        "GDP 看境内生产，GNP 更强调本国居民",
        "GDP 只统计商品，不统计服务"
      ],
      answer: 2,
      explanation: "GDP 看境内生产，GNP 看本国居民获得的生产成果。",
      intuition: "判断 GDP 还是 GNP，先问自己：题目更在意“在哪里生产”，还是“谁赚到这部分产出”。"
    }
  ],
  l2: [
    {
      id: 1,
      point: "劳动力",
      type: "single",
      question: "劳动力总数通常等于什么？",
      options: [
        "就业者 + 非劳动力",
        "就业者 + 失业者",
        "失业者 + 沮丧劳动者",
        "劳动年龄人口 + 就业者"
      ],
      answer: 1,
      explanation: "劳动力 = 就业者 + 失业者。",
      intuition: "只要还在劳动市场里，就属于劳动力；已经不找工作的人通常不算进去。"
    },
    {
      id: 2,
      point: "充分就业",
      type: "judge",
      question: "充分就业等于零失业。",
      options: ["正确", "错误"],
      answer: 1,
      explanation: "充分就业并不等于零失业，正常情况下还会有摩擦性和结构性失业。",
      intuition: "经济正常运转时，人换工作、岗位不匹配这些情况都会存在，所以失业不可能完全消失。"
    },
    {
      id: 3,
      point: "失业分类",
      type: "single",
      question: "大学毕业生正在找第一份工作，这种情况最接近哪类失业？",
      options: ["摩擦性失业", "结构性失业", "周期性失业", "隐性失业"],
      answer: 0,
      explanation: "信息搜寻和正常流动造成的失业属于摩擦性失业。",
      intuition: "如果人本身并没有被经济衰退打倒，只是在找工作、换工作，通常先想到摩擦性失业。"
    },
    {
      id: 4,
      point: "宏观问题",
      type: "single",
      question: "下列哪一项最符合“衰退”的描述？",
      options: [
        "价格稳定且就业增加",
        "实际 GDP 下降，失业率上升",
        "出口上升，汇率稳定",
        "储蓄增加，利率下降"
      ],
      answer: 1,
      explanation: "课件里把衰退概括为实际 GDP 下降并伴随失业率上升。",
      intuition: "衰退可以先抓两个信号：产出变少了，就业也更差了。"
    },
    {
      id: 5,
      point: "失业率",
      type: "fill",
      question: "完成公式：实际失业率 = 自然失业率 + ____。",
      blanks: ["周期性失业率"],
      explanation: "课件给出的关系是：实际失业率 = 自然失业率 + 周期性失业率。",
      intuition: "把正常会有的失业，加上景气不好额外冒出来的失业，就是现实看到的失业率。"
    }
  ],
  l3: [
    {
      id: 1,
      point: "均衡条件",
      type: "single",
      question: "收入支出模型里，短期均衡国民收入的核心条件是什么？",
      options: ["Y = S", "Y = Ep", "C = I", "M = L"],
      answer: 1,
      explanation: "短期均衡国民收入由计划总支出决定，均衡条件写成 Y = Ep。",
      intuition: "企业生产多少，最后要能被计划中的总支出正好买走，经济才会停下来。"
    },
    {
      id: 2,
      point: "恒等式",
      type: "judge",
      question: "Y = C + S 是均衡条件。",
      options: ["正确", "错误"],
      answer: 1,
      explanation: "Y = C + S 是记账恒等式，不是均衡条件。",
      intuition: "恒等式是怎么记账都成立；均衡条件是经济刚好稳定时才成立。"
    },
    {
      id: 3,
      point: "两部门经济",
      type: "single",
      question: "在两部门经济中，均衡时通常可以推出什么？",
      options: ["C = S", "I = S", "G = T", "NX = 0"],
      answer: 1,
      explanation: "两部门里均衡条件 Y = C + I，恒等式 Y = C + S，结合可得均衡时 I = S。",
      intuition: "企业愿意投的，正好等于家庭愿意留下来的储蓄，经济才不继续变。"
    },
    {
      id: 4,
      point: "消费函数",
      type: "fill",
      question: "完成消费函数：C = α + ____Y。",
      blanks: ["β"],
      explanation: "课件里的线性消费函数写成 C = α + βY。",
      intuition: "α 表示没收入时也可能发生的自主消费，β 表示收入多一点时消费会跟着多多少。"
    },
    {
      id: 5,
      point: "投资",
      type: "single",
      question: "资本边际效率 MEC 主要是用来衡量什么？",
      options: ["货币供给变化", "投资项目的预期收益率", "失业率变化", "出口倾向"],
      answer: 1,
      explanation: "MEC 反映的是资本或投资项目的预期收益率。",
      intuition: "企业要不要投，先看这笔投资值不值，也就是预期赚得够不够。"
    }
  ],
  l4: [
    {
      id: 1,
      point: "政府部门",
      type: "single",
      question: "下列哪一项会最直接地增加总需求？",
      options: ["政府购买增加", "税率上升", "进口增加", "边际储蓄倾向上升"],
      answer: 0,
      explanation: "政府购买会直接进入总需求，所以它最直接拉动需求。",
      intuition: "政府自己多买东西，市场就立刻多了一笔需求。"
    },
    {
      id: 2,
      point: "乘数",
      type: "single",
      question: "税收乘数的符号通常是什么？",
      options: ["正", "负", "等于零", "不确定"],
      answer: 1,
      explanation: "税收增加通常压低可支配收入和需求，所以税收乘数为负。",
      intuition: "税收一加，人能拿来花的钱更少，收入被往下拉，所以符号是负的。"
    },
    {
      id: 3,
      point: "乘数",
      type: "fill",
      question: "完成政府购买乘数：ΔY / ΔG = 1 / (1 - ____ )。",
      blanks: ["β"],
      explanation: "课件给出的购买支出乘数是 1 / (1 - β)。",
      intuition: "β 越大，后面的连锁消费越强，所以乘数会越大。"
    },
    {
      id: 4,
      point: "平衡预算",
      type: "judge",
      question: "平衡预算乘数通常等于 1。",
      options: ["正确", "错误"],
      answer: 0,
      explanation: "课件把平衡预算乘数列为 1。",
      intuition: "政府一边增税一边增支，虽然两边都有作用，但净效果并不是 0，而是还能把收入往上带 1 倍。"
    },
    {
      id: 5,
      point: "对外部门",
      type: "single",
      question: "开放经济中，净出口写成什么？",
      options: ["X + M", "X - M", "C - I", "G - T"],
      answer: 1,
      explanation: "净出口等于出口减进口，所以是 X - M。",
      intuition: "出口是外面买我们的，进口是我们买外面的，净出口就是两者相减后的净贡献。"
    }
  ],
  l5: [
    {
      id: 1,
      point: "GDP判断",
      type: "single",
      question: "下列哪一项通常不算宏观核算中的“投资”？",
      options: ["企业买新机器", "居民买新住房", "企业增加存货", "个人购买股票"],
      answer: 3,
      explanation: "宏观核算里的投资指实物投资，不包括股票这类金融资产转移。",
      intuition: "考试里的“投资”常常不是日常说的理财，而是有没有真的形成新的资本品。"
    },
    {
      id: 2,
      point: "GDP判断",
      type: "single",
      question: "下面哪一项最可能不计入当期 GDP 本身？",
      options: ["新生产的面包", "旧房屋本身的再次出售", "新生产的软件服务", "当期生产的汽车"],
      answer: 1,
      explanation: "旧房屋本身不是当期新产出，所以不计入当期 GDP 本身。",
      intuition: "先问自己是不是“当期新生产出来的”，不是的话就要小心。"
    },
    {
      id: 3,
      point: "支出法分类",
      type: "judge",
      question: "住房在支出法里通常归入投资。",
      options: ["正确", "错误"],
      answer: 0,
      explanation: "课件整理的常见陷阱之一就是：住房在支出法里通常归入投资。",
      intuition: "房子虽然是居民买的，但它更像耐用资本形成，所以在核算里常放进投资。"
    },
    {
      id: 4,
      point: "可支配收入",
      type: "fill",
      question: "三部门中完成公式：Yd = Y - T + ____。",
      blanks: ["TR"],
      explanation: "三部门中可支配收入写成 Yd = Y - T + TR。",
      intuition: "税收把手里的钱拿走一些，转移支付又补回来一些。"
    },
    {
      id: 5,
      point: "价格指数",
      type: "single",
      question: "GDP 平减指数公式里的分母是什么？",
      options: ["基期 GDP", "实际 GDP", "名义 GDP", "可支配收入"],
      answer: 1,
      explanation: "GDP 平减指数 = 名义 GDP / 实际 GDP × 100，所以分母是实际 GDP。",
      intuition: "平减指数是在同一产出数量下比较价格，数量部分要用实际 GDP 固定住。"
    }
  ],
  l6: [
    {
      id: 1,
      point: "IS",
      type: "single",
      question: "IS 曲线表示什么市场的均衡？",
      options: ["商品市场", "货币市场", "劳动市场", "国际市场"],
      answer: 0,
      explanation: "IS 曲线表示商品市场均衡。",
      intuition: "IS 先盯“东西卖不卖得出去”，所以它属于商品市场。"
    },
    {
      id: 2,
      point: "LM",
      type: "single",
      question: "LM 曲线表示什么市场的均衡？",
      options: ["商品市场", "货币市场", "股票市场", "劳动市场"],
      answer: 1,
      explanation: "LM 曲线表示货币市场均衡。",
      intuition: "LM 先盯“钱够不够周转”，所以它属于货币市场。"
    },
    {
      id: 3,
      point: "IS",
      type: "judge",
      question: "IS 曲线通常是负斜率。",
      options: ["正确", "错误"],
      answer: 0,
      explanation: "利率下降会刺激投资并带动收入上升，所以 IS 通常向右下方倾斜。",
      intuition: "借钱更便宜，投资更愿意动，收入就更容易上去。"
    },
    {
      id: 4,
      point: "LM",
      type: "fill",
      question: "按课件的简化形式完成货币需求函数：L = ____Y - ____r。",
      blanks: ["k", "h"],
      explanation: "课件使用的简化形式是 L = kY - hr。",
      intuition: "收入高需要更多钱周转，所以前面是加项；利率高，拿钱在手里的机会成本更高，所以后面是减项。"
    },
    {
      id: 5,
      point: "LM",
      type: "single",
      question: "如果中央银行增加货币供给，LM 曲线通常会怎样变化？",
      options: ["左移或上移", "右移或下移", "完全不动", "先右后左"],
      answer: 1,
      explanation: "货币供给增加会让 LM 右移或下移。",
      intuition: "钱变多了，利率更容易往下走，所以 LM 会往右下方移动。"
    },
    {
      id: 6,
      point: "政策",
      type: "single",
      question: "扩张性财政政策在 IS-LM 中的典型结果是什么？",
      options: ["Y 上升，r 上升", "Y 上升，r 下降", "Y 下降，r 上升", "Y 不变，r 下降"],
      answer: 0,
      explanation: "财政扩张使 IS 右移，典型结果是收入上升、利率上升。",
      intuition: "政府多花钱先把需求带热，收入上去后钱也更紧，利率常被顶高。"
    }
  ],
  l7: [
    {
      id: 1,
      point: "IS",
      type: "single",
      question: "IS 曲线表示什么市场的均衡？",
      options: ["货币市场", "商品市场", "劳动市场", "外汇市场"],
      answer: 1,
      explanation: "IS 曲线表示商品市场均衡。课件中把它写成 Y=AD，也说明成 I=S。",
      intuition: "经济直觉：IS 讲的是东西卖不卖得出去。企业愿不愿意投资，会直接影响市场需求，所以商品市场均衡要盯住投资和总需求。"
    },
    {
      id: 2,
      point: "IS",
      type: "single",
      question: "按课件逻辑，利率下降后最直接的传导顺序是什么？",
      options: [
        "利率下降 -> 货币需求下降 -> 收入上升",
        "利率下降 -> 投资上升 -> 收入上升",
        "利率下降 -> 储蓄上升 -> 收入上升",
        "利率下降 -> 政府支出上升 -> 收入上升"
      ],
      answer: 1,
      explanation: "IS 曲线核心链条是：r 下降 -> I 上升 -> Y 上升。",
      intuition: "经济直觉：借钱成本低了，企业更愿意上项目、买设备，投资先动起来，总需求和收入才跟着往上走。"
    },
    {
      id: 3,
      point: "IS",
      type: "judge",
      question: "投资对利率越敏感，IS 曲线通常越平缓。",
      options: ["正确", "错误"],
      answer: 0,
      explanation: "课件明确讲到：投资对利率越敏感，利率变化带来的收入变化越大，所以 IS 越平缓。",
      intuition: "经济直觉：只要利率稍微一动，投资就大幅跟着变，那整个经济对利率的反应会很明显，图形上就更平。"
    },
    {
      id: 4,
      point: "IS",
      type: "single",
      question: "下列哪一项最可能让 IS 曲线右移？",
      options: ["政府购买增加", "货币供给减少", "投机性货币需求增加", "利率上升"],
      answer: 0,
      explanation: "IS 看自发支出。政府购买增加属于扩张性财政政策，会让 IS 右移。",
      intuition: "经济直觉：政府多花钱，相当于市场上多了一股直接需求，所以在每个利率水平下都能撑起更高收入，整条 IS 往右推。"
    },
    {
      id: 5,
      point: "LM",
      type: "single",
      question: "LM 曲线表示什么市场的均衡？",
      options: ["商品市场", "货币市场", "国际市场", "资本市场"],
      answer: 1,
      explanation: "LM 曲线表示货币市场均衡，课件写成 M/P = L(r, Y)。",
      intuition: "经济直觉：LM 讲的是大家想拿在手里的钱，和市场上实际有多少钱，能不能对上。"
    },
    {
      id: 6,
      point: "LM",
      type: "fill",
      question: "按课件中的简化形式，货币需求函数写作：L = ____Y - ____r。",
      blanks: ["k", "h"],
      explanation: "课件给出的简化形式是 L = kY - hr。",
      intuition: "经济直觉：收入越高，大家越需要钱周转，所以前面是加项；利率越高，拿钱在手里的机会成本越大，所以后面是减项。"
    },
    {
      id: 7,
      point: "LM",
      type: "judge",
      question: "收入增加时，在货币供给不变的情况下，利率通常会上升。",
      options: ["正确", "错误"],
      answer: 0,
      explanation: "收入增加会带来更高的货币需求，因此利率上升，所以 LM 是正斜率。",
      intuition: "经济直觉：经济更热、交易更多，大家都想多留点现金周转。钱没跟着变多时，就会显得更紧，利率自然被推高。"
    },
    {
      id: 8,
      point: "LM",
      type: "single",
      question: "下列哪一项最接近“流动性陷阱”的意思？",
      options: [
        "利率很高时，人人都抢着买债券",
        "利率很低时，人们愿意持有任意多的货币",
        "收入很高时，消费完全不变",
        "政府支出增加时，货币需求下降"
      ],
      answer: 1,
      explanation: "课件说：利率足够低时，人们愿意持有任意供给数量的货币。",
      intuition: "经济直觉：利率已经低得不能再低时，大家会担心债券以后跌价，所以宁可把新增的钱先拿在手里。"
    },
    {
      id: 9,
      point: "LM",
      type: "single",
      question: "如果中央银行增加货币供给，LM 曲线通常会怎样变化？",
      options: ["左移/上移", "右移/下移", "不动", "先左后右"],
      answer: 1,
      explanation: "扩张性货币政策会增加实际货币供给，使 LM 右移或下移。",
      intuition: "经济直觉：钱变多了，大家手里先出现多余货币，会去买债券，债券价格上升、利率下降，所以 LM 往右下方向动。"
    },
    {
      id: 10,
      point: "IS-LM",
      type: "single",
      question: "IS 和 LM 的交点表示什么？",
      options: ["只有商品市场均衡", "只有货币市场均衡", "商品市场和货币市场同时均衡", "财政政策失效"],
      answer: 2,
      explanation: "交点就是两种市场同时均衡，因此同时决定均衡收入 Y 和均衡利率 r。",
      intuition: "经济直觉：货卖得动、钱也够用，这两件事同时成立时，经济才会停在那个收入和利率水平上。"
    },
    {
      id: 11,
      point: "IS-LM",
      type: "single",
      question: "扩张性财政政策在课件中的典型结果是什么？",
      options: ["Y 下降，r 下降", "Y 上升，r 上升", "Y 上升，r 下降", "Y 不变，r 上升"],
      answer: 1,
      explanation: "财政扩张会让 IS 右移，通常带来收入上升和利率上升。",
      intuition: "经济直觉：政府多花钱会先把市场带热，收入上去后大家又更需要钱周转，利率就容易被顶上去。"
    },
    {
      id: 12,
      point: "IS-LM",
      type: "single",
      question: "扩张性货币政策在课件中的典型结果是什么？",
      options: ["Y 上升，r 下降", "Y 下降，r 上升", "Y 上升，r 上升", "Y 不变，r 下降"],
      answer: 0,
      explanation: "货币供给增加会让 LM 右移或下移，通常是 Y 上升、r 下降。",
      intuition: "经济直觉：货币变“多”了 -> 人们持有多余货币 -> 购买债券 -> 债券价格上升、利率下降 -> 投资上升 -> 总需求上升 -> 均衡收入上升。"
    },
    {
      id: 13,
      point: "IS-LM",
      type: "judge",
      question: "在 IS-LM 模型中，财政扩张的收入效果会因为挤出效应而变小。",
      options: ["正确", "错误"],
      answer: 0,
      explanation: "课件明确指出：财政扩张会推高利率，进而部分挤出私人投资。",
      intuition: "经济直觉：政府多花钱的确能拉需求，但利率被顶高后，一部分企业反而不想再贷款投资了，所以总效果被压掉一点。"
    },
    {
      id: 14,
      point: "IS-LM",
      type: "single",
      question: "下面哪一项最符合“挤出效应”？",
      options: [
        "政府支出增加后，私人投资也一定等量增加",
        "财政扩张提高收入后，利率上升，私人投资被部分压住",
        "货币供给增加后，价格一定下降",
        "收入下降后，货币需求一定不变"
      ],
      answer: 1,
      explanation: "挤出效应说的是：财政扩张带来的利率上升，会压住一部分私人投资。",
      intuition: "经济直觉：钱就这么多，政府需求上来后会把金融市场里的资金也拉紧，企业借钱更贵，于是私人投资缩一点。"
    },
    {
      id: 15,
      point: "IS-LM",
      type: "fill",
      question: "完成记忆链：M↑ -> r____ -> I____ -> Y____。",
      blanks: ["↓", "↑", "↑"],
      explanation: "课件中扩张性货币政策的核心链条是：M↑ -> r↓ -> I↑ -> Y↑。",
      intuition: "经济直觉：钱多了先压低利率，利率低了才会刺激投资，投资强了才带动收入。顺序不能乱。"
    }
  ]
};
