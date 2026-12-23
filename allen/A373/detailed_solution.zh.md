# 详细步骤 - A373

当线性单极点响应要求输出的变化速率超过压摆率时，比较器就会压摆。单极点阶跃响应在起始时最陡，所以把该初始斜率与 SR 比较，求出输入阶跃。

### 第 1 步 — 线性响应的斜率

以初始逻辑电平 $V_{OL}$ 为参考来度量输出电压变化 $v_{out}(t)$（在输出限幅于 $V_{OH}$ 之前，二值摆幅为 $V_{OH}-V_{OL}=1\ \mathrm V$），对输入阶跃 $V_{in}$ 的线性单极点阶跃响应为

$$
v_{out}(t)=A_v(0)V_{in}\bigl(1-e^{-\omega_ct}\bigr),\qquad
\frac{dv_{out}}{dt}=A_v(0)V_{in}\,\omega_c\,e^{-\omega_ct},
$$

其最大值在 $t=0$ 处，为 $A_v(0)V_{in}\omega_c$。

### 第 2 步 — 压摆条件

该初始斜率超过压摆率时输出进入压摆：

$$
A_v(0)V_{in}\,\omega_c>SR\quad\Rightarrow\quad
V_{in}>\frac{SR}{A_v(0)\,\omega_c}=\frac{10^6\ \mathrm{V/s}}{(10^4)(10^3\ \mathrm{s^{-1}})}=0.1\ \mathrm V=100\ \mathrm{mV}.
$$

所以大于约 100 mV 的输入阶跃产生压摆响应；更小的阶跃产生线性的单极点响应。

### 第 3 步 — 用传输延迟与半摆幅判据检验

传输延迟定义在输出变化半摆幅 $\Delta V/2 = (V_{OH}-V_{OL})/2 = 0.5\ \mathrm V$ 处，其中时间常数 $\tau_c = 1/\omega_c = 1\ \mathrm{ms}$，最小输入分辨率 $V_{in}(\min) = (V_{OH}-V_{OL})/A_v(0) = 0.1\ \mathrm{mV}$，过驱动倍数 $k = V_{in}/V_{in}(\min)$。

- **传输延迟比较：**线性单极点延迟为 $t_{p,\mathrm{lin}} = \tau_c\ln\!\bigl(\frac{2k}{2k-1}\bigr)$，而压摆受限延迟为 $t_{p,\mathrm{slew}} = \frac{V_{OH}-V_{OL}}{2\,SR} = \frac{1\ \mathrm V}{2\times 10^6\ \mathrm{V/s}} = 0.5\ \mu\mathrm s$。要求 $t_{p,\mathrm{lin}} < t_{p,\mathrm{slew}}$ 得

$$
\frac{2k}{2k-1} < e^{t_{p,\mathrm{slew}}/\tau_c} = e^{5\times 10^{-4}} \quad\Rightarrow\quad k > \frac{e^{5\times 10^{-4}}}{2\bigl(e^{5\times 10^{-4}}-1\bigr)} \approx 1000.25 \quad\Rightarrow\quad V_{in} > 100.025\ \mathrm{mV}.
$$

- **半摆幅（及全摆幅）斜率检验：**若要求输出变化 $0.5\ \mathrm V$ 时线性斜率仍超过 $SR$，由于此时 $A_v(0)V_{in}e^{-\omega_ct}=A_v(0)V_{in}-0.5\ \mathrm V$，得

$$
\omega_c\bigl(A_v(0)V_{in}-0.5\ \mathrm V\bigr)>SR\quad\Rightarrow\quad V_{in}>100.05\ \mathrm{mV},
$$

若要求在整个 $1\ \mathrm V$ 摆幅内始终压摆，则得 $V_{in} > 100.1\ \mathrm{mV}$。各判据给出的阈值实际上相同，因此 $V_{in}\gtrsim100$ mV。
