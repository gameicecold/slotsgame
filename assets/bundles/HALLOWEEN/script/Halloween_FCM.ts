import { _decorator, Component, Node, Label, Font, v3, UIOpacity, tween, sp, log, Button, Sprite } from 'cc';
import { Halloween } from './Halloween';
import GameTool from '../../../Script/Game/GameTool';
import { HalloweenEventManager } from './manager/HalloweenEventManager';
import { HALLOWEEN_GAME_EVENT } from './HalloweenGameProtocol';
const { ccclass, property } = _decorator;

@ccclass('HalloweenFCM')
export class HalloweenFCM extends Component {
    @property(Node)
    public content: Node = null;
    @property(Node)
    public item: Node = null;
    @property(Node)
    public coin: Node = null;
    @property(Node)
    public fail: Node = null;
    @property(Node)
    public finished: Node = null;
    @property(Label)
    public roundScore: Label = null;
    @property(Label)
    public endScore: Label = null;
    @property(Label)
    public label_bonus: Label = null;
    @property(Label)
    public label_playerScore: Label = null;
    @property(Node)
    public spine_light: Node = null;
    @property(Font)
    public labelFont: Font = null;
    @property(Node)
    public button_close: Node = null;

    public showAnim = null;
    public hideAnim = null;
    public hideCB = null;

    initAnim() {
        let sprite_bg = this.node.getChildByPath("sprite_bg");
        let sprite_top = this.node.getChildByPath("sprite_top");
        let content_top = this.node.getChildByPath("content_top");
        let sprite_title1 = this.node.getChildByPath("sprite_title1");
        let touchmask = this.node.getChildByPath("touchmask");
        sprite_bg.getComponent(UIOpacity).opacity = 0;
        sprite_top.position = v3(0, 436.5);
        content_top.position = v3(0, 100);
        sprite_title1.getComponent(UIOpacity).opacity = 0;
        touchmask.active = true;
        let index = 0;
        let offsetArr = [-200, -300, 300, 200];
        let originalPosX = [-409.5, -136.5, 136.5, 409.5]
        this.content.children.forEach((node) => {
            if (index == offsetArr.length) { index = 0; }
            let offset = offsetArr[index];
            let PosX = originalPosX[index];
            // node.x = offset + PosX;
            node.position = v3(offset + PosX, node.position.y)
            index += 1;
            let label = node.getChildByName("label_mult");
            if (label) {
                label.destroy();
            }
        })
        this.showAnim = () => {
            tween(sprite_bg.getComponent(UIOpacity)).by(0.2, { opacity: 191 }).start();
            tween(sprite_top).by(0.1, { position: v3(0, -105) }).by(0.1, { position: v3(0, 5) }).start();
            tween(content_top).by(0.2, { position: v3(0, -120) }).by(0.1, { position: v3(0, 20) }).start();
            tween(sprite_title1.getComponent(UIOpacity)).delay(0.1).by(0.2, { opacity: 255 }).start();
            tween(touchmask).delay(0.3).call(() => { touchmask.active = false; }).start();
            let idx = 0;
            this.content.children.forEach((node) => {
                if (idx == 4) { idx = 0; }
                if (idx == 0) {
                    tween(node).delay(0.1).by(0.2, { position: v3(200, 0) }).start();
                } else if (idx == 1) {
                    tween(node).by(0.2, { position: v3(320, 0) }).by(0.1, { position: v3(-20, 0) }).start();
                } else if (idx == 2) {
                    tween(node).by(0.2, { position: v3(-320, 0) }).by(0.1, { position: v3(20, 0) }).start();
                } else if (idx == 3) {
                    tween(node).delay(0.1).by(0.2, { position: v3(-200, 0) }).start();
                }
                idx += 1;
            })
        }
        this.hideAnim = () => {
            tween(sprite_bg.getComponent(UIOpacity)).delay(0.1).by(0.2, { opacity: -191 }).start();
            tween(sprite_top).delay(0.1).by(0.1, { position: v3(0, 100) }).start();
            tween(content_top).by(0.2, { position: v3(0, 200) }).start();
            tween(sprite_title1.getComponent(UIOpacity)).by(0.2, { opacity: -255 }).start();
            tween(this.node).delay(0.3).call(() => {
                this.hideCB && this.hideCB();
                this.hideCB = null;
                this.node.active = false;
            }).start();
            let idx = 0;
            this.content.children.forEach((node) => {
                if (idx == 4) { idx = 0; }
                if (idx == 0) {
                    tween(node).by(0.2, { position: v3(-200, 0) }).start();
                } else if (idx == 1) {
                    tween(node).delay(0.1).by(0.1, { position: v3(-100, 0) }).start();
                } else if (idx == 2) {
                    tween(node).delay(0.1).by(0.1, { position: v3(100, 0) }).start();
                } else if (idx == 3) {
                    tween(node).by(0.2, { position: v3(200, 0) }).start();
                }
                idx += 1;
            })
        }
    }

    public scriptTarget: Halloween = null;
    public initDatas = false;

    activeMiniGame(scriptTarget: Halloween) {
        this.scriptTarget = scriptTarget;
        if (!this.initDatas) {
            this.initData();
        }
        this.unscheduleAllCallbacks();
        this.initAnim();
        this.activeAnim();
        this.refreshMiniGame();
    }

    activeAnim() {
        this.node.active = true;
        this.showAnim();
    }

    public lockContent = false;
    initData() {
        this.initDatas = true;
        this.content.children.forEach(node => {
            node.on(Node.EventType.TOUCH_END, (event) => {
                this.scriptTarget.audioManager.playButton();
                if (this.lockContent || event.target["_isClick"]) { return; }
                this.clickContent(event.target);
            });
        });
    }

    public lockClose = false;
    refreshMiniGame() {
        this.scriptTarget.audioManager.playBGM("FCMSZ_bg");
        this.lockClose = true;
        this.lockContent = false;
        this.button_close.active = false;
        this.roundScore.string = GameTool.formatString2Score(this.scriptTarget.rollData.llWinScore);
        this.roundScore["_realString"] = this.scriptTarget.rollData.llWinScore;
        this.label_bonus.string = "X" + this.scriptTarget.rollData.nDoubleScore / 100;
        this.label_playerScore.string = this.scriptTarget.label_playerScore.getComponent(Label).string;
        this.content.children.forEach(node => {
            node["_isClick"] = false;
            node.children[0].getComponent(sp.Skeleton).setAnimation(0, "0", true);
        });
    }

    clickContent(node: any) {
        node["_isClick"] = true;
        let data = this.scriptTarget.rollData.arrDoubleResult[this.scriptTarget.miniGameIndex];
        log("[clickContent] data", JSON.stringify(data));
        let sp1 = node.children[0].getComponent(sp.Skeleton);
        this.lockContent = true;
        if (data.nMult > 0) {
            let label_mult = new Node();
            let label = label_mult.addComponent(Label);
            label_mult.name = "label_mult";
            label_mult.parent = node;
            label_mult.position = v3(0, 0);
            label_mult.active = true;
            label_mult.addComponent(UIOpacity).opacity = 0;
            // label_mult.getComponent(UIOpacity).opacity = 0;
            label.font = this.labelFont;
            label.fontSize = 32;
            label.string = GameTool.formatString2Score(data.score);
            tween(label.node)
                .delay(0.3)
                .to(0.1, { scale: v3(1.2, 1.2, 1.2) })
                .to(0.1, { scale: v3(1, 1, 1) })
                .start();

            tween(label.node.getComponent(UIOpacity))
                .delay(.3)
                .to(.1, { opacity: 255 })
                .start()

            sp1.setAnimation(0, "2a", false);
            sp1.addAnimation(0, "2b", false);
            this.scheduleOnce(() => {
                this.lockContent = false;
                this.refreshRoundScore(data);
            }, 0.7);
            this.scriptTarget.audioManager.playEffec("fcm_coin");
        } else if (data.cbEnd) {
            sp1.setAnimation(0, "3a", false);
            sp1.addAnimation(0, "3b", false);
            this.scheduleOnce(() => {
                this.finishedMiniGame();
            }, 0.7);
            this.scriptTarget.audioManager.playEffec("fcm_fail");
        }
        this.scriptTarget.miniGameIndex += 1;
    }

    refreshRoundScore(data: any) {
        this.spine_light.getComponent(sp.Skeleton).setAnimation(0, "a1", false);
        let dt = parseFloat(data.score) / 20;
        this.schedule(() => {
            this.roundScore["_realString"] = Number(this.roundScore["_realString"]) + dt;
            this.roundScore.string = Number(this.roundScore["_realString"] / 100).toFixed(2);
        }, 0.025, 19);

        // let retScore = Number(GameTool.formatString2Score(data.score)) + Number(this.roundScore["_realString"])/100 + Number(this.label_playerScore.string);
        // this.scheduleOnce(()=>{
        //     this.label_playerScore.string = retScore.toFixed(2)
        // }, 0.025*20)
    }

    finishedMiniGame() {
        if (this.roundScore["_realString"] - this.scriptTarget.rollData.llWinScore > 0) {
            this.finished.active = true;
            this.endScore.string = this.roundScore.string;
            this.finished.setScale(v3(0, 0, 0));
            tween(this.finished)
                .to(0.15, { scale: v3(1, 1, 1) }, { easing: 'backOut' })
                .call(() => {
                    this.lockClose = false;
                    this.button_close.active = true;
                    // update score
                    HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE1)
                })
                .start();
        } else {
            this.lockClose = false;
            this.button_close.active = true;

            if(this.scriptTarget.rollData.llWinScore <= 0){
                this.scriptTarget.button_doubleGame.active = false;
                this.scriptTarget.button_rollGame.getComponent(Sprite).spriteFrame = this.scriptTarget.buttonSprite[2];
            }
        }
    }

    closeMiniGame() {
        if (this.lockClose) { return; }
        this.lockClose = true;
        this.hideCB = () => {
            this.scriptTarget.rolling = false;
            this.scriptTarget.button_rollGame.getComponent(Button).interactable = true;
            this.scriptTarget.rolling = false;
            // this.scriptTarget.button_rollGame.getComponent(Button).interactable = true;
            this.scriptTarget.updateBtnMaterial(this.scriptTarget.button_rollGame)
            this.finished.active = false;
            this.scriptTarget.label_roundScore.getComponent(Label).string = this.roundScore.string;
            this.scriptTarget.sendAutoRoll();
            this.scriptTarget.audioManager.playBGM("game_bg");
        }
        this.hideAnim();
    }

}