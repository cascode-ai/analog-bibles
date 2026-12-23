# 详细步骤 - A128

[图 1] 中的六个电路均为共源反相放大级，其小信号电压增益等于负的输入跨导除以输出端总电导：

$$
A_v = -\frac{g_{m,\text{in}}}{G_{\text{out}}}, \qquad |A_v| = \frac{g_{m,\text{in}}}{G_{\text{out}}}.
$$

无需大量计算，依靠两个物理事实即可对六个电路排序：

1. **负载连接方式（二极管连接 vs. 电流源）：** 对于二极管连接的负载管（栅极与漏极短接），输出电压 $v_{\text{out}}$ 直接调制负载管的 $v_{gs}$（$|v_{gs}| = |v_{\text{out}}|$），因此负载管向 $G_{\text{out}}$ 引入跨导量级的大电导（$g_m + g_{ds}$；当源极接 $v_{\text{out}}$ 时因体效应为 $g_m + g_{mbs} + g_{ds}$）。对于电流源负载，负载管的栅极（接直流偏置）与源极（接 $V_{DD}$ 或地）均处于交流地，仅漏极接 $v_{\text{out}}$，故 $v_{gs} = v_{bs} = 0$，负载管仅贡献很小的输出电导 $g_{ds}$。
2. **输入管类型：** 在 $W/L$ 和直流偏置电流 $I$ 相同时，由于 $K'_N = 2K'_P$，n 沟道器件的跨导更大。

### 第 1 步 — 共同的小信号器件参数

采用饱和区一阶小信号关系 $g_m \approx \sqrt{2K'(W/L)I}$ 与 $g_{ds} \approx \lambda I$，在 $W/L$ 和直流偏置电流 $I$ 相同、$K'_N = 2K'_P$ 且 $\lambda_N = \lambda_P = \lambda$ 的条件下：

$$
g_{mN} = \sqrt{2}\,g_{mP}, \qquad g_{dsN} = g_{dsP} \approx \lambda I \ll g_m.
$$

六个电路中，输入管的源极与衬底均接同一电源轨（n 沟道管 M1 接地，p 沟道管 M2 接 $V_{DD}$），因此输入管无体效应（$v_{bs,\text{in}} = 0$），且向 $G_{\text{out}}$ 贡献自身输出电导 $g_{ds,\text{in}} \approx \lambda I$。

### 第 2 步 — 各负载的输出电导

对照 [图 1]（n 沟道衬底接地，p 沟道衬底接 $V_{DD}$）：

- **电路 1：** n 沟道输入管 M1；二极管连接的 n 沟道负载管 M2，栅极和漏极接 $V_{DD}$（交流地），源极接 $v_{\text{out}}$。因 $v_{gs2} = v_{bs2} = v_{ds2} = -v_{\text{out}}$，M2 对输出端的等效电导为 $G_{\text{load},1} = g_{mN} + g_{mbsN} + g_{dsN}$。
- **电路 2：** p 沟道输入管 M2；二极管连接的 p 沟道负载管 M1，栅极和漏极接地（交流地），源极接 $v_{\text{out}}$。因 $v_{sg1} = v_{sb1} = v_{sd1} = v_{\text{out}}$，M1 对输出端的等效电导为 $G_{\text{load},2} = g_{mP} + g_{mbsP} + g_{dsP}$。
- **电路 3：** n 沟道输入管 M1；二极管连接的 p 沟道负载管 M2，源极和衬底接 $V_{DD}$，栅极和漏极短接至 $v_{\text{out}}$。因 $v_{sg2} = v_{sd2} = -v_{\text{out}}$ 且 $v_{sb2} = 0$（无体效应），M2 对输出端的等效电导为 $G_{\text{load},3} = g_{mP} + g_{dsP}$。
- **电路 4：** p 沟道输入管 M2；二极管连接的 n 沟道负载管 M1，源极和衬底接地，栅极和漏极短接至 $v_{\text{out}}$。因 $v_{gs1} = v_{ds1} = v_{\text{out}}$ 且 $v_{bs1} = 0$（无体效应），M1 对输出端的等效电导为 $G_{\text{load},4} = g_{mN} + g_{dsN}$。
- **电路 5：** n 沟道输入管 M1；p 沟道电流源负载管 M2，源极和衬底接 $V_{DD}$，栅极固定在直流偏置 $V_{BP}$（交流地），漏极接 $v_{\text{out}}$。因 $v_{sg2} = v_{sb2} = 0$ 且 $v_{sd2} = -v_{\text{out}}$，M2 仅贡献 $G_{\text{load},5} = g_{dsP}$。
- **电路 6：** p 沟道输入管 M2；n 沟道电流源负载管 M1，源极和衬底接地，栅极固定在直流偏置 $V_{BN}$（交流地），漏极接 $v_{\text{out}}$。因 $v_{gs1} = v_{bs1} = 0$ 且 $v_{ds1} = v_{\text{out}}$，M1 仅贡献 $G_{\text{load},6} = g_{dsN}$。

### 第 3 步 — 各电路的小信号电压增益

将 $G_{\text{out}} = G_{\text{load}} + g_{ds,\text{in}}$ 与 $g_{ds1} + g_{ds2} \approx 2\lambda I$ 代入，并记 $\eta = g_{mbs}/g_m$：

| 电路 | 输入管 | 负载 | $\lvert A_v\rvert = g_{m,\text{in}}/G_{\text{out}}$ | 近似 $\lvert A_v\rvert$（$g_m \gg \lambda I$） |
|---|---|---|---|---|
| 1 | n（M1） | n 二极管（源极接 $v_{\text{out}}$） | $g_{mN}/(g_{mN}+g_{mbsN}+2\lambda I)$ | $\approx 1/(1+\eta_N) < 1$ |
| 2 | p（M2） | p 二极管（源极接 $v_{\text{out}}$） | $g_{mP}/(g_{mP}+g_{mbsP}+2\lambda I)$ | $\approx 1/(1+\eta_P) < 1$ |
| 3 | n（M1） | p 二极管（漏极接 $v_{\text{out}}$） | $g_{mN}/(g_{mP}+2\lambda I)$ | $\approx \sqrt{2} \approx 1.41$ |
| 4 | p（M2） | n 二极管（漏极接 $v_{\text{out}}$） | $g_{mP}/(g_{mN}+2\lambda I)$ | $\approx 1/\sqrt{2} \approx 0.71$ |
| 5 | n（M1） | p 电流源 | $g_{mN}/(2\lambda I)$ | $\gg 1$ |
| 6 | p（M2） | n 电流源 | $g_{mP}/(2\lambda I)$ | $\gg 1$ |

由于六个电路均为反相级，带符号的小信号电压增益均为 $A_v = -|A_v|$。

### 第 4 步 — 最大小信号增益

只有电路 5 和 6 采用电流源负载，其输出电导 $G_{\text{out}} = g_{ds1} + g_{ds2} \approx 2\lambda I$，通常比电路 1–4 中 $g_m$ 量级的输出电导低一到两个数量级。因此，$|A_{v5}|$ 与 $|A_{v6}|$ 远大于其余四个在 1 量级的电路。

在电路 5 和 6 之间，两者的输出电导同为 $G_{\text{out}} = g_{dsN} + g_{dsP} \approx 2\lambda I$，增益之比完全取决于输入跨导：

$$
\frac{|A_{v5}|}{|A_{v6}|} = \frac{g_{mN}}{g_{mP}} = \sqrt{\frac{K'_N}{K'_P}} = \sqrt{2}.
$$

因此，采用 n 沟道输入管 M1 和 p 沟道电流源负载管 M2 的**电路 5**具有最大的交流小信号电压增益。
