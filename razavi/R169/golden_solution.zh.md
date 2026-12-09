# 参考答案 - R169


**模型与参数假设：** 主解采用第四章手算模型，匹配输入管工作在饱和区，忽略输入管的 \(r_{O1,2}\) 与 \(g_{mb1,2}\)，保留 \(R_{SS}=1/(\lambda I_{SS})=10\ \mathrm{k\Omega}\)。由表 2.1 的 \(t_{ox}=9\times10^{-9}\ \mathrm m\) 得 \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\)，从而 \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\)，下文手算取 \(134\ \mu\mathrm{A/V^2}\)。取 \(V_{TO}=0.7\ \mathrm V\)、\(\gamma=0.45\ \mathrm{V^{1/2}}\)、\(\phi=0.9\ \mathrm V\)、\(V_{in,CM}=1.5\ \mathrm V\) 时，直流源节点约为 \(V_P=0.434\ \mathrm V\)，高于尾管过驱动电压 \(0.386\ \mathrm V\)，漏极节点约为 \(2.0\ \mathrm V\)，支持饱和区假设。

采用匹配输入管在饱和区的小信号模型，令 $I_{SS}$ 为尾电流。跨导、尾电阻及两种增益为

$$
g_m=\sqrt{2\mu_n C_{ox}(W/L)(I_{SS}/2)}\approx3.66\ \mathrm{mS},
\qquad
R_{SS}\approx\frac{1}{\lambda I_{SS}}=10\ \mathrm{k}\Omega,
\qquad
\Delta R_D=0.005R_D=10\ \Omega.
$$

$$
|A_{DM}|=g_m(R_D+\Delta R_D/2)\approx7.34,\qquad
|A_{CM-DM}|=\frac{g_m\Delta R_D}{1+2g_mR_{SS}}\approx4.93\times10^{-4}.
$$

$$
\mathrm{CMRR}=\frac{|A_{DM}|}{|A_{CM-DM}|}
=\frac{R_D+\Delta R_D/2}{\Delta R_D}(1+2g_mR_{SS})
\approx1.49\times10^4\quad(83.45\ \mathrm{dB}).
$$

若自洽地计入表 2.1 的输入管参数 \(r_{O1,2}=20\ \mathrm{k\Omega}\) 和 \(g_{mb}\simeq0.713\ \mathrm{mS}\)，则 \(\mathrm{CMRR}\simeq1.80\times10^4\)（85.1 dB），与手算模型结果同等按满分接受。

## 评分说明

- +2 分。使用正确的增益表达式，得到 14,000–15,500（82.9–83.8 dB），或自洽计入完整表 2.1 输入管参数得到约 18,000（85.1 dB）。两种模型均按满分计。可用 $|A_{DM}|\approx g_mR_D$ 近似。
- +1 分。有一处小失误且结果在 ±25% 内。
- 0 分。公式正确，但数值有重大错误。
- -2 分。断言用对称差分对的单端共模增益 $R_D/(2R_{SS})$ 算出的值就是本题 CMRR，漏掉 $1+2g_mR_{SS}$ 因子（得到约 200），或使用错误公式计算 $R_{SS}$。
