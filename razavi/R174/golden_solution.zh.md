# 参考答案 - R174

## 参考答案

在所有晶体管均处于饱和区且忽略 $M_1$–$M_4$ 沟道长度调制与体效应的理想平方律模型下，$A_{CM-DM}=0$，CMRR 为无穷大。每个导通的二极管负载流过其所在的支路电流。

$$
\frac{g_{m1}}{g_{m3}}=\frac{g_{m2}}{g_{m4}}
=\sqrt{\frac{\beta_n}{\beta_p}}\approx4.18,\qquad \beta=\mu C_{ox}(W/L).
$$

因此两漏极在共模激励下同步变化。静态失调幅度为 $\sqrt{\beta_n/\beta_p}|\Delta V_{TH}|\approx4.18$ mV。

### 等负载近似

若把两侧二极管负载固定为同一个电阻，可得到常用的有限估算。

$$\mathrm{CMRR}_{\rm approx}=\frac{g_m}{\Delta g_m}(1+2g_mR_{SS})\approx2.02\times10^4\quad(86\ \mathrm{dB}).$$

其中由表 2.1 换算得 $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$，$g_m=\sqrt{2\beta_n(I_{SS}/2)}\approx2.59$ mS、$\Delta g_m=\beta_n|\Delta V_{TH}|=13.4\ \mu\mathrm{S}$，且 $R_{SS}=1/(\lambda I_{SS})=20$ kΩ。若按表 2.1 在 $M_1$–$M_4$ 中计入沟道长度调制（$\lambda_n=0.1\ \mathrm{V^{-1}}$、$\lambda_p=0.2\ \mathrm{V^{-1}}$），则得 $\mathrm{CMRR}\approx1.8\times10^4$（85 dB）。

## 评分说明

- +2：以下任一结果或组合均可。
  - 在忽略 $M_1$–$M_4$ 的 $\lambda$ 与 $\gamma$ 的理想平方律模型下，由 $A_{CM-DM}=0$ 得 CMRR 无穷大，并以两支路增益比相等或 $V_X-V_Y$ 与输入共模无关为依据。
  - 以 $R_{SS}=20$ kΩ、$\Delta g_m=\beta_n\Delta V_{TH}$ 作等负载估算，得到 19,000–21,500（85.6–86.6 dB）。
  - 明确说明按表 2.1 在 $M_1$–$M_4$ 中计入 $\lambda$（约 $1.8\times10^4$，85 dB）或计入体效应（约 24,000），且推理自洽。
- +1：符合以下任一项。
  - 等负载估算、计入 $\lambda$ 或计入体效应的估算有一处错误，结果在 ±25% 内。
  - 将已定义的共模到共模比值 $1+2g_mR_{SS}\approx104.5$（40.4 dB）作为主结果，同时有条件地给出任一正确的共模到差模结果。
- 0：公式正确但数值误差很大，或只给出 104.5 并说明其共模到共模定义。
- -2（断言为事实时）：以理想尾电流源或阈值失配始终无影响等错误理由得到 CMRR 无穷大，仅用 $g_m/\Delta g_m$，或求得错误的 $R_{SS}$（如按 1 mA 得 10 kΩ）。
