# 参考答案 - G068

采用题设偏置点处的低频饱和区小信号模型。输入接 $M_1$ 的栅极，$M_1$ 的漏极接 $M_2$ 的源极，$M_2$ 的栅极和衬底为交流地。输出取自 $M_2$ 的漏极，$R$ 的另一端经电源接交流地。

$$
g_{m1}=g_{m2}=\sqrt{2\mu_n C_{ox}(W/L)I_D}=2.1213\ \mathrm{mA/V},
\qquad
r_{o1}=r_{o2}=\frac{1}{\lambda I_D}=40\ \mathrm{k\Omega},
\qquad
g_{mb2}=\chi g_{m2}=0.2121\ \mathrm{mA/V}.
$$

- 输入电阻。理想 MOS 栅极在低频下不取电流，因此 $R_i=\infty$。
- 跨导。将输出交流短路，取流入 $M_2$ 漏极的电流为正。
  $$
  G_m=g_{m1}\left[1-\frac{1}{1+(g_{m2}+g_{mb2})r_{o1}+r_{o1}/r_{o2}}\right]
  \approx 2.1213\left(1-\frac{1}{95.338}\right)\mathrm{mA/V}
  \approx 2.10\ \mathrm{mA/V}.
  $$
- 输出电阻。将输入交流接地，排除 $R$ 后从 $M_2$ 漏极向内看，得到
  $$
  R_o=r_{o1}+r_{o2}+(g_{m2}+g_{mb2})r_{o1}r_{o2}
  \approx 3.81\ \mathrm{M\Omega}.
  $$
- 最大开路电压增益。在题设偏置点，$A_v=-G_m(R_o\parallel R)$。取 $R\to\infty$ 的极限，得到
  $$
  A_{v,\mathrm{oc}}=-G_mR_o\approx -8.00\times10^3\ \mathrm{V/V}.
  $$

## 评分说明

- +2 分 — 正确识别 $R_i=\infty$，计入题设给出的 $M_2$ 体效应，$G_m$ 在 2.05–2.15 mA/V 内，$R_o$ 在 3.7–3.9 M$\Omega$ 内，且 $A_v$ 为负、幅值在 7700–8200 内。满足这些条件时，采用标准近似 $G_m\approx g_{m1}$ 也应给满分。
- +1 分 — 正确给出共源共栅拓扑和小信号模型，推导基本可复核，但有一个关键结果出现超出 +2 容差的轻微数值或代数错误，或漏答一个必需结果而其余结果基本正确。
- 0 分 — 忽略题设给出的 $M_2$ 体效应，并因此得到约 $R_o\approx3.47\ \mathrm{M\Omega}$ 和 $A_v\approx-7285$，或只答对 $R_i$ 和 $G_m$。
- −2 分 — 将 $R_o=r_{o1}\parallel r_{o2}$ 或 $R_o=r_{o2}$ 断言为正确结果，声称共源共栅级的增益幅值与单管 $g_mr_o$（约 85）相当，或因公式错误算错 $g_m$。
