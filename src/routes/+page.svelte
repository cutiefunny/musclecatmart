<script>
	import { onMount } from "svelte";
	import backgroundImg from "#lib/assets/background.jpg";
	import conversationImg from "#lib/assets/conversation.jpg";
	import dialogues from "#lib/data/dialogues.json";

	let containerEl;
	let dialogueIndex = $state(0);
	let typedLength = $state(0);
	const currentDialogue = $derived(dialogues.intro[dialogueIndex] ?? null);
	const displayedText = $derived(
		currentDialogue ? currentDialogue.text.slice(0, typedLength) : "",
	);

	$effect(() => {
		const text = currentDialogue?.text;
		if (!text) {
			typedLength = 0;
			return;
		}
		typedLength = 0;
		const timer = setInterval(() => {
			if (typedLength < text.length) {
				typedLength += 1;
			} else {
				clearInterval(timer);
			}
		}, 30);
		return () => clearInterval(timer);
	});

	function nextDialogue() {
		if (!currentDialogue) return;
		if (typedLength < currentDialogue.text.length) {
			typedLength = currentDialogue.text.length;
			return;
		}
		if (dialogueIndex < dialogues.intro.length - 1) {
			dialogueIndex += 1;
		} else {
			dialogueIndex = dialogues.intro.length;
		}
	}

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
					this.worldWidth = 0;
					this.worldHeight = 0;
					this.isDragging = false;
					this.dragStartX = 0;
					this.dragStartY = 0;
					this.camStartX = 0;
					this.camStartY = 0;
				}

				preload() {
					this.load.image("background", backgroundImg);
				}

				create() {
					this.bg = this.add
						.image(0, 0, "background")
						.setOrigin(0, 0);

					const fitBackground = (center = false) => {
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
						if (center) {
							cam.centerOn(
								this.worldWidth / 2,
								this.worldHeight / 2,
							);
						}
					};

					fitBackground(true);
					this.scale.on("resize", () => fitBackground(false));

					this.input.on("pointerdown", (pointer) => {
						const cam = this.cameras.main;
						this.isDragging = true;
						this.dragStartX = pointer.x;
						this.dragStartY = pointer.y;
						this.camStartX = cam.scrollX;
						this.camStartY = cam.scrollY;
					});

					this.input.on("pointermove", (pointer) => {
						if (!this.isDragging || !pointer.isDown) return;
						const cam = this.cameras.main;
						cam.scrollX =
							this.camStartX - (pointer.x - this.dragStartX);
						cam.scrollY =
							this.camStartY - (pointer.y - this.dragStartY);
					});

					const stopDrag = () => {
						this.isDragging = false;
					};
					this.input.on("pointerup", stopDrag);
					this.input.on("pointerupoutside", stopDrag);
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

{#if currentDialogue}
	<button
		type="button"
		class="conversation-box"
		aria-label="안내 대화창"
		onclick={nextDialogue}
	>
		<img src={conversationImg} alt="대화창" />
		<p class="conversation-text">{displayedText}</p>
	</button>
{/if}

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
		cursor: grab;
		touch-action: none;
	}

	.game-container:active {
		cursor: grabbing;
	}

	.conversation-box {
		position: fixed;
		left: 50%;
		bottom: 20px;
		transform: translateX(-50%);
		width: min(720px, calc(100vw - 32px));
		z-index: 10;
		padding: 0;
		border: 0;
		background: transparent;
		text-align: left;
		cursor: pointer;
	}

	.conversation-box img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 12px;
	}

	.conversation-text {
		position: absolute;
		left: calc(22% + 10px);
		right: 7%;
		top: calc(42% - 5px);
		margin: 0;
		color: #ffffff;
		font-size: clamp(14px, 2.2vw, 22px);
		font-weight: 700;
		line-height: 1.5;
		word-break: keep-all;
		white-space: pre-line;
	}
</style>
