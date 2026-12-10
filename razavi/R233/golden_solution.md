# Golden Solution - R233

## Reference answer

Assume $V_{in}>V_{THN}=0.7\ \mathrm{V}$ is a constant DC bias (if $V_{in}\le0.7\ \mathrm{V}$, $M_1$ is off and $V_{out}=0$ throughout), with standard CMOS bulk connections (NMOS source and bulk grounded; PMOS sources and bulks at $V_{DD}$). Let $v=V_{DS1}$, $u=V_{SG2}-|V_{THP}|$, $a=V_{in}-V_{THN}>0$, and $\beta_i=\mu_{n,p}C_{ox}(W/L)_i$ for the applicable device type.

$V_{out}=0$ through $V_{DD}=|V_{THP}|=0.8\ \mathrm{V}$. Using the first-order square-law baseline ($\lambda=0$) above onset:

- Find $I=I_{D1}=|I_{D2}|$ from $V_{DD}=0.8\ \mathrm{V}+v+u$ and $I=\beta_2 u^2/2$, with $I=\beta_1(av-v^2/2)$ for $v<a$ and $I_{\rm sat}=\beta_1a^2/2$ for $v\ge a$.
- If $V_{DD}-V_{out}\ge u$, $M_3$ is saturated and $V_{out}=R_L(\beta_3/\beta_2)I$. Otherwise $M_3$ is in triode and $V_{out}/R_L=\beta_3[u(V_{DD}-V_{out})-(V_{DD}-V_{out})^2/2]$.
- With $u_s=\sqrt{2I_{\rm sat}/\beta_2}$ and $V_{\max}=R_L(\beta_3/\beta_2)I_{\rm sat}$, the $\lambda=0$ plateau at $V_{\max}$ starts at $V_{DD,\rm flat}=\max(0.8\ \mathrm{V}+a+u_s,\,V_{\max}+u_s)$ if reached within $0\text{–}3\ \mathrm{V}$.

Including Table 2.1 channel-length modulation ($\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$), both $V_{DS1}=V_{DD}-V_{SG2}$ and $V_{SD3}=V_{DD}-V_{out}$ increase with $V_{DD}$ in the dual-saturation region, so $V_{out}$ continues to rise with a noticeable positive slope rather than flattening (in the plotted example at $V_{DD}=3\ \mathrm{V}$, $V_{out}$ reaches $0.826\ \mathrm{V}$ vs. $0.603\ \mathrm{V}$ for $R_L=10\ \mathrm{k}\Omega$, and $2.054\ \mathrm{V}$ vs. $1.809\ \mathrm{V}$ for $R_L=30\ \mathrm{k}\Omega$).

![Output voltage versus supply for two illustrative loads](/q/R233/solution-transfer.svg)

## Grading notes

- +2: Zero output through about $0.8\ \mathrm{V}$, a rising segment with $M_1$ in triode, and the correct mirrored-current saturation level and $M_1$ saturation boundary (either flat under $\lambda=0$ or rising with a positive slope when Table 2.1 $\lambda$ is included). Discussing $M_3$ compliance ($M_3$ triode for large $R_L$) and stating $V_{in}>V_{THN}$ is a plus. Accept a cited example whose saturation boundary lies outside $0\text{–}3\ \mathrm{V}$ if its conditions and level are correct.
- +1: Correct saturation level and onset, with the saturation boundary missing or misplaced.
- 0: Correct saturation value only, or output held constant for the full sweep.
- -2 (asserted as fact): Linear proportionality to $V_{DD}$ from zero throughout the entire sweep, an inverting dependence, a nonzero output below $0.8\ \mathrm{V}$, or an inverted mirror ratio.
