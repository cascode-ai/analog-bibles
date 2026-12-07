# 详细解答 - R010

### 端电压与沟道模型

源、漏、栅分别为 1.0、1.5、1.9 V，体端电压为 $V_X$。因此 $V_{GS}=0.9\,\mathrm V$、$V_{DS}=0.5\,\mathrm V$、$V_{SB}=1.0\,\mathrm V-V_X$。由体效应公式得到

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\right).$$

表 2.1 给出 $V_{TH0}=0.7\,\mathrm V$（VTO）、$\gamma=0.45\,\mathrm{V^{1/2}}$（GAMMA）和 $2|\phi_F|=0.9\,\mathrm V$（PHI）。代入得到

$$
\begin{aligned}
2|\phi_F|+V_{SB}&=0.9\,\mathrm V+(1.0\,\mathrm V-V_X)=1.9\,\mathrm V-V_X,\\
V_{TH}(V_X)&=0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})
 \left(\sqrt{1.9\,\mathrm V-V_X}-\sqrt{0.9\,\mathrm V}\right).
\end{aligned}
$$

根号里的 $1.9\,\mathrm V$ 来自 PHI 与源极电压相加。栅压则通过 $V_{GS}$ 进入计算。

在平方律模型中，沟道导通的判据是 $V_{GS}>V_{TH}$，饱和的判据是 $V_{DS}\ge V_{GS}-V_{TH}$。当 $V_X$ 从 0 扫到 $1.0\,\mathrm V$，阈值从 $0.893375\,\mathrm V$ 降至 $0.700\,\mathrm V$。过驱动电压 $V_{OV}=V_{GS}-V_{TH}$ 从 $6.63\,\mathrm{mV}$ 升至 $0.200\,\mathrm V$。它始终为正且小于 $V_{DS}=0.5\,\mathrm V$，所以这一段在平方律模型中全程饱和。起点接近阈值，强反型计算仅给出形式估值。

由表 2.1 的 UO 和 TOX，$\mu_n=350\,\mathrm{cm^2/(V\,s)}=0.035\,\mathrm{m^2/(V\,s)}$，$C_{ox}\simeq3.9\varepsilon_0/(9\,\mathrm{nm})$，因此 $\mu_n C_{ox}\simeq134.3\,\mu\mathrm{A/V^2}$。题目未给宽长比 $W/L$，图中两个量都按 $\beta=\mu_n C_{ox}W/L$ 归一化。

### 电流和两种导数

计入沟道长度调制后，饱和区漏电流为

$$I_D=\frac12\mu_n C_{ox}\frac WL(V_{GS}-V_{TH})^2(1+\lambda V_{DS}).$$

本题中 $1+\lambda V_{DS}=1+(0.1\,\mathrm{V^{-1}})(0.5\,\mathrm V)=1.05$，扫描全程恒定。结电流可忽略时，沟道漏电流与 $I_X$ 箭头同向。在固定漏源电压和体偏压的条件下对栅源电压求偏导，得到

$$
\frac{I_X}{\beta}=\frac12 V_{OV}^2(1+\lambda V_{DS}),\qquad
\frac{g_m}{\beta}
 =\frac{1}{\beta}\left.\frac{\partial I_X}{\partial V_{GS}}\right|_{V_{DS},\,V_{SB}}
 =V_{OV}(1+\lambda V_{DS}).
$$

在 $V_X=0$ 处，平方律给出 $I_X/\beta=\tfrac12(0.0066253\,\mathrm V)^2(1.05)\simeq2.30\times10^{-5}\,\mathrm{V^2}$，$g_m/\beta\simeq6.96\times10^{-3}\,\mathrm V$。在 $V_X=1\,\mathrm V$ 处，二者分别升至 $0.02100\,\mathrm{V^2}$ 和 $0.2100\,\mathrm V$。

扫描体端时，$dV_{SB}/dV_X=-1$。对阈值式用链式法则求导，再用 $dV_{OV}/dV_X=-dV_{TH}/dV_X$，得到

$$
\frac{dV_{TH}}{dV_X}=-\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB}}}<0,\qquad
\frac{dg_m}{dV_X}=\frac{\beta(1+\lambda V_{DS})\gamma}{2\sqrt{2|\phi_F|+V_{SB}}}>0.
$$

$V_X$ 越高，根号分母越小，$g_m(V_X)$ 的斜率越大。固定栅、源、漏电压时，电流随体端电压的变化率为

$$\frac{dI_X}{dV_X}=-g_m\frac{dV_{TH}}{dV_X}
 =g_m\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB}}}=g_{mb}.$$

随着 $g_m$ 增大且分母减小，电流的斜率也为正且逐渐增大。因此两条曲线都上升并向上弯曲。图中的 $g_m$ 表示栅跨导，沟道模型下 $I_X$ 随体端电压扫描的斜率是体跨导 $g_{mb}$。

### 正偏范围与模型限制

$V_X>1\,\mathrm V$ 时源衬结具有正偏极性，$V_X>1.5\,\mathrm V$ 时漏衬结也具有正偏极性。这两个边界给出的是极性变化，结电流可能在虚线段结束之前已不可忽略。若直到 $1.5\,\mathrm V$ 结电流仍可忽略，形式上的沟道延伸给出 $V_{OV}\simeq0.3423\,\mathrm V$、$I_X/\beta\simeq0.06151\,\mathrm{V^2}$ 和 $g_m/\beta\simeq0.35942\,\mathrm V$。

结注入显著时，总漏端电流可能包含结电流和寄生双极电流。仅凭 PB 和 JS，缺少有效结几何和寄生器件数据，无法确定这些分量。因此灰区的总漏端电流及其栅压偏导未定。阈值根号在 $V_X\le1.9\,\mathrm V$ 时为实数，耗尽近似可能更早失效。

![电流与栅跨导曲线](/q/R010/solution-curves.zh.svg)
