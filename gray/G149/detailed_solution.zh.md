# 详细步骤 - G149

有限的运放共模抑制比（CMRR）会将运放共模输入电压的变化转化为等效的差模输入失调电压。为了求出 [图 1] 所示仪表放大器的输入参考失调电压，我们建立含有限差模增益和共模增益的运放线性模型，结合匹配电阻网络的节点关系进行精确推导，最后代入相对于调零点 $V_{IC} = 0$ 的最大共模偏移求得最小 CMRR。

### 第 1 步 — 电路符号与运放 CMRR 模型

将 [图 1] 中成对匹配的电阻记为 $R_1 = 1\ \mathrm{k\Omega}$（两个串联输入电阻）与 $R_2 = 1\ \mathrm{M\Omega}$（反馈电阻与同相端接地电阻）。设上输入端（`+`）和下输入端（`-`）的电压分别为 $v_{i1}$ 和 $v_{i2}$，则电路的差模与共模输入电压分别为

$$
v_{\mathrm{in}} = v_{i1} - v_{i2}, \qquad V_{IC} = \frac{v_{i1} + v_{i2}}{2}.
$$

记运放同相端和反相端电压为 $v_+$ 和 $v_-$，则运放自身的差模与共模输入分别为 $v_{id,\mathrm{oa}} = v_+ - v_-$ 和 $v_{ic,\mathrm{oa}} = (v_+ + v_-)/2$。由于初始失调已在 $V_{IC} = 0$ 处调零，运放的线性输出可写为

$$
v_{\mathrm{out}} = A_{dm} v_{id,\mathrm{oa}} + A_{cm} v_{ic,\mathrm{oa}} = A_{dm}\!\left(v_{id,\mathrm{oa}} + \frac{A_{cm}}{A_{dm}} v_{ic,\mathrm{oa}}\right),
$$

其中 $\mathrm{CMRR} = |A_{dm}/A_{cm}|$。因此，运放共模输入变化 $\Delta V_{IC,\mathrm{oa}}$ 产生的输出偏移，等效于一个幅度为

$$
|\Delta V_{OS,\mathrm{oa}}| = \left|\frac{A_{cm}}{A_{dm}}\right| |\Delta V_{IC,\mathrm{oa}}| = \frac{|\Delta V_{IC,\mathrm{oa}}|}{\mathrm{CMRR}}, \qquad \mathrm{CMRR} = \left|\frac{\partial V_{OS,\mathrm{oa}}}{\partial V_{IC,\mathrm{oa}}}\right|^{-1}
$$

的运放输入失调电压。

### 第 2 步 — 电阻网络因子的精确抵消

按定义，在给定共模输入 $V_{IC}$ 下，电路的输入参考失调电压 $V_{OS,\mathrm{in}}$ 就是使输出 $v_{\mathrm{out}} = 0$ 所需的差模输入 $v_{\mathrm{in}} = v_{i1} - v_{i2}$。当 $v_{\mathrm{out}} = 0$ 且电阻完全匹配时，上、下两条支路都是完全对称的 $R_1$–$R_2$ 对地分压网络：

$$
v_+ = v_{i2}\,\frac{R_2}{R_1 + R_2}, \qquad v_- = v_{i1}\,\frac{R_2}{R_1 + R_2}.
$$

因此在 $v_{\mathrm{out}} = 0$ 时有

$$
v_{ic,\mathrm{oa}} = \frac{v_+ + v_-}{2} = V_{IC}\,\frac{R_2}{R_1 + R_2}, \qquad v_{id,\mathrm{oa}} = v_+ - v_- = -V_{OS,\mathrm{in}}\,\frac{R_2}{R_1 + R_2}.
$$

代入 $v_{\mathrm{out}} = A_{dm}v_{id,\mathrm{oa}} + A_{cm}v_{ic,\mathrm{oa}} = 0$，得

$$
A_{dm}\!\left(-V_{OS,\mathrm{in}}\,\frac{R_2}{R_1 + R_2}\right) + A_{cm}\!\left(V_{IC}\,\frac{R_2}{R_1 + R_2}\right) = 0.
$$

公因子 $R_2/(R_1 + R_2)$ 从两项中严格约去（与比值 $R_2/R_1$ 无关，且在开环增益 $A_{dm}$ 有限时同样成立），从而精确得到

$$
V_{OS,\mathrm{in}} = \frac{A_{cm}}{A_{dm}}\,V_{IC} \quad\Longrightarrow\quad |V_{OS,\mathrm{in}}| = \frac{|V_{IC}|}{\mathrm{CMRR}}.
$$

也可以从两步折算的角度理解这一精确抵消：

1. 电阻分压使到达运放输入端的共模电压衰减了
   $$
   \frac{R_2}{R_1 + R_2} = \frac{1000}{1001} \approx 0.999001.
   $$
2. 运放输入端的失调 $\Delta V_{OS,\mathrm{oa}}$ 经噪声增益放大后在输出端产生 $(1 + R_2/R_1)\Delta V_{OS,\mathrm{oa}}$，除以理想差模信号增益幅度 $R_2/R_1 = 1000$ 折算到电路输入端时，乘以的系数为
   $$
   \frac{1 + R_2/R_1}{R_2/R_1} = \frac{R_1 + R_2}{R_2} = \frac{1001}{1000} = 1.001.
   $$

这两个因子互为精确倒数：
$$
\frac{R_2}{R_1 + R_2} \cdot \frac{R_1 + R_2}{R_2} = 1,
$$
因此它们恒等抵消，并不会带来 $0.1\%$ 的偏差。当电阻完全匹配时，电阻桥本身不引入共模误差，闭环 CMRR 恒等于运放自身的 CMRR。（反之，若电阻存在失配，电阻桥本身会将 $V_{IC}$ 转化为差模误差，从而额外限制整机 CMRR。）

### 第 3 步 — 最大共模偏移与所需最小 CMRR

失调在 $V_{IC} = 0$ 处已调零，给定共模输入范围 $-10\ \mathrm{V} \le V_{IC} \le +10\ \mathrm{V}$ 在正负任一方向上距调零点的最大偏移均为 $|\Delta V_{IC}|_{\max} = 10\ \mathrm{V}$。要求在整个范围内满足 $|V_{OS,\mathrm{in}}| < 1\ \mathrm{mV}$，则有

$$
\frac{10\ \mathrm{V}}{\mathrm{CMRR}} < 1\ \mathrm{mV} \quad\Longrightarrow\quad \mathrm{CMRR} > \frac{10\ \mathrm{V}}{10^{-3}\ \mathrm{V}} = 10^4.
$$

换算为分贝：

$$
\mathrm{CMRR}_{\mathrm{dB}} = 20\log_{10}(10^4) = 80\ \mathrm{dB}.
$$

因此，满足要求的运放最小 CMRR 为 **$10^4$（$80\ \mathrm{dB}$）**（严格而言需 $\mathrm{CMRR} > 10^4$，以使 $V_{IC} = \pm 10\ \mathrm{V}$ 时 $|V_{OS,\mathrm{in}}| < 1\ \mathrm{mV}$）。
