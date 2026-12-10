# 详细步骤 - R228

**思路：** 确定饱和区电流公式中随温度变化的量，再由已知的 300 K 电流换算。

### 第 1 步 — 两个温度下的过驱动电压

栅极直流电流可忽略，所以 $V_{GS}=V_{DD}R_2/(R_1+R_2)$。采用理想分压模型，认为电阻比与温度无关。$V_{DD}$ 固定且 $V_{TH}$ 与温度无关时，过驱动电压 $V_{ov}=V_{GS}-V_{TH}$ 保持恒定。$M_1$ 饱和且 $\lambda=0$ 时，

$$I_{out}(T)=\tfrac12\mu_n(T) C_{ox}(W/L)V_{ov}^2.$$

由表 2.1 在标称温度 $300\ \mathrm{K}$ 下的参数（`UO` $=350\ \mathrm{cm^2/V/s}$、`TOX` $=9\times10^{-9}\ \mathrm{m}$）与 $\varepsilon_{ox}=3.9\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$，算得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.837\ \mathrm{mF/m^2}$、$\mu_n(300\ \mathrm{K})C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$。结合 $W/L=50/0.5=100$，300 K 时的系数为 $\mu_n C_{ox}(W/L)\approx(134\ \mu\mathrm{A/V^2})(100)=13.4\ \mathrm{mA/V^2}$，因此

$$V_{ov}=\sqrt{\frac{2I_{out}(300\ \mathrm{K})}{\mu_n(300\ \mathrm{K}) C_{ox}(W/L)}}
=\sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}}
\approx0.273\ \mathrm{V}.$$

过驱动电压为正，两个温度下均须满足 $V_{DS}\ge V_{ov}$ 才处于饱和区。

### 第 2 步 — 按比例换算电流并求变化量

两温度下的电流相除时，$C_{ox}$、$W/L$ 和 $V_{ov}^2$ 可以消去。使用题给的 $\mu_n\propto T^{-3/2}$ 关系和绝对温度，得到

$$\frac{I_{out}(370\ \mathrm{K})}{I_{out}(300\ \mathrm{K})}
=\frac{\mu_n(370\ \mathrm{K})}{\mu_n(300\ \mathrm{K})}
=\left(\frac{370\ \mathrm{K}}{300\ \mathrm{K}}\right)^{-3/2}
\approx0.7301.$$

所以 $I_{out}(370\ \mathrm{K})\approx(0.5\ \mathrm{mA})(0.7301)\approx0.365\ \mathrm{mA}$。减去 300 K 时的电流，得到 $\Delta I_{out}\approx-0.135\ \mathrm{mA}$，再除以初始电流得 $\Delta I_{out}/I_{out}(300\ \mathrm{K})\approx-27.0\%$。

**常见错误：** 迁移率关系中的指数应保留负号。过驱动电压固定时，电流与迁移率成正比。
