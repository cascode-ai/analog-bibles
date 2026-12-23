# 参考答案 - G372

$F \approx 3.95$–$4.03$，即 $\mathrm{NF} \approx 6.0\ \mathrm{dB}$（标准单位增益近似：$F = 3.95$、$\mathrm{NF} = 5.97\ \mathrm{dB}$；精确小信号分析：$F = 4.03$、$\mathrm{NF} = 6.06\ \mathrm{dB}$）。

- 设两只晶体管均工作在正向放大区，且 $r_{b1} = r_{b2} = 0$、$r_{o1}, r_{o2} \to \infty$。在 $I_{C1} = I_{C2} = 1\ \mathrm{mA}$、$V_T = kT/q = 26\ \mathrm{mV}$ 下，$g_{m1} = g_{m2} = I_C/V_T \approx 38.46\ \mathrm{mS}$（$1/(2g_m) = 13\ \Omega$），$I_{B1} = I_{B2} = I_C/\beta = 10\ \mu\mathrm{A}$。
- $Q_1$ 发射极处的共基等效输入噪声源与其共射等效输入噪声源相同：
  $$\frac{\overline{v_{i1}^2}}{\Delta f} = \frac{2qI_{C1}}{g_{m1}^2} \approx 4kT\,\frac{1}{2g_{m1}} = 4kT(13\ \Omega) = 2.16\times10^{-19}\ \mathrm{V^2/Hz}, \qquad \frac{\overline{i_{i1}^2}}{\Delta f} = 2q\left(I_{B1} + \frac{I_{C1}}{\beta_1^2}\right) = 3.232\times10^{-24}\ \mathrm{A^2/Hz}.$$
- 由于共基级电流增益 $\approx 1$，$Q_1$ 集电极节点上的各个噪声电流几乎原样折算到发射极输入端：5 kΩ 负载热噪声（$4kT/R_L = 3.32\times10^{-24}\ \mathrm{A^2/Hz}$）以及 $Q_2$ 的输入噪声电流（$2q(I_{B2} + I_{C2}/\beta_2^2) = 3.232\times10^{-24}\ \mathrm{A^2/Hz}$）；$Q_2$ 的输入电压噪声源跨接在 $R_L = 5\ \mathrm{k\Omega}$ 上仅产生 $\overline{v_{i2}^2}/(R_L^2\,\Delta f) = 8.63\times10^{-27}\ \mathrm{A^2/Hz}$，在不计相关性近似下可以忽略。
- 总等效输入噪声电流功率谱密度（单位增益、不计相关性近似）：
  $$\frac{\overline{i_i^2}}{\Delta f} = 2q(10 + 0.1 + 10 + 0.1)\ \mu\mathrm{A} + 3.32\times10^{-24}\ \mathrm{A^2/Hz} = 6.464\times10^{-24} + 3.32\times10^{-24} = 9.784\times10^{-24}\ \mathrm{A^2/Hz},$$
  再加上 $\overline{v_{i1}^2}/(R_S^2\,\Delta f) = 8.63\times10^{-27}\ \mathrm{A^2/Hz}$，总计 $9.793\times10^{-24}\ \mathrm{A^2/Hz}$。
- 信号源电阻的噪声电流功率谱密度为 $4kT/R_S = 3.32\times10^{-24}\ \mathrm{A^2/Hz}$：
  $$F = 1 + \frac{9.793\times10^{-24}}{3.32\times10^{-24}} = 3.95 \implies \mathrm{NF} = 10\log_{10}(3.950) = 5.97\ \mathrm{dB} \approx 6.0\ \mathrm{dB}.$$
- 精确小信号节点分析（保留完整的共基电流传输比 $A_{i1} = \alpha_1 R_S/(R_S + r_{e1}) = 1/(1/\alpha_1 + 1/(g_{m1}R_S)) = 1/1.0152$，即 $1/A_{i1}^2 = 1.0306$，并计入 $Q_1$ 与 $Q_2$ 各自的 $v_i$–$i_i$ 相关性）得到 $F = 4.033 \approx 4.03$，$\mathrm{NF} = 6.06\ \mathrm{dB}$。

## 评分说明

+2：$\mathrm{NF}$ 在 $5.8$–$6.2\ \mathrm{dB}$（$F \approx 3.8$–$4.2$），正确包含 $Q_1$ 的共基输入噪声源，并将 5 kΩ 负载热噪声和 $Q_2$ 的基极散粒噪声以单位电流增益（或精确电流传输比 $\approx \alpha R_S/(R_S+r_{e1})$）折算到发射极输入端。+1：噪声模型与折算方法正确，但存在轻微算术／舍入失误（超出 $+2$ 范围且误差 $< 0.4\ \mathrm{dB}$）或次要项推导不完整。0：漏掉 $Q_2$ 的噪声或漏掉 5 kΩ 负载噪声（$\mathrm{NF} \approx 4.7$–$4.8\ \mathrm{dB}$），其余分析正确。−2（作为事实断言）：声称负载与后级 $Q_2$ 的噪声会被大电流增益（如 $\beta^2$）抑制、取 $\overline{i_{i1}^2}/\Delta f = 2qI_{C1}$，或声称共基级在输入端无噪声。
