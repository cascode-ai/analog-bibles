# Golden Solution - G093

## Reference answer

$R \approx 90$ kΩ (89.8 kΩ); minimum $W/L = 10$ (strictly $W/L > 10$).

- KVL: $V_{GS2} = V_{GS1} - I_{IN}R$ (since $I_{G1} = I_{G2} = 0$, all of $I_{IN}$ flows through $R$ and $M_1$). With identical devices in weak inversion ($V_{DS} > 3V_T = 78$ mV), $I_{OUT} = I_{IN}\exp\!\left(-\dfrac{I_{IN}R}{nV_T}\right)$.
- $R = \dfrac{nV_T}{I_{IN}}\ln\dfrac{I_{IN}}{I_{OUT}} = \dfrac{1.5\times26\ \mathrm{mV}}{1\ \mu\mathrm{A}}\ln10 = 39\ \mathrm{k\Omega}\times\ln 10 \approx 89.8$ kΩ (dropping $I_{IN}R \approx 89.8$ mV). For $M_1$, $V_{DS1} = V_{GS2} = V_{GS1} - 89.8$ mV exceeds $3V_T = 78$ mV for typical $V_t$; $M_2$ requires the external output bias to satisfy $V_{DS2} > 3V_T = 78$ mV.
- Weak inversion needs $V_{GS} - V_t = nV_T\ln[I_D/((W/L)I_t)] < 0$, i.e. $W/L > I_D/I_t$: $M_1$ ($I_{D1} = 1$ µA) needs $W/L > 10$, while $M_2$ ($I_{D2} = 0.1$ µA) needs $W/L > 1$. Since the transistors are identical, both stay in weak inversion when $W/L > 10$, giving the boundary minimum $(W/L)_{\min} = 10$.

## Grading notes

+2: $R$ in 88–91 kΩ and minimum $W/L = 10$ (or $W/L > 10$, set by $M_1$). +1: $R$ and $W/L$ both right but with a sloppy argument, or a single minor arithmetic slip just outside tolerance. 0: $R$ right but minimum $W/L$ given as 1 (only $M_2$ considered) or missing; or minimum $W/L = 10$ right but $R$ missing or off due to a non-conceptual arithmetic slip. -2 (asserted as fact): strong-inversion square law used, $R$ off by the factor $n$ (e.g., $\approx 59.9$ kΩ) or computed with $\log_{10}$ instead of $\ln$ (e.g., $39$ kΩ), or the exponential sign reversed so that $I_{OUT} > I_{IN}$.
