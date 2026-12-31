A handheld persistence-of-vision display with a rotating RGB LED array.

<div class="volumetric-gallery">
	<figure>
		<h3 class="media-title">Display Assembly</h3>
		<img src="../../assets/img/projects-img/volumetric-assembly.png" alt="Assembly drawing showing the upright LED array, controller board, and rotating base" />
		<figcaption>I removed the top interface PCB for a simpler look.</figcaption>
	</figure>
	<div class="layout-sample pcb-layout-views">
		<figure>
			<h3 class="media-title">Finished PCB Layout</h3>
			<img src="../../assets/img/projects-img/volumetric-pcb-finished-render.png" alt="Green rendered view of the finished volumetric display LED array, control, power, and motor boards" />
		</figure>
		<figure>
			<h3 class="media-title">Schematic Samples</h3>
			<img src="../../assets/img/projects-img/electronic-hourglass-schematics.png" alt="Six schematic panels for the volumetric display" />
		</figure>
	</div>
</div>

**Links:**

- [**GitHub**](https://github.com/hyweric/Electronic-Volumetric-Display)

## Electronics

- STM32WB55 microcontroller with Bluetooth Low Energy
- 12 × 24 array: 288 RGB pixels, controlled through 1:12 multiplexed scanning
- BLDC motor drive
- Custom 2.4 GHz PCB antenna and RF matching network
- Battery charging and power-distribution circuitry; USB-C for charging and external power
