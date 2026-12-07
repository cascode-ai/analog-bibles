# Golden Solution - R030

## Reference answer

With capacitor voltage measured from the upper plate to the lower plate, $V_S(0)=3\ \mathrm{V}$ and $V_X(0)=V_S(0)+1\ \mathrm{V}=4\ \mathrm{V}$. The gate is at 2 V, so $V_{GS}=-1\ \mathrm{V}<V_{TH}\approx1.162\ \mathrm{V}$ and $M_1$ is off.

With only the shown capacitors and ideal channel current, KCL at X and S gives $C_2\,dV_S/dt=0$. With the channel off, $C_1$ also carries no current. Both capacitor voltages are constant.

$$V_X(t)=4\ \mathrm{V},\qquad I_X(t)=0\quad(t\ge0).$$

![Node X voltage versus time](/q/R030/solution-vx.svg)

![Transistor branch current versus time](/q/R030/solution-ix.svg)

## Grading notes

- +2: States the voltage polarity, obtains the initial node voltages, checks cutoff, and uses current balance to justify both constant waveforms.
- +1: Correct initial and final levels with the cutoff or current-balance argument missing.
- 0: Correct connection or initial condition but incorrect waveforms.
- −2: Assumes the source initially at ground or claims a conducting discharge under the stated polarity and ideal model.
