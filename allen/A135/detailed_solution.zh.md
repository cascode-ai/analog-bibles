# 详细步骤 - A135

题设所有晶体管均处于饱和区。$v_{ID} = 0$ 时尾电流 $I_{SS}$ 在 M1 与 M2 之间平均分配，M1–M4 的静态漏极电流均为 $I_D = I_{SS}/2 = 50\ \mu\mathrm{A}$。因题目未给定直流 $V_{DS}$，采用标准一阶小信号参数 $g_m \approx \sqrt{2K'(W/L)I_D}$ 和 $g_{ds} \approx \lambda I_D$（忽略较小的 $1 + \lambda V_{DS}$ 因子）；所有晶体管沟道长度均为 $1\ \mu\mathrm{m}$，故题给 $\lambda_N$ 与 $\lambda_P$ 直接适用于各管。差分输入使电流在 M1 与 M2 之间转移，电流镜 M3–M4 将 M1 的电流变化复制到输出节点，与 M2 符号相反的电流变化相加。电压增益为 $A_v = g_{md}R_{out}$。

### 第 1 步 — 差分跨导

令 $v_{ID} = v_{G1} - v_{G2}$。在一阶理想电流镜近似下（求短路跨导时忽略 $r_{ds1}, r_{ds2}$，由对称性 M1–M2 的公共源极为交流虚地），每个输入管承受的栅源小信号电压为 $\pm v_{ID}/2$：

$$
i_{d1} = \frac{g_{m1}v_{ID}}{2},\qquad i_{d2} = -\frac{g_{m2}v_{ID}}{2}.
$$

电流镜理想时，$i_{d4} = i_{d3} = i_{d1}$。由 [图 1]，$i_{OUT} = i_{D4} - i_{D2}$，故输出对交流地短路（$v_{out} = 0$）时，

$$
i_{out} = i_{d4} - i_{d2} = i_{d1} - i_{d2} = g_{m1}v_{ID},\qquad g_{md} = g_{m1} = g_{m2}.
$$

每个输入管的静态电流为 $I_{D1} = I_{D2} = I_{SS}/2$，因此

$$
g_{md} = \sqrt{2K'_N\frac{W_1}{L_1}\frac{I_{SS}}{2}} = \sqrt{K'_N I_{SS}\frac{W_1}{L_1}}.
$$

### 第 2 步 — 输出电阻

令两输入端交流接地（$v_{g1} = v_{g2} = 0$）且尾电流源理想（$r_{ds5} \to \infty$），在输出节点加小信号测试电压 $v_t$。测试电流一方面经 $r_{ds4}$ 流向交流地（$g_{ds4}v_t$），另一方面流入 M2 漏极（$i_{d2}$）。

由于二极管连接的 M3 将 M1 漏极近似钳位在交流地附近，从公共源极看入 M1 源极的阻抗约为 $1/g_{m1}$，从而对 M2 形成源极退化。流经 $r_{ds2}$ 的电流 $g_{ds2}(v_t - v_s)$ 使公共源极电位略微抬升至 $v_s \approx \frac{g_{ds2}}{2g_{m1}}v_t \ll v_t$（因此几乎全部测试电压 $v_t$ 仍降在 $r_{ds2}$ 上），并在 M2 内部诱发反向受控源电流 $-g_{m2}v_s \approx -\frac{1}{2}g_{ds2}v_t$。等价地，M2 经源极退化后的漏极电阻为

$$
R_{d2} \approx r_{ds2} + (1 + g_{m2}r_{ds2})\frac{1}{g_{m1}} \approx 2r_{ds2} \quad (g_{m1} = g_{m2},\ g_{m2}r_{ds2} \gg 1),
$$

故流入 M2 的净电流减半为 $i_{d2} \approx \frac{1}{2}g_{ds2}v_t$。由于理想尾电流源电流不变，该电流只能向上流经 M1（$i_{d1} = -i_{d2}$）进入 M3，再经镜像管 M4 在输出节点额外吸收约 $\frac{1}{2}g_{ds2}v_t$，使 M2 支路对输出电导的贡献翻倍回 $g_{ds2}v_t$。加上流经 $r_{ds4}$ 的 $g_{ds4}v_t$，一阶输出电导等于 M2 与 M4 漏极电导之和，两管均工作在 $I_{SS}/2 = 50\ \mu\mathrm{A}$：

$$
G_{out} \approx g_{ds2} + g_{ds4} = (\lambda_N + \lambda_P)\frac{I_{SS}}{2} = (0.04 + 0.05)\ \mathrm{V^{-1}} \cdot (50\ \mu\mathrm{A}) = 4.5\ \mu\mathrm{S},
$$

$$
R_{out} = \frac{1}{g_{ds2} + g_{ds4}} \approx 222.2\ \mathrm{k\Omega} \approx 222\ \mathrm{k\Omega}.
$$

两种尺寸下该值相同：一阶近似下负载的 $W/L$ 不进入表达式，因为沟道长度均为 $1\ \mu\mathrm{m}$ 时 $g_{ds}$ 仅由 $\lambda$ 和 $I_D$ 决定。

### 第 3 步 — 两种情况的计算

由 $A_v = v_{out}/v_{ID} = g_{md}R_{out} = g_{md}/(g_{ds2} + g_{ds4})$，保留未舍入中间值计算：

- 当 $W_1/L_1 = W_2/L_2 = 1$ 时：

$$
g_{md} = \sqrt{(110\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})(1)} \approx 104.88\ \mu\mathrm{S} \approx 104.9\ \mu\mathrm{S},
$$

$$
A_v = \frac{104.88\ \mu\mathrm{S}}{4.5\ \mu\mathrm{S}} \approx 23.31 \approx 23.3\ \mathrm{V/V}.
$$

- 当 $W_1/L_1 = W_2/L_2 = 10$ 时：

$$
g_{md} = \sqrt{(110\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})(10)} \approx 331.66\ \mu\mathrm{S} \approx 331.7\ \mu\mathrm{S},
$$

$$
A_v = \frac{331.66\ \mu\mathrm{S}}{4.5\ \mu\mathrm{S}} \approx 73.70 \approx 73.7\ \mathrm{V/V}.
$$

| $W_1/L_1 = W_2/L_2$ | $W_3/L_3 = W_4/L_4$ | $g_{md}$ | $R_{out}$ | $A_v$ |
|---|---|---|---|---|
| 1 | 1 | $104.9\ \mu\mathrm{S}$ | $222\ \mathrm{k\Omega}$ | $23.3\ \mathrm{V/V}$ |
| 10 | 1 | $331.7\ \mu\mathrm{S}$ | $222\ \mathrm{k\Omega}$ | $73.7\ \mathrm{V/V}$ |

输入管 $W/L$ 增大 10 倍，使 $g_{md}$ 及电压增益 $A_v$ 提高 $\sqrt{10}$ 倍。

### 第 4 步 — 精确小信号校核（计入有限电流镜负载）

在理想尾电流源（$g_{ds5} = 0$）条件下同时保留 $r_{ds1}$–$r_{ds4}$ 时，由于 M1 漏极存在小信号压降 $v_x \neq 0$ 而 M2 漏极接地（求 $g_{md}$ 时）或加测试压（求 $R_{out}$ 时），电路轻微不对称，公共源极不再严格为交流地。联立公共源极 $v_s$、二极管节点 $v_x$ 与输出节点的基尔霍夫电流方程，可得精确解：

$$
g_{md,\mathrm{exact}} = g_{m1}\frac{2g_{m3} + g_{ds3}}{2g_{m3} + 2g_{ds3} + g_{ds1}}, \qquad
G_{out,\mathrm{exact}} = (g_{ds2} + g_{ds4})\frac{2(g_{m3} + g_{ds3})}{2g_{m3} + 2g_{ds3} + g_{ds1}}.
$$

可见在 $A_v = g_{md}/G_{out}$ 中，含 $g_{ds1}$ 的分母精确相消：

$$
A_{v,\mathrm{exact}} = \frac{g_{m1}}{g_{ds2} + g_{ds4}}\cdot\frac{2g_{m3} + g_{ds3}}{2(g_{m3} + g_{ds3})}
= \frac{g_{m1}}{g_{ds2} + g_{ds4}}\left(1 - \frac{g_{ds3}}{2(g_{m3} + g_{ds3})}\right).
$$

代入 $g_{m3} = g_{m4} = \sqrt{2(50\ \mu\mathrm{A/V^2})(50\ \mu\mathrm{A})} \approx 70.71\ \mu\mathrm{S}$、$g_{ds1} = g_{ds2} = 2.0\ \mu\mathrm{S}$ 与 $g_{ds3} = g_{ds4} = 2.5\ \mu\mathrm{S}$：

- $g_{md,\mathrm{exact}} / g_{m1} \approx 0.9697$（$-3.0\%$），得 $g_{md} \approx 101.7\ \mu\mathrm{S}$（$W_1/L_1 = 1$）与 $321.6\ \mu\mathrm{S}$（$W_1/L_1 = 10$）。
- $G_{out,\mathrm{exact}} \approx 4.44\ \mu\mathrm{S}$，故 $R_{out,\mathrm{exact}} \approx 225.3\ \mathrm{k\Omega}$（比 $222.2\ \mathrm{k\Omega}$ 高 $+1.4\%$）。
- $A_{v,\mathrm{exact}} / A_{v,\mathrm{ideal}} \approx 0.9829$（$-1.7\%$），得 $A_v \approx 22.9\ \mathrm{V/V}$（$W_1/L_1 = 1$）与 $72.4\ \mathrm{V/V}$（$W_1/L_1 = 10$）。

若进一步计入尾电流管 M5 的有限电导 $g_{ds5} = \lambda_N I_{SS} = 4.0\ \mu\mathrm{S}$，$g_{md}$、$R_{out}$ 与 $A_v$ 的变化均小于 $0.03\%$。（相比之下，若仅对 $g_{md}$ 乘以近似镜像增益 $g_{m3}/(g_{m3}+g_{ds3}+g_{ds1}) \approx 0.940$ 而保留 $R_{out} \approx 222.2\ \mathrm{k\Omega}$，会得到 $g_{md} \approx 101.7 / 321.7\ \mu\mathrm{S}$ 和 $A_v \approx 22.6 / 71.5\ \mathrm{V/V}$，因忽略了 $R_{out}$ 约 $+1.4\%$ 的增大而略微低估 $A_v$。）
