# Detailed solution - R073

Approach. The intrinsic gain $g_mr_O$ is the largest voltage gain a single transistor can provide: the magnitude of the gain $-g_mr_O$ of a common-source stage loaded only by its own $r_O$. Use the first-order saturation estimates $g_m\approx\sqrt{2\mu C_{ox}(W/L)|I_D|}$ and $r_O\approx1/(\lambda|I_D|)$ with $\lambda(L)\approx\lambda(L_0)L_0/L$.

Retaining $1+\lambda |V_{DS}|$ in the saturation current would additionally require the drain–source bias of each device.

### Step 1 — $W/L = 50/0.5$: transconductances

Table 2.1 gives $t_{ox}=9\ \mathrm{nm}$ and $\mu_n=350$, $\mu_p=100$ in $\mathrm{cm^2/(V\cdot s)}$. With $C_{ox}=\epsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$ for $\epsilon_{ox}\approx3.9\epsilon_0$, the mobility products are $\mu_nC_{ox}\approx134.3$ and $\mu_pC_{ox}\approx38.37$ in $\mathrm{\mu A/V^2}$. Use the rounded values $134$ and $38.4$ below.

Both devices have $W/L = 100$ and $|I_D| = 0.5$ mA.

NMOS:

$$g_{m,n} = \sqrt{2(134\times10^{-6}\ \mathrm{A/V^2})(100)(0.5\times10^{-3}\ \mathrm{A})} = \sqrt{1.34\times10^{-5}}\ \mathrm{A/V} = 3.66\ \mathrm{mS}.$$

PMOS:

$$g_{m,p} = \sqrt{2(38.4\times10^{-6}\ \mathrm{A/V^2})(100)(0.5\times10^{-3}\ \mathrm{A})} = \sqrt{3.84\times10^{-6}}\ \mathrm{A/V} = 1.96\ \mathrm{mS}.$$

The PMOS has a lower $g_m$ because of its lower hole mobility: $g_{m,p}/g_{m,n} = \sqrt{38.4/134} = 0.535$.

### Step 2 — $W/L = 50/0.5$: output resistances and intrinsic gains

Take $L_0=0.5\ \mu\mathrm m$ as the reference length for the Table 2.1 coefficients.

NMOS ($\lambda_n = 0.1\ \mathrm{V^{-1}}$):

$$r_{O,n} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\times10^{-3}\ \mathrm{A})} = 20\ \mathrm{k}\Omega, \qquad g_{m,n}r_{O,n} = (3.66\ \mathrm{mS})(20\ \mathrm{k}\Omega) = 73.2 .$$

PMOS ($\lambda_p = 0.2\ \mathrm{V^{-1}}$):

$$r_{O,p} = \frac{1}{(0.2\ \mathrm{V^{-1}})(0.5\times10^{-3}\ \mathrm{A})} = 10\ \mathrm{k}\Omega, \qquad g_{m,p}r_{O,p} = (1.96\ \mathrm{mS})(10\ \mathrm{k}\Omega) = 19.6 .$$

The PMOS is worse on both counts: lower $g_m$ and lower $r_O$ (larger $\lambda$).

### Step 3 — $W/L = 100/1$: what changes

Transconductance. $g_m$ depends on $W$ and $L$ only through $W/L$, again $100/1 = 100$, so at the same current it is unchanged:

$$g_{m,n} = 3.66\ \mathrm{mS}, \qquad g_{m,p} = 1.96\ \mathrm{mS}.$$

Channel-length modulation. With $\lambda(L) = \lambda(0.5\ \mu\mathrm{m})\times(0.5\ \mu\mathrm{m})/L$, doubling $L$ from 0.5 µm to 1 µm halves $\lambda$:

$$\lambda_n = 0.1\times\frac{0.5}{1}\ \mathrm{V^{-1}} = 0.05\ \mathrm{V^{-1}}, \qquad \lambda_p = 0.2\times\frac{0.5}{1}\ \mathrm{V^{-1}} = 0.1\ \mathrm{V^{-1}}.$$

Output resistances double:

$$r_{O,n} = \frac{1}{(0.05)(0.5\times10^{-3})}\ \Omega = 40\ \mathrm{k}\Omega, \qquad r_{O,p} = \frac{1}{(0.1)(0.5\times10^{-3})}\ \Omega = 20\ \mathrm{k}\Omega.$$

Intrinsic gains double:

$$g_{m,n}r_{O,n} = (3.66\ \mathrm{mS})(40\ \mathrm{k}\Omega) = 146.4, \qquad g_{m,p}r_{O,p} = (1.96\ \mathrm{mS})(20\ \mathrm{k}\Omega) = 39.2 .$$

### Step 4 — Interpretation

Writing $\lambda = \lambda_0L_0/L$, with $\lambda_0$ the value at $L_0 = 0.5\ \mu$m:

$$g_mr_O = \frac{\sqrt{2\mu C_{ox}(W/L)|I_D|}}{\lambda|I_D|} = \frac{L}{\lambda_0L_0}\sqrt{\frac{2\mu C_{ox}(W/L)}{|I_D|}} .$$

At a fixed $W/L$ and current the intrinsic gain is proportional to $L$, so doubling both $W$ and $L$ doubles it.

### Result

| Device | $W/L$ | $g_m$ | $\lambda$ | $r_O$ | $g_mr_O$ |
|---|---|---|---|---|---|
| NMOS | 50/0.5 | 3.66 mS | 0.1 V⁻¹ | 20 kΩ | ≈ 73 |
| PMOS | 50/0.5 | 1.96 mS | 0.2 V⁻¹ | 10 kΩ | ≈ 19.6 |
| NMOS | 100/1 | 3.66 mS | 0.05 V⁻¹ | 40 kΩ | ≈ 146 |
| PMOS | 100/1 | 1.96 mS | 0.1 V⁻¹ | 20 kΩ | ≈ 39.2 |

Going from 50/0.5 to 100/1 keeps $g_m$ (same $W/L$) and doubles $r_O$ (half the $\lambda$), so the intrinsic gain doubles.

Common mistake. Keeping $\lambda$ at its 0.5-µm value for the 1-µm devices, so that the 100/1 results equal the 50/0.5 ones. Since $\lambda \propto 1/L$, doubling $L$ halves $\lambda$ and doubles $r_O$.

Common mistake. Claiming the gain quadruples because both $W$ and $L$ doubled, or halves because the device is longer. $g_m$ depends only on $W/L$ (unchanged) and $r_O$ is proportional to $L$ (doubled), so the gain exactly doubles.

Common mistake. Using wrong formulas such as $r_O = \lambda/I_D$ or $g_m = \mu C_{ox}(W/L)I_D$, or swapping the NMOS and PMOS values of $\lambda$ and $\mu C_{ox}$. The PMOS has both the smaller $\mu C_{ox}$ and the larger $\lambda$, which is why its intrinsic gain is about a quarter of the NMOS value.
