/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { GlobalUserItem } from "../../Model/GlobalUserItem";
// import { AudioPlay } from "../../External/AudioPlay";
// import { ExternalFun } from "../../External/ExternalFun";
// 
// const { ccclass, property } = cc._decorator;
// 
// @ccclass
// export default class SettingWindow extends cc.Component {
//     @property(cc.Slider)
//     musicSlider: cc.Slider = null;
//     @property(cc.Node)
//     maskMusic: cc.Node = null;
//     @property(cc.Slider)
//     effectSlider: cc.Slider = null;
//     @property(cc.Node)
//     maskEffect: cc.Node = null;
//     @property(cc.Sprite)
//     btnMute: cc.Sprite = null;
// 
//     private bMute: boolean = false;
// 
//     private maskWidth: number = 0;
// 
//     start() {
//         this.init();
//         this.addEvent();
//     }
// 
//     private init(): void {
//         this.maskWidth = this.maskMusic.width;
// 
//         this.scheduleOnce(() => {
//             // alert(GlobalUserItem.nSound + "," + GlobalUserItem.nEffect);
//             this.setMusic(GlobalUserItem.nSound);
//             this.setEffect(GlobalUserItem.nEffect);
//             if (!GlobalUserItem.bSoundAble && !GlobalUserItem.bEffectAble) {
//                 this.bMute = true;
//                 this.btnMute.spriteFrame = ExternalFun.getAtlasSpriteFrame("Client/GameCommon/common", "common_on");
//             }
//             else {
//                 this.bMute = false;
//                 this.btnMute.spriteFrame = ExternalFun.getAtlasSpriteFrame("Client/GameCommon/common", "common_off");
//             }
//             if (this.bMute) {
//                 this.musicSlider.progress = 0;
//                 this.maskMusic.width = 0;
//                 this.effectSlider.progress = 0;
//                 this.maskEffect.width = 0;
//             }
//         }, 0);
//     }
// 
//     private addEvent(): void {
//         this.musicSlider.node.on("slide", this.onMusic, this);
//         this.effectSlider.node.on("slide", this.onEffect, this);
//         this.btnMute.node.on(cc.Node.EventType.TOUCH_END, this.onMute, this);
//     }
// 
//     private onMusic(e: cc.Event.EventTouch): void {
//         this.setMusic(this.musicSlider.progress);
//     }
// 
//     private onEffect(e: cc.Event.EventTouch): void {
//         this.setEffect(this.effectSlider.progress);
//     }
// 
//     private setMusic(p: number): void {
//         this.musicSlider.progress = p;
//         this.maskMusic.width = p * this.maskWidth;
//         AudioPlay.getInstance().setVoiceVolume(p);
//     }
//     private setEffect(p: number): void {
//         this.effectSlider.progress = p;
//         this.maskEffect.width = p * this.maskWidth;
//         AudioPlay.getInstance().setEffectsVolume(p);
//     }
//     private onMute(e: cc.Event.EventTouch): void {
//         this.bMute = !this.bMute;
//         if (this.bMute) {
//             AudioPlay.getInstance().setMusicEnable(false);
//             AudioPlay.getInstance().setEffectEnable(false);
//             this.btnMute.spriteFrame = ExternalFun.getAtlasSpriteFrame("Client/GameCommon/common", "common_on");
// 
//             this.musicSlider.progress = 0;
//             this.maskMusic.width = 0;
//             this.effectSlider.progress = 0;
//             this.maskEffect.width = 0;
//             AudioPlay.getInstance().stopMusic();
//         }
//         else {
//             AudioPlay.getInstance().setMusicEnable(true);
//             AudioPlay.getInstance().setEffectEnable(true);
//             this.btnMute.spriteFrame = ExternalFun.getAtlasSpriteFrame("Client/GameCommon/common", "common_off");
// 
//             let bundle = cc.assetManager.getBundle('Hall');
//             // return this.nMusicId = cc.audioEngine.playMusic(bundle.get("images/" + path, cc.AudioClip), true);
//             if (GlobalUserItem.bSoundAble) {
//                 AudioPlay.getInstance().nMusicId = cc.audioEngine.playMusic(bundle.get("images/" + AudioPlay.getInstance().currBackMusic, cc.AudioClip), true);
//             }
//             this.musicSlider.progress = GlobalUserItem.nSound;
//             this.maskMusic.width = GlobalUserItem.nSound * this.maskWidth;
//             this.effectSlider.progress = GlobalUserItem.nEffect;
//             this.maskEffect.width = GlobalUserItem.nEffect * this.maskWidth;
//         }
//     }
// 
//     onClickClose(){
//         this.node.active = false;
//     }
// }
