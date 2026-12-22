# 参考答案 - G063

## 参考答案

### 直流输出电压

图 1 中，栅极偏置为 $V_G=3\,\mathrm V$，漏极接 $V_{DD}=5\,\mathrm V$，衬底接地，因此 $V_{SB}=V_O$。$R\to\infty$ 时，电流下拉源使 $I_D=200\,\mu\mathrm A$。由饱和区平方律得到过驱动电压

$$
V_{\mathrm{OV}}\equiv V_{GS}-V_t
=\sqrt{\frac{2I_D}{\mu_nC_{ox}(W/L)}}
=\sqrt{\frac{2(200\,\mu\mathrm A)}{(90\,\mu\mathrm{A/V^2})(10)}}
=0.6667\,\mathrm V.
$$

解偏置方程

$$
V_O=V_G-V_{\mathrm{OV}}-V_t(V_O),\qquad
V_t(V_O)=V_{t0}+\gamma\left(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\right).
$$

代入题给体效应参数，得到 $V_O\approx1.505\,\mathrm V$、$V_t\approx0.828\,\mathrm V$。检验饱和条件可得 $V_{DS}=V_{DD}-V_O\approx3.495\,\mathrm V>V_{\mathrm{OV}}$。

### 小信号增益

在该偏置点，

$$
g_m=\mu_nC_{ox}(W/L)V_{\mathrm{OV}}=0.600\,\mathrm{mA/V},\qquad
\frac{g_{mb}}{g_m}
=\frac{\gamma}{2\sqrt{2\phi_f+V_O}}
=\frac{0.19\,\mathrm{V}^{1/2}}{2\sqrt{2.1154\,\mathrm V}}
\approx0.0653.
$$

对理想电流下拉源，取 $R\to\infty$ 和 $\lambda=0$，源极的小信号节点方程为 $g_m(v_i-v_o)-g_{mb}v_o=0$。因此

$$
\frac{v_o}{v_i}=\frac{g_m}{g_m+g_{mb}}
=\frac{1}{1+g_{mb}/g_m}\approx0.939.
$$

## 评分说明

- +2 分。$V_O$ 在 $1.47$–$1.53\,\mathrm V$ 范围内，增益在 $0.93$–$0.95$ 范围内，且由 $1/(1+\chi)$ 求得，其中 $\chi=g_{mb}/g_m$ 在工作点求值。
- +1 分。方法正确但一个数值略有误差，或在略有偏差的 $V_{SB}$ 处计算 $\chi$。
- 0 分。$V_O$ 正确但小信号计算忽略体效应而得出增益为 1，或增益正确但直流计算忽略体效应。
- −2 分。断言体效应会降低阈值或增益大于 1，使用 $g_m/(g_m+g_{mb})$ 但采用错误的 $g_{mb}$ 公式导致误差超过 10%，或在计算 $V_O$ 时取 $V_{SB}=0$ 却声称已计入体效应。
