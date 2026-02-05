/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Component, Label, ParticleSystem, _decorator, sp, Node, log } from "cc";
import { EventConst } from "../Config/SlotsCMD_GAME";
import { GameEventManager } from "../DataManager/SlotsGameEventManager";
import { MyEvent } from "../../../../Script/Model/EventTargetManager";

const { ccclass, property } = _decorator;

// 胜利层
@ccclass("SlotsWinLayer")
export default class SlotsWinLayer extends Component {

    @property(sp.Skeleton)
    winAni: sp.Skeleton = null;
    @property(sp.Skeleton)
    jackAni: sp.Skeleton = null;
    @property(sp.Skeleton)
    jiangAni: sp.Skeleton = null;

    @property(ParticleSystem)
    coinParticleList: Array<ParticleSystem> = [];

    @property(Label)
    winLabel: Label = null;
    @property(Label)
    otherLabel: Label = null;

    @property(Node)
    m_greyNode: Node = null;

    protected onLoad(): void {
        this.initView();
        this.addEvent();
    }

    addEvent() {
        GameEventManager.instance.registerMsg(EventConst.SET_WIN_LABEL, this.onSetWinLabel, this);
        GameEventManager.instance.registerMsg(EventConst.HIDE_WIN_PARTICLE, this.onHideWinParticle, this);
        GameEventManager.instance.registerMsg(EventConst.SET_WIN_ACTION, this.onSetWinAction, this);
    }

    // 初始化
    initView() {
        this.winAni.node.active = false;
        this.jackAni.node.active = false;
        this.jiangAni.node.active = false;
        this.winLabel.node.active = false;
        this.otherLabel.node.active = false;
        for (let i = 0; i < this.coinParticleList.length; i++) {
            this.coinParticleList[i].node.active = false;
        }
    }

    // 显示动画
    setWinData(winData: any) {
        this.initView();
        if (winData == null) return;

        // 播放粒子特效
        for (let i = 0; i < this.coinParticleList.length; i++) {
            this.coinParticleList[i].node.active = true;
            // this.coinParticleList[i].playOnAwake = true;
        }


        // 播放动画
        let actionName = winData.wintype;
        if (winData.aniFileName == "win") {
            this.winAni.node.active = true;
            this.jackAni.node.active = false;
            this.jiangAni.node.active = false;
            this.winAni.setAnimation(0, actionName, false);
        } else if (winData.aniFileName == "jackpot") {
            this.winAni.node.active = false;
            this.jackAni.node.active = true;
            this.jiangAni.node.active = false;
            this.jackAni.setAnimation(0, actionName, false)

        } else if (winData.aniFileName == "jiang1") {
            this.winAni.node.active = false;
            this.jackAni.node.active = false;
            this.jiangAni.node.active = true;
            this.jiangAni.setAnimation(0, actionName, false)
        }


    }

    // 设置数字
    onSetWinLabel(data: MyEvent) {
        if (data.detail) {
            let labelInfo = data.detail;
            if (labelInfo) {
                let nType = labelInfo.nType;
                let numStr = labelInfo.numStr;
                if (nType == 1) {
                    this.winLabel.node.active = true;
                    this.otherLabel.node.active = false;
                    this.winLabel.string = numStr;
                } else {
                    this.winLabel.node.active = false;
                    this.otherLabel.node.active = true;
                    this.otherLabel.string = numStr;
                }
            }
        }

    }

    // 隐藏粒子特效
    onHideWinParticle() {
        for (let i = 0; i < this.coinParticleList.length; i++) {
            this.coinParticleList[i].node.active = false;
        }
    }

    // 更换播放动画
    onSetWinAction(data: MyEvent) {
        let actionName = data.detail;
        if (this.jackAni.node.active == true) {
            this.jackAni.setAnimation(0, actionName, true);
        }
    }
}
