# 参考解答 - G077

## 参考答案

设 $a_i=W_i/L_{\text{eff},i}$ 为 $M_i$ 的有效宽长比，$a=W/L_{\text{eff}}$ 为其标称值。定义两管的有符号相对失配为 $\delta=(a_1-a_2)/a$，最坏情况下 $|\delta|=0.02$。

两侧负载电阻相同，支路电流相等时差模输出为零。尾电流源为理想电流源，因此此时每支路流过 $I_D=I_{\text{TAIL}}/2=25\ \mu\mathrm A$。由题给饱和区平方律，标称过驱动电压为

$$
L_{\text{eff}}=L-2L_d-X_d=0.82\ \mu\mathrm m,\qquad
a=\frac{10}{0.82}\approx12.20,
$$

$$
V_{ov}=V_{GS}-V_t=\sqrt{\frac{2I_D}{k'_n a}}
=\sqrt{\frac{2(25\ \mu\mathrm A)}{(194\ \mu\mathrm{A/V^2})(12.20)}}
\approx0.1454\ \mathrm V.
$$

两管共源，所需的差分输入为 $V_{OS}=V_{i1}-V_{i2}=V_{GS1}-V_{GS2}$。两管阈值相同时，对等电流条件下的平方律解作一阶近似，得到 $V_{OS}\approx -V_{ov}\delta/2$。因此

$$
|V_{OS}|\approx\frac{V_{ov}}{2}|\delta|
=\frac{0.1454\ \mathrm V}{2}(0.02)\approx1.45\ \mathrm{mV}.
$$

## 评分说明

- +2 分：采用 $L_{\text{eff}}=0.82\ \mu\mathrm m$，用一阶关系或精确的 $V_{GS}$ 差值求得 1.4–1.5 mV。
- +1 分：将版图沟道长度 $L=1\ \mu\mathrm m$ 当作有效沟道长度，其余推理正确，得到 1.6 mV。出现轻微失误也给此档。
- 0 分：关系式正确，但因算术失误导致数值误差超过 10%。
- −2 分：将以下任一项断言为正确。漏掉因子 $1/2$，写成 $|V_{OS}|=V_{ov}(0.02)\approx2.9\ \mathrm{mV}$。套用双极型差分对的关系 $|V_{OS}|=V_T(0.02)$，其中 $V_T$ 为热电压。或声称在题设条件下失调取决于 $R_{\text{TAIL}}$。
