$I_{OUT} \approx 0.97\ \mathrm{mA}$（若所有 $V_{BE}$ 都取 $0.7\ \mathrm{V}$，则 $\approx 1.0\ \mathrm{mA}$）；$R_o \approx 3.2\ \mathrm{M\Omega}$。

- $Q_3$ 的基极比地高两个二极管压降：$V_{B3} = V_{BE1} + V_{BE2} = 2V_{BE}(I_{IN})$。忽略基极电流时，$I_{IN} = (15\ \mathrm{V} - 2V_{BE})/13.7\ \mathrm{k\Omega}$，其中 $V_{BE} = V_T\ln(I_{IN}/I_S)$；迭代得 $V_{BE} \approx 0.6765\ \mathrm{V}$（$\approx 0.676\ \mathrm{V}$）、$I_{IN} \approx 0.996\ \mathrm{mA}$。
- 输出回路 KVL：$2V_{BE}(I_{IN}) = V_{BE3}(I_{OUT}) + I_{OUT}R_E \Rightarrow I_{OUT}(700\ \Omega) = V_{BE}(I_{IN}) + V_T\ln(I_{IN}/I_{OUT})$。迭代收敛至 $I_{OUT} \approx 0.9675\ \mathrm{mA} \approx 0.967\ \mathrm{mA}$（若在 $R_E$ 中计入发射极电流 $(\beta_F+1)I_{OUT}/\beta_F$，则为 $0.963\ \mathrm{mA}$）。若对三个晶体管（$Q_1$、$Q_2$、$Q_3$）均取近似 $V_{BE} = 0.7\ \mathrm{V}$，则 $I_{IN} \approx 0.993\ \mathrm{mA}$，$I_{OUT} = 0.7\ \mathrm{V}/700\ \Omega = 1.00\ \mathrm{mA}$。
- 小信号输出电阻：在 $I_{OUT} = 0.9675\ \mathrm{mA}$ 处，$g_{m3} = 37.21\ \mathrm{mS}$（$\approx 37.2\ \mathrm{mS}$），$r_{\pi3} = 5.375\ \mathrm{k\Omega}$（$\approx 5.37\ \mathrm{k\Omega}$），$r_{o3} = 130\ \mathrm{V}/0.9675\ \mathrm{mA} = 134.4\ \mathrm{k\Omega}$（$\approx 134\ \mathrm{k\Omega}$）。$Q_3$ 基极所见的等效电阻为两只二极管连接管串联后再与 $13.7\ \mathrm{k\Omega}$ 并联：$g_{m1} = g_{m2} = I_{IN}/V_T = 38.31\ \mathrm{mS}$，故 $R_B = (2r_d)\|13.7\ \mathrm{k\Omega} \approx (2/g_{m1})\|13.7\ \mathrm{k\Omega} \approx 52\ \Omega$（精确值 $51.7\ \Omega$）。对于带发射极负反馈的共射输出级，
  $$R_o = R_E\|(r_{\pi3}+R_B) + r_{o3}\left[1 + \frac{g_{m3}R_E\,r_{\pi3}}{r_{\pi3} + R_E + R_B}\right] \approx r_{o3}\left[1 + g_{m3}\left(R_E\|r_{\pi3}\right)\right].$$
  代入 $R_B = 51.7\ \Omega$ 得 $R_o \approx 620\ \Omega + (134.4\ \mathrm{k\Omega})(23.85) \approx 3.21\ \mathrm{M\Omega} \approx 3.2\ \mathrm{M\Omega}$；忽略 $R_B$ 则得 $(134.4\ \mathrm{k\Omega})(24.05) \approx 3.23\ \mathrm{M\Omega} \approx 3.2\ \mathrm{M\Omega}$。

## 评分说明

+2：$I_{OUT}$ 在 0.95–1.01 mA 内且 $R_o$ 在 2.9–3.5 MΩ 内，并采用带发射极负反馈的输出电阻公式。若 $R_o$ 表达式中某个可忽略项出现轻微笔误且不影响数值结果（例如把 $K/r_o$ 误写为 $1/r_o$，其中 $K = 1 + R_B/r_\pi$），属琐碎失误，不扣降 +2。+1：存在一处失误，或计算 $R_o$ 时用 $R_E$ 代替 $R_E\|r_\pi$（$\approx 3.6$ MΩ）。0：输出电流正确，但 $R_o$ 错误或缺失。−2（将错误结论当作确定结果）：把 $Q_3$ 基极当作仅比地高一个 $V_{BE}$、按电流镜直接令 $I_{OUT} = I_{IN}$ 而忽略 700-Ω 压降，或取 $R_o = r_{o3}$ 或 $\beta_0 r_{o3}$。
