<script>
	import { onMount } from "svelte";
	import backgroundImg from "#lib/assets/background.jpg";
	import guestBisilImg from "#lib/assets/guest_bisil.png";

	let containerEl;

	onMount(() => {
		let game;
		let destroyed = false;

		(async () => {
			const Phaser =
				(await import("phaser")).default ?? (await import("phaser"));
			if (destroyed || !containerEl) return;

			class MainScene extends Phaser.Scene {
				constructor() {
					super("MainScene");
					this.bg = null;
					this.guest = null;
					this.target = null;
					this.keys = null;
					this.facing = "down";
					this.speed = 140;
					this.worldWidth = 0;
					this.worldHeight = 0;
				}

				preload() {
					this.load.image("background", backgroundImg);
					this.load.spritesheet("guest_bisil", guestBisilImg, {
						frameWidth: 512,
						frameHeight: 512,
					});
				}

				getWalkBounds() {
					const worldW = this.worldWidth || this.scale.width;
					const worldH = this.worldHeight || this.scale.height;
					const padX = worldW * 0.1;
					const minY = worldH * 0.6;
					const maxY = worldH * 0.86;
					return {
						minX: padX,
						maxX: Math.max(padX + 10, worldW - padX),
						minY,
						maxY: Math.max(minY + 10, maxY),
					};
				}

				updatePerspective() {
					if (!this.guest) return;
					const bounds = this.getWalkBounds();
					const span = Math.max(1, bounds.maxY - bounds.minY);
					const t = Phaser.Math.Clamp(
						(this.guest.y - bounds.minY) / span,
						0,
						1,
					);
					const scale = Phaser.Math.Linear(0.38, 0.56, t);
					this.guest.setScale(scale);
				}

				pickNextTarget() {
					const bounds = this.getWalkBounds();
					this.target = {
						x: Phaser.Math.Between(
							Math.round(bounds.minX),
							Math.round(bounds.maxX),
						),
						y: Phaser.Math.Between(
							Math.round(bounds.minY),
							Math.round(bounds.maxY),
						),
					};
				}

				create() {
					this.bg = this.add
						.image(0, 0, "background")
						.setOrigin(0, 0);

					const fitBackground = () => {
						const { width, height } = this.scale;
						const scaleX = width / this.bg.width;
						const scaleY = height / this.bg.height;
						const scale = Math.max(scaleX, scaleY);
						this.bg.setScale(scale);

						this.worldWidth = Math.max(width, this.bg.displayWidth);
						this.worldHeight = Math.max(
							height,
							this.bg.displayHeight,
						);
						this.bg.setPosition(
							(this.worldWidth - this.bg.displayWidth) / 2,
							(this.worldHeight - this.bg.displayHeight) / 2,
						);

						const cam = this.cameras.main;
						cam.setBounds(0, 0, this.worldWidth, this.worldHeight);

						if (this.guest) {
							const bounds = this.getWalkBounds();
							this.guest.x = Phaser.Math.Clamp(
								this.guest.x,
								bounds.minX,
								bounds.maxX,
							);
							this.guest.y = Phaser.Math.Clamp(
								this.guest.y,
								bounds.minY,
								bounds.maxY,
							);
							this.updatePerspective();

							if (this.worldWidth > width + 2) {
								cam.startFollow(this.guest, true, 0.12, 0.12);
							} else {
								cam.stopFollow();
								cam.scrollX = 0;
								cam.scrollY = 0;
							}
						}
					};

					this.anims.create({
						key: "walk-down",
						frames: this.anims.generateFrameNumbers("guest_bisil", {
							start: 0,
							end: 3,
						}),
						frameRate: 7,
						repeat: -1,
					});
					this.anims.create({
						key: "walk-up",
						frames: this.anims.generateFrameNumbers("guest_bisil", {
							start: 4,
							end: 7,
						}),
						frameRate: 7,
						repeat: -1,
					});
					this.anims.create({
						key: "walk-right",
						frames: this.anims.generateFrameNumbers("guest_bisil", {
							start: 8,
							end: 11,
						}),
						frameRate: 7,
						repeat: -1,
					});
					this.anims.create({
						key: "walk-left",
						frames: this.anims.generateFrameNumbers("guest_bisil", {
							start: 12,
							end: 15,
						}),
						frameRate: 7,
						repeat: -1,
					});

					fitBackground();

					const bounds = this.getWalkBounds();
					this.guest = this.add
						.sprite(
							(bounds.minX + bounds.maxX) / 2,
							(bounds.minY + bounds.maxY) / 2,
							"guest_bisil",
							0,
						)
						.setOrigin(0.5, 0.85)
						.setScale(0.48);

					fitBackground();
					this.cameras.main.centerOn(this.guest.x, this.guest.y);
					this.scale.on("resize", fitBackground);

					this.keys = this.input.keyboard.addKeys("W,A,S,D");
					this.input.on("pointerdown", (pointer) => {
						const bounds = this.getWalkBounds();
						this.target = {
							x: Phaser.Math.Clamp(
								pointer.worldX,
								bounds.minX,
								bounds.maxX,
							),
							y: Phaser.Math.Clamp(
								pointer.worldY,
								bounds.minY,
								bounds.maxY,
							),
						};
					});
				}

				update(_time, delta) {
					if (!this.guest || !this.keys) return;

					const bounds = this.getWalkBounds();
					let vx = 0;
					let vy = 0;

					if (this.keys.A.isDown) vx -= 1;
					if (this.keys.D.isDown) vx += 1;
					if (this.keys.W.isDown) vy -= 1;
					if (this.keys.S.isDown) vy += 1;

					if (vx !== 0 || vy !== 0) {
						this.target = null;
						const len = Math.hypot(vx, vy);
						const step = (this.speed * delta) / 1000;
						this.guest.x = Phaser.Math.Clamp(
							this.guest.x + (vx / len) * step,
							bounds.minX,
							bounds.maxX,
						);
						this.guest.y = Phaser.Math.Clamp(
							this.guest.y + (vy / len) * step,
							bounds.minY,
							bounds.maxY,
						);
						this.updatePerspective();

						if (Math.abs(vx) > Math.abs(vy)) {
							this.facing = vx > 0 ? "right" : "left";
						} else {
							this.facing = vy > 0 ? "down" : "up";
						}
						this.guest.anims.play(`walk-${this.facing}`, true);
						return;
					}

					if (this.target) {
						const dx = this.target.x - this.guest.x;
						const dy = this.target.y - this.guest.y;
						const dist = Math.hypot(dx, dy);

						if (dist < 6) {
							this.target = null;
						} else {
							const step = (this.speed * delta) / 1000;
							const ratio = Math.min(1, step / dist);
							this.guest.x = Phaser.Math.Clamp(
								this.guest.x + dx * ratio,
								bounds.minX,
								bounds.maxX,
							);
							this.guest.y = Phaser.Math.Clamp(
								this.guest.y + dy * ratio,
								bounds.minY,
								bounds.maxY,
							);
							this.updatePerspective();

							if (Math.abs(dx) > Math.abs(dy)) {
								this.facing = dx > 0 ? "right" : "left";
							} else {
								this.facing = dy > 0 ? "down" : "up";
							}
							this.guest.anims.play(`walk-${this.facing}`, true);
							return;
						}
					}

					this.guest.anims.stop();
					const idleFrames = { down: 0, up: 4, right: 8, left: 12 };
					this.guest.setFrame(idleFrames[this.facing] ?? 0);
				}
			}

			game = new Phaser.Game({
				type: Phaser.AUTO,
				parent: containerEl,
				width: window.innerWidth,
				height: window.innerHeight,
				backgroundColor: "#1b1410",
				scale: {
					mode: Phaser.Scale.RESIZE,
					autoCenter: Phaser.Scale.CENTER_BOTH,
				},
				scene: [MainScene],
			});
		})();

		return () => {
			destroyed = true;
			if (game) {
				game.destroy(true);
			}
		};
	});
</script>

<svelte:head>
	<title>근육고양이잡화점 | MUSCLECATMART</title>
</svelte:head>

<div class="game-container" bind:this={containerEl}></div>

<style>
	:global(html, body) {
		margin: 0;
		padding: 0;
		width: 100%;
		height: 100%;
		overflow: hidden;
		background: #1b1410;
	}

	.game-container {
		width: 100vw;
		height: 100dvh;
	}
</style>
