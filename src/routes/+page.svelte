<script>
	import { onMount } from "svelte";
	import { goto } from "$app/navigation";
	import { resolve } from "$app/paths";
	import {
		addDoc,
		collection,
		getDocs,
		limit,
		orderBy,
		query,
		serverTimestamp,
	} from "firebase/firestore";
	import { db } from "#lib/firebase.js";
	import backgroundImg from "#lib/assets/background.jpg";
	import conversationImg from "#lib/assets/conversation.jpg";
	import nyanyaSpriteImg from "#lib/assets/nyanya_spite.png";
	import dialogues from "#lib/data/dialogues.json";

	let containerEl;
	let sceneRef = null;
	let dialogueIndex = $state(0);
	let typedLength = $state(0);
	let guestbookOpen = $state(false);
	let guestbookAuthor = $state("");
	let guestbookMessage = $state("");
	let guestbookEntries = $state([]);
	let guestbookSubmitting = $state(false);
	const nyanyaFrame = Math.floor(Math.random() * 4);
	const currentDialogue = $derived(dialogues.intro[dialogueIndex] ?? null);
	const displayedText = $derived(
		currentDialogue ? currentDialogue.text.slice(0, typedLength) : "",
	);

	$effect(() => {
		const text = currentDialogue?.text;
		if (!text) {
			typedLength = 0;
			if (sceneRef?.nyanya) {
				sceneRef.nyanya.setVisible(false);
			}
			if (sceneRef?.nyanyaShadow) {
				sceneRef.nyanyaShadow.setVisible(false);
			}
			if (sceneRef?.guestbookBtn) {
				sceneRef.guestbookBtn.setVisible(true);
			}
			return;
		}
		if (sceneRef?.nyanya) {
			sceneRef.nyanya.setVisible(true);
		}
		if (sceneRef?.nyanyaShadow) {
			sceneRef.nyanyaShadow.setVisible(true);
		}
		if (sceneRef?.guestbookBtn) {
			sceneRef.guestbookBtn.setVisible(false);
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

	function skipDialogue(event) {
		event.stopPropagation();
		dialogueIndex = dialogues.intro.length;
	}

	async function loadGuestbook() {
		try {
			const q = query(
				collection(db, "guestbook"),
				orderBy("createdAt", "desc"),
				limit(50),
			);
			const snapshot = await getDocs(q);
			guestbookEntries = snapshot.docs.map((doc) => {
				const data = doc.data();
				const created = data.createdAt?.toDate?.();
				return {
					id: doc.id,
					author: data.author || "익명의 고양이",
					text: data.text || "",
					date: created
						? created.toLocaleDateString("ko-KR")
						: new Date().toLocaleDateString("ko-KR"),
				};
			});
		} catch (err) {
			console.error("Failed to load guestbook:", err);
		}
	}

	async function submitGuestbook(event) {
		event.preventDefault();
		const text = guestbookMessage.trim();
		if (!text || guestbookSubmitting) return;
		const author = guestbookAuthor.trim() || "익명의 고양이";
		guestbookSubmitting = true;
		try {
			const docRef = await addDoc(collection(db, "guestbook"), {
				author,
				text,
				createdAt: serverTimestamp(),
			});
			guestbookEntries = [
				{
					id: docRef.id,
					author,
					text,
					date: new Date().toLocaleDateString("ko-KR"),
				},
				...guestbookEntries,
			];
			guestbookAuthor = "";
			guestbookMessage = "";
		} catch (err) {
			console.error("Failed to save guestbook:", err);
		} finally {
			guestbookSubmitting = false;
		}
	}

	onMount(() => {
		let game;
		let destroyed = false;
		loadGuestbook();
		document.documentElement.style.overflow = "hidden";
		document.body.style.overflow = "hidden";

		(async () => {
			const Phaser =
				(await import("phaser")).default ?? (await import("phaser"));
			if (destroyed || !containerEl) return;

			class MainScene extends Phaser.Scene {
				constructor() {
					super("MainScene");
					this.bg = null;
					this.nyanyaShadow = null;
					this.nyanya = null;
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
					this.load.spritesheet("nyanya_spite", nyanyaSpriteImg, {
						frameWidth: 819,
						frameHeight: 1024,
					});
				}

				create() {
					sceneRef = this;
					this.bg = this.add
						.image(0, 0, "background")
						.setOrigin(0, 0);
					this.nyanyaShadow = this.add
						.ellipse(0, 0, 441, 90, 0x000000, 0.32)
						.setAngle(-5)
						.setVisible(Boolean(currentDialogue));
					this.nyanya = this.add
						.sprite(0, 0, "nyanya_spite", nyanyaFrame)
						.setOrigin(0.5, 1)
						.setVisible(Boolean(currentDialogue));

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

						if (this.nyanyaShadow) {
							this.nyanyaShadow.setPosition(
								this.worldWidth / 2 + 15,
								this.worldHeight * 0.85 - 36,
							);
							this.nyanyaShadow.setScale(scale * 0.765);
						}

						if (this.nyanya) {
							this.nyanya.setPosition(
								this.worldWidth / 2,
								this.worldHeight * 0.85 - 10,
							);
							this.nyanya.setScale(scale * 0.765);
						}

						if (this.customBtn) {
							this.customBtn.setPosition(
								this.bg.x + this.bg.displayWidth * 0.16,
								this.bg.y + this.bg.displayHeight * 0.22,
							);
							this.customBtn.setScale(scale);
						}

						if (this.guestbookBtn) {
							this.guestbookBtn.setPosition(
								this.bg.x + this.bg.displayWidth * 0.5,
								this.bg.y + this.bg.displayHeight * 0.52,
							);
							this.guestbookBtn.setScale(scale);
						}

						if (this.keyringBtn) {
							this.keyringBtn.setPosition(
								this.bg.x + this.bg.displayWidth * 0.84,
								this.bg.y + this.bg.displayHeight * 0.5,
							);
							this.keyringBtn.setScale(scale);
						}

						if (this.tshirtBtn) {
							this.tshirtBtn.setPosition(
								this.bg.x + this.bg.displayWidth * 0.16,
								this.bg.y + this.bg.displayHeight * 0.5,
							);
							this.tshirtBtn.setScale(scale);
						}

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

					const btnBg = this.add
						.rectangle(0, 0, 176, 46, 0x362419, 0.92)
						.setStrokeStyle(2, 0xf7f2eb, 0.9);
					const btnText = this.add
						.text(0, 0, "커스텀 티셔츠 제작", {
							fontFamily: "Pretendard, sans-serif",
							fontSize: "16px",
							fontStyle: "bold",
							color: "#f7f2eb",
						})
						.setOrigin(0.5);
					this.customBtn = this.add
						.container(
							this.bg.x + this.bg.displayWidth * 0.16,
							this.bg.y + this.bg.displayHeight * 0.22,
							[btnBg, btnText],
						)
						.setSize(176, 46)
						.setInteractive({ useHandCursor: true });

					this.customBtn.on("pointerover", () => {
						btnBg.setFillStyle(0xa86434, 0.96);
					});
					this.customBtn.on("pointerout", () => {
						btnBg.setFillStyle(0x362419, 0.92);
					});
					this.customBtn.on("pointerup", (pointer) => {
						if (pointer.getDistance() < 10) {
							goto(resolve("/custom/"));
						}
					});

					const gbBg = this.add
						.rectangle(0, 0, 140, 46, 0x362419, 0.92)
						.setStrokeStyle(2, 0xf7f2eb, 0.9);
					const gbText = this.add
						.text(0, 0, "방명록 ✎", {
							fontFamily: "Pretendard, sans-serif",
							fontSize: "16px",
							fontStyle: "bold",
							color: "#f7f2eb",
						})
						.setOrigin(0.5);
					this.guestbookBtn = this.add
						.container(
							this.bg.x + this.bg.displayWidth * 0.5,
							this.bg.y + this.bg.displayHeight * 0.52,
							[gbBg, gbText],
						)
						.setSize(140, 46)
						.setInteractive({ useHandCursor: true })
						.setVisible(!currentDialogue);

					this.guestbookBtn.on("pointerover", () => {
						gbBg.setFillStyle(0xa86434, 0.96);
					});
					this.guestbookBtn.on("pointerout", () => {
						gbBg.setFillStyle(0x362419, 0.92);
					});
					this.guestbookBtn.on("pointerup", (pointer) => {
						if (pointer.getDistance() < 10) {
							guestbookOpen = true;
						}
					});

					const krBg = this.add
						.rectangle(0, 0, 152, 46, 0x362419, 0.92)
						.setStrokeStyle(2, 0xf7f2eb, 0.9);
					const krText = this.add
						.text(0, 0, "키링 구매 ↗", {
							fontFamily: "Pretendard, sans-serif",
							fontSize: "16px",
							fontStyle: "bold",
							color: "#f7f2eb",
						})
						.setOrigin(0.5);
					this.keyringBtn = this.add
						.container(
							this.bg.x + this.bg.displayWidth * 0.84,
							this.bg.y + this.bg.displayHeight * 0.5,
							[krBg, krText],
						)
						.setSize(152, 46)
						.setInteractive({ useHandCursor: true });

					this.keyringBtn.on("pointerover", () => {
						krBg.setFillStyle(0xa86434, 0.96);
					});
					this.keyringBtn.on("pointerout", () => {
						krBg.setFillStyle(0x362419, 0.92);
					});
					this.keyringBtn.on("pointerup", (pointer) => {
						if (pointer.getDistance() < 10) {
							window.open(
								"https://smartstore.naver.com/musclecat",
								"_blank",
								"noopener,noreferrer",
							);
						}
					});

					const tsBg = this.add
						.rectangle(0, 0, 152, 46, 0x362419, 0.92)
						.setStrokeStyle(2, 0xf7f2eb, 0.9);
					const tsText = this.add
						.text(0, 0, "티셔츠 구매 ↗", {
							fontFamily: "Pretendard, sans-serif",
							fontSize: "16px",
							fontStyle: "bold",
							color: "#f7f2eb",
						})
						.setOrigin(0.5);
					this.tshirtBtn = this.add
						.container(
							this.bg.x + this.bg.displayWidth * 0.16,
							this.bg.y + this.bg.displayHeight * 0.5,
							[tsBg, tsText],
						)
						.setSize(152, 46)
						.setInteractive({ useHandCursor: true });

					this.tshirtBtn.on("pointerover", () => {
						tsBg.setFillStyle(0xa86434, 0.96);
					});
					this.tshirtBtn.on("pointerout", () => {
						tsBg.setFillStyle(0x362419, 0.92);
					});
					this.tshirtBtn.on("pointerup", (pointer) => {
						if (pointer.getDistance() < 10) {
							window.open(
								"https://smartstore.naver.com/musclecat",
								"_blank",
								"noopener,noreferrer",
							);
						}
					});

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
			sceneRef = null;
			document.documentElement.style.overflow = "";
			document.body.style.overflow = "";
			if (game) {
				game.destroy(true);
			}
		};
	});
</script>

<svelte:head>
	<title>근육고양이잡화점·근육고양이롹앤롤 | 홍대·상수 24시간 무인 소품샵</title>
	<meta name="description" content="서울 홍대·상수 24시간 무인 소품샵 근육고양이잡화점(상수동 독막로15길 19)과 근육고양이롹앤롤(서교동 어울마당로 35). 고양이·운동·음악 테마 자체 제작 굿즈와 1장부터 100장까지 소량 굿즈 주문제작.">
	<link rel="canonical" href="https://www.musclecatmart.com/">
</svelte:head>

<div class="game-container" bind:this={containerEl}></div>

{#if currentDialogue}
	<div class="conversation-stage">
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<div
			role="dialog"
			tabindex="0"
			class="conversation-box"
			aria-label="안내 대화창"
			onclick={nextDialogue}
		>
			<img src={conversationImg} alt="대화창" />
			<button
				type="button"
				class="conversation-skip"
				onclick={skipDialogue}
			>
				SKIP
			</button>
			<p class="conversation-text">{displayedText}</p>
		</div>
	</div>
{/if}

<section aria-label="매장 안내" class="store-guide">
	<h1>근육고양이잡화점 · 근육고양이롹앤롤</h1>
	<p>서울 홍대·상수에서 고양이, 운동·헬스, 음악을 테마로 자체 제작 굿즈를 판매하는 24시간 연중무휴 무인 소품샵 두 곳입니다. 두 매장은 도보 2~3분 거리에 있습니다.</p>
	<ul>
		<li><a href="/info/">매장 안내 — 주소·영업시간·자주 묻는 질문</a></li>
		<li><a href="/rocknroll/">근육고양이롹앤롤 — 서교동 24시간 무인 음악 굿즈샵</a></li>
		<li><a href="/custom/">굿즈 주문제작 — 1장부터 100장까지 소량 맞춤 티셔츠 프린팅</a></li>
		<li><a href="https://smartstore.naver.com/musclecat">네이버 스마트스토어에서 온라인 구매</a></li>
		<li><a href="https://www.instagram.com/musclecat_mart">인스타그램 @musclecat_mart</a></li>
		<li><a href="https://www.youtube.com/@musclecat_mart">유튜브</a></li>
	</ul>
	<address>
		근육고양이잡화점: 서울특별시 마포구 독막로15길 19 1층 (상수동)<br>
		근육고양이롹앤롤: 서울특별시 마포구 어울마당로 35 1층 (서교동)
	</address>
</section>

{#if guestbookOpen}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div
		class="notebook-backdrop"
		role="presentation"
		onclick={() => (guestbookOpen = false)}
	>
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<div
			class="notebook-modal"
			role="dialog"
			aria-modal="true"
			aria-label="방명록 수첩"
			tabindex="-1"
			onclick={(e) => e.stopPropagation()}
		>
			<div class="notebook-rings" aria-hidden="true">
				{#each Array(7) as _}
					<span></span>
				{/each}
			</div>
			<div class="notebook-header">
				<h2>근육고양이잡화점 방명록</h2>
				<button
					type="button"
					class="notebook-close"
					aria-label="방명록 닫기"
					onclick={() => (guestbookOpen = false)}
				>
					✕
				</button>
			</div>

			<form class="notebook-form" onsubmit={submitGuestbook}>
				<input
					type="text"
					placeholder="닉네임 (선택)"
					maxlength="20"
					bind:value={guestbookAuthor}
				/>
				<textarea
					rows="3"
					placeholder="매장에 남기고 싶은 이야기를 적어주세요..."
					maxlength="200"
					required
					bind:value={guestbookMessage}></textarea>
				<button type="submit" class="notebook-submit">
					수첩에 남기기
				</button>
			</form>

			<div class="notebook-entries">
				{#if guestbookEntries.length === 0}
					<p class="notebook-empty">
						아직 작성된 방명록이 없어요. 첫 번째 발자국을
						남겨주세요!
					</p>
				{:else}
					{#each guestbookEntries as entry (entry.id)}
						<article class="notebook-entry">
							<div class="entry-meta">
								<strong>{entry.author}</strong>
								<span>{entry.date}</span>
							</div>
							<p>{entry.text}</p>
						</article>
					{/each}
				{/if}
			</div>
		</div>
	</div>
{/if}

<style>
	:global(body) {
		margin: 0;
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

	.conversation-stage {
		position: fixed;
		left: 50%;
		bottom: 20px;
		transform: translateX(-50%);
		width: min(720px, calc(100vw - 32px));
		z-index: 10;
		pointer-events: none;
	}

	.nyanya-portrait {
		position: relative;
		z-index: 1;
		width: clamp(260px, 46vw, 440px);
		aspect-ratio: 4 / 5;
		margin: 0 auto -28px;
		background-size: 500% 100%;
		background-repeat: no-repeat;
	}

	.conversation-box {
		position: relative;
		z-index: 2;
		width: 100%;
		padding: 0;
		border: 0;
		background: transparent;
		text-align: left;
		cursor: pointer;
		pointer-events: auto;
	}

	.conversation-box img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 12px;
	}

	.conversation-skip {
		position: absolute;
		top: 14%;
		right: 4%;
		padding: 4px 8px;
		border: 0;
		background: transparent;
		color: #d4dce6;
		font-size: clamp(11px, 1.5vw, 13px);
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.conversation-skip:hover {
		color: #ffffff;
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

	.notebook-backdrop {
		position: fixed;
		inset: 0;
		z-index: 30;
		background: rgba(27, 20, 16, 0.65);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
	}

	.notebook-modal {
		position: relative;
		width: min(460px, 100%);
		max-height: 82dvh;
		display: flex;
		flex-direction: column;
		background-color: #fffdf6;
		background-image: linear-gradient(
				90deg,
				transparent 34px,
				#e3a79c 34px,
				#e3a79c 36px,
				transparent 36px
			),
			repeating-linear-gradient(
				to bottom,
				transparent 0 29px,
				#e6dfd2 29px 30px
			);
		border: 2px solid #5c3d28;
		border-radius: 14px;
		padding: 26px 22px 22px 48px;
		box-shadow: 0 20px 48px rgba(0, 0, 0, 0.35);
		color: #362419;
		box-sizing: border-box;
	}

	.notebook-rings {
		position: absolute;
		top: -10px;
		left: 48px;
		right: 28px;
		display: flex;
		justify-content: space-between;
		pointer-events: none;
	}

	.notebook-rings span {
		width: 14px;
		height: 20px;
		border: 3px solid #5c3d28;
		border-radius: 999px;
		background: #d8c5b0;
	}

	.notebook-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 14px;
	}

	.notebook-header h2 {
		margin: 0;
		font-size: 18px;
		font-weight: 800;
	}

	.notebook-close {
		border: 0;
		background: transparent;
		color: #6e4e37;
		font-size: 18px;
		font-weight: 700;
		cursor: pointer;
		padding: 4px 8px;
	}

	.notebook-form {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-bottom: 16px;
	}

	.notebook-form input,
	.notebook-form textarea {
		width: 100%;
		box-sizing: border-box;
		padding: 10px 12px;
		border: 1px solid #d9cbb8;
		border-radius: 8px;
		background: rgba(255, 255, 255, 0.85);
		color: #362419;
		font-family: inherit;
		font-size: 14px;
		resize: none;
	}

	.notebook-submit {
		align-self: flex-end;
		padding: 10px 18px;
		border: 0;
		border-radius: 999px;
		background: #362419;
		color: #f7f2eb;
		font-size: 13px;
		font-weight: 700;
		cursor: pointer;
	}

	.notebook-submit:hover {
		background: #a86434;
	}

	.notebook-entries {
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding-right: 4px;
	}

	.notebook-empty {
		margin: 8px 0;
		font-size: 13px;
		color: #7d7066;
	}

	.notebook-entry {
		background: rgba(255, 255, 255, 0.78);
		border: 1px solid #e8dfd4;
		border-radius: 8px;
		padding: 10px 12px;
	}

	.entry-meta {
		display: flex;
		justify-content: space-between;
		font-size: 12px;
		color: #6e4e37;
		margin-bottom: 4px;
	}

	.notebook-entry p {
		margin: 0;
		font-size: 13px;
		line-height: 1.5;
		white-space: pre-line;
	}
</style>
