I designed two 1.2 V analog circuits. The variable gain amplifier adjusts signal amplitude over a 50 dB range. The gₘ‑boosting stage acts as a voltage buffer, supplying current to a capacitive load so its voltage can follow the input.

<div class="image-column-container">
  <div class="image-column"><strong>Project Status:</strong> Simulated</div>
  <div class="image-column"><strong>Project Type:</strong> Analog IC design</div>
  <div class="image-column"><strong>Created on:</strong> 2026</div>
</div>

## Variable gain amplifier

I cascaded three differential gain cells so each handles part of the gain range. For each modified Cherry–Hooper cell, I swept an ideal feedback resistor in simulation to find the tuning range, then implemented it with a PMOS transistor in parallel with a fixed resistor. One control voltage adjusts all three cells. Stronger feedback attenuates large inputs, while weaker feedback gives small signals more gain.

In each cell, the outer pair converts input voltage to current and the inner pair drives the output. I gave the inner pair **1.7× the tail current** of the outer pair (340 µA versus 200 µA) and widened its transistors to raise their transconductance. I reduced its load resistors from 3.23 kΩ to 1.90 kΩ to keep the same DC voltage drop. The lower resistance helps extend bandwidth, while the extra capacitance of wider devices limits the benefit of scaling further.

<div class="ftc-gallery">
  <figure><a href="figures/vga-branch-sizing.jpg"><img src="figures/vga-branch-sizing.jpg" alt="Sizing testbench with a 340 µA tail source for the inner pair and a 200 µA source for the outer pair"></a><figcaption>One gain cell in the sizing notebook. The inner pair uses the smaller load resistors to accommodate its higher bias current.</figcaption></figure>
  <figure><a href="figures/vga-gain-control.png"><img src="figures/vga-gain-control.png" alt="Original ngspice trace of three-stage VGA gain in dB versus control voltage"></a><figcaption>The ngspice sweep shows the three-stage VGA crossing unity gain near 0.30 V. Gain rises almost linearly in dB before leveling off.</figcaption></figure>
</div>

| VGA simulation | Result |
| --- | --- |
| Continuous gain range | −30 to +20 dB |
| Maximum gain error | 0.93 dB |
| −3 dB bandwidth across the full sweep | 1.03–2.19 GHz |
| Total harmonic distortion | −35.78 dB at 25 MHz, 250 mV peak-to-peak output |
| Input-referred noise | ≈1.4 nV/√Hz at 25 MHz |
| DC power | 1.92 mW at 1.2 V |

## gₘ‑boosting output stage

A large load capacitor charges slowly when the amplifier's output resistance is high. I used a five-transistor operational transconductance amplifier to compare the output voltage with the input and drive a complementary push-pull pair. This local feedback increases the effective transconductance (gₘ) and lowers the resistance seen by the load.

I sized the 65 nm CMOS devices using gₘ/I<sub>D</sub> curves to balance transconductance against bias current. After checking DC headroom, I widened the output pair to lower its resistance and checked the loop stability at both load values. The stage remains to be integrated.

<div class="ftc-gallery">
  <figure><a href="figures/gm-stage.png"><img src="figures/gm-stage.png" alt="Transistor-level buffer schematic with the input pair on the left and push-pull output on the right"></a><figcaption>Feedback from the output to the input pair sets the buffer’s closed-loop voltage gain to one.</figcaption></figure>
  <figure><a href="figures/gm-response.png"><img src="figures/gm-response.png" alt="Simulated closed-loop gain near 0 dB at low frequency, with a marker near −3 dB at 891 kHz"></a><figcaption>The standalone buffer follows the input at low frequencies. The marker shows its −3 dB bandwidth.</figcaption></figure>
</div>

| Standalone stage simulation | Result |
| --- | --- |
| Closed-loop DC gain | 0 dB (unity) |
| Closed-loop −3 dB bandwidth | ≈890 kHz |
| Low-frequency output resistance | ≈17 Ω |
| Phase margin | 76.2° at 6 nF · 83.1° at 12 nF |
| DC current and power | 13.48 µA · 16.18 µW at 1.2 V |
