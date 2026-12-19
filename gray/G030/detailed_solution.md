# Detailed solution - G030

To infer the dopant concentration from the resistivity, we need a mobility for each carrier type. Ionized-impurity scattering generally lowers mobility as doping increases, so the numerical estimates below use representative empirical room-temperature mobilities for the doping range of interest.

### Step 1 — Resistivity of a doped sample

The conductivity is $\sigma=1/\rho=q(\mu_n n+\mu_p p)$, where $n$ and $p$ are the electron and hole concentrations and $q=1.6\times10^{-19}\ \mathrm C$. Assume room temperature, nearly complete dopant ionization, and negligible compensation. At these concentrations minority-carrier conduction is negligible, so for $p$-type silicon $p\approx N_A$, the acceptor concentration, and

$$
\rho=\frac1{q\mu_pN_A}\quad\Rightarrow\quad N_A=\frac1{q\mu_p\rho},
$$

For $n$-type silicon $n\approx N_D$, the donor concentration, so $N_D=1/(q\mu_n\rho)$.

### Step 2 — $p$-type silicon

Use $\mu_p\approx410\ \mathrm{cm^2/(V\,s)}$ as a representative empirical hole mobility. With the given resistivity,

$$
N_A=\frac1{(1.6\times10^{-19}\ \mathrm C)(410\ \mathrm{cm^2/V\,s})(1\ \Omega\,\mathrm{cm})}\approx1.5\times10^{16}\ \mathrm{cm^{-3}}.
$$

### Step 3 — $n$-type silicon

Use $\mu_n\approx1280\ \mathrm{cm^2/(V\,s)}$ as a representative empirical electron mobility. At the same resistivity,

$$
N_D=\frac1{(1.6\times10^{-19}\ \mathrm C)(1280\ \mathrm{cm^2/V\,s})(1\ \Omega\,\mathrm{cm})}\approx4.9\times10^{15}\ \mathrm{cm^{-3}}.
$$

### Step 4 — Comparison

At fixed resistivity, $N_D/N_A=\mu_p/\mu_n\approx0.32$. The $n$-type sample needs about one third as much doping because electrons are about three times as mobile as holes.

The numerical estimates depend on the mobility inputs. For example, using the low-doping values $\mu_p\approx480$ and $\mu_n\approx1350\ \mathrm{cm^2/(V\,s)}$ in the same equations gives $N_A\approx1.3\times10^{16}\ \mathrm{cm^{-3}}$ and $N_D\approx4.6\times10^{15}\ \mathrm{cm^{-3}}$. A calculation that accounts for the variation of mobility with concentration requires a room-temperature mobility–doping curve or fit.

