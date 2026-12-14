# 参考答案 - G019

## 参考答案

$V_{SB} = 0$ 时 $V_t = V_{t0} = 0.6\,\mathrm{V}$，$k'(W/L) = (194\,\mu\mathrm{A/V^2})(10) = 1.94\,\mathrm{mA/V^2}$。采用平方律模型并在三极管区（线性区，$V_{DS} < V_{ov}$）与有源区（饱和区，$V_{DS} \ge V_{ov}$，其中 $V_{ov} = V_{GS} - V_t$）均连续计入沟道长度调制因子 $(1+\lambda V_{DS})$：

- $V_{GS} = 0.5\,\mathrm{V}$：低于 $V_t$，对所有 $V_{DS}$ 均有 $I_D = 0$（曲线与横轴重合）。
- $V_{GS} = 1.5\,\mathrm{V}$（$V_{ov} = 0.9\,\mathrm{V}$）：$V_{DS} < 0.9\,\mathrm{V}$ 时处于线性区，初始斜率为 $k'(W/L)V_{ov} = 1.75\,\mathrm{mS}$（$R_{on} \approx 573\,\Omega$）；$V_{DS} \ge 0.9\,\mathrm{V}$ 时处于有源区，$I_D = \tfrac{1}{2}k'(W/L)V_{ov}^2(1+\lambda V_{DS}) = 0.786\,\mathrm{mA}\,(1+0.024V_{DS})$，由 $0.9\,\mathrm{V}$ 处的 $0.803\,\mathrm{mA}$ 缓慢上升至 $3\,\mathrm{V}$ 处的 $0.842\,\mathrm{mA}$（斜率 $\approx 18.9\,\mu\mathrm{A/V}$，$r_o \approx 53\,\mathrm{k\Omega}$）。
- $V_{GS} = 3\,\mathrm{V}$（$V_{ov} = 2.4\,\mathrm{V}$）：$V_{DS} < 2.4\,\mathrm{V}$ 时处于线性区（初始斜率 $4.66\,\mathrm{mS}$）；$V_{DS} \ge 2.4\,\mathrm{V}$ 时处于有源区，$I_D = 5.59\,\mathrm{mA}\,(1+0.024V_{DS})$，由 $2.4\,\mathrm{V}$ 处的 $5.91\,\mathrm{mA}$ 上升至 $3\,\mathrm{V}$ 处的 $5.99\,\mathrm{mA}$。
- 线性区/有源区边界：$I_D = \tfrac{1}{2}k'(W/L)V_{DS}^2(1+\lambda V_{DS}) = 0.97\,\mathrm{mA/V^2}\cdot V_{DS}^2(1+0.024V_{DS})$。（若仅在有源区乘以 $1+\lambda V_{DS}$，线性区电流低 2–6% 并在 $V_{DS}=V_{ov}$ 处存在小台阶；两种约定均可。）

| $V_{GS}$ (V) | $V_{ov}$ (V) | 初始斜率 (mS) | $V_{DS}=V_{ov}$ 处 $I_D$ (mA) | $V_{DS}=3\,\mathrm{V}$ 处 $I_D$ (mA) |
|---:|---:|---:|---:|---:|
| 0.5 | —（截止） | 0 | 0 | 0 |
| 1.5 | 0.9 | 1.75 | 0.803（不计 $\lambda$ 时 0.786） | 0.842 |
| 3.0 | 2.4 | 4.66 | 5.91（不计 $\lambda$ 时 5.59） | 5.99 |

![VGS = 0.5、1.5 和 3 V 时的 NMOS ID–VDS 特性曲线及饱和边界](/q/G019/solution-curves.zh.svg)

## 评分说明

- +2：$V_{GS} = 0.5\,\mathrm{V}$ 时电流为零；线性区至有源区的转折点位于 $V_{DS} = 0.9\,\mathrm{V}$ 与 $2.4\,\mathrm{V}$；有源区电流约 $0.79$–$0.84\,\mathrm{mA}$ 与 $5.6$–$6.0\,\mathrm{mA}$ 且带有由 $\lambda$ 产生的微小正斜率；线性区抛物线形状正确。
- +1：除一处数值疏漏外其余均正确，或忽略 $\lambda$（画成平坦的 $0.786\,\mathrm{mA}$ 与 $5.59\,\mathrm{mA}$）且已明确说明。
- 0：两条导通曲线中有一条错误（例如将 3 V 曲线画成在 $0.9\,\mathrm{V}$ 处饱和），或未给出电流数值。
- −2（当作确定结果断言时）：$V_{GS} = 0.5\,\mathrm{V}$ 时给出非零电流、将饱和边界错放在 $V_{DS} = V_{GS}$ 而非 $V_{GS}-V_t$、漏掉因子 $1/2$（导致电流加倍），或声称 3 V 曲线在整个扫描范围内均处于饱和区。
