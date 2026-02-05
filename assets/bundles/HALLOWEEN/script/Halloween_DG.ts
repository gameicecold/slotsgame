import { _decorator, Component, Node, Label, Font, UIOpacity, v2, v3, sp, tween, instantiate, Button, log } from 'cc';
import GameTool from '../../../Script/Game/GameTool';
import { Halloween } from './Halloween';
import { HalloweenEventManager } from './manager/HalloweenEventManager';
import { HALLOWEEN_GAME_EVENT } from './HalloweenGameProtocol';
const { ccclass, property } = _decorator;

@ccclass('HalloweenDG')
export class HalloweenDG extends Component {
    @property(Node)
    public layer_mult: Node = null;
    @property(Node)
    public layer_type1: Node = null;
    @property(Node)
    public layer_type2: Node = null;
    @property(Node)
    public bonus1: Node = null;
    @property(Node)
    public bonus2: Node = null;
    @property(Node)
    public spine_light: Node = null;
    @property(Label)
    public label_roundScore: Label = null;
    @property(Label)
    public label_playerScore: Label = null;
    @property(Label)
    public label_multScore: Label = null;
    @property(Font)
    public font2: Font = null;

    public showAnim = null;
    public hideAnim = null;
    public hideCB = null;

    initAnim() {
        let sprite_bg = this.node.getChildByPath("sprite_bg");
        let sprite_top = this.node.getChildByPath("sprite_top");
        let content_top = this.node.getChildByPath("content_top");
        let sprite_buttom = this.node.getChildByPath("sprite_buttom");
        let content_buttom = this.node.getChildByPath("content_buttom");
        let touchmask = this.node.getChildByPath("touchmask");
        sprite_bg.getComponent(UIOpacity).opacity = 0;
        sprite_top.position = v3(0, 436.5);
        content_top.position = v3(0, 100);
        sprite_buttom.position = v3(0, -482.5);
        content_buttom.position = v3(0, -200);
        touchmask.active = true;
        this.layer_type1.children.forEach(element => {
            element.getComponent(UIOpacity).opacity = 0;
            // element.children[0].getComponent(sp.Skeleton).setAnimation(0, "a1", true);
        });
        this.layer_type2.children.forEach(element => {
            element.getComponent(UIOpacity).opacity = 0;
            // element.children[0].getComponent(sp.Skeleton).setAnimation(0, "a1", true);
        });


        this.showAnim = () => {
            tween(sprite_bg.getComponent(UIOpacity)).by(0.2, { opacity: 191 }).start();
            tween(sprite_top).by(0.1, { position: v3(0, -105) }).by(0.1, { position: v3(0, 5) }).start();
            tween(content_top).by(0.2, { position: v3(0, -120) }).by(0.1, { position: v3(0, 20) }).start();
            tween(sprite_buttom).by(0.2, { position: v3(0, 205) }).by(0.1, { position: v3(0, -5) }).start();
            tween(content_buttom).by(0.2, { position: v3(0, 220) }).by(0.1, { position: v3(0, 20) }).start();
            tween(touchmask).delay(0.3).call(() => { touchmask.active = false; }).start();
            this.layer_type1.children.forEach(element => {
                tween(element.getComponent(UIOpacity)).delay(0.1).by(0.2, { opacity: 255 }).start();
            });
            this.layer_type2.children.forEach(element => {
                tween(element.getComponent(UIOpacity)).delay(0.1).by(0.2, { opacity: 255 }).start();
            });
        }
        this.hideAnim = () => {
            tween(sprite_bg.getComponent(UIOpacity)).by(0.2, { opacity: -191 }).start();
            tween(sprite_top).delay(0.1).by(0.1, { position: v3(0, 100) }).start();
            tween(content_top).by(0.2, { position: v3(0, 100) }).start();
            tween(sprite_buttom).delay(0.1).by(0.1, { position: v3(0, -200) }).start();
            tween(content_buttom).by(0.2, { position: v3(0, -200) }).start();

            this.layer_type1.children.forEach(element => {
                tween(element.getComponent(UIOpacity)).delay(0.1).by(0.2, { opacity: -255 }).start();
            });
            this.layer_type2.children.forEach(element => {
                tween(element.getComponent(UIOpacity)).delay(0.1).by(0.2, { opacity: -255 }).start();
            });
            tween(this.node).delay(0.3).call(() => {
                this.hideCB && this.hideCB();
                this.hideCB = null;
                this.node.active = false;
            }).start();
        }
    }

    public scriptTarget: Halloween = null;

    activeMiniGame(scriptTarget: Halloween) {
        this.unscheduleAllCallbacks();
        this.lockBtn = false;
        this.lockClose = false;
        
        this.initAnim();
        this.node.active = true;
        this.scriptTarget = scriptTarget;
        this.showAnim();
        this.refreshGame();
    }

    public lockBtn = false;
    public lockClose = false;
    public arr = []
    public data: any = null;

    refreshGame() {
        this.scriptTarget.audioManager.playBGM("dg_bg");
        this.lockBtn = false;
        this.bonus1.active = false;
        this.bonus2.active = false;
        this.lockClose = true;
        this.arr = [];
        this.data = this.scriptTarget.rollData.arrDoubleResult[this.scriptTarget.miniGameIndex];
        if (this.data.cbGameType == 5) {
            this.arr = ["X50", "X100", "X150", "X200", "BÔNUS"];
            this.layer_type1.active = true;
            this.layer_type2.active = false;

            this.layer_type1.children.forEach(element => {
                element.children[0].getComponent(sp.Skeleton).setAnimation(0, "a1", true);
            });

        } else if (this.data.cbGameType == 6) {
            this.arr = ["X250", "X500", "X750", "X1000", "X1500"];
            this.layer_type1.active = false;
            this.layer_type2.active = true;

            this.layer_type2.children.forEach(element => {
                element.children[0].getComponent(sp.Skeleton).setAnimation(0, "a1", true);
            });
        }
        for (let i = 0; i < this.layer_mult.children.length; i += 1) {
            this.layer_mult.children[i].getComponent(Label).string = this.arr[i];
        }
        this.label_multScore.string = "X" + this.scriptTarget.rollData.nDoubleScore / 100;
        this.label_roundScore.string = GameTool.formatString2Score(this.scriptTarget.rollData.llWinScore);
        this.label_roundScore["_realString"] = Number(this.scriptTarget.rollData.llWinScore);
        this.label_playerScore.string = this.scriptTarget.label_playerScore.getComponent(Label).string;
        this.layer_type1.children.forEach(element => {
            let waitDestroy = element.getChildByName("waitDestroy");
            waitDestroy && waitDestroy.destroy();
        });
        this.layer_type2.children.forEach(element => {
            let waitDestroy = element.getChildByName("waitDestroy");
            waitDestroy && waitDestroy.destroy();
        });
    }

    getBonus(event: any) {
        this.scriptTarget.audioManager.playButton();
        log("[getBonus] this.lockBtn", this.lockBtn)
        if (this.lockBtn) { return; }
        this.lockBtn = true;
        let node = event.target;
        if (this.data.nMult > 0) {
            this.bonus1.getComponent(UIOpacity).opacity = 0;
            this.bonus1.active = true;
            this.bonus1.parent = node;
            // this.bonus1.y = 280;
            this.bonus1.position = v3(this.bonus1.position.x, 280)
            this.bonus1.getComponent(Label).string = "X" + this.data.nMult;
            this.scheduleOnce(() => {
                this.spine_light.getComponent(sp.Skeleton).setAnimation(0, "a1", false);
                let dt = this.data.score / 20;
                this.schedule(() => {
                    this.label_roundScore["_realString"] = parseFloat(this.label_roundScore["_realString"]) + dt;
                    this.label_roundScore.string = parseFloat((Number(this.label_roundScore["_realString"]) / 100).toFixed(2)) + "";
                }, 0.025, 19);
                this.scheduleOnce(()=>{
                    HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE1)
                }, 0.025*20)

                tween(this.bonus1.getComponent(UIOpacity))
                    .to(0.3, { opacity: 255 })
                    .call(() => {
                        this.showOther(1, node);
                    })
                    .delay(1)
                    .call(() => {
                        this.lockClose = false;
                    })
                    .start();
            }, 0.8)
        } else if (this.data.cbTrigger == 6) {
            this.bonus2.getComponent(UIOpacity).opacity = 0;
            this.bonus2.active = true;
            this.bonus2.parent = node;
            // this.bonus2.y = 260;
            this.bonus2.position = v3(this.bonus2.position.x, 260)
            this.bonus2.getComponent(sp.Skeleton).setAnimation(0, "a3", false);
            this.scriptTarget.miniGameIndex += 1;
            this.scheduleOnce(() => {
                this.label_roundScore.string = GameTool.formatString2Score(this.data.score + this.label_roundScore["_realString"]);
                HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE1)
                tween(this.bonus2)
                    .to(0.1, { scale: v3(1.2, 1.2, 1.2) })
                    .to(0.1, { scale: v3(1, 1, 1) })
                    .call(() => {
                        this.showOther(2, node);
                    })
                    .delay(1)
                    .call(() => {
                        this.refreshGame();
                    })
                    .start();

                tween(this.bonus2.getComponent(UIOpacity))
                    .to(.1, { opacity: 255 })
                    .start()

            }, 0.6)
        }
        node.children[0].getComponent(sp.Skeleton).setAnimation(0, "a2", false);
    }

    showOther(type: any, parent: Node) {
        let bonus = "bonus" + type;
        let i = this.arr.indexOf(type == 1 ? "X" + this.data.nMult : "BÔNUS");
        this.arr.splice(i, 1);
        this.arr.sort(function () {
            return 0.5 - Math.random();
        });
        let types = parent.parent;
        for (let i = 0, j = 0; i < types.children.length; i += 1) {
            let parent = types.children[i];
            let bool = parent.getChildByName(bonus);
            if (!bool) {
                let shower = this.arr[j];
                let node = instantiate(shower == "BÔNUS" ? this.bonus2 : this.bonus1);
                node.parent = parent;
                let posY = shower == "BÔNUS" ? 260 : 280;
                // node.y = shower == "BÔNUS" ? 260 : 280;
                node.position = v3(node.position.x, posY)
                node.name = "waitDestroy";
                node.active = true;
                node.getComponent(UIOpacity).opacity = 0;
                if (shower == "BÔNUS") {
                    node.getComponent(sp.Skeleton).setAnimation(0, "a4", false);
                } else {
                    node.getComponent(Label).font = this.font2;
                    node.getComponent(Label).string = shower;
                }
                tween(node.getComponent(UIOpacity))
                    .to(0.3, { opacity: 255 })
                    .start();
                j += 1;
            }
        }
    }

    closeMiniGame() {
        log("[closeMiniGame] this.lockClose", this.lockClose)
        if (this.lockClose) {
            log("[closeMiniGame] already close")
            return;
        }
        this.lockClose = true;
        this.hideCB = () => {
            log("[closeMiniGame] hideCB")
            this.scriptTarget.rolling = false;
            this.scriptTarget.button_rollGame.getComponent(Button).interactable = true;
            this.scriptTarget.updateBtnMaterial(this.scriptTarget.button_rollGame)
            this.scriptTarget.label_roundScore.getComponent(Label).string = GameTool.formatString2Score(this.scriptTarget.rollData.llWinScore + this.data.score);
            this.scriptTarget.sendAutoRoll();
            this.scriptTarget.audioManager.playBGM("game_bg");
        }
        this.hideAnim();
    }

}