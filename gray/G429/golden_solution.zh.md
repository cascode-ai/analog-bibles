$C_L \approx 8.85$ pF。

- $\omega_r \approx \dfrac{g_{m1}}{C_{L\mathrm{eff}}}\cdot\dfrac{C_2}{C_2 + C_1 + C_{ia}}$，反馈系数（feedback factor）为 $f = \dfrac{4\ \mathrm{pF}}{10.58\ \mathrm{pF}} \approx 0.3781$。
- 所需 $C_{L\mathrm{eff}} = \dfrac{g_{m1}f}{\omega_r} = \dfrac{(30\ \mathrm{mA/V})(4/10.58)}{1.0 \times 10^9\ \mathrm{rad/s}} \approx 11.342$ pF。
- $C_{L\mathrm{eff}} = C_L + \dfrac{C_2(C_1 + C_{ia})}{C_2 + C_1 + C_{ia}} = C_L + 2.488\ \mathrm{pF} \implies C_L = 11.342 - 2.488 = 8.854\ \mathrm{pF} \approx 8.85$ pF。
- （直流回归比 $\mathcal{R}_{dm0} = a_{dm0}f \approx 483.9 \gg 1$，因此单极点高增益近似 $\omega_r \approx g_{m1}f/C_{L\mathrm{eff}}$ 与精确条件 $|\mathcal{R}_{dm}(j\omega_r)| = 1$ 的相对误差仅约 $2.1 \times 10^{-6}$。）

## 评分说明

+2：$C_L$ ≈ 8.7–9.0 pF，且正确计入电容反馈系数 $f$ 与反馈网络负载电容 $C_{\mathrm{fb}}$。+1：方法正确但存在轻微算术或舍入失误（例如落在 +2 区间之外的 8.5–9.2 pF）。0：全程忽略 $C_{ia}$（得到 $C_L = 13$ pF），或遗漏串联反馈网络电容 $C_{\mathrm{fb}}$（得到 $C_L \approx 11.3$ pF）。−2（作为事实断言）：误用 $C_L = g_{m1}/\omega_r = 30$ pF，或误将主极点令为 1 Grad/s 求解。
