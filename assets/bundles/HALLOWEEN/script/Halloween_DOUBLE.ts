import { _decorator, Component, Node, Label, UIOpacity, v3, tween, sp, Sprite, Button } from 'cc';
import { Halloween } from './Halloween';
import GameTool from '../../../Script/Game/GameTool';
import { CMD_HW_Double } from './HalloweenGameProtocol';
const { ccclass, property } = _decorator;

@ccclass('HalloweenDOUBLE')
export class HalloweenDOUBLE extends Component {
    @property(Node)
    public content: Node = null;
    @property(Label)
    public endScore: Label = null;


    public showAnim = null;
    public hideAnim = null;

    public hideCB = null;

    initAnim() {
        let sprite_bg = this.node.getChildByPath("sprite_bg");
        let sprite_top = this.node.getChildByPath("sprite_top");
        let content_top = this.node.getChildByPath("content_top");
        let sprite_title1 = this.node.getChildByPath("sprite_title1");
        let sprite_title2 = this.node.getChildByPath("sprite_title2");
        let touchmask = this.node.getChildByPath("touchmask");
        sprite_bg.getComponent(UIOpacity).opacity = 0;
        sprite_top.position = v3(0, 436.5);
        content_top.position = v3(0, 100);
        sprite_title1.getComponent(UIOpacity).opacity = 0;
        sprite_title2.position = v3(0, -380);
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
        })
        this.showAnim = () => {
            tween(sprite_bg.getComponent(UIOpacity)).by(0.2, { opacity: 191 }).start();
            tween(sprite_top).by(0.1, { position: v3(0, -105) }).by(0.1, { position: v3(0, 5) }).start();
            tween(content_top).by(0.2, { position: v3(0, -120) }).by(0.1, { position: v3(0, 20) }).start();
            tween(sprite_title1.getComponent(UIOpacity)).delay(0.1).by(0.2, { opacity: 255 }).start();
            tween(sprite_title2).by(0.2, { position: v3(0, 320) }).by(0.1, { position: v3(0, -20) }).start();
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
            tween(content_top).by(0.2, { position: v3(0, -200) }).start();
            tween(sprite_title1.getComponent(UIOpacity)).by(0.2, { opacity: -255 }).start();
            tween(sprite_title2).by(0.2, { position: v3(0, -300) }).start();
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
    public lockClose = false;

    initData() {
        this.initDatas = true;
        this.content.children.forEach(node => {
            node.on(Node.EventType.TOUCH_END, (event) => {
                this.scriptTarget.audioManager.playButton();
                if (this.lockContent || event.target["_isClick"]) { return; }
                this.lockClose = true;
                this.clickContent(event.target);
            });
        });
    }

    refreshMiniGame() {
        this.scriptTarget.audioManager.playBGM("double_bg");
        this.lockClose = false;
        this.lockContent = false;
        this.endScore.string = GameTool.formatString2Score(this.scriptTarget.rollData.llWinScore);
        this.node.getChildByPath("content_top/sprite_scoreBox/label_playerScore").getComponent(Label).string = this.scriptTarget.label_playerScore.getComponent(Label).string;;
        this.content.children.forEach((node) => {
            node["_isClick"] = false;
            node.children[0].getComponent(sp.Skeleton).setAnimation(0, "0", true);
        })
    }

    public saveParent: Node = null;
    clickContent(node: Node) {
        this.saveParent = node;
        this.lockContent = true;
        this.scriptTarget.sendDouble();
    }

    refreshContent(data: CMD_HW_Double) {
        this.saveParent["_isClick"] = true;
        let sp1 = this.saveParent.children[0].getComponent(sp.Skeleton);
        if (data.result.nMult > 0) {
            sp1.setAnimation(0, "1a", false);
            sp1.addAnimation(0, "1b", false);
            this.scheduleOnce(() => {
                this.lockClose = false;
                this.lockContent = false;
                this.endScore.string = GameTool.formatString2Score(data.result.score);

                // this.node.getChildByPath("content_top/sprite_scoreBox/label_playerScore").getComponent(Label).string = Number(data.TotalScore).toFixed(2)
                // this.scriptTarget.refreshPlayerScore(data.TotalScore);
            }, 0.7);
            this.scriptTarget.audioManager.playEffec("fcm_double");
            this.scriptTarget.button_rollGame.getComponent(Sprite).spriteFrame = this.scriptTarget.buttonSprite[3];
        } else if (data.result.cbEnd) {
            sp1.setAnimation(0, "3a", false);
            sp1.addAnimation(0, "3b", false);
            this.scheduleOnce(() => {
                this.lockContent = true;
                this.lockClose = false;
                this.endScore.string = "0";
            }, 0.7);
            this.scriptTarget.audioManager.playEffec("fcm_fail");
            this.scriptTarget.button_rollGame.getComponent(Sprite).spriteFrame = this.scriptTarget.buttonSprite[2];
        }
    }

    checkAllDouble() {
        for (let i = 0; i < this.content.children.length; i += 1) {
            if (this.content.children[0]["_isClick"] == false) {
                return true;
            }
        }
        return false;
    }

    closeMiniGame() {
        if (this.lockClose && this.checkAllDouble()) { return; }
        this.lockClose = true;
        this.hideCB = () => {
            this.scriptTarget.rolling = false;
            this.scriptTarget.button_rollGame.getComponent(Button).interactable = true;
            this.scriptTarget.updateBtnMaterial(this.scriptTarget.button_rollGame)
            this.scriptTarget.label_roundScore.getComponent(Label).string = this.endScore.string;
            this.scriptTarget.button_doubleGame.active = false;
            this.scriptTarget.label_linhaDobra.active = false;
            this.scriptTarget.label_pressJoga.active = true;
            this.scriptTarget.sendAutoRoll();
            this.scriptTarget.audioManager.playBGM("game_bg");
        }
        this.hideAnim();
    }

}