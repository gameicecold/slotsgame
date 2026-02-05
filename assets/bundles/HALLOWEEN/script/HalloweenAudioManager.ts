import { _decorator, Component, log, Toggle } from 'cc';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { HALLOWEEN_GAME_BUNDLE } from './HalloweenGameProtocol';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
const { ccclass, property } = _decorator;

@ccclass('HalloweenAudioManager')
export class HalloweenAudioManager extends Component {
    @property(Toggle)
    public sfxToggle:Toggle = null;
    @property(Toggle)
    public bgmToggle:Toggle = null;
    @property(Toggle)
    public shakeToggle:Toggle = null;

    public isPlayBGM = false;

    public m_testShake = true;
    onLoad () {
        this.isPlayBGM = false; 
        // this.bgmVolume = parseFloat(Global.getLocalStorageVaule("bgmVolume", 0.5));//.toFixed(1); 
        // this.sfxVolume = parseFloat(Global.getLocalStorageVaule("sfxVolume", 0.5));//.toFixed(1); 
        // this.shakeOpen = parseFloat(Global.getLocalStorageVaule("shakeOpen", 0));//.toFixed(1); 
        // this.sfxToggle.isChecked = this.sfxVolume != 0; 
        // this.bgmToggle.isChecked = this.bgmVolume != 0; 
        // this.shakeToggle.isChecked = this.shakeOpen != 0; 

        // this.bgmToggle.isChecked = GlobalUserItem.bSoundAble
        this.bgmToggle.setIsCheckedWithoutNotify(GlobalUserItem.bSoundAble);
        this.sfxToggle.setIsCheckedWithoutNotify(GlobalUserItem.bEffectAble);
        // this.sfxToggle.isChecked = GlobalUserItem.bEffectAble;
        this.shakeToggle.isChecked = this.m_testShake;
    }

    protected onDisable(): void {
        
    }

    playBGM (name: any) {
        this.isPlayBGM = true; 
        this.playMusic(name, true); 
    }

    playButton () {
        this.playEffec("button"); 
    }

    playEffec (name: any) {
        // if (cc.vv && cc.vv.audioMgr) { 
            // cc.vv.audioMgr.playSFX(name); 
        // }
        if(name == null){
            log("[playEffec] no this effect")
            return
        }
        log("[playEffec] name", name)
        AudioPlay.getInstance().playEffect(`audio/${name}`,false, HALLOWEEN_GAME_BUNDLE)
    }

    playMusic (name: any, bool: any) {
        // if (cc.vv && cc.vv.audioMgr) { 
            // cc.vv.audioMgr.playBGM(name, bool); 
        // }
        AudioPlay.getInstance().playMusic(`audio/${name}`, HALLOWEEN_GAME_BUNDLE) 
    }

    clickSFX () {
        this.playButton(); 
        GlobalUserItem.bEffectAble = !GlobalUserItem.bEffectAble
        AudioPlay.getInstance().setEffectEnable(GlobalUserItem.bEffectAble)
        // if (cc.vv.audioMgr.sfxVolume > 0) { 
            // cc.vv.audioMgr.setSFXVolume(0, false, true); 
        // } else { 
            // cc.vv.audioMgr.setSFXVolume(1, false, true); 
        // } 
    }

    clickBGM () {
        this.playButton(); 
        // if (cc.vv.audioMgr.bgmVolume > 0) { 
            // cc.vv.audioMgr.setBGMVolume(0, false, true); 
        // } else { 
            // cc.vv.audioMgr.setBGMVolume(1, false, true); 
        // } 
        GlobalUserItem.bSoundAble = !GlobalUserItem.bSoundAble
        AudioPlay.getInstance().setMusicEnable(GlobalUserItem.bSoundAble)
    }


    clickShake () {
        this.playButton(); 
        // if (cc.vv.audioMgr.shakeOpen > 0) { 
        //     cc.vv.audioMgr.setShakeOpen(0); 
        // } else { 
        //     cc.vv.audioMgr.setShakeOpen(1); 
        // } 
    }

}