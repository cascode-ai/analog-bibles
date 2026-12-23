# 详细步骤 - A174

令小信号输入置零（$v_{\text{in}} = 0$），每个电路的输出电阻均等于从输出端 $v_{\text{out}}$ 向上（朝 $V_{DD}$）看进去的电阻 $R_{up}$ 与向下（朝地）看进去的电阻 $R_{dn}$ 的并联：

$$
R_{out} = R_{up} \parallel R_{dn}.
$$

下面先将各器件的小信号参数统一归一化并给出共源共栅支路的等效输出电阻公式，再逐个计算六个电路的 $R_{up}$、$R_{dn}$ 和 $R_{out}$ 并进行比较。

### 第 1 步 — 归一化器件参数与共源共栅支路电阻

在饱和区平方律模型下，所有器件的 $W/L$ 相等，且 $K'_N = 2K'_P$、$\lambda_P = 2\lambda_N$。由 $g_m = \sqrt{2K'(W/L)I_D}$ 和 $r_{ds} = 1/(\lambda I_D)$，以电流 $I$ 下的 p 沟道跨导 $g_{mP}$ 和 n 沟道输出电阻 $r_{dsN} = 1/(\lambda_N I)$ 为基准，有：

$$
g_{mN} = \sqrt{2}\,g_{mP}, \qquad r_{dsP} = \frac{r_{dsN}}{2}.
$$

对于偏置电流为 $2I$ 的器件（电路 5 和电路 6 的输入管），$g_m$ 增大为 $\sqrt{2}$ 倍，而 $r_{ds}$ 减半：

$$
r_{dsN}(2I) = \frac{r_{dsN}}{2}, \qquad r_{dsP}(2I) = \frac{r_{dsP}}{2} = \frac{r_{dsN}}{4}.
$$

再考虑一个参数为 $(g_{m,\text{cas}}, r_{ds,\text{cas}})$ 的共源共栅管（n 沟道或 p 沟道均可），其栅极接交流地（$v_g = 0$），源极经小信号电阻 $R_S$ 接交流地。忽略体效应，向其漏极注入测试电流 $i_t$，则源极电压为 $v_s = i_t R_S$，对漏极列 KCL 可得：

$$
i_t = -g_{m,\text{cas}} v_s + \frac{v_d - v_s}{r_{ds,\text{cas}}}
\implies
R_{\text{cas}} = \frac{v_d}{i_t} = r_{ds,\text{cas}} + (1 + g_{m,\text{cas}}r_{ds,\text{cas}})R_S \approx g_{m,\text{cas}}r_{ds,\text{cas}}R_S,
$$

其中近似式利用了 $g_mr_{ds} \gg 1$。只要源极处电阻 $R_S$ 为 $r_{ds}$ 量级，共源共栅支路的电阻就是 $g_mr_{ds}^2$ 量级，比单个 $r_{ds}$ 大约 $g_mr_{ds} \gg 1$ 倍。

### 第 2 步 — 各电路的向上、向下及总输出电阻

对照 [图 1]，令 $v_{\text{in}} = 0$（所有栅极均处于交流地），逐个计算六个电路：

- **电路 1：** 上方为简单 p 沟道电流源负载（$R_{up,1} = r_{dsP} = 0.5\,r_{dsN}$）；下方为 n 沟道输入管加 n 沟道共源共栅管（$R_{S,1} = r_{dsN}$，故 $R_{dn,1} = 2r_{dsN} + g_{mN}r_{dsN}^2 \approx g_{mN}r_{dsN}^2 = \sqrt{2}\,g_{mP}r_{dsN}^2 \approx 1.414\,g_{mP}r_{dsN}^2$）。因 $R_{dn,1} \gg R_{up,1}$，有 $R_{out,1} \approx r_{dsP} = 0.5\,r_{dsN}$。
- **电路 2：** 上方为 p 沟道输入管加 p 沟道共源共栅管（$R_{S,2} = r_{dsP}$，故 $R_{up,2} = 2r_{dsP} + g_{mP}r_{dsP}^2 \approx g_{mP}r_{dsP}^2 = 0.25\,g_{mP}r_{dsN}^2$）；下方为简单 n 沟道电流沉负载（$R_{dn,2} = r_{dsN}$）。因 $R_{up,2} / R_{dn,2} \approx 0.25\,g_{mP}r_{dsN} = 0.5\,g_{mP}r_{dsP} \gg 1$，有 $R_{out,2} \approx r_{dsN}$。
- **电路 3：** 上方为 p 沟道共源共栅负载（$R_{up,3} = 2r_{dsP} + g_{mP}r_{dsP}^2 \approx 0.25\,g_{mP}r_{dsN}^2$）；下方为 n 沟道输入管加 n 沟道共源共栅管（$R_{dn,3} = 2r_{dsN} + g_{mN}r_{dsN}^2 \approx \sqrt{2}\,g_{mP}r_{dsN}^2$）。两侧均为共源共栅：

$$
R_{out,3} = R_{up,3} \parallel R_{dn,3}
\approx (g_{mP}r_{dsP}^2) \parallel (g_{mN}r_{dsN}^2)
= \frac{\tfrac{1}{4}\sqrt{2}}{\tfrac{1}{4} + \sqrt{2}}\,g_{mP}r_{dsN}^2
= \frac{8 - \sqrt{2}}{31}\,g_{mP}r_{dsN}^2
\approx 0.212\,g_{mP}r_{dsN}^2.
$$

- **电路 4：** 上方为 p 沟道输入管加 p 沟道共源共栅管（$R_{up,4} = 2r_{dsP} + g_{mP}r_{dsP}^2 \approx 0.25\,g_{mP}r_{dsN}^2$）；下方为 n 沟道共源共栅负载（$R_{dn,4} = 2r_{dsN} + g_{mN}r_{dsN}^2 \approx \sqrt{2}\,g_{mP}r_{dsN}^2$）。当 $v_{\text{in}} = 0$ 时，上下两条支路与电路 3 完全相同，故 $R_{out,4} = R_{out,3} \approx 0.212\,g_{mP}r_{dsN}^2$。
- **电路 5：** 上方为简单 p 沟道电流源负载（$R_{up,5} = r_{dsP} = 0.5\,r_{dsN}$）。下方有一个额外的 p 沟道电流源（电流 $I$）向 n 共源共栅管的源极注入电流，因此 n 沟道输入管流过 $2I$。n 共源共栅管源极处看到的等效电阻为：

$$
R_{S,5} = r_{dsN}(2I) \parallel r_{dsP} = \frac{r_{dsN}}{2} \parallel \frac{r_{dsN}}{2} = \frac{r_{dsN}}{4},
$$

从而 $R_{dn,5} = r_{dsN} + (1 + g_{mN}r_{dsN})\frac{r_{dsN}}{4} \approx \frac{1}{4}g_{mN}r_{dsN}^2 = \frac{\sqrt{2}}{4}\,g_{mP}r_{dsN}^2 \approx 0.354\,g_{mP}r_{dsN}^2$。由于 $R_{dn,5} / R_{up,5} \approx \frac{1}{2}g_{mN}r_{dsN} \gg 1$，简单负载仍起主导作用：$R_{out,5} \approx r_{dsP} = 0.5\,r_{dsN}$。
- **电路 6：** 下方为简单 n 沟道电流沉负载（$R_{dn,6} = r_{dsN}$）。上方有一个额外的 n 沟道电流沉（电流 $I$）从 p 共源共栅管的源极抽取电流，因此 p 沟道输入管流过 $2I$。p 共源共栅管源极处看到的等效电阻为：

$$
R_{S,6} = r_{dsP}(2I) \parallel r_{dsN} = \frac{r_{dsN}}{4} \parallel r_{dsN} = \frac{r_{dsN}}{5},
$$

从而 $R_{up,6} = r_{dsP} + (1 + g_{mP}r_{dsP})\frac{r_{dsN}}{5} \approx g_{mP}r_{dsP}\frac{r_{dsN}}{5} = \frac{1}{10}\,g_{mP}r_{dsN}^2 = 0.100\,g_{mP}r_{dsN}^2$。在 $g_mr_{ds} \gg 1$ 下 $R_{up,6} / R_{dn,6} \approx \frac{1}{5}g_{mP}r_{dsP} \gg 1$，简单负载起主导作用：$R_{out,6} \approx r_{dsN}$。

将六个电路的主导项汇总如下表：

| 电路 | $R_{up}$ | $R_{dn}$ | $R_{out} = R_{up} \parallel R_{dn}$ |
|---|---|---|---|
| 1 | $0.5\,r_{dsN}$ | $\sqrt{2}\,g_{mP}r_{dsN}^2$ | $0.5\,r_{dsN}$ |
| 2 | $0.25\,g_{mP}r_{dsN}^2$ | $r_{dsN}$ | $r_{dsN}$ |
| 3 | $0.25\,g_{mP}r_{dsN}^2$ | $\sqrt{2}\,g_{mP}r_{dsN}^2$ | $0.212\,g_{mP}r_{dsN}^2$ |
| 4 | $0.25\,g_{mP}r_{dsN}^2$ | $\sqrt{2}\,g_{mP}r_{dsN}^2$ | $0.212\,g_{mP}r_{dsN}^2$ |
| 5 | $0.5\,r_{dsN}$ | $0.354\,g_{mP}r_{dsN}^2$ | $0.5\,r_{dsN}$ |
| 6 | $0.100\,g_{mP}r_{dsN}^2$ | $r_{dsN}$ | $r_{dsN}$ |

### 第 3 步 — 比较与结论

电路 1、2、5、6 在输出端 $v_{\text{out}}$ 均有一侧是简单（非共源共栅）电流源或电流沉负载，该侧将输出端分流，使总输出电阻被限制在单个 $r_{ds}$ 量级（$0.5\,r_{dsN}$ 或 $r_{dsN}$）。只有电路 3 和电路 4 两侧均为共源共栅结构：

$$
R_{out,3} = R_{out,4} = \big(2r_{dsP} + g_{mP}r_{dsP}^2\big) \parallel \big(2r_{dsN} + g_{mN}r_{dsN}^2\big) \approx (g_{mP}r_{dsP}^2) \parallel (g_{mN}r_{dsN}^2) \approx 0.212\,g_{mP}r_{dsN}^2.
$$

由于 $g_{mP}r_{dsN} = 2/(\lambda_N V_{ov,P}) \gg 1$，该输出电阻比电路 1、2、5、6 大约 $g_mr_{ds} \gg 1$ 倍。进一步地，即便不取 $g_mr_{ds} \gg 1$ 近似，$R_{out,3}$ 与 $R_{out,4}$ 也严格相等：令 $v_{\text{in}} = 0$ 后，输入管栅极与偏置栅极同样处于交流地，因此两个电路在输出端上下两侧都由电流同为 $I$ 的同一 p 沟道共源共栅支路和同一 n 沟道共源共栅支路构成（互换输入信号所在的一侧会使电压增益变化 $\sqrt{2}$ 倍，但完全不改变输出电阻）。**电路 3 和电路 4 的输出电阻最高，且二者相等。**
