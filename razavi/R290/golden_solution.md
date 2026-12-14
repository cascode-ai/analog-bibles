# Golden Solution - R290

## Reference answer

In the saturation square-law model, $(W/L)_P\simeq326$ and the available swing is about $2.21\ \mathrm{V_{pp}}$ ($0.386$ to $2.6$ V).

- The PMOS needs $V_{SD}\ge V_{ov,P}=V_{SG}-|V_{TP}|$. At the upper limit, $V_{ov,P}=V_{DD}-V_{out,\max}=3.0-2.6=0.40\ \mathrm V$. With $C_{ox}=\epsilon_{ox}/t_{ox}$, the table gives $\mu_p C_{ox}\simeq38.4\ \mathrm{\mu A/V^2}$. Thus $(W/L)_P=2I_D/(\mu_pC_{ox}V_{ov,P}^2)\simeq326$.
- The grounded-source NMOS needs $V_{out}\ge V_{ov,1}$. At $I_D=1$ mA, $V_{ov,1}=\sqrt{2I_D/[\mu_nC_{ox}(W/L)_1]}\simeq0.386\ \mathrm V$. Subtract this from 2.6 V.

## Grading notes

+2: PMOS overdrive 0.4 V, $(W/L)_P$ within ±8% of 326 ($\approx 300$–$350$, covering both the square-law result 326 and upper-endpoint CLM sizing $\approx 302$), and swing $\approx 2.2$ V ($2.1$–$2.3$ V) obtained from the $M_1$ overdrive $\approx 0.39$ V. Also +2: a self-consistent CLM sizing at an explicitly stated quiescent output point $V_Q$ (for example $V_Q=1.5$ V giving $(W/L)_P\approx 251$, $V_{out,\min}\approx 0.41$ V, and swing $\approx 2.19\ \mathrm{V_{pp}}$). +1: aspect ratio right, swing given as 2.6 V minus a slightly different lower limit with a stated reason (e.g., including a few tenths of a volt of margin), or a single slip. 0: aspect ratio right but swing wrong (e.g., 2.6 V from a lower limit of 0 V, or a lower limit of $V_{TH}$), or swing right with a wrong aspect ratio from a formula slip. -2 (asserted as fact): both results wrong through a model error, e.g. overdrive taken as $V_{DD} - 2.6 - |V_{TH}|$ or a similar threshold error giving a different sizing, or $\mu_n C_{ox}$ used for the PMOS.
