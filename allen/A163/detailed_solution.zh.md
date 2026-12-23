# 详细步骤 - A163

先将共模反馈（common-mode feedback，CMFB）视为理想，即无论输入共模如何，它都保持 $v_3=v_4=V_{CM}$；求信号通路 M1–M5 中某个器件退出饱和时的输入电平。下限来自尾电流管 M5，上限来自 M1（其漏极不再跟随二极管负载，而是固定在 $V_{CM}$）。然后令 $V_{SS}=0$ 并减小 $V_{DD}$，直到 $0\ldots V_{DD}$ 内的范围闭合。最后再核查同时要求图中共模反馈器件保持饱和时引入的附加约束。分析中忽略体效应与沟道长度调制效应。

### 第 1 步 — 最小输入共模电压

当 $v_1=v_2=V_{IC}$ 时，M1 和 M2 的公共源极位于 $V_S=V_{IC}-V_{GS1}$，即 M5 的漏极。只要 $V_{DS5}\ge V_{DS5}(\mathrm{sat})$，即 $V_S\ge V_{SS}+V_{DS5}(\mathrm{sat})$，M5 就处于饱和。M1 在饱和区流过一半尾电流，$V_{GS1}=V_{T1}+V_{DS1}(\mathrm{sat})$，因此

$$
V_{IC}(\min)=V_{SS}+V_{DS5}(\mathrm{sat})+V_{GS1}=V_{SS}+V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat}).
$$

取 $V_{SS}=0$ 时，上式化简为 $V_{IC}(\min)=V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})$。当 $V_{IC}$ 降低至该下限时，$V_S$ 随之下降而 $v_3=v_4=V_{CM}$ 保持不变，故 $V_{DS1}$ 增大，M1–M4 均保持在饱和区。

### 第 2 步 — 最大输入共模电压

只要 $V_{DS1}\ge V_{GS1}-V_{T1}$，即 $V_{G1}\le V_{D1}+V_{T1}$，M1 就保持饱和。M1 的漏极就是输出 $v_3$，共模反馈使其保持在 $V_{CM}$，与 $V_{IC}$ 无关：

$$
V_{IC}(\max)=v_3+V_{T1}=V_{CM}+V_{T1}.
$$

只有 $V_{CM}\le V_{DD}-V_{SD3}(\mathrm{sat})$ 时负载 M3、M4 才饱和，因此其最大可能值为 $V_{DD}-V_{SD3}(\mathrm{sat})+V_{T1}$。通常 $V_{T1}>V_{SD3}(\mathrm{sat})$，该值超过 $V_{DD}$；限制在电源范围内，

$$
V_{IC}(\max)=\min(V_{DD},\,V_{CM}+V_{T1}),
$$

只要 $V_{CM}\ge V_{DD}-V_{T1}$，它就等于 $V_{DD}$。与二极管负载级或电流镜负载级不同，上限不会因负载的 $V_{SG}$ 而降低。

### 第 3 步 — 范围为零时的最小电源电压

令 $V_{SS}=0$，在 $0\ldots V_{DD}$ 内，输入共模范围为 $[V_{IC}(\min),\ V_{IC}(\max)]$。当下限与可达到的最高上限 $\min[V_{DD},\ V_{DD}-V_{SD3}(\mathrm{sat})+V_{T1}]$ 相遇时，宽度降为零：

$$
V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})=V_{DD}-\max[0,\ V_{SD3}(\mathrm{sat})-V_{T1}],
$$

$$
V_{DD}(\min)=V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})+\max[V_{T1},\ V_{SD3}(\mathrm{sat})].
$$

对通常情形 $V_{T1}\ge V_{SD3}(\mathrm{sat})$，

$$
V_{DD}(\min)=V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})\approx V_T+2V_{DS}(\mathrm{sat}).
$$

此时 $V_{IC}=V_{DD}$，且 $V_{CM}$ 必须位于窗口 $V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})\le V_{CM}\le V_{DD}-V_{SD3}(\mathrm{sat})$ 内（最低输入时 M1 饱和，且 M3 饱和）。该窗口非空的条件正是 $V_{T1}\ge V_{SD3}(\mathrm{sat})$，这就是一般形式中含 max 的原因。

### 第 4 步 — 共模反馈器件的影响

以上结果把“所有晶体管”理解为 M1–M5，并假设共模反馈理想。若还要求图中的共模反馈晶体管保持饱和（取 $V_{SS}=0$），二极管连接的 MB、MC3 和 MC4 只要导通即自动处于饱和区（$V_{DS}=V_{GS}$ 或 $V_{SD}=V_{SG}$）。在对称直流平衡下，$R_{CM1}, R_{CM2}$ 中无直流电流，MC1 与 MC2 的栅极均处于 $V_{CM}$：

- **尾电流管 MC5**：MC1 和 MC2 的公共源极电位为 $V_{CM}-V_{GSC1}=V_{CM}-V_{TC1}-V_{DSC1}(\mathrm{sat})$，必须不低于 $V_{DSC5}(\mathrm{sat})$，得
  $$
  V_{CM}\ge V_{TC1}+V_{DSC1}(\mathrm{sat})+V_{DSC5}(\mathrm{sat}).
  $$
- **差分对 MC1（以及对称的 MC2）**：二极管连接的 MC3 将漏极电位固定在 $V_{D,MC1}=V_{DD}-V_{SG,MC3}=V_{DD}-|V_{TP}|-V_{SDC3}(\mathrm{sat})$（当 M3 与 MC3 具有相同 $|V_{TP}|$ 时，$V_{SDC3}(\mathrm{sat})=V_{SD3}(\mathrm{sat})$）。MC1 饱和（$V_{G,MC1}\le V_{D,MC1}+V_{TC1}$）要求
  $$
  V_{CM}\le V_{DD}-|V_{TP}|-V_{SDC3}(\mathrm{sat})+V_{TC1}.
  $$

将来自 M1、M3、MC5 和 MC1 的 $V_{CM}$ 上下限与电源轨条件 $V_{IC}(\min)\le V_{DD}$ 联立，得存在电源轨内工作点的最小电源电压为

$$
V_{DD}(\min)=\max\Big\{V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat}),\ \max\big[V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat}),\,V_{TC1}+V_{DSC1}(\mathrm{sat})+V_{DSC5}(\mathrm{sat})\big]+\max\big[V_{SD3}(\mathrm{sat}),\,|V_{TP}|+V_{SDC3}(\mathrm{sat})-V_{TC1}\big]\Big\}.
$$

若阈值匹配（$V_{T1}=V_{TC1}=|V_{TP}|=V_T\ge V_{DS}(\mathrm{sat})$）且饱和电压相等，上式化简为 $V_{DD}(\min)=V_T+3V_{DS}(\mathrm{sat})$，并将 $V_{CM}$ 钉在 $V_T+2V_{DS}(\mathrm{sat})$。在该电源电压下，$V_{IC}(\min)=V_T+2V_{DS}(\mathrm{sat})$，而 $V_{IC}(\max)=\min(V_{DD},\,V_{CM}+V_T)=V_{DD}=V_T+3V_{DS}(\mathrm{sat})$，故电源轨内的输入范围已为 $V_{SD3}(\mathrm{sat})$ 宽而非零（低于此电源电压则不存在使共模反馈管全部饱和的 $V_{CM}$）。因此，范围为零的电源电压 $V_T+2V_{DS}(\mathrm{sat})$ 由第 3 步中的信号通路单独决定。
