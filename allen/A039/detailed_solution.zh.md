# 详细步骤 - A039

物理量 $X(T)$ 的相对温度系数定义为 $TC_F(X) = \frac{1}{X}\frac{dX}{dT} = \frac{d(\ln X)}{dT}$。按教材第 2 章（第 2.5 节）硅 pn 结二极管的温度模型，在正向偏置 $v_D = 0.7\ \mathrm{V} \gg V_t$ 时，正向电流与反向饱和电流满足

$$
i_D \approx I_s \exp\!\left(\frac{v_D}{V_t}\right), \qquad I_s(T) = K T^3 \exp\!\left(-\frac{qV_{G0}}{kT}\right),
$$

其中 $K$ 为与温度无关的常数，$V_t = kT/q$ 为热电压，$V_{G0} = 1.205\ \mathrm{V}$ 为硅外推至 $0\ \mathrm{K}$ 的带隙电压。以下采用标准室温条件 $T = 300\ \mathrm{K}$（$V_t = 0.0259\ \mathrm{V}$）计算，并在固定正向偏置电流 $i_D = I_D$ 的条件下求 $v_D$ 的温度系数。

### 第 1 步 — $I_s$ 的相对温度系数

对 $I_s(T)$ 取自然对数并对温度 $T$ 求导：

$$
\ln I_s = \ln K + 3\ln T - \frac{qV_{G0}}{kT}
\quad\Rightarrow\quad
TC_F(I_s) = \frac{1}{I_s}\frac{dI_s}{dT} = \frac{3}{T} + \frac{qV_{G0}}{kT^2} = \frac{3}{T} + \frac{V_{G0}}{T V_t}.
$$

代入 $T = 300\ \mathrm{K}$、$V_{G0} = 1.205\ \mathrm{V}$ 和 $V_t = 0.0259\ \mathrm{V}$：

$$
TC_F(I_s) = \frac{3}{300\ \mathrm{K}} + \frac{1.205\ \mathrm{V}}{(300\ \mathrm{K})(0.0259\ \mathrm{V})} = 0.0100 + 0.1551 = 0.165\ \mathrm{K^{-1}}.
$$

即反向饱和电流每升高 $1\ \mathrm{K}$ 增大约 $16.5\ \%$（约每 $4\text{–}5\ \mathrm{K}$ 翻一番），其中指数带隙项远大于 $T^3$ 项的贡献。（若在简化模型中以 $300\ \mathrm{K}$ 带隙 $E_g/q \approx 1.12\ \mathrm{V}$ 代替 $V_{G0}$，则得 $0.154\ \mathrm{K^{-1}}$。）

### 第 2 步 — 恒流偏置下 $v_D$ 对温度的导数

在固定正向电流 $i_D = I_D$ 下由 $i_D = I_s\exp(v_D/V_t)$ 反解出 $v_D = V_t\ln(I_D/I_s)$。注意到 $V_t = kT/q$ 满足 $dV_t/dT = V_t/T$ 且 $I_s$ 随温度变化，求导得

$$
\frac{dv_D}{dT} = \frac{V_t}{T}\ln\!\left(\frac{I_D}{I_s}\right) - V_t\,\frac{1}{I_s}\frac{dI_s}{dT}
= \frac{v_D}{T} - V_t\left(\frac{3}{T} + \frac{V_{G0}}{T V_t}\right)
= -\frac{V_{G0} - v_D + 3V_t}{T}.
$$

代入 $v_D = 0.7\ \mathrm{V}$ 与 $T = 300\ \mathrm{K}$：

$$
\frac{dv_D}{dT} = -\frac{1.205\ \mathrm{V} - 0.7\ \mathrm{V} + 3(0.0259\ \mathrm{V})}{300\ \mathrm{K}} = -\frac{0.5827\ \mathrm{V}}{300\ \mathrm{K}} = -1.942\times 10^{-3}\ \mathrm{V/K} \approx -1.94\ \mathrm{mV/K}.
$$

### 第 3 步 — $v_D$ 的相对温度系数

将 $dv_D/dT$ 除以 $v_D = 0.7\ \mathrm{V}$：

$$
TC_F(v_D) = \frac{1}{v_D}\frac{dv_D}{dT} = \frac{-1.942\times 10^{-3}\ \mathrm{V/K}}{0.7\ \mathrm{V}} = -2.775\times 10^{-3}\ \mathrm{K^{-1}} \approx -2.77\times 10^{-3}\ \mathrm{K^{-1}}\ (\approx -2775\ \mathrm{ppm/^\circ C}).
$$

因此在恒定偏置电流下，正向结电压每摄氏度约下降 $2\ \mathrm{mV}$：由于 $I_s(T)$ 具有很大的正温度系数，$I_s$ 随温度迅速增大时 $v_D$ 必须下降才能维持 $I_D$ 不变，这正是带隙基准源所利用的负温度系数。
