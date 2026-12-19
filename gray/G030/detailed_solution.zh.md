# 详细步骤 - G030

由电阻率推算掺杂浓度，需要分别给定两类载流子的迁移率。电离杂质散射通常使迁移率随掺杂浓度升高而下降，因此下面选取适用于相应掺杂范围的室温经验迁移率来估算。

### 第 1 步 — 掺杂样品的电阻率

电导率为 $\sigma=1/\rho=q(\mu_n n+\mu_p p)$，其中 $n$ 和 $p$ 分别为电子和空穴浓度，$q=1.6\times10^{-19}\ \mathrm C$。假设硅处于室温、杂质近似充分电离且补偿可忽略。在这些掺杂浓度下，少数载流子的导电贡献可忽略，因此对 $p$ 型硅，$p\approx N_A$，其中 $N_A$ 是受主浓度。于是

$$
\rho=\frac1{q\mu_pN_A}\quad\Rightarrow\quad N_A=\frac1{q\mu_p\rho},
$$

对 $n$ 型硅，$n\approx N_D$，其中 $N_D$ 是施主浓度，因此 $N_D=1/(q\mu_n\rho)$。

### 第 2 步 — $p$ 型硅

取有代表性的经验空穴迁移率 $\mu_p\approx410\ \mathrm{cm^2/(V\,s)}$，代入题设电阻率得

$$
N_A=\frac1{(1.6\times10^{-19}\ \mathrm C)(410\ \mathrm{cm^2/V\,s})(1\ \Omega\,\mathrm{cm})}\approx1.5\times10^{16}\ \mathrm{cm^{-3}}.
$$

### 第 3 步 — $n$ 型硅

取有代表性的经验电子迁移率 $\mu_n\approx1280\ \mathrm{cm^2/(V\,s)}$，代入相同的电阻率得

$$
N_D=\frac1{(1.6\times10^{-19}\ \mathrm C)(1280\ \mathrm{cm^2/V\,s})(1\ \Omega\,\mathrm{cm})}\approx4.9\times10^{15}\ \mathrm{cm^{-3}}.
$$

### 第 4 步 — 比较

电阻率相同时，$N_D/N_A=\mu_p/\mu_n\approx0.32$。由于电子迁移率约为空穴的三倍，$n$ 型样品所需的掺杂浓度约为 $p$ 型样品的三分之一。

数值估算取决于所用的迁移率。例如，将低掺杂迁移率 $\mu_p\approx480$、$\mu_n\approx1350\ \mathrm{cm^2/(V\,s)}$ 代入同一组公式，得 $N_A\approx1.3\times10^{16}\ \mathrm{cm^{-3}}$、$N_D\approx4.6\times10^{15}\ \mathrm{cm^{-3}}$。若要计入迁移率随浓度的变化，则需要室温下的迁移率–掺杂曲线或拟合式。

