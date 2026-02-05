import { _decorator, Component, AudioClip } from 'cc';
// import { UIHelper } from 'UIHelper';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
const { ccclass, property } = _decorator;

@ccclass('FruitSLSound')
export class FruitSLSound extends Component {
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
            // Global.print("Sound init this.sfxVolume = " + this.sfxVolume + ", this.bgmVolume = " + this.bgmVolume); 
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
            // if (!this.audioIDs.has(kName))//this.audioIDs[kName] 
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


/**
 * 注意：已把原脚本注释，由于脚本变动过大，转换的时候可能有遗落，需要自行手动转换
 */
// // Learn cc.Class:
// //  - https://docs.cocos.com/creator/manual/en/scripting/class.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html
// var UIHelper = require("UIHelper");
// var Global = require("Global");
// 
// cc.Class({
//     extends: cc.Component,
// 
//     properties: {
//         startRoll: cc.AudioClip,
//     },
// 
//     // statics: {
//         onLoad() {
//             LG_PATH_SC = "audio/";
//             // bgmAudioID = -1,
//     
//             // btnEff = ["button"],
//     
//             // rewardEff = ["Level01","Level02","Level03","Level04","Level05","Level08","Level09","Level10","Level11","Level12","Level13","Level14","Level15"],
//         },
// 
// 
//         init() {
//             var self = this;
//             this.rewardAudio = [];
//             this.audioIDs = new Map();
//             this.audioRes = [];
//             this.audioRes["start"] = this.startRoll;
// 
//             this.sfxVolume = cc.vv.audioMgr.sfxVolume;
//             this.bgmVolume = cc.vv.audioMgr.bgmVolume;
//             Global.print("Sound init this.sfxVolume = " + this.sfxVolume + ", this.bgmVolume = " + this.bgmVolume);
//             // UIHelper.loadRes("sounds/SGLB/Level01", cc.AudioClip, function(audioClip){
//             //     self.rewardAudio[1] = audioClip;
//             // });
//             // for(let i = 0; i < self.rewardEff.length; ++i) {
//             //     UIHelper.loadRes("sounds/LB-Public/"+self.rewardEff[i], cc.AudioClip, function(audioClip){
//             //         self.rewardAudio[i] = audioClip;
//             //     });
//             // }
//             
//             // UIHelper.loadRes("sounds/LB-FruitSL/freestart", cc.AudioClip, function(audioClip){
//             //     self.freeAudio = audioClip;
//             // });
//         },
// 
//         playSound(kName) {
//             // if (!this.audioRes[kName])
//             //     return;
//             var path = this.LG_PATH_SC + kName;
//             UIHelper.loadRes(path, cc.AudioClip, function(res){
//                 var audioId = cc.audioEngine.play(res, false, this.sfxVolume);
//                 this.audioIDs.set(kName, audioId);
//                 Global.print("Sound init this.sfxVolume = " + this.sfxVolume + ", audioId = " + audioId)
//             });
//         },
// 
//         stopSound(kName) {
//             if (!this.audioIDs.has(kName))//this.audioIDs[kName]
//                 return;
// 
//             if(this.audioIDs[kName] >= 0) {
//                 cc.audioEngine.stopEffect(this.audioIDs[kName]);
//             }
//         },
// 
//         playBackMusic(kName) {
//             var path = this.LG_PATH_SC + kName;
//             if (cc.vv && cc.vv.audioMgr) {
//                 this.bgmAudioID = cc.vv.audioMgr.playBGM(path);
//             }
//         },
//         pauseBackMusic() {
//             if (cc.vv && cc.vv.audioMgr) {
//                 cc.vv.audioMgr.pauseBackMusic();
//             } 
//         },
//         resumeBackMusic() {
//             if (cc.vv && cc.vv.audioMgr) {
//                 cc.vv.audioMgr.resumeBackMusic();
//             } 
//         },
//         stopBackMusic() {
//             if (cc.vv && cc.vv.audioMgr) {
//                 cc.vv.audioMgr.stopBackMusic();
//             } 
//         },
// 
//         playEffect(kName, preload) {
//             var path = this.LG_PATH_SC + kName;
//             if (cc.vv && cc.vv.audioMgr) {
//                 cc.vv.audioMgr.playSFX(path);  
//             }
//         },
// 
//         playRewardEffect(id) {
//             let audio = this.rewardAudio[id];
// 
//             if(audio) {
//                 return cc.audioEngine.play(audio, false, cc.vv.audioMgr.sfxVolume);
//             }
//             return -1;
//         },
//         playFreeEffect() {
//             if(this.freeAudio) {
//                 return cc.audioEngine.play(this.freeAudio, false, cc.vv.audioMgr.sfxVolume);
//             }
//             return -1;
//         },
// 
//         stopEffectByID(audioID) {
//             if (audioID >= 0 && cc.vv && cc.vv.audioMgr) {
//                 cc.vv.audioMgr.stopSFX(audioID);
//             }
//         },
// 
//         playEffectArr(kNameArr) {
//             var kName = kNameArr[0];
//             if (kNameArr.length > 1) {
//                 var index = Math.floor(Math.random()*1000 % kNameArr.length);
//                 kName = kNameArr[index];
//             }
//             this.playEffect(kName);
//         },
//     // },
// });
