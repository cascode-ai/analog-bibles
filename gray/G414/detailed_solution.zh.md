# 详细步骤 - G414

[图 1] 所示全差分电流镜运放的每个输出节点仅由对应输入管漏极电流的镜像（$M_6$ 驱动 $V_{o1}$，$M_8$ 驱动 $V_{o2}$）供电，并由 NMOS 电流源（$M_7$ 或 $M_9$）作为下拉负载；两路输出之间除了通过输入对的公共尾节点外没有任何信号通路。下面先校验直流工作区并求小信号参数，再用差模（DM）与共模（CM）半电路求 $a_{dm}$、$a_{cm}$、$R_{od}$、$R_{oc}$，最后给出 [图 2] 戴维南网络中各元件的数值。

### 第 1 步 — 静态工作区、偏置电流与小信号参数

在静态工作点 $V_{ic} = 0\ \mathrm{V}$、$V_{DD} = V_{SS} = 1.65\ \mathrm{V}$、$V_{tn} = -V_{tp} = 0.6\ \mathrm{V}$、$|V_{ov}| = 0.2\ \mathrm{V}$、$\gamma = 0$（无体效应，所有器件 $g_{mb} = 0$）条件下：

- 匹配的 NMOS 输入对 $M_1$–$M_2$ 有 $V_{GS1} = V_{GS2} = V_{tn} + V_{ov1} = 0.6\ \mathrm{V} + 0.2\ \mathrm{V} = 0.8\ \mathrm{V}$，公共尾节点电位 $V_{S1,2} = V_{ic} - V_{GS1} = -0.8\ \mathrm{V}$。于是 $V_{DS5} = V_{S1,2} - (-V_{SS}) = -0.8\ \mathrm{V} - (-1.65\ \mathrm{V}) = 0.85\ \mathrm{V} > V_{ov5} = 0.2\ \mathrm{V}$，$M_5$ 工作在饱和区。
- 二极管连接的 PMOS 负载 $M_3$、$M_4$ 有 $V_{SG3} = V_{SG4} = |V_{tp}| + |V_{ov3}| = 0.8\ \mathrm{V}$，漏/栅电位 $V_{D3} = V_{D4} = V_{DD} - 0.8\ \mathrm{V} = +0.85\ \mathrm{V}$。于是 $V_{DS1} = V_{DS2} = 0.85\ \mathrm{V} - (-0.8\ \mathrm{V}) = 1.65\ \mathrm{V} > V_{ov1} = 0.2\ \mathrm{V}$，$M_1$–$M_4$ 均在饱和区。
- 当静态输出偏置在线性放大区内（$-V_{SS} + V_{ov7} = -1.45\ \mathrm{V} \le V_{o1}, V_{o2} \le V_{DD} - |V_{ov6}| = +1.45\ \mathrm{V}$）时，输出管 $M_6$–$M_9$ 也均工作在饱和区。

由对称性，$M_1$ 与 $M_2$ 平分 $I_{D5} = 200\ \mu\mathrm{A}$，得 $I_{D1} = I_{D2} = |I_{D3}| = |I_{D4}| = 100\ \mu\mathrm{A}$。因 $M_3, M_4, M_6, M_8$ 完全相同（1:1 电流镜），$|I_{D6}| = |I_{D8}| = 100\ \mu\mathrm{A}$，平衡时 $M_7$ 和 $M_9$ 吸收相等电流 $I_{D7} = I_{D9} = 100\ \mu\mathrm{A}$。利用平方律公式 $g_m = 2|I_D|/|V_{ov}|$ 与 $r_o = |V_A|/|I_D|$（$V_{An} = 10\ \mathrm{V}$，$|V_{Ap}| = 20\ \mathrm{V}$）：

| 器件 | $|I_D|$ | $g_m$ | $r_o$ |
|---|---|---|---|
| $M_1$、$M_2$（NMOS） | $100\ \mu\mathrm{A}$ | $1\ \mathrm{mA/V}$ | $100\ \mathrm{k\Omega}$ |
| $M_3$、$M_4$、$M_6$、$M_8$（PMOS） | $100\ \mu\mathrm{A}$ | $1\ \mathrm{mA/V}$ | $200\ \mathrm{k\Omega}$ |
| $M_7$、$M_9$（NMOS） | $100\ \mu\mathrm{A}$ | — | $100\ \mathrm{k\Omega}$ |
| $M_5$（NMOS） | $200\ \mu\mathrm{A}$ | — | $50\ \mathrm{k\Omega}$（$r_{o5h} = 2r_{o5} = 100\ \mathrm{k\Omega}$） |

偏置栅压 $V_{B2}$ 交流接地，每个输出节点对交流地的电阻为

$$
R = r_{o6}\parallel r_{o7} = r_{o8}\parallel r_{o9} = 200\ \mathrm{k\Omega}\parallel 100\ \mathrm{k\Omega} = \frac{200}{3}\ \mathrm{k\Omega} \approx 66.7\ \mathrm{k\Omega}.
$$

### 第 2 步 — 差模增益 $a_{dm}$

施加纯差模输入 $v_{i1} = +v_{id}/2$、$v_{i2} = -v_{id}/2$（$v_{ic} = 0$），且输出开路（$i_{o1} = i_{o2} = 0$）。由对称性，公共尾节点 $V_{S1,2}$ 为交流地。

- **理想电流镜近似**（忽略低阻二极管节点处的 $r_{o1}$ 和 $r_{o3}$）：
  $M_1$ 从二极管连接的 $M_3$ 抽取 $i_{d1} = g_{m1}v_{id}/2$（使 $I_{SD3}$ 增大）；$M_8$ 以 1:1 复制该电流并将 $+g_{m1}v_{id}/2$ 推入 $V_{o2}$，使 $v_{o2}$ 升高。对称地，$M_2$ 从 $M_4$ 抽取 $-g_{m1}v_{id}/2$，由 $M_6$ 镜像到 $V_{o1}$，使 $v_{o1}$ 降低。两路输出电流分别流过 $R = r_{o6}\parallel r_{o7}$：

  $$
  v_{o1} = -g_{m1}\frac{v_{id}}{2}R, \qquad v_{o2} = +g_{m1}\frac{v_{id}}{2}R.
  $$

  对照 $v_{o1} = a_{dm}v_{id}/2$、$v_{o2} = -a_{dm}v_{id}/2$ 得

  $$
  a_{dm} = -g_{m1}(r_{o6}\parallel r_{o7}) = -(1\ \mathrm{mA/V})\left(\frac{200}{3}\ \mathrm{k\Omega}\right) = -\frac{200}{3} \approx -66.7.
  $$

- **精确小信号计算**（计入镜像节点处有限的 $r_{o1}$ 与 $r_{o3}$）：
  在 $M_1$、$M_3$ 漏极节点写 KCL（$v_{s1,2} = 0$），该节点总小信号电阻为

  $$
  R_{d3} = r_{o1}\parallel r_{o3}\parallel \frac{1}{g_{m3}} = 100\ \mathrm{k\Omega}\parallel 200\ \mathrm{k\Omega}\parallel 1\ \mathrm{k\Omega} = \frac{200}{203}\ \mathrm{k\Omega} \approx 985.2\ \Omega.
  $$

  因此 $v_{d3} = -g_{m1}R_{d3}(v_{id}/2)$、$v_{d4} = +g_{m1}R_{d3}(v_{id}/2)$。输出管 $M_6$ 将 $v_{d4}$ 转换为诺顿输出电流 $-g_{m6}v_{d4}$ 注入 $R = r_{o6}\parallel r_{o7}$（$M_8$ 以 $-g_{m8}v_{d3}$ 驱动 $V_{o2}$），故

  $$
  a_{dm} = -g_{m1}g_{m6}\left(r_{o1}\parallel r_{o3}\parallel \frac{1}{g_{m3}}\right)(r_{o6}\parallel r_{o7}) = -(1\ \mathrm{mA/V})(1\ \mathrm{mA/V})\left(\frac{200}{203}\ \mathrm{k\Omega}\right)\left(\frac{200}{3}\ \mathrm{k\Omega}\right) = -\frac{40000}{609} \approx -65.7.
  $$

  等价地看，二极管节点电阻 $R_{\mathrm{diode}} = (1/g_{m3})\parallel r_{o3} = 995.0\ \Omega$ 将 $M_1$ 约 $R_{\mathrm{diode}}/(r_{o1} + R_{\mathrm{diode}}) \approx 0.99\%$ 的电流分流到 $r_{o1}$，电流镜只传递二极管电流的 $\alpha_m = g_{m6}/(g_{m3} + 1/r_{o3}) = 200/201 \approx 0.9950$，两项相乘使 $|a_{dm}|$ 变为原来的 $(201/203)(200/201) = 200/203 \approx 0.9852$，由 $66.7$ 降至 $65.7$。

### 第 3 步 — 共模增益 $a_{cm}$

施加纯共模输入 $v_{i1} = v_{i2} = v_{ic}$（$v_{id} = 0$），且输出开路。由对称性可将电路拆为两个相同的共模半电路，尾电阻 $r_{o5}$ 拆为两条并联的 $r_{o5h} = 2r_{o5} = 100\ \mathrm{k\Omega}$，对 $M_1$ 和 $M_2$ 构成源极负反馈（因 $\gamma = 0$，体效应跨导 $g_{mb1} = 0$）。

- **常规手算近似**（忽略源极负反馈级中的 $r_{o1}$，并按理想 1:1 镜像处理）：
  每个输入管的源极负反馈跨导为

  $$
  G_{m,\mathrm{cm}} \approx \frac{g_{m1}}{1 + g_{m1}r_{o5h}} = \frac{1\ \mathrm{mA/V}}{1 + (1\ \mathrm{mA/V})(100\ \mathrm{k\Omega})} = \frac{1}{101}\ \mathrm{mA/V} \approx 9.90\ \mu\mathrm{A/V}.
  $$

  $v_{ic}$ 升高时 $I_{D1}$ 和 $I_{D2}$ 都增大，使 $M_3$/$M_4$ 栅压降低，PMOS 镜像输出管 $M_6$/$M_8$ 向 $V_{o1}$ 和 $V_{o2}$ 注入更大电流，因此两个输出电位都升高（$a_{cm} > 0$）：

  $$
  a_{cm} \approx +G_{m,\mathrm{cm}}R = +\left(\frac{1}{101}\ \mathrm{mA/V}\right)\left(\frac{200}{3}\ \mathrm{k\Omega}\right) = +\frac{200}{303} \approx +0.660
  $$

  （若进一步近似 $G_{m,\mathrm{cm}} \approx 1/r_{o5h} = 10\ \mu\mathrm{A/V}$，则得 $a_{cm} \approx +0.667$）。

- **精确小信号计算**（计入有限的 $r_{o1}$ 与 $r_{o3}$）：
  在共模半电路中，$M_1$ 源极接 $r_{o5h}$，漏极负载为 $R_{\mathrm{diode}} = (1/g_{m3})\parallel r_{o3} = 200/201\ \mathrm{k\Omega} \approx 995.0\ \Omega$。由 $i_{d1} = g_{m1}(v_{ic} - v_s) + (v_{d3} - v_s)/r_{o1}$ 及 $v_s = i_{d1}r_{o5h}$、$v_{d3} = -i_{d1}R_{\mathrm{diode}}$，可得每伏 $v_{ic}$ 产生的精确漏极电流：

  $$
  \frac{i_{d1}}{v_{ic}} = \frac{g_{m1}}{1 + g_{m1}r_{o5h} + \dfrac{r_{o5h} + R_{\mathrm{diode}}}{r_{o1}}}
  = \frac{1\ \mathrm{mA/V}}{1 + 100 + \dfrac{100\ \mathrm{k\Omega} + 0.995\ \mathrm{k\Omega}}{100\ \mathrm{k\Omega}}}
  = \frac{1\ \mathrm{mA/V}}{102.01} \approx 9.803\ \mu\mathrm{A/V}.
  $$

  需要注意，源极负反馈将从 $M_1$ 漏极看入的输出电阻抬高至 $r_{o1} + r_{o5h} + g_{m1}r_{o1}r_{o5h} = 10.2\ \mathrm{M\Omega} \gg R_{\mathrm{diode}}$，因此二极管节点负载项 $R_{\mathrm{diode}}/r_{o1} \approx 0.01$ 对 $i_{d1}/v_{ic}$ 的影响仅有 $0.01\%$；从 $9.90\ \mu\mathrm{A/V}$ 降至 $9.80\ \mu\mathrm{A/V}$ 的约 $1\%$ 变化实际上来自有限 $r_{o1}$ 引入的负反馈项 $r_{o5h}/r_{o1} = 1$。再乘以电流镜传输系数 $\alpha_m = g_{m6}/(g_{m3} + 1/r_{o3}) = 200/201 \approx 0.9950$，即得精确的共模输出跨导与增益：

  $$
  G_{m,\mathrm{cm}} = \alpha_m\frac{i_{d1}}{v_{ic}} = \left(\frac{200}{201}\right)(9.803\ \mu\mathrm{A/V}) = \frac{25}{2563}\ \mathrm{mA/V} \approx 9.754\ \mu\mathrm{A/V},
  $$

  $$
  a_{cm} = +G_{m,\mathrm{cm}}R = +\left(\frac{25}{2563}\ \mathrm{mA/V}\right)\left(\frac{200}{3}\ \mathrm{k\Omega}\right) = +\frac{5000}{7689} \approx +0.650.
  $$

### 第 4 步 — 输出电阻 $R_{od}$ 与 $R_{oc}$

令 $v_{i1} = v_{i2} = 0$（即 $v_{id} = v_{ic} = 0$）。此时 $M_6$、$M_7$、$M_8$、$M_9$ 的栅极均固定在交流地，且 $V_{o1}$、$V_{o2}$ 没有任何路径反馈回输入级或镜像节点，因此两输出端口完全相互独立：

$$
v_{o1} = R\,i_{o1}, \qquad v_{o2} = R\,i_{o2},
$$

其中 $R = r_{o6}\parallel r_{o7} = 200/3\ \mathrm{k\Omega} \approx 66.7\ \mathrm{k\Omega}$。代入 $i_{o1} = i_{oc} + i_{od}$、$i_{o2} = i_{oc} - i_{od}$：

$$
v_{o1} = R\,i_{od} + R\,i_{oc}, \qquad v_{o2} = -R\,i_{od} + R\,i_{oc}.
$$

与端口模型方程 $v_{o1} = (R_{od}/2)i_{od} + R_{oc}i_{oc}$、$v_{o2} = -(R_{od}/2)i_{od} + R_{oc}i_{oc}$ 逐项对比（等价于分别施加差模测试电流 $i_{o1} = -i_{o2} = i_{od}$ 与共模测试电流 $i_{o1} = i_{o2} = i_{oc}$）：

$$
\frac{R_{od}}{2} = R \implies R_{od} = 2R = \frac{400}{3}\ \mathrm{k\Omega} \approx 133\ \mathrm{k\Omega}, \qquad R_{oc} = R = \frac{200}{3}\ \mathrm{k\Omega} \approx 66.7\ \mathrm{k\Omega}.
$$

作为自洽校验，向端口模型注入单端测试电流 $i_{o1} = i$、$i_{o2} = 0$（即 $i_{od} = i_{oc} = i/2$）得

$$
v_{o1} = \left(\frac{R_{od}}{4} + \frac{R_{oc}}{2}\right)i = R\,i, \qquad v_{o2} = \left(\frac{R_{oc}}{2} - \frac{R_{od}}{4}\right)i = 0,
$$

验证了两输出之间不存在交叉耦合。

### 第 5 步 — [图 2] 端口模型的元件值

在 [图 2] 中心节点写 KCL 可验证并联支路电流为 $i_{o1} + i_{o2} = 2i_{oc}$，精确还原题目给定的端口方程。汇总各参数与 [图 2] 元件值如下：

| 物理量 / [图 2] 元件 | 理想镜像 / 忽略 $r_{o1}$ 近似值 | 精确小信号值 |
|---|---|---|
| $a_{dm}$ | $-66.7$ | $-65.7$ |
| $a_{cm}$ | $+0.660$（取 $G_{m,\mathrm{cm}} \approx 1/r_{o5h}$ 时为 $+0.667$） | $+0.650$ |
| $R_{od}$ | $133\ \mathrm{k\Omega}$（$133.3\ \mathrm{k\Omega}$） | $133\ \mathrm{k\Omega}$（$133.3\ \mathrm{k\Omega}$） |
| $R_{oc}$ | $66.7\ \mathrm{k\Omega}$ | $66.7\ \mathrm{k\Omega}$ |
| 串联电阻 $R_{od}/2$（左、右各一） | 各 $66.7\ \mathrm{k\Omega}$ | 各 $66.7\ \mathrm{k\Omega}$ |
| 串联受控源 $a_{dm}v_{id}/2$（左、右各一） | 各 $-33.3\,v_{id}$ | 各 $-32.8\,v_{id}$ |
| 并联支路电阻 $R_{oc}/2 - R_{od}/4$ | $33.3\ \mathrm{k\Omega} - 33.3\ \mathrm{k\Omega} = 0\ \Omega$ | $33.3\ \mathrm{k\Omega} - 33.3\ \mathrm{k\Omega} = 0\ \Omega$ |
| 并联支路受控源 $a_{cm}v_{ic}$ | $+0.660\,v_{ic}$ | $+0.650\,v_{ic}$ |

并联支路电阻恒为零，是因为两路输出相互独立：每个输出端单独对地都是 $R = 66.7\ \mathrm{k\Omega}$，因此共模测试电流与差模测试电流在单端看到的电阻完全相同。
