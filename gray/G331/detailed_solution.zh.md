# 详细步骤 - G331

关闭 $V_i$，把受控源 $a_v(s)v_x$ 换成独立源 $a_v(s)v_t$，计算经电阻分压返回的 $v_x$，则 $\mathscr{R}=-v_x/v_t$。$C_{\text{in}}=0$ 时分压比为常数 $1/2$，因此 $\mathscr{R}$ 等于 $a_v/2$，其单位增益穿越频率约为 $|a_v|$ 穿越频率的一半。

### 第 1 步 — 回归比

$V_i=0$ 时，$100\ \mathrm{k\Omega}$ 输入电阻的左端短路接地。将压控电压源 $a_v(s)v_x$ 替换为独立测试电压源 $a_v(s)v_t$ 驱动 $100\ \mathrm{k\Omega}$ 反馈电阻；$C_{\text{in}}=0$（开路）时，反相节点位于两个相等电阻的中点：
$$
v_{\text{node}}=a_v(s)v_t\,\frac{100\ \mathrm{k\Omega}}{100\ \mathrm{k\Omega}+100\ \mathrm{k\Omega}}=\frac{a_v(s)v_t}{2} .
$$
由于 $v_x$ 的 $+$ 端接地、$-$ 端接反相节点，故 $v_x=-v_{\text{node}}$，于是
$$
\mathscr{R}(s)=-\frac{v_x}{v_t}=\frac{a_v(s)}{2}=\frac{500}{(1+s/100)(1+s/10^6)} .
$$
低频回归比 $\mathscr{R}(0)=500>0$，确认电路为负反馈。

### 第 2 步 — $|\mathscr{R}|=1$ 的频率

在两个极点之间，即 $100\ \mathrm{rad/s}\ll\omega\ll10^6\ \mathrm{rad/s}$ 时，第一个极点因子约为 $j\omega/100$，第二个约为 $1$，因此
$$
|\mathscr{R}(j\omega)|\approx\frac{500\times100\ \mathrm{rad/s}}{\omega}=1
\quad\Rightarrow\quad \omega\approx5.0\times10^4\ \mathrm{rad/s}\quad \left(f=\frac{\omega}{2\pi}\approx7.96\ \mathrm{kHz}\right).
$$
为精确检验两个极点的影响，令精确幅值为 $1$：
$$
|\mathscr{R}(j\omega)|=\frac{500}{\sqrt{1+(\omega/100)^2}\sqrt{1+(\omega/10^6)^2}}=1
\quad\Rightarrow\quad \left(1+\frac{\omega^2}{10^4}\right)\left(1+\frac{\omega^2}{10^{12}}\right)=500^2 .
$$
将上式视作关于 $\omega^2$ 的一元二次方程求解，得 $\omega=4.994\times10^4\ \mathrm{rad/s}\approx4.99\times10^4\ \mathrm{rad/s}$，即 $f=7.95\ \mathrm{kHz}$。位于 $10^6\ \mathrm{rad/s}$ 处的第二个极点仅使穿越频率降低 $0.12\%$。

### 第 3 步 — 与 $|a_v|=1$ 比较

在 $100\ \mathrm{rad/s}\ll\omega\ll10^6\ \mathrm{rad/s}$ 内按同样的单极点近似，有
$$
|a_v(j\omega)|\approx\frac{1000\times100\ \mathrm{rad/s}}{\omega}=1
\quad\Rightarrow\quad \omega\approx1.0\times10^5\ \mathrm{rad/s}\quad (f\approx15.9\ \mathrm{kHz}).
$$
精确求解 $(1+\omega^2/10^4)(1+\omega^2/10^{12})=1000^2$ 得 $\omega=9.951\times10^4\ \mathrm{rad/s}\approx9.95\times10^4\ \mathrm{rad/s}$，即 $f=15.8\ \mathrm{kHz}$（第二个极点使其降低 $0.49\%$）。

比较两个单位增益穿越频率：
$$
\frac{\omega_{|\mathscr{R}|=1}}{\omega_{|a_v|=1}}=\frac{4.994\times10^4}{9.951\times10^4}=0.502\approx\frac{1}{2}.
$$
因此回归比的单位增益穿越频率约为运放单位增益频率的一半：由于两个穿越频率均处于 $-20\ \mathrm{dB/dec}$ 的主极点滚降区，增益按电阻分压器的反馈系数 $1/2$ 缩放时，单位增益穿越频率也按同一系数 $1/2$ 缩放。
