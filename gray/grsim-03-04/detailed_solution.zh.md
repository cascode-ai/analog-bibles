# 详细步骤 - grsim-03-04

在图 3.12 所示的电阻负载 NMOS 共源级中，源极接地（$V_{GS} = V_i$，$V_{DS} = V_o$），漏极经负载电阻 $R_D$ 接至电源 $V_{DD}$，输出端开路（$I_o = 0$，故流过 $R_D$ 的电流全部等于漏极电流 $I_D$）。下面采用 $\lambda = 0$ 的平方律模型写出大信号传输特性 $V_o(V_i)$，对其求导得到小信号电压增益 $A_v = dV_o/dV_i$，依次求得线性区边缘、有源区单位增益点与最大增益，最后用 ngspice 直流扫描验证全部结果。

### 第 1 步 — 模型参数与有源区传输特性

记 $k' = \mu_n C_{ox} = 200\ \mu\mathrm{A/V^2}$，过驱动电压 $V_{ov} = V_{GS} - V_t = V_i - V_t$。由 $W = 10\ \mu\mathrm{m}$、$L = 1\ \mu\mathrm{m}$ 得宽长比 $W/L = 10$，故

$$
k'\frac{W}{L} = (200\ \mu\mathrm{A/V^2})(10) = 2\ \mathrm{mA/V^2}。
$$

- 当 $V_i \le V_t = 0.6\ \mathrm{V}$ 时，晶体管截止（$I_D = 0$），因此 $V_o = V_{DD} = 3\ \mathrm{V}$，$A_v = 0$。
- 当 $V_{ov} = V_i - V_t > 0$ 且 $V_{DS} = V_o \ge V_{ov}$ 时，晶体管工作在有源区（饱和区）。由于 $\lambda = 0$，漏极电流为 $I_D = \tfrac{1}{2}k'(W/L)V_{ov}^2$。对 $R_D$ 列 KVL 可得

$$
V_o = V_{DD} - I_D R_D = V_{DD} - \frac{1}{2}k'\frac{W}{L}R_D V_{ov}^2 = 3\ \mathrm{V} - \frac{1}{2}(2\ \mathrm{mA/V^2})(5\ \mathrm{k\Omega})V_{ov}^2 = 3\ \mathrm{V} - (5\ \mathrm{V^{-1}})V_{ov}^2。
$$

因 $\lambda = 0$ 对应输出电阻 $r_o \to \infty$，小信号跨导 $g_m = \partial I_D/\partial V_{GS} = k'(W/L)V_{ov}$，对 $V_o(V_i)$ 关于 $V_i$ 求导得小信号电压增益：

$$
A_v = \frac{dV_o}{dV_i} = -g_m R_D = -k'\frac{W}{L}R_D V_{ov} = -(2\ \mathrm{mA/V^2})(5\ \mathrm{k\Omega})V_{ov} = -(10\ \mathrm{V^{-1}})V_{ov}。
$$

### 第 2 步 — 线性区边缘处的偏置点与增益

有源区与线性区的分界条件为 $V_{DS} = V_{GS} - V_t$，即 $V_o = V_{ov}$。代入第 1 步的有源区 $V_o$ 表达式：

$$
3 - 5V_{ov}^2 = V_{ov} \;\Rightarrow\; 5V_{ov}^2 + V_{ov} - 3 = 0。
$$

解一元二次方程并舍去负根（有源区模型要求 $V_{ov} > 0$）：

$$
V_{ov} = \frac{-1 + \sqrt{1 + 60}}{10} = \frac{\sqrt{61} - 1}{10} \approx 0.6810\ \mathrm{V} \approx 0.681\ \mathrm{V}。
$$

因此，在线性区边缘处：

- $V_i = V_t + V_{ov} = 0.6\ \mathrm{V} + 0.681\ \mathrm{V} \approx 1.281\ \mathrm{V}$，
- $V_o = V_{ov} \approx 0.681\ \mathrm{V}$（对应 $I_D = (V_{DD} - V_o)/R_D \approx 0.464\ \mathrm{mA}$），
- $A_v = -(10\ \mathrm{V^{-1}})(0.6810\ \mathrm{V}) \approx -6.81$。

### 第 3 步 — 有源区内的单位增益点

由于共源级为反相放大器，单位小信号电压增益指 $|A_v| = 1$（即 $A_v = -1$）。代入第 1 步的有源区增益公式：

$$
(10\ \mathrm{V^{-1}})V_{ov} = 1 \;\Rightarrow\; V_{ov} = 0.10\ \mathrm{V}。
$$

代入求得对应偏置电压：

$$
V_i = V_t + V_{ov} = 0.6\ \mathrm{V} + 0.10\ \mathrm{V} = 0.70\ \mathrm{V}, \qquad V_o = 3\ \mathrm{V} - (5\ \mathrm{V^{-1}})(0.10\ \mathrm{V})^2 = 2.95\ \mathrm{V}。
$$

检验有源区条件：$V_o = 2.95\ \mathrm{V} \ge V_{ov} = 0.10\ \mathrm{V}$ 远高于临界值，确证晶体管工作在有源区。（线性区深处 $V_i \approx 1.394\ \mathrm{V}$ 附近存在另一个 $|A_v| = 1$ 的点，但题目限定工作在有源区，故不取该点。）

### 第 4 步 — 最大电压增益

截止区（$V_i < 0.6\ \mathrm{V}$）内 $|A_v| = 0$。有源区（$0.6\ \mathrm{V} < V_i \le 1.281\ \mathrm{V}$）内 $|A_v| = (10\ \mathrm{V^{-1}})V_{ov}$ 随 $V_i$ 线性增大，在线性区边缘达到 $6.81$。

当 $V_i > 1.281\ \mathrm{V}$ 时器件进入线性区（$V_o < V_{ov}$），漏极电流为 $I_D = k'(W/L)(V_{ov}V_o - \tfrac{1}{2}V_o^2)$，由 KVL 得

$$
V_o = V_{DD} - R_D k'\frac{W}{L}\left(V_{ov}V_o - \frac{1}{2}V_o^2\right)。
$$

两边对 $V_i$ 做隐函数求导（注意 $dV_{ov}/dV_i = 1$）：

$$
\frac{dV_o}{dV_i} = -R_D k'\frac{W}{L}\left(V_o + V_{ov}\frac{dV_o}{dV_i} - V_o\frac{dV_o}{dV_i}\right)
\;\Rightarrow\;
A_v = \frac{dV_o}{dV_i} = -\frac{R_D k'(W/L)\,V_o}{1 + R_D k'(W/L)(V_{ov} - V_o)}。
$$

在线性区内 $dV_o/dV_i < 0$，随着 $V_i$ 升高，分子中的 $V_o$ 减小而分母中的 $V_{ov} - V_o > 0$ 增大，因此 $|A_v|$ 随 $V_i$ 升高单调减小。在边界 $V_o = V_{ov}$ 处，有源区与线性区两个公式连续地给出相同的 $A_v = -6.81$。故该级的最大电压增益幅值为

$$
|A_v|_{\max} \approx 6.81 \quad (A_v \approx -6.81) \quad \text{（出现在 } V_i \approx 1.281\ \mathrm{V},\ V_o \approx 0.681\ \mathrm{V}\text{）}。
$$

### 第 5 步 — SPICE 验证

下方 ngspice 网表使用与题设一致的 level-1 平方律 NMOS 模型（`kp=200u`、`vto=0.6`、`lambda=0`、`W=10u`、`L=1u`），以 $1\ \mathrm{mV}$ 步长将 $V_i$ 从 $0$ 扫描至 $3\ \mathrm{V}$，并通过 $V_o$ 的数值导数计算小信号增益 $A_v = dV_o/dV_i$：

```spice
* grsim-03-04 common-source amplifier, dc sweep
VDD vdd 0 3
VI  vi  0 0
RD  vdd vo 5k
M1  vo vi 0 0 nch W=10u L=1u
.model nch nmos level=1 kp=200u vto=0.6 lambda=0
.control
dc VI 0 3 1m
let av = deriv(v(vo))
wrdata out.txt v(vo) av
.endc
.end
```

在 $1.27\ \mathrm{V}$ 至 $1.29\ \mathrm{V}$ 区间再以 $10\ \mu\mathrm{V}$ 步长做细扫描以分辨线性区边缘处的增益尖峰。在线性区校验点 $V_i = 1.5\ \mathrm{V}$（$V_{ov} = 0.9\ \mathrm{V}$）处，由第 4 步线性区 KVL 方程 $5V_o^2 - 10V_o + 3 = 0$ 解得 $V_o = 1 - \sqrt{40}/10 \approx 0.368\ \mathrm{V}$，$A_v \approx -0.581$。

| 工作点 | 手算：$V_i$、$V_o$、$A_v$ | ngspice：$V_i$、$V_o$、$A_v$ |
|---|---|---|
| 单位增益（有源区） | 0.70 V，2.95 V，−1.00 | 0.700 V，2.950 V，−1.000 |
| 线性区边缘 / 最大增益 | 1.281 V，0.681 V，−6.81 | 1.281 V，0.681 V，−6.810 |
| $V_i = 1.0\ \mathrm{V}$（有源区） | 1.00 V，2.20 V，−4.00 | 1.000 V，2.200 V，−4.000 |
| $V_i = 1.5\ \mathrm{V}$（线性区） | 1.50 V，0.368 V，−0.58 | 1.500 V，0.368 V，−0.58 |

![共源放大器传输曲线 Vo(Vi) 与小信号增益幅值 −Av，标出单位增益点与线性区边缘](/q/grsim-03-04/solution-transfer.zh.svg)

传输曲线在 $V_i < 0.6\ \mathrm{V}$ 时平坦保持在 $3\ \mathrm{V}$，进入有源区后按抛物线下降并于 $V_i = 0.70\ \mathrm{V}$ 处斜率为 $-1$，在线性区边缘（$V_i \approx 1.281\ \mathrm{V}$、$V_o \approx 0.681\ \mathrm{V}$）处最陡（$A_v \approx -6.81$），进入线性区后逐渐变平。在 $\lambda = 0$ 且无侧向扩散（`LD`）条件下，level-1 SPICE 扫描与解析平方律结果在扫描分辨率内完全一致。
