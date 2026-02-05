import { _decorator, Component, Toggle } from 'cc';
import GameTool from '../../../Script/Game/GameTool';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
const { ccclass, property } = _decorator;

@ccclass('CRASHAudioManager')
export class CRASHAudioManager extends Component {
    @property(Toggle)
    public sfxToggle = null;
    @property(Toggle)
    public bgmToggle = null;
    // @property(Toggle)
    // public shakeToggle = null;

    public isPlayBGM = false;
    public bgmVolume = 0;
    public sfxVolume = 0;
    public shakeOpen = 0;

    onLoad() {
        this.isPlayBGM = false;
        this.bgmVolume = parseFloat(GameTool.getLocalStorageVaule("bgmVolume", 0.5));//.toFixed(1); 
        this.sfxVolume = parseFloat(GameTool.getLocalStorageVaule("sfxVolume", 0.5));//.toFixed(1); 
        this.shakeOpen = parseFloat(GameTool.getLocalStorageVaule("shakeOpen", 0));//.toFixed(1); 
        this.sfxToggle.isChecked = this.sfxVolume != 0;
        this.bgmToggle.isChecked = this.bgmVolume != 0;
        // this.shakeToggle.isChecked = this.shakeOpen != 0;
    }

    playButton() {
        this.playEffec("click");
    }

    playJump() {
        this.playEffec("clickjump");
    }

    playBGM() {
        this.isPlayBGM = true;
        this.playMusic("crashBgm", true);
    }

    playBoom() {
        this.playEffec("rocketBoom");
    }

    playStart() {
        this.playEffec("rocketStart");
    }

    playTimeDown() {
        this.isPlayBGM = false;
        this.playMusic("timedown", false);
    }

    playEffec(name: any) {
        AudioPlay.getInstance().playEffect(`audio/${name}`, false, "CRASH")
    }

    playMusic(name: any, bool: any = false) {
        AudioPlay.getInstance().playMusic(`audio/${name}`, "CRASH")
    }

    clickSFX() {
        this.playButton();
        GlobalUserItem.bEffectAble = !GlobalUserItem.bEffectAble
        AudioPlay.getInstance().setEffectEnable(GlobalUserItem.bEffectAble)
    }

    clickBGM() {
        this.playButton();
        GlobalUserItem.bSoundAble = !GlobalUserItem.bSoundAble
        AudioPlay.getInstance().setMusicEnable(GlobalUserItem.bSoundAble)
    }

    clickShake() {
        this.playButton();
    }

}