# 参考答案 - R021

## 参考答案

$0\le V_{in}\le1\,\mathrm V$ 时，源极为 1 V，栅极为 2 V。因此 $V_{GS}=1\,\mathrm V$、$V_{SB}=1\,\mathrm V-V_{in}$、$V_{DS}=V_{out}-1\,\mathrm V$。采用表 2.1，定义 $\beta=\mu_nC_{ox}W/L$，取 $\lambda=0.1\,\mathrm{V^{-1}}$。体效应使 $V_{TH}$ 从 0.893 V 降至 0.700 V，因而过驱动 $V_{OV}=V_{GS}-V_{TH}$ 增大。

$$\frac{3\,\mathrm V-V_{out}}{R_1}=
\begin{cases}
\dfrac{\beta}{2}V_{OV}^2(1+\lambda V_{DS}), & V_{DS}\ge V_{OV},\\
\beta\left(V_{OV}V_{DS}-\dfrac{V_{DS}^2}{2}\right)(1+\lambda V_{DS}), & 0<V_{DS}<V_{OV}.
\end{cases}$$

输出随输入下降。在 $V_{in}=0$ 和 1 V 处，保持饱和的 $\beta R_1$ 上限分别为 329.6 和 $36.68\,\mathrm{V^{-1}}$。取 $\beta R_1=10\,\mathrm{V^{-1}}$ 时，对应输出为 2.932 和 2.483 V。

$V_{in}>1\,\mathrm V$ 时源体结正偏。$V_{in}<V_{out}$ 时漏体结仍反偏，$V_{in}>V_{out}$ 时漏体结也正偏。双极收集电流可下拉输出，流入输出端的正向结电流可抬高输出。这一区间的定量曲线需要结参数。

![传输曲线](/q/R021/solution-vout.zh.svg)

## 评分说明

+2：端电压、体效应、负载方程、工作区判据、下降曲线和结偏置边界正确。接受明确采用 $\lambda=0$ 或在线性区沿用无调制因子的常规公式且自洽的手算草图。

+1：趋势正确，但遗漏一项条件、方程或作图要素。

0：对端电压或结偏置有部分正确判断，未得到自洽的传输草图。

−2：误把 $V_{in}$ 当作栅输入、断言输出与负载无关，或无条件画出全区间曲线。
