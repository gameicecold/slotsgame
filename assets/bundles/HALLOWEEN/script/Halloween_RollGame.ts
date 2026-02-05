import { _decorator, Component, Node, Label, Button, tween, UIOpacity, v3, log } from 'cc';
import { Halloween } from './Halloween';
import GameTool from '../../../Script/Game/GameTool';
import { HALLOWEEN_GAME_EVENT } from './HalloweenGameProtocol';
import { HalloweenEventManager } from './manager/HalloweenEventManager';
import { GlobalUserItem } from 'db://assets/Script/Model/GlobalUserItem';
const { ccclass, property } = _decorator;

@ccclass('HalloweenRollGame')
export class HalloweenRollGame extends Component {
    @property(Node)
    public rollNode: Node = null;
    @property(Label)
    public score: Label = null;
    @property(Button)
    public stopBtn: Button = null;
    @property(Node)
    public closeBtns: Node = null;
    @property(Node)
    public light1: Node = null;
    @property(Node)
    public light2: Node = null;

    public _ID = 0;
    start() {
        this._ID = 0;
        this.schedule(() => {
            this.light1.active = this._ID % 2 == 0;
            this.light2.active = this._ID % 2 == 1;
            this._ID += 1;
        }, 1);
    }

    public showAnim = null;
    public hideAnim = null;
    public hideCB = null;

    initAnim() {
        let sprite_bg = this.node.getChildByPath("sprite_bg");
        let sprite_top = this.node.getChildByPath("sprite_top");
        let sprite_Halloween = this.node.getChildByPath("sprite_titile");
        let cotent_left = this.node.getChildByPath("cotent_left");
        let cotent_right = this.node.getChildByPath("cotent_right");
        let touchmask = this.node.getChildByPath("touchmask");
        sprite_bg.getComponent(UIOpacity).opacity = 0;
        sprite_top.position = v3(0, 413.5);
        sprite_Halloween.position = v3(0, 414.5);
        cotent_left.position = v3(-600, 0);
        cotent_right.position = v3(400, 0);
        touchmask.active = true;
        this.showAnim = () => {
            tween(sprite_bg.getComponent(UIOpacity)).by(0.2, { opacity: 191 }).start();
            tween(sprite_top).by(0.1, { position: v3(0, -105) }).by(0.1, { position: v3(0, 5) }).start();
            tween(sprite_Halloween).by(0.2, { position: v3(0, -120) }).by(0.1, { position: v3(0, 20) }).start();
            tween(cotent_left).delay(0.1).by(0.2, { position: v3(620, 0) }).by(0.1, { position: v3(-20, 0) }).start();
            tween(cotent_right).delay(0.1).by(0.2, { position: v3(-420, 0) }).by(0.1, { position: v3(-20, 0) }).start();
            tween(touchmask).delay(0.4).call(() => { touchmask.active = false; }).start();
        }
        this.hideAnim = () => {
            tween(sprite_bg.getComponent(UIOpacity)).by(0.2, { opacity: -191 }).start();
            tween(sprite_top).delay(0.1).by(0.1, { position: v3(0, 100) }).start();
            tween(sprite_Halloween).by(0.2, { position: v3(0, 100) }).start();
            tween(cotent_left).by(0.2, { position: v3(-600, 0) }).start();
            tween(cotent_right).by(0.2, { position: v3(400, 0) }).start();
            tween(this.node).delay(0.3).call(() => {
                this.hideCB && this.hideCB();
                this.hideCB = null;
                this.node.active = false;
            }).start();
        }
    }

    public scriptTarget: Halloween = null;
    public rolling = false;
    public lockClose = false;

    activeMiniGame(scriptTarget: Halloween) {
        this.unscheduleAllCallbacks();
        this.scriptTarget = scriptTarget;
        this.initAnim();
        this.rolling = true;
        this.lockClose = true;
        this.closeBtns.active = false;
        this.stopBtn.interactable = true;
        this.score["_realString"] = Number(scriptTarget.rollData.llWinScore);
        this.score.string = GlobalUserItem.getCurrentTagStr()+":" + GameTool.formatString2Score(this.score["_realString"]);
        this.node.active = true;
        this.showAnim();
        this.setData(scriptTarget.rollData.arrDoubleResult[0].nMult);
        this.scriptTarget.audioManager.playBGM("roll_bg");
    }

    public nMult: any = null;
    public rotate2 = 0;

    setData(nMult: any) {
        log("[setData] nMult", nMult)
        this.nMult = nMult;
        this.rolling = true;
        let rotate1 = 360 / 12 * nMult;
        this.rotate2 = (rotate1 - 25) + Math.random() * (20);
    }

    stopRotate() {
        this.scriptTarget.audioManager.playButton();
        this.rolling = false;
        this.stopBtn.interactable = false;
        let rotate3 = this.rotate2 + (360 - (this.rollNode.angle % 360));
        log("[stopRotate] rotate3", rotate3, this.rollNode.angle,)
        tween(this.rollNode)
            .to(2, { angle: (rotate3 + this.rollNode.angle) })
            .call(() => {
                this.closeBtns.active = true;
                this.lockClose = false;
                this.score.string = "R$:" + GameTool.formatString2Score(0);
                let dt = (this.scriptTarget.rollData.arrDoubleResult[0].score - this.score["_realString"]) / 20;
                this.schedule(() => {
                    this.score["_realString"] = this.score["_realString"] + dt;
                    log("[stopRotate] ret", (this.score["_realString"] / 100).toFixed(2));
                    this.score.string = (this.score["_realString"] / 100).toFixed(2);
                }, 0.025, 19);

                this.scheduleOnce(()=>{
                    HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE1)
                }, 0.025*20)
            })
            .start();
    }

    closeMiniGame() {
        this.scriptTarget.audioManager.playButton();
        if (this.lockClose) { return; }
        this.lockClose = true;
        this.hideCB = () => {
            this.scriptTarget.rolling = false;
            this.scriptTarget.button_rollGame.getComponent(Button).interactable = true;
            this.scriptTarget.updateBtnMaterial(this.scriptTarget.button_rollGame)
            this.rolling = false;
            this.scriptTarget.label_roundScore.getComponent(Label).string = GameTool.formatString2Score(this.scriptTarget.rollData.arrDoubleResult[0].score);
            this.scriptTarget.sendAutoRoll();
            this.scriptTarget.audioManager.playBGM("game_bg");
        }
        this.hideAnim();
    }

    update(dt: any) {
        if (this.rolling) {
            this.rollNode.angle -= 15;
        }
    }

}