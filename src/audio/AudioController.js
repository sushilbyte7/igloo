import { siteConfig as Be } from '../config/siteConfig.js';
import { HU, Q } from '../engine/core.js';

class u3 {
	constructor(e) {
		this.mainController = e;
		this._controller = new HU({
			volume: Be.volume,
			muted: Be.muted
		});
		this.init();
	}
	init() {
		this._controller.addAudio({
			name: "music-bg",
			url: "music-highq.ogg",
			volume: .2,
			autoPlay: true,
			loop: true
		});
		this._controller.addAudio({
			name: "room-bg",
			url: "room.ogg",
			volume: .45,
			autoPlay: true,
			loop: true
		});
		this._controller.addAudio({
			name: "wind",
			url: "wind.ogg",
			volume: 0,
			autoPlay: true,
			loop: true
		});
		this._controller.addAudio({
			name: "igloo",
			url: "igloo.ogg",
			volume: 0,
			autoPlay: true,
			loop: true
		});
		this._controller.addAudio({
			name: "beeps",
			url: "beeps.ogg",
			volume: .5,
			minTimeBetweenPlays: .4
		});
		this._controller.addAudio({
			name: "beeps2",
			url: "beeps2.ogg",
			volume: .5,
			minTimeBetweenPlays: .4
		});
		this._controller.addAudio({
			name: "beeps3",
			url: "beeps3.ogg",
			volume: .5,
			minTimeBetweenPlays: .4
		});
		this._controller.addAudio({
			name: "click-project",
			url: "click-project.ogg",
			volume: .5
		});
		this._controller.addAudio({
			name: "enter-project",
			url: "enter-project.ogg",
			volume: .5
		});
		this._controller.addAudio({
			name: "leave-project",
			url: "leave-project.ogg",
			volume: .5
		});
		this._controller.addAudio({
			name: "shard",
			url: "shard.ogg",
			volume: 0,
			autoPlay: true,
			loop: true
		});
		this._controller.addAudio({
			name: "project-text",
			url: "project-text.ogg",
			volume: .5
		});
		this._controller.addAudio({
			name: "portals",
			url: "circles.ogg",
			volume: 0,
			autoPlay: true,
			loop: true
		});
		this._controller.addAudio({
			name: "particles",
			url: "particles.ogg",
			volume: 0,
			autoPlay: true,
			loop: true
		});
		this._controller.addAudio({
			name: "logo",
			url: "logo.ogg",
			volume: .3
		});
		this._controller.addAudio({
			name: "ui-long",
			url: "ui-long.ogg",
			volume: .3
		});
		this._controller.addAudio({
			name: "ui-short",
			url: "ui-short.ogg",
			volume: .3
		});
		this._controller.addAudio({
			name: "manifesto",
			url: "manifesto.ogg",
			volume: .3
		});
		Q.on("webgl_set_audio_volume", this.setAudioVolume, this);
		Q.on("webgl_play_audio", this.playAudio, this);
	}
	setAudioVolume(e, t = 1) {
		this._controller.setAudioVolume(e, t);
	}
	playAudio(e) {
		this._controller.playAudio(e);
	}
}


export { u3 };
