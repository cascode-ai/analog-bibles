$\dfrac{i_o}{i_i} \approx \dfrac{\beta_0}{\beta_0 + 1}\cdot\dfrac{1}{1 + s\dfrac{C_\pi r_\pi}{\beta_0 + 1}} \approx \dfrac{\alpha_0}{1 + sC_\pi/g_m}$，其中 $\beta_0 = \beta = 100$，$\alpha_0 = 0.990$，极点位于 $(g_m + 1/r_\pi)/C_\pi = 1.94\times10^9$ rad/s。−3-dB 频率 ≈ 309 MHz（若用 $g_m/C_\pi$ 则 ≈ 306 MHz）。

- $g_m = 0.5/26 = 19.23$ mA/V（≈ 19.2 mA/V），$r_\pi = \beta_0/g_m = 5.2\ \mathrm{k\Omega}$。
- 令 $v_1 = v_{b'} - v_e$ 且 $i_i$ 流入发射极，发射极处的 KCL 给出 $i_i = -v_1(g_m + 1/z_\pi)$，其中 $z_\pi = r_\pi\|(1/sC_\pi)$；该式不含 $r_b$，因为流过 $z_\pi$ 的电流必须全部经基极返回。忽略 $C_\mu$ 直通电流时，集电极向负载输送 $i_o = -g_mv_1$，由此得到上式。
- 由于 $R_L = 0$，$C_\mu$ 不形成通常的输出极点（$-1/R_LC_\mu \to \infty$）。进一步细化：若计入从内部基极经 $C_\mu$ 流入集电极短路端的电流 $sC_\mu v_{b'}$（内部基极节点阻抗为 $r_b\|(1/sC_\mu)$），集电极 KCL 给出 $i_o = -g_mv_1 + sC_\mu v_{b'}$，对应 $\dfrac{i_o}{i_i} = \dfrac{H_0(s) + sr_bC_\mu}{1 + sr_bC_\mu}$（其中 $H_0(s)$ 为上述单极点增益），集电极端电流的 −3-dB 频率降低至 ≈ 257 MHz；上述简单模型给出的是通常的答案。

## 评分说明

+2：给出低频增益 $\alpha_0 \approx 0.99$ 与位于 ≈ $g_m/C_\pi$ 的单极点，得到 $f_{-3\text{dB}} \approx 300\text{–}310$ MHz；若采用包含 $r_b$–$C_\mu$ 流入集电极通路的完整模型并完成推导，得到 ≈ 250–260 MHz 同样给 +2。+1：表达式形式正确但存在数值疏漏（例如漏除 $2\pi$，但别处已正确给出 rad/s 值），或 $f_{-3\text{dB}}$ 正确但未作说明即把低频增益直接取为 1。0：仅给出正确表达式而未求 −3-dB 频率，或由部分错误的模型得到误差在 2 倍以内的频率。−2（当作确定结果断言时）：认为经密勒倍增的 $C_\mu$ 主导响应、把 −3-dB 频率取为 $f_\beta = f_T/\beta$（≈ 3 MHz）或 $1/(2\pi r_bC_\mu)$，或认为电流增益为 $\beta$。
