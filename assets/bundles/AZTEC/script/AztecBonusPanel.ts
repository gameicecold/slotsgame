import { _decorator, Button, Component, Label, log, Node, tween, Tween, UITransform, v3, Animation, instantiate, UIOpacity } from 'cc';
import SceneManager from '../../../Script/Model/SceneManager';
import GameTool from '../../../Script/Game/GameTool';
const { ccclass } = _decorator;

@ccclass('AztecBonusPanel')
export class AztecBonusPanel extends Component {

    public btnStart: Node = null;
    public bonusNumLabel: Node = null

    public winScoreLabel: Node = null
    public spinLevels: Array<Node> = [];
    public levelIcons: Array<Node> = [];
    public spinLight: Array<Node> = [];
    public winScoreAniPos = []
    public spinNumAni: Node = null;
    public spinScoreAni: Node = null;

    public lastBonusLevel = 0;
    public bonusLevel = 0;
    public bonusNum = 0;
    public bonusType = 0;
    public addBonusNum = 0;
    public winScore = 0;
    public intervalAngle = 0;
    public needAddScore = 0;
    public bonusPrizeLevel1 = [];
    public bonusPrizeLevel2 = [];
    public bonusPrizeLevel3 = [];

    onLoad() {
        var mask = this.node.getChildByName("mask");
        this.btnStart = this.node.getChildByPath("mask/spinBg/btnStart");
        this.bonusNumLabel = this.node.getChildByPath("mask/spinNumNode/spinsLeft");
        this.winScoreLabel = this.node.getChildByPath("mask/spinScoreNode/score");
        this.spinLevels = [];
        this.levelIcons = [];
        this.spinLight = [];
        for (let i = 0; i < 3; i++) {
            this.spinLevels[i] = this.node.getChildByPath("mask/spinBg/spinLevel" + (i + 1));
            this.levelIcons[i] = this.node.getChildByPath("mask/spinLevelNode/levelIcon" + (i + 1));
            this.spinLight[i] = this.node.getChildByPath("mask/spinBg/lightNode" + (i + 1));
        }
        this.winScoreAniPos = [];
        for (let i = 0; i < 2; i++) {
            if (i == 0) {
                this.spinNumAni = this.node.getChildByPath("mask/spinNumNode/rectAni");
                let vPos1 = v3(this.spinNumAni.getParent().getComponent(UITransform).convertToWorldSpaceAR(this.spinNumAni.position))
                this.winScoreAniPos[i] = this.node.getComponent(UITransform).convertToNodeSpaceAR(vPos1);

                // tween(this.spinNumAni)
                // .delay(1/60)
                // .call(()=>{

                // })
                // .start()
            } else {
                this.spinScoreAni = this.node.getChildByPath("mask/spinScoreNode/rectAni");
                let vPos = v3(this.spinScoreAni.getParent().getComponent(UITransform).convertToWorldSpaceAR(this.spinScoreAni.position))
                this.winScoreAniPos[i] = this.node.getComponent(UITransform).convertToNodeSpaceAR(vPos);
            }
        }
        this.lastBonusLevel = 0;
        this.bonusLevel = 0;
        this.bonusNum = 0;
        this.bonusType = 0;
        this.addBonusNum = 0;
        this.winScore = 0;
        this.intervalAngle = 0;
        this.needAddScore = 0;
        this.bonusPrizeLevel1 = [];
        this.bonusPrizeLevel2 = [];
        this.bonusPrizeLevel3 = [];
        var data = SceneManager.getInstance().currGameSceneScript.getGameComponent().getGameConfig();
        this.bonusPrizeLevel1 = data.nBonusLevel1;
        this.bonusPrizeLevel2 = data.nBonusLevel2;
        this.bonusPrizeLevel3 = data.nBonusLevel3;
        log("onLoad----------------------")
    }

    start() {
        log("start----------------------")
    }

    updateLabel(isUpdataScore: any) {
        log("[updateLabel] isUpdataScore", isUpdataScore)
        for (let i = 0; i < 3; i++) {
            this.spinLevels[i].getChildByName("mask").active = this.bonusLevel != i;
            this.levelIcons[i].getChildByName("shadow").active = this.bonusLevel != i;
        }
        if (this.bonusLevel - this.lastBonusLevel > 0) {
            SceneManager.getInstance().currGameSceneScript.getGameComponent().playEffect("particlesrain");
        }
        this.bonusNumLabel.getComponent(Label).string = this.bonusNum + "";
        if (isUpdataScore) {
            this.winScoreLabel.getComponent(Label).string = GameTool.formatString2Score(this.winScore);
        }
    }

    getBtnInteractable(btn: Node) {
        if (btn && btn.getComponent(Button)) {
            return btn.getComponent(Button).interactable
        }
        return false
    }

    onClickStart(event) {
        log("[onClickStart]")
        if (!this.getBtnInteractable(event.target)) {
            log("[onClickStart] limit")
            return
        }
        SceneManager.getInstance().currGameSceneScript.getGameComponent().playEffect("bonus_spinbtn");
        this.btnStart.getComponent(Button).interactable = false;
        SceneManager.getInstance().currGameSceneScript.getGameComponent().onStartRoll(true);
        this.bonusNumLabel.getComponent(Label).string = this.bonusNum - 1 + "";
        for (let i = 0; i < this.spinLight.length; i++) {
            this.spinLight[i].active = false;
        }
        this.btnStart.getChildByName("ani").getComponent(Animation).play("btnStartAni");
    }

    setStartData(data: any) {
        log("[setStartData] data", JSON.stringify(data))
        this.lastBonusLevel = this.bonusLevel;
        this.bonusLevel = data.m_bonus_level;
        this.bonusNum = data.m_bonus_num;
        this.bonusType = 0;
        this.addBonusNum = 0;
        this.winScore = data.m_bonus_prize ?? 0;
        this.updateLabel(true);
    }

    setRollDatas(data: any) {
        if (!this.node.active) return;
        this.bonusType = data.m_bonusType ?? 0;
        this.bonusNum = data.m_bonus_num ?? 0;
        this.addBonusNum = data.m_bonusAddNum ?? 0;
        if (data.m_bonus_prize) {
            this.winScore = data.m_bonus_prize;
        } else {
            this.winScore += data.m_lottery_size ?? 0;
        }
        this.needAddScore = data.m_lottery_size ?? 0;
        log("[setRollDatas] data", JSON.stringify(data))
        this.wheelRoll();
        this.lastBonusLevel = this.bonusLevel;
        this.bonusLevel = data.m_bonus_level ?? 0;
    }

    wheelRoll() {
        let angleByBonusLevel = 0;
        if (this.spinLevels[this.bonusLevel].angle == 0) {
            this.intervalAngle = 0;
        }
        let accelerateDuration = 2;
        let accelerateAngle = 720 - this.intervalAngle;
        let rotateDuration = 1;
        let rotateAngle = 2160;
        let decelerateDuration = 2;
        let decelerateAngle = 720;
        if (this.bonusLevel == 0) {
            angleByBonusLevel = 26;
            this.intervalAngle = (this.bonusType + 0.5) * angleByBonusLevel - this.bonusType * 0.3;
        } else if (this.bonusLevel == 1) {
            angleByBonusLevel = 36;
            this.intervalAngle = (this.bonusType + 0.5) * angleByBonusLevel;
        } else if (this.bonusLevel == 2) {
            angleByBonusLevel = 60;
            this.intervalAngle = (this.bonusType) * angleByBonusLevel;
        }
        // this.intervalAngle = this.intervalAngle*-1;
        log("[wheelRoll] this.bonusType = " + this.bonusType + ", this.spinLevels[0].angle = " + this.spinLevels[0].angle + ", this.intervalAngle = " + this.intervalAngle + ", accelerateAngle = " + accelerateAngle);
        // let actions = [];
        // let accelerateAction = rotateBy(accelerateDuration, accelerateAngle).easing(easeQuadraticActionIn(100));
        // actions.push(accelerateAction);
        // let rotateAction = rotateBy(rotateDuration, rotateAngle);
        // actions.push(rotateAction);
        // let decelerateAction = rotateBy(decelerateDuration, decelerateAngle + this.intervalAngle).easing(easeQuadraticActionOut(100));
        // actions.push(decelerateAction);
        // actions.push(callFunc(() => {
        //     this.wheelRollEnd();
        // }));
        // let sequenceAction = sequence(actions);
        // this.spinLevels[this.bonusLevel].runAction(sequenceAction);
        
        tween(this.spinLevels[this.bonusLevel])
            .by(accelerateDuration, { angle: accelerateAngle*-1 }, { easing: 'quadIn' })
            .by(rotateDuration, { angle: rotateAngle*-1 })
            .by(decelerateDuration, { angle: (decelerateAngle + this.intervalAngle)*-1 }, { easing: 'quadOut' })
            .call(() => {
                log("[finishiAngle] this.spinLevels[this.bonusLevel]", this.spinLevels[this.bonusLevel].angle)
                this.wheelRollEnd();
            })
            .start()

    }

    wheelRollEnd() {
        this.spinLight[this.lastBonusLevel].active = true;
        let light = this.spinLight[this.lastBonusLevel].getChildByName("light");
        // light.stopAllActions();
        Tween.stopAllByTarget(light)
        tween(light.getComponent(UIOpacity))
            .delay(0.5)
            .sequence(
                tween().to(0.5, { opacity: 0 }),
                tween().delay(0.5),
                tween().to(0.5, { opacity: 255 })
            )
        .repeatForever()
        .start();

        let particle = instantiate(light);
        particle.parent = this.node;
        particle.getComponent(UIOpacity).opacity = 255;
        particle.active = true;
        let worldPos = light.getParent().getComponent(UITransform).convertToWorldSpaceAR(light.getPosition());
        particle.position = v3(this.node.getComponent(UITransform).convertToNodeSpaceAR(worldPos))
        var prizeId = 0;
        if (this.lastBonusLevel == 0) {
            prizeId = this.bonusPrizeLevel1[this.bonusType];
        } else if (this.lastBonusLevel == 1) {
            prizeId = this.bonusPrizeLevel2[this.bonusType];
        } else if (this.lastBonusLevel == 2) {
            prizeId = this.bonusPrizeLevel3[this.bonusType];
        }
        let targetPos = prizeId / 1000 > 1 ? this.winScoreAniPos[1] : this.winScoreAniPos[0];
        tween(particle)
            .hide()
            .delay(1)
            .show()
            .call(() => {
                SceneManager.getInstance().currGameSceneScript.getGameComponent().playEffect("winningcounter");
            })
            .to(1.0, { position: targetPos })
            .call(() => {
                if (prizeId / 1000 > 1) {
                    this.spinScoreAni.getComponent(Animation).play("bonusScoreAni");
                } else {
                    this.spinNumAni.getComponent(Animation).play("bonusScoreAni");
                }
                SceneManager.getInstance().currGameSceneScript.getGameComponent().playEffect("winningcounterend");
            })
            .removeSelf()
            .call(() => {
                this.updateLabel(false);
                SceneManager.getInstance().currGameSceneScript.getGameComponent().onGameEnd();
                if (this.needAddScore > 0) {
                    this.playScoreAddAni();
                } else {
                    this.btnStart.getComponent(Button).interactable = true;
                    SceneManager.getInstance().currGameSceneScript.getGameComponent().showGameWinScore();
                    SceneManager.getInstance().currGameSceneScript.getGameComponent().showGameEnd();
                }
            })
            .start();
    }

    public upScoreLabel = null;

    playScoreAddAni() {
        let start = parseFloat(GameTool.formatString2Score(this.winScore - this.needAddScore));
        let endScore = parseFloat(GameTool.formatString2Score(this.winScore));
        let add = (this.needAddScore / 60 / 100);
        this.upScoreLabel = () => {
            start += add;
            if (start >= endScore) {
                this.skipScoreAdd();
            } else {
                this.winScoreLabel.getComponent(Label).string = (((start).toFixed(2)).toString());
            }
        }
        if (this.upScoreLabel) {
            this.unschedule(this.upScoreLabel);
        }
        this.schedule(this.upScoreLabel, 0.01);
    }

    skipScoreAdd() {
        if (this.upScoreLabel) {
            this.unschedule(this.upScoreLabel);
        }
        let score = GameTool.formatString2Score(this.winScore);
        this.winScoreLabel.getComponent(Label).string = ((parseFloat(score).toFixed(2)).toString());
        if (this.bonusNum <= 0) {
            tween(this.node)
                .delay(0.5)
                .call(() => {
                    this.hideLightNode();
                    SceneManager.getInstance().currGameSceneScript.getGameComponent().hideBonusPanel(this.winScore);
                })
                .start();
        } else {
            this.btnStart.getComponent(Button).interactable = true;
        }
        SceneManager.getInstance().currGameSceneScript.getGameComponent().showGameWinScore();
        SceneManager.getInstance().currGameSceneScript.getGameComponent().showGameEnd();
    }

    hideLightNode() {
        for (let i = 0; i < this.spinLight.length; i++) {
            this.spinLight[i].active = false;
        }
    }

}