# 详细步骤 - G067

把图 1 的电路看作 Q1 共射级驱动 Q2 共基级。Q1 的发射极接地，Q1 的集电极连接到 Q2 的发射极，偏置源使 Q2 的基极为交流地。两只晶体管均工作在正向放大区。按题意采用混合-\(\pi\) 小信号模型并保留 \(r_o\)，忽略 \(r_b\) 和 \(r_\mu\)。

### 第 1 步 — 小信号参数

对任一晶体管，
\[
g_m=\frac{I_C}{V_T}
=\frac{250\,\mu\mathrm{A}}{26\,\mathrm{mV}}
=9.615\,\mathrm{mA/V}.
\]
因此
\[
r_\pi=\frac{\beta_0}{g_m}
=\frac{200}{9.615\,\mathrm{mA/V}}
=20.8\,\mathrm{k}\Omega ,
\qquad
r_o=\frac{V_A}{I_C}
=\frac{130\,\mathrm{V}}{250\,\mu\mathrm{A}}
=520\,\mathrm{k}\Omega .
\]

### 第 2 步 — 输入电阻

输入加在 Q1 的基极，而 Q1 的发射极接地。忽略 \(r_b\) 和 \(r_\mu\) 后，基极看到的是 \(r_{\pi1}\)，所以
\[
R_i=r_{\pi1}=20.8\,\mathrm{k}\Omega .
\]

### 第 3 步 — 跨导

求短路跨导时，把 Q2 集电极的输出节点置为交流地。Q1 的受控电流 \(g_{m1}v_i\) 驱动 Q1 集电极与 Q2 发射极的公共节点。

由于 Q2 的基极和集电极均为交流地，从发射极看入 Q2 的电阻为
\[
r_{e2}=\frac{r_{\pi2}}{\beta_0+1}
=\frac{\beta_0}{(\beta_0+1)g_{m2}}
=\frac{\alpha_0}{g_{m2}},
\qquad
\alpha_0=\frac{\beta_0}{\beta_0+1}=0.9950.
\]
因此 \(r_{e2}=103.5\,\Omega\)。\(r_{o2}=520\,\mathrm{k}\Omega\)，在该节点与之并联后对本题精度的影响可以忽略。

流入 Q2 发射极的电流是 Q1 电流的比例
\[
\frac{r_{o1}}{r_{o1}+r_{e2}}.
\]
Q2 将其中的比例 \(\alpha_0\) 传到集电极，所以
\[
G_m\approx g_{m1}\alpha_0
\frac{r_{o1}}{r_{o1}+r_{e2}}
\]
\[
=(9.615\,\mathrm{mA/V})(0.9950)
\frac{520\,\mathrm{k}\Omega}{520\,\mathrm{k}\Omega+103.5\,\Omega}
=9.57\,\mathrm{mA/V}.
\]
在通常的 cascode 精度下，\(r_{e2}\ll r_{o1}\) 且 \(\alpha_0\approx1\)，所以 \(G_m\approx g_{m1}=9.6\,\mathrm{mA/V}\)。

### 第 4 步 — 输出电阻

令 \(v_i=0\)。此时 Q1 的受控源为零，\(r_{o1}=520\,\mathrm{k}\Omega\) 将 Q2 的发射极连接到地，因此它对 Q2 起发射极负反馈作用。

在 Q2 集电极加测试电压 \(v_x\)，令流入集电极的测试电流为 \(i_x\)。由于 Q2 的基极是交流地，令
\[
R_E=r_{o1},\qquad
p=R_E\parallel r_{\pi2}.
\]
由发射极 KCL 得到中间关系
\[
v_e=i_xp,\qquad
v_{be}=-v_e,
\]
而集电极电流方程为
\[
i_x=g_{m2}v_{be}+\frac{v_x-v_e}{r_{o2}}.
\]
代入 \(v_e=i_xp\) 和 \(v_{be}=-i_xp\)，并整理 \(v_x/i_x\)，得到
\[
R_o=\frac{v_x}{i_x}
=r_{o2}\left[1+g_{m2}p\right]+p.
\]

数值计算为
\[
p=520\,\mathrm{k}\Omega\parallel20.8\,\mathrm{k}\Omega
=20.0\,\mathrm{k}\Omega ,
\]
\[
g_{m2}p=(9.615\,\mathrm{mA/V})(20.0\,\mathrm{k}\Omega)=192.3,
\]
所以
\[
R_o=(520\,\mathrm{k}\Omega)(1+192.3)+20.0\,\mathrm{k}\Omega
=100.5\,\mathrm{M}\Omega .
\]
等价地，
\[
p=\frac{r_{o1}}{1+g_{m2}r_{o1}/\beta_0},
\]
这表明有限的 \(\beta_0\) 会限制负反馈带来的增益。由于 \(g_{m2}r_{o1}/\beta_0=25\)，结果趋近于
\[
\beta_0r_{o2}=200(520\,\mathrm{k}\Omega)=104\,\mathrm{M}\Omega .
\]
\(g_{m2}r_{o2}r_{o1}\) 这一更大的 MOS cascode 估计忽略了 BJT 的有限 \(\beta_0\)，不适用于本题。

### 第 5 步 — 最大开路电压增益

负载为理想无穷大电阻时，开路电压增益等于短路跨导乘以输出电阻：
\[
A_{vo}=\frac{v_o}{v_i}=-G_mR_o.
\]
采用较精确的 \(G_m\)，
\[
A_{vo}=-(9.57\,\mathrm{mA/V})(100.5\,\mathrm{M}\Omega)
=-9.6\times10^5 .
\]
若取 \(G_m\approx g_{m1}\)，则为 \(-9.7\times10^5\)。负号表示共射输入级反相。

因此
\[
\boxed{
R_i=20.8\,\mathrm{k}\Omega,\quad
G_m\approx9.6\,\mathrm{mA/V},\quad
R_o\approx100.5\,\mathrm{M}\Omega,\quad
A_{vo}\approx-9.6\times10^5\ \text{至}\ -9.7\times10^5
}.
\]
