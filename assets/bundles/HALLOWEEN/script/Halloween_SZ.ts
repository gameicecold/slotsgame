import { _decorator, Button, Component, Label, log, Node, sp, tween, UIOpacity, v3 } from 'cc';
import { Halloween } from './Halloween';
import GameTool from '../../../Script/Game/GameTool';
import { HALLOWEEN_GAME_EVENT } from './HalloweenGameProtocol';
import { HalloweenEventManager } from './manager/HalloweenEventManager';
const { ccclass, property } = _decorator;

@ccclass('HalloweenSZ')
export class HalloweenSZ extends Component {
    @property(Label)
    public label_score: Label = null;
    @property([Node])
    public spines: Array<Node> = [];

    public lockSch = false;
    public lockClose = false;

    public scriptTarget: Halloween = null;
    start() {
        log("[HalloweenSZ] start")
        for (let i = 0; i < this.spines.length; i += 1) {
            this.spines[i].getComponent(sp.Skeleton).setCompleteListener((event) => {
                let animName = event.animation.name;
                if (animName[1] == "b" && !this.lockSch) {
                    this.lockSch = true;
                    this.lockClose = false;
                    let dt = (this.scriptTarget.rollData.arrDoubleResult[0].score - this.scriptTarget.rollData.llWinScore) / 20;
                    this.schedule(() => {
                        this.label_score["_realString"] = Number(this.label_score["_realString"]) + dt;
                        this.label_score.string = Number(this.label_score["_realString"] / 100).toFixed(2);
                    }, 0.025, 19);

                    this.scheduleOnce(()=>{
                        HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE1)
                    }, 0.025*20)
                }
            })
        }
    }

    public showAnim = null
    public hideAnim = null;
    public hideCB = null;

    initAnim() {
        let sprite_bg = this.node.getChildByPath("sprite_bg");
        let sprite_top = this.node.getChildByPath("sprite_top");
        let sprite_Halloween = this.node.getChildByPath("sprite_Halloween-EX");
        let sprite_buttom = this.node.getChildByPath("sprite_buttom");
        let content = this.node.getChildByPath("content");
        let touchmask = this.node.getChildByPath("touchmask");
        sprite_bg.getComponent(UIOpacity).opacity = 0;
        sprite_top.position = v3(0, 413.5);
        sprite_Halloween.position = v3(0, 414.5);
        sprite_buttom.position = v3(0, -482.5);
        content.position = v3(0, -15);
        touchmask.active = true;
        for (let i = 0; i < this.spines.length; i += 1) {
            this.spines[i].getComponent(UIOpacity).opacity = 0;
        }
        this.showAnim = () => {
            tween(sprite_bg.getComponent(UIOpacity)).by(0.2, { opacity: 191 }).start();
            tween(sprite_top).by(0.1, { position: v3(0, -105) }).by(0.1, { position: v3(0, 5) }).start();
            tween(sprite_Halloween).by(0.2, { position: v3(0, -120) }).by(0.1, { position: v3(0, 20) }).start();
            tween(sprite_buttom).by(0.2, { position: v3(0, 205) }).by(0.1, { position: v3(0, -5) }).start();
            tween(content).by(0.2, { position: v3(0, 240) }).by(0.1, { position: v3(0, -40) }).start();
            tween(touchmask).delay(0.3).call(() => { touchmask.active = false; }).start();
            for (let i = 0; i < this.spines.length; i += 1) {
                tween(this.spines[i].getComponent(UIOpacity)).delay(0.1).by(0.2, { opacity: 255 }).start();
            }
        }
        this.hideAnim = () => {
            tween(sprite_bg.getComponent(UIOpacity)).by(0.2, { opacity: -191 }).start();
            tween(sprite_top).delay(0.1).by(0.1, { position: v3(0, 100) }).start();
            tween(sprite_Halloween).by(0.2, { position: v3(0, 100) }).start();
            tween(sprite_buttom).delay(0.1).by(0.1, { position: v3(0, -200) }).start();
            tween(content).by(0.2, { position: v3(0, -200) }).start();
            for (let i = 0; i < this.spines.length; i += 1) {
                tween(this.spines[i].getComponent(UIOpacity)).by(0.2, { opacity: -255 }).start();
            }
            tween(this.node).delay(0.3).call(() => {
                this.hideCB && this.hideCB();
                this.hideCB = null;
                this.node.active = false;
            }).start();
        }
    }

    public data: any = null;
    public lockBtn = false;

    activeMiniGame(scriptTarget: any) {
        log("[HalloweenSZ] [activeMiniGame]")
        this.unscheduleAllCallbacks();
        this.initAnim();
        this.scriptTarget = scriptTarget;
        this.data = this.scriptTarget.rollData.arrDoubleResult[this.scriptTarget.miniGameIndex];
        this.label_score["_realString"] = this.scriptTarget.rollData.llWinScore;
        this.label_score.string = GameTool.formatString2Score(this.label_score["_realString"]);
        this.scriptTarget = scriptTarget;
        this.lockClose = true;
        this.lockBtn = false;
        this.lockSch = false;
        this.node.active = true;
        this.showAnim();
        for (let i = 0; i < this.spines.length; i += 1) {
            this.spines[i].getComponent(sp.Skeleton).setAnimation(0, "0", true);
        }
        this.scriptTarget.audioManager.playBGM("FCMSZ_bg");
    }

    getBonus(event: any) {
        this.scriptTarget.audioManager.playButton();
        if (this.lockBtn) { return; }
        this.lockBtn = true;
        let node = event.target;
        let spine = node.children[0];
        let nMult = this.scriptTarget.rollData.arrDoubleResult[0].nMult;
        spine.getComponent(sp.Skeleton).setAnimation(0, nMult + "a", false);
        spine.getComponent(sp.Skeleton).addAnimation(0, nMult + "b", true);
        this.scriptTarget.audioManager.playEffec("gamerollsz");
    }

    closeMiniGame() {
        this.scriptTarget.audioManager.playButton();
        if (this.lockClose) { return; }
        this.lockClose = true;
        this.hideCB = () => {
            this.scriptTarget.rolling = false;
            this.scriptTarget.button_rollGame.getComponent(Button).interactable = true;
            this.scriptTarget.updateBtnMaterial(this.scriptTarget.button_rollGame)
            this.scriptTarget.label_roundScore.getComponent(Label).string = GameTool.formatString2Score(this.scriptTarget.rollData.arrDoubleResult[0].score);
            this.scriptTarget.sendAutoRoll();
            this.scriptTarget.audioManager.playBGM("game_bg");
        }
        this.hideAnim();
    }

}