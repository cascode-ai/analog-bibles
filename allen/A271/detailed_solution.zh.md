# 详细步骤 - A271

这是一个两级 CMOS 运放：第一级为带 p 沟道电流镜有源负载（M3–M4）的 n 沟道差分输入对（M1–M2），第二级为以 n 沟道电流沉（M7）为负载的 p 沟道共源放大级（M6）。在低频直流极限（$\omega \to 0$）下，米勒补偿电容 $C_c = 5\ \mathrm{pF}$ 与负载电容 $C_L = 20\ \mathrm{pF}$ 均相当于开路，且 M6 栅极无直流电流，两级级联不存在级间负载效应，故总增益为 $A_{vd}(0) = A_{v1}A_{v2}$。所有晶体管均工作在饱和区且忽略体效应，小信号跨导与输出电导为

$$
g_m = \sqrt{2K'\left(\frac{W}{L}\right)I_D}, \qquad g_{ds} = \frac{1}{r_{ds}} = \lambda I_D.
$$

### 第 1 步 — 第一级差模增益 $A_{v1}$

由差分对称性，第一级每只晶体管（M1–M4）各流过一半尾电流：

$$
I_{D1} = I_{D2} = I_{D3} = I_{D4} = \frac{I_5}{2} = \frac{45.7\ \mu\mathrm{A}}{2} = 22.85\ \mu\mathrm{A}.
$$

在 [图 1] 中，反相输入端（$-$）接 M1 栅极，同相输入端（$+$）接 M2 栅极，因此平衡差模输入 $v_{in} = v_+ - v_- = v_{g2} - v_{g1}$ 对应 $v_{g1} = -v_{in}/2$、$v_{g2} = +v_{in}/2$。在常规的高尾电流源电阻近似下（尾节点视为交流虚地），M1 产生小信号漏极电流 $i_{d1} = -g_{m1}v_{in}/2$，经 M3–M4（宽长比均为 $10/1$）按 $1:1$ 镜像，使 M4 向第一级输出节点 $v_1$（M2 与 M4 公共漏极、M6 栅极）注入 $i_{sd4} \approx -g_{m1}v_{in}/2$；同时 M2 从节点 $v_1$ 抽取 $i_{d2} = +g_{m2}v_{in}/2 = +g_{m1}v_{in}/2$。在输出电导为 $g_{ds2} + g_{ds4}$ 的节点 $v_1$ 列写 KCL：

$$
(g_{ds2} + g_{ds4})v_1 = i_{sd4} - i_{d2} = -\frac{g_{m1}}{2}v_{in} - \frac{g_{m1}}{2}v_{in} = -g_{m1}v_{in}
\;\Rightarrow\;
A_{v1} = \frac{v_1}{v_{in}} = -\frac{g_{m1}}{g_{ds2} + g_{ds4}}.
$$

代入 n 沟道输入对管参数（$K'_N = 110\ \mu\mathrm{A/V^2}$，$(W/L)_1 = 10$，$\lambda_N = 0.04\ \mathrm{V^{-1}}$）与 p 沟道镜像负载参数（$\lambda_P = 0.05\ \mathrm{V^{-1}}$）：

$$
g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(10)(22.85\ \mu\mathrm{A})} \approx 224.21\ \mu\mathrm{S} \approx 224\ \mu\mathrm{S},
$$
$$
g_{ds2} + g_{ds4} = (\lambda_N + \lambda_P)\frac{I_5}{2} = (0.04 + 0.05)\ \mathrm{V^{-1}}(22.85\ \mu\mathrm{A}) = 2.0565\ \mu\mathrm{S} \approx 2.06\ \mu\mathrm{S},
$$
$$
A_{v1} = -\frac{224.21\ \mu\mathrm{S}}{2.0565\ \mu\mathrm{S}} \approx -109.02\ \mathrm{V/V} \approx -109\ \mathrm{V/V}
\qquad \left(R_{out1} = \frac{1}{g_{ds2} + g_{ds4}} \approx 486\ \mathrm{k\Omega}\right).
$$

### 第 2 步 — 第二级增益 $A_{v2}$

第二级是以 n 沟道电流沉 M7（栅极接直流偏置，交流下 $v_{gs7} = 0$）为负载的 p 沟道共源级 M6（$W/L = 100/1$，源极交流接地），两管直流电流均为 $I_6 = I_7 = 228\ \mu\mathrm{A}$。由于 $v_{sg6} = -v_1$，M6 向输出节点 $v_{out}$ 注入的小信号电流为 $i_{sd6} = -g_{m6}v_1$。低频下 $C_c$ 与 $C_L$ 开路，对 $v_{out}$ 列写 KCL：

$$
g_{m6}v_1 + (g_{ds6} + g_{ds7})v_{out} = 0
\;\Rightarrow\;
A_{v2} = \frac{v_{out}}{v_1} = -\frac{g_{m6}}{g_{ds6} + g_{ds7}}.
$$

代入 p 沟道管 M6 参数（$K'_P = 50\ \mu\mathrm{A/V^2}$，$(W/L)_6 = 100$，$\lambda_P = 0.05\ \mathrm{V^{-1}}$）与 n 沟道管 M7 参数（$\lambda_N = 0.04\ \mathrm{V^{-1}}$）：

$$
g_{m6} = \sqrt{2(50\ \mu\mathrm{A/V^2})(100)(228\ \mu\mathrm{A})} \approx 1.5100\ \mathrm{mS} \approx 1.51\ \mathrm{mS},
$$
$$
g_{ds6} + g_{ds7} = (\lambda_P + \lambda_N)I_6 = (0.05 + 0.04)\ \mathrm{V^{-1}}(228\ \mu\mathrm{A}) = 20.52\ \mu\mathrm{S} \approx 20.5\ \mu\mathrm{S},
$$
$$
A_{v2} = -\frac{1.5100\ \mathrm{mS}}{20.52\ \mu\mathrm{S}} \approx -73.59\ \mathrm{V/V} \approx -73.6\ \mathrm{V/V}
\qquad \left(R_{out2} = \frac{1}{g_{ds6} + g_{ds7}} \approx 48.7\ \mathrm{k\Omega}\right).
$$

### 第 3 步 — 总增益与合理性检查

两级均为反相放大，级联相乘得到正的低频差模电压增益（使用未舍入中间值计算）：

$$
A_{vd}(0) = A_{v1}A_{v2} = \frac{g_{m1}g_{m6}}{(g_{ds2} + g_{ds4})(g_{ds6} + g_{ds7})} = (-109.02)(-73.59) \approx 8.02 \times 10^3\ \mathrm{V/V} \approx 8.0 \times 10^3\ \mathrm{V/V},
$$
$$
20\log_{10}\!\left|A_{vd}(0)\right| = 20\log_{10}(8.023 \times 10^3) \approx 78.1\ \mathrm{dB} \approx 78\ \mathrm{dB}.
$$

**合理性检查：**
- 若第一级支路电流改取舍入后的参考电流 $I_{D1} = I_8 = 22.8\ \mu\mathrm{A}$（而非 $I_5/2 = 22.85\ \mu\mathrm{A}$），则 $g_{m1} \approx 224.0\ \mu\mathrm{S}$、$g_{ds2} + g_{ds4} = 2.052\ \mu\mathrm{S}$、$A_{v1} \approx -109.1\ \mathrm{V/V}$、$A_{vd}(0) \approx 8.03 \times 10^3\ \mathrm{V/V}$（$78.1\ \mathrm{dB}$），舍入后仍为 $8.0 \times 10^3\ \mathrm{V/V}$（$78\ \mathrm{dB}$）。
- 若计入有限尾电流源电导 $g_{ds5} = \lambda_N I_5$ 与电流镜节点有限电导 $g_{m3} + g_{ds1} + g_{ds3}$，精确求解四节点小信号 KCL 方程得到 $A_{v1} \approx -108.6$（偏移 $-0.4\%$）与 $A_{vd}(0) \approx 7.99 \times 10^3\ \mathrm{V/V}$（$78.1\ \mathrm{dB}$），说明标准两级近似公式的误差小于 $0.5\%$。
