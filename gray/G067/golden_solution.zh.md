# G067 参考答案

对于图 1 的 CE-CB cascode，Q1 的发射极接地，Q1 的集电极连接到 Q2 的发射极，Q2 的基极由 \(V_{\mathrm{BIAS}}\) 固定并为交流地。两只晶体管均按正向放大区的混合-\(\pi\) 小信号模型处理，并保留 \(r_o\)。

\[
g_m=\frac{I_C}{V_T}
=\frac{250\,\mu\mathrm{A}}{26\,\mathrm{mV}}
=9.62\,\mathrm{mA/V},\qquad
r_\pi=\frac{\beta_0}{g_m}=20.8\,\mathrm{k}\Omega,\qquad
r_o=\frac{V_A}{I_C}=520\,\mathrm{k}\Omega .
\]

因此
\[
R_i=r_{\pi1}\approx20.8\,\mathrm{k}\Omega .
\]

求短路跨导时，通常采用 cascode 近似
\[
G_m\approx g_{m1}=9.6\,\mathrm{mA/V}.
\]
计入 Q2 的有限 \(\beta_0\) 和 \(r_{o1}\) 引起的微小分流，有
\[
\alpha_0=\frac{\beta_0}{\beta_0+1}=0.9950,\qquad
r_{e2}=\frac{r_{\pi2}}{\beta_0+1}
=\frac{\alpha_0}{g_{m2}}=103.5\,\Omega ,
\]
\[
G_m\approx
g_{m1}\alpha_0\frac{r_{o1}}{r_{o1}+r_{e2}}
=9.57\,\mathrm{mA/V}.
\]

将输入置零时，\(r_{o1}\) 是 Q2 的发射极负反馈电阻。令
\[
R_E=r_{o1},\qquad
p=R_E\parallel r_{\pi2}=20.0\,\mathrm{k}\Omega .
\]
从 Q2 集电极看进去的输出电阻为
\[
R_o=r_{o2}\left[1+g_{m2}p\right]+p
\]
\[
=(520\,\mathrm{k}\Omega)(1+192.3)+20.0\,\mathrm{k}\Omega
\approx100.5\,\mathrm{M}\Omega .
\]
若忽略最后的 \(p\) 项，在本题给定精度下得到相同结果。由于 \(g_{m2}r_{o1}/\beta_0=25\)，结果接近有限 \(\beta_0\) 时的极限 \(\beta_0r_{o2}=104\,\mathrm{M}\Omega\)。

负载为理想无穷大电阻时，
\[
A_{vo}=-G_mR_o
\approx-(9.57\,\mathrm{mA/V})(100.5\,\mathrm{M}\Omega)
\approx-9.6\times10^5 .
\]
若采用 \(G_m\approx g_{m1}\)，则得到 \(-9.7\times10^5\)。负号来自共射输入级的反相。

## 评分说明

+2：\(R_i\approx20.8\,\mathrm{k}\Omega\)，\(G_m\approx9.6\,\mathrm{mA/V}\)，\(R_o\) 在 \(100\) 至 \(105\,\mathrm{M}\Omega\) 之间，且 \(A_{vo}\) 为负、\(\lvert A_{vo}\rvert\) 在 \(9.5\times10^5\) 至 \(1.01\times10^6\) 之间，即可给满分。有限 \(\beta_0\) 的结果或 \(\beta_0r_{o2}\) 近似均可接受。
