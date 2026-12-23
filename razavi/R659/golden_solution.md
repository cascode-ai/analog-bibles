# Golden Solution - R659

## Reference answer

$\Delta\phi = 2\pi\dfrac{\Delta I}{I_{D3}}\dfrac{T_P}{T_{in}} \approx 2\pi\dfrac{\Delta I}{I_P}\dfrac{T_P}{T_{in}}$, equivalent to a time offset $\Delta t = T_P\,\Delta I/I_{D3} \approx T_P\,\Delta I/I_P$.

- With aligned pulses (waveform (a)), a net current $\Delta I$ flows for $T_P$ every cycle, so $V_{cont}$ creeps up by $\Delta I\,T_P/C$ per cycle. That is not a steady state.
- In lock the average $V_{cont}$ must stay constant, so the net charge per cycle must be zero. The loop shifts the phase so that the pulse of the weaker (DOWN) branch starts earlier by $\Delta t$.
- The DOWN current then flows for $T_P + \Delta t$ and the UP current only during the overlap $T_P$. In waveform (b), the net current is $-I_{D3}$ for $\Delta t$, then $+\Delta I$ for $T_P$.
- Charge balance: $|I_{D4}|T_P = I_{D3}(T_P + \Delta t)$, so $I_{D3}\Delta t = \Delta I\,T_P$ and $\Delta t = T_P\,\Delta I/I_{D3}$. The phase offset is $\Delta\phi = 2\pi\Delta t/T_{in}$.
- The DOWN pulse is started by the feedback (VCO) edge, so that edge leads the reference edge by $\Delta t$.
- The time offset $\Delta t$ is proportional to the reset-pulse width $T_P$ (not $T_{in}$), so the phase offset $\Delta\phi$ scales with $T_P/T_{in}$. Shortening $T_P$ reduces $\Delta\phi$, but $T_P$ must stay long enough to avoid a dead zone.
- $V_{cont}$ still has a periodic ripple each cycle (a dip of $I_{D3}\Delta t/C$, then a ramp back by the equal amount $\Delta I\,T_P/C$).

## Grading notes

+2: zero net charge per cycle in lock and the resulting $\Delta\phi = 2\pi(\Delta I/I_P)(T_P/T_{in})$, with either $I_{D3}$ or the nominal $I_P$ in the denominator (equivalent in degrees with $360^\circ$, or a time offset $\Delta t = T_P\,\Delta I/I_{D3}$ together with the $2\pi/T_{in}$ conversion). Which input leads is not required. In waveform (b) the $\overline{Q_A}$ and $Q_{B\Delta}$ edges are drawn in the opposite order to the current traces (as in the book); following the currents (DOWN on first) or pointing out this inconsistency is correct. +1: correct charge-balance reasoning with the result left as a time offset $\Delta t$ only. 0: charge balance set up correctly ($\Delta t = T_P\,\Delta I/I_{D3}$ or $T_P\,\Delta I/I_P$) but a slip in converting time to phase (e.g., a missing $2\pi$ when quoting radians, or dividing by $T_P$ instead of $T_{in}$), or a correct final result with no reasoning. -2 (asserted as fact): a phase offset independent of $T_P$ without a valid $T_P$-based charge balance (e.g., asserting $\Delta\phi = 2\pi\,\Delta I/I_P$ directly), a phase offset growing with $T_{in}$ (or a time offset proportional to $\Delta I\cdot T_{in}$), or a claim that the offset is zero because the PFD aligns the edges.
