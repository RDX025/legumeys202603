import React, { useState } from 'react';

const SproutGame = () => {
  const [stage, setStage] = useState(0);
  const stages = ['种子', '发芽', '幼苗', '开花', '结荚'];

  const nextStage = () => {
    if (stage < stages.length - 1) setStage(stage + 1);
  };

  return (
    <div>
      <h3>豆类发芽模拟游戏</h3>
      <p>当前阶段: {stages[stage]}</p>
      <button onClick={nextStage}>浇水生长</button>
      <p>提示：每天浇水，帮助豆子成长！</p>
    </div>
  );
};

export default SproutGame;