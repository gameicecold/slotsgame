import { _decorator, Component, AudioClip, assetManager, log, AudioSource, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

import { GlobalUserItem } from "../Model/GlobalUserItem";
import { GlobalLanText } from '../Lan/GlobalLanText';

@ccclass('AudioPlay')
export class AudioPlay {
    @property(AudioClip)
    audio: AudioClip | null = null;
    public nMusicId = -1;
    private nEffectId = -1;
    public currBackMusic: string = "";
    private _audioSource: AudioSource;

    private _audioSource1: AudioSource;
    private m_audioNode: Node = null
    //    //实现单例
    //    //AudioPlay 这里没有实际的作用
    private static instance: AudioPlay = null;
    public static getInstance(): AudioPlay {
        if (!this.instance) {
            this.instance = new AudioPlay();
        }
        return this.instance;
    }
    constructor() {
        let audioMgr = new Node()
        audioMgr.name = '__audioMgr__';

        //@en add to the scene.
        //@zh 添加节点到场景
        director.getScene().addChild(audioMgr);

        //@en make it as a persistent node, so it won't be destroied when scene change.
        //@zh 标记为常驻节点，这样场景切换的时候就不会被销毁了
        director.addPersistRootNode(audioMgr);

        //@en add AudioSource componrnt to play audios.
        //@zh 添加 AudioSource 组件，用于播放音频。
        this.m_audioNode = audioMgr;
        this._audioSource = audioMgr.addComponent(AudioSource);

        this._audioSource1 = audioMgr.addComponent(AudioSource)
    }
    playEffectFrugame(path, loop = false) {
        this.playEffect(path, loop, "LuxuryFruit");
    }
    playMusicFrugame(path) {
        this.playMusic(path, "LuxuryFruit");
    }

    playEffect1(effect: AudioClip) {
        if (effect && GlobalUserItem.bEffectAble) {
            this._audioSource.playOneShot(effect, 1)
        }
    }

    playEffect(path: string, loop: boolean = false, budname = 'Hall'): number {
        if (GlobalUserItem.bEffectAble) {
            this.m_audioNode.active = true
            let bundle = assetManager.getBundle(budname);

            log("playEffect", path)
            // this._audioSource.stop()
            // this._audioSource.clip = bundle.get("images/" + path, AudioClip);
            // this._audioSource.loop = loop;
            // this._audioSource.play()
            let dirName = "images/"
            if (budname == "Hall") {
                dirName = GlobalLanText.getLoadDir() + "/"
            }
            // this._audioSource.playOneShot(bundle.get(dirName + path, AudioClip), 1)

            this._audioSource.enabled = true;
            this._audioSource.stop()
            this._audioSource.clip = bundle.get(dirName + path, AudioClip);
            this._audioSource.loop = loop;
            this._audioSource.play()
            this._audioSource.enabled = false;

            return 1;
            // return this.nEffectId = this._audioSource.playOneShot(bundle.get("images/" + path, AudioClip), loop);
        }
    }

    playEffectCanStop(path: string, loop: boolean = false, budname = 'Hall') {
        if (GlobalUserItem.bEffectAble) {
            this.m_audioNode.active = true
            let bundle = assetManager.getBundle(budname);

            log("playEffect", path)
            this._audioSource1.enabled = true;
            this._audioSource1.stop()
            let dirName = "images/"
            if (budname == "Hall") {
                dirName = GlobalLanText.getLoadDir() + "/"
            }
            this._audioSource1.clip = bundle.get(dirName + path, AudioClip);
            this._audioSource1.loop = loop;
            this._audioSource1.play()
            this._audioSource1.enabled = false;
            // this._audioSource.playOneShot(bundle.get("images/" + path, AudioClip), 1)
            return 1;
            // return this.nEffectId = this._audioSource.playOneShot(bundle.get("images/" + path, AudioClip), loop);
        }
    }
    stopEffect1() {
        if (GlobalUserItem.bEffectAble) {
            if (this._audioSource1.playing) {
                this._audioSource1.stop();
                this._audioSource1.enabled = false;
            }
        }
    }
    private m_lastMusicPath = ""
    private m_lastMusicBd = ""
    playMusic(path: string, budname = 'Hall'): number {
        console.log("[playMusic] GlobalUserItem.bSoundAble", GlobalUserItem.bSoundAble)
        if (!GlobalUserItem.bSoundAble) {
            // this._audioSource.pause()
            this.m_lastMusicPath = path;
            this.m_lastMusicBd = budname;
            return
        }
        if (GlobalUserItem.bSoundAble) {
            this.m_audioNode.active = true
        }


        this.currBackMusic = path;
        log("playMusic", path)

        let bundle = assetManager.getBundle(budname);
        // this.nMusicId = cc.audioEngine.playMusic(bundle.get("images/" + path, cc.AudioClip), true);
        // setTimeout(() => {
        this._audioSource.stop()
        let dirName = "images/"
        if (budname == "Hall") {
            dirName = GlobalLanText.getLoadDir() + "/"
        }
        this._audioSource.clip = bundle.get(dirName + path, AudioClip);
        this._audioSource.loop = true;
        this._audioSource.play()
        // }, 50);

        this.m_lastMusicPath = "";
        this.m_lastMusicBd = ""
        //    cc.log("playMusic",GlobalUserItem.bSoundAble)
        this.setVoiceVolume(1)
        if (!GlobalUserItem.bSoundAble) {
            setTimeout(() => {
                // cc.audioEngine.pauseMusic();
                this._audioSource.pause()
            }, 100);
        }

        return 1;
    }
    setVoiceVolume(Volume) {
        log("setEffectsVolume---------------->", Volume);
        // if (
        //     !GlobalUserItem.bSoundAble) {
        //         return
        // }
        if (null == Volume || undefined == Volume) {
            Volume = 1;
        }

        this._audioSource.volume = Volume;

        // cc.audioEngine.setMusicVolume(Volume)
        GlobalUserItem.nSound = Volume;
        sys.localStorage.setItem('VoiceValue', Volume);
    }
    setEffectsVolume(Volume) {
        // log("setEffectsVolume---------------->", Volume);
        // if (!GlobalUserItem.bEffectAble) {
        //     return
        // }
        if (null == Volume || undefined == Volume) {
            Volume = 1;
        }
        // if (0 == Volume) {
        //     GlobalUserItem.bEffectAble = false;
        //     this.stopCurrentEffect();
        // }
        this._audioSource.volume = Volume
        // cc.audioEngine.setEffectsVolume(Volume)
        GlobalUserItem.nEffect = Volume;
        sys.localStorage.setItem('EffectValue', Volume);
    }
    pauseMusic(): void {
        // console.log("[pauseMusic]")
        this._audioSource.pause()
    }
    resumeMusic(): void {
        log("[resumeMusic]")
        this.m_audioNode.active = true;
        if (GlobalUserItem.bSoundAble) {
            this._audioSource.play();
        }
    }
    stopMusic() {
        // console.log("[stopMusic]")
        log("[stopMusic]")
        // cc.audioEngine.stopMusic();
        this.m_audioNode.active = false
        this._audioSource.stop()
        this._audioSource.enabled = false;
    }
    stopEffect(ID: number = 0) {
        log("audioPlay [stopEffect] un used")
        // cc.audioEngine.stopEffect(ID);
        // this._audioSource.stop()
    }
    stopCurrentEffect() {
        // cc.audioEngine.stopEffect(this.nEffectId);
        // this._audioSource.stop()
    }
    setMusicEnable(isEnable: boolean) {

        GlobalUserItem.bSoundAble = isEnable
        log("==setMusicEnable", isEnable)
        // this.m_audioNode.active = isEnable;
        if (!isEnable) {
            sys.localStorage.setItem('bSoundAble', 0);
            // cc.audioEngine.pauseMusic();
            this._audioSource.pause()
        }
        else {
            sys.localStorage.setItem('bSoundAble', 1);
            this.setVoiceVolume(1)
            // cc.audioEngine.resumeMusic();
            if (this.m_lastMusicPath != "") {
                this.playMusic(this.m_lastMusicPath, this.m_lastMusicBd)
            } else {
                this._audioSource.play()
            }
        }
    }
    setEffectEnable(isEnable: boolean) {

        GlobalUserItem.bEffectAble = isEnable
        log("==setEffectEnable", isEnable)
        if (!isEnable) {
            sys.localStorage.setItem('bEffectAble', 0);
            // cc.audioEngine.stopEffect(this.nEffectId);
        }
        else {
            sys.localStorage.setItem('bEffectAble', 1);
            this.setEffectsVolume(1)

        }
    }
    //    //判断是否有播放背景音乐
    isPlayBackGroundMusic(): boolean {
        // return cc.audioEngine.isMusicPlaying();
        return this._audioSource.playing;
    }
    //    //播放界面音效（1， 打开全屏， 2打开弹窗， 0关闭界面）
    playWindowSound(type: number) {
        if (GlobalUserItem.bGGcheck) {
            return;
        }
        var tableSound = ["sound/public/soundClose", "sound/public/soundOpen", "sound/public/soundOpen1"]


        this.playEffect(tableSound[type]);
    }
}