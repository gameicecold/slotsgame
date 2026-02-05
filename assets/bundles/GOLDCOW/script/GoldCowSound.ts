import { _decorator, Component, AudioClip } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GoldCowSound')
export class GoldCowSound extends Component {
    @property(AudioClip)
    public startRoll = null;

    onLoad () {
            // LG_PATH_SC = "audio/"; 
    }

    init () {
            // var self = this; 
            // this.rewardAudio = []; 
            // this.audioIDs = new Map(); 
            // this.audioRes = []; 
            // this.audioRes["start"] = this.startRoll; 
            // this.sfxVolume = cc.vv.audioMgr.sfxVolume; 
            // this.bgmVolume = cc.vv.audioMgr.bgmVolume; 
    }

    playSound (kName: any) {
            // var path = this.LG_PATH_SC + kName; 
            // UIHelper.loadRes(path, cc.AudioClip, function(res){ 
                // var audioId = cc.audioEngine.play(res, false, this.sfxVolume); 
                // this.audioIDs.set(kName, audioId); 
                // Global.print("Sound init this.sfxVolume = " + this.sfxVolume + ", audioId = " + audioId) 
            // }); 
    }

    stopSound (kName: any) {
            // if (!this.audioIDs.has(kName)) 
                // return; 
            // if(this.audioIDs[kName] >= 0) { 
                // cc.audioEngine.stopEffect(this.audioIDs[kName]); 
            // } 
    }

    playBackMusic (kName: any) {
            // var path = this.LG_PATH_SC + kName; 
            // if (cc.vv && cc.vv.audioMgr) { 
                // this.bgmAudioID = cc.vv.audioMgr.playBGM(path); 
            // } 
    }

    pauseBackMusic () {
            // if (cc.vv && cc.vv.audioMgr) { 
                // cc.vv.audioMgr.pauseBackMusic(); 
            // }  
    }

    resumeBackMusic () {
            // if (cc.vv && cc.vv.audioMgr) { 
                // cc.vv.audioMgr.resumeBackMusic(); 
            // }  
    }

    stopBackMusic () {
            // if (cc.vv && cc.vv.audioMgr) { 
                // cc.vv.audioMgr.stopBackMusic(); 
            // }  
    }

    playEffect (kName: any, preload: any) {
            // var path = this.LG_PATH_SC + kName; 
            // if (cc.vv && cc.vv.audioMgr) { 
                // cc.vv.audioMgr.playSFX(path);   
            // } 
    }

    playRewardEffect (id: any) {
            // let audio = this.rewardAudio[id]; 
            // if(audio) { 
                // return cc.audioEngine.play(audio, false, cc.vv.audioMgr.sfxVolume); 
            // } 
            // return -1; 
    }

    playFreeEffect () {
            // if(this.freeAudio) { 
                // return cc.audioEngine.play(this.freeAudio, false, cc.vv.audioMgr.sfxVolume); 
            // } 
            // return -1; 
    }

    stopEffectByID (audioID: any) {
            // if (audioID >= 0 && cc.vv && cc.vv.audioMgr) { 
                // cc.vv.audioMgr.stopSFX(audioID); 
            // } 
    }

    playEffectArr (kNameArr: any) {
            // var kName = kNameArr[0]; 
            // if (kNameArr.length > 1) { 
                // var index = Math.floor(Math.random()*1000 % kNameArr.length); 
                // kName = kNameArr[index]; 
            // } 
            // this.playEffect(kName); 
    }

}