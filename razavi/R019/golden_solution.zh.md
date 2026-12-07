# 参考答案 - R019

## 参考答案


输入为 PMOS 源极，栅极接 1 V，n 阱接 3 V。令 $x=V_{in}$、$y=V_{out}$、$\beta_p=\mu_pC_{ox}(W/L)$、$k=\beta_pR_1$，有

$$t(x)=0.8\,\mathrm V+(0.4\,\mathrm{V^{1/2}})[\sqrt{3.8\,\mathrm V-x}-\sqrt{0.8\,\mathrm V}],
\quad u=x-1\,\mathrm V-t(x),\quad d=x-y.$$

在 $x_{on}=1.98162\,\mathrm V$ 及以下，输出为零。$u>0$ 时，采用题给 $\lambda=0.2\,\mathrm{V^{-1}}$：

$$y=\begin{cases}ku^2(1+\lambda d)/2,&d\ge u,\\k(ud-d^2/2)(1+\lambda d),&0<d<u.\end{cases}$$

开启处斜率为零，在 $y=1\,\mathrm V+t$ 平滑接入线性区。3 V 之前进入线性区的充要条件为 $k>2.016129\,\mathrm{V^{-1}}$。示例：$k=1\,\mathrm{V^{-1}}$ 给出 $y(3)=1.00699\,\mathrm V$；$k=10\,\mathrm{V^{-1}}$ 给出边界 $(2.48451,1.90101)\,\mathrm V$、$y(3)=2.75623\,\mathrm V$。$k$ 较大时，线性区输出从下方接近输入。

![传输曲线](/q/R019/solution-r019.zh.svg)

## 评分说明

+2：PMOS 极性、体效应开启点、含题给 λ 的两区负载方程和负载相关的线性区条件正确。+1：总体趋势正确但遗漏体效应，开启约为 1.8 V。0：开启点正确但导通区模型错误。−2：低输入时非零输出、按 NMOS 解释或误把输出当源极。
