# 参考答案 - G223

低频小信号跨阻：$v_o/i_i = +R_{\text{out}} = +0.713\ \mathrm{M\Omega} \approx +0.71\ \mathrm{M\Omega}$。零值时间常数之和：$T_0 = 28.74\ \mu\mathrm{s} \approx 28.7\ \mu\mathrm{s} \rightarrow f_{-3\text{dB}} \approx 5.54\ \mathrm{kHz}$（约 $5.5\ \mathrm{kHz}$）。

- **偏置与小信号参数**（20-pF 电容在直流及低频时开路，偏置计算忽略 $\lambda$）：由 $(2.5 - V_{GS3})/30\ \mathrm{k\Omega} = \tfrac{1}{2}k_n'(W_3/L_{\text{eff}})(V_{GS3} - V_{tn})^2$（$W_3/L_{\text{eff}} = 100/0.6 = 166.7$），解得 $V_{GS3} = 1.097\ \mathrm{V}$，三只晶体管的直流电流均为 $I_D = 46.8\ \mu\mathrm{A}$（均处于饱和区）。由此得 $g_{m1} = 0.790\ \mathrm{mA/V}$（$1/g_{m1} = 1.27\ \mathrm{k\Omega}$），$g_{m2} = g_{m3} = 0.967\ \mathrm{mA/V}$，$r_{o1} = 1.07\ \mathrm{M\Omega}$，$r_{o2} = r_{o3} = 2.14\ \mathrm{M\Omega}$，$R_{\text{out}} = r_{o1}\parallel r_{o2} = 0.713\ \mathrm{M\Omega}$。
- **低频跨阻**：$i_i$ 从 $+V_{\text{SUPPLY}}$（交流地）经电阻 $1/g_{m1}$ 流出，产生 $v_{sg1} = i_i/g_{m1}$ 与 $i_{d1} = g_{m1}v_{sg1} = i_i$，故 $v_o/i_i = +R_{\text{out}} = +0.713\ \mathrm{M\Omega}$。
- **密勒倍增反馈电容**：外接 $20\ \mathrm{pF}$ 与 $C_{gd1} = W_1 L_d C_{ox} = 28\ \mathrm{fF}$ 并联，得 $C_F = 20.03\ \mathrm{pF}$。因栅极电阻 $R_g = 1/g_{m1}$，其所见电阻为 $R_F = R_g + R_{\text{out}} + g_{m1}R_{\text{out}}R_g = 1/g_{m1} + 2R_{\text{out}} = 1.43\ \mathrm{M\Omega}$，对应 $\tau_F = C_F R_F = 28.57\ \mu\mathrm{s}$。
- **其余零值时间常数**（合计约 $0.17\ \mu\mathrm{s}$，相对 $\tau_F$ 可忽略）：$C_{db1} = C_{db2} = 106\ \mathrm{fF}$（反偏电压均为 $2.5\ \mathrm{V}$，均看到 $R_{\text{out}}$）各贡献 $75.2\ \mathrm{ns}$；$C_{gd2} = 14\ \mathrm{fF}$（看到 $R_{gd2} = R_{g2} + R_{\text{out}} + g_{m2}R_{g2}R_{\text{out}} = 1.40\ \mathrm{M\Omega}$，其中 $R_{g2} = (1/g_{m3})\parallel r_{o3}\parallel 30\ \mathrm{k\Omega} = 1.00\ \mathrm{k\Omega}$）贡献 $19.6\ \mathrm{ns}$；$C_{gs1} = 84\ \mathrm{fF}$（$0.11\ \mathrm{ns}$）与镜像节点电容 $C_{gs2} + C_{gs3} + C_{db3} = 227\ \mathrm{fF}$（$0.23\ \mathrm{ns}$）共贡献 $0.33\ \mathrm{ns}$。
- **带宽**：$T_0 = 28.57 + 0.17 = 28.74\ \mu\mathrm{s} \rightarrow f_{-3\text{dB}} \approx 1/(2\pi T_0) = 5.54\ \mathrm{kHz}$（精确小信号节点分析：$5.54\ \mathrm{kHz}$）。与同一电路的双极晶体管版本（接相同 20-pF 反馈电容）相比，带宽高约 4 倍，因为驱动栅极的电阻为 $1/g_{m1}$ 而非 $r_{\pi 1}$。

## 评分说明

- **+2**：低频跨阻 $v_o/i_i \approx +0.71\ \mathrm{M\Omega}$（在 $\pm 5\%$ 内，即 $0.68$–$0.75\ \mathrm{M\Omega}$）且 $f_{-3\text{dB}}$ 在 $5.0$–$6.0\ \mathrm{kHz}$ 内，采用零值时间常数法并对 20-pF 电容正确考虑密勒倍增（$R_F \approx 1.43\ \mathrm{M\Omega}$；忽略量级极小的寄生电容，得到 $28.53\ \mu\mathrm{s} \rightarrow 5.58\ \mathrm{kHz}$，亦可接受）。
- **+1**：零值时间常数法与 20-pF 电容密勒倍增均正确，但因轻微的偏置、算术或正负号疏漏使 $v_o/i_i$、$R_F$ 或 $f_{-3\text{dB}}$ 超出 +2 范围，而三者的幅值均仍在参考值的 $\pm 15\%$ 内（$v_o/i_i$ 在 $0.61$–$0.82\ \mathrm{M\Omega}$、$R_F$ 在 $1.21$–$1.64\ \mathrm{M\Omega}$、$f_{-3\text{dB}}$ 在 $4.7$–$6.4\ \mathrm{kHz}$ 内）。
- **0**：零值时间常数法总体正确（识别出 $1/g_{m1}$ 电阻和 20-pF 电容的密勒倍增，且无 −2 档的原理性错误），但 $v_o/i_i$、20-pF 电容所见电阻 $R_F$ 或 $f_{-3\text{dB}}$ 任一项误差超过 $15\%$（涵盖 $15\%$–$30\%$ 与 $> 30\%$ 误差区间，也包括仅频率方法正确而跨阻误差超过 $15\%$ 的情形），或仅求出所求两项（$v_o/i_i$ 与 $f_{-3\text{dB}}$）中的一项。
- **−2（将错误结论当作确定结果）**：将 20-pF 电容按接地电容处理（漏掉密勒倍增）、忽略外加的 $1/g_{m1}$ 电阻（把栅极电阻当作无穷大），或给出高于 $50\ \mathrm{kHz}$ 的带宽。
