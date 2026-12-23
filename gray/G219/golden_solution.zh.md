$T_0 \approx 2.79$ ns（≈ 2.8 ns）→ $f_{-3\text{dB}} \approx 57$ MHz（低频增益 $-g_{m2}R_L = -8.22$）。

- 器件参数：$g_{m1} = \sqrt{2k_n'(W/L_{\text{eff}})I_{D1}} = 0.612$ mA/V（$1/g_{m1} = 1.63\ \mathrm{k\Omega}$），$g_{m2} = 2.74$ mA/V，$C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = 74.7$ fF。
- $C_{gs1}$（空载跟随器的栅源之间）：$1/g_{m1} = 1.63\ \mathrm{k\Omega}$ → 0.122 ns（0.12 ns）。
- $C_{gd1}$（栅极到交流地，漏极接交流地）：$R_S = 100\ \mathrm{k\Omega}$ → 1.40 ns。
- $C_{sb1}$、$C_{gs2}$（节点 $s_1$ 到地）：$1/g_{m1} = 1.63\ \mathrm{k\Omega}$ → 0.294 ns（0.29 ns）和 0.122 ns（0.12 ns）。
- $C_{gd2}$（$s_1$ 到输出）：$R_A + R_L + g_{m2}R_LR_A$，其中 $R_A = 1/g_{m1} = 1.63\ \mathrm{k\Omega}$ → $1.63 + 3 + 13.4 = 18.0\ \mathrm{k\Omega}$ → 0.253 ns（0.25 ns）。
- $C_{db2}$（输出到地）：$R_L = 3\ \mathrm{k\Omega}$ → 0.60 ns。（$C_{db1}$ 和 $C_{sb2}$ 被短路。）
- $T_0 = 2.79$ ns（按未舍入中间值求和；按两位小数条目求和为 2.78 ns）→ $f_{-3\text{dB}} \approx 57.0$ MHz（≈ 57 MHz；精确节点分析：≈ 83 MHz，为复数极点）。

## 评分说明

- **+2**：计入全部六个未被短路的电容且零值电阻均正确（$R_{gd1} = R_S = 100\ \mathrm{k\Omega}$ 且无密勒倍增，$R_{gs1} = R_{sb1} = R_{gs2} = 1/g_{m1} \approx 1.63\ \mathrm{k\Omega}$，$R_{gd2} \approx 18.0\ \mathrm{k\Omega}$，$R_{db2} = R_L = 3\ \mathrm{k\Omega}$，并指出 $C_{db1}$、$C_{sb2}$ 被短路），求得 $T_0 \approx 2.6\text{–}3.1\ \mathrm{ns}$、$f_{-3\text{dB}} \approx 52\text{–}62\ \mathrm{MHz}$（或通过正确推导的精确节点分析求得接近 $83\ \mathrm{MHz}$ 的结果，约 $78\text{–}88\ \mathrm{MHz}$）。
- **+1**：零值时间常数法框架正确，且正确处理 $C_{gd1}$ 无密勒倍增（$R_{gd1} = R_S$）与 $R_{gs1} = 1/g_{m1}$，但遗漏或算错某一非主导时间常数（例如遗漏 $C_{sb1}$ 得 $63.8\ \mathrm{MHz}$、遗漏 $C_{gd2}$ 得 $62.7\ \mathrm{MHz}$、遗漏 $C_{gs1}$ 或 $C_{gs2}$ 得 $59.6\ \mathrm{MHz}$，或忽略 $C_{gd2}$ 的密勒增益得 $61.2\ \mathrm{MHz}$），或存在轻微算术疏漏使 $f_{-3\text{dB}}$ 仍在参考值的 $\pm 20\%$ 内（约 $46\text{–}68\ \mathrm{MHz}$）。
- **0**：MOSFET 模型与零值时间常数法总体拓扑正确（无 −2 档所列错误），但因遗漏较大电容（例如遗漏 $C_{db2}$ 得 $72.7\ \mathrm{MHz}$、遗漏 $C_{gd1}$ 得 $114\ \mathrm{MHz}$）、同时遗漏多个电容（例如同时遗漏 $C_{sb1}$ 和 $C_{db2}$ 得 $83.9\ \mathrm{MHz}$），或 $g_m$、$C_{gs}$、$R_{gd2}$ 出现较大计算错误，导致 $f_{-3\text{dB}}$ 偏差超过 $20\%$。
- **−2（将错误结论当作确定结果）**：根本性的拓扑或器件模型错误，如对 $C_{gd1}$ 套用达林顿式密勒倍增（$R_{gd1} \approx 925\ \mathrm{k\Omega}$，$f_{-3\text{dB}} \approx 11\ \mathrm{MHz}$，误将 $M_1$ 漏极当作接在输出端）、把 $C_{gs1}$ 的等效电阻取为 $R_S$ 量级（约 $100\ \mathrm{k\Omega}$，得出约 $16\ \mathrm{MHz}$ 并误使 $C_{gs1}$ 占主导），或套用含有限 $r_\pi$ 或 $\beta$ 的双极晶体管式分析。
