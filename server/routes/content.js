const express = require('express');
const router = express.Router();

const MOCK_DATA = {
  plants: [
    {
      id: 1,
      name: "黄豆 (Soybean)",
      type: "大豆类",
      description: "中国原生作物，已有五千年栽培历史。种子含有丰富植物蛋白质。",
      growth_cycle: "60-120天",
      conditions: "喜温暖，花芽分化对光照敏感，适合南方多季种植。",
      activities: ["豆浆制作", "豆腐制作", "豆芽观察"]
    },
    {
      id: 2,
      name: "绿豆 (Mung Bean)",
      type: "杂豆类",
      description: "清热解毒，适合夏季饮用。适应性广。",
      growth_cycle: "短生育期，约60-80天",
      conditions: "喜温暖湿润，耐高温，适合南方夏季种植。",
      activities: ["绿豆汤制作", "发豆芽"]
    },
    {
      id: 3,
      name: "蚕豆 (Broad Bean)",
      type: "杂豆类",
      description: "营养丰富，南方常见冬季作物及绿肥。",
      growth_cycle: "秋冬播种，春夏收获",
      conditions: "喜凉爽湿润，不耐炎热。",
      activities: ["观察根瘤菌", "种子解剖"]
    },
    {
      id: 4,
      name: "毛豆 (Edamame)",
      type: "大豆类",
      description: "即新鲜带荚的黄豆，口感鲜嫩。",
      growth_cycle: "同黄豆，但在豆荚饱满鲜嫩时采收",
      conditions: "同黄豆",
      activities: ["剥豆游戏", "盐水煮毛豆"]
    }
  ],
  activities: [
    {
      id: 1,
      title: "磨豆浆 (Soy Milk Making)",
      category: "食品制作",
      age_group: "4-6岁",
      materials: ["泡好的黄豆", "石磨或豆浆机", "过滤网", "水"],
      steps: ["浸泡黄豆一晚", "加水磨浆", "过滤豆渣", "煮沸豆浆(需老师操作)"]
    },
    {
      id: 2,
      title: "神奇的豆芽 (Bean Sprouting)",
      category: "观察实验",
      age_group: "3-6岁",
      materials: ["绿豆/黄豆", "透明容器", "纱布/纸巾", "水"],
      steps: ["铺上湿润纱布", "放入豆子", "每日喷水", "记录生长变化"]
    },
    {
      id: 3,
      title: "豆子贴画 (Bean Art)",
      category: "手工艺术",
      age_group: "3-5岁",
      materials: ["各色豆子(黄/绿/红/黑)", "白乳胶", "硬纸板"],
      steps: ["在纸板上画轮廓", "涂胶水", "选择不同颜色的豆子进行粘贴装饰"]
    }
  ],
  resources: {
    safety_tips: [
      "生豆子有毒(特别是四季豆/扁豆)，必须煮熟食用。",
      "小班幼儿注意避免误吞生豆子，防止气管堵塞。",
      "对豆类过敏的幼儿需提前排查。"
    ],
    teaching_goals: [
      "感知植物生长奥秘",
      "体验劳动与收获的快乐",
      "了解中国传统饮食文化(豆腐/豆浆)"
    ]
  }
};

// Get all content
router.get('/', (req, res) => {
  res.json(MOCK_DATA);
});

module.exports = router;