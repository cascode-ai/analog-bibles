# 详细步骤 - G406

用两个约束代替理想运放：由于 $R_3$ 将上方 `+` 输出端反馈至上方 `−` 输入端、$R_4$ 将下方 `−` 输出端反馈至下方 `+` 输入端，环路构成负反馈，因此 $a_{dm}\to-\infty$ 迫使 $v_{i1}=v_{i2}=v_i$，而 $a_{cm}=0$ 迫使 $v_{oc}=(v_{o1}+v_{o2})/2=0$，即 $v_{o1}+v_{o2}=0$。在每个输入节点列 KCL，解出 $v_i$ 和 $v_{od}$。输入电阻失配时，共模输入电平 $v_i$ 不再从 $v_{od}$ 中消去，从而产生共模到差模的转换（CM-to-DM conversion）。

### 第 1 步 — 用 $v_i$ 表示各输出

没有电流流入运放，因此流过 $R_1$ 的电流继续流过 $R_3$：

$$
\frac{v_{s1}-v_i}{R_1}=\frac{v_i-v_{o1}}{R_3}
\;\Rightarrow\;
v_{o1}=v_i\left(1+\frac{R_3}{R_1}\right)-\frac{R_3}{R_1}v_{s1},
$$

下侧同理，并代入 $R_4=R_3$：

$$
\frac{v_{s2}-v_i}{R_2}=\frac{v_i-v_{o2}}{R_4}
\;\Rightarrow\;
v_{o2}=v_i\left(1+\frac{R_4}{R_2}\right)-\frac{R_4}{R_2}v_{s2}
=v_i\left(1+\frac{R_3}{R_2}\right)-\frac{R_3}{R_2}v_{s2}.
$$

代入题给数值（$R_1=1.01\ \mathrm{k\Omega}$，$R_2=0.99\ \mathrm{k\Omega}$，$R_3=R_4=5\ \mathrm{k\Omega}$），得 $R_3/R_1=500/101\approx4.95050$，$R_3/R_2=500/99\approx5.05051$。

### 第 2 步 — 由 $v_{oc}=0$ 求运放输入电平

令 $v_{o1}+v_{o2}=0$：

$$
v_i=\frac{R_3\left(v_{s1}/R_1+v_{s2}/R_2\right)}{2+R_3/R_1+R_3/R_2}
=\frac{R_3\left(R_2v_{s1}+R_1v_{s2}\right)}{2R_1R_2+R_3(R_1+R_2)}
\approx\frac{4.95050v_{s1}+5.05051v_{s2}}{12.00100}.
$$

由于对任意输入都有 $v_{oc}=0$，无论是否失配，$A_{cm}=A_{dm-cm}=0$ 都严格成立。

### 第 3 步 — 差模输出

将第 1 步的两个表达式相减：

$$
v_{od}=v_{o1}-v_{o2}=v_i\left(\frac{R_3}{R_1}-\frac{R_3}{R_2}\right)-R_3\left(\frac{v_{s1}}{R_1}-\frac{v_{s2}}{R_2}\right),
\qquad \frac{R_3}{R_1}-\frac{R_3}{R_2}=-\frac{1000}{9999}\approx-0.10001.
$$

第一项是失配通路：任何 $v_i$ 现在都会到达 $v_{od}$，而 $v_i$ 主要由信号源的共模决定。

### 第 4 步 — 共模与差模输入下的增益

共模输入，$v_{s1}=v_{s2}=v_{sc}$：

$$
v_i=\frac{R_3(R_1+R_2)}{2R_1R_2+R_3(R_1+R_2)}v_{sc}=\frac{50000}{59999}v_{sc}\approx0.83335v_{sc},
$$

$$
v_{od}=(v_i-v_{sc})\left(\frac{R_3}{R_1}-\frac{R_3}{R_2}\right)
=\frac{2R_3(R_1-R_2)}{2R_1R_2+R_3(R_1+R_2)}v_{sc}
=\frac{1000}{59999}v_{sc}\approx+0.01667v_{sc}\approx+0.0167v_{sc}.
$$

令 $R_1=R+\Delta R/2$、$R_2=R-\Delta R/2$（其中 $R=1\ \mathrm{k\Omega}$，$\Delta R=R_1-R_2=0.02\ \mathrm{k\Omega}$），可得精确式及其一阶近似：

$$
A_{cm-dm}=\frac{R_3\Delta R}{R(R+R_3)-(\Delta R)^2/4}=\frac{1000}{59999}\approx+0.0167,
\qquad
A_{cm-dm}\approx\frac{R_3}{R}\frac{\Delta R}{R+R_3}=\frac{5(0.02\ \mathrm{k\Omega})}{6\ \mathrm{k\Omega}}=\frac{1}{60}\approx+0.0167.
$$

差模输入，$v_{s1}=v_{sd}/2$、$v_{s2}=-v_{sd}/2$：此时 $v_i$ 很小，

$$
v_i=\frac{R_3(R_2-R_1)}{2\bigl[2R_1R_2+R_3(R_1+R_2)\bigr]}v_{sd}=-\frac{250}{59999}v_{sd}\approx-0.00417v_{sd},
$$

代入第 3 步得

$$
v_{od}=-\frac{R_3}{2}\left(\frac1{R_1}+\frac1{R_2}\right)v_{sd}+v_i\left(\frac{R_3}{R_1}-\frac{R_3}{R_2}\right)
=-\frac{R_3(R_1+R_2+2R_3)}{2R_1R_2+R_3(R_1+R_2)}v_{sd}
=-\frac{300000}{59999}v_{sd}\approx-5.00008v_{sd},
$$

其中第一项为 $-5.00050v_{sd}$，失配项为 $(-0.00417)(-0.10001)v_{sd}\approx+0.00042v_{sd}$，合计给出 $A_{dm}\approx-5.00008\approx-5.000$。

### 第 5 步 — 小结

| 增益 | 精确值 | 近似值 |
|---|---|---|
| $A_{dm}=v_{od}/v_{sd}$ | $-300000/59999$ | $-5.00008\approx-5.000$ |
| $A_{cm}=v_{oc}/v_{sc}$ | $0$ | $0$ |
| $A_{dm-cm}=v_{oc}/v_{sd}$ | $0$ | $0$ |
| $A_{cm-dm}=v_{od}/v_{sc}$ | $+1000/59999$ | $+0.0167$ |

±1% 的电阻失配几乎不改变 $A_{dm}$（仍约为 $-5$），共模输出增益仍为零（运放保持 $v_{oc}=0$），但输入共模会以 $+0.0167$ 的增益转换为差模输出。
