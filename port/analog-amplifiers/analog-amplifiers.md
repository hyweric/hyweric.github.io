## Variable gain amplifier

I used three modified Cherry–Hooper cells in series to attenuate strong signals and amplify weak ones. I swept the feedback resistance of one cell to find its tuning range, then placed a PMOS transistor across each feedback resistor so one control voltage could tune the whole chain.

The inner pair runs at 340 µA, or 1.7 times the outer pair’s 200 µA. I widened the inner transistors for higher transconductance and reduced their load resistors from 3.23 to 1.90 kΩ. That kept the DC voltage drop the same while extending bandwidth.

<figure>
  <img src="figures/vga-chain.png" width="1521" height="846" alt="Three differential gain cells wired in series from the inputs on the left to VoutP and VoutN on the right, with a shared gain-control line.">
  <figcaption>Three-cell VGA</figcaption>
</figure>

<div class="amplifier-results">

<figure>
  <img src="figures/vga-gain-control.png" width="709" height="547" alt="ngspice sweep showing gain in dB rising with control voltage and flattening at the upper end.">
  <figcaption>Gain vs. control voltage</figcaption>
</figure>

| VGA | Simulated value |
| --- | --- |
| Gain range | −30 to +20 dB |
| Maximum gain error | 0.93 dB |
| Bandwidth (−3 dB) | 1.03 to 2.19 GHz |
| THD at 25 MHz, 250 mVpp output | −35.78 dB |
| Input-referred noise at 25 MHz | 1.4 nV/√Hz |
| Power at 1.2 V | 1.92 mW |

</div>

## gₘ‑boosting output stage

I designed this buffer to drive a 6 to 12 nF load at unity gain. A five-transistor amplifier senses the difference between input and output and drives a push-pull pair. The feedback lowers the output resistance so the pair can charge and discharge the load.

I used gₘ/I<sub>D</sub> curves to size the 65 nm devices for the available bias current, then widened the output pair and checked stability at both loads. The stage remains to be integrated.

<figure>
  <img src="figures/gm-stage.png" width="1589" height="770" alt="Buffer schematic with the differential input pair on the left, the push-pull output on the right, and feedback from the output.">
</figure>

<div class="amplifier-results">

<figure>
  <img src="figures/gm-response.png" width="1892" height="1026" alt="Cadence ViVA sweep of the standalone buffer showing unity gain at low frequency and a −3 dB crossing near 890 kHz.">
  <figcaption>Closed-loop frequency response</figcaption>
</figure>

| Output stage | Simulated value |
| --- | --- |
| DC voltage gain | 1 V/V |
| Bandwidth (−3 dB) | 890 kHz |
| Output resistance | 17 Ω |
| Phase margin at 6 nF | 76.2° |
| Phase margin at 12 nF | 83.1° |
| Supply current | 13.48 µA |
| Power at 1.2 V | 16.18 µW |

</div>

## References

- **VGA** — C. Fan et al., *IEEE Access* (2021). [Design of a Wideband dB-Linear Variable Gain Amplifier With Continuous Gain Adjusting in 90-nm CMOS Technology](https://ieeexplore.ieee.org/document/9611290)
- **Output stage** — H. Shin et al., *IEEE Solid-State Circuits Letters* (2020). [An Energy-Efficient Three-Stage Amplifier Achieving a High Unity-Gain Bandwidth for Large Capacitive Loads Without Using a Compensation Zero](https://ieeexplore.ieee.org/document/9250442)
