# 参考答案 - A135

在标准一阶小信号模型下（理想电流镜、$g_m \approx \sqrt{2K'(W/L)I_D}$、$g_{ds} \approx \lambda I_D$，取 $v_{ID} = v_{G1} - v_{G2}$）：

- 所有 $W/L = 1$ 时：$g_{md} \approx 104.9\ \mu\mathrm{S}$，$A_v \approx 23.3\ \mathrm{V/V}$。
- $W_1/L_1 = W_2/L_2 = 10$、$W_3/L_3 = W_4/L_4 = 1$ 时：$g_{md} \approx 331.7\ \mu\mathrm{S}$，$A_v \approx 73.7\ \mathrm{V/V}$。

关键公式与数值（使用未舍入中间值计算）：

- $g_{md} = g_{m1} = \sqrt{2K'_N (W_1/L_1)(I_{SS}/2)} = \sqrt{K'_N I_{SS} (W_1/L_1)}$（每个输入管流过 $I_{SS}/2 = 50\ \mu\mathrm{A}$；电流镜把两个半边电流相加）：
  - $W_1/L_1 = 1$：$\sqrt{(110\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})(1)} \approx 104.88\ \mu\mathrm{S} \approx 104.9\ \mu\mathrm{S}$。
  - $W_1/L_1 = 10$：$\sqrt{(110\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})(10)} \approx 331.66\ \mu\mathrm{S} \approx 331.7\ \mu\mathrm{S}$。
- $R_{out} = 1/(g_{ds2} + g_{ds4})$，其中 $g_{ds2} + g_{ds4} = (\lambda_N + \lambda_P)(I_{SS}/2) = (0.09\ \mathrm{V^{-1}})(50\ \mu\mathrm{A}) = 4.5\ \mu\mathrm{S}$，故两种情况下均有 $R_{out} \approx 222.2\ \mathrm{k\Omega}$（$\approx 222\ \mathrm{k\Omega}$）。
- $A_v = g_{md}/(g_{ds2} + g_{ds4}) \approx 104.88/4.5 \approx 23.3\ \mathrm{V/V}$ 及 $331.66/4.5 \approx 73.7\ \mathrm{V/V}$。一阶近似下负载的 $W/L$ 不出现在结果中，增益按 $\sqrt{W_1/L_1}$ 增大（此处增大为 $\sqrt{10}$ 倍）。
- 计入有限电流镜负载的精确小信号节点分析（$g_{m3} \approx 70.71\ \mu\mathrm{S}$、$g_{ds1} = 2.0\ \mu\mathrm{S}$、$g_{ds3} = 2.5\ \mu\mathrm{S}$、理想尾电流源）给出 $g_{md} \approx 101.7\ \mu\mathrm{S}$ / $321.6\ \mu\mathrm{S}$，$R_{out} \approx 225.3\ \mathrm{k\Omega}$，$A_v \approx 22.9\ \mathrm{V/V}$ / $72.4\ \mathrm{V/V}$。

## 评分说明

两种尺寸情况各占一半分数。

- **+2 分**：两种情况均在一阶理想电流镜答案（$104.9\ \mu\mathrm{S}$ / $23.3\ \mathrm{V/V}$；$331.7\ \mu\mathrm{S}$ / $73.7\ \mathrm{V/V}$）的 $\pm 3\%$ 以内。计入有限电流镜负载的精确小信号分析（无论理想尾电流源还是计入 $g_{ds5} = \lambda_N I_{SS}$，均得 $101.7\ \mu\mathrm{S}$ / $22.9\ \mathrm{V/V}$ 与 $321.6\ \mu\mathrm{S}$ / $72.4\ \mathrm{V/V}$，$R_{out} \approx 225.3\ \mathrm{k\Omega}$）同样给满分（+2 分）；仅对 $g_{md}$ 计入简化镜像增益而保留 $R_{out} \approx 222\ \mathrm{k\Omega}$ 的估算（$101.7\ \mu\mathrm{S}$ / $22.6\ \mathrm{V/V}$ 与 $321.7\ \mu\mathrm{S}$ / $71.5\ \mathrm{V/V}$）也可接受（+2 分）。同时给出理想电流镜与有限电流镜结果不视为冲突。中间表达式笔误但后续数值表明未按误式计算属轻微问题。
- **+1 分**：两种情况均使用正确公式，其中一种完全正确、另一种有轻微算术或舍入失误；或计算正确但附带说明有轻微瑕疵。
- **0 分**：一种情况完全正确、另一种错误；或两种情况的 $g_{md}$ 正确但 $R_{out}$ / $A_v$ 计算有误（如漏掉一个沟道电导）。
- **−2 分**（作为结论断言）：用 $I_{SS}$ 而非 $I_{SS}/2$ 计算 $g_{ds}$（得出 $A_v \approx 11.7\ \mathrm{V/V}$ 与 $36.9\ \mathrm{V/V}$），将 $g_{md}$ 误取为 $\sqrt{2K'_N I_{SS}(W_1/L_1)}$ 或 $g_{m1}/2$，或在一阶近似下错误声称增益依赖负载 $W/L$（例如误取 $R_{out} \approx 1/g_{m3}$）。
