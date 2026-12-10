# Golden solution - R229

## Reference answer

At the specified final temperature of $370\ \mathrm{K}$, the largest absolute deviation is a decrease to $0.0775\ \mathrm{mA}$, or $\Delta I_{out}=-0.4225\ \mathrm{mA}$ ($-84.5\%$). It occurs at $V_{DD}=2.7\ \mathrm{V}$ and $V_{TH}=0.75\ \mathrm{V}$.

The nominal design point ($V_{DD,0}=3\ \mathrm{V}$, $V_{TH,0}=0.7\ \mathrm{V}$, $T_0=300\ \mathrm{K}$, $I_{out,0}=0.5\ \mathrm{mA}$, grounded bulk $V_{SB}=0$, temperature-independent divider ratio) uses Table 2.1 (`UO` $=350\ \mathrm{cm^2/V/s}$, `TOX` $=9\times10^{-9}\ \mathrm{m}$), giving $\mu_n C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$ and $\beta_{300}=(\mu_n C_{ox})_{300}(W/L)_1\approx13.4\ \mathrm{mA/V^2}$. This sets $\alpha=R_2/(R_1+R_2)=(V_{TH,0}+\sqrt{2I_{out,0}/\beta_{300}})/V_{DD,0}=0.324393$. Evaluate $I_{out}=\tfrac12\beta_{300}(370/300)^{-3/2}(\alpha V_{DD}-V_{TH})^2$ at the two extreme voltage corners. The opposite corner gives $0.8649\ \mathrm{mA}$ ($+73.0\%$).

## Grading notes

- +2: Identifies $2.7\ \mathrm{V}$, $0.75\ \mathrm{V}$ and $370\ \mathrm{K}$ and obtains about $0.078\ \mathrm{mA}$ (accept $0.07$–$0.09\ \mathrm{mA}$ or an $84$–$86\%$ decrease). Reporting the opposite corner as well is optional.
- +1: Correct corners and method with a slip, or reports the $300\ \mathrm{K}$ high-current corner ($1.18\ \mathrm{mA}$, $+137\%$) as the largest change while also computing the $370\ \mathrm{K}$ low corner correctly.
- 0: Correct method with only one effect combined correctly, or warns that a reported linearized estimate is inaccurate.
- -2 (asserted as fact): Adds linear sensitivities to predict negative current, gives a worst case of only a few tens of percent, or reverses the temperature effect.
